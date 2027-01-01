import type { CSSProperties } from 'react';

export interface StatusBadgeProps {
  rawName: string;
  zhName: string;
  amount: number;
  flagOnly?: boolean;
  kind: 'buff' | 'debuff' | 'neutral';
  compact?: boolean;
  /** 'icon' renders authentic compact STS square icon + corner stack count; 'pill' renders full labeled pill */
  variant?: 'icon' | 'pill';
  onClick?: () => void;
}

function StatusGlyph({
  rawName,
  className,
  style,
}: {
  rawName: string;
  className?: string;
  style?: CSSProperties;
}) {
  const n = rawName.toLowerCase();

  if (n.includes('vulnerable')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
        <path d="M12 3l7 3v5.5c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3z" fill="currentColor" fillOpacity="0.22" />
        <path d="M13 6l-2.5 5h3L11 17" />
      </svg>
    );
  }
  if (n.includes('weak')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
        <path d="M6 18l5-5m2-2l5-5" />
        <path d="M14 14l4 4m-1-5l-5 5" opacity="0.55" />
        <path d="M16 4l4 4-3 3-4-4 3-3z" fill="currentColor" fillOpacity="0.24" />
        <path d="M4 13l3 3" />
      </svg>
    );
  }
  if (n.includes('frail') || n.includes('no block')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
        <path d="M5 7l7-3 7 3v4.5c0 3.8-2.3 7.2-5.5 8.8" />
        <path d="M5 11.5c0 3.5 1.8 6.5 4.5 8.2" strokeDasharray="3 2.5" />
        <path d="M9 10l6 6M15 10l-6 6" />
      </svg>
    );
  }
  if (n.includes('poison') || n.includes('venom') || n.includes('noxious') || n.includes('corpse')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden>
        <path d="M12 2.8C9 7.2 6 10.6 6 14.3a6 6 0 0012 0c0-3.7-3-7.1-6-11.5z" fillOpacity="0.32" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="10.2" cy="14.2" r="1.3" />
        <circle cx="13.8" cy="15.8" r="0.9" />
      </svg>
    );
  }
  if (n.includes('strength') || n.includes('vigor') || n.includes('ritual') || n.includes('demon') || n.includes('enrage') || n.includes('angry')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
        <path d="M6 17l6-6 6 6" />
        <path d="M6 11l6-6 6 6" />
      </svg>
    );
  }
  if (n.includes('dexterity') || n.includes('blur') || n.includes('after image')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
        <path d="M20 5c-6 1-11 5-14 14 5-1 10-4 13-9" fill="currentColor" fillOpacity="0.22" />
        <path d="M4 19l8-8" />
      </svg>
    );
  }
  if (n.includes('focus') || n.includes('lock') || n.includes('bias') || n.includes('foresight')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} style={style} aria-hidden>
        <path d="M2.5 12s3.8-6 9.5-6 9.5 6 9.5 6-3.8 6-9.5 6-9.5-6-9.5-6z" fill="currentColor" fillOpacity="0.2" />
        <circle cx="12" cy="12" r="2.8" fill="currentColor" />
      </svg>
    );
  }
  if (n.includes('artifact') || n.includes('buffer') || n.includes('intangible')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} style={style} aria-hidden>
        <polygon points="12,3 20,8 20,16 12,21 4,16 4,8" fill="currentColor" fillOpacity="0.24" />
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      </svg>
    );
  }
  if (
    n.includes('metallicize') ||
    n.includes('plated') ||
    n.includes('barricade') ||
    n.includes('curl') ||
    n.includes('malleable') ||
    n.includes('block') ||
    n.includes('water')
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden>
        <path d="M12 2.5L4.5 5.5v5.8c0 4.8 3.2 9.1 7.5 10.2 4.3-1.1 7.5-5.4 7.5-10.2V5.5L12 2.5z" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.9" />
        <path d="M12 6.5v11" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  if (
    n.includes('thorn') ||
    n.includes('flame') ||
    n.includes('sharp') ||
    n.includes('combust') ||
    n.includes('beat') ||
    n.includes('bomb') ||
    n.includes('caltrops')
  ) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden>
        <path d="M12 2l2.2 5.4L20 6l-3.4 4.8L22 14l-5.8 1.2L17 21l-5-3.4L7 21l.8-5.8L2 14l5.4-3.2L4 6l5.8 1.4L12 2z" fillOpacity="0.32" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  if (n.includes('regen')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={className} style={style} aria-hidden>
        <path d="M12 5v14M5 12h14" />
      </svg>
    );
  }
  if (n.includes('mantra') || n.includes('devotion') || n.includes('mark') || n.includes('time') || n.includes('slow')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} style={style} aria-hidden>
        <circle cx="12" cy="12" r="8" fill="currentColor" fillOpacity="0.2" />
        <path d="M12 7v5l3 2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden>
      <path d="M12 3l2.1 6.1L20 12l-5.9 2.9L12 21l-2.1-6.1L4 12l5.9-2.9L12 3z" fillOpacity="0.88" />
    </svg>
  );
}

