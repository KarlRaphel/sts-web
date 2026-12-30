import type { CardView } from '../../engine/types.ts';
import { getCardArtLayers, WoodcutCardSvg } from './AtlasArt.tsx';

/**
 * Renders the card's bespoke geometric woodcut SVG illustration from the
 * precached local atlas (`artAtlas.json`). Falls back to the 19-archetype
 * tarot emblem if an enum is missing.
 */
export function CardEmblem({ card, accent }: { card: CardView; accent: string }) {
  const e = card.enumName;
  const woodcutLayers = getCardArtLayers(e);
  if (woodcutLayers && woodcutLayers.length > 0) {
    return <WoodcutCardSvg layers={woodcutLayers} accent={accent} className="w-full h-full" />;
  }

  // Shared subtle tarot backdrop frame
  const halo = (
    <g opacity="0.26" stroke={accent} fill="none" strokeWidth="0.9">
      <path d="M10 9 L14 5 M54 9 L50 5 M10 31 L14 35 M54 31 L50 35" strokeLinecap="round" />
      <ellipse cx="32" cy="20" rx="20" ry="13.5" strokeDasharray="3 3" />
    </g>
  );

  // 1. Lightning / Zap / Thunder / Tempest / Electro
  if (
    e.includes('LIGHTNING') ||
    e.includes('ZAP') ||
    e.includes('THUNDER') ||
    e.includes('TEMPEST') ||
    e.includes('ELECTRO') ||
    e.includes('STATIC')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <circle cx="32" cy="20" r="13" fill={accent} fillOpacity="0.1" />
        <path
          d="M36 4 L19 22 H29 L26 36 L45 17 H34 Z"
          fill={accent}
          fillOpacity="0.28"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M34 8 L24 20 H31" fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.1" strokeLinecap="round" />
      </svg>
    );
  }

  // 2. Frost / Glacier / Chill / Blizzard / Cold / Coolheaded
  if (
    e.includes('FROST') ||
    e.includes('GLACIER') ||
    e.includes('CHILL') ||
    e.includes('BLIZZARD') ||
    e.includes('COLD') ||
    e.includes('COOLHEADED')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <g stroke={accent} strokeWidth="1.7" strokeLinecap="round">
          <path d="M32 5 V35 M19 12.5 L45 27.5 M45 12.5 L19 27.5" />
          <path d="M29 8 L32 11 L35 8 M29 32 L32 29 L35 32" strokeWidth="1.3" />
          <polygon points="32,13 38,16.5 38,23.5 32,27 26,23.5 26,16.5" fill={accent} fillOpacity="0.26" />
          <circle cx="32" cy="20" r="2.2" fill="#ffffff" fillOpacity="0.75" stroke="none" />
        </g>
      </svg>
    );
  }

  // 3. Dark / Darkness / Doom
  if (e.includes('DARKNESS') || e.includes('DOOM_AND_GLOOM') || e.includes('RECURSION') || e.includes('CHAOS') || e.includes('RAINBOW') || e.includes('DUALCAST') || e.includes('MULTI_CAST') || e.includes('FISSION')) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <circle cx="32" cy="20" r="11.5" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.7" />
        <ellipse cx="32" cy="20" rx="18" ry="6.5" transform="rotate(-16 32 20)" fill="none" stroke={accent} strokeWidth="1.3" />
        <circle cx="32" cy="20" r="4.8" fill={accent} fillOpacity="0.6" />
        <circle cx="30" cy="18" r="1.6" fill="#ffffff" fillOpacity="0.8" />
      </svg>
    );
  }

  // 4. Plasma / Fusion / Meteor / Hyperbeam / Turbo / Energy
  if (
    e.includes('PLASMA') ||
    e.includes('FUSION') ||
    e.includes('METEOR') ||
    e.includes('HYPERBEAM') ||
    e.includes('TURBO') ||
    e.includes('DOUBLE_ENERGY') ||
    e.includes('AGGREGATE')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <circle cx="32" cy="20" r="12" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.4" strokeDasharray="5 2.5" />
        <polygon points="32,7 36,16 46,20 36,24 32,33 28,24 18,20 28,16" fill={accent} fillOpacity="0.34" stroke={accent} strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="32" cy="20" r="3" fill="#ffffff" fillOpacity="0.8" />
      </svg>
    );
  }

  // 5. Poison / Flask / Venom / Catalyst / Fumes / Crippling / Corpse
  if (
    e.includes('POISON') ||
    e.includes('VENOM') ||
    e.includes('CATALYST') ||
    e.includes('FLASK') ||
    e.includes('FUMES') ||
    e.includes('CRIPPLING') ||
    e.includes('CORPSE_EXPLOSION')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        {/* Alchemical drop + bubbling flask */}
        <path
          d="M32 5 C26.5 12.5 22 18.5 22 24.5 A10 10 0 0 0 42 24.5 C42 18.5 37.5 12.5 32 5 Z"
          fill={accent}
          fillOpacity="0.26"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="29" cy="24.5" r="2.2" fill={accent} />
        <circle cx="35.5" cy="27" r="1.5" fill={accent} fillOpacity="0.8" />
        <path d="M27 18 C25.5 21 25.5 24 27 26.5" fill="none" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    );
  }

  // 6. Shiv / Dagger / Blade / Slice / Cloak / Skewer / Finisher
  if (
    e.includes('SHIV') ||
    e.includes('DAGGER') ||
    e.includes('BLADE') ||
    e.includes('SLICE') ||
    e.includes('CLOAK') ||
    e.includes('SKEWER') ||
    e.includes('FINISHER') ||
    e.includes('FLECHETTES') ||
    e.includes('STAB')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        {/* Twin sleek daggers */}
        <path d="M16 32 L46 7 L40 24 L29 22 Z" fill={accent} fillOpacity="0.26" stroke={accent} strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M19 34 L38 18" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M15 26 L24 35" stroke={accent} strokeWidth="1.9" strokeLinecap="round" />
        <path d="M48 16 L36 33" stroke={accent} strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" strokeDasharray="3 2" />
      </svg>
    );
  }

  // 7. Flame / Wrath / Burn / Eruption / Tantrum / Immolate / Fire / Indignation / Simmering
  if (
    e.includes('ERUPTION') ||
    e.includes('WRATH') ||
    e.includes('TANTRUM') ||
    e.includes('FLAME') ||
    e.includes('FIRE') ||
    e.includes('IMMOLATE') ||
    e.includes('BURN') ||
    e.includes('COMBUST') ||
    e.includes('SEARING') ||
    e.includes('INDIGNATION') ||
    e.includes('SIMMERING')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <path
          d="M33 4 C34.5 11 29 14.5 27 18.5 C25 22 23.5 25 23.5 28 C23.5 32.8 27.3 36 32 36 C37.2 36 41 32 41 26.8 C41 21.8 38.5 17.8 36 14.6 C35.5 17.4 34 19 32.4 19.8 C34 15.8 34.2 9.5 33 4 Z"
          fill={accent}
          fillOpacity="0.28"
          stroke={accent}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M32 21 C34.5 24 35.5 27 32 32 C28.5 27 29.5 24 32 21 Z" fill="#ffffff" fillOpacity="0.52" />
      </svg>
    );
  }

  // 8. Calm / Lotus / Miracle / Tranquility / Vigilance / Meditate / Inner Peace / Sanctity
  if (
    e.includes('CALM') ||
    e.includes('VIGILANCE') ||
    e.includes('MIRACLE') ||
    e.includes('INSIGHT') ||
    e.includes('LOTUS') ||
    e.includes('TRANQUILITY') ||
    e.includes('MEDITATE') ||
    e.includes('INNER_PEACE') ||
    e.includes('LIKE_WATER') ||
    e.includes('SANCTITY')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <path d="M32 6 C37.5 13 38.5 21 32 33 C25.5 21 26.5 13 32 6 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="1.7" />
        <path
          d="M32 32 C23.5 29.5 18.5 24 17 16.5 C24 18.5 28.5 23 32 32 Z M32 32 C40.5 29.5 45.5 24 47 16.5 C40 18.5 35.5 23 32 32 Z"
          fill={accent}
          fillOpacity="0.18"
          stroke={accent}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="18" r="2.2" fill="#ffffff" fillOpacity="0.7" />
      </svg>
    );
  }

  // 9. Divinity / Mantra / Pray / Worship / Prostrate / Devotion / Blasphemy / Brilliance / Deva / Alpha / Beta / Omega
  if (
    e.includes('PRAY') ||
    e.includes('WORSHIP') ||
    e.includes('PROSTRATE') ||
    e.includes('DEVOTION') ||
    e.includes('BLASPHEMY') ||
    e.includes('BRILLIANCE') ||
    e.includes('DEVA') ||
    e === 'ALPHA' ||
    e === 'BETA' ||
    e === 'OMEGA' ||
    e.includes('CRESCENDO') ||
    e.includes('EMPTY_MIND')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <circle cx="32" cy="20" r="11" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.4" />
        <path d="M32 4 V11 M32 29 V36 M16 20 H23 M41 20 H48" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        <polygon points="32,11 38,20 32,29 26,20" fill={accent} fillOpacity="0.4" stroke={accent} strokeWidth="1.6" />
        <circle cx="32" cy="20" r="2.3" fill="#ffffff" fillOpacity="0.82" />
      </svg>
    );
  }

  // 10. Scry / Eye / Third Eye / Foresight / Nirvana / Omniscience / Just Lucky / Evaluate
  if (
    e.includes('EYE') ||
    e.includes('FORESIGHT') ||
    e.includes('NIRVANA') ||
    e.includes('OMNISCIENCE') ||
    e.includes('EVALUATE') ||
    e.includes('PRESSURE_POINTS') ||
    e.includes('JUDGMENT')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <path d="M13 20 C20 10 44 10 51 20 C44 30 20 30 13 20 Z" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="32" cy="20" r="6" fill={accent} fillOpacity="0.34" stroke={accent} strokeWidth="1.5" />
        <circle cx="32" cy="20" r="2.4" fill="#ffffff" fillOpacity="0.85" />
      </svg>
    );
  }

  // 11. Exhaust / Ash / True Grit / Second Wind / Fiend Fire / Sever Soul / Exhume / Dark Embrace / Corruption / Recycle / Purity
  if (
    e.includes('EXHUME') ||
    e.includes('TRUE_GRIT') ||
    e.includes('SECOND_WIND') ||
    e.includes('FIEND_FIRE') ||
    e.includes('SEVER_SOUL') ||
    e.includes('CORRUPTION') ||
    e.includes('DARK_EMBRACE') ||
    e.includes('FEEL_NO_PAIN') ||
    e.includes('BURNING_PACT') ||
    e.includes('RECYCLE') ||
    e.includes('PURITY')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <polygon points="32,7 45,20 32,33 19,20" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="1.6" strokeDasharray="4 2" />
        <path d="M25 27 L39 13 M25 13 L39 27" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
        <circle cx="24" cy="10" r="1.4" fill={accent} />
        <circle cx="42" cy="11" r="1.2" fill={accent} />
        <circle cx="40" cy="30" r="1.5" fill={accent} />
      </svg>
    );
  }

  // 12. Buff / Strength / Flex / Limit Break / Inflame / Spot Weakness / Demon Form / Rage / Wish / Accuracy / Footwork
  if (
    e.includes('FLEX') ||
    e.includes('LIMIT_BREAK') ||
    e.includes('INFLAME') ||
    e.includes('SPOT_WEAKNESS') ||
    e.includes('DEMON_FORM') ||
    e.includes('RAGE') ||
    e.includes('WISH') ||
    e.includes('ACCURACY') ||
    e.includes('FOOTWORK') ||
    e.includes('RUSHDOWN') ||
    e.includes('FASTING') ||
    e.includes('DOUBLE_TAP') ||
    e.includes('BURST') ||
    e.includes('AMPLIFY')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <path d="M32 6 L43 18 H36 V33 H28 V18 H21 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M23 27 L32 18 L41 27" fill="none" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // 13. Draw / Tactics / Acrobatics / Skim / Scrawl / Battle Trance / Prepared / Seek / Gamble / Offering / Adrenaline / Vault
  if (
    e.includes('ACROBATICS') ||
    e.includes('SKIM') ||
    e.includes('SCRAWL') ||
    e.includes('TRANCE') ||
    e.includes('PREPARED') ||
    e.includes('SEEK') ||
    e.includes('GAMBLE') ||
    e.includes('OFFERING') ||
    e.includes('ADRENALINE') ||
    e.includes('VAULT') ||
    e.includes('STRATEGY') ||
    e.includes('HOLOGRAM') ||
    e.includes('EXPERTISE') ||
    e.includes('NIGHTMARE')
  ) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        {/* Fanned arcane cards */}
        <rect x="20" y="10" width="13" height="20" rx="2" transform="rotate(-14 26 20)" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.4" />
        <rect x="31" y="10" width="13" height="20" rx="2" transform="rotate(14 38 20)" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.4" />
        <rect x="25.5" y="8.5" width="13" height="22" rx="2" fill={accent} fillOpacity="0.3" stroke={accent} strokeWidth="1.7" />
        <polygon points="32,15 35,19.5 32,24 29,19.5" fill="#ffffff" fillOpacity="0.7" />
      </svg>
    );
  }

  // 14 & 15. Attack (AOE vs Single)
  if (card.type === 'ATTACK') {
    if (card.aoe) {
      return (
        <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
          {halo}
          {/* Sweeping crescent shockwave + crossed twin blades */}
          <path d="M12 24 C22 10 42 10 52 24" fill="none" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M16 29 C25 18 39 18 48 29" fill="none" stroke={accent} strokeOpacity="0.55" strokeWidth="1.3" strokeDasharray="3 2.5" strokeLinecap="round" />
          <path d="M21 33 L43 9 M43 33 L21 9" stroke={accent} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="32" cy="21" r="2.6" fill="#ffffff" fillOpacity="0.8" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        {/* Forged greatsword + slash glint */}
        <path d="M19 32 L44 7 L47 10 L23 34 L18 33 Z" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M16 26 L25 35" stroke={accent} strokeWidth="2.1" strokeLinecap="round" />
        <path d="M24 27 L43 9" stroke="#ffffff" strokeOpacity="0.65" strokeWidth="1.1" strokeLinecap="round" />
        {card.hits > 1 && (
          <path d="M14 14 L24 9 M40 31 L50 26" stroke={accent} strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" />
        )}
      </svg>
    );
  }

  // 16. Block / Defense Skill
  if (card.type === 'SKILL' && (card.baseBlock > 0 || e === 'ENTRENCH' || e === 'APPARITION')) {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        {/* Layered kite shield with rivets & chevron */}
        <path
          d="M32 5 L45 10.5 V19.5 C45 27.2 39.5 33.4 32 35.8 C24.5 33.4 19 27.2 19 19.5 V10.5 Z"
          fill={accent}
          fillOpacity="0.24"
          stroke={accent}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M32 10 V31 M24 17 L32 23 L40 17" fill="none" stroke="#ffffff" strokeOpacity="0.62" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="23.5" cy="13" r="1.1" fill={accent} />
        <circle cx="40.5" cy="13" r="1.1" fill={accent} />
      </svg>
    );
  }

  // 17. Power — Radiant astrolabe star
  if (card.type === 'POWER') {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <circle cx="32" cy="20" r="13" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.5" strokeDasharray="5 2.5" />
        <path
          d="M32 6 L35.2 16.2 L45.5 20 L35.2 23.8 L32 34 L28.8 23.8 L18.5 20 L28.8 16.2 Z"
          fill={accent}
          fillOpacity="0.34"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="20" r="2.6" fill="#ffffff" fillOpacity="0.82" />
      </svg>
    );
  }

  // 18. Status — Fractured iron hexagonal seal
  if (card.type === 'STATUS') {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <polygon points="32,6 45,13 45,27 32,34 19,27 19,13" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M29 10 L33 17 L28 22 L34 30" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // 19. Curse — Thorned abyssal eye
  if (card.type === 'CURSE') {
    return (
      <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
        {halo}
        <path d="M14 20 C21 10 43 10 50 20 C43 30 21 30 14 20 Z" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="1.8" />
        <path d="M32 13 V27" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M14 14 L19 17 M50 14 L45 17 M14 26 L19 23 M50 26 L45 23" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    );
  }

  // Fallback Tactics Skill — Arcane diamond compass
  return (
    <svg viewBox="0 0 64 40" className="w-full h-full" aria-hidden="true">
      {halo}
      <polygon points="32,6 46,20 32,34 18,20" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
      <polygon points="32,12 39,20 32,28 25,20" fill={accent} fillOpacity="0.34" stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.1" />
      <circle cx="32" cy="20" r="2.4" fill="#ffffff" fillOpacity="0.85" />
    </svg>
  );
}
