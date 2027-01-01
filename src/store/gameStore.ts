import { create } from 'zustand';
import { bgm } from '../audio/bgm.ts';
import { syncIosAudioSession } from '../audio/iosAudioSession.ts';
import { sfx } from '../audio/synth.ts';
import {
  getCardZh,
  getIntentZh,
  getMonsterZh,
  getPotionZh,
  getRelicZh,
} from '../data/zh/index.ts';
import { diffStates, type FloatPopup, type RunLogEntry } from '../engine/diffLog.ts';
import { analyzeNonCombatOutcome, type NonCombatOutcome } from '../engine/outcomeAnalyzer.ts';
import {
  clearAutosave,
  decodeSaveCode,
  encodeSaveCode,
  loadAutosave,
  loadSettings,
  saveAutosave,
  saveSettings,
  type StoredSettings,
} from '../engine/saveCodec.ts';
import type { CatalogPayload, HandCardView, RunSavePayload, StsGameState } from '../engine/types.ts';
import {
  createStsEngineFromFactory,
  type StsEngine,
  type WasmModuleFactory,
} from '../engine/wasmEngine.ts';

export type ModalKind =
  | null
  | 'hero'
  | 'abandon_confirm'
  | 'deck'
  | 'draw'
  | 'discard'
  | 'exhaust'
  | 'map'
  | 'log'
  | 'settings'
  | 'glossary'
  | 'compendium'
  | 'support';

export interface InspectInfo {
  title: string;
  subtitle?: string;
  body: string;
  keywords?: Array<{ key: string; name: string; desc: string }>;
}

export interface CardPlayVfx {
  id: number;
  cardName: string;
  kind: 'attack' | 'attack-aoe' | 'block' | 'power' | 'poison' | 'skill';
  accent: string;
  target: 'player' | 'aoe' | number;
}

export interface TurnChoreography {
  phase: 'idle' | 'discarding' | 'enemy_turn' | 'player_start' | 'victory_settle' | 'defeat_settle';
  bannerText: string | null;
  bannerTone: 'enemy' | 'player';
  /** Frozen pre-step snapshot displayed while turn or lethal settlement animations play out */
  frozenState: StsGameState | null;
  /** Simulated live HP/Block/Energy ticks during enemy turn & lethal settlement */
  simPlayerHp: number | null;
  simPlayerBlock: number | null;
  simPlayerEnergy: number | null;
  simMonsterHp: Record<number, number> | null;
  simMonsterBlock: Record<number, number> | null;
  defeatedSlots: number[];
  playedHandIndex: number | null;
  activeEnemySlot: number | null;
  activeEnemyActionText: string | null;
  activeEnemyIntent: string | null;
  playerReact: 'none' | 'hit' | 'blocked';
}

const IDLE_CHOREO: TurnChoreography = {
  phase: 'idle',
  bannerText: null,
  bannerTone: 'player',
  frozenState: null,
  simPlayerHp: null,
  simPlayerBlock: null,
  simPlayerEnergy: null,
  simMonsterHp: null,
  simMonsterBlock: null,
  defeatedSlots: [],
  playedHandIndex: null,
  activeEnemySlot: null,
  activeEnemyActionText: null,
  activeEnemyIntent: null,
  playerReact: 'none',
};

interface GameStoreState {
  engineStatus: 'idle' | 'loading' | 'ready' | 'error';
  engineError: string;
  catalog: CatalogPayload | null;
  view: 'lobby' | 'run';
  state: StsGameState | null;
  hasAutosave: boolean;
  autosaveSummary: RunSavePayload | null;

  // Combat selection state
  selectedHandIndex: number | null;
  selectedPotionSlot: number | null;
  hoveredMonsterSlot: number | null;
  battleStartStep: number | null;

  // Choreography & combat VFX state
  choreo: TurnChoreography;
  cardPlayVfx: CardPlayVfx | null;
  monsterHitSlots: number[];
  /** Increments ONLY when entering/resetting a battle (never on card plays or skipChoreography) */
  battleEpoch: number;

  // Feedback & overlays
  popups: FloatPopup[];
  logs: RunLogEntry[];
  activeModal: ModalKind;
  inspectInfo: InspectInfo | null;
  outcomeModal: NonCombatOutcome | null;
  toast: string | null;

  // Settings
  settings: StoredSettings;
  resolvedTheme: 'light' | 'dark';

