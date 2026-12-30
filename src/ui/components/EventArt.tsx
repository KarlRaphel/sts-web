/**
 * Hand-crafted geometric woodcut event illustrations (viewBox 0 0 220 160).
 * Categorizes Neow + all 56 STS1 events into 12 evocative thematic scenes
 * using semantic theme tokens so both dark & light modes stay crisp.
 */

type EventScene =
  | 'neow'
  | 'forge'
  | 'shrine'
  | 'merchant'
  | 'tome'
  | 'slime'
  | 'ghost'
  | 'chest'
  | 'wheel'
  | 'serpent'
  | 'portal'
  | 'mystery';

function resolveEventScene(eventKey: string): { scene: EventScene; accent: string; tag: string } {
  const k = eventKey.toLowerCase();
  if (k === 'neow') return { scene: 'neow', accent: '#38bdf8', tag: '复活之母' };
  if (k.includes('blacksmith') || k.includes('forge') || k.includes('anvil') || k.includes('upgrade')) {
    return { scene: 'forge', accent: '#ea580c', tag: '锻造奇遇' };
  }
  if (k.includes('shrine') || k.includes('altar') || k.includes('fountain') || k.includes('bonfire') || k.includes('cleric') || k.includes('temple') || k.includes('golden_wing')) {
    return { scene: 'shrine', accent: '#eab308', tag: '圣坛遗迹' };
  }
  if (k.includes('tome') || k.includes('library') || k.includes('sensory') || k.includes('writing') || k.includes('basics') || k.includes('note') || k.includes('duplicator')) {
    return { scene: 'tome', accent: '#a855f7', tag: '秘典古卷' };
  }
  if (k.includes('slime') || k.includes('goop') || k.includes('ooze') || k.includes('mushroom') || k.includes('mushrooms')) {
    return { scene: 'slime', accent: '#22c55e', tag: '异变沼泽' };
  }
  if (k.includes('ghost') || k.includes('vamp') || k.includes('bandit') || k.includes('skull') || k.includes('face_trader') || k.includes('mask') || k.includes('dead_adventurer')) {
    return { scene: 'ghost', accent: '#c026d3', tag: '暗影异客' };
  }
  if (k.includes('idol') || k.includes('chest') || k.includes('mausoleum') || k.includes('tomb') || k.includes('relic')) {
    return { scene: 'chest', accent: '#f59e0b', tag: '秘宝机关' };
  }
  if (k.includes('wheel') || k.includes('colosseum') || k.includes('joust') || k.includes('match')) {
    return { scene: 'wheel', accent: '#e04843', tag: '命运博弈' };
  }
  if (k.includes('serpent') || k.includes('snecko') || k.includes('nest') || k.includes('winding') || k.includes('spire_heart')) {
    return { scene: 'serpent', accent: '#10b981', tag: '诡秘异兽' };
  }
  if (k.includes('portal') || k.includes('mind_bloom') || k.includes('falling') || k.includes('moai') || k.includes('transmogrifier')) {
    return { scene: 'portal', accent: '#06b6d4', tag: '异界裂隙' };
  }
  if (k.includes('beggar') || k.includes('addict') || k.includes('designer') || k.includes('woman') || k.includes('merchant') || k.includes('nloth')) {
    return { scene: 'merchant', accent: '#dfa343', tag: '高塔行商' };
  }
  return { scene: 'mystery', accent: '#dfa343', tag: '未知奇遇' };
}

