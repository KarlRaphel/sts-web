import { useState } from 'react';
import { CHARACTERS, getCharacterMeta, getRelicZh } from '../../data/zh/index.ts';
import { useGameStore } from '../../store/gameStore.ts';
import { HeartIcon } from '../components/Icons.tsx';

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
    <div className="relative flex h-full w-full flex-col justify-between gap-[calc(1.2*var(--u))] p-[calc(1.9*var(--u))]">
      {/* Top Header */}
      <header className="flex items-center justify-between gap-[1cqw] shrink-0">
        <div>
          <div className="flex items-baseline gap-[calc(0.8*var(--u))]">
            <h1 className="font-serif font-extrabold tracking-wide leading-none" style={{ fontSize: 'calc(2.45 * var(--u))' }}>
              极简杀戮尖塔
            </h1>
            <span
              className="rounded-full px-[calc(0.75*var(--u))] py-[calc(0.22*var(--u))] font-mono font-semibold"
              style={{
                fontSize: 'calc(0.86 * var(--u))',
                background: 'var(--card-well)',
                border: '1px solid var(--glass-border)',
                color: 'var(--accent-bright)',
              }}
            >
              V2.3.4 离线规则引擎
            </span>
          </div>
          <p className="mt-[calc(0.35*var(--u))]" style={{ fontSize: 'calc(1.0 * var(--u))', color: 'var(--ink-soft)' }}>
            全四角色 · 进阶 A0–A20 · 第四幕心脏 · 完整确定性重放存档
          </p>
        </div>

        <div className="flex items-center gap-[calc(0.55*var(--u))]">
          <button
            type="button"
            onClick={() => setActiveModal('glossary')}
            className="pressable glass-panel rounded-[calc(0.65*var(--u))] px-[calc(1.0*var(--u))] py-[calc(0.58*var(--u))] font-semibold cursor-pointer"
            style={{ fontSize: 'calc(0.96 * var(--u))' }}
          >
            词条速查
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('settings')}
            className="pressable glass-panel rounded-[calc(0.65*var(--u))] px-[calc(1.0*var(--u))] py-[calc(0.58*var(--u))] font-semibold cursor-pointer"
            style={{ fontSize: 'calc(0.96 * var(--u))' }}
          >
            存档与设置
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="pressable glass-panel rounded-[calc(0.65*var(--u))] px-[calc(1.0*var(--u))] py-[calc(0.58*var(--u))] font-semibold cursor-pointer"
            style={{ fontSize: 'calc(0.96 * var(--u))' }}
          >
            {resolvedTheme === 'dark' ? '切浅色' : '切暗色'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      {engineStatus !== 'ready' ? (
        <div className="glass-panel mx-auto my-auto rounded-[calc(1.1*var(--u))] px-[calc(2.4*var(--u))] py-[calc(1.8*var(--u))] text-center">
          <div className="font-serif font-bold" style={{ fontSize: 'calc(1.4 * var(--u))' }}>
            {engineStatus === 'error' ? '规则引擎加载失败' : '正在初始化 WASM 规则引擎…'}
          </div>
          {engineError && (
            <div className="mt-[0.6cqh] font-mono" style={{ fontSize: 'calc(0.92 * var(--u))', color: 'var(--debuff)' }}>
              {engineError}
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-1 min-h-0 flex-col justify-center gap-[calc(1.2*var(--u))]">
          {hasAutosave && autosaveSummary && savedChar && (
            <div
              className="glass-panel-strong flex items-center justify-between gap-[1.5cqw] rounded-[calc(1.0*var(--u))] px-[calc(1.4*var(--u))] py-[calc(0.9*var(--u))] shrink-0"
              style={{ borderColor: 'var(--accent)' }}
            >
              <div className="flex items-center gap-[calc(0.85*var(--u))]">
                <span
                  className="inline-block rounded-full shrink-0"
                  style={{ width: 'calc(0.95 * var(--u))', height: 'calc(0.95 * var(--u))', background: savedChar.accent }}
                />
                <div>
                  <div className="font-bold" style={{ fontSize: 'calc(1.12 * var(--u))' }}>
                    继续上次征程：{savedChar.name}（进阶 A{autosaveSummary.ascension}）
                  </div>
                  <div className="tabular-nums font-mono" style={{ fontSize: 'calc(0.88 * var(--u))', color: 'var(--ink-soft)' }}>
                    已进行 {autosaveSummary.actions.length} 步 · 种子 {autosaveSummary.seedString || autosaveSummary.seed}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => resumeAutosave()}
                className="pressable rounded-[calc(0.7*var(--u))] px-[calc(1.5*var(--u))] py-[calc(0.68*var(--u))] font-bold cursor-pointer shrink-0"
                style={{
                  fontSize: 'calc(1.05 * var(--u))',
                  background: 'linear-gradient(180deg, var(--accent-bright), var(--accent))',
                  color: 'var(--accent-ink)',
                }}
              >
                继续攀塔
              </button>
            </div>
          )}

          {/* 4 Character Cards */}
          <div className="grid grid-cols-4 gap-[calc(1.1*var(--u))] items-stretch">
            {CHARACTERS.map((c) => {
              const active = selectedChar === c.id;
              const relic = getRelicZh(c.starterRelicEnum);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedChar(c.id)}
                  className="pressable glass-panel hover-lift relative flex flex-col justify-between rounded-[calc(1.05*var(--u))] p-[calc(1.25*var(--u))] text-left cursor-pointer"
                  style={{
                    minHeight: 'clamp(138px, calc(21 * var(--u)), 300px)',
                    border: active ? `2px solid ${c.accent}` : '1px solid var(--glass-border)',
                    background: active ? 'var(--card-bg-hover)' : 'var(--card-bg)',
                    boxShadow: active
                      ? `0 12px 28px rgba(0,0,0,0.38), 0 0 0 1px ${c.accent}`
                      : 'var(--shadow-card)',
                  }}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[4px] rounded-t-[calc(1*var(--u))]"
                    style={{ background: c.accent }}
                  />
                  <div>
                    <div className="flex items-center justify-between pt-[calc(0.25*var(--u))]">
                      <span className="font-serif font-bold" style={{ fontSize: 'calc(1.42 * var(--u))' }}>
                        {c.name}
                      </span>
                      <span
                        className="tabular-nums inline-flex items-center gap-[calc(0.25*var(--u))] font-mono font-bold"
                        style={{ fontSize: 'calc(1.02 * var(--u))', color: 'var(--hp)' }}
                      >
                        <HeartIcon style={{ width: 'calc(1.05 * var(--u))', height: 'calc(1.05 * var(--u))' }} />
                        {c.hp}
                      </span>
                    </div>
                    <div className="font-mono" style={{ fontSize: 'calc(0.84 * var(--u))', color: 'var(--ink-muted)' }}>
                      {c.subtitle}
                    </div>
                    <p
                      className="mt-[calc(0.8*var(--u))] leading-relaxed"
                      style={{ fontSize: 'calc(0.95 * var(--u))', color: 'var(--ink-soft)' }}
                    >
                      {c.desc}
                    </p>
                  </div>

                  <div
                    className="mt-[calc(0.9*var(--u))] rounded-[calc(0.65*var(--u))] px-[calc(0.75*var(--u))] py-[calc(0.55*var(--u))]"
                    style={{ background: 'var(--card-well)', border: '1px solid var(--glass-border)' }}
                  >
                    <div className="font-semibold" style={{ fontSize: 'calc(0.88 * var(--u))', color: c.accent }}>
                      初始遗物：{relic.name}
                    </div>
                    <div className="mt-[2px] leading-snug" style={{ fontSize: 'calc(0.82 * var(--u))', color: 'var(--ink-soft)' }}>
                      {relic.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom Launch Bar */}
      <footer className="glass-panel flex flex-wrap items-center justify-between gap-[calc(1*var(--u))] rounded-[calc(1.0*var(--u))] px-[calc(1.4*var(--u))] py-[calc(0.85*var(--u))] shrink-0">
        <div className="flex flex-wrap items-center gap-[calc(1.4*var(--u))]">
          {/* Ascension Control */}
          <div className="flex items-center gap-[calc(0.5*var(--u))]">
            <span className="font-semibold" style={{ fontSize: 'calc(0.96 * var(--u))', color: 'var(--ink-soft)' }}>
              进阶等级
            </span>
            <button
              type="button"
              onClick={() => setAscension((a) => Math.max(0, a - 1))}
              className="pressable inline-flex items-center justify-center rounded-[calc(0.5*var(--u))] font-mono font-bold cursor-pointer"
              style={{
                width: 'calc(2.3 * var(--u))',
                height: 'calc(2.3 * var(--u))',
                fontSize: 'calc(1.05 * var(--u))',
                background: 'var(--card-well)',
                border: '1px solid var(--glass-border)',
              }}
            >
              −
            </button>
            <span
              className="tabular-nums w-[calc(3.2*var(--u))] text-center font-mono font-bold"
              style={{ fontSize: 'calc(1.1 * var(--u))', color: ascension > 0 ? 'var(--accent-bright)' : 'var(--ink)' }}
            >
              A{ascension}
            </span>
            <button
              type="button"
              onClick={() => setAscension((a) => Math.min(20, a + 1))}
              className="pressable inline-flex items-center justify-center rounded-[calc(0.5*var(--u))] font-mono font-bold cursor-pointer"
              style={{
                width: 'calc(2.3 * var(--u))',
                height: 'calc(2.3 * var(--u))',
                fontSize: 'calc(1.05 * var(--u))',
                background: 'var(--card-well)',
                border: '1px solid var(--glass-border)',
              }}
            >
              +
            </button>
          </div>

          <label className="flex items-center gap-[calc(0.45*var(--u))] cursor-pointer" style={{ fontSize: 'calc(0.96 * var(--u))' }}>
            <input
              type="checkbox"
              checked={finalAct}
              onChange={(e) => setFinalAct(e.target.checked)}
              className="accent-amber-500"
              style={{ width: 'calc(1.15 * var(--u))', height: 'calc(1.15 * var(--u))' }}
            />
            <span style={{ color: 'var(--ink-soft)' }}>开启第四幕（心脏）</span>
          </label>

          <div className="flex items-center gap-[calc(0.45*var(--u))]">
            <span style={{ fontSize: 'calc(0.94 * var(--u))', color: 'var(--ink-soft)' }}>自定义种子</span>
            <input
              type="text"
              value={seedInput}
              onChange={(e) => setSeedInput(e.target.value)}
              placeholder="留空随机"
              maxLength={18}
              className="selectable-text rounded-[calc(0.55*var(--u))] px-[calc(0.65*var(--u))] py-[calc(0.38*var(--u))] font-mono uppercase"
              style={{
                width: 'calc(10.5 * var(--u))',
                fontSize: 'calc(0.92 * var(--u))',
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
          className="pressable rounded-[calc(0.75*var(--u))] px-[calc(2.0*var(--u))] py-[calc(0.78*var(--u))] font-bold cursor-pointer disabled:opacity-40 shadow-md"
          style={{
            fontSize: 'calc(1.15 * var(--u))',
            background: activeChar.accent,
            color: '#ffffff',
            border: '1px solid rgba(255,255,255,0.22)',
          }}
        >
          以「{activeChar.name}」启程
        </button>
      </footer>
    </div>
  );
}
