import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CHARACTERS, getCharacterMeta, getRelicZh } from '../../data/zh/index.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { RelicArt } from '../components/AtlasArt.tsx';
import { HeroArt } from '../components/EntityArt.tsx';
import { HeartIcon } from '../components/Icons.tsx';
import { ActBackdrop } from '../components/TextureDefs.tsx';

export function LobbyScreen() {
  const engineStatus = useGameStore((s) => s.engineStatus);
  const engineError = useGameStore((s) => s.engineError);
  const hasAutosave = useGameStore((s) => s.hasAutosave);
  const autosaveSummary = useGameStore((s) => s.autosaveSummary);
  const startRun = useGameStore((s) => s.startRun);
  const resumeAutosave = useGameStore((s) => s.resumeAutosave);
  const toggleTheme = useGameStore((s) => s.toggleTheme);
  const resolvedTheme = useGameStore((s) => s.resolvedTheme);
  const setActiveModal = useGameStore((s) => s.setActiveModal);

  const [selectedChar, setSelectedChar] = useState<number>(0);
  const [ascension, setAscension] = useState<number>(0);
  const [finalAct, setFinalAct] = useState<boolean>(true);
  const [seedInput, setSeedInput] = useState<string>('');
  const [runOptsOpen, setRunOptsOpen] = useState<boolean>(false);

  const ready = engineStatus === 'ready';
  const savedChar = autosaveSummary ? getCharacterMeta(autosaveSummary.character) : null;
  const activeChar = CHARACTERS[selectedChar] ?? CHARACTERS[0];

  const runSummaryParts = [`A${ascension}`];
  if (finalAct) runSummaryParts.push('第四幕');
  if (seedInput.trim()) runSummaryParts.push(seedInput.trim().toUpperCase());

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden"
      style={{
        paddingTop: 'calc(clamp(10px, 1.6cqh, 24px) + var(--safe-top, 0px))',
        paddingRight: 'calc(clamp(12px, 1.8cqw, 28px) + var(--safe-right, 0px))',
        paddingBottom: 'calc(clamp(10px, 1.5cqh, 22px) + var(--safe-bottom-slim, 0px))',
        paddingLeft: 'calc(clamp(12px, 1.8cqw, 28px) + var(--safe-left, 0px))',
        gap: 'clamp(8px, 1.4cqh, 18px)',
      }}
    >
      {/* Subtle Act 1 Spire Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-55">
        <ActBackdrop act={1} />
      </div>

      {/* Top Header: Clean Title + Compact Actions */}
      <header className="relative z-10 flex items-center justify-between gap-3 shrink-0">
        <h1
          className="font-serif font-extrabold tracking-wide leading-none truncate"
          style={{ fontSize: 'var(--text-display)', color: 'var(--ink)' }}
        >
          杀戮尖塔·Web
        </h1>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setActiveModal('support')}
            aria-label="点赞与赞赏"
            title="点赞与赞赏"
            className="pressable glass-panel inline-flex items-center justify-center gap-1 rounded-lg px-2.5 font-semibold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--accent-bright)' }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M7 10v12" />
              <path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
            </svg>
            <span>点赞</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('compendium')}
            className="pressable glass-panel inline-flex items-center justify-center rounded-lg px-3 font-semibold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--accent-bright)' }}
          >
            图鉴
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('glossary')}
            className="pressable glass-panel inline-flex items-center justify-center rounded-lg px-3 font-semibold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
          >
            词条
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('settings')}
            className="pressable glass-panel inline-flex items-center justify-center rounded-lg px-3 font-semibold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
          >
            设置
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="pressable glass-panel inline-flex items-center justify-center rounded-lg px-3 font-semibold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
          >
            {resolvedTheme === 'dark' ? '浅色' : '暗色'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      {engineStatus !== 'ready' ? (
        <div className="relative z-10 glass-panel mx-auto my-auto rounded-2xl px-8 py-6 text-center">
          <div className="font-serif font-bold" style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}>
            {engineStatus === 'error' ? '规则引擎加载失败' : '正在初始化…'}
          </div>
          {engineError && (
            <div className="mt-2 font-mono" style={{ fontSize: 'var(--text-caption)', color: 'var(--debuff)' }}>
              {engineError}
            </div>
          )}
        </div>
      ) : (
        <div className="relative z-10 scroll-y flex-1 min-h-0 px-1 -mx-1">
          <div
            className="flex min-h-full flex-col justify-center py-1.5"
            style={{ gap: 'clamp(10px, 1.6cqh, 20px)' }}
          >
            {hasAutosave && autosaveSummary && savedChar && (
              <div
                className="glass-panel-strong flex items-center justify-between gap-3 rounded-xl px-4 py-2.5 shrink-0"
                style={{ borderColor: 'var(--accent)' }}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="inline-block rounded-full shrink-0"
                    style={{
                      width: 'clamp(10px, 0.9cqw, 13px)',
                      height: 'clamp(10px, 0.9cqw, 13px)',
                      background: savedChar.accent,
                      boxShadow: `0 0 10px ${savedChar.accent}80`,
                    }}
                  />
                  <div className="min-w-0">
                    <div
                      className="font-bold truncate"
                      style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}
                    >
                      {savedChar.name} · A{autosaveSummary.ascension}
                    </div>
                    <div
                      className="tabular-nums font-mono truncate"
                      style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                    >
                      {autosaveSummary.actions.length} 步 · {autosaveSummary.seedString || autosaveSummary.seed}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => resumeAutosave()}
                  className="pressable inline-flex items-center justify-center rounded-lg px-4 font-bold cursor-pointer shrink-0 whitespace-nowrap"
                  style={{
                    height: 'var(--ctrl-h)',
                    fontSize: 'var(--text-body)',
                    background: 'linear-gradient(180deg, var(--accent-bright), var(--accent))',
                    color: 'var(--accent-ink)',
                  }}
                >
                  继续攀塔
                </button>
              </div>
            )}

            {/* 4 Character Cards */}
            <div
              className="grid grid-cols-4 items-stretch"
              style={{ gap: 'clamp(8px, 1.1cqw, 18px)' }}
            >
              {CHARACTERS.map((c) => {
                const active = selectedChar === c.id;
                const relic = getRelicZh(c.starterRelicEnum);
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedChar(c.id)}
                    className="pressable glass-panel hover-lift relative flex flex-col justify-between overflow-hidden rounded-2xl text-left cursor-pointer"
                    style={{
                      padding: 'clamp(10px, 1.25cqw, 20px)',
                      border: active ? `2px solid ${c.accent}` : '1px solid var(--glass-border)',
                      background: active ? 'var(--card-bg-hover)' : 'var(--card-bg)',
                      boxShadow: active
                        ? `0 12px 28px rgba(0,0,0,0.34), 0 0 0 1px ${c.accent}`
                        : 'var(--shadow-card)',
                    }}
                  >
                    <div
                      className="absolute inset-x-0 top-0 h-[3.5px]"
                      style={{ background: c.accent }}
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-20 opacity-20"
                      style={{
                        background: `radial-gradient(85% 90% at 24% 0%, ${c.accent}, transparent 75%)`,
                      }}
                    />

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className="flex items-center justify-center rounded-xl shrink-0 overflow-hidden"
                            style={{
                              width: 'clamp(36px, calc(4.2 * var(--u)), 60px)',
                              height: 'clamp(36px, calc(4.2 * var(--u)), 60px)',
                              background: 'var(--card-well)',
                              border: `1px solid ${active ? c.accent : 'var(--glass-border)'}`,
                            }}
                          >
                            <HeroArt
                              character={c.id}
                              className="w-full h-full"
                              style={{ padding: '3px' }}
                            />
                          </div>
                          <div className="min-w-0">
                            <div
                              className="font-serif font-bold leading-tight truncate"
                              style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}
                            >
                              {c.name}
                            </div>
                          </div>
                        </div>

                        <span
                          className="tabular-nums inline-flex items-center gap-1 font-mono font-bold shrink-0"
                          style={{ fontSize: 'var(--text-caption)', color: 'var(--hp)' }}
                        >
                          <HeartIcon
                            style={{
                              width: 'clamp(12px, calc(1.05 * var(--u)), 15px)',
                              height: 'clamp(12px, calc(1.05 * var(--u)), 15px)',
                            }}
                          />
                          {c.hp}
                        </span>
                      </div>

                      <p
                        className="mt-2.5 leading-snug"
                        style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                      >
                        {c.desc}
                      </p>
                    </div>

                    <div
                      className="relative z-10 mt-2.5 flex items-start gap-2 rounded-xl px-2.5 py-2"
                      style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border)' }}
                    >
                      <RelicArt
                        enumName={c.starterRelicEnum}
                        accent={c.accent}
                        style={{ width: '28px', height: '28px', flexShrink: 0, marginTop: '1px' }}
                      />
                      <div className="min-w-0">
                        <div
                          className="font-semibold leading-snug"
                          style={{ fontSize: 'var(--text-caption)', color: c.accent }}
                        >
                          {relic.name}
                        </div>
                        <div
                          className="mt-0.5 leading-snug"
                          style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-soft)' }}
                        >
                          {relic.desc}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Bottom-Anchored Floating Action Row (No heavy footer bar box) */}
      <div className="relative z-10 flex items-center justify-between gap-3 shrink-0">
        {/* Compact Single Button for Difficulty & Seed Popover */}
        <button
          type="button"
          onClick={() => setRunOptsOpen(true)}
          className="pressable glass-panel inline-flex items-center gap-2 rounded-xl px-3.5 font-semibold cursor-pointer whitespace-nowrap"
          style={{
            height: 'clamp(42px, 5.4cqh, 52px)',
            fontSize: 'var(--text-body)',
            color: 'var(--ink)',
            border: '1px solid var(--glass-border-strong)',
          }}
        >
          <span>难度与种子</span>
          <span
            className="tabular-nums rounded-full px-2 py-0.5 font-mono font-bold"
            style={{
              fontSize: 'var(--text-micro)',
              background: 'var(--card-well)',
              color: ascension > 0 || seedInput.trim() ? 'var(--accent-bright)' : 'var(--ink-soft)',
            }}
          >
            {runSummaryParts.join(' · ')}
          </span>
        </button>

        {/* Enlarged Primary Embark Button */}
        <button
          type="button"
          disabled={!ready}
          onClick={() => startRun({ character: selectedChar, ascension, finalAct, seed: seedInput })}
          className="pressable inline-flex items-center justify-center rounded-2xl font-serif font-extrabold tracking-wide cursor-pointer disabled:opacity-40 shadow-xl whitespace-nowrap"
          style={{
            minHeight: 'clamp(46px, 6.2cqh, 58px)',
            padding: '0 clamp(26px, 3.6cqw, 48px)',
            fontSize: 'clamp(16px, calc(1.55 * var(--u)), 21px)',
            background: `linear-gradient(180deg, color-mix(in srgb, ${activeChar.accent} 86%, #ffffff 14%), ${activeChar.accent})`,
            color: '#ffffff',
            border: '1.5px solid rgba(255,255,255,0.3)',
            boxShadow: `0 10px 26px color-mix(in srgb, ${activeChar.accent} 42%, rgba(0,0,0,0.45))`,
          }}
        >
          以「{activeChar.name}」启程
        </button>
      </div>

      {/* Floating Secondary Popover Modal for Ascension / Final Act / Seed */}
      <AnimatePresence>
        {runOptsOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            onClick={() => setRunOptsOpen(false)}
            className="absolute inset-0 z-40 flex items-center justify-center bg-black/52 p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-strong w-full max-w-sm rounded-2xl p-4 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b pb-2.5" style={{ borderColor: 'var(--glass-border)' }}>
                <h3 className="font-serif font-bold" style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}>
                  难度与种子
                </h3>
                <button
                  type="button"
                  onClick={() => setRunOptsOpen(false)}
                  className="pressable rounded-lg px-2.5 py-1 font-semibold cursor-pointer"
                  style={{ fontSize: 'var(--text-caption)', background: 'var(--card-well)', color: 'var(--ink-soft)' }}
                >
                  完成
                </button>
              </div>

              {/* Ascension */}
              <div className="flex items-center justify-between gap-3">
                <span className="font-semibold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                  进阶等级
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setAscension((a) => Math.max(0, a - 1))}
                    aria-label="降低进阶等级"
                    className="pressable inline-flex items-center justify-center rounded-lg font-mono font-bold cursor-pointer"
                    style={{
                      width: 'var(--ctrl-h)',
                      height: 'var(--ctrl-h)',
                      fontSize: 'var(--text-body)',
                      background: 'var(--card-well)',
                      color: 'var(--ink)',
                      border: '1px solid var(--glass-border)',
                    }}
                  >
                    −
                  </button>
                  <span
                    className="tabular-nums w-11 text-center font-mono font-bold"
                    style={{
                      fontSize: 'var(--text-body)',
                      color: ascension > 0 ? 'var(--accent-bright)' : 'var(--ink)',
                    }}
                  >
                    A{ascension}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAscension((a) => Math.min(20, a + 1))}
                    aria-label="提高进阶等级"
                    className="pressable inline-flex items-center justify-center rounded-lg font-mono font-bold cursor-pointer"
                    style={{
                      width: 'var(--ctrl-h)',
                      height: 'var(--ctrl-h)',
                      fontSize: 'var(--text-body)',
                      background: 'var(--card-well)',
                      color: 'var(--ink)',
                      border: '1px solid var(--glass-border)',
                    }}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Final Act */}
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="font-semibold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                  第四幕（心脏）
                </span>
                <input
                  type="checkbox"
                  checked={finalAct}
                  onChange={(e) => setFinalAct(e.target.checked)}
                  className="h-4 w-4 accent-amber-500"
                />
              </label>

              {/* Seed */}
              <div className="space-y-1.5">
                <div className="font-semibold" style={{ fontSize: 'var(--text-body)', color: 'var(--ink)' }}>
                  种子代码
                </div>
                <input
                  type="text"
                  value={seedInput}
                  onChange={(e) => setSeedInput(e.target.value)}
                  placeholder="留空随机"
                  maxLength={18}
                  className="selectable-text w-full rounded-lg px-3 font-mono uppercase"
                  style={{
                    height: 'var(--ctrl-h)',
                    fontSize: 'var(--text-caption)',
                    background: 'var(--card-well)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--ink)',
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
