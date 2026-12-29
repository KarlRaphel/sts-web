import { create } from 'zustand';
import { sfx } from '../audio/synth.ts';
import {
  getCardZh,
  getMonsterZh,
  getPotionZh,
  getRelicZh,
} from '../data/zh/index.ts';
import { diffStates, type FloatPopup, type RunLogEntry } from '../engine/diffLog.ts';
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
import type { RunSavePayload, StsGameState } from '../engine/types.ts';
import {
  createStsEngineFromFactory,
  type StsEngine,
  type WasmModuleFactory,
} from '../engine/wasmEngine.ts';

export type ModalKind =
  | null
  | 'deck'
  | 'draw'
  | 'discard'
  | 'exhaust'
  | 'map'
  | 'log'
  | 'settings'
  | 'glossary';

export interface InspectInfo {
  title: string;
  subtitle?: string;
  body: string;
  keywords?: Array<{ key: string; name: string; desc: string }>;
}

interface GameStoreState {
  engineStatus: 'idle' | 'loading' | 'ready' | 'error';
  engineError: string;
  view: 'lobby' | 'run';
  state: StsGameState | null;
  hasAutosave: boolean;
  autosaveSummary: RunSavePayload | null;

  // Combat selection state (tap-to-select, tap-target-or-confirm-to-play)
  selectedHandIndex: number | null;
  selectedPotionSlot: number | null;
  battleStartStep: number | null;

  // Feedback & overlays
  popups: FloatPopup[];
  logs: RunLogEntry[];
  activeModal: ModalKind;
  inspectInfo: InspectInfo | null;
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
  undoLastStep: () => boolean;
  restartBattle: () => boolean;
  exportCurrentSaveCode: () => string | null;
  importSaveCode: (code: string) => boolean;

  setSelectedHandIndex: (idx: number | null) => void;
  setSelectedPotionSlot: (slot: number | null) => void;
  setActiveModal: (m: ModalKind) => void;
  setInspectInfo: (info: InspectInfo | null) => void;
  showToast: (msg: string) => void;

  updateSettings: (patch: Partial<StoredSettings>) => void;
  toggleTheme: () => void;
}

let engineInstance: StsEngine | null = null;
let initPromise: Promise<void> | null = null;
let toastTimer: number | null = null;

function resolveTheme(mode: StoredSettings['theme']): 'light' | 'dark' {
  if (mode === 'light' || mode === 'dark') return mode;
  if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    return 'light';
  }
  return 'dark';
}

