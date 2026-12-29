import type { CSSProperties } from 'react';

export interface StatusBadgeProps {
  rawName: string;
  zhName: string;
  amount: number;
  flagOnly?: boolean;
  kind: 'buff' | 'debuff' | 'neutral';
  compact?: boolean;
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

  // Vulnerable: cracked shield diamond
  if (n.includes('vulnerable')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
        <path d="M12 3l7 3v5.5c0 4.6-3 8.4-7 9.5-4-1.1-7-4.9-7-9.5V6l7-3z" fill="currentColor" fillOpacity="0.18" />
        <path d="M13 6l-2.5 5h3L11 17" />
      </svg>
    );
  }
  // Weak: downward drooping broken sword
  if (n.includes('weak')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
        <path d="M6 18l5-5m2-2l5-5" />
        <path d="M14 14l4 4m-1-5l-5 5" opacity="0.5" />
        <path d="M16 4l4 4-3 3-4-4 3-3z" fill="currentColor" fillOpacity="0.2" />
        <path d="M4 13l3 3" />
      </svg>
    );
  }
  // Frail / No Block: fractured buckler
  if (n.includes('frail') || n.includes('no block')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
        <path d="M5 7l7-3 7 3v4.5c0 3.8-2.3 7.2-5.5 8.8" />
        <path d="M5 11.5c0 3.5 1.8 6.5 4.5 8.2" strokeDasharray="3 2.5" />
        <path d="M9 10l6 6M15 10l-6 6" />
      </svg>
    );
  }
  // Poison / Envenom / Noxious Fumes / Corpse Explosion: toxic drop
  if (n.includes('poison') || n.includes('venom') || n.includes('noxious') || n.includes('corpse')) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden>
        <path d="M12 2.8C9 7.2 6 10.6 6 14.3a6 6 0 0012 0c0-3.7-3-7.1-6-11.5z" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="10.2" cy="14.2" r="1.3" />
        <circle cx="13.8" cy="15.8" r="0.9" />
      </svg>
    );
  }
  // Strength / Vigor / Ritual / Demon Form / Enrage / Angry: upward chevron flame
  if (n.includes('strength') || n.includes('vigor') || n.includes('ritual') || n.includes('demon') || n.includes('enrage') || n.includes('angry')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
        <path d="M6 17l6-6 6 6" />
        <path d="M6 11l6-6 6 6" />
      </svg>
    );
  }
  // Dexterity / Blur / After Image: sleek wing
  if (n.includes('dexterity') || n.includes('blur') || n.includes('after image')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={style} aria-hidden>
        <path d="M20 5c-6 1-11 5-14 14 5-1 10-4 13-9" fill="currentColor" fillOpacity="0.18" />
        <path d="M4 19l8-8" />
      </svg>
    );
  }
  // Focus / Lock On / Bias / Foresight: prism eye
  if (n.includes('focus') || n.includes('lock') || n.includes('bias') || n.includes('foresight')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} style={style} aria-hidden>
        <path d="M2.5 12s3.8-6 9.5-6 9.5 6 9.5 6-3.8 6-9.5 6-9.5-6-9.5-6z" fill="currentColor" fillOpacity="0.15" />
        <circle cx="12" cy="12" r="2.8" fill="currentColor" />
      </svg>
    );
  }
  // Artifact / Buffer / Intangible: crystalline barrier
  if (n.includes('artifact') || n.includes('buffer') || n.includes('intangible')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} style={style} aria-hidden>
        <polygon points="12,3 20,8 20,16 12,21 4,16 4,8" fill="currentColor" fillOpacity="0.2" />
        <circle cx="12" cy="12" r="2.5" fill="currentColor" />
      </svg>
    );
  }
  // Metallicize / Plated Armor / Barricade / Curl Up / Malleable / Block Return / Like Water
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
        <path d="M12 2.5L4.5 5.5v5.8c0 4.8 3.2 9.1 7.5 10.2 4.3-1.1 7.5-5.4 7.5-10.2V5.5L12 2.5z" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.9" />
        <path d="M12 6.5v11" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    );
  }
  // Thorns / Flame Barrier / Sharp Hide / Combust / Beat of Death / Bomb / Caltrops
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
        <path d="M12 2l2.2 5.4L20 6l-3.4 4.8L22 14l-5.8 1.2L17 21l-5-3.4L7 21l.8-5.8L2 14l5.4-3.2L4 6l5.8 1.4L12 2z" fillOpacity="0.28" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  }
  // Regen / Repair / Heal
  if (n.includes('regen')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={className} style={style} aria-hidden>
        <path d="M12 5v14M5 12h14" />
      </svg>
    );
  }
  // Mantra / Devotion / Mark / Time Warp / Slow
  if (n.includes('mantra') || n.includes('devotion') || n.includes('mark') || n.includes('time') || n.includes('slow')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} style={style} aria-hidden>
        <circle cx="12" cy="12" r="8" fill="currentColor" fillOpacity="0.16" />
        <path d="M12 7v5l3 2" strokeLinecap="round" />
      </svg>
    );
  }
  // Default sparkle sigil
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} style={style} aria-hidden>
      <path d="M12 3l2.1 6.1L20 12l-5.9 2.9L12 21l-2.1-6.1L4 12l5.9-2.9L12 3z" fillOpacity="0.85" />
    </svg>
  );
}

