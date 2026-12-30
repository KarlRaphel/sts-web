import { getActAtmosphere } from '../theme/entityTheme.ts';

/**
 * Hand-drawn geometric woodcut arena landscapes tailored to each of the 4 Acts:
 *   Act 1 (Exordium)  — Ancient stone ruin pillars, hanging iron braziers & torches
 *   Act 2 (The City)  — Gothic clockwork spires, flying buttresses & warm lit windows
 *   Act 3 (Beyond)    — Floating shattered monoliths, astral rings & crystal spires
 *   Act 4 (Ending)    — Obsidian heart sanctum with crimson arterial veins & shards
 *
 * Kept at low atmospheric opacity so foreground woodcut entities & cards stay crisp
 * in both Dark and Light themes.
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
      {/* Dual atmospheric radial glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 68% 54% at 50% 16%, ${atmo.primaryGlow} 0%, transparent 72%), radial-gradient(ellipse 56% 48% at 16% 84%, ${atmo.secondaryGlow} 0%, transparent 70%), radial-gradient(ellipse 54% 48% at 86% 78%, ${atmo.secondaryGlow} 0%, transparent 72%)`,
        }}
      />

      {/* Hand-drawn geometric woodcut scenic layer */}
      <svg
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.24,
        }}
      >
        {atmo.act === 1 && (
          /* ACT 1 — EXORDIUM: Ancient stone ruin hall, hanging braziers & carved archway */
          <g stroke={c} strokeLinecap="round" strokeLinejoin="round">
            {/* Distant stepped sanctuary mountain & central archway */}
            <polygon points="320,540 460,210 600,145 740,210 880,540" fill={c} fillOpacity="0.06" strokeWidth="1.4" />
            <path d="M475 540 V310 L600 205 L725 310 V540 Z" fill={c} fillOpacity="0.1" strokeWidth="2.2" />
            <path d="M510 540 V325 L600 248 L690 325 V540" fill="none" strokeWidth="1.4" opacity="0.7" />
            {/* Keystone rune */}
            <polygon points="600,162 620,190 600,216 580,190" fill={c} fillOpacity="0.22" strokeWidth="1.6" />

            {/* Left & Right weathered stone pillars with cracks */}
            <g fill={c} fillOpacity="0.1" strokeWidth="2">
              <polygon points="64,700 84,82 152,82 168,700" />
              <polygon points="212,560 226,185 278,185 290,560" fillOpacity="0.07" />
              <polygon points="1032,700 1048,82 1116,82 1136,700" />
              <polygon points="910,560 922,185 974,185 988,560" fillOpacity="0.07" />
            </g>
            {/* Carved stone cracks & creeping ruin vines */}
            <path d="M110 170 L126 218 L114 256 M1088 210 L1072 252 L1086 294" fill="none" strokeWidth="1.3" opacity="0.65" />
            <path d="M226 240 L254 275 L236 320 M972 230 L944 268 L964 316" fill="none" strokeWidth="1.2" opacity="0.55" />

            {/* Hanging iron torch braziers with woodcut flame tongues */}
            <line x1="365" y1="0" x2="365" y2="215" strokeWidth="1.4" strokeDasharray="6 4" opacity="0.7" />
            <polygon points="342,215 388,215 378,242 352,242" fill={c} fillOpacity="0.25" strokeWidth="1.8" />
            <polygon points="365,176 378,202 365,214 352,202" fill="#f59e0b" fillOpacity="0.55" stroke="#fbbf24" strokeWidth="1.2" />

            <line x1="835" y1="0" x2="835" y2="215" strokeWidth="1.4" strokeDasharray="6 4" opacity="0.7" />
            <polygon points="812,215 858,215 848,242 822,242" fill={c} fillOpacity="0.25" strokeWidth="1.8" />
            <polygon points="835,176 848,202 835,214 822,202" fill="#f59e0b" fillOpacity="0.55" stroke="#fbbf24" strokeWidth="1.2" />

            {/* Perspective flagstone floor */}
            <line x1="40" y1="540" x2="1160" y2="540" strokeWidth="1.8" opacity="0.68" />
            <line x1="10" y1="604" x2="1190" y2="604" strokeWidth="1.2" opacity="0.45" />
            <path d="M360 540 L180 700 M480 540 L390 700 M600 540 L600 700 M720 540 L810 700 M840 540 L1020 700" fill="none" strokeWidth="1.2" opacity="0.48" />
          </g>
        )}

        {atmo.act === 2 && (
          /* ACT 2 — THE CITY: Gothic skyline spires, flying buttresses & brass clockwork */
          <g stroke={c} strokeLinecap="round" strokeLinejoin="round">
            {/* Layered distant gothic city skyline */}
            <polygon
              points="0,545 0,340 48,290 78,340 120,340 156,170 192,340 245,340 288,225 332,340 420,340 465,145 510,340 690,340 735,145 780,340 868,340 912,225 955,340 1008,340 1044,170 1080,340 1122,340 1152,290 1200,340 1200,545"
              fill={c}
              fillOpacity="0.09"
              strokeWidth="1.6"
            />
            {/* Warm lit gothic lancet windows */}
            <g fill="#f59e0b" fillOpacity="0.42" stroke="none">
              <polygon points="156,230 163,246 163,276 149,276 149,246" />
              <polygon points="288,266 294,280 294,306 282,306 282,280" />
              <polygon points="465,205 472,222 472,256 458,256 458,222" />
              <polygon points="735,205 742,222 742,256 728,256 728,222" />
              <polygon points="912,266 918,280 918,306 906,306 906,280" />
              <polygon points="1044,230 1051,246 1051,276 1037,276 1037,246" />
            </g>

            {/* Grand brass clockwork rose window in center */}
            <circle cx="600" cy="248" r="176" fill={c} fillOpacity="0.07" strokeWidth="2.2" />
            <circle cx="600" cy="248" r="144" fill="none" strokeWidth="1.5" strokeDasharray="12 8" />
            <circle cx="600" cy="248" r="96" fill="none" strokeWidth="1.5" />
            <polygon points="600,152 620,228 696,248 620,268 600,344 580,268 504,248 580,228" fill={c} fillOpacity="0.14" strokeWidth="1.4" />

            {/* Foreground cathedral colonnade & flying buttresses */}
            <path d="M90 700 V95 L138 95 V700 M138 220 L265 360 M138 290 L245 415" fill={c} fillOpacity="0.08" strokeWidth="2" />
            <path d="M1110 700 V95 L1062 95 V700 M1062 220 L935 360 M1062 290 L955 415" fill={c} fillOpacity="0.08" strokeWidth="2" />

            {/* Balustrade horizon */}
            <line x1="90" y1="544" x2="1110" y2="544" strokeWidth="2" opacity="0.72" />
            <line x1="90" y1="564" x2="1110" y2="564" strokeWidth="1.2" opacity="0.45" />
          </g>
        )}

        {atmo.act === 3 && (
          /* ACT 3 — THE BEYOND: Floating monoliths, fractured void cliffs & astral rings */
          <g stroke={c} strokeLinecap="round" strokeLinejoin="round">
            {/* Swirling astral orbits */}
            <ellipse cx="600" cy="295" rx="480" ry="158" transform="rotate(-9 600 295)" fill="none" strokeWidth="1.8" opacity="0.7" />
            <ellipse cx="600" cy="295" rx="390" ry="215" transform="rotate(13 600 295)" fill="none" strokeWidth="1.4" strokeDasharray="10 8" opacity="0.62" />
            <ellipse cx="600" cy="295" rx="240" ry="96" fill="none" strokeWidth="1.4" opacity="0.55" />

            {/* Central colossal floating geometric obelisk */}
            <polygon points="600,48 656,164 600,292 544,164" fill={c} fillOpacity="0.16" strokeWidth="2.4" />
            <polygon points="600,84 628,164 600,252 572,164" fill={c} fillOpacity="0.14" strokeWidth="1.3" />
            <line x1="600" y1="48" x2="600" y2="292" strokeWidth="1.2" opacity="0.7" />

            {/* Flanking levitating crystal shards */}
            <polygon points="200,136 250,242 200,348 150,242" fill={c} fillOpacity="0.12" strokeWidth="2" />
            <polygon points="200,166 226,242 200,318 174,242" fill="none" strokeWidth="1.1" />
            <polygon points="1000,124 1052,232 1000,340 948,232" fill={c} fillOpacity="0.12" strokeWidth="2" />
            <polygon points="1000,154 1026,232 1000,310 974,232" fill="none" strokeWidth="1.1" />

            <polygon points="365,372 396,434 365,496 334,434" fill={c} fillOpacity="0.1" strokeWidth="1.5" />
            <polygon points="838,364 870,426 838,488 806,426" fill={c} fillOpacity="0.1" strokeWidth="1.5" />

            {/* Shattered floating island cliffs along horizon */}
            <polygon points="0,565 180,520 340,560 440,610 0,630" fill={c} fillOpacity="0.12" strokeWidth="1.8" />
            <polygon points="760,555 960,512 1200,545 1200,630 820,610" fill={c} fillOpacity="0.12" strokeWidth="1.8" />
            <polygon points="460,575 600,542 740,575 680,625 520,625" fill={c} fillOpacity="0.1" strokeWidth="1.6" />
          </g>
        )}

        {atmo.act >= 4 && (
          /* ACT 4 — THE ENDING: Obsidian Spire Heart sanctum with crimson arterial veins */
          <g stroke={c} strokeLinecap="round" strokeLinejoin="round">
            {/* Concentric cardiac pulse rings */}
            <circle cx="600" cy="255" r="98" fill={c} fillOpacity="0.12" strokeWidth="2.4" />
            <circle cx="600" cy="255" r="168" fill="none" strokeWidth="1.8" strokeDasharray="16 8" opacity="0.72" />
            <circle cx="600" cy="255" r="252" fill="none" strokeWidth="1.4" opacity="0.52" />

            {/* Looming geometric Spire Heart silhouette */}
            <polygon points="600,158 666,222 642,324 600,374 558,324 534,222" fill={c} fillOpacity="0.18" strokeWidth="2.4" />
            <polygon points="600,192 636,238 600,334 564,238" fill={c} fillOpacity="0.2" strokeWidth="1.4" />

            {/* Spreading arterial vein fissures */}
            <path
              d="M552 212 L420 140 L310 175 M648 212 L780 140 L890 175 M544 282 L390 340 L260 315 M656 282 L810 340 L940 315 M580 162 L540 60 M620 162 L660 60"
              fill="none"
              strokeWidth="2"
              opacity="0.72"
            />

            {/* Jagged obsidian sanctuary shards */}
            <polygon points="64,700 132,200 214,700" fill={c} fillOpacity="0.14" strokeWidth="2.2" />
            <polygon points="184,700 238,340 296,700" fill={c} fillOpacity="0.09" strokeWidth="1.6" />
            <polygon points="986,700 1068,200 1136,700" fill={c} fillOpacity="0.14" strokeWidth="2.2" />
            <polygon points="904,700 962,340 1016,700" fill={c} fillOpacity="0.09" strokeWidth="1.6" />

            {/* Obsidian floor line */}
            <path d="M60 558 L410 538 L600 552 L790 538 L1140 558" fill="none" strokeWidth="1.8" opacity="0.65" />
          </g>
        )}
      </svg>
    </div>
  );
}
