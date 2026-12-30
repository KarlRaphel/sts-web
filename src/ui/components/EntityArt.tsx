import type { CSSProperties } from 'react';
import { getMonsterArtLayers, WoodcutEntitySvg } from './AtlasArt.tsx';

export interface HeroArtProps {
  character: number;
  className?: string;
  style?: CSSProperties;
}

export interface MonsterArtProps {
  enumName: string;
  accent: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * Hand-crafted geometric woodcut portraits for all 4 playable protagonists
 * (viewBox 0 0 128 128). Every hero shares identical framing, shoulder width,
 * head center (~64, 38), and ground baseline (y=114) so they stand as a
 * cohesive set in Lobby, Battle, and Inspect views across both themes.
 *
 * 0 = Ironclad, 1 = Silent, 2 = Defect, 3 = Watcher.
 */
export function HeroArt({ character, className, style }: HeroArtProps) {
  const base = 'var(--art-entity-base, #10131c)';
  const hi = 'var(--art-hi, #fff7e6)';

  if (character === 0) {
    // Ironclad — horned demon-iron mask, heavy pauldrons, tattered crimson cape, greatsword
    const ac = '#e04843';
    const gold = '#f59e0b';
    return (
      <svg viewBox="0 0 128 128" className={className} style={style} aria-hidden="true">
        {/* Ground contact shadow & crest halo */}
        <ellipse cx="64" cy="115" rx="38" ry="6" fill={base} fillOpacity="0.45" />
        <polygon points="64,8 106,32 106,82 64,106 22,82 22,32" fill={ac} fillOpacity="0.08" stroke={ac} strokeOpacity="0.32" strokeWidth="1.2" />
        {/* Ember sparks */}
        <polygon points="22,28 25,22 28,28 25,33" fill={gold} fillOpacity="0.85" />
        <polygon points="103,46 106,41 109,46 106,50" fill={gold} fillOpacity="0.72" />
        <polygon points="18,66 20,62 22,66 20,70" fill={ac} fillOpacity="0.85" />
        {/* Forged greatsword angled behind shoulder */}
        <g strokeLinejoin="round">
          <polygon points="97,10 108,16 62,82 51,75" fill={base} stroke={gold} strokeWidth="2" />
          <polygon points="99,14 105,17 65,73 59,69" fill="#94a3b8" fillOpacity="0.58" />
          <polygon points="101,15 104,17 82,48 79,46" fill={hi} fillOpacity="0.88" />
          {/* Crossguard & hilt */}
          <polygon points="82,24 107,38 104,44 79,30" fill={gold} stroke={base} strokeWidth="1.4" />
          <polygon points="94,10 103,5 110,12 105,18" fill={ac} stroke={gold} strokeWidth="1.4" />
        </g>
        {/* Billowing tattered cape */}
        <path
          d="M28 54 L16 106 L30 98 L40 112 L52 102 L76 102 L88 112 L98 98 L112 106 L100 54 Z"
          fill={base}
          stroke={ac}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M32 58 L23 98 L33 93 L40 104 L46 66 Z M96 58 L105 98 L95 93 L88 104 L82 66 Z" fill={ac} fillOpacity="0.48" />
        {/* Armored torso & breastplate */}
        <path
          d="M36 52 L64 46 L92 52 L96 86 L80 112 H48 L32 86 Z"
          fill={base}
          stroke={ac}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Chest facet plates */}
        <polygon points="40,56 64,51 64,84 42,78" fill={ac} fillOpacity="0.62" />
        <polygon points="64,51 88,56 86,78 64,84" fill={ac} fillOpacity="0.34" />
        {/* Burning blood diamond sigil on chest */}
        <polygon points="64,59 72,68 64,77 56,68" fill={gold} stroke={base} strokeWidth="1.5" />
        <polygon points="64,62 68,68 64,74 60,68" fill={hi} fillOpacity="0.9" />
        {/* Belt & tassets */}
        <polygon points="42,80 86,80 84,88 44,88" fill={gold} fillOpacity="0.85" stroke={base} strokeWidth="1.4" />
        <polygon points="48,88 62,88 58,108 48,106" fill={ac} fillOpacity="0.52" />
        <polygon points="66,88 80,88 80,106 70,108" fill={ac} fillOpacity="0.36" />
        {/* Heavy horned pauldrons */}
        <polygon points="20,56 36,42 50,52 44,68 24,66" fill={base} stroke={ac} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="24,56 36,46 46,53 40,62 28,61" fill={ac} fillOpacity="0.68" />
        <polygon points="26,50 32,42 36,48" fill={hi} fillOpacity="0.8" />
        <polygon points="108,56 92,42 78,52 84,68 104,66" fill={base} stroke={ac} strokeWidth="2.2" strokeLinejoin="round" />
        <polygon points="104,56 92,46 82,53 88,62 100,61" fill={ac} fillOpacity="0.52" />
        <polygon points="102,50 96,42 92,48" fill={hi} fillOpacity="0.72" />
        {/* Curved demon horns */}
        <path d="M47 34 L28 24 L30 10 L42 20 L51 24 Z" fill={hi} fillOpacity="0.92" stroke={base} strokeWidth="2" strokeLinejoin="round" />
        <path d="M81 34 L100 24 L98 10 L86 20 L77 24 Z" fill={hi} fillOpacity="0.82" stroke={base} strokeWidth="2" strokeLinejoin="round" />
        {/* Iron demon war-mask */}
        <polygon points="44,24 64,15 84,24 81,46 64,56 47,46" fill={base} stroke={ac} strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points="47,26 64,18 64,52 50,44" fill={ac} fillOpacity="0.34" />
        {/* Brow ridge & center crease */}
        <path d="M46 31 L64 38 L82 31" fill="none" stroke={gold} strokeWidth="2" strokeLinejoin="round" />
        <line x1="64" y1="18" x2="64" y2="52" stroke={ac} strokeOpacity="0.55" strokeWidth="1.4" />
        {/* Glowing ember slit eyes */}
        <polygon points="49,35 60,39 51,42" fill={gold} />
        <polygon points="79,35 68,39 77,42" fill={gold} />
        <polygon points="52,37 57,39 53,40" fill={hi} />
        <polygon points="76,37 71,39 75,40" fill={hi} />
        {/* Iron jaw teeth */}
        <path d="M54 47 L58 43 L64 49 L70 43 L74 47" fill="none" stroke={hi} strokeOpacity="0.85" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    );
  }

