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

export function BattleScreen() {
  const state = useGameStore((s) => s.state);
  const selectedHandIndex = useGameStore((s) => s.selectedHandIndex);
  const setSelectedHandIndex = useGameStore((s) => s.setSelectedHandIndex);
  const selectedPotionSlot = useGameStore((s) => s.selectedPotionSlot);
  const setSelectedPotionSlot = useGameStore((s) => s.setSelectedPotionSlot);
  const stepAction = useGameStore((s) => s.stepAction);
  const restartBattle = useGameStore((s) => s.restartBattle);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
  const popups = useGameStore((s) => s.popups);

  if (!state || !state.battle) return null;
  const battle = state.battle;
  const player = battle.player;
  const charMeta = getCharacterMeta(state.character);

  const selectedCard: HandCardView | null =
    selectedHandIndex !== null ? (battle.hand[selectedHandIndex] ?? null) : null;
  const selectedPotion =
    selectedPotionSlot !== null ? (state.potions[selectedPotionSlot] ?? null) : null;

  const isTargetingCard = Boolean(selectedCard && selectedCard.playable && selectedCard.needsTarget);
  const isTargetingPotion = Boolean(
    selectedPotion && !selectedPotion.empty && selectedPotion.canDrink && selectedPotion.needsTarget,
  );
  const isTargeting = isTargetingCard || isTargetingPotion;

  const handleCardClick = (card: HandCardView) => {
    if (battle.inputState === 'CARD_SELECT') return;
    if (!card.playable) {
      // Allow tapping unplayable card to inspect its info or deselect
      setSelectedHandIndex(selectedHandIndex === card.handIndex ? null : card.handIndex);
      return;
    }
    // Second tap on an already selected untargeted card -> play immediately!
    if (selectedHandIndex === card.handIndex && !card.needsTarget) {
      const t = card.validTargets[0] ?? 0;
      stepAction(card.playActionBase + t);
      return;
    }
    // If targeted card and ONLY 1 valid target exists, second tap plays onto that target!
    if (selectedHandIndex === card.handIndex && card.needsTarget && card.validTargets.length === 1) {
      stepAction(card.playActionBase + card.validTargets[0]);
      return;
    }
    setSelectedHandIndex(selectedHandIndex === card.handIndex ? null : card.handIndex);
  };

  const handleMonsterClick = (m: MonsterView) => {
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

  return (
    <div className="relative flex flex-1 flex-col justify-between overflow-hidden px-[1.4cqw] py-[1.1cqh]">
      {/* Battle Meta Header */}
      <div className="flex items-center justify-between gap-[1cqw]" style={{ height: '4.2cqh' }}>
        <div className="flex items-center gap-[0.8cqw]">
          <span
            className="rounded-full px-[0.75cqw] py-[0.25cqh] font-mono font-bold"
            style={{ fontSize: '0.92cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
          >
            第 {battle.turn + 1} 回合
          </span>
          <span className="font-semibold" style={{ fontSize: '1.05cqw', color: 'var(--ink-soft)' }}>
            遭遇：{getEncounterZh(battle.encounter)}
          </span>
        </div>

        {isTargeting && (
          <div
            className="rounded-full px-[1cqw] py-[0.3cqh] font-bold animate-pulse"
            style={{ fontSize: '0.98cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            {isTargetingCard && selectedCard
              ? `请点击目标敌人打出「${getCardZh(selectedCard.enumName, selectedCard.upgraded).name}」`
              : '请点击目标敌人使用药水'}
          </div>
        )}

        <div className="flex items-center gap-[0.5cqw]">
          <button
            type="button"
            onClick={() => restartBattle()}
            className="rounded-[0.5cqw] px-[0.75cqw] py-[0.35cqh] font-semibold cursor-pointer"
            style={{ fontSize: '0.88cqw', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--ink-soft)' }}
            title="回到本场战斗第一回合初始状态"
          >
            重开本战
          </button>
        </div>
      </div>

      {/* Upper Combat Arena: Player Left + Monsters Right */}
      <div className="grid grid-cols-12 items-center gap-[1.4cqw] flex-1 min-h-0 py-[0.8cqh]">
        {/* Player Column (4 cols) */}
        <div className="col-span-4 relative flex flex-col gap-[0.9cqh]">
          {/* Floating Popups over Player */}
          <div className="pointer-events-none absolute -top-[2.4cqh] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-[0.3cqh]">
            <AnimatePresence>
              {playerPopups.map((p) => (
                <motion.span
                  key={p.id}
                  initial={{ opacity: 0, y: 8, scale: 0.9 }}
                  animate={{ opacity: 1, y: -12, scale: 1 }}
                  exit={{ opacity: 0, y: -26 }}
                  transition={{ duration: 0.38 }}
                  className="rounded-full px-[0.7cqw] py-[0.2cqh] font-mono font-bold shadow"
                  style={{
                    fontSize: '1.15cqw',
                    background: 'var(--glass-bg-strong)',
                    color:
                      p.tone === 'damage'
                        ? 'var(--hp)'
                        : p.tone === 'block'
                          ? 'var(--block)'
                          : p.tone === 'heal'
                            ? 'var(--heal)'
                            : 'var(--accent)',
                  }}
                >
                  {p.text}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          <div
            className="glass-panel rounded-[1.1cqw] p-[1.2cqw] flex flex-col gap-[0.9cqh]"
            style={{ borderLeft: `4px solid ${charMeta.accent}` }}
          >
            {/* Player Header + Energy */}
            <div className="flex items-center justify-between gap-[0.6cqw]">
              <div>
                <div className="font-bold" style={{ fontSize: '1.35cqw' }}>
                  {charMeta.name}
                </div>
                <div className="mt-[0.2cqh] flex items-center gap-[0.7cqw] font-mono font-bold" style={{ fontSize: '1.1cqw' }}>
                  <span className="inline-flex items-center gap-[0.25cqw]" style={{ color: 'var(--hp)' }}>
                    <HeartIcon className="w-[1.15cqw] h-[1.15cqw]" />
                    {player.hp}/{player.maxHp}
                  </span>
                  <span
                    className="inline-flex items-center gap-[0.25cqw]"
                    style={{ color: player.block > 0 ? 'var(--block)' : 'var(--ink-muted)' }}
                  >
                    <ShieldIcon className="w-[1.1cqw] h-[1.1cqw]" />
                    {player.block}
                  </span>
                </div>
              </div>

              {/* Energy Orb */}
              <div
                className="flex flex-col items-center justify-center rounded-full font-mono font-extrabold shadow-inner shrink-0"
                style={{
                  width: '5.2cqw',
                  height: '5.2cqw',
                  background: `radial-gradient(circle at 35% 30%, ${charMeta.accent}, #111827)`,
                  border: '2px solid rgba(255,255,255,0.28)',
                  color: '#ffffff',
                }}
                title="当前可用能量"
              >
                <span className="flex items-center gap-[0.1cqw] leading-none" style={{ fontSize: '1.65cqw' }}>
                  <BoltIcon className="w-[1.25cqw] h-[1.25cqw]" style={{ color: '#fde047' }} />
                  {player.energy}
                </span>
                <span style={{ fontSize: '0.72cqw', opacity: 0.85 }}>能量</span>
              </div>
            </div>

            {/* HP Progress Bar */}
            <div className="h-[0.9cqh] w-full overflow-hidden rounded-full" style={{ background: 'var(--glass-border)' }}>
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${Math.max(0, Math.min(100, (player.hp / Math.max(1, player.maxHp)) * 100))}%`,
                  background: 'var(--hp)',
                }}
              />
            </div>

            {/* Watcher Stance */}
            {showStance && (
              <button
                type="button"
                onClick={() =>
                  setInspectInfo({
                    title: `姿态：${stanceInfo.name}`,
                    subtitle: '观者姿态机制',
                    body: stanceInfo.desc,
                  })
                }
                className="flex items-center justify-between rounded-[0.6cqw] px-[0.75cqw] py-[0.5cqh] text-left cursor-pointer"
                style={{
                  background: 'var(--glass-bg-strong)',
                  border: `1.5px solid ${stanceInfo.color}`,
                }}
              >
                <span className="font-bold" style={{ fontSize: '0.95cqw', color: stanceInfo.color }}>
                  当前姿态：{stanceInfo.name}
                </span>
                <span style={{ fontSize: '0.82cqw', color: 'var(--ink-soft)' }}>点击说明</span>
              </button>
            )}

            {/* Defect Orbs */}
            {player.orbSlots > 0 && (
              <div className="flex flex-wrap items-center gap-[0.4cqw]">
                {player.orbs.map((orb, idx) => {
                  const ozh = getOrbZh(orb.type);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setInspectInfo({
                          title: `${ozh.name}（栏位 ${idx + 1}）`,
                          subtitle: orb.type === 'EMPTY' ? '空充能球栏位' : `被动 ${orb.passive} / 激发 ${orb.evoke}`,
                          body: ozh.desc,
                        })
                      }
                      className="flex items-center gap-[0.3cqw] rounded-[0.55cqw] px-[0.5cqw] py-[0.35cqh] cursor-pointer"
                      style={{
                        background: 'var(--glass-bg-strong)',
                        border: '1px solid var(--glass-border)',
                        fontSize: '0.82cqw',
                      }}
                    >
                      <OrbGlyph type={orb.type} className="w-[1.25cqw] h-[1.25cqw]" />
                      {orb.type !== 'EMPTY' && (
                        <span className="font-mono font-bold">
                          {orb.passive}/{orb.evoke}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Player Powers/Status Pills */}
            {player.powers.length > 0 && (
              <div className="flex flex-wrap gap-[0.35cqw]">
                {player.powers.map((pw) => {
                  const z = getPlayerStatusZh(pw.name);
                  const pillColor =
                    z.kind === 'buff' ? 'var(--buff)' : z.kind === 'debuff' ? 'var(--debuff)' : 'var(--ink-soft)';
                  return (
                    <button
                      key={pw.id}
                      type="button"
                      onClick={() =>
                        setInspectInfo({
                          title: `${z.name}${pw.flagOnly ? '' : ` (${pw.amount})`}`,
                          subtitle: '玩家状态效果',
                          body: z.desc || pw.name,
                        })
                      }
                      className="rounded-full px-[0.6cqw] py-[0.25cqh] font-semibold cursor-pointer"
                      style={{
                        fontSize: '0.84cqw',
                        background: 'var(--glass-bg-strong)',
                        border: `1px solid ${pillColor}`,
                        color: pillColor,
                      }}
                    >
                      {z.name}
                      {!pw.flagOnly && ` ${pw.amount}`}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Monsters Column (8 cols) */}
        <div className="col-span-8 flex items-stretch justify-center gap-[1.1cqw]">
          {battle.monsters.map((m) => {
            const isValidCardTarget = isTargetingCard && selectedCard?.validTargets.includes(m.slot);
            const isValidPotionTarget = isTargetingPotion && selectedPotion?.validTargets.includes(m.slot);
            const isValidTarget = Boolean(isValidCardTarget || isValidPotionTarget);
            const mPopups = popups.filter((p) => p.target === m.slot);
            const intentZh = getIntentZh(m.intent);
            const previewDmg =
              isValidCardTarget && selectedCard && selectedCard.previewDamage[m.slot] !== undefined
                ? selectedCard.previewDamage[m.slot]
                : null;

            return (
              <motion.button
                key={m.slot}
                type="button"
                layout
                onClick={() => handleMonsterClick(m)}
                animate={{
                  scale: isValidTarget ? 1.03 : 1,
                }}
                className="glass-panel relative flex flex-1 flex-col justify-between rounded-[1.1cqw] p-[1.1cqw] text-left cursor-pointer transition-all"
                style={{
                  maxWidth: '24cqw',
                  minHeight: '26cqh',
                  opacity: m.gone ? 0.34 : 1,
                  border: isValidTarget
                    ? '2px solid var(--accent)'
                    : '1px solid var(--glass-border)',
                  boxShadow: isValidTarget ? '0 0 24px rgba(224, 159, 62, 0.35)' : 'var(--shadow-card)',
                }}
              >
                {/* Floating Popups over Monster */}
                <div className="pointer-events-none absolute -top-[2.4cqh] left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-[0.25cqh]">
                  <AnimatePresence>
                    {mPopups.map((p) => (
                      <motion.span
                        key={p.id}
                        initial={{ opacity: 0, y: 8, scale: 0.9 }}
                        animate={{ opacity: 1, y: -12, scale: 1 }}
                        exit={{ opacity: 0, y: -24 }}
                        transition={{ duration: 0.36 }}
                        className="rounded-full px-[0.7cqw] py-[0.2cqh] font-mono font-bold shadow"
                        style={{
                          fontSize: '1.15cqw',
                          background: 'var(--glass-bg-strong)',
                          color: p.tone === 'damage' ? 'var(--hp)' : p.tone === 'block' ? 'var(--block)' : 'var(--heal)',
                        }}
                      >
                        {p.text}
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Top Intent Badge */}
                <div className="flex items-center justify-between gap-[0.4cqw]">
                  {m.gone ? (
                    <span className="font-mono font-semibold" style={{ fontSize: '0.92cqw', color: 'var(--ink-muted)' }}>
                      {m.halfDead ? '假死重生中' : '已击败'}
                    </span>
                  ) : (
                    <div
                      className="inline-flex items-center gap-[0.35cqw] rounded-full px-[0.65cqw] py-[0.3cqh] font-bold"
                      style={{
                        fontSize: '0.96cqw',
                        background: 'var(--glass-bg-strong)',
                        border: '1px solid var(--glass-border)',
                      }}
                    >
                      <IntentGlyph intent={m.intent} className="w-[1.25cqw] h-[1.25cqw]" />
                      <span>{intentZh.label}</span>
                      {m.intentDamage > 0 && (
                        <span className="font-mono" style={{ color: 'var(--hp)' }}>
                          {m.intentDamage}
                          {m.intentHits > 1 ? `×${m.intentHits}` : ''}
                        </span>
                      )}
                    </div>
                  )}

                  {isValidTarget && (
                    <span
                      className="rounded-full px-[0.55cqw] py-[0.2cqh] font-bold"
                      style={{ fontSize: '0.84cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
                    >
                      {previewDmg !== null ? `预估 ${previewDmg}` : '点此目标'}
                    </span>
                  )}
                </div>

                {/* Monster Name + HP */}
                <div className="my-[0.8cqh]">
                  <div className="font-bold truncate" style={{ fontSize: '1.3cqw' }}>
                    {getMonsterZh(m.enumName)}
                  </div>
                  <div className="mt-[0.4cqh] flex items-center justify-between font-mono font-bold" style={{ fontSize: '1.05cqw' }}>
                    <span className="inline-flex items-center gap-[0.25cqw]" style={{ color: 'var(--hp)' }}>
                      <HeartIcon className="w-[1.05cqw] h-[1.05cqw]" />
                      {m.hp}/{m.maxHp}
                    </span>
                    {m.block > 0 && (
                      <span className="inline-flex items-center gap-[0.2cqw]" style={{ color: 'var(--block)' }}>
                        <ShieldIcon className="w-[1.0cqw] h-[1.0cqw]" />
                        {m.block}
                      </span>
                    )}
                  </div>
                  <div className="mt-[0.4cqh] h-[0.8cqh] w-full overflow-hidden rounded-full" style={{ background: 'var(--glass-border)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-200"
                      style={{
                        width: `${Math.max(0, Math.min(100, (m.hp / Math.max(1, m.maxHp)) * 100))}%`,
                        background: 'var(--hp)',
                      }}
                    />
                  </div>
                </div>

                {/* Monster Powers */}
                <div className="flex flex-wrap gap-[0.3cqw] min-h-[2.6cqh]">
                  {m.powers.map((pw) => {
                    const z = getMonsterStatusZh(pw.name);
                    const c = z.kind === 'debuff' ? 'var(--debuff)' : z.kind === 'buff' ? 'var(--buff)' : 'var(--ink-soft)';
                    return (
                      <span
                        key={pw.id}
                        className="rounded-full px-[0.5cqw] py-[0.15cqh] font-semibold"
                        style={{
                          fontSize: '0.78cqw',
                          background: 'var(--glass-bg-strong)',
                          border: `1px solid ${c}`,
                          color: c,
                        }}
                      >
                        {z.name} {pw.amount}
                      </span>
                    );
                  })}
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Combat Card Select Overlay (Scry / Discovery / Exhume / Discard / Retain / Wish / Stance Potion / etc.) */}
      {battle.inputState === 'CARD_SELECT' && (
        <div className="glass-panel-strong absolute inset-[1.5cqw] z-30 flex flex-col justify-between rounded-[1.2cqw] p-[1.5cqw]">
          <div className="flex items-center justify-between gap-[1cqw]">
            <div>
              <div className="font-bold" style={{ fontSize: '1.35cqw' }}>
                {getCombatSelectTaskZh(battle.selectTask, battle.selectPickCount)}
              </div>
              {state.multiSelect.active && (
                <div className="mt-[0.25cqh] font-mono" style={{ fontSize: '0.95cqw', color: 'var(--ink-soft)' }}>
                  已选 {state.multiSelect.picked?.length ?? 0} 张（上限 {state.multiSelect.pickCount ?? 0}）
                </div>
              )}
            </div>
            {state.multiSelect.active && state.multiSelect.confirmActionId !== undefined && (
              <button
                type="button"
                disabled={!state.multiSelect.canConfirm}
                onClick={() => stepAction(state.multiSelect.confirmActionId!)}
                className="rounded-[0.7cqw] px-[1.6cqw] py-[0.8cqh] font-bold cursor-pointer disabled:opacity-40"
                style={{ fontSize: '1.1cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                确认选择
              </button>
            )}
          </div>

          <div className="scroll-y my-[1.2cqh] grid grid-cols-5 gap-[0.9cqw] pr-[0.4cqw] flex-1">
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
                    className="glass-panel hover-lift flex flex-col justify-center rounded-[1cqw] p-[1.2cqw] text-left cursor-pointer"
                    style={{ border: `2px solid ${stInfo.color}` }}
                  >
                    <div className="font-bold" style={{ fontSize: '1.35cqw', color: stInfo.color }}>
                      进入{stInfo.name}
                    </div>
                    <p className="mt-[0.6cqh]" style={{ fontSize: '0.95cqw', color: 'var(--ink-soft)' }}>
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
                  className="glass-panel hover-lift flex items-center justify-center rounded-[1cqw] p-[1cqw] font-bold cursor-pointer"
                  style={{ fontSize: '1.1cqw', color: 'var(--ink-soft)' }}
                >
                  跳过选择
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Lower Hand Dock */}
      <div className="relative flex items-end justify-between gap-[1cqw] shrink-0 pb-[0.4cqh]">
        {/* Left Piles: Draw & Exhaust */}
        <div className="flex flex-col gap-[0.7cqh] shrink-0 w-[9.5cqw]">
          <button
            type="button"
            onClick={() => setActiveModal('draw')}
            className="glass-panel hover-lift flex flex-col items-center justify-center rounded-[0.85cqw] py-[1.1cqh] cursor-pointer"
          >
            <span className="font-mono font-extrabold" style={{ fontSize: '1.5cqw', color: 'var(--block)' }}>
              {battle.drawPile.length}
            </span>
            <span className="font-semibold" style={{ fontSize: '0.9cqw', color: 'var(--ink-soft)' }}>
              抽牌堆
            </span>
          </button>
          {battle.exhaustPile.length > 0 && (
            <button
              type="button"
              onClick={() => setActiveModal('exhaust')}
              className="glass-panel hover-lift flex flex-col items-center justify-center rounded-[0.85cqw] py-[0.8cqh] cursor-pointer"
            >
              <span className="font-mono font-bold" style={{ fontSize: '1.2cqw', color: 'var(--ink-soft)' }}>
                {battle.exhaustPile.length}
              </span>
              <span style={{ fontSize: '0.84cqw', color: 'var(--ink-muted)' }}>消耗堆</span>
            </button>
          )}
        </div>

        {/* Center Hand Cards + Quick Action Strip */}
        <div className="relative flex flex-1 flex-col items-center justify-end min-w-0">
          {/* Action confirmation strip for selected untargeted card */}
          {selectedCard && selectedCard.playable && !selectedCard.needsTarget && (
            <div className="mb-[0.6cqh] flex items-center gap-[0.6cqw]">
              <button
                type="button"
                onClick={() => stepAction(selectedCard.playActionBase + (selectedCard.validTargets[0] ?? 0))}
                className="rounded-full px-[1.5cqw] py-[0.55cqh] font-bold shadow cursor-pointer"
                style={{ fontSize: '1.0cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                打出「{getCardZh(selectedCard.enumName, selectedCard.upgraded).name}」（或再点一次）
              </button>
              <button
                type="button"
                onClick={() => setSelectedHandIndex(null)}
                className="rounded-full px-[0.9cqw] py-[0.55cqh] font-semibold cursor-pointer"
                style={{ fontSize: '0.92cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
              >
                取消
              </button>
            </div>
          )}

          {/* Horizontal Hand Container */}
          <div className="flex w-full items-end justify-center gap-[0.55cqw] overflow-x-auto pb-[0.4cqh] pt-[2.2cqh] px-[0.5cqw]">
            {battle.hand.length === 0 ? (
              <div className="py-[8cqh] font-semibold" style={{ fontSize: '1.1cqw', color: 'var(--ink-muted)' }}>
                当前无手牌
              </div>
            ) : (
              battle.hand.map((card) => (
                <CardTile
                  key={`${card.uniqueId}-${card.handIndex}`}
                  card={card}
                  size="hand"
                  selected={selectedHandIndex === card.handIndex}
                  disabled={!card.playable}
                  onClick={() => handleCardClick(card)}
                />
              ))
            )}
          </div>
        </div>

        {/* Right Piles & End Turn */}
        <div className="flex flex-col gap-[0.8cqh] shrink-0 w-[10.5cqw]">
          <button
            type="button"
            disabled={!battle.canEndTurn}
            onClick={() => stepAction(battle.endTurnActionId)}
            className="rounded-[0.9cqw] py-[1.6cqh] font-extrabold shadow-lg cursor-pointer disabled:opacity-40 transition-transform active:scale-95"
            style={{
              fontSize: '1.18cqw',
              background: 'var(--accent)',
              color: 'var(--accent-ink)',
            }}
          >
            结束回合
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('discard')}
            className="glass-panel hover-lift flex flex-col items-center justify-center rounded-[0.85cqw] py-[1.1cqh] cursor-pointer"
          >
            <span className="font-mono font-extrabold" style={{ fontSize: '1.5cqw', color: 'var(--ink)' }}>
              {battle.discardPile.length}
            </span>
            <span className="font-semibold" style={{ fontSize: '0.9cqw', color: 'var(--ink-soft)' }}>
              弃牌堆
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
