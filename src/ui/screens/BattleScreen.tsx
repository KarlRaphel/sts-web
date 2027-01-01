import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  getCardZh,
  getCharacterMeta,
  getCombatSelectTaskZh,
  getEncounterZh,
  getIntentZh,
  getMonsterStatusZh,
  getMonsterZh,
  getOrbZh,
  getPlayerStatusZh,
  getStanceZh,
} from '../../data/zh/index.ts';
import type { HandCardView, MonsterView, OrbView } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { CardTile } from '../components/CardTile.tsx';
import { EnergyMeter } from '../components/EnergyMeter.tsx';
import { HeroArt, MonsterArt } from '../components/EntityArt.tsx';
import { HpBlockBar } from '../components/HpBlockBar.tsx';
import { IntentGlyph, OrbGlyph } from '../components/Icons.tsx';
import { StatusBadge } from '../components/StatusBadge.tsx';
import { ActBackdrop } from '../components/TextureDefs.tsx';
import { VfxLayer, type ArrowCoords, type VfxAnchor } from '../components/VfxLayer.tsx';
import { getCardVisualTheme } from '../theme/cardTheme.ts';
import { getMonsterVisualTheme } from '../theme/entityTheme.ts';

function isValidMonster(m: MonsterView): boolean {
  return m.id !== 0 && !m.enumName.startsWith('INVALID');
}

function computeStableHandKeys(hand: HandCardView[], epoch: number): string[] {
  const counts = new Map<number, number>();
  return hand.map((card) => {
    const seen = counts.get(card.uniqueId) ?? 0;
    counts.set(card.uniqueId, seen + 1);
    return `e${epoch}-u${card.uniqueId}-${seen}`;
  });
}

