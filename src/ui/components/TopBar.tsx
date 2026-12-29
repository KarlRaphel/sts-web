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
      className="glass-panel relative z-20 flex items-center justify-between gap-[0.8cqw] px-[1.2cqw] shrink-0"
      style={{
        height: 'clamp(40px, 8.2cqh, 58px)',
        borderRadius: 0,
        borderTop: 'none',
        borderLeft: 'none',
        borderRight: 'none',
      }}
    >
      {/* Left: Character + Core Vitals + Act 4 Keys */}
      <div className="flex items-center gap-[0.9cqw] shrink-0">
        <div className="flex items-center gap-[0.45cqw]">
          <span
            className="inline-block rounded-full"
            style={{ width: '0.8cqw', height: '0.8cqw', background: charMeta.accent }}
          />
          <span className="font-bold" style={{ fontSize: '1.2cqw' }}>
            {charMeta.name}
          </span>
          {state.ascension > 0 && (
            <span
              className="rounded px-[0.35cqw] py-[0.1cqh] font-mono font-bold"
              style={{ fontSize: '0.85cqw', background: 'var(--glass-bg-strong)', color: 'var(--accent)' }}
            >
              A{state.ascension}
            </span>
          )}
        </div>

        <div className="flex items-center gap-[0.3cqw] font-mono font-bold" style={{ fontSize: '1.15cqw', color: 'var(--hp)' }}>
          <HeartIcon className="w-[1.25cqw] h-[1.25cqw]" />
          <span>
            {state.hp}/{state.maxHp}
          </span>
        </div>

        <div className="flex items-center gap-[0.25cqw] font-mono font-bold" style={{ fontSize: '1.15cqw', color: 'var(--gold)' }}>
          <CoinIcon className="w-[1.25cqw] h-[1.25cqw]" />
          <span>{state.gold}</span>
        </div>

        <div className="font-mono font-semibold" style={{ fontSize: '1.05cqw', color: 'var(--ink-soft)' }}>
          第{state.act}幕 · F{state.floor}
        </div>

        {state.finalAct && (
          <div
            className="flex items-center gap-[0.25cqw]"
            title="第四幕三把钥匙（红/绿/蓝）"
          >
            <span
              className="inline-block rotate-45 rounded-[0.12cqw]"
              style={{
                width: '0.62cqw',
                height: '0.62cqw',
                background: state.keys.red ? '#ef4444' : 'transparent',
                border: '1.5px solid #ef4444',
                opacity: state.keys.red ? 1 : 0.35,
              }}
            />
            <span
              className="inline-block rotate-45 rounded-[0.12cqw]"
              style={{
                width: '0.62cqw',
                height: '0.62cqw',
                background: state.keys.green ? '#22c55e' : 'transparent',
                border: '1.5px solid #22c55e',
                opacity: state.keys.green ? 1 : 0.35,
              }}
            />
            <span
              className="inline-block rotate-45 rounded-[0.12cqw]"
              style={{
                width: '0.62cqw',
                height: '0.62cqw',
                background: state.keys.blue ? '#38bdf8' : 'transparent',
                border: '1.5px solid #38bdf8',
                opacity: state.keys.blue ? 1 : 0.35,
              }}
            />
          </div>
        )}
      </div>

      {/* Center: Potions + Relics Strip */}
      <div className="flex items-center gap-[0.7cqw] min-w-0 flex-1 overflow-x-auto px-[0.4cqw]">
        {/* Potions */}
        <div className="flex items-center gap-[0.3cqw] shrink-0">
          {state.potions.map((pot) => {
            const selected = selectedPotionSlot === pot.slot;
            const zh = pot.empty ? null : getPotionZh(pot.name);
            return (
              <button
                key={pot.slot}
                type="button"
                onClick={() => {
                  if (pot.empty) return;
                  if (selected) {
                    setSelectedPotionSlot(null);
                  } else {
                    setSelectedPotionSlot(pot.slot);
                  }
                }}
                title={zh ? `${zh.name}：${zh.desc}` : '空药水槽'}
                className="relative inline-flex items-center gap-[0.25cqw] rounded-full px-[0.55cqw] py-[0.35cqh] cursor-pointer transition-colors"
                style={{
                  fontSize: '0.88cqw',
                  background: selected ? 'var(--accent)' : 'var(--glass-bg-strong)',
                  color: selected ? 'var(--accent-ink)' : pot.empty ? 'var(--ink-muted)' : 'var(--ink)',
                  border: `1px solid ${selected ? 'var(--accent)' : 'var(--glass-border)'}`,
                  opacity: pot.empty ? 0.45 : 1,
                }}
              >
                <PotionIcon className="w-[1.05cqw] h-[1.05cqw]" />
                {!pot.empty && <span className="max-w-[5.2cqw] truncate font-medium">{zh?.name}</span>}
              </button>
            );
          })}
        </div>

        {/* Divider */}
        <div className="h-[3.5cqh] w-[1px] shrink-0" style={{ background: 'var(--glass-border)' }} />

        {/* Relics */}
        <div className="flex items-center gap-[0.3cqw] min-w-0">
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
                className="inline-flex items-center gap-[0.25cqw] rounded-[0.5cqw] px-[0.5cqw] py-[0.35cqh] shrink-0 cursor-pointer hover-lift"
                style={{
                  fontSize: '0.86cqw',
                  background: 'var(--glass-bg-strong)',
                  border: '1px solid var(--glass-border)',
                  color: 'var(--ink)',
                }}
              >
                <span className="max-w-[6.2cqw] truncate font-medium">{zh.name}</span>
                {rel.counter >= 0 && (
                  <span
                    className="rounded px-[0.25cqw] font-mono font-bold"
                    style={{ fontSize: '0.78cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
                  >
                    {rel.counter}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Utility Buttons */}
      <div className="flex items-center gap-[0.4cqw] shrink-0">
        <button
          type="button"
          onClick={() => setActiveModal('map')}
          className="rounded-[0.55cqw] px-[0.7cqw] py-[0.5cqh] font-semibold cursor-pointer"
          style={{ fontSize: '0.95cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
        >
          地图
        </button>
        <button
          type="button"
          onClick={() => setActiveModal('deck')}
          className="rounded-[0.55cqw] px-[0.7cqw] py-[0.5cqh] font-semibold cursor-pointer"
          style={{ fontSize: '0.95cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
        >
          牌组({state.deck.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveModal('log')}
          className="rounded-[0.55cqw] px-[0.65cqw] py-[0.5cqh] font-semibold cursor-pointer"
          style={{ fontSize: '0.95cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
        >
          战报
        </button>
        <button
          type="button"
          onClick={() => undoLastStep()}
          disabled={state.steps === 0}
          className="rounded-[0.55cqw] px-[0.65cqw] py-[0.5cqh] font-semibold cursor-pointer disabled:opacity-35"
          style={{ fontSize: '0.95cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
          title="撤销上一步操作"
        >
          撤销
        </button>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="切换亮暗主题"
          className="rounded-[0.55cqw] px-[0.6cqw] py-[0.5cqh] font-semibold cursor-pointer"
          style={{ fontSize: '0.95cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
        >
          {resolvedTheme === 'dark' ? '浅色' : '暗色'}
        </button>
        <button
          type="button"
          onClick={() => setActiveModal('settings')}
          className="rounded-[0.55cqw] px-[0.65cqw] py-[0.5cqh] font-semibold cursor-pointer"
          style={{ fontSize: '0.95cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
        >
          设置
        </button>
      </div>

      {/* Selected Potion Floating Action Bar */}
      {selectedPotionSlot !== null && (() => {
        const pot = state.potions[selectedPotionSlot];
        if (!pot || pot.empty) return null;
        const zh = getPotionZh(pot.name);
        return (
          <div
            className="glass-panel-strong absolute left-1/2 -translate-x-1/2 z-40 flex items-center gap-[1cqw] rounded-[0.9cqw] px-[1.2cqw] py-[0.8cqh]"
            style={{ top: '9.4cqh', maxWidth: '72cqw' }}
          >
            <div className="min-w-0">
              <div className="font-bold" style={{ fontSize: '1.1cqw' }}>
                {zh.name}
              </div>
              <div className="truncate" style={{ fontSize: '0.92cqw', color: 'var(--ink-soft)', maxWidth: '40cqw' }}>
                {zh.desc}
              </div>
            </div>
            <div className="flex items-center gap-[0.5cqw] shrink-0">
              {pot.canDrink && !pot.needsTarget && (
                <button
                  type="button"
                  onClick={() => stepAction(pot.drinkActionBase + (pot.validTargets[0] ?? 0))}
                  className="rounded-[0.55cqw] px-[0.9cqw] py-[0.55cqh] font-bold cursor-pointer"
                  style={{ fontSize: '0.95cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
                >
                  饮用
                </button>
              )}
              {pot.canDrink && pot.needsTarget && (
                <span className="font-semibold" style={{ fontSize: '0.92cqw', color: 'var(--accent)' }}>
                  请点击目标敌人
                </span>
              )}
              {pot.canDiscard && (
                <button
                  type="button"
                  onClick={() => stepAction(pot.discardActionId)}
                  className="rounded-[0.55cqw] px-[0.8cqw] py-[0.55cqh] font-semibold cursor-pointer"
                  style={{ fontSize: '0.92cqw', background: 'var(--glass-bg)', color: 'var(--debuff)', border: '1px solid var(--glass-border)' }}
                >
                  丢弃
                </button>
              )}
              <button
                type="button"
                onClick={() => setSelectedPotionSlot(null)}
                className="rounded-[0.55cqw] px-[0.7cqw] py-[0.55cqh] font-semibold cursor-pointer"
                style={{ fontSize: '0.92cqw', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)' }}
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