  if (character === 1) {
    // Silent — pointed emerald hood, pale bone skull mask, crossed jade daggers, scarf
    const ac = '#24ad69';
    const bone = '#ece6d8';
    const jade = '#6ee7b7';
    return (
      <svg viewBox="0 0 128 128" className={className} style={style} aria-hidden="true">
        <ellipse cx="64" cy="115" rx="38" ry="6" fill={base} fillOpacity="0.45" />
        <polygon points="64,8 106,32 106,82 64,106 22,82 22,32" fill={ac} fillOpacity="0.08" stroke={ac} strokeOpacity="0.32" strokeWidth="1.2" />
        {/* Poison mote accents */}
        <polygon points="21,36 24,31 27,36 24,41" fill={jade} fillOpacity="0.8" />
        <polygon points="102,28 105,23 108,28 105,33" fill={jade} fillOpacity="0.7" />
        {/* Crossed twin curved jade daggers behind */}
        <g strokeLinejoin="round">
          <polygon points="14,18 32,20 100,88 94,96 24,28" fill={base} stroke={ac} strokeWidth="1.8" />
          <polygon points="18,21 30,22 50,42 44,46" fill={jade} fillOpacity="0.88" />
          <polygon points="114,18 96,20 28,88 34,96 104,28" fill={base} stroke={ac} strokeWidth="1.8" />
          <polygon points="110,21 98,22 78,42 84,46" fill={jade} fillOpacity="0.78" />
        </g>
        {/* Layered ragged hunter cloak & pointed hood */}
        <path
          d="M64 10 L90 32 L102 68 L108 106 L88 100 L76 112 L64 102 L52 112 L40 100 L20 106 L26 68 L38 32 Z"
          fill={base}
          stroke={ac}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Left/right lit cloak facets */}
        <polygon points="64,14 41,34 30,68 25,100 42,95 48,54" fill={ac} fillOpacity="0.56" />
        <polygon points="64,14 87,34 98,68 103,100 86,95 80,54" fill={ac} fillOpacity="0.28" />
        {/* Layered cowl scarf */}
        <path
          d="M36 52 L64 64 L92 52 L96 68 L64 80 L32 68 Z"
          fill={ac}
          fillOpacity="0.76"
          stroke={base}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <polygon points="40,56 64,66 64,76 36,66" fill={jade} fillOpacity="0.35" />
        {/* Strapped chest shivs */}
        <line x1="44" y1="74" x2="84" y2="96" stroke={bone} strokeOpacity="0.5" strokeWidth="2.4" />
        <polygon points="56,79 62,74 64,84" fill={jade} />
        <polygon points="67,85 73,80 75,90" fill={jade} />
        {/* Inner dark hood recess */}
        <polygon points="42,32 64,18 86,32 82,56 64,64 46,56" fill={base} stroke={ac} strokeWidth="1.5" strokeLinejoin="round" />
        {/* Stag/hunter skull brow spikes */}
        <polygon points="49,26 38,14 46,28" fill={bone} stroke={base} strokeWidth="1.2" />
        <polygon points="79,26 90,14 82,28" fill={bone} stroke={base} strokeWidth="1.2" />
        {/* Iconic pale bone skull mask */}
        <path
          d="M46 30 L64 23 L82 30 L79 49 L71 57 H57 L49 49 Z"
          fill={bone}
          stroke={base}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        {/* Mask facet shadow for woodcut depth */}
        <polygon points="64,24 81,31 78,48 70,56 64,56" fill="#9ca3af" fillOpacity="0.28" />
        {/* Piercing jade eye sockets */}
        <polygon points="50,36 61,39 58,45 50,43" fill={base} />
        <polygon points="78,36 67,39 70,45 78,43" fill={base} />
        <polygon points="53,39 58,40 56,43 53,42" fill={jade} />
        <polygon points="75,39 70,40 72,43 75,42" fill={jade} />
        {/* Nasal slit & teeth marks */}
        <polygon points="64,44 61,50 67,50" fill={base} />
        <path d="M58 53 V57 M64 53 V57 M70 53 V57" stroke={base} strokeWidth="1.5" />
      </svg>
    );
  }

  if (character === 2) {
    // Defect — cracked faceted automaton head, cyan optic core, bronze-blue chassis, 3 orbiting orbs
    const ac = '#2e86de';
    const cyan = '#38bdf8';
    const gold = '#fbbf24';
    const purple = '#a855f7';
    return (
      <svg viewBox="0 0 128 128" className={className} style={style} aria-hidden="true">
        <ellipse cx="64" cy="115" rx="38" ry="6" fill={base} fillOpacity="0.45" />
        <polygon points="64,8 106,32 106,82 64,106 22,82 22,32" fill={ac} fillOpacity="0.08" stroke={ac} strokeOpacity="0.32" strokeWidth="1.2" />
        {/* Back orbital ring */}
        <ellipse
          cx="64"
          cy="56"
          rx="48"
          ry="18"
          transform="rotate(-18 64 56)"
          fill="none"
          stroke={cyan}
          strokeOpacity="0.5"
          strokeWidth="1.4"
          strokeDasharray="6 4"
        />
        {/* Armored angular chassis & mechanical shoulders */}
        <path
          d="M32 62 L44 52 H84 L96 62 L92 92 L78 112 H50 L36 92 Z"
          fill={base}
          stroke={ac}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <polygon points="36,64 64,56 64,108 50,108 39,90" fill={ac} fillOpacity="0.58" />
        <polygon points="64,56 92,64 89,90 78,108 64,108" fill={ac} fillOpacity="0.30" />
        {/* Exposed mechanical collar & core conduit */}
        <polygon points="48,60 80,60 76,74 52,74" fill={base} stroke={cyan} strokeWidth="1.6" />
        <polygon points="64,76 74,86 64,96 54,86" fill={cyan} fillOpacity="0.36" stroke={cyan} strokeWidth="1.6" />
        <polygon points="64,80 69,86 64,92 59,86" fill={hi} fillOpacity="0.92" />
        {/* Shoulder armor vents */}
        <polygon points="22,68 38,54 46,66 36,80 22,78" fill={base} stroke={cyan} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="26,69 37,59 42,66 34,75" fill={cyan} fillOpacity="0.45" />
        <polygon points="106,68 90,54 82,66 92,80 106,78" fill={base} stroke={cyan} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="102,69 91,59 86,66 94,75" fill={cyan} fillOpacity="0.28" />
        {/* Neck pistons */}
        <rect x="54" y="48" width="6" height="10" fill={gold} fillOpacity="0.65" />
        <rect x="68" y="48" width="6" height="10" fill={gold} fillOpacity="0.5" />
        {/* Faceted octagonal automaton head */}
        <polygon
          points="48,16 80,16 92,29 89,50 78,58 50,58 39,50 36,29"
          fill={base}
          stroke={cyan}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <polygon points="49,18 64,18 64,56 51,56 41,49 38,30" fill={ac} fillOpacity="0.42" />
        {/* Signature jagged forehead crack glowing gold */}
        <path d="M74 16 L68 25 L75 29 L69 36" fill="none" stroke={gold} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Large glowing optic eye core */}
        <polygon points="64,25 76,32 76,46 64,53 52,46 52,32" fill={base} stroke={cyan} strokeWidth="2" />
        <circle cx="64" cy="39" r="9.5" fill={cyan} fillOpacity="0.34" />
        <circle cx="64" cy="39" r="5.6" fill={cyan} />
        <polygon points="61,35 65,36 62,40" fill={hi} />
        {/* 3 Orbiting elemental orbs */}
        {/* Lightning orb (top-left) */}
        <g transform="translate(20 48)">
          <circle r="9.5" fill={base} stroke={gold} strokeWidth="2" />
          <polygon points="2,-6 -4,1 1,1 -2,6 5,-1 0,-1" fill={gold} />
        </g>
        {/* Frost orb (top-right) */}
        <g transform="translate(107 38)">
          <polygon points="0,-10 9,-5 9,5 0,10 -9,5 -9,-5" fill={base} stroke={cyan} strokeWidth="2" />
          <polygon points="0,-5 5,-2.5 5,2.5 0,5 -5,2.5 -5,-2.5" fill={hi} fillOpacity="0.9" />
        </g>
        {/* Dark orb (bottom-right) */}
        <g transform="translate(102 82)">
          <circle r="8.5" fill={base} stroke={purple} strokeWidth="2" />
          <circle r="4.2" fill={purple} />
          <circle cx="-1.5" cy="-1.5" r="1.5" fill={hi} />
        </g>
      </svg>
    );
  }

  // Watcher (character === 3) — radiant lotus halo, gilded blindfold, monk mantle, crescent staff
  const ac = '#9855ea';
  const violet = '#c084fc';
  const gold = '#fbbf24';
  return (
    <svg viewBox="0 0 128 128" className={className} style={style} aria-hidden="true">
      <ellipse cx="64" cy="115" rx="38" ry="6" fill={base} fillOpacity="0.45" />
      <polygon points="64,8 106,32 106,82 64,106 22,82 22,32" fill={ac} fillOpacity="0.08" stroke={ac} strokeOpacity="0.32" strokeWidth="1.2" />
      {/* Radiant geometric lotus halo */}
      <circle cx="64" cy="40" r="32" fill={ac} fillOpacity="0.14" stroke={gold} strokeOpacity="0.72" strokeWidth="1.5" strokeDasharray="5 3" />
      <polygon points="64,3 69,16 64,22 59,16" fill={gold} />
      <polygon points="28,36 40,34 42,40 34,44" fill={gold} fillOpacity="0.8" />
      <polygon points="100,36 88,34 86,40 94,44" fill={gold} fillOpacity="0.8" />
      <polygon points="38,16 48,22 44,28 38,24" fill={violet} fillOpacity="0.7" />
      <polygon points="90,16 80,22 84,28 90,24" fill={violet} fillOpacity="0.7" />
      {/* Crescent-moon monk staff held upright on right */}
      <g strokeLinejoin="round">
        <line x1="99" y1="22" x2="95" y2="112" stroke={gold} strokeWidth="3.6" strokeLinecap="round" />
        <line x1="99" y1="22" x2="95" y2="112" stroke={base} strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
        <path d="M90 12 A11 11 0 1 1 108 22 A7.5 7.5 0 1 0 90 12 Z" fill={gold} stroke={base} strokeWidth="1.4" />
        <polygon points="99,22 103,26 99,32 95,26" fill={hi} />
      </g>
      {/* Flowing monk mantle & wide pleated sleeves */}
      <path
        d="M34 56 L64 48 L94 56 L104 94 L86 112 H42 L24 94 Z"
        fill={base}
        stroke={ac}
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <polygon points="36,58 64,51 64,110 44,110 28,92" fill={ac} fillOpacity="0.54" />
      <polygon points="64,51 92,58 100,92 84,110 64,110" fill={ac} fillOpacity="0.28" />
      {/* Gold-trimmed lotus stole & waist sash */}
      <polygon points="48,54 64,74 80,54 74,52 64,65 54,52" fill={gold} stroke={base} strokeWidth="1.3" />
      <polygon points="42,84 86,84 82,92 46,92" fill={gold} fillOpacity="0.9" stroke={base} strokeWidth="1.3" />
      <polygon points="56,92 72,92 74,112 54,112" fill={violet} fillOpacity="0.42" stroke={gold} strokeWidth="1.2" />
      {/* Raised monk collar */}
      <polygon points="44,48 54,56 74,56 84,48 80,62 64,68 48,62" fill={base} stroke={violet} strokeWidth="1.8" strokeLinejoin="round" />
      {/* Serene head & flowing hair bun */}
      <polygon points="54,16 74,16 72,26 56,26" fill={base} stroke={violet} strokeWidth="1.6" />
      <polygon points="47,26 64,18 81,26 78,48 64,56 50,48" fill={base} stroke={violet} strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="49,28 64,20 64,53 52,47" fill={ac} fillOpacity="0.34" />
      {/* Flowing blindfold sash ribbons */}
      <path d="M44 35 L20 46 L26 52 L46 42 Z" fill={hi} fillOpacity="0.88" stroke={ac} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M84 35 L108 44 L104 51 L82 42 Z" fill={hi} fillOpacity="0.78" stroke={ac} strokeWidth="1.4" strokeLinejoin="round" />
      {/* Gilded blindfold band across eyes */}
      <polygon points="45,32 64,30 83,32 82,41 64,39 46,41" fill={hi} stroke={ac} strokeWidth="1.7" strokeLinejoin="round" />
      {/* Luminous golden third-eye diamond */}
      <polygon points="64,22 69,29 64,36 59,29" fill={gold} stroke={base} strokeWidth="1.3" />
      <polygon points="64,25 66.5,29 64,33 61.5,29" fill={hi} />
    </svg>
  );
}