function getStatusVisualColor(
  rawName: string,
  kind: 'buff' | 'debuff' | 'neutral',
): { color: string; bg: string; numColor: string } {
  const n = rawName.toLowerCase();

  if (n.includes('poison') || n.includes('envenom') || n.includes('noxious')) {
    return { color: '#4ade80', bg: 'rgba(18, 44, 26, 0.86)', numColor: '#78f78e' };
  }
  if (n.includes('vulnerable')) {
    return { color: '#fb923c', bg: 'rgba(54, 26, 14, 0.86)', numColor: '#ff7d7d' };
  }
  if (n.includes('weak') || n.includes('frail') || n.includes('no block')) {
    return { color: '#f472b6', bg: 'rgba(52, 18, 34, 0.86)', numColor: '#ff7d7d' };
  }
  if (n.includes('strength') || n.includes('vigor') || n.includes('ritual') || n.includes('demon')) {
    return { color: '#f87171', bg: 'rgba(54, 18, 18, 0.86)', numColor: '#78f78e' };
  }
  if (n.includes('focus') || n.includes('artifact') || n.includes('buffer')) {
    return { color: '#a78bfa', bg: 'rgba(32, 22, 56, 0.86)', numColor: '#78f78e' };
  }
  if (n.includes('metallicize') || n.includes('plated') || n.includes('barricade') || n.includes('dexterity') || n.includes('blur')) {
    return { color: '#59c8f8', bg: 'rgba(16, 38, 56, 0.86)', numColor: '#78f78e' };
  }
  if (n.includes('mantra') || n.includes('devotion') || n.includes('intangible')) {
    return { color: '#facc15', bg: 'rgba(52, 42, 14, 0.86)', numColor: '#fde047' };
  }
  if (kind === 'debuff') {
    return { color: '#f55c65', bg: 'rgba(54, 18, 22, 0.86)', numColor: '#ff7d7d' };
  }
  if (kind === 'buff') {
    return { color: '#68ec7e', bg: 'rgba(16, 44, 24, 0.86)', numColor: '#78f78e' };
  }
  return { color: '#cbd5e1', bg: 'rgba(28, 34, 44, 0.86)', numColor: '#ffffff' };
}

export function StatusBadge({
  rawName,
  zhName,
  amount,
  flagOnly,
  kind,
  compact = false,
  variant = 'pill',
  onClick,
}: StatusBadgeProps) {
  const meta = getStatusVisualColor(rawName, kind);
  const labelText = flagOnly ? zhName : `${zhName} ${amount}`;

  // Authentic STS Compact Square Power Icon with Overlaid Corner Stack Count
  if (variant === 'icon') {
    const iconBoxSz = compact ? 'clamp(22px, 2.7cqh, 27px)' : 'clamp(25px, 3.1cqh, 30px)';
    const numColor =
      kind === 'debuff' || amount < 0 ? '#ff7d7d' : kind === 'buff' ? '#78f78e' : '#ffffff';

    const content = (
      <>
        <StatusGlyph
          rawName={rawName}
          className="w-[72%] h-[72%]"
          style={{ color: meta.color, filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.85))' }}
        />
        {!flagOnly && (
          <span
            key={amount}
            className="num-pop sts-stroke-strong tabular-nums absolute -bottom-[3px] -right-[3px] font-mono font-extrabold leading-none"
            style={{
              fontSize: compact ? '10.5px' : '11.5px',
              color: numColor,
            }}
          >
            {amount}
          </span>
        )}
      </>
    );

    const boxStyle: CSSProperties = {
      width: iconBoxSz,
      height: iconBoxSz,
      background: meta.bg,
      border: `1.5px solid color-mix(in srgb, ${meta.color} 72%, #111)`,
      boxShadow: '0 2px 5px rgba(0, 0, 0, 0.68)',
    };

    if (onClick) {
      return (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          title={labelText}
          aria-label={labelText}
          className="pressable relative inline-flex items-center justify-center rounded-[5px] cursor-pointer shrink-0"
          style={boxStyle}
        >
          {content}
        </button>
      );
    }

    return (
      <span
        title={labelText}
        className="relative inline-flex items-center justify-center rounded-[5px] shrink-0"
        style={boxStyle}
      >
        {content}
      </span>
    );
  }

  // Detailed Labeled Pill (used in Hero Archive / Modals)
  const glyphSize = 'clamp(12px, calc(1.15 * var(--u)), 15px)';
  const commonClassName = `pressable inline-flex items-center gap-1 rounded-md font-semibold leading-none ${
    onClick ? 'cursor-pointer' : ''
  }`;

  const commonStyle: CSSProperties = {
    padding: compact ? '3px 7px' : '4px 9px',
    fontSize: compact ? 'var(--text-micro)' : 'var(--text-caption)',
    background: meta.bg,
    border: `1px solid ${meta.color}`,
    color: meta.color,
  };

  const inner = (
    <>
      <StatusGlyph
        rawName={rawName}
        className="shrink-0"
        style={{ width: glyphSize, height: glyphSize }}
      />
      <span className="whitespace-nowrap">{zhName}</span>
      {!flagOnly && (
        <span
          key={amount}
          className="num-pop tabular-nums font-mono font-bold"
          style={{ color: '#fffcf2' }}
        >
          {amount}
        </span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={commonClassName} style={commonStyle}>
        {inner}
      </button>
    );
  }

  return (
    <span className={commonClassName} style={commonStyle}>
      {inner}
    </span>
  );
}
