import { HeartIcon, ShieldIcon } from './Icons.tsx';

export interface HpBlockBarProps {
  hp: number;
  maxHp: number;
  block: number;
  /** Optional projected net HP loss after block is absorbed */
  incomingDamage?: number;
  compact?: boolean;
  showNumbers?: boolean;
}

export function HpBlockBar({
  hp,
  maxHp,
  block,
  incomingDamage = 0,
  compact = false,
  showNumbers = true,
}: HpBlockBarProps) {
  const safeMax = Math.max(1, maxHp);
  const safeHp = Math.max(0, Math.min(hp, safeMax));
  const threat = Math.max(0, incomingDamage);
  const clampedThreat = Math.min(safeHp, threat);
  const survivingHp = Math.max(0, safeHp - clampedThreat);

  const survivingPct = (survivingHp / safeMax) * 100;
  const threatPct = (clampedThreat / safeMax) * 100;
  const hasBlock = block > 0;
  const isLethal = threat > 0 && threat >= safeHp && safeHp > 0;

  const iconSize = compact ? '12px' : '14px';
  const trackHeight = compact ? '7px' : '9px';

  return (
    <div className="w-full flex flex-col gap-[3px]">
      {showNumbers && (
        <div
          className="flex items-center justify-between gap-1.5 leading-none"
          style={{ fontSize: compact ? 'var(--text-micro)' : 'var(--text-caption)' }}
        >
          <div className="flex items-center gap-1 min-w-0">
            <HeartIcon
              className="shrink-0"
              style={{ width: iconSize, height: iconSize, color: 'var(--hp)' }}
            />
            <span className="tabular-nums font-mono font-bold" style={{ color: 'var(--ink)' }}>
              <span key={safeHp} className="num-pop">
                {safeHp}
              </span>
              <span className="font-normal" style={{ color: 'var(--ink-soft)' }}>
                /{safeMax}
              </span>
            </span>

            {threat > 0 && (
              <span
                className="tabular-nums font-mono font-bold rounded px-1 py-[1px] leading-none shrink-0"
                style={{
                  fontSize: 'var(--text-micro)',
                  color: isLethal ? '#ffffff' : '#fbbf24',
                  background: isLethal ? 'var(--hp)' : 'rgba(245, 158, 11, 0.18)',
                  border: isLethal
                    ? '1px solid rgba(254, 202, 202, 0.6)'
                    : '1px solid rgba(245, 158, 11, 0.42)',
                }}
              >
                -{threat}
              </span>
            )}
          </div>

          {hasBlock && (
            <span
              className="inline-flex items-center gap-0.5 rounded-full px-1.5 py-[1px] font-mono font-bold leading-none shrink-0"
              style={{
                fontSize: compact ? 'var(--text-micro)' : 'var(--text-caption)',
                color: 'var(--block)',
                background: 'var(--block-soft)',
                border: '1px solid color-mix(in srgb, var(--block) 62%, transparent)',
              }}
            >
              <ShieldIcon
                className="shrink-0"
                style={{ width: compact ? '10px' : '12px', height: compact ? '10px' : '12px' }}
              />
              <span key={block} className="num-pop tabular-nums">
                {block}
              </span>
            </span>
          )}
        </div>
      )}

      {/* Dual-Layer Sculpted HP + Threat + Block Track */}
      <div
        className="relative w-full rounded-full overflow-hidden"
        style={{
          height: trackHeight,
          background: 'var(--card-well)',
          border: hasBlock
            ? '1.5px solid var(--block)'
            : '1px solid var(--glass-border)',
          boxShadow: hasBlock
            ? '0 0 10px var(--block-soft), inset 0 1px 2px rgba(0, 0, 0, 0.35)'
            : 'inset 0 1px 2px rgba(0, 0, 0, 0.35)',
          transition: 'border-color 180ms ease, box-shadow 180ms ease',
        }}
      >
        {/* Base Surviving HP Bar */}
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `${survivingPct}%`,
            background: 'linear-gradient(90deg, color-mix(in srgb, var(--hp) 82%, #680a0f), var(--hp) 68%, color-mix(in srgb, var(--hp) 84%, #fca5a5))',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.28)',
            transition: 'width 240ms var(--ease-out)',
          }}
        />

        {/* Threatened Right-Edge HP Preview Slice */}
        {threatPct > 0 && (
          <div
            className="hp-threat-pulse absolute inset-y-0"
            style={{
              left: `${survivingPct}%`,
              width: `${threatPct}%`,
              background:
                'repeating-linear-gradient(-45deg, rgba(251, 191, 36, 0.92) 0px, rgba(251, 191, 36, 0.92) 4px, rgba(229, 72, 77, 0.94) 4px, rgba(229, 72, 77, 0.94) 8px)',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.32)',
              transition: 'left 240ms var(--ease-out), width 240ms var(--ease-out)',
            }}
          />
        )}

        {/* Cerulean Armor Shimmer Overlay when Block > 0 */}
        {hasBlock && (
          <div
            className="pointer-events-none absolute inset-0 rounded-full"
            style={{
              background:
                'linear-gradient(180deg, rgba(125, 211, 252, 0.42) 0%, rgba(56, 189, 248, 0.08) 55%, transparent 100%)',
            }}
          />
        )}
      </div>
    </div>
  );
}
