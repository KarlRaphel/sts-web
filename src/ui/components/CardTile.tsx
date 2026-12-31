import { useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react';
import {
  extractKeywordsFromText,
  formatCardDescPlain,
  formatCardDescSegments,
  getCardRarityZh,
  getCardTypeZh,
  getCardZh,
} from '../../data/zh/index.ts';
import type { CardView, HandCardView } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { getCardVisualTheme, RARITY_META } from '../theme/cardTheme.ts';
import { CardEmblem } from './CardEmblem.tsx';
import { CoinIcon } from './Icons.tsx';

export interface CardTileProps {
  card: CardView | HandCardView;
  selected?: boolean;
  picked?: boolean;
  disabled?: boolean;
  price?: number;
  onSale?: boolean;
  targetSlot?: number;
  size?: 'hand' | 'grid' | 'compact';
  fanRotate?: number;
  fanOffsetY?: number;
  dealDelay?: number;
  animateDeal?: boolean;
  discarding?: boolean;
  onClick?: () => void;
  onHoverChange?: (hovered: boolean) => void;
}

type CardCssVars = CSSProperties & {
  '--card-y'?: string;
  '--card-rot'?: string;
  '--card-scale'?: number;
  '--deal-delay'?: string;
  '--card-accent'?: string;
};

export function CardTile({
  card,
  selected = false,
  picked = false,
  disabled = false,
  price,
  onSale = false,
  targetSlot,
  size = 'grid',
  fanRotate = 0,
  fanOffsetY = 0,
  dealDelay = 0,
  animateDeal = false,
  discarding = false,
  onClick,
  onHoverChange,
}: CardTileProps) {
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
  // One-shot deal-in gate: only fires once on initial mount when animateDeal=true,
  // then clears immediately on animationEnd so the card can NEVER replay deal-in twice.
  const [dealAnimActive, setDealAnimActive] = useState<boolean>(animateDeal);
  const zh = getCardZh(card.enumName, card.upgraded);
  const segments = formatCardDescSegments(card, targetSlot);
  const theme = getCardVisualTheme(card);
  const rarityMeta = RARITY_META[card.rarity] ?? {
    color: '#9e978b',
    label: getCardRarityZh(card.rarity),
  };

  const isHand = 'costForTurn' in card;
  const displayCost = isHand ? card.costForTurn : card.cost;
  const costStr = card.xCost ? 'X' : displayCost < 0 ? '—' : String(displayCost);
  const costColor =
    isHand && !card.xCost && displayCost >= 0 && displayCost < card.cost
      ? '#4ade80'
      : isHand && !card.xCost && displayCost > card.cost
        ? '#fb7185'
        : '#ffffff';

  const flags: string[] = [];
  if (card.innate) flags.push('固有');
  if (card.retain) flags.push('保留');
  if (card.ethereal) flags.push('虚无');
  if (card.exhaust) flags.push('消耗');

  const sizeStyle: CSSProperties =
    size === 'hand'
      ? {
          width: 'var(--hand-card-w)',
          height: 'var(--hand-card-h)',
        }
      : size === 'compact'
        ? {
            width: '100%',
            height: 'clamp(146px, calc(15.6 * var(--u)), 186px)',
          }
        : {
            width: '100%',
            height: 'clamp(174px, calc(19.2 * var(--u)), 234px)',
          };

  const artHeight =
    size === 'hand'
      ? 'var(--hand-art-h)'
      : size === 'compact'
        ? 'clamp(28px, calc(3.2 * var(--u)), 40px)'
        : 'clamp(36px, calc(4.4 * var(--u)), 54px)';

  const openInspect = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
    const plain = formatCardDescPlain(card, targetSlot);
    const kws = extractKeywordsFromText(`${plain} ${flags.join(' ')}`);
    const colorTag =
      theme.colorZh === theme.className ? theme.className : `${theme.className}（${theme.colorZh}）`;
    setInspectInfo({
      title: zh.name,
      subtitle: `${colorTag} · ${getCardTypeZh(card.type)} · ${rarityMeta.label} · 耗能 ${costStr}`,
      body: plain || '无特殊效果。',
      keywords: kws,
    });
  };

  const cardStyle: CardCssVars = {
    ...sizeStyle,
    '--card-y': `${selected ? -14 : picked ? -6 : fanOffsetY}px`,
    '--card-rot': `${selected ? 0 : fanRotate}deg`,
    '--card-scale': selected ? 1.06 : 1,
    '--deal-delay': `${Math.round(dealDelay * 1000)}ms`,
    '--card-accent': theme.accent,
    padding: 'clamp(4px, calc(0.45 * var(--u)), 7px)',
    gap: 'clamp(3px, calc(0.32 * var(--u)), 5px)',
    background: selected ? 'var(--card-bg-hover)' : 'var(--card-bg)',
    border: selected
      ? '2px solid var(--accent-bright)'
      : picked
        ? '2px solid var(--buff)'
        : card.upgraded
          ? `1.5px solid color-mix(in srgb, ${theme.accent} 78%, #6ee7b7 22%)`
          : `1.5px solid ${theme.border}`,
    boxShadow: selected
      ? 'var(--shadow-card-lifted)'
      : card.upgraded
        ? `var(--shadow-card), 0 0 14px color-mix(in srgb, ${theme.accent} 34%, transparent), inset 0 0 0 1px color-mix(in srgb, ${theme.accent} 38%, transparent)`
        : 'var(--shadow-card)',
    opacity: disabled ? 0.56 : 1,
    zIndex: selected ? 20 : 1,
    transformOrigin: 'center bottom',
  };

  const animClass = discarding ? 'card-discarding' : dealAnimActive ? 'card-deal-in' : '';
  const fxClass = card.upgraded
    ? 'card-upgraded-aura'
    : card.rarity === 'RARE' || card.type === 'POWER'
      ? 'card-rare-foil'
      : '';

  return (
    <button
      type="button"
      data-selected={selected ? 'true' : undefined}
      disabled={disabled && !onClick}
      onClick={onClick}
      onAnimationEnd={() => {
        if (dealAnimActive) setDealAnimActive(false);
      }}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
      className={`sts-card card-surface-grain group relative flex flex-col rounded-[clamp(9px,calc(0.95*var(--u)),14px)] text-left cursor-pointer ${
        size === 'hand' ? 'shrink-0' : ''
      } ${animClass} ${fxClass}`}
      style={cardStyle}
    >
      {/* Subtle diagonal foil / upgrade shimmer overlay clipped cleanly to card frame */}
      {(card.upgraded || card.rarity === 'RARE' || card.type === 'POWER') && (
        <div
          className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-[2]"
          aria-hidden
        >
          <span
            className={card.upgraded ? 'card-upgrade-sheen' : 'card-rare-sheen'}
            style={{
              background: `linear-gradient(108deg, transparent 15%, color-mix(in srgb, ${theme.accent} 22%, rgba(255,255,255,0.38)) 50%, transparent 85%)`,
            }}
          />
        </div>
      )}
      {/* Inner metallic hairline bezel */}
      <div
        className="pointer-events-none absolute inset-[2px] rounded-[clamp(7px,calc(0.78*var(--u)),12px)]"
        style={{ border: '1px solid rgba(255, 248, 232, 0.08)' }}
      />

      {/* Overlapping Sculpted Energy Medallion (Top-Left) */}
      <span
        className="tabular-nums absolute -top-[5px] -left-[5px] z-10 inline-flex items-center justify-center rounded-full font-mono font-extrabold leading-none"
        style={{
          width: 'clamp(24px, calc(2.7 * var(--u)), 32px)',
          height: 'clamp(24px, calc(2.7 * var(--u)), 32px)',
          fontSize: 'clamp(12px, calc(1.32 * var(--u)), 16px)',
          background: `radial-gradient(circle at 32% 26%, color-mix(in srgb, ${theme.accent} 92%, #ffffff 18%), color-mix(in srgb, ${theme.accent} 44%, #121318 62%) 88%)`,
          border: '1.5px solid rgba(255, 246, 224, 0.65)',
          color: costColor,
          boxShadow: '0 3px 8px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(255, 255, 255, 0.45)',
        }}
      >
        {costStr}
      </span>

      {/* ZONE 1: Rigid Header Band (Card Name + ? Inspect) */}
      <div
        className="relative flex shrink-0 items-center justify-between gap-0.5 rounded-[clamp(5px,calc(0.55*var(--u)),8px)] pr-0.5"
        style={{
          height: 'clamp(24px, calc(2.4 * var(--u)), 30px)',
          paddingLeft: 'clamp(19px, calc(2.3 * var(--u)), 28px)',
          background: theme.headerBg,
          borderBottom: `1px solid color-mix(in srgb, ${theme.accent} 28%, transparent)`,
        }}
      >
        <span
          className="font-bold leading-none truncate"
          style={{
            fontSize: 'var(--text-card-title)',
            color: card.upgraded ? 'var(--buff)' : 'var(--ink)',
          }}
          title={zh.name}
        >
          {zh.name}
        </span>

        <span
          role="button"
          tabIndex={0}
          aria-label={`查看${zh.name}详情`}
          onClick={openInspect}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openInspect(e);
            }
          }}
          className="inline-flex min-w-[17px] min-h-[17px] w-[17px] h-[17px] items-center justify-center rounded-full font-mono font-bold shrink-0 opacity-65 hover:opacity-100"
          style={{
            fontSize: '10.5px',
            background: 'var(--card-well)',
            color: 'var(--ink-soft)',
            border: '1px solid var(--glass-border)',
          }}
        >
          ?
        </span>
      </div>

      {/* ZONE 2: Pure Recessed Woodcut Art Frame (functional/elemental palette isolated from class frame) */}
      <div
        className="relative flex shrink-0 items-center justify-center rounded-[clamp(5px,calc(0.55*var(--u)),8px)] overflow-hidden"
        style={{
          height: artHeight,
          background: 'var(--art-plate-bg)',
          border: '1px solid color-mix(in srgb, var(--glass-border-strong) 82%, transparent)',
          boxShadow: 'inset 0 1px 6px rgba(0, 0, 0, 0.48)',
        }}
      >
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{
            background: theme.artBg,
          }}
        >
          <CardEmblem card={card} accent={theme.artAccent} />
        </div>
        {onSale && (
          <span
            className="pointer-events-none absolute top-1 right-1 z-10 rounded px-1.5 py-[1px] font-bold leading-none shadow"
            style={{
              fontSize: '9.5px',
              background: '#e5484d',
              color: '#ffffff',
              border: '1px solid rgba(255,255,255,0.4)',
            }}
          >
            特价
          </span>
        )}
      </div>

      {/* ZONE 3: Flexible Rule Text Well */}
      <div
        className="flex flex-1 min-h-0 items-center justify-center rounded-[clamp(5px,calc(0.55*var(--u)),8px)] px-1.5 py-0.5 text-center overflow-hidden"
        style={{ background: 'var(--card-well)' }}
      >
        <div
          className="w-full"
          style={{
            fontSize: size === 'compact' ? 'var(--text-micro)' : 'var(--text-caption)',
            lineHeight: size === 'hand' ? 1.24 : 1.35,
            color: 'var(--ink)',
            display: '-webkit-box',
            WebkitLineClamp: size === 'compact' ? 3 : 4,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {segments.map((seg, idx) => (
            <span
              key={idx}
              className={seg.tone && seg.tone !== 'normal' ? 'tabular-nums font-bold' : undefined}
              style={
                seg.tone === 'buff'
                  ? { color: 'var(--buff)' }
                  : seg.tone === 'debuff'
                    ? { color: 'var(--debuff)' }
                    : undefined
              }
            >
              {seg.text}
            </span>
          ))}
        </div>
      </div>

      {/* ZONE 4: Fixed Bottom Metadata Rail (Type+Rarity Capsule on Left, Traits/Price/Picked on Right) */}
      <div
        className="flex shrink-0 items-center justify-between gap-0.5 px-0.5 pt-0.5"
        style={{
          height: 'clamp(19px, calc(2.15 * var(--u)), 25px)',
          borderTop: '1px solid var(--glass-border)',
        }}
      >
        {/* Left: Official Card Type + Rarity Border/Dot Capsule */}
        <span
          className="inline-flex shrink-0 items-center gap-1 rounded-full px-1 py-[1px] font-semibold leading-none whitespace-nowrap"
          style={{
            fontSize: 'var(--text-micro)',
            background: 'var(--glass-bg-strong)',
            border: `1px solid color-mix(in srgb, ${rarityMeta.color} 68%, var(--glass-border))`,
            color: card.rarity === 'RARE' ? '#facc15' : card.rarity === 'UNCOMMON' ? '#7dd3fc' : 'var(--ink-soft)',
          }}
          title={`${theme.className} · ${theme.typeLabel} · ${rarityMeta.label}`}
        >
          <span
            className="inline-block rounded-full shrink-0"
            style={{ width: '4.5px', height: '4.5px', background: rarityMeta.color }}
          />
          {theme.typeLabel}
        </span>

        {/* Right: Shop price OR Picked badge OR Trait tags */}
        <div className="flex items-center justify-end gap-0.5 min-w-0">
          {price !== undefined ? (
            <span
              className="tabular-nums inline-flex items-center gap-0.5 font-mono font-bold leading-none"
              style={{ fontSize: 'var(--text-caption)', color: onSale ? '#fb7185' : 'var(--gold)' }}
            >
              <CoinIcon style={{ width: '13px', height: '13px', flexShrink: 0 }} />
              {price}
            </span>
          ) : picked ? (
            <span
              className="rounded-full px-1.5 py-[1px] font-bold leading-none text-white"
              style={{ fontSize: 'var(--text-micro)', background: 'var(--buff)' }}
            >
              已选
            </span>
          ) : flags.length > 0 ? (
            <>
              {flags.slice(0, size === 'hand' ? 1 : 2).map((flag) => (
                <span
                  key={flag}
                  className="rounded px-1 py-[1px] font-semibold leading-none whitespace-nowrap shrink-0"
                  style={{
                    fontSize: 'var(--text-micro)',
                    background: theme.accentSoft,
                    border: `1px solid color-mix(in srgb, ${theme.accent} 42%, transparent)`,
                    color: 'var(--ink)',
                  }}
                >
                  {flag}
                </span>
              ))}
              {flags.length > (size === 'hand' ? 1 : 2) && (
                <span
                  className="tabular-nums font-mono font-semibold leading-none shrink-0"
                  style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
                >
                  +{flags.length - (size === 'hand' ? 1 : 2)}
                </span>
              )}
            </>
          ) : null}
        </div>
      </div>
    </button>
  );
}
