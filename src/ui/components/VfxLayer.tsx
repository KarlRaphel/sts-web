import { AnimatePresence, motion } from 'motion/react';
import type { CardPlayVfx } from '../../store/gameStore.ts';

export interface ArrowCoords {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  accent: string;
}

export interface VfxLayerProps {
  arrow: ArrowCoords | null;
  cardPlayVfx: CardPlayVfx | null;
}

/**
 * Layer 3 Combat VFX Overlay (pointer-events: none, zero layout impact).
 * Renders the animated SVG Bezier targeting curve and brief GPU-only cast bursts
 * (AOE sweep, poison mist, power rune burst, floating card cast crest).
 */
export function VfxLayer({ arrow, cardPlayVfx }: VfxLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {/* Animated SVG Bezier Targeting Arrow */}
      {arrow && (
        <svg className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <marker id="sts-arrowhead" markerWidth="11" markerHeight="11" refX="7.5" refY="5.5" orient="auto">
              <path d="M0,1 L10,5.5 L0,10 L2.6,5.5 Z" fill={arrow.accent} />
            </marker>
          </defs>
          {(() => {
            const mx = (arrow.x1 + arrow.x2) * 0.5;
            const my = Math.min(arrow.y1, arrow.y2) - Math.max(46, Math.abs(arrow.x2 - arrow.x1) * 0.22);
            const d = `M ${arrow.x1} ${arrow.y1} Q ${mx} ${my} ${arrow.x2} ${arrow.y2}`;
            return (
              <>
                <circle cx={arrow.x1} cy={arrow.y1} r="5" fill={arrow.accent} opacity="0.7" />
                <path d={d} fill="none" stroke="rgba(0,0,0,0.42)" strokeWidth="6.5" strokeLinecap="round" />
                <path
                  d={d}
                  fill="none"
                  stroke={arrow.accent}
                  strokeWidth="3.2"
                  strokeDasharray="10 6"
                  strokeLinecap="round"
                  markerEnd="url(#sts-arrowhead)"
                  className="targeting-dash"
                />
                <polygon
                  points={`${arrow.x2},${arrow.y2 - 9} ${arrow.x2 + 9},${arrow.y2} ${arrow.x2},${arrow.y2 + 9} ${arrow.x2 - 9},${arrow.y2}`}
                  fill="none"
                  stroke={arrow.accent}
                  strokeWidth="2"
                  opacity="0.75"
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
            {/* AOE Sweeping Arc */}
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

            {/* Cast Callout Ribbon */}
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
