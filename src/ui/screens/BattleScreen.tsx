import { useEffect, useLayoutEffect, useRef, useState } from 'react';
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
import type { HandCardView, MonsterView } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { CardTile } from '../components/CardTile.tsx';
import { BoltIcon, HeartIcon, IntentGlyph, OrbGlyph, ShieldIcon } from '../components/Icons.tsx';
import { StatusBadge } from '../components/StatusBadge.tsx';

interface ArrowCoords {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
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
  const restartBattle = useGameStore((s) => s.restartBattle);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
  const popups = useGameStore((s) => s.popups);
  const cardPlayVfx = useGameStore((s) => s.cardPlayVfx);
  const monsterHitSlots = useGameStore((s) => s.monsterHitSlots);
  const handDealGen = useGameStore((s) => s.handDealGen);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const monsterRefs = useRef<Record<number, HTMLButtonElement | null>>({});
  const handRefs = useRef<Record<number, HTMLDivElement | null>>({});
  const [arrow, setArrow] = useState<ArrowCoords | null>(null);

  const isChoreoFrozen =
    (choreo.phase === 'discarding' || choreo.phase === 'enemy_turn') && choreo.frozenState !== null;
  const state = isChoreoFrozen ? choreo.frozenState! : realState;

  const battle = state?.battle;
  const selectedCard: HandCardView | null =
    !isChoreoFrozen && battle && selectedHandIndex !== null ? (battle.hand[selectedHandIndex] ?? null) : null;
  const selectedPotion =
    !isChoreoFrozen && state && selectedPotionSlot !== null ? (state.potions[selectedPotionSlot] ?? null) : null;

  const isTargetingCard = Boolean(selectedCard && selectedCard.playable && selectedCard.needsTarget);
  const isTargetingPotion = Boolean(
    selectedPotion && !selectedPotion.empty && selectedPotion.canDrink && selectedPotion.needsTarget,
  );
  const isTargeting = isTargetingCard || isTargetingPotion;

