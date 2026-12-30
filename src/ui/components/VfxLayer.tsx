import { AnimatePresence, motion } from 'motion/react';
import type { CardPlayVfx } from '../../store/gameStore.ts';

export interface ArrowCoords {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  fromTop?: boolean;
  accent: string;
}

export interface VfxLayerProps {
  arrow: ArrowCoords | null;
  cardPlayVfx: CardPlayVfx | null;
}

/**
 * Layer 3 Combat VFX Overlay (pointer-events: none, zero layout impact).
 * Renders an adaptive cubic-Bezier targeting curve from the selected card's top-center
 * to the target monster's bottom-center (graceful even at very close range) with
 * flowing dashes and luminous pulse beads, plus brief GPU-only cast bursts.
 */
export function VfxLayer({ arrow, cardPlayVfx }: VfxLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {/* Adaptive Cubic Bezier Targeting Curve (Card Top -> Monster Bottom) */}
      {arrow && (
        <svg className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <marker id="sts-arrowhead" markerWidth="11" markerHeight="11" refX="7.2" refY="5.5" orient="auto">
              <path d="M0,1.2 L9.6,5.5 L0,9.8 L2.6,5.5 Z" fill={arrow.accent} />
            </marker>
            <filter id="sts-arrow-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {(() => {
            const dx = arrow.x2 - arrow.x1;
            const dy = arrow.fromTop ? Math.max(12, arrow.y2 - arrow.y1) : Math.max(10, arrow.y1 - arrow.y2);
            // Adaptive S-curve handle length: stays taut & clean even when card and monster are close!
            const handleY = Math.max(16, Math.min(72, dy * 0.56 + Math.abs(dx) * 0.08));
            const cp1x = arrow.x1 + dx * 0.14;
            const cp1y = arrow.fromTop ? arrow.y1 + handleY : arrow.y1 - handleY;
            const cp2x = arrow.x2 - dx * 0.16;
            const cp2y = arrow.fromTop ? arrow.y2 - handleY : arrow.y2 + handleY;
            const d = `M ${arrow.x1} ${arrow.y1} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${arrow.x2} ${arrow.y2}`;

            return (
              <>
                {/* Origin anchor ring at card top-center */}
                <circle cx={arrow.x1} cy={arrow.y1} r="6.5" fill={arrow.accent} opacity="0.22" />
                <circle cx={arrow.x1} cy={arrow.y1} r="3.4" fill={arrow.accent} />

                {/* Soft atmospheric outer glow */}
                <path
                  d={d}
                  fill="none"
                  stroke={arrow.accent}
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  opacity="0.18"
                />

                {/* Contrast shadow backing */}
                <path
                  d={d}
                  fill="none"
                  stroke="rgba(0,0,0,0.36)"
                  strokeWidth="5"
                  strokeLinecap="round"
                />

                {/* Animated marching dashed core */}
                <path
                  id="sts-target-curve"
                  d={d}
                  fill="none"
                  stroke={arrow.accent}
                  strokeWidth="2.8"
                  strokeDasharray="9 6"
                  strokeLinecap="round"
                  markerEnd="url(#sts-arrowhead)"
                  className="targeting-dash"
                />

                {/* Flowing luminous energy beads traveling from card -> monster */}
                <circle r="3.3" fill="#ffffff" filter="url(#sts-arrow-glow)" opacity="0.92">
                  <animateMotion dur="1.05s" repeatCount="indefinite" path={d} />
                </circle>
                <circle r="2.6" fill={arrow.accent} opacity="0.88">
                  <animateMotion dur="1.05s" begin="0.52s" repeatCount="indefinite" path={d} />
                </circle>

                {/* Subtle target anchor glow right at monster bottom edge */}
                <ellipse
                  cx={arrow.x2}
                  cy={arrow.y2}
                  rx="11"
                  ry="4"
                  fill={arrow.accent}
                  opacity="0.28"
                />
              </>
            );
          })()}
        </svg>
      )}

      {/* Brief Non-Blocking Card Cast Burst */}
      <AnimatePresence>
        {cardPlayVfx && (
          <motion.div
            key={cardPlayVfx.id}
            initial={{ opacity: 0, y: 18, scale: 0.92 }}
            animate={{ opacity: 1, y: -6, scale: 1 }}
            exit={{ opacity: 0, y: -22, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className="absolute top-[20%] left-1/2 -translate-x-1/2 flex flex-col items-center"
          >
            {cardPlayVfx.kind === 'attack-aoe' && (
              <svg viewBox="0 0 240 54" className="w-[240px] h-[54px] -mb-3" aria-hidden>
                <path
                  d="M14,42 Q120,-4 226,38"
                  fill="none"
                  stroke={cardPlayVfx.accent}
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path
                  d="M28,46 Q120,10 212,42"
                  fill="none"
                  stroke="#fff7ed"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.9"
                />
              </svg>
            )}

            <div
              className="rounded-full px-3.5 py-1 font-serif font-bold tracking-wide shadow-lg"
              style={{
                fontSize: 'var(--text-caption)',
                background: 'var(--glass-bg-strong)',
                border: `1.5px solid ${cardPlayVfx.accent}`,
                color: 'var(--ink)',
                boxShadow: `0 6px 20px rgba(0,0,0,0.38), 0 0 16px color-mix(in srgb, ${cardPlayVfx.accent} 32%, transparent)`,
              }}
            >
              <span
                className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle"
                style={{ background: cardPlayVfx.accent }}
              />
              {cardPlayVfx.cardName}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