export function BattleScreen() {
  const realState = useGameStore((s) => s.state);
  const choreo = useGameStore((s) => s.choreo);
  const skipChoreography = useGameStore((s) => s.skipChoreography);
  const selectedHandIndex = useGameStore((s) => s.selectedHandIndex);
  const setSelectedHandIndex = useGameStore((s) => s.setSelectedHandIndex);
  const selectedPotionSlot = useGameStore((s) => s.selectedPotionSlot);
  const setSelectedPotionSlot = useGameStore((s) => s.setSelectedPotionSlot);
  const hoveredMonsterSlot = useGameStore((s) => s.hoveredMonsterSlot);
  const setHoveredMonsterSlot = useGameStore((s) => s.setHoveredMonsterSlot);
  const stepAction = useGameStore((s) => s.stepAction);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
  const popups = useGameStore((s) => s.popups);
  const cardPlayVfx = useGameStore((s) => s.cardPlayVfx);
  const monsterHitSlots = useGameStore((s) => s.monsterHitSlots);
  const battleEpoch = useGameStore((s) => s.battleEpoch);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLDivElement | null>(null);
  const handTrackRef = useRef<HTMLDivElement | null>(null);
  const monsterRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const handRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const [arrow, setArrow] = useState<ArrowCoords | null>(null);
  const [vfxAnchor, setVfxAnchor] = useState<VfxAnchor | null>(null);
  const [hoveredHandIdx, setHoveredHandIdx] = useState<number | null>(null);
  const [handTrackW, setHandTrackW] = useState<number>(0);

  const canHover = useMemo(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    [],
  );

  useEffect(() => {
    setHoveredHandIdx(null);
  }, [battleEpoch, realState?.battle?.turn, realState?.battle?.hand.length, selectedHandIndex]);

  useEffect(() => {
    const el = handTrackRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width ?? el.clientWidth;
      setHandTrackW(w);
    });
    ro.observe(el);
    setHandTrackW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  const seenDealRef = useRef<{ epoch: number; turn: number; keys: Set<string> }>({
    epoch: -1,
    turn: -1,
    keys: new Set(),
  });

  const isChoreoFrozen =
    (choreo.phase === 'discarding' ||
      choreo.phase === 'enemy_turn' ||
      choreo.phase === 'victory_settle' ||
      choreo.phase === 'defeat_settle') &&
    choreo.frozenState !== null;
  const isTurnDiscarding = choreo.phase === 'discarding' || choreo.phase === 'enemy_turn';
  const isSettlingBattleEnd = choreo.phase === 'victory_settle' || choreo.phase === 'defeat_settle';
  const state = isChoreoFrozen ? choreo.frozenState! : realState;
  const battle = state?.battle;

  const handKeys = useMemo(
    () => (battle ? computeStableHandKeys(battle.hand, battleEpoch) : []),
    [battle, battleEpoch],
  );

  const newKeySet = new Set<string>();
  if (battle && !isChoreoFrozen) {
    const prev = seenDealRef.current;
    const isFreshTurn = prev.epoch !== battleEpoch || prev.turn !== battle.turn;
    for (const k of handKeys) {
      if (isFreshTurn || !prev.keys.has(k)) {
        newKeySet.add(k);
      }
    }
  }

  useLayoutEffect(() => {
    if (!battle || isChoreoFrozen) return;
    const prev = seenDealRef.current;
    if (prev.epoch !== battleEpoch || prev.turn !== battle.turn) {
      seenDealRef.current = {
        epoch: battleEpoch,
        turn: battle.turn,
        keys: new Set(handKeys),
      };
    } else {
      for (const k of handKeys) prev.keys.add(k);
    }
  }, [battle, battleEpoch, handKeys, isChoreoFrozen]);

  const selectedCard: HandCardView | null =
    !isChoreoFrozen && battle && selectedHandIndex !== null ? (battle.hand[selectedHandIndex] ?? null) : null;
  const selectedPotion =
    !isChoreoFrozen && state && selectedPotionSlot !== null ? (state.potions[selectedPotionSlot] ?? null) : null;

  const isTargetingCard = Boolean(selectedCard && selectedCard.playable && selectedCard.needsTarget);
  const isTargetingPotion = Boolean(
    selectedPotion && !selectedPotion.empty && selectedPotion.canDrink && selectedPotion.needsTarget,
  );
  const isTargeting = isTargetingCard || isTargetingPotion;

  const activeTargetSlot = (() => {
    if (!isTargeting) return null;
    const validTargets = isTargetingCard
      ? (selectedCard?.validTargets ?? [])
      : (selectedPotion?.validTargets ?? []);
    if (hoveredMonsterSlot !== null && validTargets.includes(hoveredMonsterSlot)) {
      return hoveredMonsterSlot;
    }
    return validTargets[0] ?? null;
  })();

  const selectedCardAccent = selectedCard ? getCardVisualTheme(selectedCard).artAccent : '#ff5a52';

  const recomputeArrow = () => {
    const arenaEl = arenaRef.current;
    if (!arenaEl || !isTargeting || activeTargetSlot === null) {
      setArrow(null);
      return;
    }
    const targetEl = monsterRefs.current[activeTargetSlot];
    if (!targetEl) {
      setArrow(null);
      return;
    }
    const aRect = arenaEl.getBoundingClientRect();
    const tRect = targetEl.getBoundingClientRect();
    let x1 = aRect.width * 0.5;
    let y1 = aRect.height * 0.72;
    let fromTop = false;
    if (isTargetingCard && selectedHandIndex !== null) {
      const hEl = handRefs.current[selectedHandIndex];
      if (hEl) {
        const hRect = hEl.getBoundingClientRect();
        const cardBtn = hEl.querySelector('.sts-card') as HTMLElement | null;
        const baseH = cardBtn ? cardBtn.offsetHeight : hRect.height;
        const liftDelta = 24 + baseH * 0.12;
        x1 = hRect.left - aRect.left + hRect.width * 0.5;
        y1 = hRect.top - aRect.top - liftDelta + 4;
      }
    } else if (isTargetingPotion) {
      x1 = aRect.width * 0.36;
      y1 = 8;
      fromTop = true;
    }
    const x2 = tRect.left - aRect.left + tRect.width * 0.5;
    const y2 = tRect.top - aRect.top + tRect.height * 0.44;
    setArrow({
      x1,
      y1,
      x2,
      y2,
      fromTop,
      accent: isTargetingCard ? '#ff5c54' : '#4ade80',
    });
  };

  useLayoutEffect(() => {
    recomputeArrow();
  }, [isTargeting, activeTargetSlot, selectedHandIndex, selectedPotionSlot, selectedCardAccent]);

  useEffect(() => {
    if (!isTargeting) return undefined;
    window.addEventListener('resize', recomputeArrow);
    return () => window.removeEventListener('resize', recomputeArrow);
  }, [isTargeting, activeTargetSlot, selectedHandIndex]);

  useLayoutEffect(() => {
    const arenaEl = arenaRef.current;
    if (!arenaEl || !cardPlayVfx) {
      setVfxAnchor(null);
      return;
    }
    const aRect = arenaEl.getBoundingClientRect();
    const centerOf = (el: HTMLElement | null): VfxAnchor | null => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: r.left - aRect.left + r.width * 0.5,
        y: r.top - aRect.top + r.height * 0.45,
      };
    };

    if (typeof cardPlayVfx.target === 'number') {
      setVfxAnchor(centerOf(monsterRefs.current[cardPlayVfx.target]));
      return;
    }
    if (cardPlayVfx.target === 'aoe') {
      const liveSlots = (realState?.battle?.monsters ?? [])
        .filter((m) => isValidMonster(m) && !m.gone)
        .map((m) => m.slot);
      const rects = liveSlots
        .map((slot) => monsterRefs.current[slot])
        .filter((el): el is HTMLButtonElement => Boolean(el))
        .map((el) => el.getBoundingClientRect());
      if (rects.length > 0) {
        const minL = Math.min(...rects.map((r) => r.left));
        const maxR = Math.max(...rects.map((r) => r.right));
        const minT = Math.min(...rects.map((r) => r.top));
        const maxB = Math.max(...rects.map((r) => r.bottom));
        setVfxAnchor({
          x: (minL + maxR) * 0.5 - aRect.left,
          y: (minT + maxB) * 0.46 - aRect.top,
        });
        return;
      }
    }
    setVfxAnchor(centerOf(heroRef.current));
  }, [cardPlayVfx]);

  if (!state || !battle) return null;

  const player = battle.player;
  const shownHp = isChoreoFrozen && choreo.simPlayerHp !== null ? choreo.simPlayerHp : player.hp;
  const shownBlock = isChoreoFrozen && choreo.simPlayerBlock !== null ? choreo.simPlayerBlock : player.block;
  const shownEnergy = isChoreoFrozen && choreo.simPlayerEnergy !== null ? choreo.simPlayerEnergy : player.energy;
  const charMeta = getCharacterMeta(state.character);

  const visibleMonsters = battle.monsters.filter(isValidMonster);
  const hideIntents = Boolean(battle.hideIntents || state.relics.some((r) => r.enumName === 'RUNIC_DOME'));
  const hasPlayableCard = battle.hand.some((c) => c.playable);

  const { totalIncomingDamage, projectedHpLoss } = (() => {
    if (hideIntents) return { totalIncomingDamage: 0, projectedHpLoss: 0 };
    const hasIntangible = player.powers.some(
      (pw) => pw.name.toLowerCase().includes('intangible') && pw.amount > 0,
    );
    const bufferStacks =
      player.powers.find((pw) => pw.name.toLowerCase().includes('buffer'))?.amount ?? 0;
    const hasTungstenRod = state.relics.some((r) => r.enumName === 'TUNGSTEN_ROD');
    const hasTorii = state.relics.some((r) => r.enumName === 'TORII');

    let remBlock = shownBlock;
    let remBuffer = bufferStacks;
    let rawIncoming = 0;
    let netHpLoss = 0;

    for (const m of visibleMonsters) {
      if (m.gone || !m.intent.startsWith('ATTACK') || m.intentDamage <= 0) continue;
      const hits = Math.max(1, m.intentHits);
      const perHit = hasIntangible ? Math.min(m.intentDamage, 1) : m.intentDamage;
      for (let h = 0; h < hits; h++) {
        rawIncoming += perHit;
        let unblocked = perHit;
        if (remBlock >= unblocked) {
          remBlock -= unblocked;
          unblocked = 0;
        } else {
          unblocked -= remBlock;
          remBlock = 0;
        }
        if (unblocked > 0) {
          if (hasTorii && unblocked >= 2 && unblocked <= 5) unblocked = 1;
          if (remBuffer > 0) {
            remBuffer -= 1;
            unblocked = 0;
          } else if (hasTungstenRod) {
            unblocked = Math.max(0, unblocked - 1);
          }
          netHpLoss += unblocked;
        }
      }
    }
    return { totalIncomingDamage: rawIncoming, projectedHpLoss: netHpLoss };
  })();

  const handleCardClick = (card: HandCardView) => {
    if (isChoreoFrozen) {
      skipChoreography();
      return;
    }
    if (battle.inputState === 'CARD_SELECT') return;
    if (!card.playable) {
      setSelectedHandIndex(selectedHandIndex === card.handIndex ? null : card.handIndex);
      return;
    }
    if (selectedHandIndex === card.handIndex && !card.needsTarget) {
      const t = card.validTargets[0] ?? 0;
      stepAction(card.playActionBase + t);
      return;
    }
    if (selectedHandIndex === card.handIndex && card.needsTarget && card.validTargets.length === 1) {
      stepAction(card.playActionBase + card.validTargets[0]);
      return;
    }
    setSelectedHandIndex(selectedHandIndex === card.handIndex ? null : card.handIndex);
  };

  const handleMonsterClick = (m: MonsterView) => {
    if (isChoreoFrozen) {
      skipChoreography();
      return;
    }
    if (isTargetingCard && selectedCard && selectedCard.validTargets.includes(m.slot)) {
      stepAction(selectedCard.playActionBase + m.slot);
      return;
    }
    if (isTargetingPotion && selectedPotion && selectedPotion.validTargets.includes(m.slot)) {
      stepAction(selectedPotion.drinkActionBase + m.slot);
      setSelectedPotionSlot(null);
      return;
    }
    const intentZh = hideIntents
      ? { label: '意图已隐藏', desc: '持有「符文圆顶」，无法查看敌人行动意图。' }
      : getIntentZh(m.intent);
    const powerLines = m.powers
      .map((pw) => {
        const z = getMonsterStatusZh(pw.name);
        return `• ${z.name} (${pw.amount})：${z.desc}`;
      })
      .join('\n');
    setInspectInfo({
      title: getMonsterZh(m.enumName),
      subtitle: `HP ${m.hp}/${m.maxHp} · 格挡 ${m.block} · 意图：${intentZh.label}${!hideIntents && m.intentDamage > 0 ? ` ${m.intentDamage}${m.intentHits > 1 ? `×${m.intentHits}` : ''}` : ''}`,
      body: `${intentZh.desc}${powerLines ? `\n\n当前状态：\n${powerLines}` : ''}`,
    });
  };

  const playerPopups = popups.filter((p) => p.target === 'player');
  const stanceInfo = getStanceZh(player.stance);
  const showStance = player.stance !== 'NEUTRAL';
  const playerAuraClass =
    player.stance === 'WRATH'
      ? 'stance-wrath'
      : player.stance === 'CALM'
        ? 'stance-calm'
        : player.stance === 'DIVINITY'
          ? 'stance-divinity'
          : '';

  const handCount = battle.hand.length;
  const handOverlapPx = (() => {
    if (handCount <= 1 || handTrackW <= 0) return 0;
    const sampleW = handRefs.current[0]?.offsetWidth || 124;
    const safeTrackW = Math.max(200, handTrackW - 24);
    const desiredGap = 4;
    const needed = handCount * sampleW + (handCount - 1) * desiredGap;
    if (needed <= safeTrackW) return -2;
    const step = (safeTrackW - sampleW) / (handCount - 1);
    return Math.max(-Math.round(sampleW * 0.52), Math.floor(step - sampleW));
  })();
  let dealOrdinal = 0;

  const monsterScaleFactor = visibleMonsters.length >= 4 ? 0.78 : visibleMonsters.length === 3 ? 0.88 : 1;

  return (
    <div
      ref={arenaRef}
      onClick={() => {
        if (isChoreoFrozen) {
          skipChoreography();
          return;
        }
        if (selectedHandIndex !== null) setSelectedHandIndex(null);
        if (selectedPotionSlot !== null) setSelectedPotionSlot(null);
      }}
      className="relative flex flex-1 flex-col justify-between overflow-hidden"
      style={{
        paddingLeft: 'calc(clamp(8px, 1.4cqw, 22px) + var(--safe-left, 0px))',
        paddingRight: 'calc(clamp(8px, 1.4cqw, 22px) + var(--safe-right, 0px))',
        paddingBottom: 'var(--safe-bottom-slim, 4px)',
      }}
    >
      {/* LAYER 0: Act-Specific Architectural Spire Backdrop + Perspective Stone Floor */}
      <ActBackdrop act={state.act} />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0"
        style={{
          height: '44%',
          background: 'var(--stage-floor-surface)',
        }}
      />

      {/* LAYER 3: Authentic STS Segmented Targeting Arrow & Combat Impact VFX */}
      <VfxLayer arrow={arrow} cardPlayVfx={cardPlayVfx} vfxAnchor={vfxAnchor} />

      {/* LAYER 3: Authentic Slay the Spire Full-Width Horizontal Slash Turn Banner */}
      <AnimatePresence>
        {choreo.bannerText && (
          <motion.div
            key={`${choreo.phase}-${choreo.bannerText}`}
            initial={{ opacity: 0, scaleY: 0.75 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0.85 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-none absolute inset-x-0 top-[28%] z-40 flex flex-col items-center justify-center py-3"
            style={{
              background:
                choreo.bannerTone === 'enemy'
                  ? 'linear-gradient(90deg, transparent 0%, rgba(110, 18, 22, 0.88) 22%, rgba(145, 24, 28, 0.92) 50%, rgba(110, 18, 22, 0.88) 78%, transparent 100%)'
                  : 'linear-gradient(90deg, transparent 0%, rgba(20, 26, 36, 0.88) 22%, rgba(28, 36, 48, 0.94) 50%, rgba(20, 26, 36, 0.88) 78%, transparent 100%)',
              borderTop:
                choreo.bannerTone === 'enemy'
                  ? '1.5px solid rgba(252, 165, 165, 0.52)'
                  : '1.5px solid rgba(247, 207, 115, 0.62)',
              borderBottom:
                choreo.bannerTone === 'enemy'
                  ? '1.5px solid rgba(252, 165, 165, 0.52)'
                  : '1.5px solid rgba(247, 207, 115, 0.62)',
            }}
          >
            <div
              className="sts-stroke-strong font-serif font-extrabold tracking-[0.18em]"
              style={{
                fontSize: 'clamp(20px, 3.2cqh, 36px)',
                color: choreo.bannerTone === 'enemy' ? '#ffd4d4' : '#fae09e',
              }}
            >
              {choreo.bannerText}
            </div>
            {choreo.activeEnemyActionText && (
              <div
                className="sts-stroke mt-1 font-semibold flex items-center gap-2"
                style={{ fontSize: 'var(--text-caption)', color: '#f5efe2' }}
              >
                <span>{choreo.activeEnemyActionText}</span>
                <span style={{ fontSize: 'var(--text-micro)', color: '#c4bba8' }}>(轻点跳过)</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiet Ambient Encounter & Turn Telemetry (Top-Left, unobtrusive) */}
      <div className="relative z-15 flex items-center justify-between gap-2 pt-0.5 shrink-0 pointer-events-none">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="sts-stage-text font-serif font-bold whitespace-nowrap"
            style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
          >
            第 {battle.turn + 1} 回合 · {getEncounterZh(battle.encounter)}
          </span>
          {!isChoreoFrozen && !hideIntents && totalIncomingDamage > 0 && projectedHpLoss > 0 && (
            <span
              className="sts-stroke tabular-nums inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono font-bold"
              style={{
                fontSize: 'var(--text-micro)',
                background: 'rgba(130, 18, 22, 0.72)',
                border: '1px solid rgba(248, 113, 113, 0.55)',
                color: '#fecaca',
              }}
            >
              来袭 {totalIncomingDamage} · 预计 -{projectedHpLoss}
            </span>
          )}
          {!isChoreoFrozen && hideIntents && (
            <span
              className="rounded px-1.5 py-0.5 font-semibold"
              style={{
                fontSize: 'var(--text-micro)',
                background: 'var(--dome-bg)',
                border: '1px solid var(--dome-border)',
                color: 'var(--dome-color)',
              }}
            >
              符文圆顶
            </span>
          )}
        </div>

        {/* Targeting Prompt Pill (top-right, pointer-events-auto) */}
        <AnimatePresence>
          {isTargeting && (
            <motion.div
              key="targeting-hint"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14 }}
              className="pointer-events-auto sts-iron-panel-gold flex items-center gap-2 rounded-full px-3 py-0.5"
            >
              <span className="font-bold whitespace-nowrap" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}>
                {isTargetingCard && selectedCard
                  ? `选择目标打出「${getCardZh(selectedCard.enumName, selectedCard.upgraded).name}」`
                  : '选择目标投掷药水'}
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedHandIndex(null);
                  setSelectedPotionSlot(null);
                }}
                className="pressable rounded-full px-2 py-0.5 font-semibold cursor-pointer"
                style={{ fontSize: 'var(--text-micro)', background: 'var(--card-well)', color: 'var(--ink-soft)' }}
              >
                取消
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* LAYER 1: Authentic Slay the Spire Open Dungeon Battlefield Stage (ZERO dashboard boxes!) */}
      <div
        className={`relative z-10 flex flex-1 items-end justify-between min-h-0 px-[clamp(14px,4cqw,64px)] pb-[clamp(8px,4.5cqh,48px)] ${
          choreo.playerReact === 'hit' || monsterHitSlots.length > 0 ? 'arena-shake' : ''
        }`}
      >
        {/* LEFT STAGE: Free-Standing Hero on Dungeon Floor */}
        <div
          ref={heroRef}
          className="relative flex flex-col items-center shrink-0"
          style={{ width: 'clamp(146px, 24cqw, 248px)' }}
        >
          {/* Floating Damage / Block / Heal Popups above Hero */}
          <div className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1">
            <AnimatePresence>
              {playerPopups.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ opacity: 0, y: 12, scale: 0.85 }}
                  animate={{ opacity: 1, y: -18, scale: 1.15 }}
                  exit={{ opacity: 0, y: -34 }}
                  transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
                  className="sts-stroke-strong tabular-nums font-serif font-extrabold whitespace-nowrap"
                  style={{
                    fontSize: 'clamp(18px, 2.5cqh, 28px)',
                    color:
                      p.tone === 'damage'
                        ? '#ff5a52'
                        : p.tone === 'block'
                          ? '#66d4ff'
                          : p.tone === 'heal'
                            ? '#68f782'
                            : '#fae08c',
                  }}
                >
                  {p.text}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          {/* Defect Orbiting Orbs Halo Arc ABOVE Hero's Head (Authentic STS!) */}
          {player.orbSlots > 0 && (
            <DefectOrbArc
              orbs={player.orbs}
              onInspectOrb={(orb, idx) => {
                const ozh = getOrbZh(orb.type);
                setInspectInfo({
                  title: `${ozh.name}（充能球栏位 ${idx + 1}）`,
                  subtitle: orb.type === 'EMPTY' ? '空充能球栏位' : `被动 ${orb.passive} / 激发 ${orb.evoke}`,
                  body: ozh.desc,
                });
              }}
            />
          )}

          {/* Watcher Active Stance Floating Crest */}
          {showStance && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setInspectInfo({
                  title: `姿态：${stanceInfo.name}`,
                  subtitle: '观者姿态机制',
                  body: stanceInfo.desc,
                });
              }}
              className="sts-stroke pressable mb-1 rounded-full px-2.5 py-0.5 font-serif font-extrabold cursor-pointer"
              style={{
                fontSize: 'var(--text-micro)',
                background: `color-mix(in srgb, ${stanceInfo.color} 32%, rgba(12,14,20,0.85))`,
                border: `1.5px solid ${stanceInfo.color}`,
                color: '#fffcf2',
              }}
            >
              {stanceInfo.name}
            </button>
          )}

          {/* Free-Standing Hero Figure with Ground Shadow & Living Idle Animation */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              if (isChoreoFrozen) {
                skipChoreography();
                return;
              }
              setActiveModal('hero');
            }}
            title={`${charMeta.name}（点击查看英雄档案与完整状态）`}
            className={`relative flex items-end justify-center cursor-pointer bg-transparent border-0 p-0 ${playerAuraClass} ${
              choreo.playerReact === 'hit'
                ? 'hero-hit-highlight'
                : choreo.playerReact === 'blocked'
                  ? 'hero-block-highlight'
                  : cardPlayVfx && (cardPlayVfx.kind === 'attack' || cardPlayVfx.kind === 'attack-aoe')
                    ? 'hero-attack-lunge'
                    : ''
            }`}
            style={{
              width: 'var(--hero-sprite-sz)',
              height: 'var(--hero-sprite-sz)',
            }}
          >
            {/* Ground Contact Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[2%] left-1/2 -translate-x-1/2 rounded-full"
              style={{
                width: '78%',
                height: '16%',
                background: 'var(--sts-ground-shadow)',
              }}
            />
            <div className="sts-idle-breathe relative z-10 w-full h-full flex items-end justify-center">
              <HeroArt
                character={state.character}
                className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.68)]"
              />
            </div>
          </button>

          {/* Hero HP & Block Bar directly below Hero's feet */}
          <div className="mt-1 w-full" style={{ maxWidth: 'clamp(132px, 16.5cqw, 206px)' }}>
            <HpBlockBar
              hp={shownHp}
              maxHp={player.maxHp}
              block={shownBlock}
              incomingDamage={!isChoreoFrozen ? projectedHpLoss : 0}
            />
          </div>

          {/* Hero Power Icons Row directly beneath HP bar (fixed min-h prevents jump) */}
          <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1 min-h-[26px]">
            {player.powers.map((pw) => {
              const z = getPlayerStatusZh(pw.name);
              return (
                <StatusBadge
                  key={pw.id}
                  rawName={pw.name}
                  zhName={z.name}
                  amount={pw.amount}
                  flagOnly={pw.flagOnly}
                  kind={z.kind}
                  variant="icon"
                  onClick={() =>
                    setInspectInfo({
                      title: `${z.name}${pw.flagOnly ? '' : ` (${pw.amount})`}`,
                      subtitle: '玩家状态效果',
                      body: z.desc || pw.name,
                    })
                  }
                />
              );
            })}
          </div>
        </div>

        {/* RIGHT STAGE: Free-Standing Monsters Formation on Dungeon Floor */}
        <div
          className="flex flex-1 items-end justify-evenly min-w-0"
          style={{ gap: 'clamp(6px, 1.8cqw, 28px)', paddingLeft: 'clamp(8px, 3cqw, 44px)' }}
        >
          {visibleMonsters.map((m, mIdx) => {
            const mTheme = getMonsterVisualTheme(m.enumName);
            const isValidCardTarget = isTargetingCard && selectedCard?.validTargets.includes(m.slot);
            const isValidPotionTarget = isTargetingPotion && selectedPotion?.validTargets.includes(m.slot);
            const isValidTarget = Boolean(isValidCardTarget || isValidPotionTarget);
            const isHoveredTarget = isValidTarget && activeTargetSlot === m.slot;
            const isActiveAttacker = isChoreoFrozen && choreo.activeEnemySlot === m.slot;
            const isBeingHit = monsterHitSlots.includes(m.slot);
            const isDefeatedNow = isChoreoFrozen && choreo.defeatedSlots.includes(m.slot);
            const shownMonsterHp =
              isChoreoFrozen && choreo.simMonsterHp && choreo.simMonsterHp[m.slot] !== undefined
                ? choreo.simMonsterHp[m.slot]
                : m.hp;
            const shownMonsterBlock =
              isChoreoFrozen && choreo.simMonsterBlock && choreo.simMonsterBlock[m.slot] !== undefined
                ? choreo.simMonsterBlock[m.slot]
                : m.block;

            const mPopups = popups.filter((p) => p.target === m.slot);
            const intentZh = hideIntents
              ? { label: '???', desc: '持有「符文圆顶」，无法查看敌人意图。' }
              : getIntentZh(m.intent);
            const isAttackIntent = !hideIntents && !m.gone && m.intent.startsWith('ATTACK') && m.intentDamage > 0;

            const previewDmg =
              isValidCardTarget && selectedCard && selectedCard.previewDamage[m.slot] !== undefined
                ? selectedCard.previewDamage[m.slot]
                : null;
            const isLethal =
              previewDmg !== null &&
              !m.gone &&
              previewDmg * Math.max(1, selectedCard?.hits ?? 1) >= m.hp + m.block;

            return (
              <div
                key={m.slot}
                className="relative flex flex-col items-center min-w-0"
                style={{
                  width:
                    visibleMonsters.length === 1
                      ? 'clamp(150px, 24cqw, 240px)'
                      : visibleMonsters.length === 2
                        ? 'clamp(132px, 19cqw, 210px)'
                        : 'clamp(108px, 15cqw, 178px)',
                  opacity: m.gone
                    ? 0.24
                    : isChoreoFrozen && choreo.activeEnemySlot !== null && !isActiveAttacker
                      ? 0.68
                      : 1,
                  transition: 'opacity 180ms ease',
                }}
              >
                {/* Floating Damage / Block Popups over Monster */}
                <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-35 flex flex-col items-center gap-0.5">
                  <AnimatePresence>
                    {mPopups.map((p) => (
                      <motion.span
                        key={p.id}
                        initial={{ opacity: 0, y: 12, scale: 0.85 }}
                        animate={{ opacity: 1, y: -18, scale: 1.18 }}
                        exit={{ opacity: 0, y: -34 }}
                        transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
                        className="sts-stroke-strong tabular-nums font-serif font-extrabold whitespace-nowrap"
                        style={{
                          fontSize: 'clamp(18px, 2.5cqh, 28px)',
                          color:
                            p.tone === 'damage'
                              ? '#ff5a52'
                              : p.tone === 'block'
                                ? '#66d4ff'
                                : '#68f782',
                        }}
                      >
                        {p.text}
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Authentic Floating STS Intent Telegraph directly above Monster's Head (zero bulky box!) */}
                <div className="h-[clamp(24px,3.6cqh,34px)] flex items-center justify-center mb-0.5">
                  {!m.gone && !isDefeatedNow && (
                    <div
                      className={`sts-intent-bob inline-flex items-center gap-1 select-none`}
                      style={{ animationDelay: `${mIdx * 0.28}s` }}
                      title={`${intentZh.label}：${intentZh.desc}`}
                    >
                      <IntentGlyph
                        intent={hideIntents ? 'UNKNOWN' : m.intent}
                        style={{
                          width: 'clamp(18px, 2.5cqh, 26px)',
                          height: 'clamp(18px, 2.5cqh, 26px)',
                          filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.9))',
                          color: isActiveAttacker ? '#ffdf6b' : undefined,
                        }}
                      />
                      {!hideIntents && m.intentDamage > 0 ? (
                        <span
                          className="sts-stroke-strong tabular-nums font-serif font-extrabold leading-none"
                          style={{
                            fontSize: 'clamp(15px, 2.2cqh, 23px)',
                            color: isActiveAttacker ? '#ffe066' : '#fff7eb',
                          }}
                        >
                          {m.intentDamage}
                          {m.intentHits > 1 ? `×${m.intentHits}` : ''}
                        </span>
                      ) : (
                        <span
                          className="sts-stage-text font-serif font-bold leading-none whitespace-nowrap"
                          style={{
                            fontSize: 'var(--text-micro)',
                            color: isAttackIntent ? 'var(--hp)' : 'var(--ink)',
                          }}
                        >
                          {intentZh.label}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Free-Standing Monster Sprite Hitbox + 4-Corner STS Targeting Reticle */}
                <button
                  ref={(el) => {
                    monsterRefs.current[m.slot] = el;
                  }}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleMonsterClick(m);
                  }}
                  onMouseEnter={() => setHoveredMonsterSlot(m.slot)}
                  onMouseLeave={() => setHoveredMonsterSlot(null)}
                  className={`relative flex items-end justify-center cursor-pointer bg-transparent border-0 p-0 ${
                    isDefeatedNow
                      ? 'sts-monster-defeated'
                      : isActiveAttacker
                        ? 'enemy-acting'
                        : isBeingHit
                          ? 'enemy-hit-highlight'
                          : ''
                  }`}
                  style={{
                    width: `calc(var(--monster-sprite-sz) * ${monsterScaleFactor})`,
                    height: `calc(var(--monster-sprite-sz) * ${monsterScaleFactor})`,
                  }}
                >
                  {/* Iconic 4-Corner STS Targeting Reticle Brackets */}
                  {isValidTarget && !m.gone && (
                    <div
                      className={`pointer-events-none absolute -inset-1.5 z-25 ${
                        isHoveredTarget ? 'sts-reticle-pulse' : ''
                      }`}
                    >
                      <span
                        className="absolute top-0 left-0 w-3.5 h-3.5 border-t-[3px] border-l-[3px] rounded-tl-[2px]"
                        style={{ borderColor: isHoveredTarget ? '#ff5c54' : '#f7cf73' }}
                      />
                      <span
                        className="absolute top-0 right-0 w-3.5 h-3.5 border-t-[3px] border-r-[3px] rounded-tr-[2px]"
                        style={{ borderColor: isHoveredTarget ? '#ff5c54' : '#f7cf73' }}
                      />
                      <span
                        className="absolute bottom-0 left-0 w-3.5 h-3.5 border-b-[3px] border-l-[3px] rounded-bl-[2px]"
                        style={{ borderColor: isHoveredTarget ? '#ff5c54' : '#f7cf73' }}
                      />
                      <span
                        className="absolute bottom-0 right-0 w-3.5 h-3.5 border-b-[3px] border-r-[3px] rounded-br-[2px]"
                        style={{ borderColor: isHoveredTarget ? '#ff5c54' : '#f7cf73' }}
                      />

                      {/* Preview Damage / Lethal Tag */}
                      {previewDmg !== null && (
                        <span
                          className="sts-stroke-strong tabular-nums absolute -top-2.5 right-0 rounded px-1.5 py-0.5 font-mono font-extrabold leading-none shadow-md"
                          style={{
                            fontSize: 'var(--text-micro)',
                            background: isLethal ? '#b91c1c' : 'rgba(18, 22, 30, 0.9)',
                            border: `1.5px solid ${isLethal ? '#fca5a5' : '#f7cf73'}`,
                            color: isLethal ? '#fff' : '#fde047',
                          }}
                        >
                          {isLethal ? `⚡斩杀 ${previewDmg}` : `-${previewDmg}`}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Ground Contact Shadow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-[2%] left-1/2 -translate-x-1/2 rounded-full"
                    style={{
                      width: '76%',
                      height: '16%',
                      background: 'var(--sts-ground-shadow)',
                    }}
                  />

                  {/* Monster Woodcut Figure with Staggered Breathing */}
                  <div
                    className="sts-idle-breathe relative z-10 w-full h-full flex items-end justify-center"
                    style={{ animationDelay: `${mIdx * 0.45}s` }}
                  >
                    <MonsterArt
                      enumName={m.enumName}
                      accent={mTheme.accent}
                      className="w-full h-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.68)]"
                    />
                  </div>
                </button>

                {/* Monster HP & Block Bar directly below Monster's feet */}
                <div
                  className="mt-1 w-full transition-opacity duration-300"
                  style={{
                    maxWidth: 'clamp(112px, 14cqw, 176px)',
                    opacity: isDefeatedNow ? 0 : 1,
                  }}
                >
                  <HpBlockBar hp={shownMonsterHp} maxHp={m.maxHp} block={shownMonsterBlock} compact />
                </div>

                {/* Quiet Monster Nameplate */}
                <div
                  className="sts-stage-text mt-0.5 font-serif font-bold truncate max-w-full text-center leading-snug py-[2px] px-[3px] transition-opacity duration-300"
                  style={{
                    fontSize: 'var(--text-micro)',
                    color: m.gone ? 'var(--ink-muted)' : 'var(--ink)',
                    opacity: isDefeatedNow ? 0 : 1,
                  }}
                >
                  {getMonsterZh(m.enumName)}
                  {m.gone && (m.halfDead ? ' (重生)' : '')}
                </div>

                {/* Monster Compact STS Power Icon Row */}
                <div
                  className="mt-0.5 flex flex-wrap items-center justify-center gap-1 min-h-[24px] transition-opacity duration-300"
                  style={{ opacity: isDefeatedNow ? 0 : 1 }}
                >
                  {m.powers.map((pw) => {
                    const z = getMonsterStatusZh(pw.name);
                    return (
                      <StatusBadge
                        key={pw.id}
                        rawName={pw.name}
                        zhName={z.name}
                        amount={pw.amount}
                        kind={z.kind}
                        variant="icon"
                        compact
                        onClick={() =>
                          setInspectInfo({
                            title: `${getMonsterZh(m.enumName)} · ${z.name} (${pw.amount})`,
                            subtitle: '敌人状态效果',
                            body: z.desc || pw.name,
                          })
                        }
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* LAYER 4: Combat Card Select Overlay (Scry / Discovery / Exhume / Discard / Retain / Wish) */}
      {!isChoreoFrozen && battle.inputState === 'CARD_SELECT' && (
        <div className="sts-iron-panel-gold absolute inset-3 z-45 flex flex-col justify-between rounded-xl p-4">
          <div className="flex items-center justify-between gap-3 shrink-0">
            <div>
              <div className="font-serif font-bold" style={{ fontSize: 'var(--text-heading)' }}>
                {getCombatSelectTaskZh(battle.selectTask, battle.selectPickCount)}
              </div>
              {state.multiSelect.active && (
                <div className="tabular-nums mt-0.5 font-mono" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                  已选 {state.multiSelect.picked?.length ?? 0} 张（上限 {state.multiSelect.pickCount ?? 0}）
                </div>
              )}
            </div>
            {state.multiSelect.active && state.multiSelect.confirmActionId !== undefined && (
              <button
                type="button"
                disabled={!state.multiSelect.canConfirm}
                onClick={() => stepAction(state.multiSelect.confirmActionId!)}
                className="sts-plaque-btn sts-plaque-gold px-5 py-1.5 cursor-pointer disabled:opacity-40"
                style={{ fontSize: 'var(--text-body)' }}
              >
                确认选择
              </button>
            )}
          </div>

          <div
            className="scroll-y my-2 grid content-start gap-3 pt-4 pb-2 px-3 flex-1"
            style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(clamp(124px, 14.5cqw, 168px), 1fr))' }}
          >
            {state.choices.map((ch) => {
              if (ch.kind === 'CARD' && ch.card) {
                return (
                  <CardTile
                    key={ch.actionId}
                    card={ch.card}
                    picked={Boolean(ch.picked)}
                    disabled={!ch.valid}
                    size="grid"
                    onClick={() => ch.valid && stepAction(ch.actionId)}
                  />
                );
              }
              if (ch.kind === 'STANCE' && ch.stance) {
                const stInfo = getStanceZh(ch.stance);
                return (
                  <button
                    key={ch.actionId}
                    type="button"
                    disabled={!ch.valid}
                    onClick={() => stepAction(ch.actionId)}
                    className="pressable sts-iron-panel hover-lift flex flex-col justify-center rounded-xl p-3 text-left cursor-pointer"
                    style={{ border: `2px solid ${stInfo.color}` }}
                  >
                    <div className="font-bold" style={{ fontSize: 'var(--text-heading)', color: stInfo.color }}>
                      进入{stInfo.name}
                    </div>
                    <p className="mt-1.5" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                      {stInfo.desc}
                    </p>
                  </button>
                );
              }
              return (
                <button
                  key={ch.actionId}
                  type="button"
                  disabled={!ch.valid}
                  onClick={() => stepAction(ch.actionId)}
                  className="sts-plaque-btn sts-plaque-teal flex items-center justify-center p-3 cursor-pointer"
                  style={{ fontSize: 'var(--text-body)' }}
                >
                  跳过选择
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* LAYER 2: Iconic Slay the Spire Bottom HUD Corners + Fanned Arc Hand */}
      <div className="relative z-20 flex items-end justify-between gap-[clamp(6px,1cqw,16px)] shrink-0">
        {/* Untargeted Card Confirm Pill (floats cleanly above hand, zero stage shift) */}
        <AnimatePresence>
          {selectedCard && selectedCard.playable && !selectedCard.needsTarget && (
            <motion.div
              key={`confirm-${selectedCard.handIndex}`}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.96 }}
              transition={{ duration: 0.14 }}
              className="pointer-events-auto sts-iron-panel-gold absolute bottom-full left-1/2 -translate-x-1/2 mb-1 z-35 flex items-center gap-2 rounded-full px-1.5 py-1"
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepAction(selectedCard.playActionBase + (selectedCard.validTargets[0] ?? 0));
                }}
                className="sts-plaque-btn sts-plaque-gold rounded-full px-4 py-1 cursor-pointer whitespace-nowrap"
                style={{ fontSize: 'var(--text-caption)' }}
              >
                打出「{getCardZh(selectedCard.enumName, selectedCard.upgraded).name}」（或再点一次）
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedHandIndex(null);
                }}
                className="pressable rounded-full px-2.5 py-1 font-semibold cursor-pointer whitespace-nowrap"
                style={{ fontSize: 'var(--text-caption)', background: 'var(--card-well)', color: 'var(--ink-soft)' }}
              >
                取消
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BOTTOM-LEFT: Iconic Circular Energy Orb + Draw Pile Medallion */}
        <div
          className="flex flex-col items-center justify-end gap-[clamp(6px,1cqh,12px)] shrink-0 pb-1"
          style={{ width: 'var(--pile-col-w)' }}
        >
          <EnergyMeter
            energy={shownEnergy}
            baseMax={player.energyPerTurn ?? 3}
            accent={charMeta.accent}
            turn={battle.turn}
            character={state.character}
          />

          <PileMedallion
            kind="draw"
            count={battle.drawPile.length}
            label="抽牌堆"
            onClick={() => setActiveModal('draw')}
          />
        </div>

        {/* CENTER: Classic Fanned Arc Hand */}
        <div ref={handTrackRef} className="relative flex flex-1 items-end justify-center min-w-0">
          <div
            className="flex w-full items-end justify-center pb-[clamp(6px,1.2cqh,12px)] px-1 overflow-visible"
            style={{
              paddingTop: 'var(--hand-pad-top)',
              gap: handOverlapPx < 0 ? '0px' : 'clamp(3px, 0.45cqw, 8px)',
              minHeight: 'calc(var(--hand-card-h) + var(--hand-pad-top) + 4px)',
            }}
          >
            {battle.hand.length === 0 ? (
              <div className="sts-stage-text my-auto font-serif font-semibold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink-muted)' }}>
                当前无手牌
              </div>
            ) : (
              battle.hand.map((card, i) => {
                const stableKey = handKeys[i];
                const isNew = newKeySet.has(stableKey);
                const delayIdx = isNew ? dealOrdinal++ : 0;
                const mid = (handCount - 1) / 2;
                const delta = i - mid;
                const norm = mid > 0 ? delta / mid : 0;
                // Authentic gentle STS hand fan arc: center arches gently UP, outer corners stay 100% inside bottom edge
                const fanRotate = handCount >= 2 ? norm * Math.min(5.5, handCount * 0.85) : 0;
                const fanOffsetY = handCount >= 3 ? (norm * norm - 1) * Math.min(9, handCount * 1.2) : 0;
                const isSel = selectedHandIndex === card.handIndex;
                const isHov = canHover && hoveredHandIdx === card.handIndex;
                const activeFocusIdx = selectedHandIndex ?? hoveredHandIdx;
                // Smoothly part adjacent cards when hovering/selecting in an overlapped fan (signature STS feel!)
                const neighborShiftPx =
                  activeFocusIdx !== null && activeFocusIdx !== card.handIndex
                    ? card.handIndex < activeFocusIdx
                      ? Math.max(-18, handOverlapPx < -4 ? -14 : -6)
                      : Math.min(18, handOverlapPx < -4 ? 14 : 6)
                    : 0;

                return (
                  <div
                    key={stableKey}
                    ref={(el) => {
                      handRefs.current[card.handIndex] = el;
                    }}
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0"
                    style={{
                      marginLeft: i === 0 ? 0 : handOverlapPx,
                      zIndex: isSel ? 32 : isHov ? 28 : i + 1,
                      position: 'relative',
                      transform: neighborShiftPx ? `translateX(${neighborShiftPx}px)` : undefined,
                      transition: 'transform 170ms var(--ease-out)',
                    }}
                  >
                    <CardTile
                      card={card}
                      size="hand"
                      selected={isSel}
                      disabled={!card.playable || isChoreoFrozen}
                      fanRotate={fanRotate}
                      fanOffsetY={fanOffsetY}
                      animateDeal={isNew}
                      dealDelay={delayIdx * 0.04}
                      discarding={isTurnDiscarding || (isSettlingBattleEnd && choreo.playedHandIndex === card.handIndex)}
                      onClick={() => handleCardClick(card)}
                      onHoverChange={canHover ? (h) => setHoveredHandIdx(h ? card.handIndex : null) : undefined}
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* BOTTOM-RIGHT: Iconic STS End Turn Plaque + Discard & Exhaust Piles */}
        <div
          className="flex flex-col items-center justify-end gap-[clamp(6px,1cqh,12px)] shrink-0 pb-1"
          style={{ width: 'var(--endturn-col-w)' }}
        >
          {/* End Turn Beveled Battle Plaque (glows gold when no playable cards remain!) */}
          <button
            type="button"
            disabled={!battle.canEndTurn || isChoreoFrozen}
            onClick={(e) => {
              e.stopPropagation();
              stepAction(battle.endTurnActionId);
            }}
            className={`sts-plaque-btn w-full py-[clamp(7px,1.15cqh,13px)] px-2 cursor-pointer disabled:opacity-45 ${
              isChoreoFrozen
                ? 'sts-plaque-crimson'
                : !hasPlayableCard
                  ? 'sts-plaque-gold sts-endturn-ready'
                  : 'sts-plaque-teal'
            }`}
            style={{ fontSize: 'var(--text-body)' }}
          >
            <span className="sts-plaque-text block leading-none whitespace-nowrap">
              {isSettlingBattleEnd
                ? '结算中'
                : isChoreoFrozen
                  ? '敌方回合'
                  : '结束回合'}
            </span>
          </button>

          {/* Bottom-Right Pile Medallions: Exhaust (when > 0) + Discard */}
          <div className="flex items-end justify-center gap-2">
            {battle.exhaustPile.length > 0 && (
              <PileMedallion
                kind="exhaust"
                count={battle.exhaustPile.length}
                label="消耗"
                small
                onClick={() => setActiveModal('exhaust')}
              />
            )}
            <PileMedallion
              kind="discard"
              count={battle.discardPile.length}
              label="弃牌堆"
              onClick={() => setActiveModal('discard')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/** Authentic Slay the Spire Orbiting Defect Orbs Arc hovering above Defect's head */
function DefectOrbArc({
  orbs,
  onInspectOrb,
}: {
  orbs: OrbView[];
  onInspectOrb: (orb: OrbView, idx: number) => void;
}) {
  const n = orbs.length;
  return (
    <div
      className="relative flex items-end justify-center mb-0.5 pointer-events-auto"
      style={{ gap: n > 5 ? '2px' : '5px' }}
    >
      {orbs.map((orb, idx) => {
        const mid = (n - 1) / 2;
        const norm = mid > 0 ? (idx - mid) / mid : 0;
        const arcY = norm * norm * Math.min(12, n * 1.8);
        const isNextEvoke = idx === 0 && orb.type !== 'EMPTY';
        const orbColor =
          orb.type === 'LIGHTNING'
            ? '#fbbf24'
            : orb.type === 'FROST'
              ? '#38bdf8'
              : orb.type === 'DARK'
                ? '#a855f7'
                : orb.type === 'PLASMA'
                  ? '#fb923c'
                  : '#64748b';
        return (
          <button
            key={idx}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onInspectOrb(orb, idx);
            }}
            title={
              orb.type === 'EMPTY'
                ? `空充能球栏位 #${idx + 1}`
                : `${getOrbZh(orb.type).name} · 被动 ${orb.passive} / 激发 ${orb.evoke}`
            }
            className="pressable relative flex items-center justify-center rounded-full cursor-pointer shrink-0"
            style={{
              width: isNextEvoke ? 'clamp(28px, 3.6cqh, 38px)' : 'clamp(24px, 3.1cqh, 32px)',
              height: isNextEvoke ? 'clamp(28px, 3.6cqh, 38px)' : 'clamp(24px, 3.1cqh, 32px)',
              transform: `translateY(${arcY.toFixed(1)}px)`,
              background:
                orb.type === 'EMPTY'
                  ? 'rgba(14, 18, 26, 0.45)'
                  : `radial-gradient(circle at 35% 30%, color-mix(in srgb, ${orbColor} 65%, #fff), color-mix(in srgb, ${orbColor} 35%, #111) 80%)`,
              border:
                orb.type === 'EMPTY'
                  ? '1.5px dashed rgba(148, 163, 184, 0.5)'
                  : `1.5px solid ${orbColor}`,
              boxShadow: orb.type === 'EMPTY' ? undefined : `0 0 10px ${orbColor}80`,
            }}
          >
            <OrbGlyph type={orb.type} style={{ width: '62%', height: '62%' }} />
            {orb.type !== 'EMPTY' && (
              <>
                <span
                  className="sts-stroke-strong tabular-nums absolute -bottom-[3px] -left-[3px] font-mono font-extrabold leading-none"
                  style={{ fontSize: '9.5px', color: '#78f78e' }}
                >
                  {orb.passive}
                </span>
                <span
                  className="sts-stroke-strong tabular-nums absolute -bottom-[3px] -right-[3px] font-mono font-extrabold leading-none"
                  style={{ fontSize: '9.5px', color: '#fffcf2' }}
                >
                  {orb.evoke}
                </span>
              </>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Iconic Slay the Spire Bottom-Corner Card Pile Medallion (Draw / Discard / Exhaust) */
function PileMedallion({
  kind,
  count,
  label,
  small = false,
  onClick,
}: {
  kind: 'draw' | 'discard' | 'exhaust';
  count: number;
  label: string;
  small?: boolean;
  onClick: () => void;
}) {
  const accent = kind === 'draw' ? '#59c8f8' : kind === 'exhaust' ? '#c084fc' : '#e6a84c';
  const badgeBg =
    kind === 'draw'
      ? 'linear-gradient(180deg, #2e7fb8, #194c73)'
      : kind === 'exhaust'
        ? 'linear-gradient(180deg, #7e3fb8, #4b1d75)'
        : 'linear-gradient(180deg, #b83b33, #7a1c17)';

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      title={`查看${label}（${count}张）`}
      className="pressable relative flex flex-col items-center justify-center cursor-pointer shrink-0 group"
    >
      <div
        className="relative flex items-center justify-center rounded-full"
        style={{
          width: small ? 'calc(var(--pile-sz) * 0.78)' : 'var(--pile-sz)',
          height: small ? 'calc(var(--pile-sz) * 0.78)' : 'var(--pile-sz)',
          background: 'radial-gradient(circle at 38% 32%, #313844 0%, #191d24 72%, #101318 100%)',
          border: `2px solid color-mix(in srgb, ${accent} 70%, #5b6370)`,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255, 248, 228, 0.2)',
        }}
      >
        {/* Layered Mini Cards Silhouette */}
        <svg viewBox="0 0 36 36" className="w-[62%] h-[62%]" aria-hidden="true">
          <rect
            x="8"
            y="8"
            width="16"
            height="21"
            rx="2.5"
            transform={kind === 'draw' ? 'rotate(-10 16 18)' : 'rotate(10 16 18)'}
            fill={accent}
            fillOpacity="0.22"
            stroke={accent}
            strokeWidth="1.8"
          />
          <rect
            x="12"
            y="6"
            width="16"
            height="21"
            rx="2.5"
            transform={kind === 'draw' ? 'rotate(6 20 16)' : 'rotate(-6 20 16)'}
            fill="#1f2530"
            stroke="#f5e6c4"
            strokeWidth="1.8"
          />
        </svg>

        {/* Overlapping Circular Count Badge (Signature STS Corner Counter!) */}
        <span
          key={count}
          className="num-pop sts-stroke-strong tabular-nums absolute -top-1 -right-1 inline-flex items-center justify-center rounded-full font-mono font-extrabold leading-none text-center"
          style={{
            minWidth: small ? '20px' : '24px',
            height: small ? '20px' : '24px',
            padding: '0 4px',
            fontSize: small ? '10.5px' : '12px',
            background: badgeBg,
            border: '1.5px solid #f7e1a0',
            color: '#fffcf2',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.55)',
          }}
        >
          {count}
        </span>
      </div>
      <span
        className="sts-stage-text mt-0.5 font-serif font-bold leading-none whitespace-nowrap"
        style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
      >
        {label}
      </span>
    </button>
  );
}
