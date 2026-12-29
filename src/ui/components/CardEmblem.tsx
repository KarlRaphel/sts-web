import type { CardView } from '../../engine/types.ts';

/**
 * Minimalist geometric card emblem rendered inside the recessed upper art frame
 * of each CardTile so cards feel like crafted physical tarot/tabletop cards
 * instead of empty text boxes.
 */
export function CardEmblem({ card, accent }: { card: CardView; accent: string }) {
  const e = card.enumName;

  // Specific iconic archetypes
  if (e.includes('LIGHTNING') || e.includes('ZAP') || e.includes('THUNDER') || e.includes('TEMPEST') || e.includes('ELECTRO')) {
    return (
      <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
        <path d="M27 3L14 18h8l-2 11 14-16h-8l1-10z" fill={accent} fillOpacity="0.26" stroke={accent} strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    );
  }
  if (e.includes('FROST') || e.includes('GLACIER') || e.includes('CHILL') || e.includes('BLIZZARD') || e.includes('COLD')) {
    return (
      <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
        <g stroke={accent} strokeWidth="1.7" strokeLinecap="round" opacity="0.88">
          <path d="M24 4v24M13.5 10l21 12M34.5 10l-21 12" />
          <circle cx="24" cy="16" r="4.5" fill={accent} fillOpacity="0.22" />
        </g>
      </svg>
    );
  }
  if (e.includes('POISON') || e.includes('VENOM') || e.includes('CATALYST') || e.includes('FLASK') || e.includes('FUMES')) {
    return (
      <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
        <path d="M24 4c-4.5 6.4-8.5 11.2-8.5 16a8.5 8.5 0 0017 0c0-4.8-4-9.6-8.5-16z" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="1.7" />
        <circle cx="21.5" cy="20" r="1.8" fill={accent} />
        <circle cx="26.5" cy="22" r="1.2" fill={accent} opacity="0.7" />
      </svg>
    );
  }
  if (e.includes('SHIV') || e.includes('DAGGER') || e.includes('BLADE') || e.includes('SLICE') || e.includes('CLOAK')) {
    return (
      <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
        <path d="M12 24L35 6l-5 15-8-2-10 5z" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M16 26l14-11" stroke={accent} strokeWidth="1.3" opacity="0.6" />
      </svg>
    );
  }
  if (e.includes('ERUPTION') || e.includes('WRATH') || e.includes('TANTRUM') || e.includes('FLAME') || e.includes('FIRE') || e.includes('IMMOLATE') || e.includes('BURN')) {
    return (
      <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
        <path d="M25 4c1 5-3 7.5-4.5 10.5-1.5 2.5-2.5 4.8-2.5 7.2 0 3.7 2.7 6.3 6 6.3 3.9 0 6.8-3 6.8-7 0-3.8-1.9-6.8-3.6-9.2-.4 2.1-1.5 3.2-2.7 3.8 1.2-3 1.3-7.6.5-11.6z" fill={accent} fillOpacity="0.25" stroke={accent} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }
  if (e.includes('CALM') || e.includes('VIGILANCE') || e.includes('MIRACLE') || e.includes('INSIGHT') || e.includes('LOTUS') || e.includes('TRANQUILITY')) {
    return (
      <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
        <path d="M24 5c4 5.5 5 11.5 0 21-5-9.5-4-15.5 0-21z" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="1.6" />
        <path d="M24 25c-6.5-2-10-6.5-11-12 5 1.5 8.5 5 11 12zm0 0c6.5-2 10-6.5 11-12-5 1.5-8.5 5-11 12z" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.4" />
      </svg>
    );
  }

  // Fallback by Card Type
  if (card.type === 'ATTACK') {
    return (
      <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
        <path d="M13 25L33 6l2 2-18 19-4-2z" fill={accent} fillOpacity="0.24" stroke={accent} strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M11 21l6 6M35 6l-6 1" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
        {card.aoe && (
          <path d="M9 11c9-4 21-4 30 0" fill="none" stroke={accent} strokeWidth="1.4" strokeDasharray="3 2.5" opacity="0.7" />
        )}
      </svg>
    );
  }
  if (card.type === 'SKILL') {
    if (card.baseBlock > 0) {
      return (
        <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
          <path d="M24 4l10 4v7.5c0 6.2-4.3 11.3-10 13-5.7-1.7-10-6.8-10-13V8l10-4z" fill={accent} fillOpacity="0.22" stroke={accent} strokeWidth="1.7" />
          <path d="M24 8v16" stroke={accent} strokeWidth="1.3" opacity="0.55" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
        <polygon points="24,4 35,16 24,28 13,16" fill={accent} fillOpacity="0.2" stroke={accent} strokeWidth="1.7" />
        <circle cx="24" cy="16" r="3.5" fill={accent} fillOpacity="0.7" />
      </svg>
    );
  }
  if (card.type === 'POWER') {
    return (
      <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
        <circle cx="24" cy="16" r="10.5" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="1.6" strokeDasharray="4 2.5" />
        <path d="M24 7l2.4 6.6L33 16l-6.6 2.4L24 25l-2.4-6.6L15 16l6.6-2.4L24 7z" fill={accent} fillOpacity="0.34" stroke={accent} strokeWidth="1.5" />
      </svg>
    );
  }
  // CURSE / STATUS
  return (
    <svg viewBox="0 0 48 32" className="w-full h-full" aria-hidden>
      <circle cx="24" cy="16" r="9.5" fill="none" stroke={accent} strokeWidth="1.6" opacity="0.7" />
      <path d="M18 10l12 12M30 10L18 22" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
