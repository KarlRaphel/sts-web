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
  getRelicZh,
  getStanceZh,
} from '../../data/zh/index.ts';
import type { HandCardView, MonsterView } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { RelicArt } from '../components/AtlasArt.tsx';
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

  // Only enable hover elevation on true mouse/trackpad devices (prevents sticky hover z-index on iOS touch)
  const canHover = useMemo(
    () =>
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    [],
  );

  // Clear hover whenever hand composition, turn, or selected card changes so z-index never sticks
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

  // Track which card instance keys have ALREADY played their one-shot deal-in animation
  // for the current (battleEpoch, turn). This guarantees EVERY card deals in EXACTLY ONCE:
  // - playing a card NEVER re-animates surviving neighbor cards
  // - drawing mid-turn animates ONLY the newly drawn card(s)
  // - skipping choreography NEVER causes a double deal!
  const seenDealRef = useRef<{ epoch: number; turn: number; keys: Set<string> }>({
    epoch: -1,
    turn: -1,
    keys: new Set(),
  });

  const isChoreoFrozen =
    (choreo.phase === 'discarding' || choreo.phase === 'enemy_turn') && choreo.frozenState !== null;
  const state = isChoreoFrozen ? choreo.frozenState! : realState;
  const battle = state?.battle;

  const handKeys = useMemo(
    () => (battle ? computeStableHandKeys(battle.hand, battleEpoch) : []),
    [battle, battleEpoch],
  );

  // Compute which keys are brand new on this render (when NOT frozen in enemy turn)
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

  // Mark currently visible real hand keys as seen right after paint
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

  const selectedCardAccent = selectedCard ? getCardVisualTheme(selectedCard).artAccent : '#f4c66c';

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
        // Exact top-center edge of the lifted selected card (translateY(-14px) + scale(1.06) from bottom origin)
        const liftDelta = 14 + baseH * 0.06;
        x1 = hRect.left - aRect.left + hRect.width * 0.5;
        y1 = hRect.top - aRect.top - liftDelta - 2;
      }
    } else if (isTargetingPotion) {
      x1 = aRect.width * 0.62;
      y1 = 8;
      fromTop = true;
    }
    const x2 = tRect.left - aRect.left + tRect.width * 0.5;
    // Target bottom-center of monster pedestal for cards (or top-center when throwing a potion from TopBar)
    const y2 = fromTop ? tRect.top - aRect.top - 6 : tRect.bottom - aRect.top + 5;
    setArrow({
      x1,
      y1,
      x2,
      y2,
      fromTop,
      accent: isTargetingCard ? selectedCardAccent : '#34d399',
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

  // Anchor card cast VFX directly onto the actual target (single monster, AOE monster group, or hero)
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
        y: r.top - aRect.top + r.height * 0.5,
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
          y: (minT + maxB) * 0.5 - aRect.top,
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
  const charMeta = getCharacterMeta(state.character);

  const visibleMonsters = battle.monsters.filter(isValidMonster);
  const hideIntents = Boolean(battle.hideIntents || state.relics.some((r) => r.enumName === 'RUNIC_DOME'));
  const counterRelics = state.relics.filter((r) => r.counter >= 0);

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
  // Exact dynamic overlap so 5..10 cards NEVER encroach on Draw Pile or End Turn on ANY screen width
  const handOverlapPx = (() => {
    if (handCount <= 1 || handTrackW <= 0) return 0;
    const sampleW = handRefs.current[0]?.offsetWidth || 128;
    const safeTrackW = Math.max(200, handTrackW - 20);
    const desiredGap = 8;
    const needed = handCount * sampleW + (handCount - 1) * desiredGap;
    if (needed <= safeTrackW) return 0;
    const step = (safeTrackW - sampleW) / (handCount - 1);
    return Math.max(-Math.round(sampleW * 0.48), Math.floor(step - sampleW));
  })();
  let dealOrdinal = 0;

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
        paddingTop: 'clamp(4px, 0.7cqh, 10px)',
        paddingLeft: 'calc(clamp(8px, 1.4cqw, 20px) + var(--safe-left, 0px))',
        paddingRight: 'calc(clamp(8px, 1.4cqw, 20px) + var(--safe-right, 0px))',
        paddingBottom: 'var(--safe-bottom-slim, 4px)',
      }}
    >
      {/* LAYER 0: Act-Specific Architectural Atmosphere (100% edge-to-edge, zero safe-area seam!) */}
      <ActBackdrop act={state.act} />

      {/* LAYER 3: Targeting Bezier Arrow & Target-Anchored Card Cast VFX */}
      <VfxLayer arrow={arrow} cardPlayVfx={cardPlayVfx} vfxAnchor={vfxAnchor} />

      {/* LAYER 3: Turn & Enemy Action Choreography Banner (zero layout shift) */}
      <AnimatePresence>
        {choreo.bannerText && (
          <motion.div
            key={`${choreo.phase}-${choreo.bannerText}`}
            initial={{ opacity: 0, y: -12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-none absolute top-[clamp(6px,1.2cqh,14px)] left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-1.5"
          >
            <div
              className="rounded-full px-5 py-1 font-serif font-extrabold tracking-widest shadow-xl"
              style={{
                fontSize: 'var(--text-body)',
                background:
                  choreo.bannerTone === 'enemy'
                    ? 'linear-gradient(90deg, rgba(165, 32, 42, 0.96), rgba(215, 62, 68, 0.96))'
                    : 'linear-gradient(90deg, rgba(168, 114, 24, 0.96), rgba(223, 163, 67, 0.96))',
                color: choreo.bannerTone === 'enemy' ? '#fff5f5' : '#141008',
                border: '1px solid rgba(255,248,232,0.38)',
              }}
            >
              {choreo.bannerText}
            </div>

            {choreo.activeEnemyActionText && (
              <div
                className="glass-panel-strong rounded-full px-3.5 py-1 font-semibold shadow-lg flex items-center gap-2"
                style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
              >
                <span>{choreo.activeEnemyActionText}</span>
                <span style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}>
                  (轻点跳过)
                </span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* LAYER 3: Targeting Hint Pill anchored to empty top-right of Meta Row (never overlaps Threat Pill or Monster Intent on narrow phones!) */}
      <AnimatePresence>
        {isTargeting && (
          <motion.div
            key="targeting-hint"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-auto absolute top-[clamp(3px,0.55cqh,8px)] z-35 flex items-center gap-2 rounded-full px-3 py-0.5 shadow-xl"
            style={{
              right: 'calc(clamp(8px, 1.4cqw, 20px) + var(--safe-right, 0px))',
              background: 'var(--glass-bg-strong)',
              border: `1.5px solid ${isTargetingCard ? selectedCardAccent : '#34d399'}`,
            }}
          >
            <span className="font-bold whitespace-nowrap" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink)' }}>
              {isTargetingCard && selectedCard
                ? `点击目标敌人打出「${getCardZh(selectedCard.enumName, selectedCard.upgraded).name}」`
                : '点击目标敌人使用药水'}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedHandIndex(null);
                setSelectedPotionSlot(null);
              }}
              className="pressable rounded-full px-2 py-0.5 font-semibold cursor-pointer"
              style={{
                fontSize: 'var(--text-micro)',
                background: 'var(--card-well)',
                color: 'var(--ink-soft)',
              }}
            >
              取消
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* LAYER 1A: Fixed-Height Battle Meta Row (clean & uncluttered; Restart Battle lives in TopBar Menu) */}
      <div
        className="relative z-10 flex items-center justify-between gap-2 shrink-0"
        style={{ height: 'var(--meta-row-h)' }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="tabular-nums rounded-full px-2.5 py-0.5 font-mono font-bold shrink-0"
            style={{
              fontSize: 'var(--text-caption)',
              background: 'var(--glass-bg-strong)',
              border: '1px solid var(--glass-border-strong)',
              color: 'var(--accent-bright)',
            }}
          >
            第 {battle.turn + 1} 回合
          </span>
          <span className="font-semibold truncate" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
            {getEncounterZh(battle.encounter)}
          </span>

          {/* Incoming Threat Pill */}
          {!isChoreoFrozen && (
            hideIntents ? (
              <span
                className="rounded-full px-2.5 py-0.5 font-semibold shrink-0"
                style={{
                  fontSize: 'var(--text-micro)',
                  background: 'var(--dome-bg)',
                  border: '1px solid var(--dome-border)',
                  color: 'var(--dome-color)',
                }}
              >
                符文圆顶 · 意图已隐藏
              </span>
            ) : totalIncomingDamage > 0 ? (
              <span
                className={`tabular-nums inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold shrink-0 ${
                  projectedHpLoss > 0 ? 'threat-pulse' : ''
                }`}
                style={{
                  fontSize: 'var(--text-caption)',
                  background: projectedHpLoss > 0 ? 'var(--hp-soft)' : 'rgba(46, 194, 126, 0.16)',
                  border: `1px solid ${projectedHpLoss > 0 ? 'var(--hp)' : 'var(--heal)'}`,
                  color: projectedHpLoss > 0 ? 'var(--hp)' : 'var(--heal)',
                }}
              >
                {projectedHpLoss > 0
                  ? `⚠ 来袭 ${totalIncomingDamage} · 预计掉血 ${projectedHpLoss}`
                  : `✓ 来袭 ${totalIncomingDamage} · 已完全格挡`}
              </span>
            ) : (
              <span
                className="rounded-full px-2.5 py-0.5 font-medium shrink-0"
                style={{
                  fontSize: 'var(--text-micro)',
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--ink-muted)',
                }}
              >
                本回合无攻击
              </span>
            )
          )}
        </div>
      </div>

      {/* LAYER 1B: Main Battlefield Stage — Adaptive Vertical Centering (floats up on tall Duo, compacts cleanly on short phones!) */}
      <div
        className={`relative z-10 flex flex-1 flex-col justify-center min-h-0 ${
          choreo.playerReact === 'hit' || monsterHitSlots.length > 0 ? 'arena-shake' : ''
        }`}
        style={{ paddingBottom: 'var(--stage-lift-pb)' }}
      >
        <div className="relative grid grid-cols-12 items-end gap-[clamp(8px,1.4cqw,22px)] px-[clamp(2px,0.5cqw,8px)] pb-[clamp(2px,0.7cqh,12px)]">
          {/* LEFT: Hero Pedestal (4 cols) */}
          <div className="col-span-4 relative flex flex-col">
            {/* Floating Popups over Player */}
            <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1">
              <AnimatePresence>
                {playerPopups.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: -12, scale: 1.04 }}
                    exit={{ opacity: 0, y: -26 }}
                    transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
                    className="tabular-nums rounded-full px-2.5 py-0.5 font-mono font-extrabold shadow-lg"
                    style={{
                      fontSize: 'var(--text-body)',
                      background: 'var(--glass-bg-strong)',
                      border: '1px solid var(--glass-border-strong)',
                      color:
                        p.tone === 'damage'
                          ? 'var(--hp)'
                          : p.tone === 'block'
                            ? 'var(--block)'
                            : p.tone === 'heal'
                              ? 'var(--heal)'
                              : 'var(--accent-bright)',
                    }}
                  >
                    {p.text}
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>

            <div
              ref={heroRef}
              role="button"
              tabIndex={0}
              onClick={(e) => {
                e.stopPropagation();
                if (isChoreoFrozen) {
                  skipChoreography();
                  return;
                }
                setActiveModal('hero');
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveModal('hero');
                }
              }}
              title="点击查看英雄档案、生效状态与遗物"
              className={`glass-panel card-surface-grain relative rounded-2xl p-[clamp(8px,1.1cqw,16px)] flex flex-col gap-[clamp(5px,0.7cqh,10px)] overflow-hidden cursor-pointer ${playerAuraClass} ${
                choreo.playerReact === 'hit'
                  ? 'hero-hit-highlight'
                  : choreo.playerReact === 'blocked'
                    ? 'hero-block-highlight'
                    : cardPlayVfx && (cardPlayVfx.kind === 'attack' || cardPlayVfx.kind === 'attack-aoe')
                      ? 'hero-attack-lunge'
                      : ''
              }`}
              style={{
                borderLeft: `4px solid ${charMeta.accent}`,
                transition: 'box-shadow 180ms ease, border-color 180ms ease',
              }}
            >
              {/* Player Hit / Block / Power Flash */}
              <AnimatePresence>
                {choreo.playerReact === 'hit' && (
                  <motion.div
                    initial={{ opacity: 0.6 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.32 }}
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{ background: 'radial-gradient(circle, rgba(229,72,77,0.45), transparent 72%)' }}
                  />
                )}
                {(choreo.playerReact === 'blocked' || cardPlayVfx?.kind === 'block') && (
                  <motion.div
                    key={`blk-vfx-${cardPlayVfx?.id ?? choreo.activeEnemySlot}`}
                    initial={{ opacity: 0.72, scale: 0.92 }}
                    animate={{ opacity: 0, scale: 1.08 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
                    className="pointer-events-none absolute inset-0 z-20 rounded-2xl"
                    style={{
                      border: '2.5px solid var(--block)',
                      background: 'radial-gradient(circle, rgba(56,189,248,0.28), transparent 70%)',
                    }}
                  />
                )}
                {cardPlayVfx?.kind === 'power' && (
                  <motion.div
                    key={`pwr-vfx-${cardPlayVfx.id}`}
                    initial={{ opacity: 0.72, scale: 0.94 }}
                    animate={{ opacity: 0, scale: 1.08 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
                    className="pointer-events-none absolute inset-0 z-20 rounded-2xl"
                    style={{
                      border: '2.5px solid var(--accent-bright)',
                      background: 'radial-gradient(circle, rgba(244,198,108,0.34), transparent 70%)',
                    }}
                  />
                )}
              </AnimatePresence>

              {/* Hero Portrait Crest + Identity + Architectural Energy Meter */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    className="flex items-center justify-center rounded-xl shrink-0"
                    style={{
                      width: 'var(--portrait-sz)',
                      height: 'var(--portrait-sz)',
                      background: `radial-gradient(circle at 50% 42%, color-mix(in srgb, ${charMeta.accent} 28%, transparent), var(--card-well) 82%)`,
                      border: `1px solid color-mix(in srgb, ${charMeta.accent} 45%, var(--glass-border))`,
                    }}
                  >
                    <HeroArt character={state.character} className="w-[82%] h-[82%]" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-serif font-bold whitespace-nowrap shrink-0" style={{ fontSize: 'var(--text-heading)' }}>
                        {charMeta.name}
                      </span>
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
                          className="pressable rounded-full px-2 py-0.5 font-bold cursor-pointer shrink-0"
                          style={{
                            fontSize: 'var(--text-micro)',
                            background: `color-mix(in srgb, ${stanceInfo.color} 18%, var(--glass-bg-strong))`,
                            border: `1px solid ${stanceInfo.color}`,
                            color: stanceInfo.color,
                          }}
                        >
                          {stanceInfo.name}
                        </button>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1.5">
                      <span
                        className="rounded px-1.5 py-0.2 font-semibold"
                        style={{
                          fontSize: '9.5px',
                          background: 'var(--card-well)',
                          color: 'var(--ink-soft)',
                          border: '1px solid var(--glass-border)',
                        }}
                      >
                        详情
                      </span>
                    </div>
                  </div>
                </div>

                {/* Cohesive Architectural Energy Meter (numeric + luminous pips, scales to high energy) */}
                <EnergyMeter
                  energy={player.energy}
                  baseMax={player.energyPerTurn ?? 3}
                  accent={charMeta.accent}
                  turn={battle.turn}
                />
              </div>

              {/* Reusable HP / Block / Incoming Threat Preview Bar */}
              <HpBlockBar
                hp={shownHp}
                maxHp={player.maxHp}
                block={shownBlock}
                incomingDamage={!isChoreoFrozen ? projectedHpLoss : 0}
              />

              {/* Defect Orbs Tray */}
              {player.orbSlots > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {player.orbs.map((orb, idx) => {
                    const ozh = getOrbZh(orb.type);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setInspectInfo({
                            title: `${ozh.name}（栏位 ${idx + 1}）`,
                            subtitle: orb.type === 'EMPTY' ? '空充能球栏位' : `被动 ${orb.passive} / 激发 ${orb.evoke}`,
                            body: ozh.desc,
                          });
                        }}
                        className="pressable tabular-nums flex items-center gap-1 rounded-full px-2 py-0.5 cursor-pointer"
                        style={{
                          background: 'var(--card-well)',
                          border: `1px solid ${orb.type === 'EMPTY' ? 'var(--glass-border)' : 'var(--glass-border-strong)'}`,
                          fontSize: 'var(--text-micro)',
                        }}
                      >
                        <OrbGlyph
                          type={orb.type}
                          className="shrink-0"
                          style={{ width: '14px', height: '14px' }}
                        />
                        {orb.type !== 'EMPTY' && (
                          <span key={`${orb.type}-${orb.evoke}`} className="num-pop font-mono font-bold">
                            {orb.passive}/{orb.evoke}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Player Powers / Debuffs & Active Counter Relics */}
              {(player.powers.length > 0 || counterRelics.length > 0) && (
                <div className="flex flex-wrap gap-1.5">
                  {counterRelics.map((rel, idx) => {
                    const rz = getRelicZh(rel.enumName, rel.name);
                    return (
                      <button
                        key={`crel-${rel.enumName}-${idx}`}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setInspectInfo({
                            title: `${rz.name}（计数 ${rel.counter}）`,
                            subtitle: '遗物计数器',
                            body: rz.desc || rel.name,
                          });
                        }}
                        title={`${rz.name}：${rel.counter}`}
                        className="pressable inline-flex items-center gap-1 rounded-full px-2 py-0.5 cursor-pointer"
                        style={{
                          fontSize: 'var(--text-micro)',
                          background: 'color-mix(in srgb, var(--accent) 16%, var(--card-well))',
                          border: '1px solid color-mix(in srgb, var(--accent) 55%, var(--glass-border))',
                          color: 'var(--accent-bright)',
                        }}
                      >
                        <RelicArt
                          enumName={rel.enumName}
                          accent="var(--accent-bright)"
                          style={{ width: '13px', height: '13px', flexShrink: 0 }}
                        />
                        <span className="tabular-nums font-mono font-extrabold leading-none">
                          {rel.counter}
                        </span>
                      </button>
                    );
                  })}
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
              )}
            </div>
          </div>

          {/* RIGHT: Monsters Formation (8 cols, species-colored & bottom-aligned) */}
          <div className="col-span-8 flex items-end justify-center gap-[clamp(8px,1.2cqw,16px)]">
            {visibleMonsters.map((m) => {
              const mTheme = getMonsterVisualTheme(m.enumName);
              const isValidCardTarget = isTargetingCard && selectedCard?.validTargets.includes(m.slot);
              const isValidPotionTarget = isTargetingPotion && selectedPotion?.validTargets.includes(m.slot);
              const isValidTarget = Boolean(isValidCardTarget || isValidPotionTarget);
              const isActiveAttacker = isChoreoFrozen && choreo.activeEnemySlot === m.slot;
              const isBeingHit = monsterHitSlots.includes(m.slot);
              const showSlashVfx =
                (cardPlayVfx?.kind === 'attack' || cardPlayVfx?.kind === 'attack-aoe') &&
                (cardPlayVfx.target === m.slot || (cardPlayVfx.target === 'aoe' && !m.gone));

              const mPopups = popups.filter((p) => p.target === m.slot);
              const intentZh = hideIntents
                ? { label: '意图隐藏', desc: '持有「符文圆顶」，无法查看敌人意图。' }
                : getIntentZh(m.intent);
              const isAttackIntent = !hideIntents && !m.gone && m.intent.startsWith('ATTACK') && m.intentDamage > 0;
              const isPoisoned = !m.gone && m.powers.some((pw) => pw.name.toLowerCase().includes('poison'));

              const previewDmg =
                isValidCardTarget && selectedCard && selectedCard.previewDamage[m.slot] !== undefined
                  ? selectedCard.previewDamage[m.slot]
                  : null;
              const isLethal =
                previewDmg !== null &&
                !m.gone &&
                previewDmg * Math.max(1, selectedCard?.hits ?? 1) >= m.hp + m.block;

              const livingCount = visibleMonsters.length;
              const maxCardW = livingCount === 1 ? '310px' : livingCount === 2 ? '265px' : '220px';

              return (
                <div
                  key={m.slot}
                  className="relative flex flex-1 flex-col items-center min-w-0"
                  style={{ maxWidth: maxCardW }}
                >
                  {/* Floating Popups over Monster */}
                  <div className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-1">
                    <AnimatePresence>
                      {mPopups.map((p) => (
                        <motion.span
                          key={p.id}
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: -12, scale: 1.05 }}
                          exit={{ opacity: 0, y: -26 }}
                          transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
                          className="tabular-nums rounded-full px-2.5 py-0.5 font-mono font-extrabold shadow-lg"
                          style={{
                            fontSize: 'var(--text-body)',
                            background: 'var(--glass-bg-strong)',
                            border: '1px solid var(--glass-border-strong)',
                            color: p.tone === 'damage' ? 'var(--hp)' : p.tone === 'block' ? 'var(--block)' : 'var(--heal)',
                          }}
                        >
                          {p.text}
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Floating Enemy Intent Telegraph Crown (calm active-turn highlight, zero jitter) */}
                  {!m.gone && (
                    <div
                      className={`mb-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold shadow ${
                        isAttackIntent ? 'threat-pulse' : ''
                      }`}
                      style={{
                        fontSize: 'var(--text-caption)',
                        background: isActiveAttacker
                          ? 'var(--hp)'
                          : isAttackIntent
                            ? 'var(--hp-soft)'
                            : 'var(--glass-bg-strong)',
                        border: `1.5px solid ${
                          isActiveAttacker || isAttackIntent ? 'var(--hp)' : 'var(--glass-border-strong)'
                        }`,
                        color: isActiveAttacker ? '#ffffff' : isAttackIntent ? 'var(--hp)' : 'var(--ink)',
                        transition: 'background-color 180ms ease, color 180ms ease, border-color 180ms ease',
                      }}
                    >
                      {isActiveAttacker && (
                        <span
                          className="rounded-full px-1.5 py-0.2 font-extrabold"
                          style={{ fontSize: 'var(--text-micro)', background: 'rgba(0,0,0,0.24)', color: '#fff' }}
                        >
                          行动中
                        </span>
                      )}
                      <span className={isAttackIntent && !isActiveAttacker ? 'danger-shimmer inline-flex' : 'inline-flex'}>
                        <IntentGlyph
                          intent={m.intent}
                          style={{
                            width: '15px',
                            height: '15px',
                            color: isActiveAttacker ? '#ffffff' : undefined,
                          }}
                        />
                      </span>
                      <span>{intentZh.label}</span>
                      {m.intentDamage > 0 && (
                        <span className="tabular-nums font-mono font-extrabold" style={{ fontSize: 'var(--text-body)' }}>
                          {m.intentDamage}
                          {m.intentHits > 1 ? `×${m.intentHits}` : ''}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Monster Pedestal Card — Rock-Solid Calm Settlement Highlighting (ZERO twitch!) */}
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
                    className={`pressable glass-panel card-surface-grain relative w-full flex flex-col justify-between rounded-2xl p-[clamp(8px,1cqw,14px)] text-left cursor-pointer overflow-hidden ${
                      isActiveAttacker
                        ? 'enemy-acting'
                        : isBeingHit
                          ? 'enemy-hit-highlight'
                          : isValidTarget
                            ? 'target-reticle'
                            : isPoisoned
                              ? 'poison-aura'
                              : ''
                    }`}
                    style={{
                      minHeight: 'var(--monster-min-h)',
                      opacity: m.gone
                        ? 0.34
                        : isChoreoFrozen && choreo.activeEnemySlot !== null && !isActiveAttacker
                          ? 0.62
                          : 1,
                      background: mTheme.bgTint,
                      border: isActiveAttacker || isBeingHit
                        ? '2px solid var(--hp)'
                        : isValidTarget
                          ? `2px solid ${selectedCardAccent}`
                          : `1.5px solid ${mTheme.border}`,
                      transition: 'opacity 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
                    }}
                  >
                    {/* Top Species Accent Bar */}
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                      style={{ background: isActiveAttacker ? 'var(--hp)' : mTheme.accent }}
                    />

                    {/* Calm Hit Highlight Flash Overlay (opacity-only, zero box movement) */}
                    <AnimatePresence>
                      {isBeingHit && (
                        <motion.div
                          key={`mhit-${cardPlayVfx?.id ?? m.hp}`}
                          initial={{ opacity: 0.45 }}
                          animate={{ opacity: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="pointer-events-none absolute inset-0 z-15"
                          style={{ background: 'radial-gradient(circle, rgba(229,72,77,0.42), transparent 76%)' }}
                        />
                      )}
                      {showSlashVfx && (
                        <motion.svg
                          key={`slash-${cardPlayVfx?.id}`}
                          viewBox="0 0 100 100"
                          initial={{ opacity: 0.9, scale: 0.92 }}
                          animate={{ opacity: 0, scale: 1.06 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
                          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                        >
                          <path d="M14,84 Q52,44 88,12" fill="none" stroke="#fff5f5" strokeWidth="5.5" strokeLinecap="round" />
                          <path d="M14,84 Q52,44 88,12" fill="none" stroke={cardPlayVfx?.accent ?? 'var(--hp)'} strokeWidth="11" strokeLinecap="round" opacity="0.45" />
                        </motion.svg>
                      )}
                    </AnimatePresence>

                    {/* Monster Art + Name + Species Tag + Target Preview Pill */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div
                          className="flex items-center justify-center rounded-xl shrink-0"
                          style={{
                            width: 'calc(var(--portrait-sz) * 0.9)',
                            height: 'calc(var(--portrait-sz) * 0.9)',
                            background: mTheme.accentSoft,
                            border: `1px solid ${mTheme.border}`,
                          }}
                        >
                          <MonsterArt enumName={m.enumName} accent={mTheme.accent} className="w-[84%] h-[84%]" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-serif font-bold truncate" style={{ fontSize: 'var(--text-body)' }}>
                            {getMonsterZh(m.enumName)}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span
                              className="inline-block h-1.5 w-1.5 rounded-full shrink-0"
                              style={{ background: mTheme.accent }}
                            />
                            <span style={{ fontSize: 'var(--text-micro)', color: m.gone ? 'var(--ink-muted)' : mTheme.accent }}>
                              {m.gone ? (m.halfDead ? '假死重生中' : '已击败') : mTheme.speciesLabel}
                            </span>
                          </div>
                        </div>
                      </div>

                      {isValidTarget && (
                        <span
                          className="tabular-nums rounded-full px-2 py-0.5 font-bold shrink-0 shadow"
                          style={{
                            fontSize: 'var(--text-micro)',
                            background: isLethal ? 'var(--hp)' : selectedCardAccent,
                            color: '#ffffff',
                          }}
                        >
                          {previewDmg !== null ? (isLethal ? `⚡斩杀 ${previewDmg}` : `-${previewDmg}`) : '目标'}
                        </span>
                      )}
                    </div>

                    {/* Reusable HP & Block Bar */}
                    <div className="my-1.5">
                      <HpBlockBar hp={m.hp} maxHp={m.maxHp} block={m.block} compact />
                    </div>

                    {/* Monster Powers / Debuffs Row (fixed min-height keeps cards aligned) */}
                    <div className="flex flex-wrap gap-1 min-h-[24px] items-center">
                      {m.powers.map((pw) => {
                        const z = getMonsterStatusZh(pw.name);
                        return (
                          <StatusBadge
                            key={pw.id}
                            rawName={pw.name}
                            zhName={z.name}
                            amount={pw.amount}
                            kind={z.kind}
                            compact
                          />
                        );
                      })}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Architectural Groundline */}
        <div className="mx-4 h-[1px] shrink-0" style={{ background: 'var(--stage-floor)' }} />
      </div>

      {/* LAYER 4: Combat Card Select Overlay (Scry / Discovery / Exhume / Discard / Retain / Wish / etc.) */}
      {!isChoreoFrozen && battle.inputState === 'CARD_SELECT' && (
        <div className="glass-panel-strong absolute inset-3 z-45 flex flex-col justify-between rounded-2xl p-4">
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
                className="pressable rounded-xl px-4 py-2 font-bold cursor-pointer disabled:opacity-40"
                style={{ fontSize: 'var(--text-body)', background: 'var(--accent)', color: 'var(--accent-ink)' }}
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
                    className="pressable glass-panel hover-lift flex flex-col justify-center rounded-xl p-3 text-left cursor-pointer"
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
                  className="pressable glass-panel hover-lift flex items-center justify-center rounded-xl p-3 font-bold cursor-pointer"
                  style={{ fontSize: 'var(--text-body)', color: 'var(--ink-soft)' }}
                >
                  跳过选择
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* LAYER 2: Fixed-Height Hand Dock + LAYER 3 Floating Action Pills (0px stage jump!) */}
      <div className="relative z-20 flex items-end justify-between gap-[clamp(8px,1cqw,16px)] shrink-0 pt-1">
        {/* LAYER 3 Floating Untargeted Confirm / Targeting Prompt — ABSOLUTE so stage NEVER shifts! */}
        <AnimatePresence>
          {selectedCard && selectedCard.playable && !selectedCard.needsTarget && (
            <motion.div
              key={`confirm-${selectedCard.handIndex}`}
              initial={{ opacity: 0, y: 6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.96 }}
              transition={{ duration: 0.14, ease: [0.23, 1, 0.32, 1] }}
              className="pointer-events-auto absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-35 flex items-center gap-2 rounded-full px-1.5 py-1 shadow-xl"
              style={{
                background: 'var(--glass-bg-strong)',
                border: `1.5px solid ${selectedCardAccent}`,
                boxShadow: '0 8px 24px rgba(0,0,0,0.45)',
              }}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepAction(selectedCard.playActionBase + (selectedCard.validTargets[0] ?? 0));
                }}
                className="pressable rounded-full px-3.5 py-1 font-bold cursor-pointer whitespace-nowrap"
                style={{
                  fontSize: 'var(--text-caption)',
                  background: selectedCardAccent,
                  color: '#ffffff',
                }}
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
                style={{
                  fontSize: 'var(--text-caption)',
                  background: 'var(--card-well)',
                  color: 'var(--ink-soft)',
                  border: '1px solid var(--glass-border)',
                }}
              >
                取消
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Left Piles: Draw & Exhaust (persistent buttons, inner number pop!) */}
        <div className="flex flex-col gap-1.5 shrink-0" style={{ width: 'var(--pile-col-w)' }}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveModal('draw');
            }}
            className="pressable glass-panel hover-lift flex flex-col items-center justify-center rounded-xl py-[clamp(6px,0.9cqh,11px)] cursor-pointer"
          >
            <span
              key={battle.drawPile.length}
              className="num-pop tabular-nums font-mono font-extrabold leading-none"
              style={{ fontSize: 'var(--text-heading)', color: 'var(--block)' }}
            >
              {battle.drawPile.length}
            </span>
            <span className="mt-0.5 font-semibold" style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}>
              抽牌堆
            </span>
          </button>
          {battle.exhaustPile.length > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveModal('exhaust');
              }}
              className="pressable glass-panel hover-lift flex flex-col items-center justify-center rounded-xl py-[clamp(4px,0.6cqh,8px)] cursor-pointer"
            >
              <span
                key={battle.exhaustPile.length}
                className="num-pop tabular-nums font-mono font-bold leading-none"
                style={{ fontSize: 'var(--text-body)', color: 'var(--ink-soft)' }}
              >
                {battle.exhaustPile.length}
              </span>
              <span style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}>消耗堆</span>
            </button>
          )}
        </div>

        {/* Center Fanned Hand Rail — Stable Keys, One-Shot Deal, Zero Twitch! */}
        <div ref={handTrackRef} className="relative flex flex-1 items-end justify-center min-w-0">
          <div
            className="flex w-full items-end justify-center pb-[clamp(2px,0.5cqh,8px)] px-1.5 overflow-visible"
            style={{
              paddingTop: 'var(--hand-pad-top)',
              gap: handOverlapPx < 0 ? '0px' : 'clamp(5px, 0.65cqw, 12px)',
              minHeight: 'calc(var(--hand-card-h) + var(--hand-pad-top) + 4px)',
            }}
          >
            {battle.hand.length === 0 ? (
              <div className="my-auto font-semibold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink-muted)' }}>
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
                const fanRotate = handCount >= 3 ? norm * Math.min(3.5, handCount * 0.55) : 0;
                const fanOffsetY = handCount >= 3 ? norm * norm * Math.min(6, handCount * 0.85) : 0;
                const isSel = selectedHandIndex === card.handIndex;
                const isHov = canHover && hoveredHandIdx === card.handIndex;
                // Gently part neighbor cards when one card is selected in an overlapped hand
                const neighborShiftPx =
                  handOverlapPx < -4 && selectedHandIndex !== null && !isSel
                    ? card.handIndex < selectedHandIndex
                      ? -10
                      : 10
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
                      zIndex: isSel ? 30 : isHov ? 24 : i + 1,
                      position: 'relative',
                      transform: neighborShiftPx ? `translateX(${neighborShiftPx}px)` : undefined,
                      transition: 'transform 160ms var(--ease-out)',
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
                      dealDelay={delayIdx * 0.038}
                      discarding={isChoreoFrozen}
                      onClick={() => handleCardClick(card)}
                      onHoverChange={canHover ? (h) => setHoveredHandIdx(h ? card.handIndex : null) : undefined}
                    />
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Right Controls: End Turn & Discard Pile */}
        <div className="flex flex-col gap-1.5 shrink-0" style={{ width: 'var(--endturn-col-w)' }}>
          <button
            type="button"
            disabled={!battle.canEndTurn || isChoreoFrozen}
            onClick={(e) => {
              e.stopPropagation();
              stepAction(battle.endTurnActionId);
            }}
            className="pressable rounded-xl py-[clamp(9px,1.25cqh,15px)] font-extrabold shadow-lg cursor-pointer disabled:opacity-40"
            style={{
              fontSize: 'var(--text-body)',
              background: 'linear-gradient(180deg, var(--accent-bright), var(--accent))',
              color: 'var(--accent-ink)',
              border: '1px solid rgba(255, 248, 232, 0.35)',
            }}
          >
            {isChoreoFrozen ? '敌方行动' : '结束回合'}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveModal('discard');
            }}
            className="pressable glass-panel hover-lift flex flex-col items-center justify-center rounded-xl py-[clamp(6px,0.9cqh,11px)] cursor-pointer"
          >
            <span
              key={battle.discardPile.length}
              className="num-pop tabular-nums font-mono font-extrabold leading-none"
              style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
            >
              {battle.discardPile.length}
            </span>
            <span className="mt-0.5 font-semibold" style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}>
              弃牌堆
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
