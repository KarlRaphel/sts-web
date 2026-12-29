import { getCharacterMeta, getPotionZh, getRelicZh } from '../../data/zh/index.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { CoinIcon, HeartIcon, PotionIcon } from './Icons.tsx';

export function TopBar() {
  const state = useGameStore((s) => s.state);
  const selectedPotionSlot = useGameStore((s) => s.selectedPotionSlot);
  const setSelectedPotionSlot = useGameStore((s) => s.setSelectedPotionSlot);
  const stepAction = useGameStore((s) => s.stepAction);
  const undoLastStep = useGameStore((s) => s.undoLastStep);
  const setActiveModal = useGameStore((s) => s.setActiveModal);
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
  const toggleTheme = useGameStore((s) => s.toggleTheme);
  const resolvedTheme = useGameStore((s) => s.resolvedTheme);

  if (!state) return null;
  const charMeta = getCharacterMeta(state.character);

  return (
    <header
      className="glass-panel relative z-20 flex items-center justify-between shrink-0"
      style={{
        height: 'var(--topbar-h)',
        gap: 'clamp(8px, 1cqw, 16px)',
        paddingLeft: 'clamp(10px, 1.3cqw, 18px)',
        paddingRight: 'clamp(10px, 1.3cqw, 18px)',
        borderRadius: 0,
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
      }}
    >
      {/* Left: Character + Core Vitals + Keys */}
      <div
        className="flex items-center shrink-0"
        style={{ gap: 'clamp(8px, 1cqw, 15px)' }}
      >
        <div className="flex items-center" style={{ gap: 'clamp(5px, 0.5cqw, 8px)' }}>
          <span
            className="inline-block rounded-full shrink-0"
            style={{
              width: 'clamp(8px, calc(0.78 * var(--u)), 11px)',
              height: 'clamp(8px, calc(0.78 * var(--u)), 11px)',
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
              className="tabular-nums rounded px-1.5 py-0.5 font-mono font-bold leading-none"
              style={{
                fontSize: 'var(--text-micro)',
                background: 'var(--card-well)',
                border: '1px solid var(--glass-border)',
                color: 'var(--accent-bright)',
              }}
            >
              A{state.ascension}
            </span>
          )}
        </div>

        <div
          className="tabular-nums inline-flex items-center gap-1 font-mono font-bold leading-none whitespace-nowrap"
          style={{ fontSize: 'var(--text-body)', color: 'var(--hp)' }}
        >
          <HeartIcon
            style={{
              width: 'clamp(13px, calc(1.15 * var(--u)), 16px)',
              height: 'clamp(13px, calc(1.15 * var(--u)), 16px)',
            }}
          />
          <span>
            {state.hp}/{state.maxHp}
          </span>
        </div>

        <div
          className="tabular-nums inline-flex items-center gap-1 font-mono font-bold leading-none whitespace-nowrap"
          style={{ fontSize: 'var(--text-body)', color: 'var(--gold)' }}
        >
          <CoinIcon
            style={{
              width: 'clamp(13px, calc(1.15 * var(--u)), 16px)',
              height: 'clamp(13px, calc(1.15 * var(--u)), 16px)',
            }}
          />
          <span>{state.gold}</span>
        </div>

        <div
          className="tabular-nums font-mono font-semibold leading-none whitespace-nowrap"
          style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
        >
          第{state.act}幕 F{state.floor}
        </div>

        {state.finalAct && (
          <div
            className="flex items-center gap-1.5"
            title="第四幕三把钥匙（红/绿/蓝）"
          >
            {([
              [state.keys.red, '#e5484d'],
              [state.keys.green, '#2ec27e'],
              [state.keys.blue, '#38bdf8'],
            ] as const).map(([owned, color], i) => (
              <span
                key={i}
                className="inline-block rotate-45 rounded-[2px]"
                style={{
                  width: 'clamp(7px, calc(0.65 * var(--u)), 9px)',
                  height: 'clamp(7px, calc(0.65 * var(--u)), 9px)',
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

      {/* Center: Potions + Relics Strip (horizontally scrollable on touch & narrow viewports) */}
      <div
        className="flex items-center min-w-0 flex-1 overflow-x-auto px-1"
        style={{
          gap: 'clamp(6px, 0.7cqw, 12px)',
          touchAction: 'pan-x',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
        }}
      >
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
                  setSelectedPotionSlot(selected ? null : pot.slot);
                }}
                title={zh ? `${zh.name}：${zh.desc}` : '空药水槽'}
                className="pressable inline-flex items-center justify-center gap-1 rounded-full cursor-pointer shrink-0"
                style={{
                  height: 'var(--ctrl-h)',
                  paddingLeft: 'clamp(7px, 0.7cqw, 11px)',
                  paddingRight: 'clamp(7px, 0.7cqw, 11px)',
                  fontSize: 'var(--text-caption)',
                  background: selected ? 'var(--accent)' : 'var(--card-well)',
                  color: selected ? 'var(--accent-ink)' : pot.empty ? 'var(--ink-muted)' : 'var(--ink)',
                  border: `1px solid ${selected ? 'var(--accent-bright)' : 'var(--glass-border)'}`,
                  opacity: pot.empty ? 0.48 : 1,
                }}
              >
                <PotionIcon
                  style={{
                    width: 'clamp(13px, calc(1.05 * var(--u)), 16px)',
                    height: 'clamp(13px, calc(1.05 * var(--u)), 16px)',
                    flexShrink: 0,
                  }}
                />
                {!pot.empty && (
                  <span
                    className="truncate font-medium leading-none"
                    style={{ maxWidth: 'clamp(56px, 6.5cqw, 96px)' }}
                  >
                    {zh?.name}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div
          className="w-[1px] shrink-0"
          style={{
            height: 'clamp(16px, 2.4cqh, 22px)',
            background: 'var(--glass-border-strong)',
          }}
        />

        <div className="flex items-center gap-1.5 min-w-0 shrink-0">
          {state.relics.map((rel, idx) => {
            const zh = getRelicZh(rel.enumName, rel.name);
            return (
              <button
                key={`${rel.enumName}-${idx}`}
                type="button"
                onClick={() =>
                  setInspectInfo({
                    title: zh.name,
                    subtitle: `遗物 · ${rel.tier}${rel.counter >= 0 ? ` · 计数 ${rel.counter}` : ''}`,
                    body: zh.desc || '无额外说明。',
                  })
                }
                title={`${zh.name}：${zh.desc}`}
                className="pressable hover-lift inline-flex items-center gap-1.5 rounded-md shrink-0 cursor-pointer"
                style={{
                  height: 'var(--ctrl-h)',
                  paddingLeft: 'clamp(7px, 0.7cqw, 11px)',
                  paddingRight: 'clamp(7px, 0.7cqw, 11px)',
                  fontSize: 'var(--text-caption)',
                  background: 'var(--card-well)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--ink)',
                }}
              >
                <span
                  className="truncate font-medium leading-none"
                  style={{ maxWidth: 'clamp(64px, 7.6cqw, 112px)' }}
                >
                  {zh.name}
                </span>
                {rel.counter >= 0 && (
                  <span
                    className="tabular-nums rounded px-1.5 py-0.5 font-mono font-bold leading-none"
                    style={{
                      fontSize: 'var(--text-micro)',
                      background: 'var(--accent)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    {rel.counter}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Unified Aligned Utility Controls */}
      <div className="flex items-center shrink-0" style={{ gap: 'clamp(4px, 0.45cqw, 7px)' }}>
        {([
          ['地图', () => setActiveModal('map'), false],
          [`牌组(${state.deck.length})`, () => setActiveModal('deck'), false],
          ['战报', () => setActiveModal('log'), false],
          ['撤销', () => undoLastStep(), state.steps === 0],
          [resolvedTheme === 'dark' ? '浅色' : '暗色', () => toggleTheme(), false],
          ['设置', () => setActiveModal('settings'), false],
        ] as const).map(([label, handler, disabled]) => (
          <button
            key={label}
            type="button"
            disabled={disabled}
            aria-label={label === '浅色' || label === '暗色' ? '切换亮暗主题' : label}
            onClick={handler}
            className="pressable inline-flex items-center justify-center rounded-md font-semibold leading-none whitespace-nowrap cursor-pointer disabled:opacity-35"
            style={{
              height: 'var(--ctrl-h)',
              paddingLeft: 'clamp(7px, 0.8cqw, 12px)',
              paddingRight: 'clamp(7px, 0.8cqw, 12px)',
              fontSize: 'var(--text-caption)',
              background: 'var(--glass-bg-strong)',
              border: '1px solid var(--glass-border)',
              color: 'var(--ink)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Selected Potion Action Popover (absolute z-40, zero layout shift) */}
      {selectedPotionSlot !== null && (() => {
        const pot = state.potions[selectedPotionSlot];
        if (!pot || pot.empty) return null;
        const zh = getPotionZh(pot.name);
        return (
          <div
            className="glass-panel-strong absolute left-1/2 -translate-x-1/2 z-40 flex items-center justify-between rounded-xl"
            style={{
              position: 'absolute',
              top: 'calc(100% + 6px)',
              maxWidth: 'min(92cqw, 620px)',
              gap: 'clamp(10px, 1.2cqw, 18px)',
              padding: 'clamp(8px, 0.9cqw, 13px) clamp(12px, 1.3cqw, 18px)',
            }}
          >
            <div className="min-w-0">
              <div
                className="font-bold leading-snug"
                style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
              >
                {zh.name}
              </div>
              <div
                className="leading-snug"
                style={{
                  fontSize: 'var(--text-caption)',
                  color: 'var(--ink-soft)',
                  maxWidth: 'min(48cqw, 340px)',
                }}
              >
                {zh.desc}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {pot.canDrink && !pot.needsTarget && (
                <button
                  type="button"
                  onClick={() => stepAction(pot.drinkActionBase + (pot.validTargets[0] ?? 0))}
                  className="pressable inline-flex items-center justify-center rounded-lg px-3 font-bold cursor-pointer"
                  style={{
                    height: 'var(--ctrl-h)',
                    fontSize: 'var(--text-caption)',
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
                  className="pressable inline-flex items-center justify-center rounded-lg px-2.5 font-semibold cursor-pointer"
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
                className="pressable inline-flex items-center justify-center rounded-lg px-2.5 font-semibold cursor-pointer"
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
