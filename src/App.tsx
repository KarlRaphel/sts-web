import { useEffect, useRef, useState } from 'react';
import { createStsEngineFromFactory, type StsEngine, type WasmModuleFactory } from './engine/wasmEngine.ts';
import type { StsGameState } from './engine/types.ts';

const CHARACTERS = [
  { id: 0, label: '铁甲战士 (Ironclad)' },
  { id: 1, label: '静默猎手 (Silent)' },
  { id: 2, label: '故障机器人 (Defect)' },
  { id: 3, label: '观者 (Watcher)' },
] as const;

export function App() {
  const engineRef = useRef<StsEngine | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [state, setState] = useState<StsGameState | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const base = import.meta.env.BASE_URL;
        const mod = (await import(/* @vite-ignore */ `${base}wasm/sts_engine.mjs`)) as {
          default: WasmModuleFactory;
        };
        const engine = await createStsEngineFromFactory(mod.default, `${base}wasm/sts_engine.wasm`);
        if (cancelled) {
          engine.dispose();
          return;
        }
        engineRef.current = engine;
        setState(engine.reset('42', 0, true, 0));
        setStatus('ready');
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : String(err));
          setStatus('error');
        }
      }
    })();
    return () => {
      cancelled = true;
      engineRef.current?.dispose();
      engineRef.current = null;
    };
  }, []);

  const handleStart = (charIdx: number) => {
    const engine = engineRef.current;
    if (!engine) return;
    setState(engine.reset(String(Date.now() % 1_000_000), 0, true, charIdx));
  };

  const handleStep = (actionId: number) => {
    const engine = engineRef.current;
    if (!engine) return;
    const res = engine.step(actionId);
    if (res.ok) setState(res.state);
  };

  return (
    <main className="h-dvh w-dvw overflow-y-auto p-6 bg-slate-950 text-slate-100">
      <div className="max-w-3xl mx-auto space-y-4">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <h1 className="text-lg font-semibold">极简杀戮尖塔 · Phase 0 WASM 验证壳</h1>
          <div className="flex flex-wrap gap-2">
            {CHARACTERS.map((c) => (
              <button
                key={c.id}
                type="button"
                disabled={status !== 'ready'}
                onClick={() => handleStart(c.id)}
                className="px-2.5 py-1 text-xs rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 cursor-pointer"
              >
                {c.label}
              </button>
            ))}
          </div>
        </header>

        {status === 'loading' && <p className="text-sm text-slate-400">正在加载 WASM 引擎...</p>}
        {status === 'error' && <p className="text-sm text-rose-400">加载失败：{errorMsg}</p>}

        {state && (
          <section className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono bg-slate-900 p-3 rounded border border-slate-800">
              <div>角色: {state.characterName}</div>
              <div>HP: {state.hp}/{state.maxHp}</div>
              <div>金币: {state.gold} · 层数: F{state.floor}</div>
              <div>界面: {state.screen} · 种子: {state.seedString}</div>
            </div>

            {state.battle && (
              <div className="space-y-3 bg-slate-900/70 p-3 rounded border border-slate-800">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span>
                    回合 {state.battle.turn} · 能量 {state.battle.player.energy} · 格挡 {state.battle.player.block} · 姿态 {state.battle.player.stance}
                  </span>
                  {state.battle.canEndTurn && (
                    <button
                      type="button"
                      onClick={() => handleStep(state.battle!.endTurnActionId)}
                      className="px-3 py-1 rounded bg-amber-600 hover:bg-amber-500 text-white cursor-pointer"
                    >
                      结束回合
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {state.battle.monsters.map((m) => (
                    <div key={m.slot} className="p-2 rounded bg-slate-800 text-xs font-mono">
                      <div className="font-semibold">{m.enumName} {m.gone ? '(已倒下)' : ''}</div>
                      <div>HP {m.hp}/{m.maxHp} · 格挡 {m.block}</div>
                      <div>意图 {m.intent} {m.intentDamage > 0 ? `${m.intentDamage}${m.intentHits > 1 ? `x${m.intentHits}` : ''}` : ''}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {state.battle.hand.map((c) => (
                    <button
                      key={c.uniqueId}
                      type="button"
                      disabled={!c.playable}
                      onClick={() => {
                        const t = c.validTargets[0];
                        if (t !== undefined) handleStep(c.playActionBase + t);
                      }}
                      className="px-2.5 py-2 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-left text-xs cursor-pointer border border-slate-700"
                    >
                      <div className="font-semibold">
                        [{c.costForTurn}] {c.name}{c.upgraded ? '+' : ''}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {c.type}
                        {c.previewDamage[0] ? ` · 伤${c.previewDamage[0]}` : ''}
                        {c.previewBlock > 0 ? ` · 盾${c.previewBlock}` : ''}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {state.choices.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs text-slate-400">当前可选项（{state.curEvent || state.screen}）：</div>
                <div className="flex flex-wrap gap-2">
                  {state.choices.map((ch) => (
                    <button
                      key={ch.actionId}
                      type="button"
                      disabled={!ch.valid}
                      onClick={() => handleStep(ch.actionId)}
                      className="px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs cursor-pointer border border-slate-700"
                    >
                      {ch.kind === 'NEOW_OPTION'
                        ? `${ch.bonus}${ch.drawback ? ` (${ch.drawback})` : ''}`
                        : ch.kind === 'MAP_NODE'
                          ? `地图 (${ch.x},${ch.y}) ${ch.room}`
                          : ch.kind === 'CARD' && ch.card
                            ? `${ch.card.name}${ch.card.upgraded ? '+' : ''}${ch.price ? ` (${ch.price}G)` : ''}`
                            : ch.kind === 'RELIC' && ch.relic
                              ? `遗物: ${ch.relic.name}${ch.price ? ` (${ch.price}G)` : ''}`
                              : ch.kind === 'GOLD'
                                ? `金币 +${ch.gold}`
                                : ch.kind === 'REST_OPTION'
                                  ? `篝火: ${ch.restOption}`
                                  : `${ch.kind} #${ch.index}`}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
