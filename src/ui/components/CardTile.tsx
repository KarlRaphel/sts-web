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

const COLOR_ACCENT: Record<string, string> = {
  RED: '#d9383a',
  GREEN: '#1fa463',
  BLUE: '#2578e5',
  PURPLE: '#8b4be0',
  COLORLESS: '#64748b',
  CURSE: '#5b4b63',
};

const RARITY_COLOR: Record<string, string> = {
  BASIC: '#94a3b8',
  COMMON: '#cbd5e1',
  UNCOMMON: '#38bdf8',
  RARE: '#f59e0b',
  SPECIAL: '#a78bfa',
  CURSE: '#9f1239',
};

interface CardTileProps {
  card: CardView | HandCardView;
  selected?: boolean;
  picked?: boolean;
  disabled?: boolean;
  price?: number;
  targetSlot?: number;
  size?: 'hand' | 'grid' | 'compact';
  onClick?: () => void;
}

export function CardTile({
  card,
  selected = false,
  picked = false,
  disabled = false,
  price,
  targetSlot,
  size = 'grid',
  onClick,
}: CardTileProps) {
  const setInspectInfo = useGameStore((s) => s.setInspectInfo);
  const zh = getCardZh(card.enumName, card.upgraded);
  const segments = formatCardDescSegments(card, targetSlot);
  const accent = COLOR_ACCENT[card.color] ?? '#64748b';
  const rarityColor = RARITY_COLOR[card.rarity] ?? '#94a3b8';

  const isHand = 'costForTurn' in card;
  const displayCost = isHand ? card.costForTurn : card.cost;
  const costStr = card.xCost ? 'X' : displayCost < 0 ? '—' : String(displayCost);
  const costColor =
    isHand && !card.xCost && displayCost >= 0 && displayCost < card.cost
      ? 'var(--buff)'
      : isHand && !card.xCost && displayCost > card.cost
        ? 'var(--debuff)'
        : 'var(--ink)';

  const flags: string[] = [];
  if (card.innate) flags.push('固有');
  if (card.retain) flags.push('保留');
  if (card.ethereal) flags.push('虚无');
  if (card.exhaust) flags.push('消耗');

  const sizeClass =
    size === 'hand'
      ? 'p-[calc(0.85*var(--u))] shrink-0'
      : size === 'compact'
        ? 'w-full min-h-[calc(10*var(--u))] p-[calc(0.75*var(--u))]'
        : 'w-full min-h-[calc(14.5*var(--u))] p-[calc(0.95*var(--u))]';

  const handBoxStyle =
    size === 'hand'
      ? {
          width: 'clamp(96px, calc(13.2 * var(--u)), 184px)',
          height: 'clamp(132px, calc(19.2 * var(--u)), 260px)',
        }
      : undefined;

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

  return (
    <motion.button
      type="button"
      layout
      disabled={disabled && !onClick}
      onClick={onClick}
      animate={{
        y: selected ? -7 : picked ? -4 : 0,
        scale: selected ? 1.03 : 1,
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={`group relative flex flex-col justify-between rounded-[0.9cqw] text-left transition-colors cursor-pointer ${sizeClass}`}
      style={{
        ...handBoxStyle,
        background: selected ? 'var(--card-bg-hover)' : 'var(--card-bg)',
        border: selected
          ? `2px solid var(--accent)`
          : picked
            ? `2px solid var(--buff)`
            : `1px solid var(--glass-border)`,
        boxShadow: selected ? '0 10px 26px rgba(224, 159, 62, 0.28)' : 'var(--shadow-card)',
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {/* Top class color bar */}
      <div
        className="absolute inset-x-0 top-0 h-[0.42cqh] rounded-t-[0.85cqw]"
        style={{ background: accent }}
      />

      {/* Header: Energy + Type + Info button */}
      <div className="flex items-center justify-between gap-[0.3cqw] pt-[0.25cqh]">
        <span
          className="inline-flex items-center justify-center rounded-full font-mono font-bold leading-none shrink-0"
          style={{
            width: 'calc(2.2 * var(--u))',
            height: 'calc(2.2 * var(--u))',
            fontSize: 'calc(1.15 * var(--u))',
            background: 'var(--glass-bg)',
            border: `1.5px solid ${accent}`,
            color: costColor,
          }}
        >
          {costStr}
        </span>

        <span
          className="inline-flex items-center gap-[0.25cqw] rounded-full px-[calc(0.45*var(--u))] py-[2px] font-medium"
          style={{
            fontSize: 'calc(0.88 * var(--u))',
            background: 'var(--glass-bg)',
            color: 'var(--ink-soft)',
          }}
        >
          <span
            className="inline-block rounded-full"
            style={{ width: 'calc(0.45 * var(--u))', height: 'calc(0.45 * var(--u))', background: rarityColor }}
          />
          {getCardTypeZh(card.type)}
        </span>

        <span
          role="button"
          tabIndex={0}
          aria-label={`查看${zh.name}详情`}
          onClick={openInspect}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') openInspect(e as unknown as React.MouseEvent);
          }}
          className="inline-flex items-center justify-center rounded-full font-mono opacity-60 hover:opacity-100"
          style={{
            width: 'calc(1.65 * var(--u))',
            height: 'calc(1.65 * var(--u))',
            fontSize: 'calc(0.85 * var(--u))',
            background: 'var(--glass-bg)',
            color: 'var(--ink-soft)',
          }}
        >
          ?
        </span>
      </div>

      {/* Card Title */}
      <div
        className="mt-[calc(0.45*var(--u))] font-bold leading-tight truncate"
        style={{
          fontSize: 'calc(1.18 * var(--u))',
          color: card.upgraded ? 'var(--buff)' : 'var(--ink)',
        }}
        title={zh.name}
      >
        {zh.name}
      </div>

      {/* Card Description with live green/red dynamic values */}
      <div
        className="mt-[calc(0.35*var(--u))] flex-1 overflow-hidden leading-[1.35]"
        style={{
          fontSize: 'calc(0.94 * var(--u))',
          color: 'var(--ink-soft)',
          display: '-webkit-box',
          WebkitLineClamp: size === 'compact' ? 3 : 5,
          WebkitBoxOrient: 'vertical',
        }}
      >
        {segments.map((seg, idx) => (
          <span
            key={idx}
            className={seg.tone && seg.tone !== 'normal' ? 'font-bold font-mono' : undefined}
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

      {/* Footer: Keyword tags or shop price */}
      <div className="mt-[0.4cqh] flex items-center justify-between gap-[0.3cqw]">
        <div className="flex flex-wrap gap-[0.25cqw]">
          {flags.slice(0, 2).map((f) => (
            <span
              key={f}
              className="rounded px-[0.35cqw] py-[0.1cqh] font-medium"
              style={{
                fontSize: '0.76cqw',
                background: 'var(--glass-bg)',
                color: 'var(--accent)',
              }}
            >
              {f}
            </span>
          ))}
        </div>
        {price !== undefined && (
          <span
            className="font-mono font-bold"
            style={{ fontSize: '1.0cqw', color: 'var(--gold)' }}
          >
            {price}G
          </span>
        )}
        {picked && (
          <span
            className="rounded-full px-[0.45cqw] py-[0.1cqh] font-bold text-white"
            style={{ fontSize: '0.78cqw', background: 'var(--buff)' }}
          >
            已选
          </span>
        )}
      </div>
    </motion.button>
  );
}