/**
 * Bespoke multi-layered geometric-illustrative SVG creature portraits covering
 * all 65 Slay the Spire monsters grouped into distinct iconic families.
 */
export function MonsterArt({ enumName, accent, className, style }: MonsterArtProps) {
  const monsterLayers = getMonsterArtLayers(enumName);
  if (monsterLayers && monsterLayers.length > 0) {
    return (
      <WoodcutEntitySvg
        layers={monsterLayers}
        viewBox="0 0 128 128"
        accent={accent}
        strokeWidth={1.9}
        className={className}
        style={style}
      />
    );
  }

  const e = enumName;
  const ink = 'rgba(10, 14, 22, 0.62)';

  // 1. Corrupt Heart
  if (e === 'CORRUPT_HEART') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        <circle cx="32" cy="32" r="26" fill={accent} fillOpacity="0.16" stroke={accent} strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="5 3" />
        {/* Arterial crowns & thorny veins */}
        <path d="M26 17 L23 8 M32 16 L33 6 M39 18 L44 9" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M12 24 L19 29 M52 24 L45 29 M14 44 L22 41 M50 44 L42 41" stroke="#fb7185" strokeWidth="1.4" strokeLinecap="round" opacity="0.75" />
        {/* Crystalline anatomical heart */}
        <path
          d="M32 56 L17 41 C11 33 13 20 22 17 C27 15 30 18 32 22 C34 18 38 15 43 17 C51 20 53 33 47 41 Z"
          fill={accent}
          fillOpacity="0.34"
          stroke={accent}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Inner fractured chambers */}
        <polygon points="32,25 40,34 32,48 24,34" fill={accent} fillOpacity="0.48" stroke="#fda4af" strokeWidth="1.2" />
        <path d="M32 25 V48 M24 34 H40" stroke="#ffe4e6" strokeOpacity="0.72" strokeWidth="1.1" />
        <circle cx="32" cy="34" r="3.4" fill="#fff1f2" />
      </svg>
    );
  }

  // 2. Slime Boss & Slimes
  if (e.includes('SLIME')) {
    const isBoss = e === 'SLIME_BOSS';
    const isSpike = e.includes('SPIKE');
    const isSmall = e.endsWith('_S');
    const scale = isSmall ? 'translate(6 8) scale(0.8)' : undefined;

    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        <g transform={scale}>
          {/* Crown for Slime Boss */}
          {isBoss && (
            <path d="M20 19 L23 9 L29 15 L32 7 L35 15 L41 9 L44 19 Z" fill="#fbbf24" stroke="#b45309" strokeWidth="1.4" strokeLinejoin="round" />
          )}
          {/* Spikes for Spike Slime */}
          {isSpike && (
            <path d="M16 32 L9 26 L18 25 M48 32 L55 26 L46 25 M24 20 L21 11 L29 18 M40 20 L43 11 L35 18" fill={accent} fillOpacity="0.55" stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
          )}
          {/* Translucent gelatinous dome */}
          <path
            d="M11 47 C10 30 19 18 32 18 C45 18 54 30 53 47 C53 53 44 55 32 55 C20 55 11 53 11 47 Z"
            fill={accent}
            fillOpacity="0.28"
            stroke={accent}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* Inner nucleus */}
          <ellipse cx="32" cy="41" rx="11" ry="7.5" fill={accent} fillOpacity="0.32" />
          {/* Suspended bubbles & glossy glint */}
          <circle cx="21" cy="30" r="2.6" fill="#ffffff" fillOpacity="0.55" />
          <circle cx="43" cy="37" r="2" fill={accent} fillOpacity="0.7" />
          <circle cx="24" cy="45" r="1.6" fill={accent} fillOpacity="0.75" />
          {/* Eyes */}
          <circle cx="25.5" cy="36" r={isBoss ? 3.2 : 2.5} fill={ink} />
          <circle cx="38.5" cy="36" r={isBoss ? 3.2 : 2.5} fill={ink} />
          <circle cx="24.8" cy="35.2" r="1" fill="#ffffff" />
          <circle cx="37.8" cy="35.2" r="1" fill="#ffffff" />
          {isBoss && <path d="M23 32 L28 34 M41 32 L36 34" stroke="#fbbf24" strokeWidth="1.6" strokeLinecap="round" />}
        </g>
      </svg>
    );
  }

  // 3. Hexaghost
  if (e === 'HEXAGHOST') {
    const flameAngles = [0, 60, 120, 180, 240, 300];
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="none" stroke={accent} strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="4 3" />
        {/* 6 orbiting spirit flames */}
        {flameAngles.map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const cx = 32 + Math.cos(rad) * 21;
          const cy = 32 + Math.sin(rad) * 21;
          return (
            <g key={deg} transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)})`}>
              <path d="M0 -5.5 C3 -1.5 4 1.5 0 4.8 C-4 1.5 -3 -1.5 0 -5.5 Z" fill="#38bdf8" fillOpacity="0.85" stroke="#e0f2fe" strokeWidth="0.9" />
            </g>
          );
        })}
        {/* Central spectral skull core */}
        <circle cx="32" cy="32" r="12" fill={accent} fillOpacity="0.26" stroke={accent} strokeWidth="1.8" />
        <polygon points="27,30 30,32 27,34" fill="#e0f2fe" />
        <polygon points="37,30 34,32 37,34" fill="#e0f2fe" />
        <path d="M28 38 H36" stroke="#e0f2fe" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // 4. The Guardian
  if (e === 'THE_GUARDIAN') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Defensive angular spikes */}
        <path d="M12 22 L6 16 L16 16 M52 22 L58 16 L48 16 M12 42 L6 48 L16 48 M52 42 L58 48 L48 48" fill={accent} fillOpacity="0.5" stroke={accent} strokeWidth="1.4" strokeLinejoin="round" />
        {/* Heavy hexagonal bronze body */}
        <polygon points="32,8 50,20 46,48 32,57 18,48 14,20" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="32,14 43,22 40,42 32,49 24,42 21,22" fill={ink} stroke="#fde68a" strokeOpacity="0.55" strokeWidth="1.2" />
        {/* Glowing central sentinel eye */}
        <polygon points="32,23 40,31 32,39 24,31" fill="#ef4444" fillOpacity="0.85" stroke="#fecaca" strokeWidth="1.2" />
        <circle cx="32" cy="31" r="2.6" fill="#fff1f2" />
      </svg>
    );
  }

  // 5. Bronze Automaton
  if (e === 'BRONZE_AUTOMATON') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Twin flanking bronze orbs */}
        <circle cx="10" cy="24" r="5" fill="#06b6d4" fillOpacity="0.3" stroke="#22d3ee" strokeWidth="1.3" />
        <circle cx="54" cy="24" r="5" fill="#06b6d4" fillOpacity="0.3" stroke="#22d3ee" strokeWidth="1.3" />
        {/* Crowned automaton chassis */}
        <path d="M22 10 H42 L47 22 V48 L39 56 H25 L17 48 V22 Z" fill={accent} fillOpacity="0.26" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        <path d="M17 26 H47 M22 42 H42" stroke="#fde68a" strokeOpacity="0.6" strokeWidth="1.3" />
        {/* Visor & hyperbeam chest core */}
        <rect x="23" y="17" width="18" height="5" rx="2" fill={ink} stroke="#38bdf8" strokeWidth="1.2" />
        <circle cx="32" cy="34" r="6" fill="#0ea5e9" fillOpacity="0.4" stroke="#7dd3fc" strokeWidth="1.5" />
        <circle cx="32" cy="34" r="2.5" fill="#e0f2fe" />
      </svg>
    );
  }

  // 6. The Champ
  if (e === 'THE_CHAMP') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Greatsword behind */}
        <path d="M47 9 L53 13 L23 55 L17 51 Z" fill="#e2e8f0" fillOpacity="0.22" stroke="#cbd5e1" strokeWidth="1.4" />
        {/* Crimson crest plume */}
        <path d="M26 16 C25 8 34 5 41 11 C38 14 36 16 36 19 Z" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.2" strokeLinejoin="round" />
        {/* Crowned gladiator helm */}
        <path d="M19 20 L32 14 L45 20 L44 44 L32 54 L20 44 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        {/* Crown spikes */}
        <path d="M20 20 L23 13 L28 17 L32 11 L36 17 L41 13 L44 20" fill="none" stroke="#fde047" strokeWidth="1.5" strokeLinejoin="round" />
        {/* T-visor */}
        <path d="M23 28 H41 V32 H34 V46 H30 V32 H23 Z" fill={ink} stroke="#fde68a" strokeOpacity="0.7" strokeWidth="1.1" />
        <circle cx="27.5" cy="30" r="1.4" fill="#fbbf24" />
        <circle cx="36.5" cy="30" r="1.4" fill="#fbbf24" />
      </svg>
    );
  }

  // 7. The Collector
  if (e === 'THE_COLLECTOR') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Floating torch wisps */}
        <circle cx="13" cy="24" r="3.5" fill="#4ade80" fillOpacity="0.8" />
        <circle cx="51" cy="24" r="3.5" fill="#4ade80" fillOpacity="0.8" />
        {/* Royal cloak */}
        <path d="M16 56 L22 36 H42 L48 56 Z" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="1.7" strokeLinejoin="round" />
        {/* Tall jagged horned crown */}
        <path d="M19 24 L17 9 L26 18 L32 7 L38 18 L47 9 L45 24 Z" fill="#f59e0b" fillOpacity="0.4" stroke="#fde047" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Spectral skull face */}
        <path d="M23 24 H41 L39 39 L32 43 L25 39 Z" fill={ink} stroke={accent} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="28" cy="31" r="2.2" fill="#4ade80" />
        <circle cx="36" cy="31" r="2.2" fill="#4ade80" />
      </svg>
    );
  }

  // 8. Awakened One
  if (e === 'AWAKENED_ONE') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Dark feathered wing arcs */}
        <path d="M6 34 C12 20 22 18 28 28 M58 34 C52 20 42 18 36 28" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M9 43 C15 32 23 32 27 38 M55 43 C49 32 41 32 37 38" fill="none" stroke={accent} strokeOpacity="0.65" strokeWidth="1.6" strokeLinecap="round" />
        {/* Antlered ritual crown */}
        <path d="M24 20 L17 8 M40 20 L47 8 M32 18 V7" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" />
        {/* Raven-god head & sharp beak */}
        <path d="M22 22 L32 17 L42 22 L39 42 L32 54 L25 42 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
        {/* Blazing third eye + twin eyes */}
        <polygon points="32,20 34.5,24 32,28 29.5,24" fill="#38bdf8" />
        <circle cx="27" cy="31" r="2" fill="#fbbf24" />
        <circle cx="37" cy="31" r="2" fill="#fbbf24" />
      </svg>
    );
  }

  // 9. Time Eater
  if (e === 'TIME_EATER') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Broken 12-tick pocket watch dial */}
        <circle cx="32" cy="32" r="24" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.8" strokeDasharray="7 3" />
        <circle cx="32" cy="32" r="19" fill="none" stroke="#c084fc" strokeOpacity="0.55" strokeWidth="1" />
        {/* Clock hands */}
        <path d="M32 32 L32 15 M32 32 L45 26" stroke="#fde047" strokeWidth="1.9" strokeLinecap="round" />
        {/* Hooded eldritch silhouette */}
        <path d="M20 48 C20 30 24 20 32 18 C40 20 44 30 44 48 Z" fill={ink} stroke="#a855f7" strokeWidth="1.6" strokeLinejoin="round" />
        {/* Eerie glowing eyes */}
        <circle cx="27.5" cy="31" r="2.2" fill="#38bdf8" />
        <circle cx="36.5" cy="31" r="2.2" fill="#38bdf8" />
        <path d="M26 39 Q32 43 38 39" fill="none" stroke="#c084fc" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  // 10. Donu & Deca
  if (e === 'DONU') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Golden ring torus */}
        <circle cx="32" cy="32" r="22" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="2.2" />
        <circle cx="32" cy="32" r="9" fill={ink} stroke="#fde68a" strokeWidth="1.8" />
        {/* Orbiting energy runes */}
        <path d="M32 10 V17 M32 47 V54 M10 32 H17 M47 32 H54" stroke="#fde047" strokeWidth="1.5" strokeLinecap="round" opacity="0.75" />
        <circle cx="23" cy="24" r="2.3" fill="#fffbeb" />
        <circle cx="41" cy="24" r="2.3" fill="#fffbeb" />
      </svg>
    );
  }
  if (e === 'DECA') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Faceted geometric polyhedron */}
        <polygon points="32,8 52,20 52,44 32,56 12,44 12,20" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="32,16 44,24 44,40 32,48 20,40 20,24" fill={ink} stroke="#fde68a" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M32 8 V16 M52 20 L44 24 M52 44 L44 40 M32 56 V48 M12 44 L20 40 M12 20 L20 24" stroke={accent} strokeOpacity="0.6" strokeWidth="1.2" />
        <polygon points="32,24 39,32 32,40 25,32" fill="#38bdf8" fillOpacity="0.85" />
      </svg>
    );
  }

  // 11. Cultist / Chosen / Byrd
  if (e === 'CULTIST' || e === 'CHOSEN' || e === 'BYRD') {
    const isByrd = e === 'BYRD';
    const isChosen = e === 'CHOSEN';
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {isChosen && (
          <polygon points="32,6 54,19 54,45 32,58 10,45 10,19" fill="none" stroke="#fbbf24" strokeOpacity="0.55" strokeWidth="1.3" strokeDasharray="4 3" />
        )}
        {isByrd && (
          <path d="M6 26 L22 34 L12 42 Z M58 26 L42 34 L52 42 Z" fill={accent} fillOpacity="0.34" stroke={accent} strokeWidth="1.6" strokeLinejoin="round" />
        )}
        {/* Feather crest */}
        <path d="M26 17 L23 8 M32 15 L32 6 M38 17 L41 8" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        {/* Cloak & ritual beaked mask */}
        <path d="M18 55 L23 35 H41 L46 55 Z" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M22 22 C22 14 42 14 42 22 L40 34 L32 45 L24 34 Z" fill="#e2e8f0" fillOpacity="0.86" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
        {/* Glowing cultist eyes & beak ridge */}
        <line x1="32" y1="27" x2="32" y2="44" stroke={accent} strokeWidth="1.4" />
        <circle cx="27" cy="26" r="2.2" fill="#facc15" stroke={ink} strokeWidth="1" />
        <circle cx="37" cy="26" r="2.2" fill="#facc15" stroke={ink} strokeWidth="1" />
      </svg>
    );
  }

  // 12. Jaw Worm / The Maw
  if (e === 'JAW_WORM' || e === 'THE_MAW') {
    const isMaw = e === 'THE_MAW';
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {isMaw && (
          <path d="M18 20 C11 14 10 8 15 6 M46 20 C53 14 54 8 49 6" fill="none" stroke="#fde68a" strokeWidth="2.4" strokeLinecap="round" />
        )}
        {/* Armored segmented carapace */}
        <path d="M12 46 C12 22 20 14 32 14 C44 14 52 22 52 46 L46 54 H18 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        <path d="M17 24 Q32 19 47 24 M15 32 Q32 27 49 32" fill="none" stroke="#fed7aa" strokeOpacity="0.55" strokeWidth="1.3" />
        {/* Serrated fang maw */}
        <path d="M18 39 H46 L42 50 H22 Z" fill={ink} stroke={accent} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M21 39 L24 44 L27 39 L30 45 L34 39 L37 45 L40 39 L43 44" fill="none" stroke="#fef3c7" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Eyes */}
        <circle cx="24" cy="29" r="2.2" fill="#fde047" />
        <circle cx="40" cy="29" r="2.2" fill="#fde047" />
      </svg>
    );
  }

  // 13. Louse / Shelled Parasite
  if (e === 'RED_LOUSE' || e === 'GREEN_LOUSE' || e === 'SHELLED_PARASITE') {
    const isShelled = e === 'SHELLED_PARASITE';
    const shellColor = e === 'GREEN_LOUSE' ? '#22c55e' : accent;
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Plated chitin dome */}
        <path d="M11 45 C11 23 20 14 32 14 C44 14 53 23 53 45 Z" fill={shellColor} fillOpacity="0.28" stroke={shellColor} strokeWidth="2" strokeLinejoin="round" />
        {/* Shell segment arcs */}
        <path d="M15 36 Q32 28 49 36 M19 26 Q32 20 45 26" fill="none" stroke={shellColor} strokeWidth="1.5" opacity="0.8" />
        {isShelled && (
          <path d="M32 14 L29 22 L34 26 L30 33" fill="none" stroke="#fef3c7" strokeWidth="1.4" strokeLinecap="round" />
        )}
        {/* Mandibles & lower legs */}
        <path d="M22 45 L19 53 L26 49 M42 45 L45 53 L38 49" fill="none" stroke="#fde68a" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="25" cy="40" r="2" fill="#fef08a" />
        <circle cx="39" cy="40" r="2" fill="#fef08a" />
      </svg>
    );
  }

  // 14. Fungi Beast
  if (e === 'FUNGI_BEAST') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Floating spore motes */}
        <circle cx="13" cy="18" r="2" fill="#c084fc" opacity="0.8" />
        <circle cx="51" cy="15" r="2.3" fill="#c084fc" opacity="0.8" />
        <circle cx="48" cy="27" r="1.5" fill="#fde047" opacity="0.75" />
        {/* Mushroom cap */}
        <path d="M11 33 C12 16 22 10 32 10 C42 10 52 16 53 33 Z" fill={accent} fillOpacity="0.34" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        <circle cx="23" cy="22" r="3" fill="#fef3c7" fillOpacity="0.75" />
        <circle cx="38" cy="18" r="2.5" fill="#fef3c7" fillOpacity="0.75" />
        <circle cx="44" cy="26" r="2" fill="#fef3c7" fillOpacity="0.65" />
        {/* Stalk beast body & eyes */}
        <path d="M22 33 H42 L45 53 H19 Z" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="27" cy="42" r="2.1" fill="#fde047" />
        <circle cx="37" cy="42" r="2.1" fill="#fde047" />
      </svg>
    );
  }

  // 15. Snake Plant / Snecko
  if (e === 'SNAKE_PLANT' || e === 'SNECKO') {
    const isSnecko = e === 'SNECKO';
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Sinuous body coil */}
        <path d="M18 55 C14 43 44 43 40 31 C38 25 32 23 32 16" fill="none" stroke={accent} strokeWidth="5" strokeLinecap="round" opacity="0.45" />
        <path d="M18 55 C14 43 44 43 40 31 C38 25 32 23 32 16" fill="none" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        {/* Floral hood / cobra crest */}
        <path d="M16 25 L24 12 L32 16 L40 12 L48 25 L39 33 H25 Z" fill={accent} fillOpacity="0.32" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
        {/* Hypnotic eyes */}
        <circle cx="27" cy="23" r="3" fill={isSnecko ? '#a855f7' : '#fde047'} stroke={ink} strokeWidth="1.1" />
        <circle cx="37" cy="23" r="3" fill={isSnecko ? '#a855f7' : '#fde047'} stroke={ink} strokeWidth="1.1" />
        <circle cx="27" cy="23" r="1.1" fill="#ffffff" />
        <circle cx="37" cy="23" r="1.1" fill="#ffffff" />
        {/* Forked tongue / thorns */}
        <path d="M32 33 V39 M32 39 L29 42 M32 39 L35 42" stroke="#f43f5e" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  // 16. Spire Growth / Writhing Mass
  if (e === 'SPIRE_GROWTH' || e === 'WRITHING_MASS') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Tangled thorny tendrils */}
        <path d="M12 46 C8 28 18 14 32 14 C46 14 56 28 52 46 C47 55 17 55 12 46 Z" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="1.8" />
        <path d="M10 26 C22 32 42 18 54 26 M10 42 C24 34 40 48 54 40" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        {/* Cluster of eerie eyes */}
        <circle cx="24" cy="29" r="3.4" fill={ink} stroke="#fde047" strokeWidth="1.2" />
        <circle cx="39" cy="26" r="2.8" fill={ink} stroke="#fde047" strokeWidth="1.2" />
        <circle cx="34" cy="39" r="3.8" fill={ink} stroke="#fde047" strokeWidth="1.2" />
        <circle cx="24" cy="29" r="1.2" fill="#fef08a" />
        <circle cx="39" cy="26" r="1.1" fill="#fef08a" />
        <circle cx="34" cy="39" r="1.4" fill="#fef08a" />
      </svg>
    );
  }

  // 17. Lagavulin
  if (e === 'LAGAVULIN') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Massive curved horn shell */}
        <path d="M11 45 C10 21 20 11 32 11 C44 11 54 21 53 45 L46 53 H18 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        <path d="M15 26 C9 16 14 8 22 12 M49 26 C55 16 50 8 42 12" fill="none" stroke="#fed7aa" strokeWidth="2.2" strokeLinecap="round" />
        {/* Dark shell cleft & piercing red slit eyes */}
        <path d="M21 31 H43 L40 45 H24 Z" fill={ink} stroke={accent} strokeWidth="1.4" />
        <polygon points="24,36 30,38 25,40" fill="#ef4444" />
        <polygon points="40,36 34,38 39,40" fill="#ef4444" />
      </svg>
    );
  }

  // 18. Sentry / Constructs / Spire Shield & Spear
  if (e === 'SPIRE_SHIELD') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        <path d="M32 7 L51 15 V33 C51 45 43 53 32 58 C21 53 13 45 13 33 V15 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M32 14 L44 19 V32 C44 41 39 47 32 51 C25 47 20 41 20 32 V19 Z" fill={ink} stroke="#a5f3fc" strokeOpacity="0.7" strokeWidth="1.3" />
        <polygon points="32,22 38,32 32,42 26,32" fill="#38bdf8" />
      </svg>
    );
  }
  if (e === 'SPIRE_SPEAR') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Celestial winged lance */}
        <path d="M32 6 L41 28 L32 58 L23 28 Z" fill={accent} fillOpacity="0.32" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        <path d="M12 24 L25 30 L17 38 Z M52 24 L39 30 L47 38 Z" fill={accent} fillOpacity="0.45" stroke="#a5f3fc" strokeWidth="1.4" strokeLinejoin="round" />
        <line x1="32" y1="10" x2="32" y2="54" stroke="#e0f2fe" strokeWidth="1.4" />
        <circle cx="32" cy="29" r="3" fill="#e0f2fe" />
      </svg>
    );
  }
  if (
    e === 'SENTRY' ||
    e === 'SPHERIC_GUARDIAN' ||
    e === 'BRONZE_ORB' ||
    e === 'ORB_WALKER' ||
    e === 'EXPLODER' ||
    e === 'REPULSOR' ||
    e === 'SPIKER'
  ) {
    const isSphere = e === 'SPHERIC_GUARDIAN' || e === 'BRONZE_ORB' || e === 'ORB_WALKER';
    const isSpiker = e === 'SPIKER';
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {isSphere ? (
          <>
            <ellipse cx="32" cy="32" rx="25" ry="10" transform="rotate(-22 32 32)" fill="none" stroke="#fde68a" strokeOpacity="0.65" strokeWidth="1.4" />
            <circle cx="32" cy="32" r="18" fill={accent} fillOpacity="0.26" stroke={accent} strokeWidth="2" />
            <circle cx="32" cy="32" r="8" fill={ink} stroke="#a5f3fc" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="3.5" fill="#38bdf8" />
            {e === 'ORB_WALKER' && (
              <path d="M22 48 L17 57 M42 48 L47 57" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
            )}
          </>
        ) : (
          <>
            {/* Floating geometric octahedron construct */}
            <polygon points="32,7 49,32 32,57 15,32" fill={accent} fillOpacity="0.26" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
            <line x1="15" y1="32" x2="49" y2="32" stroke="#a5f3fc" strokeOpacity="0.55" strokeWidth="1.2" />
            {isSpiker && (
              <path d="M15 32 L7 32 M49 32 L57 32 M21 18 L14 12 M43 18 L50 12 M21 46 L14 52 M43 46 L50 52" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" />
            )}
            <circle cx="32" cy="32" r="6.5" fill={ink} stroke="#7dd3fc" strokeWidth="1.4" />
            <circle cx="32" cy="32" r="3" fill={e === 'EXPLODER' ? '#f97316' : '#38bdf8'} />
          </>
        )}
      </svg>
    );
  }

  // 19. Gremlin Family
  if (e.includes('GREMLIN')) {
    const isNob = e === 'GREMLIN_NOB';
    const isWizard = e === 'GREMLIN_WIZARD';
    const isShield = e === 'SHIELD_GREMLIN';
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {isWizard && (
          <path d="M21 22 L32 6 L43 22 Z" fill="#7c3aed" fillOpacity="0.7" stroke="#c4b5fd" strokeWidth="1.5" strokeLinejoin="round" />
        )}
        {isNob && (
          <path d="M18 22 C10 15 11 8 18 7 M46 22 C54 15 53 8 46 7" fill="none" stroke="#fde68a" strokeWidth="2.6" strokeLinecap="round" />
        )}
        {/* Pointed bat-like imp ears */}
        <path d="M21 29 L8 22 L19 37 M43 29 L56 22 L45 37" fill={accent} fillOpacity="0.34" stroke={accent} strokeWidth="1.7" strokeLinejoin="round" />
        {/* Imp head */}
        <path d="M20 24 L32 19 L44 24 L42 44 L32 51 L22 44 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        {/* Glowing mischievous eyes & jagged grin */}
        <polygon points="24,31 30,33 25,35" fill="#fde047" />
        <polygon points="40,31 34,33 39,35" fill="#fde047" />
        <path d="M25 41 L28 44 L32 41 L36 44 L39 41" fill="none" stroke="#fef3c7" strokeWidth="1.4" strokeLinejoin="round" />
        {isShield && (
          <path d="M44 35 L54 38 V46 C54 51 50 54 44 56 C38 54 34 51 34 46 V38 Z" fill="#38bdf8" fillOpacity="0.45" stroke="#7dd3fc" strokeWidth="1.4" />
        )}
      </svg>
    );
  }

  // 20. Bandits, Slavers, Centurion, Mystic
  if (
    e === 'LOOTER' ||
    e === 'MUGGER' ||
    e === 'BLUE_SLAVER' ||
    e === 'RED_SLAVER' ||
    e === 'TASKMASTER' ||
    e === 'BEAR' ||
    e === 'POINTY' ||
    e === 'ROMEO' ||
    e === 'CENTURION' ||
    e === 'MYSTIC'
  ) {
    const isCenturion = e === 'CENTURION';
    const isMystic = e === 'MYSTIC';
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Weapon silhouette behind */}
        {isMystic ? (
          <path d="M48 12 V54 M43 16 Q48 10 53 16" fill="none" stroke="#4ade80" strokeWidth="1.8" strokeLinecap="round" />
        ) : (
          <path d="M46 11 L53 16 L43 34 L38 30 Z" fill="#e2e8f0" fillOpacity="0.3" stroke="#cbd5e1" strokeWidth="1.4" strokeLinejoin="round" />
        )}
        {/* Crest or hood */}
        {isCenturion && (
          <path d="M24 18 C25 9 39 9 40 18 Z" fill="#ef4444" stroke="#fca5a5" strokeWidth="1.3" />
        )}
        <path d="M18 54 L22 24 L32 14 L42 24 L46 54 Z" fill={accent} fillOpacity="0.26" stroke={accent} strokeWidth="1.9" strokeLinejoin="round" />
        {/* Bandit mask / visor */}
        <path d="M22 27 H42 L40 37 H24 Z" fill={ink} stroke="#fde68a" strokeOpacity="0.6" strokeWidth="1.2" />
        <circle cx="28" cy="32" r="2" fill={isMystic ? '#4ade80' : '#fbbf24'} />
        <circle cx="36" cy="32" r="2" fill={isMystic ? '#4ade80' : '#fbbf24'} />
      </svg>
    );
  }

  // 21. Book of Stabbing
  if (e === 'BOOK_OF_STABBING') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        {/* Floating jagged dagger piercing upward */}
        <path d="M32 6 L37 22 H27 Z" fill="#f43f5e" fillOpacity="0.85" stroke="#fecdd3" strokeWidth="1.3" strokeLinejoin="round" />
        {/* Open iron-bound grimoire */}
        <path d="M10 24 L32 30 L54 24 V50 L32 56 L10 50 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        <line x1="32" y1="30" x2="32" y2="56" stroke="#f5d0fe" strokeWidth="1.6" />
        {/* Fanged page teeth */}
        <path d="M14 28 L18 33 L22 29 L26 34 M50 28 L46 33 L42 29 L38 34" fill="none" stroke="#fef3c7" strokeWidth="1.4" strokeLinejoin="round" />
        <circle cx="22" cy="41" r="2.2" fill="#fde047" />
        <circle cx="42" cy="41" r="2.2" fill="#fde047" />
      </svg>
    );
  }

  // 22. Giant Head
  if (e === 'GIANT_HEAD') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        <path d="M17 14 L32 8 L47 14 L49 44 L40 56 H24 L15 44 Z" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        {/* Runic cracks */}
        <path d="M32 8 L30 18 L34 23" fill="none" stroke="#e9d5ff" strokeWidth="1.3" />
        {/* Monumental brow, hollow eyes & nose */}
        <path d="M19 26 H45" stroke={accent} strokeWidth="1.8" />
        <rect x="21" y="29" width="8" height="5" rx="1" fill={ink} stroke="#fde047" strokeWidth="1.1" />
        <rect x="35" y="29" width="8" height="5" rx="1" fill={ink} stroke="#fde047" strokeWidth="1.1" />
        <path d="M32 30 V43 M25 48 H39" stroke="#e9d5ff" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // 23. Dagger
  if (e === 'DAGGER') {
    return (
      <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
        <path d="M32 7 L40 34 L32 45 L24 34 Z" fill={accent} fillOpacity="0.34" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
        <line x1="32" y1="10" x2="32" y2="42" stroke="#f5d0fe" strokeWidth="1.4" />
        <path d="M21 43 H43 M32 45 V55" stroke="#fde047" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="32" cy="56" r="2.8" fill={accent} stroke="#fde047" strokeWidth="1.2" />
      </svg>
    );
  }

  // 24. Nemesis / Reptomancer / Transient / Darkling / Torch Head (Spectral fallback)
  const isNemesis = e === 'NEMESIS';
  const isTorch = e === 'TORCH_HEAD';
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
      {isNemesis && (
        /* Sweeping crescent scythe */
        <path d="M12 15 C26 7 44 10 54 22 C43 17 28 17 17 23 Z M49 18 L43 56" fill="#e2e8f0" fillOpacity="0.35" stroke="#cbd5e1" strokeWidth="1.7" strokeLinejoin="round" />
      )}
      {isTorch && (
        /* Blazing flame crown */
        <path d="M24 22 C23 14 29 12 32 7 C35 12 41 14 40 22 Z" fill="#4ade80" fillOpacity="0.75" stroke="#bbf7d0" strokeWidth="1.2" />
      )}
      {/* Hooded spectral shroud */}
      <path d="M17 54 L20 26 C21 15 43 15 44 26 L47 54 L39 49 L32 55 L25 49 Z" fill={accent} fillOpacity="0.26" stroke={accent} strokeWidth="2" strokeLinejoin="round" />
      {/* Inner void & glowing spirit eyes */}
      <ellipse cx="32" cy="31" rx="8.5" ry="10" fill={ink} stroke="#f5d0fe" strokeOpacity="0.5" strokeWidth="1.2" />
      <circle cx="28.5" cy="30" r="2.2" fill="#4ade80" />
      <circle cx="35.5" cy="30" r="2.2" fill="#4ade80" />
      {e === 'REPTOMANCER' && (
        <>
          <path d="M11 22 L15 36 L11 40 L7 36 Z" fill="#e879f9" fillOpacity="0.65" stroke="#f5d0fe" strokeWidth="1.1" />
          <path d="M53 22 L57 36 L53 40 L49 36 Z" fill="#e879f9" fillOpacity="0.65" stroke="#f5d0fe" strokeWidth="1.1" />
        </>
      )}
    </svg>
  );
}