function applyTheme(theme: 'light' | 'dark'): void {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = theme;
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

const initialSettings = loadSettings();
const initialResolved = resolveTheme(initialSettings.theme);
applyTheme(initialResolved);
sfx.configure({ muted: initialSettings.muted, volume: initialSettings.volume });

const initialAutosave = loadAutosave();

export const useGameStore = create<GameStoreState>((set, get) => ({
  engineStatus: 'idle',
  engineError: '',
  view: 'lobby',
  state: null,
  hasAutosave: initialAutosave !== null,
  autosaveSummary: initialAutosave,

  selectedHandIndex: null,
  selectedPotionSlot: null,
  battleStartStep: null,

  popups: [],
  logs: [],
  activeModal: null,
  inspectInfo: null,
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
        const mod = (await import(/* @vite-ignore */ `${base}wasm/sts_engine.mjs`)) as {
          default: WasmModuleFactory;
        };
        engineInstance = await createStsEngineFromFactory(mod.default, `${base}wasm/sts_engine.wasm`);
        set({ engineStatus: 'ready' });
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
    sfx.resume();
    const chosenSeed = seed?.trim() ? seed.trim().toUpperCase() : generateRandomSeed();
    const next = engineInstance.reset(chosenSeed, ascension, finalAct, character);
    const save = engineInstance.exportSave();
    saveAutosave(save);
    sfx.play('power');
    set({
      view: 'run',
      state: next,
      hasAutosave: true,
      autosaveSummary: save,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      battleStartStep: next.inBattle ? next.steps : null,
      popups: [],
      logs: [{ id: 1, floor: 0, text: `新征程开始 · 种子 ${next.seedString} · 进阶 A${ascension}`, tone: 'info' }],
      activeModal: null,
      inspectInfo: null,
    });
  },

  resumeAutosave: () => {
    const saved = loadAutosave();
    if (!engineInstance || !saved) return false;
    sfx.resume();
    const res = engineInstance.replay(saved);
    if (!res.ok) {
      get().showToast('自动存档已过期或损坏，无法恢复');
      return false;
    }
    // Find battle start boundary if currently in battle
    const battleStart = findBattleStartStep(saved);
    set({
      view: 'run',
      state: res.state,
      hasAutosave: true,
      autosaveSummary: saved,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      battleStartStep: res.state.inBattle ? battleStart : null,
      popups: [],
      logs: [{ id: Date.now(), floor: res.state.floor, text: `已恢复存档（第 ${res.state.floor} 层 · 种子 ${res.state.seedString}）`, tone: 'info' }],
      activeModal: null,
      inspectInfo: null,
    });
    return true;
  },

  abandonRun: () => {
    clearAutosave();
    set({
      view: 'lobby',
      state: null,
      hasAutosave: false,
      autosaveSummary: null,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      battleStartStep: null,
      popups: [],
      logs: [],
      activeModal: null,
      inspectInfo: null,
    });
  },

  goLobby: () => {
    set({
      view: 'lobby',
      selectedHandIndex: null,
      selectedPotionSlot: null,
      activeModal: null,
      inspectInfo: null,
    });
  },

  stepAction: (actionId) => {
    if (!engineInstance) return false;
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
    for (const s of diff.sfx.slice(0, 2)) sfx.play(s);

    const prevBattleStart = get().battleStartStep;
    let nextBattleStart = prevBattleStart;
    if (!prev?.inBattle && next.inBattle) {
      nextBattleStart = next.steps;
    } else if (!next.inBattle) {
      nextBattleStart = null;
    }

    const popupIds = new Set(diff.popups.map((p) => p.id));
    set((cur) => ({
      state: next,
      hasAutosave: true,
      autosaveSummary: save,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      battleStartStep: nextBattleStart,
      popups: [...cur.popups.slice(-8), ...diff.popups],
      logs: [...cur.logs, ...diff.logs].slice(-80),
      inspectInfo: null,
    }));

    if (popupIds.size > 0 && typeof window !== 'undefined') {
      const duration = get().settings.fastMode ? 550 : 950;
      window.setTimeout(() => {
        set((cur) => ({
          popups: cur.popups.filter((p) => !popupIds.has(p.id)),
        }));
      }, duration);
    }

    return true;
  },

  undoLastStep: () => {
    if (!engineInstance) return false;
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
      battleStartStep: battleStart,
      popups: [],
      logs: [...cur.logs, { id: Date.now(), floor: res.state.floor, text: '已撤销上一步操作', tone: 'info' as const }].slice(-80),
    }));
    return true;
  },

  restartBattle: () => {
    if (!engineInstance) return false;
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
    set({
      view: 'run',
      state: res.state,
      hasAutosave: true,
      autosaveSummary: parsed,
      selectedHandIndex: null,
      selectedPotionSlot: null,
      battleStartStep: battleStart,
      popups: [],
      logs: [{ id: Date.now(), floor: res.state.floor, text: `已导入存档（第 ${res.state.floor} 层 · 种子 ${res.state.seedString}）`, tone: 'reward' }],
      activeModal: null,
    });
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

  setActiveModal: (m) => set({ activeModal: m, inspectInfo: null }),
  setInspectInfo: (info) => set({ inspectInfo: info }),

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
    set({ settings: next, resolvedTheme: resolved });
  },

  toggleTheme: () => {
    const nextTheme = get().resolvedTheme === 'dark' ? 'light' : 'dark';
    get().updateSettings({ theme: nextTheme });
  },
}));

/**
 * Helper: binary/linear scan backwards? Even simpler: step from 0 once on resume
 * (a full run of 500 actions replays in < 2ms in WASM!) to find the exact step where
 * the current combat started.
 */
function findBattleStartStep(saved: RunSavePayload): number {
  if (!engineInstance) return saved.actions.length;
  // Re-step from scratch tracking when inBattle transitioned false -> true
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
