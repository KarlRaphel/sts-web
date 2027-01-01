import { useState, type CSSProperties, type KeyboardEvent, type MouseEvent } from 'react';
import {
  extractKeywordsFromText,
  formatCardDescPlain,
  formatCardDescSegments,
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
  const [dealAnimActive, setDealAnimActive] = useState<boolean>(animateDeal);
  const zh = getCardZh(card.enumName, card.upgraded);
  const segments = formatCardDescSegments(card, targetSlot);
  const theme = getCardVisualTheme(card);
  const rarityMeta = RARITY_META[card.rarity] ?? RARITY_META.COMMON;

  const isHand = 'costForTurn' in card;
  const displayCost = isHand ? card.costForTurn : card.cost;
  const showCostOrb = card.xCost || displayCost >= 0;
  const costStr = card.xCost ? 'X' : displayCost < 0 ? '—' : String(displayCost);
  const costColor =
    isHand && !card.xCost && displayCost >= 0 && displayCost < card.cost
      ? '#68f782'
      : isHand && !card.xCost && displayCost > card.cost
        ? '#ff7575'
        : '#fffcf2';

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
            height: 'clamp(150px, calc(16.2 * var(--u)), 192px)',
          }
        : {
            width: '100%',
            height: 'clamp(178px, calc(19.6 * var(--u)), 240px)',
          };

  const artHeight =
    size === 'hand'
      ? 'var(--hand-art-h)'
      : size === 'compact'
        ? 'clamp(36px, calc(4.0 * var(--u)), 48px)'
        : 'clamp(46px, calc(5.4 * var(--u)), 68px)';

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

  const isPlayableGlow = size === 'hand' && !disabled && !selected && !discarding;

  const cardStyle: CardCssVars = {
    ...sizeStyle,
    '--card-y': `${selected ? -24 : picked ? -8 : fanOffsetY}px`,
    '--card-rot': `${selected ? 0 : fanRotate}deg`,
    '--card-scale': selected ? 1.12 : 1,
    '--deal-delay': `${Math.round(dealDelay * 1000)}ms`,
    '--card-accent': theme.accent,
    padding: 'clamp(4px, calc(0.42 * var(--u)), 6px)',
    background: theme.frameBg,
    border: selected
      ? '2px solid #fce38a'
      : picked
        ? '2px solid #68ec7e'
        : isPlayableGlow
          ? '1.5px solid #63d8ff'
          : `1.5px solid ${theme.frameBorder}`,
    boxShadow: selected
      ? 'var(--shadow-card-lifted)'
      : isPlayableGlow
        ? 'var(--shadow-card), var(--shadow-card-playable)'
        : 'var(--shadow-card)',
    opacity: disabled ? 0.62 : 1,
    filter: disabled && size === 'hand' ? 'saturate(0.72) brightness(0.84)' : undefined,
    zIndex: selected ? 26 : 1,
    transformOrigin: 'center bottom',
  };

  const animClass = discarding ? 'card-discarding' : dealAnimActive ? 'card-deal-in' : '';
  const sizeClass = size === 'hand' ? 'sts-card-hand shrink-0' : 'sts-card-grid';

  // Signature STS portrait silhouette per card type
  const isPower = card.type === 'POWER';
  const isAttack = card.type === 'ATTACK';

  return (
    <div className={`relative flex flex-col items-center ${size === 'hand' ? 'shrink-0' : 'w-full'}`}>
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
        className={`sts-card ${sizeClass} group relative flex flex-col rounded-[clamp(8px,calc(0.85*var(--u)),12px)] text-left cursor-pointer ${animClass}`}
        style={cardStyle}
      >
        {/* Subtle engraved dark inner rim (gives authentic wooden/parchment-metal card slab thickness) */}
        <div
          className="pointer-events-none absolute inset-[2px] rounded-[clamp(6px,calc(0.7*var(--u)),10px)]"
          style={{
            border: '1px solid rgba(255, 245, 220, 0.16)',
            boxShadow: 'inset 0 0 12px rgba(0, 0, 0, 0.45)',
          }}
        />

        {/* Foil / Upgrade sheen */}
        {(card.upgraded || card.rarity === 'RARE') && (
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden z-[2]"
            aria-hidden
          >
            <span
              className={card.upgraded ? 'card-upgrade-sheen' : 'card-rare-sheen'}
              style={{
                background:
                  card.rarity === 'RARE'
                    ? 'linear-gradient(108deg, transparent 15%, rgba(255, 232, 145, 0.42) 50%, transparent 85%)'
                    : 'linear-gradient(108deg, transparent 15%, rgba(120, 255, 165, 0.36) 50%, transparent 85%)',
              }}
            />
          </div>
        )}

        {/* Protruding Top-Left Class Energy Medallion Orb */}
        {showCostOrb && (
          <span
            className="sts-stroke-strong tabular-nums absolute -top-[7px] -left-[7px] z-20 inline-flex items-center justify-center rounded-full font-mono font-extrabold leading-none text-center"
            style={{
              width: 'clamp(25px, calc(2.75 * var(--u)), 34px)',
              height: 'clamp(25px, calc(2.75 * var(--u)), 34px)',
              fontSize: 'clamp(13px, calc(1.38 * var(--u)), 17px)',
              background: theme.orbBg,
              border: `2px solid ${theme.orbRim}`,
              color: costColor,
              boxShadow:
                '0 3px 8px rgba(0, 0, 0, 0.52), inset 0 1px 2px rgba(255, 255, 255, 0.45)',
            }}
          >
            {costStr}
          </span>
        )}

        {/* ZONE 1: Authentic STS Rarity-Colored Top Title Ribbon Banner */}
        <div
          className="relative z-10 flex shrink-0 items-center justify-center rounded-[4px] mx-[-1px] mt-[1px]"
          style={{
            height: 'clamp(22px, calc(2.45 * var(--u)), 30px)',
            paddingLeft: showCostOrb ? 'clamp(15px, calc(1.7 * var(--u)), 21px)' : '6px',
            paddingRight: showCostOrb ? 'clamp(15px, calc(1.7 * var(--u)), 21px)' : '6px',
            background: rarityMeta.bannerBg,
            borderTop: `1.5px solid ${rarityMeta.bannerBorder}`,
            borderBottom: '1.5px solid rgba(10, 10, 12, 0.72)',
            boxShadow: '0 2px 5px rgba(0, 0, 0, 0.5)',
          }}
        >
          {/* Rare golden crown notch */}
          {card.rarity === 'RARE' && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-[4px] left-1/2 -translate-x-1/2"
              style={{
                width: '18px',
                height: '4px',
                background: 'linear-gradient(180deg, #fff1b8, #d49a28)',
                clipPath: 'polygon(15% 100%, 35% 0%, 50% 55%, 65% 0%, 85% 100%)',
              }}
            />
          )}
          <span
            className="sts-stroke font-serif font-extrabold leading-normal py-[2px] px-[3px] truncate text-center"
            style={{
              fontSize: 'var(--text-card-title)',
              color: card.upgraded ? '#76f786' : '#fffaf0',
            }}
            title={zh.name}
          >
            {zh.name}
          </span>
        </div>

        {/* ZONE 2: Framed Woodcut Portrait Window + Straddling Type Ribbon */}
        <div className="relative z-[5] shrink-0 mx-[2px] mt-[3px]">
          <div
            className="relative flex items-center justify-center overflow-hidden"
            style={{
              height: artHeight,
              background: 'var(--art-plate-bg)',
              borderRadius: isPower ? '50%' : isAttack ? '4px' : '7px',
              width: isPower ? '76%' : '100%',
              margin: isPower ? '0 auto' : undefined,
              border: `2px solid ${rarityMeta.portraitRim}`,
              boxShadow: 'inset 0 2px 8px rgba(0, 0, 0, 0.68), 0 2px 4px rgba(0, 0, 0, 0.36)',
            }}
          >
            <div
              className="relative w-full h-full flex items-center justify-center"
              style={{ background: theme.artBg }}
            >
              <CardEmblem card={card} accent={theme.artAccent} />
            </div>
          </div>

          {/* Iconic STS Centered Type Ribbon straddling bottom edge of art frame */}
          <div
            className="pointer-events-none absolute left-1/2 -bottom-[7px] -translate-x-1/2 z-10 flex items-center justify-center rounded-full px-2.5 py-[1px]"
            style={{
              background: rarityMeta.typePillBg,
              border: `1px solid ${rarityMeta.bannerBorder}`,
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.65)',
            }}
          >
            <span
              className="sts-stroke font-serif font-bold leading-tight whitespace-nowrap"
              style={{
                fontSize: 'clamp(8.5px, calc(0.84 * var(--u)), 10.5px)',
                color: '#f5efe2',
              }}
            >
              {theme.typeLabel}
            </span>
          </div>

          {/* Tilted Red Sale Stamp in Shop */}
          {onSale && (
            <span
              className="sts-stroke pointer-events-none absolute -top-1 -right-1 z-20 rotate-[12deg] rounded px-1.5 py-[1px] font-extrabold leading-none shadow-md"
              style={{
                fontSize: '9.5px',
                background: 'linear-gradient(180deg, #ef4444, #b91c1c)',
                color: '#fff8eb',
                border: '1px solid #fecaca',
              }}
            >
              5折特价
            </span>
          )}
        </div>

        {/* ZONE 3: Recessed Dark Description Text Well */}
        <div
          className="relative z-[4] flex flex-1 min-h-0 flex-col items-center justify-center rounded-[5px] mx-[2px] mt-[8px] mb-[1px] px-1.5 py-1 text-center overflow-hidden"
          style={{
            background: theme.textWellBg,
            border: '1px solid rgba(0, 0, 0, 0.55)',
            boxShadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.52)',
          }}
        >
          <div
            className="w-full"
            style={{
              fontSize: size === 'compact' ? 'var(--text-micro)' : 'var(--text-caption)',
              lineHeight: size === 'hand' ? 1.24 : 1.32,
              color: '#f5efe2',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.88)',
              display: '-webkit-box',
              WebkitLineClamp: size === 'compact' ? 3 : 4,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {segments.map((seg, idx) => (
              <span
                key={idx}
                className={seg.tone && seg.tone !== 'normal' ? 'tabular-nums font-extrabold' : undefined}
                style={
                  seg.tone === 'buff'
                    ? { color: '#76f786' }
                    : seg.tone === 'debuff'
                      ? { color: '#ff7b7b' }
                      : undefined
                }
              >
                {seg.text}
              </span>
            ))}
          </div>

          {/* Quiet trait tag strip if innate/retain/ethereal/exhaust */}
          {flags.length > 0 && size !== 'compact' && (
            <div className="mt-0.5 flex flex-wrap items-center justify-center gap-1">
              {flags.slice(0, 2).map((flag) => (
                <span
                  key={flag}
                  className="rounded px-1 py-[0.5px] font-bold leading-none"
                  style={{
                    fontSize: '8.5px',
                    background: 'rgba(246, 201, 76, 0.16)',
                    color: '#f6d879',
                    border: '1px solid rgba(246, 201, 76, 0.32)',
                  }}
                >
                  {flag}
                </span>
              ))}
            </div>
          )}

          {/* Picked checkmark badge */}
          {picked && (
            <span
              className="absolute top-0.5 right-1 rounded-full px-1.5 py-[1px] font-bold leading-none"
              style={{
                fontSize: '9px',
                background: '#22c55e',
                color: '#08180e',
              }}
            >
              ✓ 已选
            </span>
          )}

          {/* Quiet corner ? inspect trigger */}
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
            className="absolute bottom-[2px] right-[2px] inline-flex w-[15px] h-[15px] items-center justify-center rounded-full font-mono font-bold opacity-45 group-hover:opacity-95 transition-opacity"
            style={{
              fontSize: '9.5px',
              background: 'rgba(0, 0, 0, 0.52)',
              color: '#e6dec8',
              border: '1px solid rgba(255, 248, 224, 0.25)',
            }}
          >
            ?
          </span>
        </div>
      </button>

      {/* Authentic STS Shop Price Tag floating directly beneath the card */}
      {price !== undefined && (
        <div
          className="sts-stroke mt-1 inline-flex items-center gap-1 font-mono font-extrabold leading-none"
          style={{
            fontSize: 'var(--text-body)',
            color: onSale ? '#ff6b6b' : '#f6c94c',
          }}
        >
          <CoinIcon style={{ width: '14px', height: '14px', flexShrink: 0 }} />
          <span className="tabular-nums">{price}</span>
        </div>
      )}
    </div>
  );
}
