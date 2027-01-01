import { useEffect, useRef } from 'react';
import { getEncounterZh, getRoomZh } from '../../data/zh/index.ts';
import type { MapNodeView } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { CrownIcon, RoomGlyph } from '../components/Icons.tsx';

interface MapViewProps {
  interactive?: boolean;
  onAfterSelect?: () => void;
}

/** Authentic hand-drawn dark charcoal/sepia ink palette on aged parchment */
const PARCHMENT_INK = '#2b2217';
const PARCHMENT_PATH = '#5c4b34';
const PARCHMENT_ACCENT: Record<string, string> = {
  MONSTER: '#2f271c',
  ELITE: '#8c2d19',
  REST: '#226338',
  SHOP: '#94620e',
  TREASURE: '#1f5e85',
  EVENT: '#5c2d82',
  BOSS: '#9e1c1c',
};

export function MapView({ interactive = true, onAfterSelect }: MapViewProps) {
  const state = useGameStore((s) => s.state);
  const stepAction = useGameStore((s) => s.stepAction);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const reachableMap = new Map<string, number>();
  let bossActionId: number | null = null;
  if (state && interactive && state.screen === 'MAP_SCREEN') {
    for (const ch of state.choices) {
      if (ch.kind === 'MAP_NODE' && ch.valid) {
        if (ch.room === 'BOSS') bossActionId = ch.actionId;
        else if (ch.x !== undefined && ch.y !== undefined) {
          reachableMap.set(`${ch.x},${ch.y}`, ch.actionId);
        }
      }
    }
  }

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || !state) return;
    const ratio = 1 - Math.max(0, Math.min(15, state.map.curY + 1)) / 15;
    el.scrollTop = Math.max(0, ratio * (el.scrollHeight - el.clientHeight) - 60);
  }, [state?.act, state?.map.curY]);

  if (!state) return null;

  const SVG_W = 700;
  const ROW_H = 58;
  const BOSS_Y = 56;
  const PAD_TOP = 148;
  const PAD_BOT = 52;
  const SVG_H = PAD_TOP + 14 * ROW_H + PAD_BOT;

  const nodeX = (x: number) => 70 + x * 93;
  const nodeY = (y: number) => PAD_TOP + (14 - y) * ROW_H;

  const nodeLookup = new Map<string, MapNodeView>();
  for (const n of state.map.nodes) nodeLookup.set(`${n.x},${n.y}`, n);

  const legendRooms = ['MONSTER', 'ELITE', 'EVENT', 'REST', 'SHOP', 'TREASURE', 'BOSS'];
  const reachableChoices = state.choices.filter((c) => c.kind === 'MAP_NODE' && c.valid);

  return (
    <div
      className="flex h-full w-full overflow-hidden"
      style={{
        gap: 'clamp(10px, 1.4cqw, 20px)',
        paddingTop: 'clamp(6px, 1cqh, 14px)',
        paddingRight: 'calc(clamp(8px, 1.4cqw, 20px) + var(--safe-right, 0px))',
        paddingBottom: 'calc(clamp(6px, 1cqh, 14px) + var(--safe-bottom-slim, 0px))',
        paddingLeft: 'calc(clamp(8px, 1.4cqw, 20px) + var(--safe-left, 0px))',
      }}
    >
      {/* LEFT / CENTER: Authentic Aged Parchment Scroll Map */}
      <div className="relative flex flex-1 min-w-0 flex-col overflow-hidden rounded-lg">
        {/* Top Wooden Scroll Dowel Edge */}
        <div
          aria-hidden="true"
          className="h-2.5 w-full shrink-0"
          style={{
            background: 'linear-gradient(180deg, #5e4427 0%, #3a2714 58%, #221509 100%)',
            borderBottom: '1px solid rgba(255, 232, 178, 0.25)',
            boxShadow: '0 3px 8px rgba(0, 0, 0, 0.5)',
          }}
        />

        {/* Scrollable Aged Parchment Sheet */}
        <div
          ref={scrollRef}
          className="sts-parchment scroll-y relative flex-1"
          style={{
            padding: 'clamp(8px, 1.2cqw, 18px)',
            borderLeft: '2px solid #9e8458',
            borderRight: '2px solid #9e8458',
          }}
        >
          <div className="mx-auto relative w-full" style={{ maxWidth: 'min(100%, 720px)' }}>
            <svg viewBox={`0 0 ${SVG_W} ${SVG_H}`} className="w-full h-auto block">
              <style>{`
                @keyframes map-ink-pulse {
                  0%, 100% { transform: scale(1); opacity: 0.78; }
                  50% { transform: scale(1.18); opacity: 1; }
                }
                .map-ink-pulse {
                  transform-box: fill-box;
                  transform-origin: center;
                  animation: map-ink-pulse 1.5s ease-in-out infinite;
                }
                @media (prefers-reduced-motion: reduce) {
                  .map-ink-pulse { animation: none; opacity: 0.9; }
                }
              `}</style>

              {/* Subtle Decorative Hand-Inked Parchment Border Corner Flourishes */}
              <rect
                x="8"
                y="8"
                width={SVG_W - 16}
                height={SVG_H - 16}
                rx="6"
                fill="none"
                stroke="#7a6340"
                strokeOpacity="0.34"
                strokeWidth="1.5"
                strokeDasharray="10 6"
              />

              {/* Converging Ink Paths to Boss Room */}
              {state.map.nodes
                .filter((n) => n.y === 14)
                .map((n) => (
                  <line
                    key={`boss-edge-${n.x}`}
                    x1={nodeX(n.x)}
                    y1={nodeY(n.y)}
                    x2={SVG_W / 2}
                    y2={BOSS_Y + 14}
                    stroke={PARCHMENT_PATH}
                    strokeWidth="2.6"
                    strokeDasharray="5 7"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                ))}

              {/* Hand-Inked Dotted Map Paths */}
              {state.map.nodes.map((n) =>
                n.edges.map((nx) => {
                  const target = nodeLookup.get(`${nx},${n.y + 1}`);
                  if (!target) return null;
                  const isFromCurrent = n.x === state.map.curX && n.y === state.map.curY;
                  return (
                    <line
                      key={`e-${n.x}-${n.y}-${nx}`}
                      x1={nodeX(n.x)}
                      y1={nodeY(n.y)}
                      x2={nodeX(nx)}
                      y2={nodeY(n.y + 1)}
                      stroke={isFromCurrent ? '#9e1c1c' : PARCHMENT_PATH}
                      strokeWidth={isFromCurrent ? '3.6' : '2.4'}
                      strokeDasharray={isFromCurrent ? '6 5' : '4 7'}
                      strokeLinecap="round"
                      opacity={isFromCurrent ? 0.95 : 0.68}
                    />
                  );
                }),
              )}

              {/* Ornate Boss Emblem at Top of Parchment */}
              <g
                onClick={() => {
                  if (bossActionId !== null) {
                    stepAction(bossActionId);
                    onAfterSelect?.();
                  }
                }}
                style={{ cursor: bossActionId !== null ? 'pointer' : 'default' }}
              >
                {bossActionId !== null && (
                  <circle
                    cx={SVG_W / 2}
                    cy={BOSS_Y}
                    r={40}
                    fill="none"
                    stroke="#a81c1c"
                    strokeWidth="3.2"
                    strokeDasharray="7 4"
                    className="map-ink-pulse"
                  />
                )}
                <circle
                  cx={SVG_W / 2}
                  cy={BOSS_Y}
                  r={32}
                  fill={bossActionId !== null ? '#9e1c1c' : 'rgba(60, 42, 24, 0.12)'}
                  stroke={bossActionId !== null ? '#4a0b0b' : '#4a3824'}
                  strokeWidth="2.8"
                />
                <g
                  transform={`translate(${SVG_W / 2 - 15}, ${BOSS_Y - 15})`}
                  style={{ color: bossActionId !== null ? '#fce7a8' : '#7a1919' }}
                >
                  <CrownIcon width="30" height="30" />
                </g>
                <text
                  x={SVG_W / 2}
                  y={BOSS_Y + 50}
                  textAnchor="middle"
                  fill={PARCHMENT_INK}
                  fontSize="16"
                  fontWeight="800"
                  fontFamily="var(--font-serif)"
                >
                  首领：{getEncounterZh(state.boss)}
                </text>
              </g>

              {/* Hand-Inked Room Nodes */}
              {state.map.nodes.map((n) => {
                const cx = nodeX(n.x);
                const cy = nodeY(n.y);
                const actionId = reachableMap.get(`${n.x},${n.y}`);
                const isReachable = actionId !== undefined;
                const isCurrent = n.x === state.map.curX && n.y === state.map.curY;
                const isBurning = n.x === state.map.burningEliteX && n.y === state.map.burningEliteY;
                const inkColor = PARCHMENT_ACCENT[n.room] ?? PARCHMENT_INK;
                const isPast = n.y < state.map.curY && !isCurrent;

                return (
                  <g
                    key={`n-${n.x}-${n.y}`}
                    onClick={() => {
                      if (isReachable) {
                        stepAction(actionId);
                        onAfterSelect?.();
                      }
                    }}
                    style={{ cursor: isReachable ? 'pointer' : 'default' }}
                  >
                    {/* Burning Emerald-Key Elite Green Flame Ring */}
                    {isBurning && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={23}
                        fill="rgba(22, 163, 74, 0.14)"
                        stroke="#15803d"
                        strokeWidth="2.6"
                        strokeDasharray="5 3"
                      />
                    )}

                    {/* Reachable Node Pulsing Ink Halo (Authentic STS next-room cue!) */}
                    {isReachable && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={22}
                        fill="rgba(180, 32, 32, 0.12)"
                        stroke="#a81c1c"
                        strokeWidth="2.6"
                        className="map-ink-pulse"
                      />
                    )}

                    {/* Current Location Hand-Drawn Red Ink Circle */}
                    {isCurrent && (
                      <circle
                        cx={cx}
                        cy={cy}
                        r={20}
                        fill="rgba(168, 28, 28, 0.16)"
                        stroke="#9e1c1c"
                        strokeWidth="3.2"
                      />
                    )}

                    {/* Room Ink Medallion */}
                    <circle
                      cx={cx}
                      cy={cy}
                      r={isReachable || isCurrent ? 15.5 : 13}
                      fill={isReachable ? '#f7ecd0' : 'rgba(235, 222, 188, 0.72)'}
                      stroke={isReachable ? '#9e1c1c' : inkColor}
                      strokeWidth={isReachable ? '2.4' : '1.4'}
                      opacity={isPast ? 0.42 : 1}
                    />
                    <g
                      transform={`translate(${cx - 9}, ${cy - 9})`}
                      style={{ color: isReachable ? '#7d1515' : inkColor, opacity: isPast ? 0.42 : 0.96 }}
                    >
                      <RoomGlyph room={n.room} width="18" height="18" />
                    </g>
                  </g>
                );
              })}

              {/* Subtle Ink Floor Numbers along Left Margin */}
              {Array.from({ length: 15 }, (_, y) => (
                <text
                  key={`row-${y}`}
                  x={22}
                  y={nodeY(y) + 4}
                  fill="#6e5a3e"
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {y + 1}F
                </text>
              ))}
            </svg>
          </div>
        </div>

        {/* Bottom Wooden Scroll Dowel Edge */}
        <div
          aria-hidden="true"
          className="h-2.5 w-full shrink-0"
          style={{
            background: 'linear-gradient(180deg, #5e4427 0%, #3a2714 58%, #221509 100%)',
            borderTop: '1px solid rgba(255, 232, 178, 0.25)',
          }}
        />
      </div>

      {/* RIGHT: Pinned Parchment Legend Card + Quick Touch Route Buttons */}
      <aside
        className="sts-parchment flex shrink-0 flex-col justify-between gap-3 rounded-lg overflow-hidden"
        style={{
          width: 'clamp(206px, 26cqw, 286px)',
          padding: 'clamp(10px, 1.2cqw, 16px)',
          border: '2px solid #8f7449',
        }}
      >
        <div className="flex flex-col min-h-0 flex-1 gap-2.5">
          <div className="border-b pb-2 shrink-0" style={{ borderColor: 'rgba(84, 62, 34, 0.28)' }}>
            <div
              className="font-serif font-extrabold leading-snug"
              style={{ fontSize: 'var(--text-heading)', color: PARCHMENT_INK }}
            >
              第 {state.act} 幕地图
            </div>
            <div
              className="mt-0.5 font-serif font-semibold leading-snug"
              style={{ fontSize: 'var(--text-caption)', color: '#5c4b34' }}
            >
              首领：<strong style={{ color: '#9e1c1c' }}>{getEncounterZh(state.boss)}</strong>
            </div>
          </div>

          {/* Direct Tappable Next Nodes (keeps mobile & tablet super snappy!) */}
          {interactive && state.screen === 'MAP_SCREEN' && reachableChoices.length > 0 && (
            <div className="flex flex-col min-h-0 flex-1 gap-1.5">
              <div
                className="font-serif font-bold shrink-0"
                style={{ fontSize: 'var(--text-caption)', color: '#8f1f1f' }}
              >
                可选下一层：
              </div>
              <div className="scroll-y flex flex-1 flex-col gap-1.5 py-0.5">
                {reachableChoices.map((c) => {
                  const rzh = getRoomZh(c.room ?? 'MONSTER');
                  const isBurning =
                    c.x === state.map.burningEliteX && c.y === state.map.burningEliteY;
                  return (
                    <button
                      key={c.actionId}
                      type="button"
                      onClick={() => {
                        stepAction(c.actionId);
                        onAfterSelect?.();
                      }}
                      className="pressable flex items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left cursor-pointer shrink-0"
                      style={{
                        background: 'rgba(255, 248, 228, 0.56)',
                        border: '1.5px solid #967746',
                        color: PARCHMENT_INK,
                      }}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="shrink-0"
                          style={{ color: PARCHMENT_ACCENT[c.room ?? 'MONSTER'] ?? PARCHMENT_INK }}
                        >
                          <RoomGlyph room={c.room ?? 'MONSTER'} width="18" height="18" />
                        </span>
                        <div className="min-w-0">
                          <div className="font-serif font-bold leading-snug truncate" style={{ fontSize: 'var(--text-body)' }}>
                            {rzh.label}
                            {isBurning ? ' (绿焰)' : ''}
                          </div>
                          <div className="tabular-nums font-mono leading-tight" style={{ fontSize: 'var(--text-micro)', color: '#614e34' }}>
                            {c.room === 'BOSS' ? '首领战' : `第 ${(c.y ?? 0) + 1} 层 · 列 ${(c.x ?? 0) + 1}`}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 font-extrabold" style={{ color: '#9e1c1c' }}>
                        →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Authentic STS Map Legend */}
        <div
          className="border-t pt-2 space-y-1.5 shrink-0"
          style={{ borderColor: 'rgba(84, 62, 34, 0.28)' }}
        >
          <div className="font-serif font-extrabold" style={{ fontSize: 'var(--text-caption)', color: PARCHMENT_INK }}>
            图 例
          </div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1">
            {legendRooms.map((r) => (
              <div
                key={r}
                className="flex items-center gap-1.5 font-serif font-semibold"
                style={{ fontSize: 'var(--text-micro)', color: '#453624' }}
              >
                <span className="shrink-0" style={{ color: PARCHMENT_ACCENT[r] }}>
                  <RoomGlyph room={r} width="14" height="14" />
                </span>
                <span className="truncate">{getRoomZh(r).label}</span>
              </div>
            ))}
          </div>
          {state.finalAct && (
            <div className="leading-snug font-semibold" style={{ fontSize: 'var(--text-micro)', color: '#1b6b38' }}>
              绿圈虚线 = 火焰精英（绿宝石钥匙）
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
