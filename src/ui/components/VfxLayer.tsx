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

/** Evaluates a cubic Bezier curve point & tangent angle (degrees) at parameter t in [0, 1]. */
function sampleCubic(
  t: number,
  x0: number,
  y0: number,
  cx1: number,
  cy1: number,
  cx2: number,
  cy2: number,
  x3: number,
  y3: number,
) {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  const x = mt2 * mt * x0 + 3 * mt2 * t * cx1 + 3 * mt * t2 * cx2 + t2 * t * x3;
  const y = mt2 * mt * y0 + 3 * mt2 * t * cy1 + 3 * mt * t2 * cy2 + t2 * t * y3;
  const dx = 3 * mt2 * (cx1 - x0) + 6 * mt * t * (cx2 - cx1) + 3 * t2 * (x3 - cx2);
  const dy = 3 * mt2 * (cy1 - y0) + 6 * mt * t * (cy2 - cy1) + 3 * t2 * (y3 - cy2);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  return { x, y, angle };
}

/**
 * Layer 3 Combat VFX Overlay (pointer-events: none, zero layout impact).
 * Renders Slay the Spire's iconic segmented curved reticle arrow (graduated glowing
 * segments + sharp arrowhead) and target-anchored impact VFX bursts.
 */
export function VfxLayer({ arrow, cardPlayVfx, vfxAnchor }: VfxLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
      {/* Authentic Slay the Spire Segmented Curved Targeting Arrow */}
      {arrow && (
        <svg className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <filter id="sts-arrow-glow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="2.6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {(() => {
            const dx = arrow.x2 - arrow.x1;
            const dy = arrow.fromTop ? Math.max(24, arrow.y2 - arrow.y1) : Math.max(24, arrow.y1 - arrow.y2);
            const archLift = Math.max(40, Math.min(130, dy * 0.65 + Math.abs(dx) * 0.14));
            const cp1x = arrow.x1 + dx * 0.12;
            const cp1y = arrow.fromTop ? arrow.y1 + archLift : arrow.y1 - archLift;
            const cp2x = arrow.x2 - dx * 0.18;
            const cp2y = arrow.fromTop ? arrow.y2 - archLift * 0.6 : arrow.y2 - archLift * 0.35;

            const segCount = 13;
            const segments = Array.from({ length: segCount }, (_, idx) => {
              const t = 0.06 + (idx / segCount) * 0.85;
              const pt = sampleCubic(t, arrow.x1, arrow.y1, cp1x, cp1y, cp2x, cp2y, arrow.x2, arrow.y2);
              const scale = 0.45 + (idx / segCount) * 0.72;
              return { ...pt, scale, idx };
            });
            const tip = sampleCubic(0.985, arrow.x1, arrow.y1, cp1x, cp1y, cp2x, cp2y, arrow.x2, arrow.y2);
            const arrowColor = arrow.accent;

            return (
              <g filter="url(#sts-arrow-glow)">
                {/* Graduated STS Reticle Nodes along the Bezier Arc */}
                {segments.map((s) => (
                  <g
                    key={s.idx}
                    transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.angle.toFixed(1)}) scale(${s.scale.toFixed(2)})`}
                  >
                    <polygon
                      points="-7,-5 8,0 -7,5 -3,0"
                      fill={arrowColor}
                      stroke="#140c0c"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                      opacity={0.72 + (s.idx / segCount) * 0.28}
                    />
                  </g>
                ))}

                {/* Iconic Bold Triangular STS Arrowhead */}
                <g transform={`translate(${tip.x.toFixed(1)} ${tip.y.toFixed(1)}) rotate(${tip.angle.toFixed(1)})`}>
                  <polygon
                    points="-14,-13 15,0 -14,13 -7,0"
                    fill={arrowColor}
                    stroke="#fff6e0"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </g>
              </g>
            );
          })()}
        </svg>
      )}

      {/* Brief Non-Blocking Target-Anchored Impact Burst */}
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
            <div
              className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
              style={
                vfxAnchor
                  ? { left: `${vfxAnchor.x}px`, top: `${vfxAnchor.y}px` }
                  : { left: '50%', top: '42%' }
              }
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.72 }}
                animate={{ opacity: 1, scale: 1.08 }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                className="absolute rounded-full"
                style={{
                  width: cardPlayVfx.kind === 'attack-aoe' ? '340px' : '190px',
                  height: cardPlayVfx.kind === 'attack-aoe' ? '150px' : '150px',
                  background: `radial-gradient(ellipse at center, color-mix(in srgb, ${cardPlayVfx.accent} 38%, rgba(8,10,16,0.4)) 0%, color-mix(in srgb, ${cardPlayVfx.accent} 12%, transparent) 48%, transparent 74%)`,
                }}
              />

              {cardPlayVfx.kind === 'attack' && (
                <motion.svg
                  viewBox="0 0 140 72"
                  className="relative w-[140px] h-[72px]"
                  initial={{ scale: 0.7, rotate: -10, opacity: 0 }}
                  animate={{ scale: 1.12, rotate: 0, opacity: 1 }}
                  exit={{ scale: 1.2, opacity: 0 }}
                  transition={{ duration: 0.19, ease: [0.23, 1, 0.32, 1] }}
                  aria-hidden
                >
                  <path d="M16 60 L122 8 L98 28 L128 16 L46 66 Z" fill={cardPlayVfx.accent} fillOpacity="0.92" />
                  <path d="M26 55 L114 12" stroke="#fff8eb" strokeWidth="3.2" strokeLinecap="round" />
                  <polygon points="74,34 84,22 79,36 92,40 77,42 72,54 70,40 58,36" fill="#fff8eb" />
                </motion.svg>
              )}

              {cardPlayVfx.kind === 'attack-aoe' && (
                <motion.svg
                  viewBox="0 0 260 66"
                  className="relative w-[268px] h-[68px]"
                  initial={{ scaleX: 0.6, opacity: 0 }}
                  animate={{ scaleX: 1.08, opacity: 1 }}
                  exit={{ scaleX: 1.16, opacity: 0 }}
                  transition={{ duration: 0.21, ease: [0.23, 1, 0.32, 1] }}
                  aria-hidden
                >
                  <path d="M10,50 Q130,-8 250,46 Q130,14 10,50 Z" fill={cardPlayVfx.accent} fillOpacity="0.9" />
                  <path d="M24,48 Q130,4 236,44" fill="none" stroke="#fff7ed" strokeWidth="3" strokeLinecap="round" />
                  <polygon points="130,6 135,16 146,18 135,22 130,32 125,22 114,18 125,16" fill="#fff8eb" />
                </motion.svg>
              )}

              {cardPlayVfx.kind === 'block' && (
                <motion.svg
                  viewBox="0 0 96 68"
                  className="relative w-[104px] h-[74px]"
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{ scale: 1.1, opacity: 1 }}
                  exit={{ scale: 1.2, opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                  aria-hidden
                >
                  <polygon
                    points="48,6 76,18 76,42 48,62 20,42 20,18"
                    fill={cardPlayVfx.accent}
                    fillOpacity="0.28"
                    stroke={cardPlayVfx.accent}
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="48,14 66,22 66,38 48,52 30,38 30,22"
                    fill="none"
                    stroke="#e0f2fe"
                    strokeWidth="1.8"
                  />
                </motion.svg>
              )}

              {cardPlayVfx.kind === 'poison' && (
                <motion.svg
                  viewBox="0 0 110 62"
                  className="relative w-[112px] h-[64px]"
                  initial={{ scale: 0.75, y: 6, opacity: 0 }}
                  animate={{ scale: 1.08, y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  aria-hidden
                >
                  <circle cx="55" cy="34" r="14" fill={cardPlayVfx.accent} fillOpacity="0.38" stroke={cardPlayVfx.accent} strokeWidth="2" />
                  <circle cx="32" cy="24" r="7" fill={cardPlayVfx.accent} fillOpacity="0.68" />
                  <circle cx="80" cy="22" r="8" fill={cardPlayVfx.accent} fillOpacity="0.62" />
                  <circle cx="55" cy="14" r="5" fill="#dcfce7" />
                </motion.svg>
              )}

              {cardPlayVfx.kind === 'power' && (
                <motion.svg
                  viewBox="0 0 120 68"
                  className="relative w-[124px] h-[70px]"
                  initial={{ scale: 0.68, rotate: -18, opacity: 0 }}
                  animate={{ scale: 1.12, rotate: 0, opacity: 1 }}
                  exit={{ scale: 1.22, opacity: 0 }}
                  transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
                  aria-hidden
                >
                  <circle cx="60" cy="34" r="24" fill="none" stroke={cardPlayVfx.accent} strokeWidth="2" strokeDasharray="6 4" />
                  <polygon
                    points="60,6 66,26 88,34 66,42 60,62 54,42 32,34 54,26"
                    fill={cardPlayVfx.accent}
                    fillOpacity="0.42"
                    stroke="#fff8eb"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </motion.svg>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
