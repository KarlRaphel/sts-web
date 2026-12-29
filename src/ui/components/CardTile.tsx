import { motion } from 'motion/react';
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
import { CardEmblem } from './CardEmblem.tsx';

const COLOR_ACCENT: Record<string, string> = {
  RED: '#dc3b3e',
  GREEN: '#24ad69',
  BLUE: '#2e86de',
  PURPLE: '#9855ea',
  COLORLESS: '#8e8a81',
  CURSE: '#785a82',
};

const RARITY_COLOR: Record<string, string> = {
  BASIC: '#9e978b',
  COMMON: '#b9b2a5',
  UNCOMMON: '#38bdf8',
  RARE: '#eab308',
  SPECIAL: '#c084fc',
  CURSE: '#be123c',
};

export interface CardTileProps {
  card: CardView | HandCardView;
  selected?: boolean;
  picked?: boolean;
  disabled?: boolean;
  price?: number;
  targetSlot?: number;
  size?: 'hand' | 'grid' | 'compact';
  fanRotate?: number;
  fanOffsetY?: number;
  dealDelay?: number;
  discarding?: boolean;
  onClick?: () => void;
  onHoverChange?: (hovered: boolean) => void;
}

export function CardTile({
  card,
  selected = false,
  picked = false,
  disabled = false,
  price,
  targetSlot,
  size = 'grid',
  fanRotate = 0,
  fanOffsetY = 0,
  dealDelay = 0,
  discarding = false,
  onClick,
  onHoverChange,
}: CardTileProps) {
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
  const zh = getCardZh(card.enumName, card.upgraded);
  const segments = formatCardDescSegments(card, targetSlot);
  const accent = COLOR_ACCENT[card.color] ?? '#8e8a81';
  const rarityColor = RARITY_COLOR[card.rarity] ?? '#9e978b';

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

  const handBoxStyle =
    size === 'hand'
      ? {
          width: 'clamp(96px, calc(12.6 * var(--u)), 176px)',
          height: 'clamp(134px, calc(18.8 * var(--u)), 256px)',
        }
      : undefined;

  const sizeClass =
    size === 'hand'
      ? 'shrink-0'
      : size === 'compact'
        ? 'w-full min-h-[calc(11.4*var(--u))]'
        : 'w-full min-h-[calc(16.2*var(--u))]';

  const openInspect = (e: React.MouseEvent) => {
    e.stopPropagation();
    const plain = formatCardDescPlain(card, targetSlot);
    const kws = extractKeywordsFromText(`${plain} ${flags.join(' ')}`);
    setInspectInfo({
      title: zh.name,
      subtitle: `${getCardTypeZh(card.type)} · ${getCardRarityZh(card.rarity)} · 耗能 ${costStr}`,
      body: plain || '无特殊效果。',
      keywords: kws,
    });
  };

  // Determine entrance / exit / resting transform for hand cards
  const initialAnim =
    size === 'hand'
      ? { x: -120, y: 42, scale: 0.78, opacity: 0, rotate: -10 }
      : { opacity: 0, scale: 0.96, y: 6 };

  const targetAnim = discarding
    ? { x: 160, y: 48, scale: 0.7, opacity: 0, rotate: 14 }
    : {
        x: 0,
        y: selected ? -14 : picked ? -6 : fanOffsetY,
        scale: selected ? 1.06 : 1,
        opacity: disabled ? 0.56 : 1,
        rotate: selected ? 0 : fanRotate,
      };

  return (
    <motion.button
      type="button"
      layout={size !== 'hand'}
      disabled={disabled && !onClick}
      onClick={onClick}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
      initial={initialAnim}
      animate={targetAnim}
      exit={
        size === 'hand'
          ? { y: -36, scale: 0.86, opacity: 0, transition: { duration: 0.16, ease: [0.23, 1, 0.32, 1] } }
          : { opacity: 0, scale: 0.95, transition: { duration: 0.14 } }
      }
      transition={{
        type: 'spring',
        stiffness: discarding ? 280 : 380,
        damping: discarding ? 26 : 28,
        delay: discarding ? 0 : dealDelay,
      }}
      className={`pressable group relative flex flex-col justify-between rounded-[calc(0.95*var(--u))] text-left cursor-pointer ${sizeClass}`}
      style={{
        ...handBoxStyle,
        padding: 'calc(0.55 * var(--u))',
        background: selected ? 'var(--card-bg-hover)' : 'var(--card-bg)',
        border: selected
          ? '2px solid var(--accent-bright)'
          : picked
            ? '2px solid var(--buff)'
            : `1px solid color-mix(in srgb, ${accent} 42%, var(--glass-border))`,
        boxShadow: selected ? 'var(--shadow-card-lifted)' : 'var(--shadow-card)',
        zIndex: selected ? 20 : 1,
        transformOrigin: 'center bottom',
      }}
    >
      {/* Inner metallic hairline bezel */}
      <div
        className="pointer-events-none absolute inset-[2px] rounded-[calc(0.8*var(--u))]"
        style={{ border: '1px solid rgba(255, 248, 232, 0.07)' }}
      />

      {/* Overlapping Energy Medallion (Top-Left) */}
      <span
        className="tabular-nums absolute -top-[calc(0.42*var(--u))] -left-[calc(0.38*var(--u))] z-10 inline-flex items-center justify-center rounded-full font-mono font-extrabold leading-none shadow-md"
        style={{
          width: 'calc(2.35 * var(--u))',
          height: 'calc(2.35 * var(--u))',
          fontSize: 'calc(1.18 * var(--u))',
          background: `radial-gradient(circle at 32% 28%, ${accent}, #18171c 90%)`,
          border: '1.5px solid rgba(255, 246, 224, 0.55)',
          color: costColor,
          boxShadow: `0 3px 8px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.4)`,
        }}
      >
        {costStr}
      </span>

      {/* Top Ribbon: Card Name + ? Inspector */}
      <div
        className="flex items-center justify-between gap-[calc(0.25*var(--u))] pl-[calc(1.95*var(--u))] pr-[calc(0.15*var(--u))]"
        style={{ minHeight: 'calc(1.9 * var(--u))' }}
      >
        <span
          className="font-bold leading-tight truncate"
          style={{
            fontSize: size === 'compact' ? 'calc(1.0 * var(--u))' : 'calc(1.1 * var(--u))',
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
            if (e.key === 'Enter' || e.key === ' ') openInspect(e as unknown as React.MouseEvent);
          }}
          className="inline-flex items-center justify-center rounded-full font-mono shrink-0 opacity-60 hover:opacity-100"
          style={{
            width: 'calc(1.5 * var(--u))',
            height: 'calc(1.5 * var(--u))',
            fontSize: 'calc(0.8 * var(--u))',
            background: 'var(--card-well)',
            color: 'var(--ink-soft)',
          }}
        >
          ?
        </span>
      </div>

      {/* Recessed Geometric Artwork Frame */}
      <div
        className="relative mt-[calc(0.35*var(--u))] flex items-center justify-center rounded-[calc(0.55*var(--u))] overflow-hidden shrink-0"
        style={{
          height: size === 'compact' ? 'calc(2.8 * var(--u))' : 'calc(4.3 * var(--u))',
          background: `radial-gradient(circle at 50% 45%, color-mix(in srgb, ${accent} 24%, transparent), var(--card-well) 82%)`,
          border: `1px solid color-mix(in srgb, ${accent} 28%, var(--glass-border))`,
        }}
      >
        <div style={{ width: 'calc(4.8 * var(--u))', height: 'calc(3.2 * var(--u))' }}>
          <CardEmblem card={card} accent={accent} />
        </div>

        {/* Type + Rarity Capsule anchored cleanly at bottom-center of art window */}
        <span
          className="absolute bottom-[calc(0.2*var(--u))] inline-flex items-center gap-[calc(0.25*var(--u))] rounded-full px-[calc(0.5*var(--u))] py-[1px] font-semibold leading-none"
          style={{
            fontSize: 'calc(0.74 * var(--u))',
            background: 'var(--glass-bg-strong)',
            border: `1px solid color-mix(in srgb, ${rarityColor} 55%, var(--glass-border))`,
            color: 'var(--ink-soft)',
          }}
        >
          <span
            className="inline-block rounded-full"
            style={{ width: 'calc(0.4 * var(--u))', height: 'calc(0.4 * var(--u))', background: rarityColor }}
          />
          {getCardTypeZh(card.type)}
        </span>
      </div>

      {/* Lower Rule Text Well */}
      <div
        className="mt-[calc(0.4*var(--u))] flex flex-1 flex-col items-center justify-center rounded-[calc(0.55*var(--u))] px-[calc(0.45*var(--u))] py-[calc(0.35*var(--u))] text-center overflow-hidden"
        style={{ background: 'var(--card-well)' }}
      >
        <div
          className="leading-[1.35] w-full"
          style={{
            fontSize: size === 'compact' ? 'calc(0.84 * var(--u))' : 'calc(0.9 * var(--u))',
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
              className={seg.tone && seg.tone !== 'normal' ? 'tabular-nums font-bold font-mono' : undefined}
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

      {/* Footer Strip: Keywords / Price / Picked */}
      {(flags.length > 0 || price !== undefined || picked) && (
        <div className="mt-[calc(0.35*var(--u))] flex items-center justify-between gap-[calc(0.25*var(--u))]">
          <div className="flex flex-wrap gap-[calc(0.22*var(--u))]">
            {flags.slice(0, 2).map((f) => (
              <span
                key={f}
                className="rounded-[calc(0.3*var(--u))] px-[calc(0.38*var(--u))] py-[1px] font-semibold leading-tight"
                style={{
                  fontSize: 'calc(0.72 * var(--u))',
                  background: 'color-mix(in srgb, var(--accent) 16%, transparent)',
                  border: '1px solid color-mix(in srgb, var(--accent) 35%, transparent)',
                  color: 'var(--accent-bright)',
                }}
              >
                {f}
              </span>
            ))}
          </div>
          {price !== undefined && (
            <span
              className="tabular-nums font-mono font-bold"
              style={{ fontSize: 'calc(0.96 * var(--u))', color: 'var(--gold)' }}
            >
              {price}G
            </span>
          )}
          {picked && (
            <span
              className="rounded-full px-[calc(0.48*var(--u))] py-[1px] font-bold text-white"
              style={{ fontSize: 'calc(0.74 * var(--u))', background: 'var(--buff)' }}
            >
              已选
            </span>
          )}
        </div>
      )}
    </motion.button>
  );
}