  // Actions
  initEngine: () => Promise<void>;
  startRun: (opts: { character: number; ascension: number; finalAct: boolean; seed?: string }) => void;
  resumeAutosave: () => boolean;
  abandonRun: () => void;
  goLobby: () => void;
  stepAction: (actionId: number) => boolean;
  skipChoreography: () => void;
  undoLastStep: () => boolean;
  restartBattle: () => boolean;
  exportCurrentSaveCode: () => string | null;
  importSaveCode: (code: string) => boolean;

  setSelectedHandIndex: (idx: number | null) => void;
  setSelectedPotionSlot: (slot: number | null) => void;
  setHoveredMonsterSlot: (slot: number | null) => void;
  setActiveModal: (m: ModalKind) => void;
  setInspectInfo: (info: InspectInfo | null) => void;
  setOutcomeModal: (info: NonCombatOutcome | null) => void;
  showToast: (msg: string) => void;

  updateSettings: (patch: Partial<StoredSettings>) => void;
  toggleTheme: () => void;
}

let engineInstance: StsEngine | null = null;
let initPromise: Promise<void> | null = null;
let toastTimer: number | null = null;
let choreoTimers: number[] = [];
let vfxSeq = 1;

function clearChoreoTimers(): void {
  for (const id of choreoTimers) window.clearTimeout(id);
  choreoTimers = [];
}

function scheduleChoreo(fn: () => void, ms: number): void {
  const id = window.setTimeout(fn, ms);
  choreoTimers.push(id);
}

