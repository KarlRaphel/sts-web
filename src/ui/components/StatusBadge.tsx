import type { CSSProperties } from 'react';
import { motion } from 'motion/react';

export interface StatusBadgeProps {
  rawName: string;
  zhName: string;
  amount: number;
  flagOnly?: boolean;
  kind: 'buff' | 'debuff' | 'neutral';
  compact?: boolean;
  onClick?: () => void;
}

function StatusGlyph({ rawName, className, style }: { rawName: string; className?: string; style?: CSSProperties }) {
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
  // Frail: fractured buckler
  if (n.includes('frail') || n.includes('no block')) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" className={className} style={style} aria-hidden>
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
  // Focus / Lock On / Bias: prism eye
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
  // Metallicize / Plated Armor / Barricade / Curl Up / Malleable / Block Return / Next Turn Block / Like Water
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
  // Thorns / Flame Barrier / Sharp Hide / Combust / Beat of Death / Spore / Bomb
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
  // Mantra / Devotion / Mark / Flight / Time Warp / Slow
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

function getStatusAccent(rawName: string, kind: 'buff' | 'debuff' | 'neutral'): { color: string; bg: string; pulse?: boolean } {
  const n = rawName.toLowerCase();
  if (n.includes('poison')) return { color: '#4ade80', bg: 'rgba(74, 222, 128, 0.14)', pulse: true };
  if (n.includes('vulnerable')) return { color: '#fb923c', bg: 'rgba(251, 146, 60, 0.16)', pulse: true };
  if (n.includes('weak') || n.includes('frail')) return { color: '#f472b6', bg: 'rgba(244, 114, 182, 0.15)', pulse: true };
  if (n.includes('strength') || n.includes('vigor')) return { color: '#f87171', bg: 'rgba(248, 113, 113, 0.15)' };
  if (n.includes('dexterity') || n.includes('metallicize') || n.includes('plated') || n.includes('barricade') || n.includes('blur')) {
    return { color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.14)' };
  }
  if (n.includes('focus') || n.includes('artifact') || n.includes('buffer')) return { color: '#a78bfa', bg: 'rgba(167, 139, 250, 0.15)' };
  if (n.includes('intangible') || n.includes('mantra')) return { color: '#facc15', bg: 'rgba(250, 204, 21, 0.16)', pulse: true };
  if (n.includes('thorn') || n.includes('flame') || n.includes('beat')) return { color: '#fb7185', bg: 'rgba(251, 113, 133, 0.16)' };
  if (kind === 'debuff') return { color: 'var(--debuff)', bg: 'rgba(244, 91, 105, 0.14)', pulse: true };
  if (kind === 'buff') return { color: 'var(--buff)', bg: 'rgba(52, 211, 153, 0.14)' };
  return { color: 'var(--ink-soft)', bg: 'var(--glass-bg-strong)' };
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
  const accent = getStatusAccent(rawName, kind);
  const Tag = onClick ? motion.button : motion.span;

  return (
    <Tag
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      key={`${rawName}-${amount}`}
      initial={{ scale: 1.24, opacity: 0.7 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
      className={`pressable inline-flex items-center gap-[calc(0.28*var(--u))] rounded-full font-semibold leading-none ${
        onClick ? 'cursor-pointer' : ''
      }`}
      style={{
        padding: compact ? 'calc(0.26 * var(--u)) calc(0.55 * var(--u))' : 'calc(0.32 * var(--u)) calc(0.65 * var(--u))',
        fontSize: compact ? 'calc(0.8 * var(--u))' : 'calc(0.86 * var(--u))',
        background: accent.bg,
        border: `1px solid ${accent.color}`,
        color: accent.color,
        boxShadow: accent.pulse ? `0 0 10px ${accent.bg}` : undefined,
      }}
    >
      <StatusGlyph
        rawName={rawName}
        className="shrink-0"
        style={{
          width: compact ? 'calc(1.0 * var(--u))' : 'calc(1.1 * var(--u))',
          height: compact ? 'calc(1.0 * var(--u))' : 'calc(1.1 * var(--u))',
        }}
      />
      <span>{zhName}</span>
      {!flagOnly && (
        <span
          className="tabular-nums font-mono font-bold"
          style={{ color: 'var(--ink)', fontSize: compact ? 'calc(0.82 * var(--u))' : 'calc(0.88 * var(--u))' }}
        >
          {amount}
        </span>
      )}
    </Tag>
  );
}