interface StatusVisualMeta {
  color: string;
  bg: string;
  fxClass: string;
  glow?: string;
}

function getStatusVisualMeta(
  rawName: string,
  kind: 'buff' | 'debuff' | 'neutral',
): StatusVisualMeta {
  const n = rawName.toLowerCase();

  if (n.includes('poison') || n.includes('envenom') || n.includes('noxious')) {
    return {
      color: '#4ade80',
      bg: 'rgba(74, 222, 128, 0.14)',
      fxClass: 'fx-poison-pill',
      glow: '0 0 10px rgba(74, 222, 128, 0.22)',
    };
  }
  if (n.includes('vulnerable')) {
    return {
      color: '#fb923c',
      bg: 'rgba(251, 146, 60, 0.16)',
      fxClass: 'fx-vuln-pill',
      glow: '0 0 10px rgba(251, 146, 60, 0.22)',
    };
  }
  if (n.includes('weak') || n.includes('frail') || n.includes('no block')) {
    return {
      color: '#f472b6',
      bg: 'rgba(244, 114, 182, 0.15)',
      fxClass: 'fx-weak-pill',
      glow: '0 0 9px rgba(244, 114, 182, 0.18)',
    };
  }
  if (
    n.includes('strength') ||
    n.includes('vigor') ||
    n.includes('ritual') ||
    n.includes('demon') ||
    n.includes('focus') ||
    n.includes('mantra') ||
    n.includes('devotion')
  ) {
    const color = n.includes('focus')
      ? '#a78bfa'
      : n.includes('mantra') || n.includes('devotion')
        ? '#facc15'
        : '#f87171';
    const bg = n.includes('focus')
      ? 'rgba(167, 139, 250, 0.15)'
      : n.includes('mantra') || n.includes('devotion')
        ? 'rgba(250, 204, 21, 0.16)'
        : 'rgba(248, 113, 113, 0.15)';
    return {
      color,
      bg,
      fxClass: 'fx-buff-pill',
      glow: `0 0 9px ${bg}`,
    };
  }
  if (
    n.includes('metallicize') ||
    n.includes('plated') ||
    n.includes('barricade') ||
    n.includes('artifact') ||
    n.includes('buffer') ||
    n.includes('intangible') ||
    n.includes('dexterity') ||
    n.includes('blur')
  ) {
    const color = n.includes('intangible')
      ? '#facc15'
      : n.includes('artifact') || n.includes('buffer')
        ? '#a78bfa'
        : '#38bdf8';
    const bg = n.includes('intangible')
      ? 'rgba(250, 204, 21, 0.16)'
      : n.includes('artifact') || n.includes('buffer')
        ? 'rgba(167, 139, 250, 0.15)'
        : 'rgba(56, 189, 248, 0.14)';
    return {
      color,
      bg,
      fxClass: 'fx-armor-pill',
      glow: `0 0 9px ${bg}`,
    };
  }
  if (n.includes('thorn') || n.includes('flame') || n.includes('beat')) {
    return {
      color: '#fb7185',
      bg: 'rgba(251, 113, 133, 0.16)',
      fxClass: 'fx-buff-pill',
    };
  }
  if (kind === 'debuff') {
    return {
      color: 'var(--debuff)',
      bg: 'rgba(244, 91, 105, 0.14)',
      fxClass: 'fx-weak-pill',
    };
  }
  if (kind === 'buff') {
    return {
      color: 'var(--buff)',
      bg: 'rgba(52, 211, 153, 0.14)',
      fxClass: 'fx-buff-pill',
    };
  }
  return {
    color: 'var(--ink-soft)',
    bg: 'var(--glass-bg-strong)',
    fxClass: '',
  };
}

export function StatusBadge({
  rawName,
  zhName,
  amount,
  flagOnly,
  kind,
  compact = false,
  onClick,
}: StatusBadgeProps) {
  const meta = getStatusVisualMeta(rawName, kind);
  const glyphSize = 'clamp(12px, calc(1.15 * var(--u)), 15px)';

  const commonClassName = `pressable inline-flex items-center gap-1 rounded-full font-semibold leading-none ${meta.fxClass} ${
    onClick ? 'cursor-pointer' : ''
  }`;

  const commonStyle: CSSProperties = {
    padding: compact ? '3px 7px' : '4px 9px',
    fontSize: compact ? 'var(--text-micro)' : 'var(--text-caption)',
    background: meta.bg,
    border: `1px solid ${meta.color}`,
    color: meta.color,
    boxShadow: meta.glow,
  };

  const inner = (
    <>
      <StatusGlyph
        rawName={rawName}
        className="shrink-0 relative z-[1]"
        style={{ width: glyphSize, height: glyphSize }}
      />
      <span className="relative z-[1] whitespace-nowrap">{zhName}</span>
      {!flagOnly && (
        <span
          key={amount}
          className="num-pop relative z-[1] tabular-nums font-mono font-bold"
          style={{
            color: 'var(--ink)',
            fontSize: compact ? 'var(--text-micro)' : 'var(--text-caption)',
          }}
        >
          {amount}
        </span>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={commonClassName}
        style={commonStyle}
      >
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
