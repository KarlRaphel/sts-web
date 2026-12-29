import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { describe, expect, it } from 'vitest';
import { createStsEngineFromFactory, type WasmModuleFactory } from '../../../engine/wasmEngine.ts';
import {
  ZH_CARDS,
  ZH_POTIONS,
  ZH_RELICS,
  formatCardDescPlain,
} from '../index.ts';

const WASM_DIR = path.resolve(process.cwd(), 'public/wasm');
const MODULE_URL = pathToFileURL(path.join(WASM_DIR, 'sts_engine.mjs')).href;
const WASM_PATH = path.join(WASM_DIR, 'sts_engine.wasm');

describe('Official-aligned Chinese Dictionary Coverage', () => {
  it('covers 100% of WASM catalog cards, relics, and potions with valid descriptions', async () => {
    const imported = (await import(MODULE_URL)) as { default: WasmModuleFactory };
    const engine = await createStsEngineFromFactory(imported.default, WASM_PATH);
    try {
      const cat = engine.getCatalog();

      const missingCards = cat.cards.filter((c) => !ZH_CARDS[c.enumName]);
      expect(missingCards).toEqual([]);

      const missingRelics = cat.relics.filter((r) => !ZH_RELICS[r.enumName]);
      expect(missingRelics).toEqual([]);

      const missingPotions = cat.potions.filter((p) => !ZH_POTIONS[p.name]);
      expect(missingPotions).toEqual([]);

      // Verify formatted card descriptions substitute {D} and {B} cleanly with zero leftover placeholders
      const st = engine.reset('42', 0, true, 0);
      for (const card of st.deck) {
        const txt = formatCardDescPlain(card);
        expect(txt.length).toBeGreaterThan(2);
        expect(txt).not.toContain('{D}');
        expect(txt).not.toContain('{B}');
      }
    } finally {
      engine.dispose();
    }
  });
});