function resolveTheme(mode: StoredSettings['theme']): 'light' | 'dark' {
  if (mode === 'light' || mode === 'dark') return mode;
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

function applyTheme(theme: 'light' | 'dark'): void {
  if (typeof document !== 'undefined') {
    const bg = theme === 'dark' ? '#11151b' : '#e5dac4';
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.backgroundColor = bg;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', bg);
  }
}

function generateRandomSeed(): string {
  const alphabet = '0123456789ABCDEFGHIJKLMNPQRSTUVWXYZ';
  let out = '';
  for (let i = 0; i < 10; i++) {
    out += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return out;
}

function classifyCardPlayVfx(played: HandCardView): { kind: CardPlayVfx['kind']; accent: string } {
  const e = played.enumName;
  if (played.type === 'ATTACK') {
    return played.aoe
      ? { kind: 'attack-aoe', accent: '#ea580c' }
      : { kind: 'attack', accent: '#e04843' };
  }
  if (played.type === 'POWER') {
    return { kind: 'power', accent: '#e5a124' };
  }
  if (e.includes('POISON') || e.includes('VENOM') || e.includes('CATALYST') || e.includes('FLASK') || e.includes('FUMES') || e.includes('CORPSE')) {
    return { kind: 'poison', accent: '#22c55e' };
  }
  if (played.baseBlock > 0) {
    return { kind: 'block', accent: '#2e94ea' };
  }
  return { kind: 'skill', accent: '#14b8a6' };
}

const initialSettings = loadSettings();
const initialResolved = resolveTheme(initialSettings.theme);
applyTheme(initialResolved);
sfx.configure({ muted: initialSettings.muted, volume: initialSettings.volume });
bgm.configure({ muted: initialSettings.bgmMuted, volume: initialSettings.bgmVolume });

const initialAutosave = loadAutosave();

export const useGameStore = create<GameStoreState>((set, get) => ({
  engineStatus: 'idle',
  engineError: '',
  catalog: null,
  view: 'lobby',
  state: null,
  hasAutosave: initialAutosave !== null,
  autosaveSummary: initialAutosave,

  selectedHandIndex: null,
  selectedPotionSlot: null,
  hoveredMonsterSlot: null,
  battleStartStep: null,

  choreo: IDLE_CHOREO,
  cardPlayVfx: null,
  monsterHitSlots: [],
  battleEpoch: 1,

  popups: [],
  logs: [],
  activeModal: null,
  inspectInfo: null,
  outcomeModal: null,
  toast: null,

  settings: initialSettings,
  resolvedTheme: initialResolved,

  initEngine: async () => {
    if (engineInstance) {
      set({ engineStatus: 'ready' });
      return;
    }
    if (initPromise) return initPromise;
    set({ engineStatus: 'loading', engineError: '' });
    initPromise = (async () => {
      try {
        const base = import.meta.env.BASE_URL || '/sts/';
        const mod = (await import(/* @vite-ignore */ `${base}wasm/sts_engine.js`)) as {
          default: WasmModuleFactory;
        };
        engineInstance = await createStsEngineFromFactory(mod.default, `${base}wasm/sts_engine.wasm`);
        const catalog = engineInstance.getCatalog();
        set({ engineStatus: 'ready', catalog });
      } catch (err) {
        initPromise = null;
        set({
          engineStatus: 'error',
          engineError: err instanceof Error ? err.message : String(err),
        });
      }
    })();
    return initPromise;
  },

  startRun: ({ character, ascension, finalAct, seed }) => {
    if (!engineInstance) return;
    clearChoreoTimers();
    sfx.resume();
    const chosenSeed = seed?.trim() ? seed.trim().toUpperCase() : generateRandomSeed();
    const next = engineInstance.reset(chosenSeed, ascension, finalAct, character);
    const save = engineInstance.exportSave();
    saveAutosave(save);
    sfx.play('power');
    set((cur) => ({
      view: 'run',
      state: next,
      hasAutosave: true,
      autosaveSummary: save,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      hoveredMonsterSlot: null,
      battleStartStep: next.inBattle ? next.steps : null,
      choreo: IDLE_CHOREO,
      cardPlayVfx: null,
      monsterHitSlots: [],
      battleEpoch: cur.battleEpoch + 1,
      popups: [],
      logs: [{ id: 1, floor: 0, text: `新征程开始 · 种子 ${next.seedString} · 进阶 A${ascension}`, tone: 'info' }],
      activeModal: null,
      inspectInfo: null,
      outcomeModal: null,
    }));
  },

  resumeAutosave: () => {
    const saved = loadAutosave();
    if (!engineInstance || !saved) return false;
    clearChoreoTimers();
    sfx.resume();
    const res = engineInstance.replay(saved);
    if (!res.ok) {
      get().showToast('自动存档已过期或损坏，无法恢复');
      return false;
    }
    const battleStart = findBattleStartStep(saved);
    set((cur) => ({
      view: 'run',
      state: res.state,
      hasAutosave: true,
      autosaveSummary: saved,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      hoveredMonsterSlot: null,
      battleStartStep: res.state.inBattle ? battleStart : null,
      choreo: IDLE_CHOREO,
      cardPlayVfx: null,
      monsterHitSlots: [],
      battleEpoch: cur.battleEpoch + 1,
      popups: [],
      logs: [{ id: Date.now(), floor: res.state.floor, text: `已恢复存档（第 ${res.state.floor} 层 · 种子 ${res.state.seedString}）`, tone: 'info' }],
      activeModal: null,
      inspectInfo: null,
      outcomeModal: null,
    }));
    return true;
  },

  abandonRun: () => {
    clearChoreoTimers();
    clearAutosave();
    set({
      view: 'lobby',
      state: null,
      hasAutosave: false,
      autosaveSummary: null,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      hoveredMonsterSlot: null,
      battleStartStep: null,
      choreo: IDLE_CHOREO,
      cardPlayVfx: null,
      monsterHitSlots: [],
      popups: [],
      logs: [],
      activeModal: null,
      inspectInfo: null,
      outcomeModal: null,
    });
  },

  goLobby: () => {
    clearChoreoTimers();
    set({
      view: 'lobby',
      selectedHandIndex: null,
      selectedPotionSlot: null,
      hoveredMonsterSlot: null,
      choreo: IDLE_CHOREO,
      cardPlayVfx: null,
      monsterHitSlots: [],
      activeModal: null,
      inspectInfo: null,
      outcomeModal: null,
    });
  },

  skipChoreography: () => {
    if (get().choreo.phase === 'idle') return;
    clearChoreoTimers();
    // Never bump battleEpoch here — BattleScreen tracks seen card IDs per turn so cards deal exactly ONCE
    set({ choreo: IDLE_CHOREO, popups: [], cardPlayVfx: null, monsterHitSlots: [] });
  },

  stepAction: (actionId) => {
    if (!engineInstance) return false;
    if (get().choreo.phase !== 'idle') {
      get().skipChoreography();
    }
    sfx.resume();
    const prev = get().state;
    const res = engineInstance.step(actionId);
    if (!res.ok) return false;

    const next = res.state;
    const save = engineInstance.exportSave();
    saveAutosave(save);

    const diff = diffStates(prev, next, actionId, {
      cardName: (enumName, upg) => getCardZh(enumName, upg).name,
      monsterName: (enumName) => getMonsterZh(enumName),
      relicName: (enumName) => getRelicZh(enumName).name,
      potionName: (engName) => getPotionZh(engName).name,
    });

    const prevBattleStart = get().battleStartStep;
    let nextBattleStart = prevBattleStart;
    const enteredNewBattle = !prev?.inBattle && next.inBattle;
    if (enteredNewBattle) {
      nextBattleStart = next.steps;
    } else if (!next.inBattle) {
      nextBattleStart = null;
    }

    // Choreographed Enemy Turn when pressing End Turn (action 80) in combat
    const isEndTurn = Boolean(prev?.inBattle && prev.battle && actionId === 80 && typeof window !== 'undefined');
    if (isEndTurn && prev && prev.battle) {
      sfx.play('endTurn');
      const livingEnemies = prev.battle.monsters.filter(
        (m) => !m.gone && m.id !== 0 && !m.enumName.startsWith('INVALID'),
      );
      const speedMul = get().settings.fastMode ? 0.58 : 1;

      const enemyTurnLogs: RunLogEntry[] = [];
      let simHp = prev.battle.player.hp;
      let simBlk = prev.battle.player.block;
      const stepsPlan: Array<{
        slot: number;
        text: string;
        intent: string;
        isAttack: boolean;
        hpAfter: number;
        blkAfter: number;
        dmgToHp: number;
        blkAbsorbed: number;
      }> = [];

      for (const m of livingEnemies) {
        const mName = getMonsterZh(m.enumName);
        const intentZh = getIntentZh(m.intent);
        const isAtk = m.intent.startsWith('ATTACK') && m.intentDamage > 0;
        let dmgToHp = 0;
        let blkAbsorbed = 0;
        if (isAtk) {
          const hits = Math.max(1, m.intentHits);
          const total = m.intentDamage * hits;
          blkAbsorbed = Math.min(simBlk, total);
          simBlk -= blkAbsorbed;
          dmgToHp = Math.max(0, total - blkAbsorbed);
          simHp = Math.max(0, simHp - dmgToHp);
          const hitStr = hits > 1 ? `${m.intentDamage}×${hits}` : `${total}`;
          const detail =
            dmgToHp === 0
              ? `（格挡完全吸收 ${blkAbsorbed}）`
              : blkAbsorbed > 0
                ? `（格挡吸收 ${blkAbsorbed}，生命 -${dmgToHp}）`
                : `（生命 -${dmgToHp}）`;
          const text = `${mName} 发动${intentZh.label} ${hitStr} 伤害 ${detail}`;
          stepsPlan.push({ slot: m.slot, text, intent: m.intent, isAttack: true, hpAfter: simHp, blkAfter: simBlk, dmgToHp, blkAbsorbed });
          enemyTurnLogs.push({ id: Date.now() + vfxSeq++, floor: next.floor, turn: prev.battle.turn + 1, text, tone: dmgToHp > 0 ? 'danger' : 'block' });
        } else {
          const text = `${mName} 执行「${intentZh.label}」`;
          stepsPlan.push({ slot: m.slot, text, intent: m.intent, isAttack: false, hpAfter: simHp, blkAfter: simBlk, dmgToHp: 0, blkAbsorbed: 0 });
          enemyTurnLogs.push({ id: Date.now() + vfxSeq++, floor: next.floor, turn: prev.battle.turn + 1, text, tone: 'info' });
        }
      }

      set((cur) => ({
        state: next,
        hasAutosave: true,
        autosaveSummary: save,
        selectedHandIndex: null,
        selectedPotionSlot: null,
        hoveredMonsterSlot: null,
        battleStartStep: nextBattleStart,
        logs: [...cur.logs, ...diff.logs, ...enemyTurnLogs].slice(-80),
        inspectInfo: null,
        choreo: {
          ...IDLE_CHOREO,
          phase: 'discarding',
          bannerText: '敌方回合',
          bannerTone: 'enemy',
          frozenState: prev,
          simPlayerHp: prev.battle!.player.hp,
          simPlayerBlock: prev.battle!.player.block,
          activeEnemyActionText: '手牌进入弃牌堆…',
        },
      }));

      clearChoreoTimers();
      let cursor = Math.round(230 * speedMul);

      for (const beat of stepsPlan) {
        scheduleChoreo(() => {
          const popupList: FloatPopup[] = [];
          if (beat.isAttack) {
            if (beat.dmgToHp > 0) {
              sfx.play('damage');
              popupList.push({ id: vfxSeq++, target: 'player', text: `-${beat.dmgToHp}`, tone: 'damage' });
            } else {
              sfx.play('block');
              popupList.push({ id: vfxSeq++, target: 'player', text: '格挡吸收!', tone: 'block' });
            }
          } else if (beat.intent.startsWith('DEFEND')) {
            sfx.play('block');
          } else {
            sfx.play('power');
          }

          set((cur) => ({
            choreo: {
              ...cur.choreo,
              phase: 'enemy_turn',
              activeEnemySlot: beat.slot,
              activeEnemyActionText: beat.text,
              activeEnemyIntent: beat.intent,
              simPlayerHp: beat.hpAfter,
              simPlayerBlock: beat.blkAfter,
              playerReact: beat.isAttack ? (beat.dmgToHp > 0 ? 'hit' : 'blocked') : 'none',
            },
            popups: popupList.length > 0 ? [...cur.popups.slice(-6), ...popupList] : cur.popups,
          }));

          if (popupList.length > 0) {
            const ids = new Set(popupList.map((p) => p.id));
            scheduleChoreo(() => {
              set((cur) => ({ popups: cur.popups.filter((p) => !ids.has(p.id)) }));
            }, Math.round(680 * speedMul));
          }
        }, cursor);
        cursor += Math.round(620 * speedMul);
      }

      // Transition smoothly to Player Turn Start (hand deals ONCE via turn change!)
      scheduleChoreo(() => {
        if (next.inBattle && !next.done && next.battle) {
          sfx.play('draw');
          set({
            choreo: {
              ...IDLE_CHOREO,
              phase: 'player_start',
              bannerText: `你的回合 · 第 ${next.battle.turn + 1} 回合`,
              bannerTone: 'player',
            },
          });
          scheduleChoreo(() => {
            set({ choreo: IDLE_CHOREO });
          }, Math.round(520 * speedMul));
        } else {
          const livingSlots = livingEnemies.map((m) => m.slot);
          const defeatedHpMap: Record<number, number> = {};
          const defeatedBlkMap: Record<number, number> = {};
          if (!next.lost) {
            for (const s of livingSlots) {
              defeatedHpMap[s] = 0;
              defeatedBlkMap[s] = 0;
            }
          }
          if (next.lost) sfx.play('defeat');
          else sfx.play('victory');
          set((cur) => ({
            choreo: {
              ...cur.choreo,
              phase: next.lost ? 'defeat_settle' : 'victory_settle',
              bannerText: next.lost ? '征程终结' : '战斗胜利！',
              bannerTone: next.lost ? 'enemy' : 'player',
              activeEnemySlot: null,
              activeEnemyActionText: null,
              simPlayerHp: next.hp,
              simMonsterHp: next.lost ? null : defeatedHpMap,
              simMonsterBlock: next.lost ? null : defeatedBlkMap,
              defeatedSlots: next.lost ? [] : livingSlots,
            },
          }));
          scheduleChoreo(() => {
            set({ choreo: IDLE_CHOREO, popups: [], cardPlayVfx: null, monsterHitSlots: [] });
          }, Math.round(580 * speedMul));
        }
      }, cursor);

      return true;
    }

    // Normal step (card play, potion, map node, rewards, event, etc.)
    const isBattleEnded = Boolean(prev?.inBattle && prev.battle && (!next.inBattle || next.done) && typeof window !== 'undefined');

    let playVfx: CardPlayVfx | null = null;
    let playedHandIdx: number | null = null;
    let playedCard: HandCardView | null = null;
    let hitSlots: number[] = [];
    if (prev?.inBattle && prev.battle && actionId >= 0 && actionId < 50) {
      const h = Math.floor(actionId / 5);
      const t = actionId % 5;
      const played = prev.battle.hand[h];
      if (played) {
        playedHandIdx = h;
        playedCard = played;
        const { kind, accent } = classifyCardPlayVfx(played);
        const target: CardPlayVfx['target'] = played.needsTarget
          ? t
          : played.type === 'ATTACK' || kind === 'poison'
            ? 'aoe'
            : 'player';
        playVfx = {
          id: vfxSeq++,
          cardName: getCardZh(played.enumName, played.upgraded).name,
          kind,
          accent,
          target,
        };
      }
    } else if (prev?.inBattle && prev.battle && actionId >= 50 && actionId < 75) {
      const slot = Math.floor((actionId - 50) / 5);
      const t = (actionId - 50) % 5;
      const pot = prev.potions[slot];
      if (pot && !pot.empty) {
        playVfx = {
          id: vfxSeq++,
          cardName: getPotionZh(pot.name).name,
          kind: pot.needsTarget ? 'attack' : 'attack-aoe',
          accent: '#4ade80',
          target: pot.needsTarget ? t : 'aoe',
        };
      }
    }

    // Lethal Battle-End Settlement Choreography:
    // Show final hit VFX, lethal damage popup, monster HP dropping to 0 & dissolving,
    // and brief Victory/Defeat banner BEFORE transitioning smoothly to Rewards/End screen!
    if (isBattleEnded && prev && prev.battle) {
      const speedMul = get().settings.fastMode ? 0.66 : 1;
      const prevLiving = prev.battle.monsters.filter(
        (m) => !m.gone && m.id !== 0 && !m.enumName.startsWith('INVALID'),
      );
      const livingSlots = prevLiving.map((m) => m.slot);
      const simMonsterHp: Record<number, number> = {};
      const simMonsterBlock: Record<number, number> = {};
      const lethalPopups: FloatPopup[] = [...diff.popups];

      if (!next.lost) {
        for (const m of prevLiving) {
          simMonsterHp[m.slot] = 0;
          simMonsterBlock[m.slot] = 0;
          const estDmg =
            playedCard && playedCard.previewDamage[m.slot] !== undefined
              ? playedCard.previewDamage[m.slot] * Math.max(1, playedCard.hits)
              : m.hp + m.block;
          lethalPopups.push({
            id: vfxSeq++,
            target: m.slot,
            text: `-${Math.max(1, estDmg)}`,
            tone: 'damage',
          });
        }
      }

      const lethalHitSlots = !next.lost
        ? typeof playVfx?.target === 'number'
          ? [playVfx.target]
          : livingSlots
        : [];

      const initialSfx = diff.sfx.filter((s) => s !== 'victory' && s !== 'defeat');
      for (const s of initialSfx.slice(0, 2)) sfx.play(s);
      if (initialSfx.length === 0) sfx.play('attack');

      const spentCost =
        playedCard && !playedCard.xCost && playedCard.costForTurn > 0
          ? playedCard.costForTurn
          : playedCard?.xCost
            ? prev.battle.player.energy
            : 0;

      set((cur) => ({
        state: next,
        hasAutosave: true,
        autosaveSummary: save,
        selectedHandIndex: null,
        selectedPotionSlot: null,
        hoveredMonsterSlot: null,
        battleStartStep: nextBattleStart,
        cardPlayVfx: playVfx,
        monsterHitSlots: lethalHitSlots,
        popups: [...cur.popups.slice(-4), ...lethalPopups],
        logs: [...cur.logs, ...diff.logs].slice(-80),
        inspectInfo: null,
        choreo: {
          ...IDLE_CHOREO,
          phase: next.lost ? 'defeat_settle' : 'victory_settle',
          bannerText: null,
          bannerTone: next.lost ? 'enemy' : 'player',
          frozenState: prev,
          simPlayerHp: next.hp,
          simPlayerBlock: prev.battle!.player.block,
          simPlayerEnergy: Math.max(0, prev.battle!.player.energy - spentCost),
          simMonsterHp: next.lost ? null : simMonsterHp,
          simMonsterBlock: next.lost ? null : simMonsterBlock,
          defeatedSlots: [],
          playedHandIndex: playedHandIdx,
          playerReact: next.lost ? 'hit' : 'none',
        },
      }));

      clearChoreoTimers();

      // Beat 2: Monster(s) dissolve in defeat + Victory/Defeat banner sweeps in
      scheduleChoreo(() => {
        if (next.lost) sfx.play('defeat');
        else sfx.play('victory');
        set((cur) => ({
          cardPlayVfx: null,
          monsterHitSlots: [],
          choreo: {
            ...cur.choreo,
            bannerText: next.lost ? '征程终结' : '战斗胜利！',
            bannerTone: next.lost ? 'enemy' : 'player',
            defeatedSlots: next.lost ? [] : livingSlots,
          },
        }));
      }, Math.round(270 * speedMul));

      // Beat 3: Smoothly hand off to Rewards / Boss Relic / End Screen
      scheduleChoreo(() => {
        set({
          choreo: IDLE_CHOREO,
          popups: [],
          cardPlayVfx: null,
          monsterHitSlots: [],
        });
      }, Math.round(920 * speedMul));

      return true;
    }

    for (const s of diff.sfx.slice(0, 2)) sfx.play(s);
    if (prev?.inBattle && next.inBattle && prev.battle && next.battle) {
      hitSlots = next.battle.monsters
        .filter((nm) => {
          if (nm.id === 0 || nm.enumName.startsWith('INVALID')) return false;
          const pm = prev.battle!.monsters[nm.slot];
          return pm && pm.id !== 0 && (nm.hp < pm.hp || nm.block < pm.block || (!pm.gone && nm.gone));
        })
        .map((m) => m.slot);
    }

    // Analyze non-combat outcome for clear visual reveal modal (Transform/Upgrade/Event rolls/Campfire/etc.)
    const outcome = analyzeNonCombatOutcome(prev, next, actionId);
    const outcomeLogs: RunLogEntry[] = outcome?.logSummary
      ? [{ id: Date.now() + vfxSeq++, floor: next.floor, text: outcome.logSummary, tone: outcome.tone === 'danger' ? 'danger' : 'reward' }]
      : [];

    // When claiming a standard Boss Relic (no modal side-effects), confirm via toast so the transition to Proceed is unmistakable
    if (
      !outcome &&
      prev?.screen === 'BOSS_RELIC_REWARDS' &&
      next.screen === 'BOSS_RELIC_REWARDS' &&
      next.relics.length > prev.relics.length
    ) {
      const gained = next.relics[next.relics.length - 1];
      const rn = getRelicZh(gained.enumName, gained.name).name;
      const nextActText = next.act < 3 ? `进入第 ${next.act + 1} 幕` : '继续前进';
      get().showToast(`已领取首领遗物「${rn}」，点击「${nextActText}」继续`);
    }

    const popupIds = new Set(diff.popups.map((p) => p.id));
    set((cur) => ({
      state: next,
      hasAutosave: true,
      autosaveSummary: save,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      hoveredMonsterSlot: null,
      battleStartStep: nextBattleStart,
      cardPlayVfx: playVfx,
      monsterHitSlots: hitSlots,
      battleEpoch: enteredNewBattle ? cur.battleEpoch + 1 : cur.battleEpoch,
      popups: [...cur.popups.slice(-8), ...diff.popups],
      logs: [...cur.logs, ...diff.logs, ...outcomeLogs].slice(-80),
      inspectInfo: null,
      outcomeModal: outcome ?? cur.outcomeModal,
    }));

    if (typeof window !== 'undefined') {
      if (playVfx || hitSlots.length > 0) {
        const vfxId = playVfx?.id;
        window.setTimeout(() => {
          set((cur) => ({
            cardPlayVfx: cur.cardPlayVfx?.id === vfxId ? null : cur.cardPlayVfx,
            monsterHitSlots: [],
          }));
        }, 380);
      }
      if (popupIds.size > 0) {
        const duration = get().settings.fastMode ? 550 : 950;
        window.setTimeout(() => {
          set((cur) => ({
            popups: cur.popups.filter((p) => !popupIds.has(p.id)),
          }));
        }, duration);
      }
    }

    return true;
  },

  undoLastStep: () => {
    if (!engineInstance) return false;
    clearChoreoTimers();
    const save = engineInstance.exportSave();
    if (save.actions.length === 0) {
      get().showToast('已经是开局第一步');
      return false;
    }
    const truncated: RunSavePayload = {
      ...save,
      actions: save.actions.slice(0, -1),
    };
    const res = engineInstance.replay(truncated);
    if (!res.ok) return false;
    saveAutosave(truncated);
    sfx.play('click');
    const battleStart = res.state.inBattle ? findBattleStartStep(truncated) : null;
    set((cur) => ({
      state: res.state,
      autosaveSummary: truncated,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      hoveredMonsterSlot: null,
      battleStartStep: battleStart,
      choreo: IDLE_CHOREO,
      cardPlayVfx: null,
      monsterHitSlots: [],
      popups: [],
      outcomeModal: null,
      logs: [...cur.logs, { id: Date.now(), floor: res.state.floor, text: '已撤销上一步操作', tone: 'info' as const }].slice(-80),
    }));
    return true;
  },

  restartBattle: () => {
    if (!engineInstance) return false;
    clearChoreoTimers();
    const curState = get().state;
    const startStep = get().battleStartStep;
    if (!curState?.inBattle || startStep === null) {
      get().showToast('当前不在战斗中');
      return false;
    }
    const save = engineInstance.exportSave();
    const truncated: RunSavePayload = {
      ...save,
      actions: save.actions.slice(0, startStep),
    };
    const res = engineInstance.replay(truncated);
    if (!res.ok) return false;
    saveAutosave(truncated);
    sfx.play('stance');
    set((cur) => ({
      state: res.state,
      autosaveSummary: truncated,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      hoveredMonsterSlot: null,
      choreo: IDLE_CHOREO,
      cardPlayVfx: null,
      monsterHitSlots: [],
      battleEpoch: cur.battleEpoch + 1,
      popups: [],
      logs: [...cur.logs, { id: Date.now(), floor: res.state.floor, text: '已重新开始本场战斗', tone: 'info' as const }].slice(-80),
    }));
    get().showToast('已重置到本场战斗开局');
    return true;
  },

  exportCurrentSaveCode: () => {
    if (engineInstance && get().state) {
      return encodeSaveCode(engineInstance.exportSave());
    }
    const saved = loadAutosave();
    return saved ? encodeSaveCode(saved) : null;
  },

  importSaveCode: (code) => {
    if (!engineInstance) return false;
    clearChoreoTimers();
    const parsed = decodeSaveCode(code);
    if (!parsed) {
      get().showToast('存档码格式无效');
      return false;
    }
    const res = engineInstance.replay(parsed);
    if (!res.ok) {
      get().showToast('存档码与当前规则版本不兼容或动作序列无效');
      return false;
    }
    saveAutosave(parsed);
    const battleStart = res.state.inBattle ? findBattleStartStep(parsed) : null;
    set((cur) => ({
      view: 'run',
      state: res.state,
      hasAutosave: true,
      autosaveSummary: parsed,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      hoveredMonsterSlot: null,
      battleStartStep: battleStart,
      choreo: IDLE_CHOREO,
      cardPlayVfx: null,
      monsterHitSlots: [],
      battleEpoch: cur.battleEpoch + 1,
      popups: [],
      logs: [{ id: Date.now(), floor: res.state.floor, text: `已导入存档（第 ${res.state.floor} 层 · 种子 ${res.state.seedString}）`, tone: 'reward' }],
      activeModal: null,
    }));
    get().showToast('存档导入成功');
    return true;
  },

  setSelectedHandIndex: (idx) => {
    sfx.resume();
    if (idx !== null) sfx.play('select');
    set({ selectedHandIndex: idx, selectedPotionSlot: null });
  },

  setSelectedPotionSlot: (slot) => {
    sfx.resume();
    if (slot !== null) sfx.play('select');
    set({ selectedPotionSlot: slot, selectedHandIndex: null });
  },

  setHoveredMonsterSlot: (slot) => set({ hoveredMonsterSlot: slot }),

  setActiveModal: (m) => set({ activeModal: m, inspectInfo: null }),
  setInspectInfo: (info) => set({ inspectInfo: info }),
  setOutcomeModal: (info) => set({ outcomeModal: info }),

  showToast: (msg) => {
    if (toastTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(toastTimer);
    }
    set({ toast: msg });
    if (typeof window !== 'undefined') {
      toastTimer = window.setTimeout(() => {
        set({ toast: null });
        toastTimer = null;
      }, 2400);
    }
  },

  updateSettings: (patch) => {
    const next: StoredSettings = { ...get().settings, ...patch };
    saveSettings(next);
    const resolved = resolveTheme(next.theme);
    applyTheme(resolved);
    sfx.configure({ muted: next.muted, volume: next.volume });
    bgm.configure({ muted: next.bgmMuted, volume: next.bgmVolume });
    syncIosAudioSession(!next.muted || !next.bgmMuted);
    set({ settings: next, resolvedTheme: resolved });
  },

  toggleTheme: () => {
    const nextTheme = get().resolvedTheme === 'dark' ? 'light' : 'dark';
    get().updateSettings({ theme: nextTheme });
  },
}));

function findBattleStartStep(saved: RunSavePayload): number {
  if (!engineInstance) return saved.actions.length;
  let battleEntry = saved.actions.length;
  let wasInBattle = false;
  let st = engineInstance.reset(saved.seed, saved.ascension, saved.finalAct, saved.character);
  if (st.inBattle) {
    wasInBattle = true;
    battleEntry = 0;
  }
  for (let i = 0; i < saved.actions.length; i++) {
    const r = engineInstance.step(saved.actions[i]);
    if (!r.ok) break;
    st = r.state;
    if (!wasInBattle && st.inBattle) {
      battleEntry = i + 1;
    }
    wasInBattle = st.inBattle;
  }
  return battleEntry;
}
