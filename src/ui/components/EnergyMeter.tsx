export interface EnergyMeterProps {
  energy: number;
  baseMax?: number;
  accent: string;
  turn: number;
  /** 0 = Ironclad, 1 = Silent, 2 = Defect, 3 = Watcher */
  character?: number;
}

const ORB_PALETTES: Record<
  number,
  { core: string; ring: string; rim: string; glow: string; motif: 'flame' | 'emerald' | 'arc' | 'lotus' }
> = {
  0: {
    core: 'radial-gradient(circle at 38% 32%, #ffe08a 0%, #f07b26 42%, #b02117 78%, #590c0a 100%)',
    ring: '#ffd27a',
    rim: '#e2a35b',
    glow: 'rgba(240, 112, 36, 0.72)',
    motif: 'flame',
  },
  1: {
    core: 'radial-gradient(circle at 38% 32%, #c9ffaa 0%, #39b864 44%, #146334 78%, #092e18 100%)',
    ring: '#8df5a6',
    rim: '#8ec797',
    glow: 'rgba(57, 184, 100, 0.68)',
    motif: 'emerald',
  },
  2: {
    core: 'radial-gradient(circle at 38% 32%, #d4f8ff 0%, #38b2f2 44%, #145999 78%, #0a274a 100%)',
    ring: '#8ee6ff',
    rim: '#92c7e8',
    glow: 'rgba(56, 178, 242, 0.74)',
    motif: 'arc',
  },
  3: {
    core: 'radial-gradient(circle at 38% 32%, #f9dbff 0%, #b559ea 44%, #5c1c8f 78%, #2a0a47 100%)',
    ring: '#f7d17a',
    rim: '#d6a9f0',
    glow: 'rgba(181, 89, 234, 0.72)',
    motif: 'lotus',
  },
};

/**
 * Iconic Slay the Spire Circular Glowing Bottom-Left Energy Orb.
 * Matches each class's signature rotating elemental medallion and dims to slate when depleted.
 */
export function EnergyMeter({
  energy,
  baseMax = 3,
  turn,
  character = 0,
}: EnergyMeterProps) {
  const pal = ORB_PALETTES[character] ?? ORB_PALETTES[0];
  const hasEnergy = energy > 0;

  return (
    <div
      className={`relative flex items-center justify-center rounded-full select-none shrink-0 ${
        hasEnergy ? 'sts-orb-active' : ''
      }`}
      style={
        {
          width: 'var(--energy-orb-sz)',
          height: 'var(--energy-orb-sz)',
          '--orb-glow': pal.glow,
          background: hasEnergy
            ? pal.core
            : 'radial-gradient(circle at 38% 32%, #68707a 0%, #3b414a 52%, #1d2128 100%)',
          border: `3px solid ${hasEnergy ? pal.rim : '#555d68'}`,
          boxShadow: hasEnergy
            ? `0 6px 20px rgba(0, 0, 0, 0.68), 0 0 22px ${pal.glow}, inset 0 2px 6px rgba(255, 255, 255, 0.35)`
            : '0 6px 16px rgba(0, 0, 0, 0.62), inset 0 2px 6px rgba(0, 0, 0, 0.5)',
          transition: 'background 220ms ease, border-color 220ms ease, filter 220ms ease',
        } as React.CSSProperties
      }
      title={`当前可用能量：${energy} / ${baseMax}`}
    >
      {/* Rotating Class Energy Filigree Ring */}
      <svg
        viewBox="0 0 100 100"
        className={`pointer-events-none absolute inset-[3px] w-[calc(100%-6px)] h-[calc(100%-6px)] ${
          hasEnergy ? 'sts-orb-spin' : ''
        }`}
        style={{ opacity: hasEnergy ? 0.72 : 0.2 }}
        aria-hidden="true"
      >
        <circle
          cx="50"
          cy="50"
          r="43"
          fill="none"
          stroke={pal.ring}
          strokeWidth="1.6"
          strokeDasharray="10 6"
        />
        {pal.motif === 'flame' && (
          <path
            d="M50 6 L56 18 L50 15 L44 18 Z M94 50 L82 56 L85 50 L82 44 Z M50 94 L44 82 L50 85 L56 82 Z M6 50 L18 44 L15 50 L18 56 Z"
            fill={pal.ring}
          />
        )}
        {pal.motif === 'emerald' && (
          <g fill="none" stroke={pal.ring} strokeWidth="2.2">
            <path d="M50 10 A40 40 0 0 1 88 38" strokeLinecap="round" />
            <path d="M50 90 A40 40 0 0 1 12 62" strokeLinecap="round" />
          </g>
        )}
        {pal.motif === 'arc' && (
          <g fill="none" stroke={pal.ring} strokeWidth="2">
            <polygon points="50,9 85,29 85,71 50,91 15,71 15,29" strokeOpacity="0.65" />
            <circle cx="50" cy="50" r="32" strokeDasharray="5 7" />
          </g>
        )}
        {pal.motif === 'lotus' && (
          <g fill={pal.ring} fillOpacity="0.72">
            <polygon points="50,7 55,20 50,24 45,20" />
            <polygon points="93,50 80,55 76,50 80,45" />
            <polygon points="50,93 45,80 50,76 55,80" />
            <polygon points="7,50 20,45 24,50 20,55" />
          </g>
        )}
      </svg>

      {/* Inner Dark Halo for Crisp Numeral Legibility */}
      <div
        className="pointer-events-none absolute rounded-full"
        style={{
          inset: '18%',
          background: 'radial-gradient(circle, rgba(0, 0, 0, 0.34) 0%, transparent 72%)',
        }}
      />

      {/* Centered Crisp STS Energy Fraction */}
      <span
        key={`${turn}-${energy}`}
        className="num-pop sts-stroke-strong tabular-nums relative z-10 inline-flex items-center justify-center font-mono font-extrabold leading-none"
        style={{
          fontSize: 'clamp(15px, calc(2.0 * var(--u)), 25px)',
          color: hasEnergy ? '#fffcf0' : '#a0a6b0',
          letterSpacing: '-0.03em',
        }}
      >
        <span>{energy}</span>
        <span
          style={{
            fontSize: '0.82em',
            opacity: 0.92,
            margin: '0 0.5px',
          }}
        >
          /
        </span>
        <span style={{ fontSize: '0.82em', opacity: 0.92 }}>{baseMax}</span>
      </span>
    </div>
  );
}
