import type { Dispatch, SetStateAction } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';

export function isPwaEnabled(): boolean {
  try {
    if (import.meta.env.MODE === 'test' || import.meta.env.VITEST) return false;
    return typeof navigator !== 'undefined' && 'serviceWorker' in navigator;
  } catch {
    return false;
  }
}

export async function requestPersistentStorage(): Promise<boolean> {
  try {
    if (typeof navigator === 'undefined' || !navigator.storage?.persist) return false;
    if (typeof navigator.storage.persisted === 'function' && (await navigator.storage.persisted())) return true;
    return await navigator.storage.persist();
  } catch {
    return false;
  }
}

export interface PwaRegistration {
  needRefresh: boolean;
  setNeedRefresh: Dispatch<SetStateAction<boolean>>;
  offlineReady: boolean;
  setOfflineReady: Dispatch<SetStateAction<boolean>>;
  updateServiceWorker: () => Promise<void>;
}

export function usePwaRegistration(): PwaRegistration {
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW({
    immediate: true,
    onOfflineReady: () => undefined,
    onNeedRefresh: () => undefined,
    onRegisterError: () => undefined,
  });
  return { needRefresh, setNeedRefresh, offlineReady, setOfflineReady, updateServiceWorker };
}
