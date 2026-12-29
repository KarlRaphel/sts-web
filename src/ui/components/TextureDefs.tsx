import { getActAtmosphere } from '../theme/entityTheme.ts';

/**
 * Architectural, low-contrast procedural SVG arena backdrop tailored to each Act.
 * Positioned behind combat entities so cards and intents keep maximum contrast.
 */
export function ActBackdrop({ act }: { act: number }) {
  const atmo = getActAtmosphere(act);
  const c = atmo.archColor;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        overflow: 'hidden',
      }}
    >
      {/* Subtle dual atmospheric glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 64% 52% at 50% 18%, ${atmo.primaryGlow} 0%, transparent 72%), radial-gradient(ellipse 56% 48% at 18% 82%, ${atmo.secondaryGlow} 0%, transparent 70%), radial-gradient(ellipse 52% 46% at 86% 78%, ${atmo.secondaryGlow} 0%, transparent 72%)`,
        }}
      />

      {/* Act-specific architectural SVG linework */}
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.18,
        }}
      >
        {atmo.act === 1 && (
          /* Act 1 — Exordium: Gothic pointed stone arches & faint floor flagstones */
          <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round">
            {/* Outer cathedral vault arch */}
            <path d="M120 690 V310 Q120 90 600 32 Q1080 90 1080 310 V690" strokeWidth="2.4" />
            <path d="M165 690 V320 Q165 135 600 76 Q1035 135 1035 320 V690" strokeWidth="1.2" opacity="0.65" />

            {/* Side pointed stone alcoves */}
            <path d="M210 560 V330 Q210 215 320 175 Q430 215 430 330 V560" strokeWidth="1.6" opacity="0.7" />
            <path d="M770 560 V330 Q770 215 880 175 Q990 215 990 330 V560" strokeWidth="1.6" opacity="0.7" />

            {/* Central keystone & vertical rib */}
            <polygon points="600,48 618,74 600,98 582,74" strokeWidth="1.5" fill={c} fillOpacity="0.16" />
            <path d="M470 520 V290 Q470 185 600 135 Q730 185 730 290 V520" strokeWidth="1.3" strokeDasharray="8 6" opacity="0.55" />

            {/* Hanging iron torch chains */}
            <path d="M320 60 V210 M880 60 V210" strokeWidth="1.2" strokeDasharray="4 4" opacity="0.6" />
            <path d="M304 210 h32 l-6 18 h-20 z M864 210 h32 l-6 18 h-20 z" strokeWidth="1.4" fill={c} fillOpacity="0.14" />

            {/* Perspective stone floor grid */}
            <line x1="60" y1="535" x2="1140" y2="535" strokeWidth="1.4" opacity="0.55" />
            <line x1="20" y1="595" x2="1180" y2="595" strokeWidth="1.1" opacity="0.4" />
            <line x1="0" y1="655" x2="1200" y2="655" strokeWidth="1.0" opacity="0.3" />
            <line x1="360" y1="535" x2="180" y2="700" strokeWidth="1.1" opacity="0.42" />
            <line x1="480" y1="535" x2="390" y2="700" strokeWidth="1.1" opacity="0.42" />
            <line x1="600" y1="535" x2="600" y2="700" strokeWidth="1.1" opacity="0.45" />
            <line x1="720" y1="535" x2="810" y2="700" strokeWidth="1.1" opacity="0.42" />
            <line x1="840" y1="535" x2="1020" y2="700" strokeWidth="1.1" opacity="0.42" />
          </g>
        )}

        {atmo.act === 2 && (
          /* Act 2 — The City: Clockwork concentric rings & fluted cathedral pillars */
          <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round">
            {/* Grand clockwork astrolabe rings */}
            <circle cx="600" cy="245" r="220" strokeWidth="2" opacity="0.65" />
            <circle cx="600" cy="245" r="185" strokeWidth="1.3" strokeDasharray="10 7" opacity="0.7" />
            <circle cx="600" cy="245" r="132" strokeWidth="1.6" opacity="0.55" />
            <circle cx="600" cy="245" r="64" strokeWidth="1.2" strokeDasharray="4 5" opacity="0.6" />

            {/* Clockwork cardinal spokes & gear ticks */}
            <line x1="600" y1="25" x2="600" y2="465" strokeWidth="1.1" opacity="0.42" />
            <line x1="380" y1="245" x2="820" y2="245" strokeWidth="1.1" opacity="0.42" />
            <line x1="444" y1="89" x2="756" y2="401" strokeWidth="1" opacity="0.32" />
            <line x1="756" y1="89" x2="444" y2="401" strokeWidth="1" opacity="0.32" />

            {/* Secondary flanking bronze gears */}
            <circle cx="290" cy="195" r="62" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.52" />
            <circle cx="290" cy="195" r="32" strokeWidth="1.2" opacity="0.48" />
            <circle cx="910" cy="195" r="62" strokeWidth="1.5" strokeDasharray="8 6" opacity="0.52" />
            <circle cx="910" cy="195" r="32" strokeWidth="1.2" opacity="0.48" />

            {/* Cathedral colonnade pillars */}
            <rect x="86" y="70" width="44" height="580" strokeWidth="1.8" fill={c} fillOpacity="0.06" />
            <line x1="100" y1="90" x2="100" y2="630" strokeWidth="1" opacity="0.5" />
            <line x1="116" y1="90" x2="116" y2="630" strokeWidth="1" opacity="0.5" />
            <rect x="74" y="54" width="68" height="16" strokeWidth="1.6" />

            <rect x="1070" y="70" width="44" height="580" strokeWidth="1.8" fill={c} fillOpacity="0.06" />
            <line x1="1084" y1="90" x2="1084" y2="630" strokeWidth="1" opacity="0.5" />
            <line x1="1100" y1="90" x2="1100" y2="630" strokeWidth="1" opacity="0.5" />
            <rect x="1058" y="54" width="68" height="16" strokeWidth="1.6" />

            {/* Architectural balustrade horizon */}
            <line x1="130" y1="538" x2="1070" y2="538" strokeWidth="1.6" opacity="0.55" />
            <line x1="130" y1="556" x2="1070" y2="556" strokeWidth="1" opacity="0.38" />
          </g>
        )}

        {atmo.act === 3 && (
          /* Act 3 — The Beyond: Floating monolith diamonds & astral orbital arcs */
          <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round">
            {/* Elliptical astral orbits */}
            <ellipse cx="600" cy="310" rx="490" ry="165" transform="rotate(-8 600 310)" strokeWidth="1.5" opacity="0.58" />
            <ellipse cx="600" cy="310" rx="410" ry="230" transform="rotate(12 600 310)" strokeWidth="1.2" strokeDasharray="9 7" opacity="0.55" />
            <ellipse cx="600" cy="310" rx="280" ry="110" strokeWidth="1.3" opacity="0.48" />

            {/* Floating geometric monolith diamonds */}
            <polygon points="600,66 646,162 600,258 554,162" strokeWidth="2" fill={c} fillOpacity="0.1" />
            <polygon points="600,98 624,162 600,226 576,162" strokeWidth="1.1" opacity="0.65" />

            <polygon points="220,175 262,260 220,345 178,260" strokeWidth="1.7" fill={c} fillOpacity="0.08" />
            <line x1="220" y1="175" x2="220" y2="345" strokeWidth="1" opacity="0.5" />

            <polygon points="980,155 1024,246 980,337 936,246" strokeWidth="1.7" fill={c} fillOpacity="0.08" />
            <line x1="980" y1="155" x2="980" y2="337" strokeWidth="1" opacity="0.5" />

            <polygon points="370,415 392,462 370,509 348,462" strokeWidth="1.3" opacity="0.6" />
            <polygon points="835,405 858,452 835,499 812,452" strokeWidth="1.3" opacity="0.6" />

            {/* Orbital celestial nodes */}
            <circle cx="332" cy="182" r="5" fill={c} fillOpacity="0.45" />
            <circle cx="878" cy="212" r="6" fill={c} fillOpacity="0.45" />
            <circle cx="482" cy="462" r="4" fill={c} fillOpacity="0.4" />
            <circle cx="742" cy="116" r="4" fill={c} fillOpacity="0.4" />

            {/* Fractured void horizon */}
            <path d="M40 568 L260 546 L490 562 L730 540 L960 558 L1160 538" strokeWidth="1.3" opacity="0.48" />
          </g>
        )}

        {atmo.act >= 4 && (
          /* Act 4 — The Ending: Fractured obsidian spire & crimson pulse rings */
          <g fill="none" stroke={c} strokeLinecap="round" strokeLinejoin="round">
            {/* Concentric cardiac pulse rings */}
            <circle cx="600" cy="260" r="92" strokeWidth="2.1" opacity="0.72" />
            <circle cx="600" cy="260" r="158" strokeWidth="1.6" strokeDasharray="14 8" opacity="0.62" />
            <circle cx="600" cy="260" r="236" strokeWidth="1.3" opacity="0.48" />
            <circle cx="600" cy="260" r="326" strokeWidth="1.1" strokeDasharray="6 10" opacity="0.36" />

            {/* Jagged obsidian spire shards */}
            <polygon points="105,695 162,250 228,695" strokeWidth="1.8" fill={c} fillOpacity="0.09" />
            <polygon points="205,695 248,370 296,695" strokeWidth="1.4" fill={c} fillOpacity="0.06" />
            <polygon points="972,695 1038,240 1095,695" strokeWidth="1.8" fill={c} fillOpacity="0.09" />
            <polygon points="904,695 952,368 996,695" strokeWidth="1.4" fill={c} fillOpacity="0.06" />

            {/* Fractured crystal fault lines radiating from core */}
            <path d="M600 45 L584 125 L608 168" strokeWidth="1.6" opacity="0.62" />
            <path d="M310 110 L422 182 L478 196" strokeWidth="1.3" opacity="0.52" />
            <path d="M890 110 L778 182 L722 196" strokeWidth="1.3" opacity="0.52" />
            <path d="M340 490 L460 398 L512 362" strokeWidth="1.3" opacity="0.48" />
            <path d="M860 490 L740 398 L688 362" strokeWidth="1.3" opacity="0.48" />

            {/* Central diamond seal */}
            <polygon points="600,192 644,260 600,328 556,260" strokeWidth="1.6" fill={c} fillOpacity="0.1" />
          </g>
        )}
      </svg>
    </div>
  );
}