export function EventArt({ eventKey, className }: { eventKey: string; className?: string }) {
  const { scene, accent, tag } = resolveEventScene(eventKey);
  const base = 'var(--art-entity-base, #10131c)';
  const hi = 'var(--art-hi, #fff7e6)';

  return (
    <div
      className={`relative overflow-hidden rounded-xl ${className ?? ''}`}
      style={{
        background: `radial-gradient(ellipse at 50% 42%, color-mix(in srgb, ${accent} 26%, #171a26), #0d0f16 84%)`,
        border: `1px solid color-mix(in srgb, ${accent} 44%, var(--glass-border))`,
        boxShadow: 'inset 0 2px 10px rgba(0, 0, 0, 0.45)',
      }}
    >
      <svg viewBox="0 0 220 160" className="w-full h-full block" aria-hidden="true">
        {/* Subtle woodcut border frame */}
        <rect x="6" y="6" width="208" height="148" rx="6" fill="none" stroke={accent} strokeOpacity="0.28" strokeWidth="1" />
        <path d="M12 18 L18 12 M208 18 L202 12 M12 142 L18 148 M208 142 L202 148" stroke={accent} strokeOpacity="0.5" strokeWidth="1.2" />

        {scene === 'neow' && (
          <g strokeLinejoin="round">
            {/* Deep spire mist & moon */}
            <circle cx="110" cy="48" r="36" fill={accent} fillOpacity="0.14" stroke={accent} strokeOpacity="0.35" strokeDasharray="4 3" />
            {/* Ancient whale silhouette */}
            <path d="M24 128 L46 72 L78 44 L142 44 L174 72 L196 128 L168 142 H52 Z" fill={base} stroke={accent} strokeWidth="2.2" />
            <path d="M48 76 L78 52 H142 L172 76 L154 118 H66 Z" fill={accent} fillOpacity="0.26" />
            {/* Six glowing ancient eyes */}
            <polygon points="74,78 86,82 76,88" fill={hi} />
            <polygon points="146,78 134,82 144,88" fill={hi} />
            <polygon points="64,94 74,97 66,102" fill={accent} />
            <polygon points="156,94 146,97 154,102" fill={accent} />
            <polygon points="82,66 90,69 84,73" fill={accent} fillOpacity="0.85" />
            <polygon points="138,66 130,69 136,73" fill={accent} fillOpacity="0.85" />
            {/* Crown fin & ripples */}
            <polygon points="110,20 120,44 100,44" fill={accent} fillOpacity="0.65" stroke={hi} strokeWidth="1.2" />
            <path d="M28 136 L192 136 M48 144 L172 144" stroke={accent} strokeOpacity="0.55" strokeWidth="1.4" />
          </g>
        )}

        {scene === 'forge' && (
          <g strokeLinejoin="round">
            {/* Rising forge flames */}
            <polygon points="110,16 134,58 122,56 144,92 76,92 98,56 86,58" fill={accent} fillOpacity="0.34" stroke={accent} strokeWidth="1.8" />
            <polygon points="110,32 124,66 96,66" fill={hi} fillOpacity="0.85" />
            {/* Heavy iron anvil */}
            <path d="M46 96 H174 L154 114 H136 L146 138 H74 L84 114 H66 Z" fill={base} stroke={accent} strokeWidth="2.2" />
            <polygon points="56,98 164,98 150,110 70,110" fill={accent} fillOpacity="0.55" />
            {/* Hammer & sparks */}
            <path d="M138 42 L176 74 M126 52 L148 32 L158 42 L136 62 Z" fill={base} stroke={hi} strokeWidth="1.8" />
            <polygon points="62,48 66,42 70,48 66,54" fill={hi} />
            <polygon points="164,34 167,29 170,34 167,39" fill={accent} />
          </g>
        )}

        {scene === 'shrine' && (
          <g strokeLinejoin="round">
            {/* Sunburst rays */}
            <path d="M110 14 V38 M66 26 L82 46 M154 26 L138 46 M44 64 L68 72 M176 64 L152 72" stroke={accent} strokeOpacity="0.55" strokeWidth="1.6" />
            {/* Pointed gothic shrine arch */}
            <path d="M52 142 V72 L110 24 L168 72 V142 Z" fill={base} stroke={accent} strokeWidth="2.2" />
            <path d="M68 140 V78 L110 42 L152 78 V140 Z" fill={accent} fillOpacity="0.22" />
            {/* Sacred chalice / floating crystal */}
            <polygon points="110,56 124,78 110,100 96,78" fill={accent} fillOpacity="0.78" stroke={hi} strokeWidth="1.6" />
            <polygon points="110,64 117,78 110,92 103,78" fill={hi} fillOpacity="0.9" />
            {/* Stepped stone altar */}
            <polygon points="74,116 146,116 154,142 66,142" fill={base} stroke={accent} strokeWidth="1.8" />
            <line x1="80" y1="126" x2="140" y2="126" stroke={hi} strokeOpacity="0.55" strokeWidth="1.2" />
          </g>
        )}

        {scene === 'tome' && (
          <g strokeLinejoin="round">
            {/* Arcane runic orbit */}
            <circle cx="110" cy="80" r="52" fill={accent} fillOpacity="0.12" stroke={accent} strokeOpacity="0.45" strokeDasharray="6 4" />
            {/* Open floating grimoire */}
            <path d="M44 54 L110 68 L176 54 V118 L110 132 L44 118 Z" fill={base} stroke={accent} strokeWidth="2.2" />
            <polygon points="50,60 108,72 108,124 50,112" fill={accent} fillOpacity="0.34" />
            <polygon points="170,60 112,72 112,124 170,112" fill={accent} fillOpacity="0.22" />
            <line x1="110" y1="68" x2="110" y2="132" stroke={hi} strokeWidth="1.8" />
            {/* Floating arcane eye above pages */}
            <path d="M84 40 L110 24 L136 40 L110 56 Z" fill={base} stroke={hi} strokeWidth="1.6" />
            <circle cx="110" cy="40" r="6" fill={accent} />
            <circle cx="110" cy="40" r="2.5" fill={hi} />
          </g>
        )}

        {scene === 'slime' && (
          <g strokeLinejoin="round">
            {/* Bubbling toxic pool */}
            <path d="M22 126 Q110 108 198 126 L206 146 H14 Z" fill={accent} fillOpacity="0.34" stroke={accent} strokeWidth="1.8" />
            {/* Rising slime dome */}
            <path d="M56 122 L64 76 L92 52 L128 52 L156 76 L164 122 Z" fill={base} stroke={accent} strokeWidth="2.2" />
            <path d="M66 118 L72 80 L96 60 H124 L148 80 L154 118 Z" fill={accent} fillOpacity="0.52" />
            {/* Suspended glowing relics/bubbles */}
            <polygon points="110,74 122,86 110,98 98,86" fill={hi} fillOpacity="0.88" />
            <circle cx="72" cy="42" r="8" fill={accent} fillOpacity="0.45" stroke={hi} strokeWidth="1.2" />
            <circle cx="150" cy="36" r="10" fill={accent} fillOpacity="0.35" stroke={accent} strokeWidth="1.4" />
            <circle cx="136" cy="108" r="5" fill={hi} fillOpacity="0.7" />
          </g>
        )}

        {scene === 'ghost' && (
          <g strokeLinejoin="round">
            {/* Three spectral cloaked masks */}
            <path d="M36 138 L46 72 L66 56 L86 72 L94 138 Z" fill={base} stroke={accent} strokeWidth="1.8" opacity="0.82" />
            <path d="M126 138 L134 72 L154 56 L174 72 L184 138 Z" fill={base} stroke={accent} strokeWidth="1.8" opacity="0.82" />
            <path d="M74 144 L86 58 L110 34 L134 58 L146 144 Z" fill={base} stroke={hi} strokeWidth="2.2" />
            <polygon points="94,64 110,50 126,64 122,90 110,98 98,90" fill={accent} fillOpacity="0.62" stroke={hi} strokeWidth="1.4" />
            {/* Piercing spirit eyes */}
            <polygon points="100,72 107,75 101,79" fill={hi} />
            <polygon points="120,72 113,75 119,79" fill={hi} />
            <circle cx="62" cy="80" r="2.6" fill={hi} />
            <circle cx="72" cy="80" r="2.6" fill={hi} />
            <circle cx="148" cy="80" r="2.6" fill={hi} />
            <circle cx="158" cy="80" r="2.6" fill={hi} />
          </g>
        )}

        {scene === 'chest' && (
          <g strokeLinejoin="round">
            {/* Radiant golden beam */}
            <polygon points="78,18 142,18 164,110 56,110" fill={accent} fillOpacity="0.16" />
            {/* Pedestal & idol/chest */}
            <polygon points="56,74 164,74 156,134 64,134" fill={base} stroke={accent} strokeWidth="2.2" />
            <polygon points="52,60 110,44 168,60 164,76 56,76" fill={accent} fillOpacity="0.6" stroke={hi} strokeWidth="1.6" />
            <rect x="98" y="68" width="24" height="22" rx="3" fill={hi} stroke={base} strokeWidth="1.6" />
            <polygon points="110,20 118,34 110,42 102,34" fill={hi} />
          </g>
        )}

        {scene === 'wheel' && (
          <g strokeLinejoin="round">
            {/* Ornate fortune wheel */}
            <circle cx="110" cy="84" r="54" fill={base} stroke={accent} strokeWidth="2.6" />
            <circle cx="110" cy="84" r="42" fill={accent} fillOpacity="0.22" stroke={hi} strokeOpacity="0.5" strokeWidth="1.2" />
            <path d="M110 30 V138 M56 84 H164 M72 46 L148 122 M148 46 L72 122" stroke={accent} strokeWidth="1.6" />
            <circle cx="110" cy="84" r="14" fill={base} stroke={hi} strokeWidth="2" />
            <polygon points="110,76 116,84 110,92 104,84" fill={hi} />
            {/* Top pointer */}
            <polygon points="100,14 120,14 110,34" fill={hi} stroke={accent} strokeWidth="1.8" />
          </g>
        )}

        {scene === 'serpent' && (
          <g strokeLinejoin="round">
            {/* Coiled obsidian serpent */}
            <path d="M46 138 L66 108 L152 108 L174 138 Z" fill={base} stroke={accent} strokeWidth="2" />
            <path d="M62 108 L80 62 L110 32 L140 62 L158 108 Z" fill={base} stroke={accent} strokeWidth="2.2" />
            <polygon points="82,66 110,40 138,66 124,94 96,94" fill={accent} fillOpacity="0.48" />
            {/* Hypnotic eyes & fangs */}
            <polygon points="94,64 104,68 96,74" fill={hi} />
            <polygon points="126,64 116,68 124,74" fill={hi} />
            <path d="M110 94 V108 M110 108 L104 116 M110 108 L116 116" stroke="#f43f5e" strokeWidth="1.8" />
          </g>
        )}

        {scene === 'portal' && (
          <g strokeLinejoin="round">
            {/* Concentric jagged astral portal */}
            <polygon points="110,16 168,48 168,112 110,144 52,112 52,48" fill={base} stroke={accent} strokeWidth="2.2" />
            <polygon points="110,30 154,56 154,104 110,130 66,104 66,56" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="1.6" />
            <polygon points="110,46 138,64 138,96 110,114 82,96 82,64" fill={accent} fillOpacity="0.52" stroke={hi} strokeWidth="1.5" />
            <polygon points="110,64 122,80 110,96 98,80" fill={hi} />
          </g>
        )}

        {scene === 'merchant' && (
          <g strokeLinejoin="round">
            {/* Hooded spire traveler + lantern */}
            <path d="M58 142 L74 62 L110 34 L146 62 L162 142 Z" fill={base} stroke={accent} strokeWidth="2.2" />
            <polygon points="78,66 110,44 142,66 134,136 86,136" fill={accent} fillOpacity="0.34" />
            <polygon points="94,58 110,48 126,58 120,82 100,82" fill={base} stroke={hi} strokeWidth="1.5" />
            <circle cx="104" cy="68" r="2.5" fill={hi} />
            <circle cx="116" cy="68" r="2.5" fill={hi} />
            {/* Hanging lantern */}
            <line x1="168" y1="22" x2="168" y2="54" stroke={accent} strokeWidth="1.6" />
            <polygon points="156,54 180,54 176,84 160,84" fill={accent} fillOpacity="0.65" stroke={hi} strokeWidth="1.5" />
            <circle cx="168" cy="69" r="5" fill={hi} />
          </g>
        )}

        {scene === 'mystery' && (
          <g strokeLinejoin="round">
            {/* Twin moons & stepped obsidian spire */}
            <circle cx="62" cy="44" r="16" fill={accent} fillOpacity="0.32" stroke={hi} strokeWidth="1.4" />
            <circle cx="166" cy="38" r="9" fill={accent} fillOpacity="0.45" />
            <polygon points="110,18 124,62 136,68 144,110 162,144 58,144 76,110 84,68 96,62" fill={base} stroke={accent} strokeWidth="2.2" />
            <polygon points="110,28 119,64 134,140 86,140 101,64" fill={accent} fillOpacity="0.38" />
            <polygon points="110,82 118,96 110,110 102,96" fill={hi} />
          </g>
        )}
      </svg>

      {/* Subtle corner thematic badge */}
      <span
        className="pointer-events-none absolute bottom-2 right-2 rounded-full px-2 py-0.5 font-semibold"
        style={{
          fontSize: '10px',
          background: 'rgba(10, 12, 18, 0.72)',
          border: `1px solid color-mix(in srgb, ${accent} 52%, transparent)`,
          color: '#f4efe3',
        }}
      >
        {tag}
      </span>
    </div>
  );
}
