import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { getCharacterMeta, getPotionZh, getRelicTierZh, getRelicZh } from '../../data/zh/index.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { PotionArt, RelicArt } from './AtlasArt.tsx';
import { BagIcon, CoinIcon, HeartIcon, PotionIcon, SparkleIcon } from './Icons.tsx';

const POPOVER_EASE = [0.23, 1, 0.32, 1] as const;

export function TopBar() {
  const state = useGameStore((s) => s.state);
  const selectedPotionSlot = useGameStore((s) => s.selectedPotionSlot);
  const setSelectedPotionSlot = useGameStore((s) => s.setSelectedPotionSlot);
  const stepAction = useGameStore((s) => s.stepAction);
  const undoLastStep = useGameStore((s) => s.undoLastStep);
  const restartBattle = useGameStore((s) => s.restartBattle);
  const goLobby = useGameStore((s) => s.goLobby);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const toggleTheme = useGameStore((s) => s.toggleTheme);
  const resolvedTheme = useGameStore((s) => s.resolvedTheme);

  const [openPopover, setOpenPopover] = useState<'none' | 'bag' | 'menu'>('none');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(
    () => typeof document !== 'undefined' && Boolean(document.fullscreenElement),
  );
  const canFullscreen =
    typeof document !== 'undefined' &&
    typeof document.documentElement?.requestFullscreen === 'function';
  const headerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!canFullscreen) return undefined;
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, [canFullscreen]);

  const toggleFullscreen = () => {
    if (!canFullscreen) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.().catch(() => {});
    } else {
      document.documentElement.requestFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    if (selectedPotionSlot !== null) setOpenPopover('none');
  }, [selectedPotionSlot]);

  useEffect(() => {
    if (openPopover === 'none') return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPopover('none');
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (headerRef.current && target && !headerRef.current.contains(target)) {
        setOpenPopover('none');
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, [openPopover]);

  if (!state) return null;
  const charMeta = getCharacterMeta(state.character);
  const filledPotions = state.potions.filter((p) => !p.empty);
  const potionCap = state.potions.length;

  const togglePopover = (target: 'bag' | 'menu') => {
    setSelectedPotionSlot(null);
    setOpenPopover((cur) => (cur === target ? 'none' : target));
  };

  return (
    <header
      ref={headerRef}
      className="glass-panel relative z-30 flex items-center justify-between shrink-0"
      style={{
        minHeight: 'calc(var(--topbar-h) + var(--safe-top, 0px))',
        paddingTop: 'var(--safe-top, 0px)',
        paddingLeft: 'calc(clamp(10px, 1.4cqw, 20px) + var(--safe-left, 0px))',
        paddingRight: 'calc(clamp(10px, 1.4cqw, 20px) + var(--safe-right, 0px))',
        gap: 'clamp(10px, 1.2cqw, 18px)',
        borderRadius: 0,
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
      }}
    >
      {/* LEFT: Spacious Core Vitals Only (Hero Pill, HP, Gold, Floor, Keys) */}
      <div
        className="flex items-center min-w-0"
        style={{ gap: 'clamp(8px, 1.1cqw, 16px)' }}
      >
        <button
          type="button"
          onClick={() => {
            setOpenPopover('none');
            setActiveModal('hero');
          }}
          title="点击查看英雄档案、状态与牌组构成"
          className="pressable inline-flex items-center gap-1.5 rounded-lg px-2.5 cursor-pointer shrink-0"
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
          className="tabular-nums inline-flex items-center gap-1 font-mono font-bold leading-none whitespace-nowrap shrink-0"
          style={{ fontSize: 'var(--text-body)', color: 'var(--hp)' }}
        >
          <HeartIcon style={{ width: '15px', height: '15px' }} />
          <span>
            {state.hp}/{state.maxHp}
          </span>
        </div>

        <div
          className="tabular-nums inline-flex items-center gap-1 font-mono font-bold leading-none whitespace-nowrap shrink-0"
          style={{ fontSize: 'var(--text-body)', color: 'var(--gold)' }}
        >
          <CoinIcon style={{ width: '15px', height: '15px' }} />
          <span>{state.gold}</span>
        </div>

        <div
          className="tabular-nums font-mono font-semibold leading-none whitespace-nowrap shrink-0"
          style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
        >
          第{state.act}幕 F{state.floor}
        </div>

        {state.finalAct && (
          <div className="hidden sm:flex items-center gap-1.5 shrink-0" title="第四幕三把钥匙（红/绿/蓝）">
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

      {/* RIGHT: 4 Clean, Generously Spaced Controls (Bag Popover, Map, Deck, Menu Popover) */}
      <div className="relative z-40 flex items-center shrink-0 gap-1.5">
        {/* Bag Submenu Button (Potions + Relics unified!) */}
        <button
          type="button"
          onClick={() => togglePopover('bag')}
          aria-expanded={openPopover === 'bag'}
          aria-label="打开行囊（药水与遗物）"
          className="pressable tabular-nums inline-flex items-center justify-center gap-1.5 rounded-lg px-3 font-semibold leading-none whitespace-nowrap cursor-pointer"
          style={{
            height: 'var(--ctrl-h)',
            fontSize: 'var(--text-body)',
            background: openPopover === 'bag' ? 'var(--accent)' : 'var(--glass-bg-strong)',
            border: `1px solid ${openPopover === 'bag' ? 'var(--accent-bright)' : 'var(--glass-border-strong)'}`,
            color: openPopover === 'bag' ? 'var(--accent-ink)' : 'var(--ink)',
          }}
        >
          <BagIcon style={{ width: '15px', height: '15px', flexShrink: 0 }} />
          <span>行囊</span>
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-mono font-bold leading-none"
            style={{
              fontSize: 'var(--text-micro)',
              background: openPopover === 'bag' ? 'rgba(0,0,0,0.22)' : 'var(--card-well)',
              color:
                openPopover === 'bag'
                  ? '#ffffff'
                  : filledPotions.length > 0
                    ? 'var(--buff)'
                    : 'var(--ink-soft)',
            }}
          >
            <span className="inline-flex items-center gap-0.5">
              <PotionIcon style={{ width: '11px', height: '11px', flexShrink: 0 }} />
              {filledPotions.length}/{potionCap}
            </span>
            <span style={{ opacity: 0.45 }}>·</span>
            <span
              className="inline-flex items-center gap-0.5"
              style={{ color: openPopover === 'bag' ? '#ffffff' : 'var(--accent-bright)' }}
            >
              <SparkleIcon style={{ width: '11px', height: '11px', flexShrink: 0 }} />
              {state.relics.length}
            </span>
          </span>
          <ChevronIcon open={openPopover === 'bag'} />
        </button>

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
          <ChevronIcon open={openPopover === 'menu'} />
        </button>
      </div>

      {/* FLOATING SUBMENU 1: BAG POPOVER (Potions with direct Use/Discard + Full Relics List) */}
      <AnimatePresence>
        {openPopover === 'bag' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={{ duration: 0.16, ease: POPOVER_EASE }}
            className="glass-panel-strong absolute z-40 rounded-2xl p-3.5 shadow-2xl flex flex-col gap-3"
            style={{
              top: 'calc(100% + 6px)',
              right: 'calc(clamp(10px, 1.4cqw, 20px) + var(--safe-right, 0px))',
              width: 'min(92cqw, 640px)',
              maxHeight: 'min(74cqh, 460px)',
              transformOrigin: 'top right',
            }}
          >
            <div className="flex items-center justify-between border-b pb-2 shrink-0" style={{ borderColor: 'var(--glass-border)' }}>
              <div className="flex items-center gap-2">
                <BagIcon style={{ width: '16px', height: '16px', color: 'var(--accent)' }} />
                <span className="font-serif font-bold" style={{ fontSize: 'var(--text-body)' }}>
                  行囊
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

            <div className="scroll-y flex-1 min-h-0 space-y-3 pr-1">
              {/* Section A: Potions with complete descriptions & direct Use / Discard */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <PotionIcon style={{ width: '14px', height: '14px', color: 'var(--buff)' }} />
                  <span className="font-bold" style={{ fontSize: 'var(--text-caption)', color: 'var(--buff)' }}>
                    药水（{filledPotions.length}/{potionCap}）
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {state.potions.map((pot) => {
                    if (pot.empty) {
                      return (
                        <div
                          key={pot.slot}
                          className="rounded-xl px-3 py-2 flex items-center gap-2 opacity-50"
                          style={{ background: 'var(--card-well)', border: '1px dashed var(--glass-border)' }}
                        >
                          <PotionIcon style={{ width: '15px', height: '15px', color: 'var(--ink-muted)' }} />
                          <span style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-muted)' }}>
                            空药水槽 #{pot.slot + 1}
                          </span>
                        </div>
                      );
                    }
                    const zh = getPotionZh(pot.name);
                    return (
                      <div
                        key={pot.slot}
                        className="rounded-xl p-2.5 flex flex-col justify-between gap-2"
                        style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border-strong)' }}
                      >
                        <div className="flex items-start gap-2">
                          <PotionArt
                            name={pot.name}
                            accent="var(--buff)"
                            style={{ width: '28px', height: '28px', flexShrink: 0 }}
                          />
                          <div className="min-w-0">
                            <div className="font-bold leading-snug" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                              {zh.name}
                            </div>
                            <p className="mt-0.5 leading-snug" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                              {zh.desc}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-end gap-1.5">
                          {pot.canDrink && !pot.needsTarget && (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenPopover('none');
                                stepAction(pot.drinkActionBase + (pot.validTargets[0] ?? 0));
                              }}
                              className="pressable rounded-lg px-3 py-1 font-bold cursor-pointer"
                              style={{ fontSize: 'var(--text-caption)', background: 'var(--accent)', color: 'var(--accent-ink)' }}
                            >
                              饮用
                            </button>
                          )}
                          {pot.canDrink && pot.needsTarget && (
                            <button
                              type="button"
                              onClick={() => {
                                setOpenPopover('none');
                                setSelectedPotionSlot(pot.slot);
                              }}
                              className="pressable rounded-lg px-3 py-1 font-bold cursor-pointer"
                              style={{ fontSize: 'var(--text-caption)', background: 'var(--buff)', color: '#ffffff' }}
                            >
                              选择敌人使用
                            </button>
                          )}
                          {pot.canDiscard && (
                            <button
                              type="button"
                              onClick={() => stepAction(pot.discardActionId)}
                              className="pressable rounded-lg px-2.5 py-1 font-semibold cursor-pointer"
                              style={{
                                fontSize: 'var(--text-caption)',
                                background: 'var(--glass-bg-strong)',
                                color: 'var(--debuff)',
                                border: '1px solid var(--glass-border)',
                              }}
                            >
                              丢弃
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Section B: Owned Relics */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5">
                  <SparkleIcon style={{ width: '14px', height: '14px', color: 'var(--accent)' }} />
                  <span className="font-bold" style={{ fontSize: 'var(--text-caption)', color: 'var(--accent-bright)' }}>
                    遗物（{state.relics.length}）
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {state.relics.map((rel, idx) => {
                    const zh = getRelicZh(rel.enumName, rel.name);
                    return (
                      <div
                        key={`${rel.enumName}-${idx}`}
                        className="rounded-xl px-3 py-2 flex flex-col gap-0.5"
                        style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border)' }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <RelicArt
                              enumName={rel.enumName}
                              accent="var(--accent)"
                              style={{ width: '24px', height: '24px', flexShrink: 0 }}
                            />
                            <span className="font-bold truncate" style={{ fontSize: 'var(--text-body)', color: 'var(--accent-bright)' }}>
                              {zh.name}
                            </span>
                          </div>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {rel.counter >= 0 && (
                              <span
                                className="tabular-nums rounded px-1.5 py-0.5 font-mono font-bold"
                                style={{ fontSize: 'var(--text-micro)', background: 'var(--accent)', color: 'var(--accent-ink)' }}
                              >
                                计数 {rel.counter}
                              </span>
                            )}
                            <span style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}>{getRelicTierZh(rel.tier)}</span>
                          </div>
                        </div>
                        <p className="leading-snug" style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}>
                          {zh.desc || '无额外说明。'}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FLOATING SUBMENU 2: SYSTEM & RUN MENU POPOVER */}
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
              right: 'calc(clamp(10px, 1.4cqw, 20px) + var(--safe-right, 0px))',
              width: 'clamp(200px, 24cqw, 240px)',
              transformOrigin: 'top right',
            }}
          >
            <MenuActionRow
              label="英雄档案"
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
              label="尖塔图鉴收藏"
              badge="661"
              onClick={() => {
                setOpenPopover('none');
                setActiveModal('compendium');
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
            {canFullscreen && (
              <MenuActionRow
                label={isFullscreen ? '退出全屏' : '全屏游玩（隐藏状态栏）'}
                onClick={() => {
                  toggleFullscreen();
                  setOpenPopover('none');
                }}
              />
            )}
            <MenuActionRow
              label="存档码与设置"
              onClick={() => {
                setOpenPopover('none');
                setActiveModal('settings');
              }}
            />
            <div className="my-0.5 h-[1px]" style={{ background: 'var(--glass-border)' }} />
            <MenuActionRow
              label="保存并返回主菜单"
              onClick={() => {
                setOpenPopover('none');
                goLobby();
              }}
            />
            <MenuActionRow
              label="放弃本局并退出"
              tone="warn"
              onClick={() => {
                setOpenPopover('none');
                setActiveModal('abandon_confirm');
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function ChevronIcon({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 12"
      width="11"
      height="11"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{
        flexShrink: 0,
        opacity: 0.82,
        transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform 160ms var(--ease-out)',
      }}
    >
      <path d="M2.5 4.25L6 7.75L9.5 4.25" />
    </svg>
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
