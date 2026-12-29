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

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-[2.4cqw]">
      {/* Top Header */}
      <header className="flex items-center justify-between gap-[1cqw]">
        <div>
          <div className="flex items-baseline gap-[0.8cqw]">
            <h1 className="font-serif font-bold tracking-wide" style={{ fontSize: '2.5cqw' }}>
              极简杀戮尖塔
            </h1>
            <span
              className="rounded-full px-[0.7cqw] py-[0.2cqh] font-mono font-semibold"
              style={{ fontSize: '0.9cqw', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--ink-soft)' }}
            >
              1代全四角色 · WASM 离线内核
            </span>
          </div>
          <p className="mt-[0.3cqh]" style={{ fontSize: '1.05cqw', color: 'var(--ink-soft)' }}>
            对齐官方 V2.3.4 规则与 RNG · 零原画素材 · 支持 A0–A20 进阶与第四幕心脏
          </p>
        </div>

        <div className="flex items-center gap-[0.6cqw]">
          <button
            type="button"
            onClick={() => setActiveModal('glossary')}
            className="glass-panel rounded-[0.7cqw] px-[1cqw] py-[0.7cqh] font-semibold cursor-pointer"
            style={{ fontSize: '1.0cqw' }}
          >
            词条速查
          </button>
          <button
            type="button"
            onClick={() => setActiveModal('settings')}
            className="glass-panel rounded-[0.7cqw] px-[1cqw] py-[0.7cqh] font-semibold cursor-pointer"
            style={{ fontSize: '1.0cqw' }}
          >
            存档/设置
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="glass-panel rounded-[0.7cqw] px-[1cqw] py-[0.7cqh] font-semibold cursor-pointer"
            style={{ fontSize: '1.0cqw' }}
          >
            {resolvedTheme === 'dark' ? '切浅色' : '切暗色'}
          </button>
        </div>
      </header>

      {/* Engine Loading / Error Notice or Resume Banner */}
      {engineStatus !== 'ready' ? (
        <div className="glass-panel mx-auto my-auto rounded-[1.2cqw] px-[2.4cqw] py-[2cqh] text-center">
          <div className="font-bold" style={{ fontSize: '1.4cqw' }}>
            {engineStatus === 'error' ? '规则引擎加载失败' : '正在初始化 WASM 规则引擎...'}
          </div>
          {engineError && (
            <div className="mt-[0.6cqh] font-mono" style={{ fontSize: '0.95cqw', color: 'var(--debuff)' }}>
              {engineError}
            </div>
          )}
        </div>
      ) : (
        <div className="my-auto flex flex-col gap-[1.8cqh]">
          {hasAutosave && autosaveSummary && savedChar && (
            <div
              className="glass-panel-strong flex items-center justify-between gap-[1.5cqw] rounded-[1.1cqw] px-[1.6cqw] py-[1.2cqh]"
              style={{ borderColor: 'var(--accent)' }}
            >
              <div className="flex items-center gap-[1cqw]">
                <span
                  className="inline-block rounded-full"
                  style={{ width: '1cqw', height: '1cqw', background: savedChar.accent }}
                />
                <div>
                  <div className="font-bold" style={{ fontSize: '1.2cqw' }}>
                    检测到未完成的征程：{savedChar.name}（进阶 A{autosaveSummary.ascension}）
                  </div>
                  <div className="font-mono" style={{ fontSize: '0.92cqw', color: 'var(--ink-soft)' }}>
                    已执行 {autosaveSummary.actions.length} 步 · 种子 {autosaveSummary.seedString || autosaveSummary.seed}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => resumeAutosave()}
                className="rounded-[0.75cqw] px-[1.6cqw] py-[0.9cqh] font-bold cursor-pointer shrink-0"
                style={{ fontSize: '1.1cqw', background: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                继续攀塔
              </button>
            </div>
          )}

          {/* 4 Characters Grid */}
          <div className="grid grid-cols-4 gap-[1.2cqw]">
            {CHARACTERS.map((c) => {
              const active = selectedChar === c.id;
              const relic = getRelicZh(c.starterRelicEnum);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setSelectedChar(c.id)}
                  className="glass-panel hover-lift relative flex flex-col justify-between rounded-[1.1cqw] p-[calc(1.3*var(--u))] text-left cursor-pointer transition-all"
                  style={{
                    minHeight: 'clamp(140px, 36cqh, 310px)',
                    border: active ? `2px solid ${c.accent}` : '1px solid var(--glass-border)',
                    background: active ? 'var(--card-bg-hover)' : 'var(--glass-bg)',
                  }}
                >
                  <div
                    className="absolute inset-x-0 top-0 h-[0.6cqh] rounded-t-[1cqw]"
                    style={{ background: c.accent }}
                  />
                  <div>
                    <div className="flex items-center justify-between pt-[0.4cqh]">
                      <span className="font-bold" style={{ fontSize: '1.45cqw' }}>
                        {c.name}
                      </span>
                      <span
                        className="inline-flex items-center gap-[0.25cqw] font-mono font-bold"
                        style={{ fontSize: '1.05cqw', color: 'var(--hp)' }}
                      >
                        <HeartIcon className="w-[1.1cqw] h-[1.1cqw]" />
                        {c.hp}
                      </span>
                    </div>
                    <div className="font-mono" style={{ fontSize: '0.88cqw', color: 'var(--ink-muted)' }}>
                      {c.subtitle}
                    </div>
                    <p className="mt-[1.1cqh] leading-relaxed" style={{ fontSize: '0.98cqw', color: 'var(--ink-soft)' }}>
                      {c.desc}
                    </p>
                  </div>

                  <div
                    className="mt-[1.2cqh] rounded-[0.65cqw] px-[0.75cqw] py-[0.65cqh]"
                    style={{ background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
                  >
                    <div className="font-semibold" style={{ fontSize: '0.9cqw', color: c.accent }}>
                      初始遗物：{relic.name}
                    </div>
                    <div className="mt-[0.2cqh] leading-snug" style={{ fontSize: '0.84cqw', color: 'var(--ink-soft)' }}>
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
      <footer className="glass-panel flex flex-wrap items-center justify-between gap-[1.2cqw] rounded-[1.1cqw] px-[1.5cqw] py-[1.1cqh]">
        <div className="flex flex-wrap items-center gap-[1.4cqw]">
          {/* Ascension Control */}
          <div className="flex items-center gap-[0.55cqw]">
            <span className="font-semibold" style={{ fontSize: '1.0cqw', color: 'var(--ink-soft)' }}>
              进阶等级
            </span>
            <button
              type="button"
              onClick={() => setAscension((a) => Math.max(0, a - 1))}
              className="rounded-[0.5cqw] px-[0.7cqw] py-[0.35cqh] font-mono font-bold cursor-pointer"
              style={{ fontSize: '1.05cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
            >
              −
            </button>
            <span className="w-[3.4cqw] text-center font-mono font-bold" style={{ fontSize: '1.15cqw', color: ascension > 0 ? 'var(--accent)' : 'var(--ink)' }}>
              A{ascension}
            </span>
            <button
              type="button"
              onClick={() => setAscension((a) => Math.min(20, a + 1))}
              className="rounded-[0.5cqw] px-[0.7cqw] py-[0.35cqh] font-mono font-bold cursor-pointer"
              style={{ fontSize: '1.05cqw', background: 'var(--glass-bg-strong)', border: '1px solid var(--glass-border)' }}
            >
              +
            </button>
          </div>

          {/* Final Act Toggle */}
          <label className="flex items-center gap-[0.45cqw] cursor-pointer" style={{ fontSize: '1.0cqw' }}>
            <input
              type="checkbox"
              checked={finalAct}
              onChange={(e) => setFinalAct(e.target.checked)}
              className="w-[1.2cqw] h-[1.2cqw] accent-amber-500"
            />
            <span style={{ color: 'var(--ink-soft)' }}>开启第四幕（心脏）</span>
          </label>

          {/* Optional Seed */}
          <div className="flex items-center gap-[0.45cqw]">
            <span style={{ fontSize: '0.96cqw', color: 'var(--ink-soft)' }}>自定义种子</span>
            <input
              type="text"
              value={seedInput}
              onChange={(e) => setSeedInput(e.target.value)}
              placeholder="留空随机"
              maxLength={18}
              className="selectable-text w-[11cqw] rounded-[0.55cqw] px-[0.65cqw] py-[0.4cqh] font-mono uppercase"
              style={{
                fontSize: '0.95cqw',
                background: 'var(--glass-bg-strong)',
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
          className="rounded-[0.8cqw] px-[2.2cqw] py-[1.0cqh] font-bold cursor-pointer disabled:opacity-40"
          style={{
            fontSize: '1.22cqw',
            background: CHARACTERS[selectedChar]?.accent ?? 'var(--accent)',
            color: '#ffffff',
          }}
        >
          以「{CHARACTERS[selectedChar]?.name}」启程
        </button>
      </footer>
    </div>
  );
}
