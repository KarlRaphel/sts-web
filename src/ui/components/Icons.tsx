import type { CSSProperties, SVGProps } from 'react';
import type { OrbTypeName } from '../../engine/types.ts';

type IconProps = SVGProps<SVGSVGElement>;

export function HeartIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2L4 5v6.09c0 5.05 3.41 9.76 8 10.91 4.59-1.15 8-5.86 8-10.91V5l-8-3z" />
    </svg>
  );
}

export function CoinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <circle cx="12" cy="12" r="9.5" opacity="0.22" />
      <circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 7v10M9.5 9.5h4a1.5 1.5 0 010 3h-3a1.5 1.5 0 000 3h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function SwordIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M14.5 4.5L19.5 4.5L19.5 9.5L9 20L4 15L14.5 4.5Z" fill="currentColor" fillOpacity="0.2" />
      <path d="M6.5 12.5L11.5 17.5M4 20L7.5 16.5" />
    </svg>
  );
}

export function BoltIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13 2L4.5 13.5H11l-1 8.5 8.5-11.5H12L13 2z" />
    </svg>
  );
}

export function FlameIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.8 2.4c.5 3.1-1.3 5.1-2.5 6.4-1.3 1.4-2.3 2.7-2.3 4.8 0 2.5 2 4.4 4.5 4.4 2.8 0 4.8-2.2 4.8-5.1 0-2.6-1.3-4.6-2.4-6.1-.3 1.5-1.2 2.4-2.1 2.8.8-2.2.8-5.1 0-7.2z" />
      <path d="M6 20h12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function SkullIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M12 3a7 7 0 00-7 7c0 2.5 1.3 4.4 3 5.4V19h8v-3.6c1.7-1 3-2.9 3-5.4a7 7 0 00-7-7z" fill="currentColor" fillOpacity="0.16" />
      <circle cx="9.5" cy="10.5" r="1.2" fill="currentColor" />
      <circle cx="14.5" cy="10.5" r="1.2" fill="currentColor" />
      <path d="M10 19v-2.2M14 19v-2.2" />
    </svg>
  );
}

export function CrownIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M3 18l1.6-9.5 4.4 4 3-6.5 3 6.5 4.4-4L21 18H3z" />
    </svg>
  );
}

export function ChestIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="3" y="6" width="18" height="13" rx="2" fill="currentColor" fillOpacity="0.16" />
      <path d="M3 11h18M10 11v3h4v-3" />
    </svg>
  );
}

export function BagIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M6 8h12l1.2 12H4.8L6 8z" fill="currentColor" fillOpacity="0.16" />
      <path d="M9 8V6a3 3 0 016 0v2" />
    </svg>
  );
}

export function PotionIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M9 3h6M10 3v4.5L5.5 16A3.5 3.5 0 008.6 21h6.8a3.5 3.5 0 003.1-5L14 7.5V3" fill="currentColor" fillOpacity="0.2" />
      <path d="M7.5 15h9" />
    </svg>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 2l2.3 6.7L21 11l-6.7 2.3L12 20l-2.3-6.7L3 11l6.7-2.3L12 2z" />
    </svg>
  );
}

export function OrbGlyph({
  type,
  className,
  style,
}: {
  type: OrbTypeName;
  className?: string;
  style?: CSSProperties;
}) {
  switch (type) {
    case 'LIGHTNING':
      return <BoltIcon className={className} style={{ color: '#fbbf24', ...style }} />;
    case 'FROST':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2.1" strokeLinecap="round" className={className} style={style} aria-hidden>
          <path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9" />
        </svg>
      );
    case 'DARK':
      return (
        <svg viewBox="0 0 24 24" fill="#a855f7" className={className} style={style} aria-hidden>
          <circle cx="12" cy="12" r="8" fillOpacity="0.3" stroke="#c084fc" strokeWidth="2" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case 'PLASMA':
      return (
        <svg viewBox="0 0 24 24" fill="#fb923c" className={className} style={style} aria-hidden>
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="#fdba74" strokeWidth="1.8" strokeDasharray="3 3" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 3" className={className} style={style} opacity="0.45" aria-hidden>
          <circle cx="12" cy="12" r="8" />
        </svg>
      );
  }
}

export function RoomGlyph({
  room,
  className,
  width,
  height,
}: {
  room: string;
  className?: string;
  width?: number | string;
  height?: number | string;
}) {
  const sz = { className, width, height };
  switch (room) {
    case 'MONSTER':
      return <SkullIcon {...sz} />;
    case 'ELITE':
      return <SwordIcon {...sz} />;
    case 'BOSS':
    case 'BOSS_TREASURE':
      return <CrownIcon {...sz} />;
    case 'REST':
      return <FlameIcon {...sz} />;
    case 'SHOP':
      return <BagIcon {...sz} />;
    case 'TREASURE':
      return <ChestIcon {...sz} />;
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" {...sz} aria-hidden>
          <path d="M9.5 9a2.8 2.8 0 015.4 1c0 2-2.9 2.2-2.9 4.5" />
          <circle cx="12" cy="18.2" r="1.1" fill="currentColor" />
        </svg>
      );
  }
}

export function IntentGlyph({
  intent,
  className,
  style,
}: {
  intent: string;
  className?: string;
  style?: CSSProperties;
}) {
  if (intent.startsWith('ATTACK')) {
    return <SwordIcon className={className} style={{ color: 'var(--hp)', ...style }} />;
  }
  if (intent.startsWith('DEFEND')) {
    return <ShieldIcon className={className} style={{ color: 'var(--block)', ...style }} />;
  }
  if (intent === 'BUFF') {
    return <SparkleIcon className={className} style={{ color: 'var(--buff)', ...style }} />;
  }
  if (intent === 'DEBUFF' || intent === 'STRONG_DEBUFF') {
    return <SkullIcon className={className} style={{ color: 'var(--debuff)', ...style }} />;
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={className} style={style} aria-hidden>
      <circle cx="12" cy="12" r="8" opacity="0.3" />
      <path d="M10 9.5a2.2 2.2 0 014.2.8c0 1.5-2.2 1.8-2.2 3.4M12 16.8h.01" />
    </svg>
  );
}