  // Compute live SVG Bezier targeting arrow coordinates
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
    if (isTargetingCard && selectedHandIndex !== null) {
      const hEl = handRefs.current[selectedHandIndex];
      if (hEl) {
        const hRect = hEl.getBoundingClientRect();
        x1 = hRect.left - aRect.left + hRect.width * 0.5;
        y1 = hRect.top - aRect.top + 8;
      }
    } else if (isTargetingPotion) {
      x1 = aRect.width * 0.35;
      y1 = 12;
    }
    const x2 = tRect.left - aRect.left + tRect.width * 0.5;
    const y2 = tRect.top - aRect.top + tRect.height * 0.45;
    setArrow({ x1, y1, x2, y2 });
  };

  useLayoutEffect(() => {
    recomputeArrow();
  }, [isTargeting, activeTargetSlot, selectedHandIndex, selectedPotionSlot]);

  useEffect(() => {
    if (!isTargeting) return undefined;
    window.addEventListener('resize', recomputeArrow);
    return () => window.removeEventListener('resize', recomputeArrow);
  }, [isTargeting, activeTargetSlot, selectedHandIndex]);

  if (!state || !battle) return null;

  const player = battle.player;
  const shownHp = isChoreoFrozen && choreo.simPlayerHp !== null ? choreo.simPlayerHp : player.hp;
  const shownBlock = isChoreoFrozen && choreo.simPlayerBlock !== null ? choreo.simPlayerBlock : player.block;
  const charMeta = getCharacterMeta(state.character);

  // Calculate total incoming attack damage this turn
  const totalIncomingDamage = battle.monsters.reduce((sum, m) => {
    if (m.gone || !m.intent.startsWith('ATTACK') || m.intentDamage <= 0) return sum;
    return sum + m.intentDamage * Math.max(1, m.intentHits);
  }, 0);
  const projectedHpLoss = Math.max(0, totalIncomingDamage - shownBlock);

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
    const intentZh = getIntentZh(m.intent);
    const powerLines = m.powers
      .map((pw) => {
        const z = getMonsterStatusZh(pw.name);
        return `• ${z.name} (${pw.amount})：${z.desc}`;
      })
      .join('\n');
    setInspectInfo({
      title: getMonsterZh(m.enumName),
      subtitle: `HP ${m.hp}/${m.maxHp} · 格挡 ${m.block} · 意图：${intentZh.label}${m.intentDamage > 0 ? ` ${m.intentDamage}${m.intentHits > 1 ? `×${m.intentHits}` : ''}` : ''}`,
      body: `${intentZh.desc}${powerLines ? `\n\n当前状态：\n${powerLines}` : ''}`,
    });
  };

  const playerPopups = popups.filter((p) => p.target === 'player');
  const stanceInfo = getStanceZh(player.stance);
  const showStance = state.character === 3 || player.stance !== 'NEUTRAL';
  const playerAuraClass =
    player.stance === 'WRATH'
      ? 'stance-wrath'
      : player.stance === 'CALM'
        ? 'stance-calm'
        : player.stance === 'DIVINITY'
          ? 'stance-divinity'
          : '';

  const handCount = battle.hand.length;

  return (
    <div
      ref={arenaRef}
      onClick={() => {
        if (isChoreoFrozen) skipChoreography();
      }}
      className="relative flex flex-1 flex-col justify-between overflow-hidden px-[1.5cqw] py-[0.8cqh]"
    >
      {/* Animated SVG Bezier Targeting Arrow Overlay */}
      {arrow && (
        <svg className="pointer-events-none absolute inset-0 z-30 h-full w-full overflow-visible">
          <defs>
            <marker id="sts-arrowhead" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
              <path d="M0,1 L9,5 L0,9 L2.2,5 Z" fill="var(--accent-bright)" />
            </marker>
          </defs>
          {(() => {
            const mx = (arrow.x1 + arrow.x2) * 0.5;
            const my = Math.min(arrow.y1, arrow.y2) - Math.max(48, Math.abs(arrow.x2 - arrow.x1) * 0.22);
            const d = `M ${arrow.x1} ${arrow.y1} Q ${mx} ${my} ${arrow.x2} ${arrow.y2}`;
            return (
              <>
                <path d={d} fill="none" stroke="rgba(0,0,0,0.45)" strokeWidth="6" strokeLinecap="round" />
                <path
                  d={d}
                  fill="none"
                  stroke="var(--accent-bright)"
                  strokeWidth="3.2"
                  strokeDasharray="10 6"
                  strokeLinecap="round"
                  markerEnd="url(#sts-arrowhead)"
                  className="targeting-dash"
                />
              </>
            );
          })()}
        </svg>
      )}

      {/* Turn & Enemy Action Choreography Banner */}
      <AnimatePresence>
        {choreo.bannerText && (
          <motion.div
            key={`${choreo.phase}-${choreo.bannerText}`}
            initial={{ opacity: 0, y: -14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-none absolute top-[1.2cqh] left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-[0.5cqh]"
          >
            <div
              className="rounded-full px-[1.8cqw] py-[0.5cqh] font-serif font-extrabold tracking-widest shadow-xl"
              style={{
                fontSize: 'calc(1.25 * var(--u))',
                background:
                  choreo.bannerTone === 'enemy'
                    ? 'linear-gradient(90deg, rgba(165, 32, 42, 0.95), rgba(215, 62, 68, 0.95))'
                    : 'linear-gradient(90deg, rgba(168, 114, 24, 0.95), rgba(223, 163, 67, 0.95))',
                color: choreo.bannerTone === 'enemy' ? '#fff5f5' : '#141008',
                border: '1px solid rgba(255,248,232,0.38)',
              }}
            >
              {choreo.bannerText}
            </div>

            {choreo.activeEnemyActionText && (
              <motion.div
                key={choreo.activeEnemyActionText}
                initial={{ opacity: 0, y: 6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="glass-panel-strong rounded-full px-[1.3cqw] py-[0.42cqh] font-semibold shadow-lg flex items-center gap-[0.6cqw]"
                style={{ fontSize: 'calc(0.98 * var(--u))', color: 'var(--ink)' }}
              >
                <span>{choreo.activeEnemyActionText}</span>
                <span style={{ fontSize: 'calc(0.78 * var(--u))', color: 'var(--ink-muted)' }}>
                  (轻点跳过)
                </span>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Battle Meta Header Row */}
      <div className="relative z-10 flex items-center justify-between gap-[1cqw] shrink-0" style={{ minHeight: 'calc(2.5 * var(--u))' }}>
        <div className="flex items-center gap-[0.7cqw]">
          <span
            className="tabular-nums rounded-full px-[calc(0.85*var(--u))] py-[calc(0.28*var(--u))] font-mono font-bold"
            style={{
              fontSize: 'calc(0.92 * var(--u))',
              background: 'var(--glass-bg-strong)',
              border: '1px solid var(--glass-border-strong)',
              color: 'var(--accent-bright)',
            }}
          >
            第 {battle.turn + 1} 回合
          </span>
          <span className="font-semibold" style={{ fontSize: 'calc(1.0 * var(--u))', color: 'var(--ink-soft)' }}>
            {getEncounterZh(battle.encounter)}
          </span>

          {/* Incoming Attack Threat Indicator */}
          {!isChoreoFrozen && (
            totalIncomingDamage > 0 ? (
              <span
                className={`tabular-nums inline-flex items-center gap-[0.35cqw] rounded-full px-[calc(0.8*var(--u))] py-[calc(0.26*var(--u))] font-bold ${
                  projectedHpLoss > 0 ? 'threat-pulse' : ''
                }`}
                style={{
                  fontSize: 'calc(0.9 * var(--u))',
                  background: projectedHpLoss > 0 ? 'var(--hp-soft)' : 'rgba(46, 194, 126, 0.16)',
                  border: `1px solid ${projectedHpLoss > 0 ? 'var(--hp)' : 'var(--heal)'}`,
                  color: projectedHpLoss > 0 ? 'var(--hp)' : 'var(--heal)',
                }}
              >
                {projectedHpLoss > 0
                  ? `⚠ 来袭 ${totalIncomingDamage} 伤 · 预计掉血 ${projectedHpLoss}`
                  : `✓ 来袭 ${totalIncomingDamage} 伤 · 已完全格挡`}
              </span>
            ) : (
              <span
                className="rounded-full px-[calc(0.75*var(--u))] py-[calc(0.24*var(--u))] font-medium"
                style={{
                  fontSize: 'calc(0.86 * var(--u))',
                  background: 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--ink-muted)',
                }}
              >
                本回合无敌方攻击
              </span>
            )
          )}
        </div>

        {/* Center Contextual Hint (Targeting or Card Play Callout) */}
        <div className="flex items-center justify-center">
          {isTargeting && (
            <div
              className="rounded-full px-[1.1cqw] py-[0.32cqh] font-bold shadow"
              style={{
                fontSize: 'calc(0.94 * var(--u))',
                background: 'var(--accent)',
                color: 'var(--accent-ink)',
              }}
            >
              {isTargetingCard && selectedCard
                ? `点击目标敌人打出「${getCardZh(selectedCard.enumName, selectedCard.upgraded).name}」`
                : '点击目标敌人使用药水'}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            restartBattle();
          }}
          className="pressable rounded-[calc(0.55*var(--u))] px-[calc(0.8*var(--u))] py-[calc(0.32*var(--u))] font-semibold cursor-pointer"
          style={{
            fontSize: 'calc(0.88 * var(--u))',
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            color: 'var(--ink-soft)',
          }}
          title="回到本场战斗第一回合初始状态"
        >
          重开本战
        </button>
      </div>

      {/* Main Battlefield Stage — Unified Horizon Baseline */}
      <div className="relative flex flex-1 flex-col justify-end min-h-0 py-[1cqh]">
        <div className="relative grid grid-cols-12 items-end gap-[1.8cqw] px-[0.6cqw] pb-[1.4cqh]">
          {/* LEFT: Player Pedestal (4 cols) */}
          <div className="col-span-4 relative flex flex-col">
            {/* Floating Popups over Player */}
            <div className="pointer-events-none absolute -top-[3.2cqh] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-[0.3cqh]">
              <AnimatePresence>
                {playerPopups.map((p) => (
                  <motion.span
                    key={p.id}
                    initial={{ opacity: 0, y: 10, scale: 0.85 }}
                    animate={{ opacity: 1, y: -14, scale: 1.05 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
                    className="tabular-nums rounded-full px-[0.85cqw] py-[0.22cqh] font-mono font-extrabold shadow-lg"
                    style={{
                      fontSize: 'calc(1.22 * var(--u))',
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

            <motion.div
              animate={
                choreo.playerReact === 'hit'
                  ? { x: [0, -10, 9, -6, 4, 0] }
                  : choreo.playerReact === 'blocked'
                    ? { scale: [1, 1.03, 1] }
                    : { x: 0, scale: 1 }
              }
              transition={{ duration: 0.32 }}
              className={`glass-panel relative rounded-[calc(1.1*var(--u))] p-[calc(1.15*var(--u))] flex flex-col gap-[calc(0.75*var(--u))] overflow-hidden ${playerAuraClass}`}
              style={{
                borderLeft: `4px solid ${charMeta.accent}`,
              }}
            >
              {/* Player Card-Play / Damage VFX Flash Overlay */}
              <AnimatePresence>
                {choreo.playerReact === 'hit' && (
                  <motion.div
                    initial={{ opacity: 0.65 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.34 }}
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{ background: 'radial-gradient(circle, rgba(229,72,77,0.45), transparent 72%)' }}
                  />
                )}
                {(choreo.playerReact === 'blocked' || cardPlayVfx?.kind === 'block') && (
                  <motion.div
                    key={`blk-vfx-${cardPlayVfx?.id ?? choreo.activeEnemySlot}`}
                    initial={{ opacity: 0.7, scale: 0.88 }}
                    animate={{ opacity: 0, scale: 1.12 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.23, 1, 0.32, 1] }}
                    className="pointer-events-none absolute inset-0 z-20 rounded-[calc(1.1*var(--u))]"
                    style={{
                      border: '3px solid var(--block)',
                      background: 'radial-gradient(circle, rgba(56,189,248,0.28), transparent 70%)',
                    }}
                  />
                )}
                {cardPlayVfx?.kind === 'power' && (
                  <motion.div
                    key={`pwr-vfx-${cardPlayVfx.id}`}
                    initial={{ opacity: 0.75, scale: 0.9 }}
                    animate={{ opacity: 0, scale: 1.1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.23, 1, 0.32, 1] }}
                    className="pointer-events-none absolute inset-0 z-20 rounded-[calc(1.1*var(--u))]"
                    style={{
                      border: '2.5px solid var(--accent-bright)',
                      background: 'radial-gradient(circle, rgba(244,198,108,0.34), transparent 70%)',
                    }}
                  />
                )}
              </AnimatePresence>

              {/* Player Identity + Vitals + Energy Orb */}
              <div className="flex items-center justify-between gap-[0.8cqw]">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-[0.5cqw]">
                    <span className="font-serif font-bold truncate" style={{ fontSize: 'calc(1.4 * var(--u))' }}>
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
                        className="pressable rounded-full px-[calc(0.6*var(--u))] py-[calc(0.18*var(--u))] font-bold cursor-pointer shrink-0"
                        style={{
                          fontSize: 'calc(0.82 * var(--u))',
                          background: `color-mix(in srgb, ${stanceInfo.color} 18%, var(--glass-bg-strong))`,
                          border: `1px solid ${stanceInfo.color}`,
                          color: stanceInfo.color,
                        }}
                      >
                        {stanceInfo.name}
                      </button>
                    )}
                  </div>

                  {/* HP & Block Metrics */}
                  <div className="tabular-nums mt-[calc(0.35*var(--u))] flex items-center gap-[0.85cqw] font-mono font-bold" style={{ fontSize: 'calc(1.12 * var(--u))' }}>
                    <span className="inline-flex items-center gap-[0.28cqw]" style={{ color: 'var(--hp)' }}>
                      <HeartIcon style={{ width: 'calc(1.15 * var(--u))', height: 'calc(1.15 * var(--u))' }} />
                      {shownHp}/{player.maxHp}
                    </span>
                    <motion.span
                      key={shownBlock}
                      initial={{ scale: shownBlock > 0 ? 1.2 : 1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.18 }}
                      className="inline-flex items-center gap-[0.28cqw] rounded-full px-[calc(0.5*var(--u))] py-[1px]"
                      style={{
                        color: shownBlock > 0 ? 'var(--block)' : 'var(--ink-muted)',
                        background: shownBlock > 0 ? 'var(--block-soft)' : 'transparent',
                        border: shownBlock > 0 ? '1px solid rgba(56,189,248,0.45)' : '1px solid transparent',
                      }}
                    >
                      <ShieldIcon style={{ width: 'calc(1.05 * var(--u))', height: 'calc(1.05 * var(--u))' }} />
                      {shownBlock}
                    </motion.span>
                  </div>
                </div>

                {/* Tactile Energy Orb */}
                <motion.div
                  key={`${battle.turn}-${player.energy}`}
                  initial={{ scale: 1.15 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="tabular-nums flex flex-col items-center justify-center rounded-full font-mono font-extrabold shrink-0"
                  style={{
                    width: 'calc(5.2 * var(--u))',
                    height: 'calc(5.2 * var(--u))',
                    background: `radial-gradient(circle at 34% 28%, ${charMeta.accent}, #14141c 88%)`,
                    border: '2px solid rgba(255, 246, 224, 0.45)',
                    color: '#ffffff',
                    boxShadow: `0 6px 16px rgba(0,0,0,0.45), inset 0 2px 3px rgba(255,255,255,0.32)`,
                  }}
                  title="当前可用能量"
                >
                  <span className="flex items-center gap-[1px] leading-none" style={{ fontSize: 'calc(1.7 * var(--u))' }}>
                    <BoltIcon style={{ width: 'calc(1.2 * var(--u))', height: 'calc(1.2 * var(--u))', color: '#fde047' }} />
                    {player.energy}
                  </span>
                  <span style={{ fontSize: 'calc(0.7 * var(--u))', opacity: 0.85 }}>能量</span>
                </motion.div>
              </div>

              {/* Dual HP / Block Bar */}
              <div className="relative h-[calc(0.85*var(--u))] w-full overflow-hidden rounded-full" style={{ background: 'var(--card-well)' }}>
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${Math.max(0, Math.min(100, (shownHp / Math.max(1, player.maxHp)) * 100))}%`,
                    background: 'linear-gradient(90deg, #b91c1c, var(--hp))',
                  }}
                />
                {shownBlock > 0 && (
                  <div
                    className="absolute inset-y-0 left-0 rounded-full opacity-45"
                    style={{
                      width: `${Math.min(100, (shownBlock / Math.max(1, player.maxHp)) * 100)}%`,
                      background: 'var(--block)',
                    }}
                  />
                )}
              </div>

              {/* Defect Orbs Tray */}
              {player.orbSlots > 0 && (
                <div className="flex flex-wrap items-center gap-[calc(0.38*var(--u))]">
                  {player.orbs.map((orb, idx) => {
                    const ozh = getOrbZh(orb.type);
                    return (
                      <motion.button
                        key={`${idx}-${orb.type}-${orb.evoke}`}
                        type="button"
                        initial={{ scale: 0.9, opacity: 0.7 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.18 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setInspectInfo({
                            title: `${ozh.name}（栏位 ${idx + 1}）`,
                            subtitle: orb.type === 'EMPTY' ? '空充能球栏位' : `被动 ${orb.passive} / 激发 ${orb.evoke}`,
                            body: ozh.desc,
                          });
                        }}
                        className="pressable tabular-nums flex items-center gap-[calc(0.28*var(--u))] rounded-full px-[calc(0.55*var(--u))] py-[calc(0.25*var(--u))] cursor-pointer"
                        style={{
                          background: 'var(--card-well)',
                          border: `1px solid ${orb.type === 'EMPTY' ? 'var(--glass-border)' : 'var(--glass-border-strong)'}`,
                          fontSize: 'calc(0.82 * var(--u))',
                        }}
                      >
                        <OrbGlyph
                          type={orb.type}
                          className="shrink-0"
                          style={{ width: 'calc(1.25 * var(--u))', height: 'calc(1.25 * var(--u))' }}
                        />
                        {orb.type !== 'EMPTY' && (
                          <span className="font-mono font-bold">
                            {orb.passive}/{orb.evoke}
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              )}

              {/* Player Powers / Debuffs with Custom Icons */}
              {player.powers.length > 0 && (
                <div className="flex flex-wrap gap-[calc(0.34*var(--u))]">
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
            </motion.div>
          </div>

          {/* RIGHT: Monsters Formation (8 cols, all bottom-aligned to same floor!) */}
          <div className="col-span-8 flex items-end justify-center gap-[1.15cqw]">
            {battle.monsters.map((m) => {
              const isValidCardTarget = isTargetingCard && selectedCard?.validTargets.includes(m.slot);
              const isValidPotionTarget = isTargetingPotion && selectedPotion?.validTargets.includes(m.slot);
              const isValidTarget = Boolean(isValidCardTarget || isValidPotionTarget);
              const isActiveAttacker = isChoreoFrozen && choreo.activeEnemySlot === m.slot;
              const isBeingHit = monsterHitSlots.includes(m.slot);
              const showSlashVfx =
                cardPlayVfx?.kind === 'attack' &&
                (cardPlayVfx.target === m.slot || (cardPlayVfx.target === 'aoe' && !m.gone));

              const mPopups = popups.filter((p) => p.target === m.slot);
              const intentZh = getIntentZh(m.intent);
              const isAttackIntent = !m.gone && m.intent.startsWith('ATTACK') && m.intentDamage > 0;
              const isPoisoned = !m.gone && m.powers.some((pw) => pw.name.toLowerCase().includes('poison'));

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
                  className="relative flex flex-1 flex-col items-center"
                  style={{ maxWidth: 'calc(23 * var(--u))', minWidth: 'calc(13 * var(--u))' }}
                >
                  {/* Floating Popups over Monster */}
                  <div className="pointer-events-none absolute -top-[4.4cqh] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-[0.25cqh]">
                    <AnimatePresence>
                      {mPopups.map((p) => (
                        <motion.span
                          key={p.id}
                          initial={{ opacity: 0, y: 10, scale: 0.85 }}
                          animate={{ opacity: 1, y: -12, scale: 1.06 }}
                          exit={{ opacity: 0, y: -28 }}
                          transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
                          className="tabular-nums rounded-full px-[0.8cqw] py-[0.2cqh] font-mono font-extrabold shadow-lg"
                          style={{
                            fontSize: 'calc(1.22 * var(--u))',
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

                  {/* Floating Enemy Intent Telegraph Crown (cleanly aligned above monster card) */}
                  {!m.gone && (
                    <motion.div
                      animate={isActiveAttacker ? { scale: 1.12, y: -4 } : { scale: 1, y: 0 }}
                      className={`mb-[calc(0.5*var(--u))] inline-flex items-center gap-[calc(0.35*var(--u))] rounded-full px-[calc(0.8*var(--u))] py-[calc(0.3*var(--u))] font-bold shadow ${
                        isAttackIntent ? 'threat-pulse' : ''
                      }`}
                      style={{
                        fontSize: 'calc(0.95 * var(--u))',
                        background: isAttackIntent ? 'var(--hp-soft)' : 'var(--glass-bg-strong)',
                        border: `1.5px solid ${isAttackIntent ? 'var(--hp)' : 'var(--glass-border-strong)'}`,
                        color: isAttackIntent ? 'var(--hp)' : 'var(--ink)',
                      }}
                    >
                      <span className={isAttackIntent ? 'danger-shimmer inline-flex' : 'inline-flex'}>
                        <IntentGlyph
                          intent={m.intent}
                          style={{ width: 'calc(1.25 * var(--u))', height: 'calc(1.25 * var(--u))' }}
                        />
                      </span>
                      <span>{intentZh.label}</span>
                      {m.intentDamage > 0 && (
                        <span className="tabular-nums font-mono font-extrabold" style={{ fontSize: 'calc(1.12 * var(--u))' }}>
                          {m.intentDamage}
                          {m.intentHits > 1 ? `×${m.intentHits}` : ''}
                        </span>
                      )}
                    </motion.div>
                  )}

                  {/* Monster Pedestal Card */}
                  <motion.button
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
                    animate={
                      isActiveAttacker
                        ? { x: -24, scale: 1.04 }
                        : isBeingHit
                          ? { x: [0, 9, -8, 5, -3, 0], scale: 1 }
                          : { x: 0, scale: isValidTarget ? 1.02 : 1 }
                    }
                    transition={{ duration: isBeingHit ? 0.28 : 0.24, ease: [0.23, 1, 0.32, 1] }}
                    className={`pressable glass-panel relative w-full flex flex-col justify-between rounded-[calc(1.1*var(--u))] p-[calc(1.05*var(--u))] text-left cursor-pointer overflow-hidden ${
                      isValidTarget ? 'target-reticle' : isPoisoned ? 'poison-aura' : ''
                    }`}
                    style={{
                      minHeight: 'calc(13.2 * var(--u))',
                      opacity: m.gone ? 0.34 : 1,
                      border: isActiveAttacker
                        ? '2px solid var(--hp)'
                        : isValidTarget
                          ? '2px solid var(--accent-bright)'
                          : isAttackIntent
                            ? '1.5px solid rgba(229, 72, 77, 0.45)'
                            : '1px solid var(--glass-border)',
                    }}
                  >
                    {/* Animated Diagonal Crimson Slash VFX on Attack Hit */}
                    <AnimatePresence>
                      {showSlashVfx && (
                        <motion.svg
                          key={`slash-${cardPlayVfx?.id}`}
                          viewBox="0 0 100 100"
                          initial={{ opacity: 0.95, scale: 0.8 }}
                          animate={{ opacity: 0, scale: 1.15 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
                        >
                          <path
                            d="M14,84 Q52,44 88,12"
                            fill="none"
                            stroke="#fff5f5"
                            strokeWidth="6"
                            strokeLinecap="round"
                          />
                          <path
                            d="M14,84 Q52,44 88,12"
                            fill="none"
                            stroke="var(--hp)"
                            strokeWidth="12"
                            strokeLinecap="round"
                            opacity="0.45"
                          />
                        </motion.svg>
                      )}
                    </AnimatePresence>

                    {/* Monster Name + Target Preview Pill */}
                    <div className="flex items-start justify-between gap-[0.4cqw]">
                      <div className="min-w-0">
                        <div className="font-serif font-bold truncate" style={{ fontSize: 'calc(1.28 * var(--u))' }}>
                          {getMonsterZh(m.enumName)}
                        </div>
                        {m.gone && (
                          <div className="font-mono font-semibold" style={{ fontSize: 'calc(0.84 * var(--u))', color: 'var(--ink-muted)' }}>
                            {m.halfDead ? '假死重生中' : '已击败'}
                          </div>
                        )}
                      </div>

                      {isValidTarget && (
                        <span
                          className="tabular-nums rounded-full px-[calc(0.6*var(--u))] py-[calc(0.2*var(--u))] font-bold shrink-0 shadow"
                          style={{
                            fontSize: 'calc(0.84 * var(--u))',
                            background: isLethal ? 'var(--hp)' : 'var(--accent)',
                            color: isLethal ? '#ffffff' : 'var(--accent-ink)',
                          }}
                        >
                          {previewDmg !== null ? (isLethal ? `⚡ 斩杀 ${previewDmg}` : `造成 ${previewDmg} 伤`) : '点此目标'}
                        </span>
                      )}
                    </div>

                    {/* HP & Block Bar */}
                    <div className="my-[calc(0.65*var(--u))]">
                      <div className="tabular-nums flex items-center justify-between font-mono font-bold" style={{ fontSize: 'calc(1.02 * var(--u))' }}>
                        <span className="inline-flex items-center gap-[0.25cqw]" style={{ color: 'var(--hp)' }}>
                          <HeartIcon style={{ width: 'calc(1.02 * var(--u))', height: 'calc(1.02 * var(--u))' }} />
                          {m.hp}/{m.maxHp}
                        </span>
                        {m.block > 0 && (
                          <span className="inline-flex items-center gap-[0.2cqw]" style={{ color: 'var(--block)' }}>
                            <ShieldIcon style={{ width: 'calc(0.98 * var(--u))', height: 'calc(0.98 * var(--u))' }} />
                            {m.block}
                          </span>
                        )}
                      </div>
                      <div className="mt-[calc(0.32*var(--u))] h-[calc(0.72*var(--u))] w-full overflow-hidden rounded-full" style={{ background: 'var(--card-well)' }}>
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${Math.max(0, Math.min(100, (m.hp / Math.max(1, m.maxHp)) * 100))}%`,
                            background: 'linear-gradient(90deg, #b91c1c, var(--hp))',
                          }}
                        />
                      </div>
                    </div>

                    {/* Monster Powers / Debuffs with Custom Icons */}
                    <div className="flex flex-wrap gap-[calc(0.3*var(--u))] min-h-[calc(1.9*var(--u))]">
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
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Architectural Sanctuary Groundline */}
        <div className="mx-[2cqw] h-[1px] shrink-0" style={{ background: 'var(--stage-floor)' }} />
      </div>

      {/* Combat Card Select Overlay (Scry / Discovery / Exhume / Discard / Retain / Wish / Stance Potion / etc.) */}
      {!isChoreoFrozen && battle.inputState === 'CARD_SELECT' && (
        <div className="glass-panel-strong absolute inset-[1.4cqw] z-35 flex flex-col justify-between rounded-[calc(1.2*var(--u))] p-[calc(1.4*var(--u))]">
          <div className="flex items-center justify-between gap-[1cqw]">
            <div>
              <div className="font-serif font-bold" style={{ fontSize: 'calc(1.35 * var(--u))' }}>
                {getCombatSelectTaskZh(battle.selectTask, battle.selectPickCount)}
              </div>
              {state.multiSelect.active && (
                <div className="tabular-nums mt-[0.25cqh] font-mono" style={{ fontSize: 'calc(0.92 * var(--u))', color: 'var(--ink-soft)' }}>
                  已选 {state.multiSelect.picked?.length ?? 0} 张（上限 {state.multiSelect.pickCount ?? 0}）
                </div>
              )}
            </div>
            {state.multiSelect.active && state.multiSelect.confirmActionId !== undefined && (
              <button
                type="button"
                disabled={!state.multiSelect.canConfirm}
                onClick={() => stepAction(state.multiSelect.confirmActionId!)}
                className="pressable rounded-[calc(0.7*var(--u))] px-[calc(1.5*var(--u))] py-[calc(0.7*var(--u))] font-bold cursor-pointer disabled:opacity-40"
                style={{ fontSize: 'calc(1.05 * var(--u))', background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                确认选择
              </button>
            )}
          </div>

          <div className="scroll-y my-[1.2cqh] grid grid-cols-5 gap-[calc(0.95*var(--u))] p-[calc(0.5*var(--u))] flex-1">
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
                    className="pressable glass-panel hover-lift flex flex-col justify-center rounded-[calc(1*var(--u))] p-[calc(1.2*var(--u))] text-left cursor-pointer"
                    style={{ border: `2px solid ${stInfo.color}` }}
                  >
                    <div className="font-bold" style={{ fontSize: 'calc(1.3 * var(--u))', color: stInfo.color }}>
                      进入{stInfo.name}
                    </div>
                    <p className="mt-[0.6cqh]" style={{ fontSize: 'calc(0.92 * var(--u))', color: 'var(--ink-soft)' }}>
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
                  className="pressable glass-panel hover-lift flex items-center justify-center rounded-[calc(1*var(--u))] p-[calc(1*var(--u))] font-bold cursor-pointer"
                  style={{ fontSize: 'calc(1.08 * var(--u))', color: 'var(--ink-soft)' }}
                >
                  跳过选择
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Lower Hand Dock */}
      <div className="relative flex items-end justify-between gap-[1cqw] shrink-0 pt-[0.3cqh] pb-[0.3cqh]">
        {/* Left Piles: Draw & Exhaust */}
        <div className="flex flex-col gap-[calc(0.65*var(--u))] shrink-0" style={{ width: 'calc(8.6 * var(--u))' }}>
          <motion.button
            key={`draw-${battle.drawPile.length}`}
            type="button"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => {
              e.stopPropagation();
              setActiveModal('draw');
            }}
            className="pressable glass-panel hover-lift flex flex-col items-center justify-center rounded-[calc(0.85*var(--u))] py-[calc(0.9*var(--u))] cursor-pointer"
          >
            <span className="tabular-nums font-mono font-extrabold leading-none" style={{ fontSize: 'calc(1.5 * var(--u))', color: 'var(--block)' }}>
              {battle.drawPile.length}
            </span>
            <span className="mt-[2px] font-semibold" style={{ fontSize: 'calc(0.85 * var(--u))', color: 'var(--ink-soft)' }}>
              抽牌堆
            </span>
          </motion.button>
          {battle.exhaustPile.length > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveModal('exhaust');
              }}
              className="pressable glass-panel hover-lift flex flex-col items-center justify-center rounded-[calc(0.8*var(--u))] py-[calc(0.6*var(--u))] cursor-pointer"
            >
              <span className="tabular-nums font-mono font-bold leading-none" style={{ fontSize: 'calc(1.15 * var(--u))', color: 'var(--ink-soft)' }}>
                {battle.exhaustPile.length}
              </span>
              <span style={{ fontSize: 'calc(0.78 * var(--u))', color: 'var(--ink-muted)' }}>消耗堆</span>
            </button>
          )}
        </div>

        {/* Center Fanned Hand + Quick Untargeted Confirm */}
        <div className="relative flex flex-1 flex-col items-center justify-end min-w-0">
          {selectedCard && selectedCard.playable && !selectedCard.needsTarget && (
            <div className="mb-[calc(0.55*var(--u))] flex items-center gap-[0.6cqw]">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  stepAction(selectedCard.playActionBase + (selectedCard.validTargets[0] ?? 0));
                }}
                className="pressable rounded-full px-[calc(1.4*var(--u))] py-[calc(0.45*var(--u))] font-bold shadow-md cursor-pointer"
                style={{ fontSize: 'calc(0.95 * var(--u))', background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                打出「{getCardZh(selectedCard.enumName, selectedCard.upgraded).name}」（或再点一次）
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedHandIndex(null);
                }}
                className="pressable rounded-full px-[calc(0.85*var(--u))] py-[calc(0.45*var(--u))] font-semibold cursor-pointer"
                style={{ fontSize: 'calc(0.88 * var(--u))', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
              >
                取消
              </button>
            </div>
          )}

          {/* Fanned Hand Container with staggered deal-in & discard sweep */}
          <div
            className={`flex w-full items-end justify-center gap-[calc(0.55*var(--u))] pb-[calc(0.6*var(--u))] pt-[calc(2.6*var(--u))] px-[calc(0.9*var(--u))] ${
              handCount > 6 ? 'overflow-x-auto' : 'overflow-visible'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {battle.hand.length === 0 ? (
                <div className="py-[6cqh] font-semibold" style={{ fontSize: 'calc(1.05 * var(--u))', color: 'var(--ink-muted)' }}>
                  当前无手牌
                </div>
              ) : (
                battle.hand.map((card, i) => {
                  const mid = (handCount - 1) / 2;
                  const delta = i - mid;
                  const fanRotate = handCount >= 3 ? Math.max(-4.5, Math.min(4.5, delta * 1.45)) : 0;
                  const fanOffsetY = handCount >= 3 ? Math.abs(delta) * Math.abs(delta) * 1.2 : 0;
                  return (
                    <div
                      key={`${handDealGen}-${card.uniqueId}-${card.handIndex}`}
                      ref={(el) => {
                        handRefs.current[card.handIndex] = el;
                      }}
                      className="shrink-0"
                    >
                      <CardTile
                        card={card}
                        size="hand"
                        selected={selectedHandIndex === card.handIndex}
                        disabled={!card.playable || isChoreoFrozen}
                        fanRotate={fanRotate}
                        fanOffsetY={fanOffsetY}
                        dealDelay={i * 0.042}
                        discarding={isChoreoFrozen}
                        onClick={() => handleCardClick(card)}
                      />
                    </div>
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Controls: End Turn & Discard Pile */}
        <div className="flex flex-col gap-[calc(0.65*var(--u))] shrink-0" style={{ width: 'calc(9.8 * var(--u))' }}>
          <button
            type="button"
            disabled={!battle.canEndTurn || isChoreoFrozen}
            onClick={(e) => {
              e.stopPropagation();
              stepAction(battle.endTurnActionId);
            }}
            className="pressable rounded-[calc(0.85*var(--u))] py-[calc(1.25*var(--u))] font-extrabold shadow-lg cursor-pointer disabled:opacity-40"
            style={{
              fontSize: 'calc(1.12 * var(--u))',
              background: 'linear-gradient(180deg, var(--accent-bright), var(--accent))',
              color: 'var(--accent-ink)',
              border: '1px solid rgba(255, 248, 232, 0.35)',
            }}
          >
            {isChoreoFrozen ? '敌方行动中' : '结束回合'}
          </button>
          <motion.button
            key={`disc-${battle.discardPile.length}`}
            type="button"
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => {
              e.stopPropagation();
              setActiveModal('discard');
            }}
            className="pressable glass-panel hover-lift flex flex-col items-center justify-center rounded-[calc(0.85*var(--u))] py-[calc(0.9*var(--u))] cursor-pointer"
          >
            <span className="tabular-nums font-mono font-extrabold leading-none" style={{ fontSize: 'calc(1.5 * var(--u))', color: 'var(--ink)' }}>
              {battle.discardPile.length}
            </span>
            <span className="mt-[2px] font-semibold" style={{ fontSize: 'calc(0.85 * var(--u))', color: 'var(--ink-soft)' }}>
              弃牌堆
            </span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
