import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { getCharacterMeta, getPotionZh, getRelicTierZh, getRelicZh } from '../../data/zh/index.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { PotionArt, RelicArt } from './AtlasArt.tsx';
import { CoinIcon, HeartIcon, PotionIcon } from './Icons.tsx';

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
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
  const toggleTheme = useGameStore((s) => s.toggleTheme);
  const resolvedTheme = useGameStore((s) => s.resolvedTheme);

  const [openMenu, setOpenMenu] = useState<boolean>(false);
  const [openPotionSlot, setOpenPotionSlot] = useState<number | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(
    () => typeof document !== 'undefined' && Boolean(document.fullscreenElement),
  );
  const canFullscreen =
    typeof document !== 'undefined' &&
    typeof document.documentElement?.requestFullscreen === 'function';
  const headerRef = useRef<HTMLDivElement | null>(null);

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
    if (selectedPotionSlot !== null) {
      setOpenMenu(false);
      setOpenPotionSlot(null);
    }
  }, [selectedPotionSlot]);

  useEffect(() => {
    if (!openMenu && openPotionSlot === null) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(false);
        setOpenPotionSlot(null);
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (headerRef.current && target && !headerRef.current.contains(target)) {
        setOpenMenu(false);
        setOpenPotionSlot(null);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, [openMenu, openPotionSlot]);

  if (!state) return null;
  const charMeta = getCharacterMeta(state.character);
  const activePotion = openPotionSlot !== null ? (state.potions[openPotionSlot] ?? null) : null;

  return (
    <div ref={headerRef} className="relative z-35 shrink-0 flex flex-col">
      {/* TIER 1: Authentic Slay the Spire Hammered Slate-Iron Top Panel */}
      <header
        className="relative flex items-center justify-between"
        style={{
          minHeight: 'calc(var(--topbar-h) + var(--safe-top, 0px))',
          paddingTop: 'var(--safe-top, 0px)',
          paddingLeft: 'calc(clamp(8px, 1.2cqw, 18px) + var(--safe-left, 0px))',
          paddingRight: 'calc(clamp(8px, 1.2cqw, 18px) + var(--safe-right, 0px))',
          gap: 'clamp(6px, 1cqw, 16px)',
          background: 'var(--sts-topbar-bg)',
          borderBottom: '1.5px solid var(--sts-topbar-border)',
          boxShadow: 'var(--sts-topbar-shadow), inset 0 -1px 0 rgba(0, 0, 0, 0.35)',
          color: '#f5efe0',
        }}
      >
        {/* LEFT CLUSTER: Act 4 Key Emblem + Hero Name + HP + Gold + Inline Potions Belt */}
        <div
          className="flex items-center min-w-0"
          style={{ gap: 'clamp(8px, 1.3cqw, 20px)' }}
        >
          {/* Act 4 Three-Shard Key Emblem (Iconic Top-Left STS Cluster) */}
          {state.finalAct && (
            <button
              type="button"
              onClick={() =>
                setInspectInfo({
                  title: '终幕三把钥匙',
                  subtitle: `红宝石 ${state.keys.red ? '✓' : '×'} · 绿宝石 ${state.keys.green ? '✓' : '×'} · 蓝宝石 ${state.keys.blue ? '✓' : '×'}`,
                  body: '集齐红（营火回忆）、绿（火焰精英）、蓝（宝箱放弃遗物）三把钥匙后，击败第三幕首领即可进入第四幕挑战腐化心脏。',
                })
              }
              title="终幕三把钥匙（红/绿/蓝）"
              className="pressable shrink-0 cursor-pointer flex items-center justify-center"
              style={{ width: '24px', height: '24px' }}
            >
              <svg viewBox="0 0 28 28" className="w-full h-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]" aria-hidden="true">
                {/* Red Ruby (Top) */}
                <polygon
                  points="14,2 19,10 14,13 9,10"
                  fill={state.keys.red ? '#ef4444' : 'rgba(255,255,255,0.08)'}
                  stroke={state.keys.red ? '#fecaca' : '#64748b'}
                  strokeWidth="1.4"
                />
                {/* Green Emerald (Bottom-Left) */}
                <polygon
                  points="4,19 12,15 13,24 6,25"
                  fill={state.keys.green ? '#22c55e' : 'rgba(255,255,255,0.08)'}
                  stroke={state.keys.green ? '#bbf7d0' : '#64748b'}
                  strokeWidth="1.4"
                />
                {/* Blue Sapphire (Bottom-Right) */}
                <polygon
                  points="24,19 16,15 15,24 22,25"
                  fill={state.keys.blue ? '#38bdf8' : 'rgba(255,255,255,0.08)'}
                  stroke={state.keys.blue ? '#bae6fd' : '#64748b'}
                  strokeWidth="1.4"
                />
              </svg>
            </button>
          )}

          {/* Hero Identity (opens Hero Archive) */}
          <button
            type="button"
            onClick={() => {
              setOpenMenu(false);
              setOpenPotionSlot(null);
              setActiveModal('hero');
            }}
            title="查看英雄档案与状态"
            className="pressable inline-flex items-baseline gap-1.5 cursor-pointer shrink-0"
          >
            <span
              className="sts-stroke font-serif font-extrabold leading-none whitespace-nowrap"
              style={{ fontSize: 'var(--text-body)', color: '#faf4e6' }}
            >
              {charMeta.name}
            </span>
          </button>

          {/* HP Readout */}
          <div
            className="sts-stroke tabular-nums inline-flex items-center gap-1 font-mono font-extrabold leading-none whitespace-nowrap shrink-0"
            style={{ fontSize: 'var(--text-body)', color: '#f36a6a' }}
          >
            <HeartIcon style={{ width: '15px', height: '15px', color: '#e64949' }} />
            <span>
              {state.hp}/{state.maxHp}
            </span>
          </div>

          {/* Gold Readout */}
          <div
            className="sts-stroke tabular-nums inline-flex items-center gap-1 font-mono font-extrabold leading-none whitespace-nowrap shrink-0"
            style={{ fontSize: 'var(--text-body)', color: '#f7cf59' }}
          >
            <CoinIcon style={{ width: '15px', height: '15px', color: '#f5c23d' }} />
            <span>{state.gold}</span>
          </div>

          {/* Divider */}
          <span className="h-4 w-[1px] shrink-0" style={{ background: 'rgba(255,255,255,0.16)' }} />

          {/* INLINE POTION BELT (Authentic STS Direct-Access Potion Slots!) */}
          <div
            className="flex items-center shrink-0"
            style={{ gap: 'clamp(3px, 0.45cqw, 7px)' }}
            aria-label="药水栏"
          >
            {state.potions.map((pot) => {
              const isOpen = openPotionSlot === pot.slot;
              const isSelectedTarget = selectedPotionSlot === pot.slot;
              if (pot.empty) {
                return (
                  <span
                    key={pot.slot}
                    title={`空药水槽 #${pot.slot + 1}`}
                    className="inline-flex items-center justify-center rounded-md opacity-30"
                    style={{
                      width: 'clamp(22px, 2.4cqw, 28px)',
                      height: 'clamp(22px, 2.4cqw, 28px)',
                      border: '1px dashed rgba(255, 248, 228, 0.35)',
                    }}
                  >
                    <PotionIcon style={{ width: '13px', height: '13px', color: '#cbd5e1' }} />
                  </span>
                );
              }
              const zh = getPotionZh(pot.name);
              return (
                <button
                  key={pot.slot}
                  type="button"
                  onClick={() => {
                    setOpenMenu(false);
                    setSelectedPotionSlot(null);
                    setOpenPotionSlot((cur) => (cur === pot.slot ? null : pot.slot));
                  }}
                  title={`${zh.name}：${zh.desc}`}
                  className="pressable relative inline-flex items-center justify-center rounded-md cursor-pointer"
                  style={{
                    width: 'clamp(24px, 2.6cqw, 30px)',
                    height: 'clamp(24px, 2.6cqw, 30px)',
                    background: isOpen || isSelectedTarget ? 'rgba(247, 207, 115, 0.24)' : 'rgba(10, 14, 20, 0.4)',
                    border:
                      isOpen || isSelectedTarget
                        ? '1.5px solid #f7cf73'
                        : '1px solid rgba(168, 184, 204, 0.32)',
                    boxShadow: isOpen ? '0 0 10px rgba(247, 207, 115, 0.45)' : undefined,
                  }}
                >
                  <PotionArt
                    name={pot.name}
                    accent="#68ec7e"
                    style={{ width: '84%', height: '84%' }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* RIGHT CLUSTER: Floor / Ascension + Iconic STS Map, Deck(count), Settings Gear */}
        <div className="flex items-center shrink-0" style={{ gap: 'clamp(6px, 1cqw, 14px)' }}>
          {/* Floor & Ascension */}
          <div className="flex items-center gap-2 shrink-0">
            <span
              className="sts-stroke tabular-nums inline-flex items-center gap-1 font-mono font-bold leading-none whitespace-nowrap"
              style={{ fontSize: 'var(--text-caption)', color: '#d8d2c3' }}
              title={`当前进度：第 ${state.act} 幕 第 ${state.floor} 层`}
            >
              <StairsIcon style={{ width: '14px', height: '14px', color: '#c4b89c' }} />
              <span>
                第{state.act}幕 · {state.floor}层
              </span>
            </span>

            {state.ascension > 0 && (
              <span
                className="sts-stroke tabular-nums inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-mono font-extrabold leading-none"
                style={{
                  fontSize: 'var(--text-micro)',
                  background: 'rgba(194, 65, 12, 0.36)',
                  border: '1px solid rgba(251, 146, 60, 0.65)',
                  color: '#fdba74',
                }}
                title={`进阶等级 ${state.ascension}`}
              >
                A{state.ascension}
              </span>
            )}
          </div>

          {/* Iconic STS Top-Right Utility Buttons: Map, Deck(N), Menu/Gear */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Map Button */}
            <button
              type="button"
              onClick={() => {
                setOpenMenu(false);
                setOpenPotionSlot(null);
                setActiveModal('map');
              }}
              aria-label="打开尖塔地图 (M)"
              title="尖塔地图 (M)"
              className="pressable inline-flex items-center gap-1 rounded-md px-2 cursor-pointer"
              style={{
                height: 'var(--ctrl-h)',
                background: 'rgba(15, 20, 26, 0.56)',
                border: '1px solid rgba(190, 168, 118, 0.42)',
                color: '#f5e8c8',
              }}
            >
              <MapScrollIcon style={{ width: '16px', height: '16px', color: '#e6ca86' }} />
              <span className="hidden sm:inline font-serif font-bold" style={{ fontSize: 'var(--text-caption)' }}>
                地图
              </span>
            </button>

            {/* Deck Button with iconic STS corner count badge */}
            <button
              type="button"
              onClick={() => {
                setOpenMenu(false);
                setOpenPotionSlot(null);
                setActiveModal('deck');
              }}
              aria-label={`查看牌组 (${state.deck.length}张) (D)`}
              title="查看当前牌组 (D)"
              className="pressable relative inline-flex items-center gap-1 rounded-md px-2 cursor-pointer"
              style={{
                height: 'var(--ctrl-h)',
                background: 'rgba(15, 20, 26, 0.56)',
                border: '1px solid rgba(190, 168, 118, 0.42)',
                color: '#f5e8c8',
              }}
            >
              <DeckCardsIcon style={{ width: '16px', height: '16px', color: '#e6ca86' }} />
              <span className="hidden sm:inline font-serif font-bold" style={{ fontSize: 'var(--text-caption)' }}>
                牌组
              </span>
              <span
                className="sts-stroke tabular-nums inline-flex items-center justify-center rounded-full px-1.5 font-mono font-extrabold leading-none"
                style={{
                  minWidth: '18px',
                  height: '18px',
                  fontSize: '10.5px',
                  background: 'linear-gradient(180deg, #b83333, #7a1a1c)',
                  border: '1px solid #f5cf86',
                  color: '#fffcf2',
                }}
              >
                {state.deck.length}
              </span>
            </button>

            {/* Settings / Menu Gear Button */}
            <button
              type="button"
              onClick={() => {
                setOpenPotionSlot(null);
                setSelectedPotionSlot(null);
                setOpenMenu((v) => !v);
              }}
              aria-expanded={openMenu}
              aria-label="打开菜单与设置"
              title="菜单与设置"
              className="pressable inline-flex items-center justify-center gap-1 rounded-md px-2 cursor-pointer"
              style={{
                height: 'var(--ctrl-h)',
                background: openMenu ? 'linear-gradient(180deg, #d89b2d, #9e6814)' : 'rgba(15, 20, 26, 0.56)',
                border: openMenu ? '1px solid #fae19e' : '1px solid rgba(190, 168, 118, 0.42)',
                color: '#faf4e6',
              }}
            >
              <GearIcon style={{ width: '16px', height: '16px' }} />
              <span className="hidden md:inline font-serif font-bold" style={{ fontSize: 'var(--text-caption)' }}>
                菜单
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* TIER 2: Authentic STS Inline Relic Shelf directly beneath TopBar (generous bottom padding so shadows are NEVER clipped!) */}
      {state.relics.length > 0 && (
        <div
          className="scroll-x relative z-25 flex items-center"
          style={{
            minHeight: 'calc(var(--relic-bar-h) + 8px)',
            paddingTop: '4px',
            paddingBottom: '6px',
            paddingLeft: 'calc(clamp(8px, 1.2cqw, 18px) + var(--safe-left, 0px))',
            paddingRight: 'calc(clamp(8px, 1.2cqw, 18px) + var(--safe-right, 0px))',
            gap: 'clamp(5px, 0.6cqw, 9px)',
            background: 'transparent',
          }}
          aria-label="遗物栏"
        >
          {state.relics.map((rel, idx) => {
            const zh = getRelicZh(rel.enumName, rel.name);
            return (
              <button
                key={`${rel.enumName}-${idx}`}
                type="button"
                onClick={() => {
                  setOpenMenu(false);
                  setOpenPotionSlot(null);
                  setInspectInfo({
                    title: zh.name,
                    subtitle: `${getRelicTierZh(rel.tier)}${rel.counter >= 0 ? ` · 当前计数 ${rel.counter}` : ''}`,
                    body: zh.desc || '无额外说明。',
                  });
                }}
                title={`${zh.name}${rel.counter >= 0 ? ` (${rel.counter})` : ''}：${zh.desc}`}
                className="pressable relative inline-flex items-center justify-center rounded-full shrink-0 cursor-pointer hover:scale-110 transition-transform"
                style={{
                  width: 'clamp(24px, calc(2.6 * var(--u)), 32px)',
                  height: 'clamp(24px, calc(2.6 * var(--u)), 32px)',
                  background: 'transparent',
                  filter: 'drop-shadow(0 1.5px 2px rgba(0, 0, 0, 0.36))',
                }}
              >
                <RelicArt
                  enumName={rel.enumName}
                  accent="#eab354"
                  style={{ width: '90%', height: '90%' }}
                />
                {rel.counter >= 0 && (
                  <span
                    className="sts-stroke-strong tabular-nums absolute -bottom-[2px] -right-[2px] font-mono font-extrabold leading-none"
                    style={{
                      fontSize: '10.5px',
                      color: '#fffcf2',
                    }}
                  >
                    {rel.counter}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* INLINE POTION ACTION POPOVER (Authentic STS Drink / Throw / Discard popup) */}
      <AnimatePresence>
        {activePotion && !activePotion.empty && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.14, ease: POPOVER_EASE }}
            className="sts-iron-panel-gold absolute z-50 rounded-xl p-3 flex flex-col gap-2.5"
            style={{
              top: 'calc(var(--topbar-h) + var(--safe-top, 0px) + 4px)',
              left: 'calc(clamp(12px, 12cqw, 220px) + var(--safe-left, 0px))',
              width: 'min(86cqw, 300px)',
              transformOrigin: 'top left',
            }}
          >
            {(() => {
              const zh = getPotionZh(activePotion.name);
              return (
                <>
                  <div className="flex items-start gap-2.5">
                    <PotionArt
                      name={activePotion.name}
                      accent="#68ec7e"
                      style={{ width: '32px', height: '32px', flexShrink: 0 }}
                    />
                    <div className="min-w-0 flex-1">
                      <div
                        className="font-serif font-bold leading-snug"
                        style={{ fontSize: 'var(--text-body)', color: 'var(--accent-bright)' }}
                      >
                        {zh.name}
                      </div>
                      <p
                        className="mt-0.5 leading-snug"
                        style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                      >
                        {zh.desc}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-0.5">
                    {activePotion.canDrink && !activePotion.needsTarget && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenPotionSlot(null);
                          stepAction(activePotion.drinkActionBase + (activePotion.validTargets[0] ?? 0));
                        }}
                        className="sts-plaque-btn sts-plaque-gold px-3.5 py-1 cursor-pointer"
                        style={{ fontSize: 'var(--text-caption)' }}
                      >
                        饮用
                      </button>
                    )}
                    {activePotion.canDrink && activePotion.needsTarget && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenPotionSlot(null);
                          setSelectedPotionSlot(activePotion.slot);
                        }}
                        className="sts-plaque-btn sts-plaque-teal px-3.5 py-1 cursor-pointer"
                        style={{ fontSize: 'var(--text-caption)' }}
                      >
                        投掷（选敌人）
                      </button>
                    )}
                    {activePotion.canDiscard && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpenPotionSlot(null);
                          stepAction(activePotion.discardActionId);
                        }}
                        className="sts-plaque-btn sts-plaque-crimson px-3 py-1 cursor-pointer"
                        style={{ fontSize: 'var(--text-caption)' }}
                      >
                        丢弃
                      </button>
                    )}
                  </div>
                </>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* SYSTEM & RUN MENU POPOVER */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ duration: 0.15, ease: POPOVER_EASE }}
            className="sts-iron-panel-gold absolute z-50 rounded-xl p-2 flex flex-col gap-1"
            style={{
              top: 'calc(var(--topbar-h) + var(--safe-top, 0px) + 4px)',
              right: 'calc(clamp(8px, 1.2cqw, 18px) + var(--safe-right, 0px))',
              width: 'clamp(196px, 24cqw, 236px)',
              transformOrigin: 'top right',
            }}
          >
            <MenuActionRow
              label="英雄档案"
              badge={`${state.relics.length}遗物`}
              onClick={() => {
                setOpenMenu(false);
                setActiveModal('hero');
              }}
            />
            <MenuActionRow
              label="撤销上一步"
              disabled={state.steps === 0}
              onClick={() => {
                setOpenMenu(false);
                undoLastStep();
              }}
            />
            {state.inBattle && (
              <MenuActionRow
                label="重开本场战斗"
                tone="warn"
                onClick={() => {
                  setOpenMenu(false);
                  restartBattle();
                }}
              />
            )}
            <div className="my-0.5 h-[1px]" style={{ background: 'var(--glass-border)' }} />
            <MenuActionRow
              label="征程战报"
              onClick={() => {
                setOpenMenu(false);
                setActiveModal('log');
              }}
            />
            <MenuActionRow
              label="尖塔图鉴"
              badge="661"
              onClick={() => {
                setOpenMenu(false);
                setActiveModal('compendium');
              }}
            />
            <MenuActionRow
              label="官方词条速查"
              onClick={() => {
                setOpenMenu(false);
                setActiveModal('glossary');
              }}
            />
            <MenuActionRow
              label={resolvedTheme === 'dark' ? '切换浅色羊皮纸' : '切换原版暗色'}
              onClick={() => {
                toggleTheme();
                setOpenMenu(false);
              }}
            />
            {canFullscreen && (
              <MenuActionRow
                label={isFullscreen ? '退出全屏' : '全屏游玩'}
                onClick={() => {
                  toggleFullscreen();
                  setOpenMenu(false);
                }}
              />
            )}
            <MenuActionRow
              label="存档码与设置"
              onClick={() => {
                setOpenMenu(false);
                setActiveModal('settings');
              }}
            />
            <div className="my-0.5 h-[1px]" style={{ background: 'var(--glass-border)' }} />
            <MenuActionRow
              label="保存并返回主菜单"
              onClick={() => {
                setOpenMenu(false);
                goLobby();
              }}
            />
            <MenuActionRow
              label="放弃本局"
              tone="warn"
              onClick={() => {
                setOpenMenu(false);
                setActiveModal('abandon_confirm');
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StairsIcon({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden="true">
      <path d="M3 16h4v-4h4V8h4V4h2" />
    </svg>
  );
}

function MapScrollIcon({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden="true">
      <polygon points="3,6 9,4 15,7 21,5 21,18 15,20 9,17 3,19" fill="currentColor" fillOpacity="0.18" />
      <path d="M9 4v13M15 7v13" />
    </svg>
  );
}

function DeckCardsIcon({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden="true">
      <rect x="4" y="6" width="11" height="14" rx="2" transform="rotate(-10 9 13)" fill="currentColor" fillOpacity="0.16" />
      <rect x="9" y="4" width="11" height="14" rx="2" transform="rotate(8 14 11)" fill="currentColor" fillOpacity="0.28" />
    </svg>
  );
}

function GearIcon({ style }: { style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style} aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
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
      className="pressable flex items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left font-semibold cursor-pointer disabled:opacity-35"
      style={{
        fontSize: 'var(--text-caption)',
        background: 'var(--card-well)',
        color: tone === 'warn' ? 'var(--debuff)' : 'var(--ink)',
        border: '1px solid transparent',
      }}
    >
      <span>{label}</span>
      {badge && (
        <span
          className="rounded px-1.5 py-0.5 font-mono font-bold"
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
