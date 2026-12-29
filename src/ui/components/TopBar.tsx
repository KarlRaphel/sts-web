import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { getCharacterMeta, getPotionZh, getRelicZh } from '../../data/zh/index.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { BagIcon, CoinIcon, HeartIcon, PotionIcon, SparkleIcon } from './Icons.tsx';

const POPOVER_EASE = [0.23, 1, 0.32, 1] as const;

export function TopBar() {
  const state = useGameStore((s) => s.state);
  const selectedPotionSlot = useGameStore((s) => s.selectedPotionSlot);
  const setSelectedPotionSlot = useGameStore((s) => s.setSelectedPotionSlot);
  const stepAction = useGameStore((s) => s.stepAction);
  const undoLastStep = useGameStore((s) => s.undoLastStep);
  const restartBattle = useGameStore((s) => s.restartBattle);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const toggleTheme = useGameStore((s) => s.toggleTheme);
  const resolvedTheme = useGameStore((s) => s.resolvedTheme);

  const [openPopover, setOpenPopover] = useState<'none' | 'menu' | 'relics'>('none');

  // Close floating popovers on Esc or when selecting a potion
  useEffect(() => {
    if (selectedPotionSlot !== null) setOpenPopover('none');
  }, [selectedPotionSlot]);

  useEffect(() => {
    if (openPopover === 'none') return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPopover('none');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openPopover]);

  if (!state) return null;
  const charMeta = getCharacterMeta(state.character);
  const filledPotions = state.potions.filter((p) => !p.empty);
  const counterRelics = state.relics.filter((r) => r.counter >= 0).slice(0, 2);
  const firstRelicZh = state.relics[0] ? getRelicZh(state.relics[0].enumName, state.relics[0].name) : null;

  const togglePopover = (target: 'menu' | 'relics') => {
    setSelectedPotionSlot(null);
    setOpenPopover((cur) => (cur === target ? 'none' : target));
  };

  return (
    <header
      className="glass-panel relative z-30 flex items-center justify-between shrink-0"
      style={{
        minHeight: 'calc(var(--topbar-h) + var(--safe-top, 0px))',
        paddingTop: 'var(--safe-top, 0px)',
        paddingLeft: 'calc(clamp(10px, 1.3cqw, 18px) + var(--safe-left, 0px))',
        paddingRight: 'calc(clamp(10px, 1.3cqw, 18px) + var(--safe-right, 0px))',
        gap: 'clamp(8px, 1cqw, 16px)',
        borderRadius: 0,
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
      }}
    >
      {/* Click-outside backdrop when any TopBar popover is open */}
      {openPopover !== 'none' && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setOpenPopover('none')}
          aria-hidden
        />
      )}

      {/* LEFT: Clickable Hero Identity + Core Vitals + Act 4 Keys */}
      <div
        className="flex items-center shrink-0"
        style={{ gap: 'clamp(8px, 1.1cqw, 16px)' }}
      >
        <button
          type="button"
          onClick={() => {
            setOpenPopover('none');
            setActiveModal('hero');
          }}
          title="点击查看英雄详情、状态与遗物"
          className="pressable inline-flex items-center gap-1.5 rounded-lg px-2 cursor-pointer"
          style={{
            height: 'var(--ctrl-h)',
            background: 'var(--card-well)',
            border: '1px solid var(--glass-border)',
          }}
        >
          <span
            className="inline-block rounded-full shrink-0"
            style={{
              width: '9px',
              height: '9px',
              background: charMeta.accent,
              boxShadow: `0 0 8px ${charMeta.accent}66`,
            }}
          />
          <span
            className="font-serif font-bold leading-none whitespace-nowrap"
            style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
          >
            {charMeta.name}
          </span>
          {state.ascension > 0 && (
            <span
              className="tabular-nums rounded px-1 py-0.5 font-mono font-bold leading-none"
              style={{
                fontSize: 'var(--text-micro)',
                background: 'var(--glass-bg-strong)',
                color: 'var(--accent-bright)',
              }}
            >
              A{state.ascension}
            </span>
          )}
        </button>

        <div
          className="tabular-nums inline-flex items-center gap-1 font-mono font-bold leading-none whitespace-nowrap"
          style={{ fontSize: 'var(--text-body)', color: 'var(--hp)' }}
        >
          <HeartIcon style={{ width: '15px', height: '15px' }} />
          <span>
            {state.hp}/{state.maxHp}
          </span>
        </div>

        <div
          className="tabular-nums inline-flex items-center gap-1 font-mono font-bold leading-none whitespace-nowrap"
          style={{ fontSize: 'var(--text-body)', color: 'var(--gold)' }}
        >
          <CoinIcon style={{ width: '15px', height: '15px' }} />
          <span>{state.gold}</span>
        </div>

        <div
          className="tabular-nums font-mono font-semibold leading-none whitespace-nowrap"
          style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
        >
          第{state.act}幕 F{state.floor}
        </div>

        {state.finalAct && (
          <div className="flex items-center gap-1.5" title="第四幕三把钥匙（红/绿/蓝）">
            {([
              [state.keys.red, '#e5484d'],
              [state.keys.green, '#2ec27e'],
              [state.keys.blue, '#38bdf8'],
            ] as const).map(([owned, color], i) => (
              <span
                key={i}
                className="inline-block rotate-45 rounded-[2px]"
                style={{
                  width: '8px',
                  height: '8px',
                  background: owned ? color : 'transparent',
                  border: `1.5px solid ${color}`,
                  opacity: owned ? 1 : 0.35,
                  boxShadow: owned ? `0 0 6px ${color}80` : undefined,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* CENTER: Spacious Potions + Compact Relic Bag Trigger */}
      <div
        className="flex items-center justify-center min-w-0 flex-1 overflow-x-auto px-1"
        style={{
          gap: 'clamp(6px, 0.8cqw, 12px)',
          touchAction: 'pan-x',
          scrollbarWidth: 'none',
        }}
      >
        {/* Potions (quick-drink directly in combat) */}
        <div className="flex items-center gap-1.5 shrink-0">
          {state.potions.map((pot) => {
            const selected = selectedPotionSlot === pot.slot;
            const zh = pot.empty ? null : getPotionZh(pot.name);
            return (
              <button
                key={pot.slot}
                type="button"
                onClick={() => {
                  if (pot.empty) return;
                  setOpenPopover('none');
                  setSelectedPotionSlot(selected ? null : pot.slot);
                }}
                title={zh ? `${zh.name}：${zh.desc}` : '空药水槽'}
                className="pressable inline-flex items-center justify-center gap-1.5 rounded-full cursor-pointer shrink-0"
                style={{
                  height: 'var(--ctrl-h)',
                  minWidth: pot.empty ? 'var(--ctrl-h)' : undefined,
                  paddingLeft: pot.empty ? '0px' : '11px',
                  paddingRight: pot.empty ? '0px' : '11px',
                  fontSize: 'var(--text-caption)',
                  background: selected ? 'var(--accent)' : 'var(--card-well)',
                  color: selected ? 'var(--accent-ink)' : pot.empty ? 'var(--ink-muted)' : 'var(--ink)',
                  border: `1px solid ${selected ? 'var(--accent-bright)' : 'var(--glass-border)'}`,
                  opacity: pot.empty ? 0.45 : 1,
                }}
              >
                <PotionIcon style={{ width: '15px', height: '15px', flexShrink: 0 }} />
                {!pot.empty && (
                  <span
                    className="truncate font-semibold leading-none"
                    style={{ maxWidth: filledPotions.length > 2 ? '68px' : '92px' }}
                  >
                    {zh?.name}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Compact Relic Bag Pill (expands floating popover with full relic details) */}
        <button
          type="button"
          onClick={() => togglePopover('relics')}
          aria-expanded={openPopover === 'relics'}
          className="pressable inline-flex items-center gap-1.5 rounded-lg px-2.5 cursor-pointer shrink-0"
          style={{
            height: 'var(--ctrl-h)',
            fontSize: 'var(--text-caption)',
            background: openPopover === 'relics' ? 'var(--accent)' : 'var(--card-well)',
            color: openPopover === 'relics' ? 'var(--accent-ink)' : 'var(--ink)',
            border: `1px solid ${openPopover === 'relics' ? 'var(--accent-bright)' : 'var(--glass-border)'}`,
          }}
        >
          <BagIcon style={{ width: '14px', height: '14px', flexShrink: 0 }} />
          <span className="font-semibold leading-none whitespace-nowrap">
            {state.relics.length === 1 && firstRelicZh
              ? firstRelicZh.name
              : `遗物 (${state.relics.length})`}
          </span>
          {counterRelics.map((rel) => (
            <span
              key={rel.enumName}
              className="tabular-nums rounded px-1.5 py-0.5 font-mono font-bold leading-none"
              style={{
                fontSize: 'var(--text-micro)',
                background: openPopover === 'relics' ? 'rgba(0,0,0,0.22)' : 'var(--accent)',
                color: openPopover === 'relics' ? '#ffffff' : 'var(--accent-ink)',
              }}
              title={`${getRelicZh(rel.enumName, rel.name).name} 计数：${rel.counter}`}
            >
              {rel.counter}
            </span>
          ))}
        </button>
      </div>

      {/* RIGHT: Only 3 Spacious, Comfortable Primary Buttons */}
      <div className="relative z-40 flex items-center shrink-0 gap-1.5">
        <button
          type="button"
          onClick={() => {
            setOpenPopover('none');
            setActiveModal('map');
          }}
          className="pressable inline-flex items-center justify-center rounded-lg px-3 font-semibold leading-none whitespace-nowrap cursor-pointer"
          style={{
            height: 'var(--ctrl-h)',
            fontSize: 'var(--text-body)',
            background: 'var(--glass-bg-strong)',
            border: '1px solid var(--glass-border)',
            color: 'var(--ink)',
          }}
        >
          地图
        </button>

        <button
          type="button"
          onClick={() => {
            setOpenPopover('none');
            setActiveModal('deck');
          }}
          className="pressable tabular-nums inline-flex items-center justify-center rounded-lg px-3 font-semibold leading-none whitespace-nowrap cursor-pointer"
          style={{
            height: 'var(--ctrl-h)',
            fontSize: 'var(--text-body)',
            background: 'var(--glass-bg-strong)',
            border: '1px solid var(--glass-border)',
            color: 'var(--ink)',
          }}
        >
          牌组({state.deck.length})
        </button>

        <button
          type="button"
          onClick={() => togglePopover('menu')}
          aria-expanded={openPopover === 'menu'}
          aria-label="展开功能菜单"
          className="pressable inline-flex items-center justify-center gap-1 rounded-lg px-3 font-semibold leading-none whitespace-nowrap cursor-pointer"
          style={{
            height: 'var(--ctrl-h)',
            fontSize: 'var(--text-body)',
            background: openPopover === 'menu' ? 'var(--accent)' : 'var(--glass-bg-strong)',
            border: `1px solid ${openPopover === 'menu' ? 'var(--accent-bright)' : 'var(--glass-border-strong)'}`,
            color: openPopover === 'menu' ? 'var(--accent-ink)' : 'var(--ink)',
          }}
        >
          <span>菜单</span>
          <span style={{ fontSize: '10px', opacity: 0.85 }}>{openPopover === 'menu' ? '▴' : '▾'}</span>
        </button>
      </div>

      {/* FLOATING POPOVER 1: Secondary Menu (anchored top-right, zero layout shift) */}
      <AnimatePresence>
        {openPopover === 'menu' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: POPOVER_EASE }}
            className="glass-panel-strong absolute z-40 rounded-2xl p-2 shadow-2xl flex flex-col gap-1"
            style={{
              top: 'calc(100% + 6px)',
              right: 'calc(clamp(10px, 1.3cqw, 18px) + var(--safe-right, 0px))',
              width: 'clamp(192px, 24cqw, 232px)',
              transformOrigin: 'top right',
            }}
          >
            <MenuActionRow
              label="英雄详情与遗物"
              badge={`${state.relics.length}遗物`}
              onClick={() => {
                setOpenPopover('none');
                setActiveModal('hero');
              }}
            />
            <MenuActionRow
              label="撤销上一步"
              disabled={state.steps === 0}
              onClick={() => {
                setOpenPopover('none');
                undoLastStep();
              }}
            />
            {state.inBattle && (
              <MenuActionRow
                label="重开本场战斗"
                tone="warn"
                onClick={() => {
                  setOpenPopover('none');
                  restartBattle();
                }}
              />
            )}
            <div className="my-0.5 h-[1px]" style={{ background: 'var(--glass-border)' }} />
            <MenuActionRow
              label="征程战报"
              onClick={() => {
                setOpenPopover('none');
                setActiveModal('log');
              }}
            />
            <MenuActionRow
              label="官方词条速查"
              onClick={() => {
                setOpenPopover('none');
                setActiveModal('glossary');
              }}
            />
            <MenuActionRow
              label={resolvedTheme === 'dark' ? '切换为浅色主题' : '切换为暗色主题'}
              onClick={() => {
                toggleTheme();
                setOpenPopover('none');
              }}
            />
            <MenuActionRow
              label="存档码与设置"
              onClick={() => {
                setOpenPopover('none');
                setActiveModal('settings');
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING POPOVER 2: Relic Bag Drawer (anchored top-center, zero layout shift) */}
      <AnimatePresence>
        {openPopover === 'relics' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={{ duration: 0.16, ease: POPOVER_EASE }}
            className="glass-panel-strong absolute left-1/2 -translate-x-1/2 z-40 rounded-2xl p-3 shadow-2xl flex flex-col gap-2"
            style={{
              top: 'calc(100% + 6px)',
              width: 'min(90cqw, 520px)',
              maxHeight: 'min(64cqh, 380px)',
              transformOrigin: 'top center',
            }}
          >
            <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: 'var(--glass-border)' }}>
              <div className="flex items-center gap-1.5">
                <SparkleIcon style={{ width: '15px', height: '15px', color: 'var(--accent)' }} />
                <span className="font-serif font-bold" style={{ fontSize: 'var(--text-body)' }}>
                  已持有遗物（{state.relics.length} 件）
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpenPopover('none')}
                className="pressable rounded-lg px-2.5 py-1 font-semibold cursor-pointer"
                style={{ fontSize: 'var(--text-caption)', background: 'var(--card-well)', color: 'var(--ink-soft)' }}
              >
                收起
              </button>
            </div>
            <div className="scroll-y flex flex-col gap-1.5 pr-1">
              {state.relics.map((rel, idx) => {
                const zh = getRelicZh(rel.enumName, rel.name);
                return (
                  <div
                    key={`${rel.enumName}-${idx}`}
                    className="rounded-xl px-3 py-2 flex flex-col gap-0.5"
                    style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold" style={{ fontSize: 'var(--text-body)', color: 'var(--accent-bright)' }}>
                        {zh.name}
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {rel.counter >= 0 && (
                          <span
                            className="tabular-nums rounded px-1.5 py-0.5 font-mono font-bold"
                            style={{ fontSize: 'var(--text-micro)', background: 'var(--accent)', color: 'var(--accent-ink)' }}
                          >
                            计数 {rel.counter}
                          </span>
                        )}
                        <span style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}>
                          {rel.tier}
                        </span>
                      </div>
                    </div>
                    <p className="leading-relaxed" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                      {zh.desc || '无额外说明。'}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING POPOVER 3: Selected Potion Action Popover */}
      {selectedPotionSlot !== null && (() => {
        const pot = state.potions[selectedPotionSlot];
        if (!pot || pot.empty) return null;
        const zh = getPotionZh(pot.name);
        return (
          <div
            className="glass-panel-strong absolute left-1/2 -translate-x-1/2 z-40 flex items-center justify-between rounded-xl shadow-2xl"
            style={{
              position: 'absolute',
              top: 'calc(100% + 6px)',
              maxWidth: 'min(92cqw, 620px)',
              gap: 'clamp(10px, 1.2cqw, 18px)',
              padding: 'clamp(9px, 1cqw, 14px) clamp(12px, 1.3cqw, 18px)',
            }}
          >
            <div className="min-w-0">
              <div className="font-bold leading-snug" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                {zh.name}
              </div>
              <div
                className="leading-snug"
                style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)', maxWidth: 'min(48cqw, 340px)' }}
              >
                {zh.desc}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {pot.canDrink && !pot.needsTarget && (
                <button
                  type="button"
                  onClick={() => stepAction(pot.drinkActionBase + (pot.validTargets[0] ?? 0))}
                  className="pressable inline-flex items-center justify-center rounded-lg px-3.5 font-bold cursor-pointer"
                  style={{
                    height: 'var(--ctrl-h)',
                    fontSize: 'var(--text-body)',
                    background: 'var(--accent)',
                    color: 'var(--accent-ink)',
                  }}
                >
                  饮用
                </button>
              )}
              {pot.canDrink && pot.needsTarget && (
                <span
                  className="font-semibold whitespace-nowrap"
                  style={{ fontSize: 'var(--text-caption)', color: 'var(--accent-bright)' }}
                >
                  请点击目标敌人
                </span>
              )}
              {pot.canDiscard && (
                <button
                  type="button"
                  onClick={() => stepAction(pot.discardActionId)}
                  className="pressable inline-flex items-center justify-center rounded-lg px-3 font-semibold cursor-pointer"
                  style={{
                    height: 'var(--ctrl-h)',
                    fontSize: 'var(--text-caption)',
                    background: 'var(--card-well)',
                    color: 'var(--debuff)',
                    border: '1px solid var(--glass-border)',
                  }}
                >
                  丢弃
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedPotionSlot(null)}
                className="pressable inline-flex items-center justify-center rounded-lg px-3 font-semibold cursor-pointer"
                style={{
                  height: 'var(--ctrl-h)',
                  fontSize: 'var(--text-caption)',
                  background: 'var(--card-well)',
                  color: 'var(--ink)',
                  border: '1px solid var(--glass-border)',
                }}
              >
                取消
              </button>
            </div>
          </div>
        );
      })()}
    </header>
  );
}

function MenuActionRow({
  label,
  badge,
  disabled = false,
  tone = 'normal',
  onClick,
}: {
  label: string;
  badge?: string;
  disabled?: boolean;
  tone?: 'normal' | 'warn';
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="pressable flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left font-semibold cursor-pointer disabled:opacity-35"
      style={{
        fontSize: 'var(--text-body)',
        background: 'var(--card-well)',
        color: tone === 'warn' ? 'var(--debuff)' : 'var(--ink)',
        border: '1px solid transparent',
      }}
    >
      <span>{label}</span>
      {badge && (
        <span
          className="rounded-full px-2 py-0.5 font-mono font-bold"
          style={{
            fontSize: 'var(--text-micro)',
            background: 'var(--glass-bg-strong)',
            color: 'var(--ink-soft)',
          }}
        >
          {badge}
        </span>
      )}
    </button>
  );
}
