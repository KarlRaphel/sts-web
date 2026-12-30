import { BoltIcon } from './Icons.tsx';

export interface EnergyMeterProps {
  energy: number;
  baseMax?: number;
  accent: string;
  turn: number;
}

/**
 * Refined architectural Energy readout combining crisp tabular numeric display
 * with luminous pip gems (adapts gracefully when late-game energy exceeds 6).
 */
export function EnergyMeter({ energy, baseMax = 3, accent, turn }: EnergyMeterProps) {
  const isOverflow = energy > 6;
  const pipCount = isOverflow ? 5 : Math.max(baseMax, energy);

  return (
    <div
      className="flex flex-col items-end justify-center rounded-xl px-2.5 py-1.5 shrink-0"
      style={{
        background: 'var(--card-well)',
        border: `1px solid ${energy > 0 ? 'var(--glass-border-strong)' : 'var(--glass-border)'}`,
        boxShadow: 'inset 0 1px 0 rgba(255, 248, 232, 0.08)',
      }}
      title={`当前可用能量：${energy} / 每回合上限 ${baseMax}`}
    >
      {/* Top Row: Bolt + Label + Prominent Numeric Value */}
      <div className="flex items-baseline gap-1.5">
        <span className="inline-flex items-center gap-0.5" style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}>
          <BoltIcon
            style={{
              width: '12px',
              height: '12px',
              color: energy > 0 ? 'var(--accent-bright)' : 'var(--ink-muted)',
            }}
          />
          能量
        </span>
        <span
          key={`${turn}-${energy}`}
          className="num-pop tabular-nums font-mono font-extrabold leading-none"
          style={{
            fontSize: 'clamp(16px, 2.2cqh, 23px)',
            color: energy > 0 ? 'var(--accent-bright)' : 'var(--ink-muted)',
          }}
        >
          {energy}
          <span
            className="font-semibold"
            style={{
              fontSize: 'clamp(11px, 1.35cqh, 14px)',
              color: 'var(--ink-muted)',
            }}
          >
            /{baseMax}
          </span>
        </span>
      </div>

      {/* Bottom Row: Luminous Energy Pips (or 5 overdrive pips + overflow indicator) */}
      <div className="mt-1.5 flex items-center gap-1">
        {Array.from({ length: pipCount }, (_, i) => {
          const lit = i < energy;
          const bonus = i >= baseMax && lit;
          return (
            <span
              key={i}
              className="inline-block rotate-45 rounded-[2px]"
              style={{
                width: '7px',
                height: '7px',
                background: lit
                  ? bonus
                    ? accent
                    : 'var(--accent-bright)'
                  : 'transparent',
                border: `1.5px solid ${
                  lit
                    ? bonus
                      ? accent
                      : 'var(--accent-bright)'
                    : 'var(--glass-border-strong)'
                }`,
                boxShadow: lit
                  ? `0 0 8px color-mix(in srgb, ${bonus ? accent : 'var(--accent-bright)'} 70%, transparent)`
                  : undefined,
                opacity: lit ? 1 : 0.4,
                transition: 'background-color 160ms ease, opacity 160ms ease, box-shadow 160ms ease',
              }}
            />
          );
        })}
        {isOverflow && (
          <span
            className="tabular-nums ml-0.5 font-mono font-bold leading-none"
            style={{ fontSize: '10px', color: 'var(--accent-bright)' }}
          >
            +{energy - 5}
          </span>
        )}
      </div>
    </div>
  );
}
