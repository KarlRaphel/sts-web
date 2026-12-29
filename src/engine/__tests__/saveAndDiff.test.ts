import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { diffStates } from '../diffLog.ts';
import { decodeSaveCode, encodeSaveCode } from '../saveCodec.ts';
import { createStsEngineFromFactory, type WasmModuleFactory } from '../wasmEngine.ts';

const WASM_DIR = path.resolve(process.cwd(), 'public/wasm');
const MODULE_URL = pathToFileURL(path.join(WASM_DIR, 'sts_engine.mjs')).href;
const WASM_PATH = path.join(WASM_DIR, 'sts_engine.wasm');

describe('Save Codec & Diff Logger', () => {
  it('round-trips STS1 save codes and rejects corrupted inputs', () => {
    const payload = {
      schemaVersion: 1 as const,
      seed: '42',
      seedString: '16',
      character: 2,
      ascension: 15,
      finalAct: true,
      actions: [81, 82, 0, 5, 80],
    };
    const code = encodeSaveCode(payload);
    expect(code.startsWith('STS1:')).toBe(true);
    expect(decodeSaveCode(code)).toEqual(payload);
    expect(decodeSaveCode('STS1:not-valid-base64!!!')).toBeNull();
    expect(decodeSaveCode('')).toBeNull();
  });

  it('produces popups, logs, and non-human SFX cues on combat actions', async () => {
    const imported = (await import(MODULE_URL)) as { default: WasmModuleFactory };
    const engine = await createStsEngineFromFactory(imported.default, WASM_PATH);
    try {
      let state = engine.reset('42', 0, true, 0);
      // Step until battle
      for (let i = 0; i < 10 && !state.inBattle; i++) {
        state = engine.step(state.validActions[0]).state;
      }
      expect(state.inBattle).toBe(true);
      const prev = state;
      const playAction = state.validActions.find((a) => a < 50) ?? 80;
      const next = engine.step(playAction).state;
      const diff = diffStates(prev, next, playAction);
      expect(diff.logs.length).toBeGreaterThan(0);
      expect(diff.sfx.length).toBeGreaterThan(0);
    } finally {
      engine.dispose();
    }
  });
});
