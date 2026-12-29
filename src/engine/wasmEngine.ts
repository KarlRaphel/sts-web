import type { CatalogPayload, RunSavePayload, StsGameState } from './types.ts';

export interface WasmStsSession {
  reset(seedStr: string, ascension: number, finalAct: boolean, characterIdx: number): boolean;
  step(action: number): boolean;
  replay(
    seedStr: string,
    ascension: number,
    finalAct: boolean,
    characterIdx: number,
    actionsJson: string,
  ): boolean;
  getStateJson(): string;
  getActionsJson(): string;
  getCatalogJson(): string;
  delete(): void;
}

export interface WasmStsModule {
  StsSession: new () => WasmStsSession;
}

export type WasmModuleFactory = (options?: {
  locateFile?: (path: string, scriptDirectory: string) => string;
}) => Promise<WasmStsModule>;

export class StsEngine {
  private readonly session: WasmStsSession;

  constructor(mod: WasmStsModule) {
    this.session = new mod.StsSession();
  }

  reset(seedStr: string, ascension: number, finalAct: boolean, characterIdx: number): StsGameState {
    const ok = this.session.reset(seedStr, ascension, finalAct, characterIdx);
    if (!ok) {
      throw new Error(`Failed to reset STS run (char=${characterIdx}, asc=${ascension}, seed=${seedStr})`);
    }
    return this.getState();
  }

  step(action: number): { ok: boolean; state: StsGameState } {
    const ok = this.session.step(action);
    return { ok, state: this.getState() };
  }

  replay(save: Omit<RunSavePayload, 'schemaVersion' | 'seedString'>): { ok: boolean; state: StsGameState } {
    const ok = this.session.replay(
      save.seed,
      save.ascension,
      save.finalAct,
      save.character,
      JSON.stringify(save.actions),
    );
    return { ok, state: this.getState() };
  }

  getState(): StsGameState {
    return JSON.parse(this.session.getStateJson()) as StsGameState;
  }

  exportSave(): RunSavePayload {
    const raw = JSON.parse(this.session.getActionsJson()) as Omit<RunSavePayload, 'schemaVersion'>;
    return {
      schemaVersion: 1,
      ...raw,
    };
  }

  getCatalog(): CatalogPayload {
    return JSON.parse(this.session.getCatalogJson()) as CatalogPayload;
  }

  dispose(): void {
    this.session.delete();
  }
}

export async function createStsEngineFromFactory(
  factory: WasmModuleFactory,
  wasmUrl?: string,
): Promise<StsEngine> {
  const mod = await factory(
    wasmUrl
      ? {
          locateFile: (file: string) => (file.endsWith('.wasm') ? wasmUrl : file),
        }
      : undefined,
  );
  return new StsEngine(mod);
}
