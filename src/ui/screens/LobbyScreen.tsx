import { useState } from 'react';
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

  const ready = engineStatus === 'ready';
  const savedChar = autosaveSummary ? getCharacterMeta(autosaveSummary.character) : null;
  const activeChar = CHARACTERS[selectedChar] ?? CHARACTERS[0];

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden"
      style={{
        paddingTop: 'calc(clamp(10px, 1.6cqh, 24px) + var(--safe-top, 0px))',
        paddingRight: 'calc(clamp(12px, 1.8cqw, 28px) + var(--safe-right, 0px))',
        paddingBottom: 'calc(clamp(8px, 1.2cqh, 20px) + var(--safe-bottom-slim, 0px))',
        paddingLeft: 'calc(clamp(12px, 1.8cqw, 28px) + var(--safe-left, 0px))',
        gap: 'clamp(8px, 1.4cqh, 18px)',
      }}
    >
      {/* Subtle Act 1 Spire Atmospheric Backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-55">
        <ActBackdrop act={1} />
      </div>

      {/* Top Header */}
      <header className="relative z-10 flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline gap-2">
            <h1
              className="font-serif font-extrabold tracking-wide leading-none"
              style={{ fontSize: 'var(--text-display)', color: 'var(--ink)' }}
            >
              极简杀戮尖塔
            </h1>
            <span
              className="rounded-full px-2.5 py-0.5 font-mono font-semibold whitespace-nowrap"
              style={{
                fontSize: 'var(--text-micro)',
                background: 'var(--card-well)',
                border: '1px solid var(--glass-border)',
                color: 'var(--accent-bright)',
              }}
            >
              V2.3.4 离线规则引擎
            </span>
          </div>
          <p
            className="mt-1 truncate"
            style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
          >
            全四角色 · 进阶 A0–A20 · 第四幕心脏 · 完整确定性重放存档
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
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
            词条速查
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('settings')}
            className="pressable glass-panel inline-flex items-center justify-center rounded-lg px-3 font-semibold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
          >
            存档与设置
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="pressable glass-panel inline-flex items-center justify-center rounded-lg px-3 font-semibold whitespace-nowrap cursor-pointer"
            style={{ height: 'var(--ctrl-h)', fontSize: 'var(--text-caption)', color: 'var(--ink)' }}
          >
            {resolvedTheme === 'dark' ? '切浅色' : '切暗色'}
          </button>
        </div>
      </header>

      {/* Main Content (gracefully scrolls via .scroll-y ONLY on ultra-short viewports) */}
      {engineStatus !== 'ready' ? (
        <div className="relative z-10 glass-panel mx-auto my-auto rounded-2xl px-8 py-6 text-center">
          <div className="font-serif font-bold" style={{ fontSize: 'var(--text-heading)', color: 'var(--ink)' }}>
            {engineStatus === 'error' ? '规则引擎加载失败' : '正在初始化 WASM 规则引擎…'}
          </div>
          {engineError && (
            <div className="mt-2 font-mono" style={{ fontSize: 'var(--text-caption)', color: 'var(--debuff)' }}>
              {engineError}
            </div>
          )}
        </div>
      ) : (
        <div className="relative z-10 scroll-y flex-1 min-h-0">
          <div
            className="flex min-h-full flex-col justify-center py-0.5"
            style={{ gap: 'clamp(8px, 1.3cqh, 16px)' }}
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
                      继续上次征程：{savedChar.name}（进阶 A{autosaveSummary.ascension}）
                    </div>
                    <div
                      className="tabular-nums font-mono truncate"
                      style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                    >
                      已进行 {autosaveSummary.actions.length} 步 · 种子 {autosaveSummary.seedString || autosaveSummary.seed}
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
                    {/* Top character accent bar */}
                    <div
                      className="absolute inset-x-0 top-0 h-[3.5px]"
                      style={{ background: c.accent }}
                    />
                    {/* Subtle crest ambiance wash */}
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 h-20 opacity-20"
                      style={{
                        background: `radial-gradient(85% 90% at 24% 0%, ${c.accent}, transparent 75%)`,
                      }}
                    />

                    <div className="relative z-10">
                      {/* Header Row: Bespoke HeroArt Crest + Name + HP */}
                      <div className="flex items-center justify-between gap-2 pt-0.5">
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className="flex items-center justify-center rounded-xl shrink-0 overflow-hidden"
                            style={{
                              width: 'clamp(34px, calc(4.0 * var(--u)), 58px)',
                              height: 'clamp(34px, calc(4.0 * var(--u)), 58px)',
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
                            <div
                              className="font-mono leading-tight truncate"
                              style={{ fontSize: 'var(--text-micro)', color: 'var(--ink-muted)' }}
                            >
                              {c.subtitle}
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

                      {/* Character Archetype Description */}
                      <p
                        className="mt-2.5 leading-snug"
                        style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
                      >
                        {c.desc}
                      </p>
                    </div>

                    {/* Starter Relic Well */}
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
                          初始遗物：{relic.name}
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

      {/* Bottom Launch Bar */}
      <footer
        className="relative z-10 glass-panel flex flex-wrap items-center justify-between rounded-xl shrink-0"
        style={{
          gap: 'clamp(8px, 1cqw, 16px)',
          padding: 'clamp(7px, 0.9cqh, 12px) clamp(12px, 1.4cqw, 20px)',
        }}
      >
        <div
          className="flex flex-wrap items-center"
          style={{ gap: 'clamp(10px, 1.5cqw, 22px)' }}
        >
          {/* Ascension Control */}
          <div className="flex items-center gap-1.5">
            <span
              className="font-semibold whitespace-nowrap"
              style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
            >
              进阶等级
            </span>
            <button
              type="button"
              onClick={() => setAscension((a) => Math.max(0, a - 1))}
              aria-label="降低进阶等级"
              className="pressable inline-flex items-center justify-center rounded-md font-mono font-bold cursor-pointer"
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
              className="tabular-nums w-9 text-center font-mono font-bold"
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
              className="pressable inline-flex items-center justify-center rounded-md font-mono font-bold cursor-pointer"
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

          <label
            className="flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            style={{ fontSize: 'var(--text-caption)' }}
          >
            <input
              type="checkbox"
              checked={finalAct}
              onChange={(e) => setFinalAct(e.target.checked)}
              className="h-4 w-4 accent-amber-500"
            />
            <span style={{ color: 'var(--ink-soft)' }}>开启第四幕（心脏）</span>
          </label>

          <div className="flex items-center gap-1.5">
            <span
              className="whitespace-nowrap"
              style={{ fontSize: 'var(--text-caption)', color: 'var(--ink-soft)' }}
            >
              自定义种子
            </span>
            <input
              type="text"
              value={seedInput}
              onChange={(e) => setSeedInput(e.target.value)}
              placeholder="留空随机"
              maxLength={18}
              className="selectable-text rounded-md px-2.5 font-mono uppercase"
              style={{
                width: 'clamp(96px, 11cqw, 152px)',
                height: 'var(--ctrl-h)',
                fontSize: 'var(--text-caption)',
                background: 'var(--card-well)',
                border: '1px solid var(--glass-border)',
                color: 'var(--ink)',
              }}
            />
          </div>
        </div>

        <button
          type="button"
          disabled={!ready}
          onClick={() => startRun({ character: selectedChar, ascension, finalAct, seed: seedInput })}
          className="pressable inline-flex items-center justify-center rounded-xl font-bold cursor-pointer disabled:opacity-40 shadow-md whitespace-nowrap"
          style={{
            minHeight: 'var(--ctrl-h)',
            padding: 'clamp(6px, 0.7cqh, 10px) clamp(16px, 2cqw, 28px)',
            fontSize: 'var(--text-body)',
            background: activeChar.accent,
            color: '#ffffff',
            border: '1px solid rgba(255,255,255,0.24)',
          }}
        >
          以「{activeChar.name}」启程
        </button>
      </footer>
    </div>
  );
}
