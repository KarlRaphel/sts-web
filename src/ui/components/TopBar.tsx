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
  const ctrlHeight = 'calc(2.65 * var(--u))';

  return (
    <header
      className="glass-panel relative z-20 flex items-center justify-between gap-[calc(0.9*var(--u))] px-[calc(1.2*var(--u))] shrink-0"
      style={{
        height: 'clamp(42px, calc(4.4 * var(--u)), 60px)',
        borderRadius: 0,
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
      }}
    >
      {/* Left: Character + Core Vitals + Keys */}
      <div className="flex items-center gap-[calc(0.9*var(--u))] shrink-0">
        <div className="flex items-center gap-[calc(0.45*var(--u))]">
          <span
            className="inline-block rounded-full shrink-0"
            style={{ width: 'calc(0.8 * var(--u))', height: 'calc(0.8 * var(--u))', background: charMeta.accent }}
          />
          <span className="font-serif font-bold leading-none" style={{ fontSize: 'calc(1.22 * var(--u))' }}>
            {charMeta.name}
          </span>
          {state.ascension > 0 && (
            <span
              className="tabular-nums rounded px-[calc(0.38*var(--u))] py-[2px] font-mono font-bold leading-none"
              style={{
                fontSize: 'calc(0.82 * var(--u))',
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
          className="tabular-nums inline-flex items-center gap-[calc(0.28*var(--u))] font-mono font-bold leading-none"
          style={{ fontSize: 'calc(1.1 * var(--u))', color: 'var(--hp)' }}
        >
          <HeartIcon style={{ width: 'calc(1.15 * var(--u))', height: 'calc(1.15 * var(--u))' }} />
          <span>
            {state.hp}/{state.maxHp}
          </span>
        </div>

        <div
          className="tabular-nums inline-flex items-center gap-[calc(0.25*var(--u))] font-mono font-bold leading-none"
          style={{ fontSize: 'calc(1.1 * var(--u))', color: 'var(--gold)' }}
        >
          <CoinIcon style={{ width: 'calc(1.15 * var(--u))', height: 'calc(1.15 * var(--u))' }} />
          <span>{state.gold}</span>
        </div>

        <div
          className="tabular-nums font-mono font-semibold leading-none"
          style={{ fontSize: 'calc(1.0 * var(--u))', color: 'var(--ink-soft)' }}
        >
          第{state.act}幕 F{state.floor}
        </div>

        {state.finalAct && (
          <div className="flex items-center gap-[calc(0.28*var(--u))]" title="第四幕三把钥匙（红/绿/蓝）">
            {([
              [state.keys.red, '#e5484d'],
              [state.keys.green, '#2ec27e'],
              [state.keys.blue, '#38bdf8'],
            ] as const).map(([owned, color], i) => (
              <span
                key={i}
                className="inline-block rotate-45 rounded-[2px]"
                style={{
                  width: 'calc(0.62 * var(--u))',
                  height: 'calc(0.62 * var(--u))',
                  background: owned ? color : 'transparent',
                  border: `1.5px solid ${color}`,
                  opacity: owned ? 1 : 0.35,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Center: Potions + Relics Strip */}
      <div className="flex items-center gap-[calc(0.65*var(--u))] min-w-0 flex-1 overflow-x-auto px-[calc(0.3*var(--u))]">
        <div className="flex items-center gap-[calc(0.32*var(--u))] shrink-0">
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
                className="pressable inline-flex items-center justify-center gap-[calc(0.26*var(--u))] rounded-full px-[calc(0.6*var(--u))] cursor-pointer"
                style={{
                  height: ctrlHeight,
                  fontSize: 'calc(0.86 * var(--u))',
                  background: selected ? 'var(--accent)' : 'var(--card-well)',
                  color: selected ? 'var(--accent-ink)' : pot.empty ? 'var(--ink-muted)' : 'var(--ink)',
                  border: `1px solid ${selected ? 'var(--accent-bright)' : 'var(--glass-border)'}`,
                  opacity: pot.empty ? 0.45 : 1,
                }}
              >
                <PotionIcon style={{ width: 'calc(1.05 * var(--u))', height: 'calc(1.05 * var(--u))' }} />
                {!pot.empty && <span className="max-w-[calc(5.2*var(--u))] truncate font-medium">{zh?.name}</span>}
              </button>
            );
          })}
        </div>

        <div className="h-[calc(1.9*var(--u))] w-[1px] shrink-0" style={{ background: 'var(--glass-border)' }} />

        <div className="flex items-center gap-[calc(0.32*var(--u))] min-w-0">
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
                className="pressable inline-flex items-center gap-[calc(0.28*var(--u))] rounded-[calc(0.55*var(--u))] px-[calc(0.6*var(--u))] shrink-0 cursor-pointer hover-lift"
                style={{
                  height: ctrlHeight,
                  fontSize: 'calc(0.86 * var(--u))',
                  background: 'var(--card-well)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--ink)',
                }}
              >
                <span className="max-w-[calc(6.4*var(--u))] truncate font-medium">{zh.name}</span>
                {rel.counter >= 0 && (
                  <span
                    className="tabular-nums rounded px-[calc(0.28*var(--u))] py-[1px] font-mono font-bold leading-none"
                    style={{
                      fontSize: 'calc(0.76 * var(--u))',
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
      <div className="flex items-center gap-[calc(0.4*var(--u))] shrink-0">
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
            className="pressable inline-flex items-center justify-center rounded-[calc(0.55*var(--u))] px-[calc(0.75*var(--u))] font-semibold leading-none cursor-pointer disabled:opacity-35"
            style={{
              height: ctrlHeight,
              fontSize: 'calc(0.92 * var(--u))',
              background: 'var(--glass-bg-strong)',
              border: '1px solid var(--glass-border)',
              color: 'var(--ink)',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Selected Potion Action Popover */}
      {selectedPotionSlot !== null && (() => {
        const pot = state.potions[selectedPotionSlot];
        if (!pot || pot.empty) return null;
        const zh = getPotionZh(pot.name);
        return (
          <div
            className="glass-panel-strong absolute left-1/2 -translate-x-1/2 z-40 flex items-center gap-[1cqw] rounded-[calc(0.9*var(--u))] px-[calc(1.2*var(--u))] py-[calc(0.7*var(--u))]"
            style={{ top: 'calc(100% + 8px)', maxWidth: '74cqw' }}
          >
            <div className="min-w-0">
              <div className="font-bold" style={{ fontSize: 'calc(1.06 * var(--u))' }}>
                {zh.name}
              </div>
              <div className="truncate" style={{ fontSize: 'calc(0.88 * var(--u))', color: 'var(--ink-soft)', maxWidth: '40cqw' }}>
                {zh.desc}
              </div>
            </div>
            <div className="flex items-center gap-[calc(0.45*var(--u))] shrink-0">
              {pot.canDrink && !pot.needsTarget && (
                <button
                  type="button"
                  onClick={() => stepAction(pot.drinkActionBase + (pot.validTargets[0] ?? 0))}
                  className="pressable rounded-[calc(0.55*var(--u))] px-[calc(0.95*var(--u))] py-[calc(0.45*var(--u))] font-bold cursor-pointer"
                  style={{ fontSize: 'calc(0.92 * var(--u))', background: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  饮用
                </button>
              )}
              {pot.canDrink && pot.needsTarget && (
                <span className="font-semibold" style={{ fontSize: 'calc(0.9 * var(--u))', color: 'var(--accent-bright)' }}>
                  请点击目标敌人
                </span>
              )}
              {pot.canDiscard && (
                <button
                  type="button"
                  onClick={() => stepAction(pot.discardActionId)}
                  className="pressable rounded-[calc(0.55*var(--u))] px-[calc(0.8*var(--u))] py-[calc(0.45*var(--u))] font-semibold cursor-pointer"
                  style={{ fontSize: 'calc(0.9 * var(--u))', background: 'var(--card-well)', color: 'var(--debuff)', border: '1px solid var(--glass-border)' }}
                >
                  丢弃
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedPotionSlot(null)}
                className="pressable rounded-[calc(0.55*var(--u))] px-[calc(0.75*var(--u))] py-[calc(0.45*var(--u))] font-semibold cursor-pointer"
                style={{ fontSize: 'calc(0.9 * var(--u))', background: 'var(--card-well)', border: '1px solid var(--glass-border)' }}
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
