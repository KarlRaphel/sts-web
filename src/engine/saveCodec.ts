import type { RunSavePayload } from './types.ts';

const AUTOSAVE_KEY = 'sts-pwa:autosave:v1';
const SETTINGS_KEY = 'sts-pwa:settings:v1';

export interface StoredSettings {
  theme: 'system' | 'light' | 'dark';
  muted: boolean;
  volume: number;
  bgmMuted: boolean;
  bgmVolume: number;
  fastMode: boolean;
}

export const DEFAULT_SETTINGS: StoredSettings = {
  theme: 'system',
  muted: false,
  volume: 0.65,
  bgmMuted: false,
  bgmVolume: 0.35,
  fastMode: false,
};

export function encodeSaveCode(payload: RunSavePayload): string {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return 'STS1:' + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeSaveCode(code: string): RunSavePayload | null {
  try {
    const trimmed = code.trim();
    const raw = trimmed.startsWith('STS1:') ? trimmed.slice(5) : trimmed;
    const b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
    const bin = atob(b64 + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes)) as Partial<RunSavePayload>;
    if (
      parsed.schemaVersion !== 1 ||
      typeof parsed.seed !== 'string' ||
      typeof parsed.character !== 'number' ||
      typeof parsed.ascension !== 'number' ||
      typeof parsed.finalAct !== 'boolean' ||
      !Array.isArray(parsed.actions) ||
      !parsed.actions.every((x) => typeof x === 'number' && Number.isInteger(x) && x >= 0 && x < 200)
    ) {
      return null;
    }
    return {
      schemaVersion: 1,
      seed: parsed.seed,
      seedString: typeof parsed.seedString === 'string' ? parsed.seedString : '',
      character: parsed.character,
      ascension: parsed.ascension,
      finalAct: parsed.finalAct,
      actions: parsed.actions,
    };
  } catch {
    return null;
  }
}

export function saveAutosave(payload: RunSavePayload): void {
  try {
    localStorage.setItem(AUTOSAVE_KEY, JSON.stringify(payload));
  } catch {
    /* ignore storage quota errors */
  }
}

export function loadAutosave(): RunSavePayload | null {
  try {
    const raw = localStorage.getItem(AUTOSAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<RunSavePayload>;
    if (
      parsed.schemaVersion !== 1 ||
      typeof parsed.seed !== 'string' ||
      typeof parsed.character !== 'number' ||
      typeof parsed.ascension !== 'number' ||
      typeof parsed.finalAct !== 'boolean' ||
      !Array.isArray(parsed.actions)
    ) {
      return null;
    }
    return {
      schemaVersion: 1,
      seed: parsed.seed,
      seedString: typeof parsed.seedString === 'string' ? parsed.seedString : '',
      character: parsed.character,
      ascension: parsed.ascension,
      finalAct: parsed.finalAct,
      actions: parsed.actions,
    };
  } catch {
    return null;
  }
}

export function clearAutosave(): void {
  try {
    localStorage.removeItem(AUTOSAVE_KEY);
  } catch {
    /* ignore */
  }
}

export function loadSettings(): StoredSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<StoredSettings>;
    return {
      theme: parsed.theme === 'light' || parsed.theme === 'dark' || parsed.theme === 'system' ? parsed.theme : 'system',
      muted: typeof parsed.muted === 'boolean' ? parsed.muted : DEFAULT_SETTINGS.muted,
      volume: typeof parsed.volume === 'number' && parsed.volume >= 0 && parsed.volume <= 1 ? parsed.volume : DEFAULT_SETTINGS.volume,
      bgmMuted: typeof parsed.bgmMuted === 'boolean' ? parsed.bgmMuted : DEFAULT_SETTINGS.bgmMuted,
      bgmVolume: typeof parsed.bgmVolume === 'number' && parsed.bgmVolume >= 0 && parsed.bgmVolume <= 1 ? parsed.bgmVolume : DEFAULT_SETTINGS.bgmVolume,
      fastMode: typeof parsed.fastMode === 'boolean' ? parsed.fastMode : DEFAULT_SETTINGS.fastMode,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(s: StoredSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}
