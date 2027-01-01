export interface HpBlockBarProps {
  hp: number;
  maxHp: number;
  block: number;
  /** Optional projected net HP loss after block is absorbed */
  incomingDamage?: number;
  compact?: boolean;
  showNumbers?: boolean;
}

/**
 * Authentic Slay the Spire Health & Block Bar:
 * - Dark beveled trough with vivid crimson fill and centered black-outlined `HP/MAX` text
 * - When Block > 0, an iconic blue metallic shield emblem protrudes on the left edge
 *   with the Block numeral centered inside, and the bar outline glows icy cerulean blue.
 */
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

  const barH = compact ? 'clamp(13px, 1.85cqh, 16px)' : 'clamp(15px, 2.1cqh, 19px)';
  const shieldSz = compact ? 'clamp(22px, 3cqh, 26px)' : 'clamp(25px, 3.4cqh, 30px)';

  return (
    <div
      className="relative w-full flex items-center"
      style={{ paddingLeft: hasBlock ? '10px' : '0px', transition: 'padding-left 150ms ease' }}
    >
      {/* Left-Protruding Authentic STS Blue Block Shield */}
      {hasBlock && (
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 flex items-center justify-center pointer-events-none"
          style={{ width: shieldSz, height: shieldSz }}
          title={`当前格挡：${block}`}
        >
          <svg
            viewBox="0 0 32 34"
            className="w-full h-full drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="sts-block-shield-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#8ce2ff" />
                <stop offset="48%" stopColor="#3ba8e6" />
                <stop offset="100%" stopColor="#1b5c91" />
              </linearGradient>
            </defs>
            <path
              d="M16 2 L29 6.5 V15.5 C29 23.2 23.5 29.2 16 32 C8.5 29.2 3 23.2 3 15.5 V6.5 Z"
              fill="url(#sts-block-shield-grad)"
              stroke="#d9f4ff"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <span
            key={block}
            className="num-pop sts-stroke-strong tabular-nums absolute font-mono font-extrabold leading-none"
            style={{
              fontSize: compact ? '10.5px' : '12px',
              color: '#ffffff',
            }}
          >
            {block}
          </span>
        </div>
      )}

      {/* Recessed Beveled HP Bar Track */}
      <div
        className="relative w-full rounded-[4px] overflow-hidden"
        style={{
          height: barH,
          background: 'linear-gradient(180deg, #1b1719 0%, #2a2224 100%)',
          border: hasBlock
            ? '1.5px solid #7cd8ff'
            : '1.5px solid rgba(18, 14, 16, 0.92)',
          boxShadow: hasBlock
            ? '0 0 12px rgba(89, 200, 248, 0.45), inset 0 2px 3px rgba(0, 0, 0, 0.72)'
            : '0 2px 5px rgba(0, 0, 0, 0.65), inset 0 2px 3px rgba(0, 0, 0, 0.72)',
          transition: 'border-color 160ms ease, box-shadow 160ms ease',
        }}
      >
        {/* Surviving Crimson HP Fill */}
        <div
          className="absolute inset-y-0 left-0"
          style={{
            width: `${survivingPct}%`,
            background: hasBlock
              ? 'linear-gradient(180deg, #56b5e8 0%, #2c7bb8 55%, #1d578a 100%)'
              : 'linear-gradient(180deg, #ef5350 0%, #c62828 52%, #8e1616 100%)',
            boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.28)',
            transition: 'width 240ms var(--ease-out), background 180ms ease',
          }}
        />

        {/* Incoming Unblocked Damage Preview Segment */}
        {threatPct > 0 && (
          <div
            className="hp-threat-pulse absolute inset-y-0"
            style={{
              left: `${survivingPct}%`,
              width: `${threatPct}%`,
              background:
                'repeating-linear-gradient(-45deg, rgba(251, 191, 36, 0.95) 0px, rgba(251, 191, 36, 0.95) 4px, rgba(220, 38, 38, 0.95) 4px, rgba(220, 38, 38, 0.95) 8px)',
              transition: 'left 240ms var(--ease-out), width 240ms var(--ease-out)',
            }}
          />
        )}

        {/* Centered Crisp Outlined HP Readout Inside Bar (Iconic STS) */}
        {showNumbers && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-1 px-1.5">
            <span
              className="sts-stroke-strong tabular-nums font-mono font-extrabold leading-none"
              style={{
                fontSize: compact ? 'clamp(9.5px, 1.25cqh, 11.5px)' : 'clamp(10.5px, 1.45cqh, 13px)',
                color: '#fffcf5',
              }}
            >
              <span key={safeHp} className="num-pop">
                {safeHp}
              </span>
              /{safeMax}
            </span>
            {threat > 0 && (
              <span
                className="sts-stroke-strong tabular-nums font-mono font-extrabold leading-none"
                style={{
                  fontSize: compact ? '9px' : '10.5px',
                  color: isLethal ? '#ff8888' : '#fde047',
                }}
              >
                (-{threat})
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
