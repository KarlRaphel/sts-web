import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { createStsEngineFromFactory, type WasmModuleFactory } from '../wasmEngine.ts';

const WASM_DIR = path.resolve(process.cwd(), 'public/wasm');
const MODULE_URL = pathToFileURL(path.join(WASM_DIR, 'sts_engine.js')).href;
const WASM_PATH = path.join(WASM_DIR, 'sts_engine.wasm');

async function loadEngine() {
  const imported = (await import(MODULE_URL)) as { default: WasmModuleFactory };
  return createStsEngineFromFactory(imported.default, WASM_PATH);
}

describe('STS Lightspeed WASM Engine (4 Characters)', () => {
  it('exports full static catalog (cards, relics, potions)', async () => {
    const engine = await loadEngine();
    try {
      const catalog = engine.getCatalog();
      expect(catalog.cards.length).toBeGreaterThanOrEqual(360);
      expect(catalog.relics.length).toBeGreaterThanOrEqual(170);
      expect(catalog.potions.length).toBeGreaterThanOrEqual(40);
    } finally {
      engine.dispose();
    }
  });

  it.each([
    ['IRONCLAD', 0],
    ['SILENT', 1],
    ['DEFECT', 2],
    ['WATCHER', 3],
  ] as const)('runs %s (id=%i) through Neow -> Map -> Battle -> Replay determinism', async (expectedName, charIdx) => {
    const engine = await loadEngine();
    const replayEngine = await loadEngine();
    try {
      let state = engine.reset('42', 0, true, charIdx);
      expect(state.initialized).toBe(true);
      expect(state.characterName).toBe(expectedName);
      expect(state.screen).toBe('EVENT_SCREEN');
      expect(state.curEvent).toBe('NEOW');
      expect(state.validActions.length).toBeGreaterThan(0);

      let sawBattle = false;
      let playedCard = false;
      let sawEndTurn = false;

      for (let i = 0; i < 80 && !state.done; i++) {
        if (state.inBattle) {
          sawBattle = true;
          expect(state.battle).toBeDefined();
          if (state.battle) {
            expect(state.battle.player.energyPerTurn).toBeGreaterThanOrEqual(3);
            expect(state.battle.hideIntents).toBe(false);
            expect(state.battle.drawPileOrdered).toBe(false);
            if (charIdx === 2) {
              expect(state.battle.player.orbSlots).toBeGreaterThanOrEqual(3);
            }
          }
        }
        const nextAction = state.validActions[0];
        if (nextAction === undefined) break;
        if (state.inBattle && nextAction < 50) playedCard = true;
        if (state.inBattle && nextAction === 80) sawEndTurn = true;

        const res = engine.step(nextAction);
        expect(res.ok).toBe(true);
        state = res.state;
      }

      expect(sawBattle).toBe(true);
      expect(playedCard).toBe(true);
      expect(state.floor).toBeGreaterThanOrEqual(1);
      expect(sawEndTurn || state.steps >= 20).toBe(true);

      const save = engine.exportSave();
      expect(save.schemaVersion).toBe(1);
      expect(save.actions.length).toBe(state.steps);

      const replayed = replayEngine.replay(save);
      expect(replayed.ok).toBe(true);
      expect(replayed.state).toEqual(state);
    } finally {
      engine.dispose();
      replayEngine.dispose();
    }
  });

  it('supports Ascension 20 and rejects invalid actions cleanly', async () => {
    const engine = await loadEngine();
    try {
      const state = engine.reset('1A2B3C', 20, true, 0);
      expect(state.ascension).toBe(20);
      expect(state.seedString.length).toBeGreaterThan(0);
      expect(state.deck.some((c) => c.enumName === 'ASCENDERS_BANE')).toBe(true);

      const bad = engine.step(999);
      expect(bad.ok).toBe(false);
      expect(bad.state.steps).toBe(0);
    } finally {
      engine.dispose();
    }
  });
});
