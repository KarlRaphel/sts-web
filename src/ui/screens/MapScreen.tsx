import { useEffect, useRef } from 'react';
import { getEncounterZh, getRoomZh } from '../../data/zh/index.ts';
import type { MapNodeView } from '../../engine/types.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { CrownIcon, RoomGlyph } from '../components/Icons.tsx';

interface MapViewProps {
  interactive?: boolean;
  onAfterSelect?: () => void;
}

const ROOM_COLOR: Record<string, string> = {
  MONSTER: '#94a3b8',
  ELITE: '#f97316',
  REST: '#22c55e',
  SHOP: '#f59e0b',
  TREASURE: '#38bdf8',
  EVENT: '#c084fc',
  BOSS: '#ef4444',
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
    // Scroll near current floor (bottom = y=0, top = boss y=15)
    const ratio = 1 - Math.max(0, Math.min(15, state.map.curY + 1)) / 15;
    el.scrollTop = Math.max(0, ratio * (el.scrollHeight - el.clientHeight) - 60);
  }, [state?.act, state?.map.curY]);

  if (!state) return null;

  // Build SVG coordinate space: width 700, 15 floor rows + elevated Boss room at top
  const SVG_W = 700;
  const ROW_H = 56;
  const BOSS_Y = 38;
  const PAD_TOP = 124; // 86px vertical gap between F15 and Boss for clean converging lines
  const PAD_BOT = 44;
  const SVG_H = PAD_TOP + 14 * ROW_H + PAD_BOT;

  const nodeX = (x: number) => 65 + x * 95;
  const nodeY = (y: number) => PAD_TOP + (14 - y) * ROW_H;

  const nodeLookup = new Map<string, MapNodeView>();
  for (const n of state.map.nodes) nodeLookup.set(`${n.x},${n.y}`, n);

  const legendRooms = ['MONSTER', 'ELITE', 'EVENT', 'REST', 'SHOP', 'TREASURE', 'BOSS'];
  const reachableChoices = state.choices.filter((c) => c.kind === 'MAP_NODE' && c.valid);

  return (
    <div
      className="flex h-full w-full overflow-hidden"
      style={{
        gap: 'clamp(10px, 1.2cqw, 18px)',
        paddingTop: 'clamp(8px, 1.2cqh, 16px)',
        paddingRight: 'calc(clamp(8px, 1.2cqw, 18px) + var(--safe-right, 0px))',
        paddingBottom: 'calc(clamp(6px, 1cqh, 14px) + var(--safe-bottom-slim, 0px))',
        paddingLeft: 'calc(clamp(8px, 1.2cqw, 18px) + var(--safe-left, 0px))',
      }}
    >
      {/* Left: Scrollable Visual Spire Map */}
      <div
        ref={scrollRef}
        className="glass-panel scroll-y relative flex-1 rounded-2xl"
        style={{ padding: 'clamp(8px, 1cqw, 16px)' }}
      >
        <div className="mx-auto relative w-full" style={{ maxWidth: 'min(100%, 720px)' }}>
          <svg
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className="w-full h-auto block"
          >
            <style>{`
              @keyframes map-node-breathe {
                0%, 100% { opacity: 0.16; }
                50% { opacity: 0.44; }
              }
              .map-node-breathe {
                animation: map-node-breathe 1.9s ease-in-out infinite;
              }
              @media (prefers-reduced-motion: reduce) {
                .map-node-breathe {
                  animation: none;
                  opacity: 0.28;
                }
              }
            `}</style>

            {/* Boss edges from row 14 */}
            {state.map.nodes
              .filter((n) => n.y === 14)
              .map((n) => (
                <line
                  key={`boss-edge-${n.x}`}
                  x1={nodeX(n.x)}
                  y1={nodeY(n.y)}
                  x2={SVG_W / 2}
                  y2={BOSS_Y}
                  stroke="var(--glass-border-strong)"
                  strokeWidth="2.5"
                  strokeDasharray="6 5"
                />
              ))}

            {/* Normal edges */}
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
                    stroke={isFromCurrent ? 'var(--accent)' : 'var(--glass-border-strong)'}
                    strokeWidth={isFromCurrent ? '3.5' : '2.2'}
                    strokeDasharray={isFromCurrent ? undefined : '5 5'}
                    opacity={isFromCurrent ? 0.95 : 0.65}
                  />
                );
              }),
            )}

            {/* Boss Node at Top */}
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
                  r={31}
                  fill="var(--accent)"
                  className="map-node-breathe"
                />
              )}
              <circle
                cx={SVG_W / 2}
                cy={BOSS_Y}
                r={bossActionId !== null ? 24 : 20}
                fill={bossActionId !== null ? 'var(--accent)' : 'var(--glass-bg-strong)'}
                stroke={bossActionId !== null ? '#ffffff' : 'var(--hp)'}
                strokeWidth="3"
              />
              <g
                transform={`translate(${SVG_W / 2 - 11}, ${BOSS_Y - 11})`}
                style={{ color: bossActionId !== null ? '#0f1419' : 'var(--hp)' }}
              >
                <CrownIcon width="22" height="22" />
              </g>
              <text
                x={SVG_W / 2 + 34}
                y={BOSS_Y + 5}
                fill="var(--ink)"
                fontSize="15"
                fontWeight="700"
              >
                BOSS：{getEncounterZh(state.boss)}
              </text>
            </g>

            {/* Map Floor Nodes */}
            {state.map.nodes.map((n) => {
              const cx = nodeX(n.x);
              const cy = nodeY(n.y);
              const actionId = reachableMap.get(`${n.x},${n.y}`);
              const isReachable = actionId !== undefined;
              const isCurrent = n.x === state.map.curX && n.y === state.map.curY;
              const isBurning = n.x === state.map.burningEliteX && n.y === state.map.burningEliteY;
              const roomColor = ROOM_COLOR[n.room] ?? '#94a3b8';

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
                  {isBurning && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={22}
                      fill="none"
                      stroke="#22c55e"
                      strokeWidth="2.5"
                      strokeDasharray="4 3"
                    />
                  )}
                  {isReachable && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={22}
                      fill="var(--accent)"
                      className="map-node-breathe"
                    />
                  )}
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isReachable || isCurrent ? 16 : 13.5}
                    fill={
                      isCurrent
                        ? 'var(--accent)'
                        : isReachable
                          ? 'var(--card-bg-hover)'
                          : 'var(--glass-bg-strong)'
                    }
                    stroke={isReachable ? 'var(--accent)' : isCurrent ? '#ffffff' : roomColor}
                    strokeWidth={isReachable || isCurrent ? '3' : '1.8'}
                    opacity={n.y < state.map.curY && !isCurrent ? 0.45 : 1}
                  />
                  <g
                    transform={`translate(${cx - 8.5}, ${cy - 8.5})`}
                    style={{ color: isCurrent ? 'var(--accent-ink)' : roomColor }}
                  >
                    <RoomGlyph room={n.room} width="17" height="17" />
                  </g>
                </g>
              );
            })}

            {/* Row numbers along left edge */}
            {Array.from({ length: 15 }, (_, y) => (
              <text
                key={`row-${y}`}
                x={14}
                y={nodeY(y) + 4}
                fill="var(--ink-muted)"
                fontSize="11"
                fontFamily="monospace"
              >
                F{y + 1}
              </text>
            ))}
          </svg>
        </div>
      </div>

      {/* Right: Act Info, Quick Next-Step Buttons & Legend */}
      <aside
        className="glass-panel flex shrink-0 flex-col justify-between gap-3 rounded-2xl overflow-hidden"
        style={{
          width: 'clamp(220px, 28cqw, 310px)',
          padding: 'clamp(10px, 1.2cqw, 18px)',
        }}
      >
        <div className="flex flex-col min-h-0 flex-1 gap-2.5">
          <div className="shrink-0">
            <div
              className="font-serif font-bold leading-snug"
              style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
            >
              第 {state.act} 幕尖塔地图
            </div>
            <div
              className="mt-0.5 leading-snug"
              style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
            >
              本幕首领：<strong style={{ color: 'var(--hp)' }}>{getEncounterZh(state.boss)}</strong>
            </div>
          </div>

          {/* Direct Tappable Next Nodes (super handy on touch screens!) */}
          {interactive && state.screen === 'MAP_SCREEN' && reachableChoices.length > 0 && (
            <div className="flex flex-col min-h-0 flex-1 gap-1.5">
              <div
                className="font-semibold shrink-0"
                style={{ fontSize: 'var(--text-caption)', color: 'var(--accent)' }}
              >
                选择下一层路线：
              </div>
              <div className="scroll-y flex flex-1 flex-col gap-1.5 pt-1 pb-1.5 px-0.5 -mx-0.5">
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
                      className="pressable glass-panel-strong hover-lift flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left cursor-pointer shrink-0"
                      style={{ borderColor: 'var(--accent)' }}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="shrink-0"
                          style={{ color: ROOM_COLOR[c.room ?? 'MONSTER'] ?? 'var(--ink)' }}
                        >
                          <RoomGlyph
                            room={c.room ?? 'MONSTER'}
                            className="w-[clamp(16px,1.4cqw,20px)] h-[clamp(16px,1.4cqw,20px)]"
                          />
                        </span>
                        <div className="min-w-0">
                          <div
                            className="font-bold leading-snug truncate"
                            style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
                          >
                            {rzh.label}
                            {isBurning ? '（绿焰精英）' : ''}
                          </div>
                          <div
                            className="tabular-nums font-mono leading-tight"
                            style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}
                          >
                            {c.room === 'BOSS' ? '前往首领战' : `第 ${(c.y ?? 0) + 1} 层 · 列 ${(c.x ?? 0) + 1}`}
                          </div>
                        </div>
                      </div>
                      <span
                        className="shrink-0 font-bold"
                        style={{ fontSize: 'var(--text-body)', color: 'var(--accent)' }}
                      >
                        →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Map Legend */}
        <div
          className="border-t pt-2.5 space-y-1.5 shrink-0"
          style={{ borderColor: 'var(--glass-border)' }}
        >
          <div
            className="font-semibold"
            style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
          >
            图例说明
          </div>
          <div className="grid grid-cols-2 gap-x-2 gap-y-1">
            {legendRooms.map((r) => (
              <div
                key={r}
                className="flex items-center gap-1.5"
                style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
              >
                <span className="shrink-0" style={{ color: ROOM_COLOR[r] }}>
                  <RoomGlyph
                    room={r}
                    className="w-[clamp(13px,1.1cqw,16px)] h-[clamp(13px,1.1cqw,16px)]"
                  />
                </span>
                <span className="truncate">{getRoomZh(r).label}</span>
              </div>
            ))}
          </div>
          {state.finalAct && (
            <div
              className="leading-snug"
              style={{ fontSize: 'var(--text-micro)', color: 'var(--buff)' }}
            >
              绿色虚线光环 = 火焰精英（击败得绿宝石钥匙）
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
