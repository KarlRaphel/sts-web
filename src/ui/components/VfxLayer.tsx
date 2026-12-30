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

export interface VfxAnchor {
  x: number;
  y: number;
}

export interface VfxLayerProps {
  arrow: ArrowCoords | null;
  cardPlayVfx: CardPlayVfx | null;
  vfxAnchor?: VfxAnchor | null;
}

/**
 * Layer 3 Combat VFX Overlay (pointer-events: none, zero layout impact).
 * Renders a sleek, arrowhead-free adaptive cubic-Bezier curve from the selected card's
 * top-center to the target monster's bottom-center with flowing dashes and luminous pulse beads,
 * plus target-anchored GPU-only cast bursts with a soft radial backdrop separation layer.
 */
export function VfxLayer({ arrow, cardPlayVfx, vfxAnchor }: VfxLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {/* Pure Adaptive Cubic Bezier Targeting Curve (No Arrowhead) */}
      {arrow && (
        <svg className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <filter id="sts-curve-glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {(() => {
            const dx = arrow.x2 - arrow.x1;
            const dy = arrow.fromTop ? Math.max(12, arrow.y2 - arrow.y1) : Math.max(10, arrow.y1 - arrow.y2);
            const handleY = Math.max(16, Math.min(76, dy * 0.56 + Math.abs(dx) * 0.08));
            const cp1x = arrow.x1 + dx * 0.14;
            const cp1y = arrow.fromTop ? arrow.y1 + handleY : arrow.y1 - handleY;
            const cp2x = arrow.x2 - dx * 0.16;
            const cp2y = arrow.fromTop ? arrow.y2 - handleY : arrow.y2 + handleY;
            const d = `M ${arrow.x1} ${arrow.y1} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${arrow.x2} ${arrow.y2}`;

            return (
              <>
                {/* Origin anchor node at card top-center */}
                <circle cx={arrow.x1} cy={arrow.y1} r="6" fill={arrow.accent} opacity="0.22" />
                <circle cx={arrow.x1} cy={arrow.y1} r="3" fill={arrow.accent} />

                {/* Soft outer luminous ribbon */}
                <path
                  d={d}
                  fill="none"
                  stroke={arrow.accent}
                  strokeWidth="8"
                  strokeLinecap="round"
                  opacity="0.18"
                />

                {/* Contrast shadow backing */}
                <path
                  d={d}
                  fill="none"
                  stroke="rgba(0,0,0,0.34)"
                  strokeWidth="4.6"
                  strokeLinecap="round"
                />

                {/* Pure animated marching dashed curve (no arrowhead) */}
                <path
                  d={d}
                  fill="none"
                  stroke={arrow.accent}
                  strokeWidth="2.6"
                  strokeDasharray="8 6"
                  strokeLinecap="round"
                  className="targeting-dash"
                />

                {/* Flowing luminous pulse beads along curve */}
                <circle r="3.2" fill="#ffffff" filter="url(#sts-curve-glow)" opacity="0.95">
                  <animateMotion dur="1.05s" repeatCount="indefinite" path={d} />
                </circle>
                <circle r="2.5" fill={arrow.accent} opacity="0.9">
                  <animateMotion dur="1.05s" begin="0.52s" repeatCount="indefinite" path={d} />
                </circle>

                {/* Crisp luminous contact point at monster bottom-center */}
                <circle cx={arrow.x2} cy={arrow.y2} r="7.5" fill={arrow.accent} opacity="0.24" />
                <circle cx={arrow.x2} cy={arrow.y2} r="3.5" fill={arrow.accent} />
              </>
            );
          })()}
        </svg>
      )}

      {/* Brief Non-Blocking Target-Anchored Impact Burst + Radial Separation Layer */}
      <AnimatePresence>
        {cardPlayVfx && (
          <motion.div
            key={cardPlayVfx.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="pointer-events-none absolute inset-0"
          >
            {/* Target-anchored radial separation glow + impact graphic */}
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              style={
                vfxAnchor
                  ? { left: `${vfxAnchor.x}px`, top: `${vfxAnchor.y}px` }
                  : { left: '50%', top: '38%' }
              }
            >
              {/* Soft radial gradient backdrop to cleanly separate VFX from stage cards */}
              <motion.div
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1.05 }}
                exit={{ opacity: 0, scale: 1.18 }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="absolute rounded-full"
                style={{
                  width: cardPlayVfx.kind === 'attack-aoe' ? '340px' : '190px',
                  height: cardPlayVfx.kind === 'attack-aoe' ? '150px' : '150px',
                  background: `radial-gradient(ellipse at center, color-mix(in srgb, ${cardPlayVfx.accent} 34%, rgba(8,10,16,0.45)) 0%, color-mix(in srgb, ${cardPlayVfx.accent} 12%, transparent) 48%, transparent 74%)`,
                }}
              />

              {cardPlayVfx.kind === 'attack' && (
                <motion.svg
                  viewBox="0 0 140 72"
                  className="relative w-[132px] h-[68px]"
                  initial={{ scale: 0.72, rotate: -8, opacity: 0 }}
                  animate={{ scale: 1.08, rotate: 0, opacity: 1 }}
                  exit={{ scale: 1.18, opacity: 0 }}
                  transition={{ duration: 0.19, ease: [0.23, 1, 0.32, 1] }}
                  aria-hidden
                >
                  <path
                    d="M18 58 L118 10 L98 28 L126 16 L46 64 Z"
                    fill={cardPlayVfx.accent}
                    fillOpacity="0.9"
                  />
                  <path
                    d="M28 54 L112 14"
                    stroke="#fff8eb"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <polygon points="74,34 84,22 79,36 92,40 77,42 72,54 70,40 58,36" fill="#fff8eb" fillOpacity="0.94" />
                </motion.svg>
              )}

              {cardPlayVfx.kind === 'attack-aoe' && (
                <motion.svg
                  viewBox="0 0 260 66"
                  className="relative w-[260px] h-[66px]"
                  initial={{ scaleX: 0.65, opacity: 0 }}
                  animate={{ scaleX: 1.06, opacity: 1 }}
                  exit={{ scaleX: 1.14, opacity: 0 }}
                  transition={{ duration: 0.21, ease: [0.23, 1, 0.32, 1] }}
                  aria-hidden
                >
                  <path
                    d="M10,50 Q130,-8 250,46 Q130,14 10,50 Z"
                    fill={cardPlayVfx.accent}
                    fillOpacity="0.88"
                  />
                  <path
                    d="M24,48 Q130,4 236,44"
                    fill="none"
                    stroke="#fff7ed"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <polygon points="130,6 135,16 146,18 135,22 130,32 125,22 114,18 125,16" fill="#fff8eb" />
                </motion.svg>
              )}

              {cardPlayVfx.kind === 'block' && (
                <motion.svg
                  viewBox="0 0 96 68"
                  className="relative w-[92px] h-[66px]"
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{ scale: 1.06, opacity: 1 }}
                  exit={{ scale: 1.16, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  aria-hidden
                >
                  <polygon
                    points="48,6 76,18 76,42 48,62 20,42 20,18"
                    fill={cardPlayVfx.accent}
                    fillOpacity="0.24"
                    stroke={cardPlayVfx.accent}
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="48,14 66,22 66,38 48,52 30,38 30,22"
                    fill="none"
                    stroke="#e0f2fe"
                    strokeWidth="1.6"
                    strokeOpacity="0.88"
                  />
                </motion.svg>
              )}

              {cardPlayVfx.kind === 'poison' && (
                <motion.svg
                  viewBox="0 0 110 62"
                  className="relative w-[106px] h-[60px]"
                  initial={{ scale: 0.75, y: 6, opacity: 0 }}
                  animate={{ scale: 1.05, y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  aria-hidden
                >
                  <circle cx="55" cy="34" r="14" fill={cardPlayVfx.accent} fillOpacity="0.34" stroke={cardPlayVfx.accent} strokeWidth="2" />
                  <circle cx="32" cy="24" r="7" fill={cardPlayVfx.accent} fillOpacity="0.65" />
                  <circle cx="80" cy="22" r="8" fill={cardPlayVfx.accent} fillOpacity="0.58" />
                  <circle cx="55" cy="14" r="5" fill="#dcfce7" fillOpacity="0.9" />
                </motion.svg>
              )}

              {cardPlayVfx.kind === 'power' && (
                <motion.svg
                  viewBox="0 0 120 68"
                  className="relative w-[114px] h-[64px]"
                  initial={{ scale: 0.7, rotate: -18, opacity: 0 }}
                  animate={{ scale: 1.08, rotate: 0, opacity: 1 }}
                  exit={{ scale: 1.18, opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
                  aria-hidden
                >
                  <circle cx="60" cy="34" r="24" fill="none" stroke={cardPlayVfx.accent} strokeWidth="1.8" strokeDasharray="6 4" />
                  <polygon
                    points="60,6 66,26 88,34 66,42 60,62 54,42 32,34 54,26"
                    fill={cardPlayVfx.accent}
                    fillOpacity="0.38"
                    stroke="#fff8eb"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              )}
            </div>

            {/* Subtle top-anchored card name pill (detached from target impact so location is never misread) */}
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="absolute top-[clamp(30px,5.2cqh,44px)] left-1/2 -translate-x-1/2 rounded-full px-3 py-0.5 font-serif font-bold tracking-wide shadow-lg"
              style={{
                fontSize: 'var(--text-caption)',
                background: 'var(--glass-bg-strong)',
                border: `1px solid ${cardPlayVfx.accent}`,
                color: 'var(--ink)',
              }}
            >
              <span
                className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full align-middle"
                style={{ background: cardPlayVfx.accent }}
              />
              {cardPlayVfx.cardName}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
