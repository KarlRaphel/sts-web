import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore.ts';
import { isPwaEnabled, requestPersistentStorage, usePwaRegistration } from './registerPwa.ts';

function PwaBannerInner() {
  const { needRefresh, setNeedRefresh, offlineReady, setOfflineReady, updateServiceWorker } =
    usePwaRegistration();
  const inRun = useGameStore((s) => s.view === 'run');

  useEffect(() => {
    const onFirstGesture = (): void => {
      void requestPersistentStorage();
    };
    window.addEventListener('pointerdown', onFirstGesture, { once: true });
    window.addEventListener('keydown', onFirstGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, []);

  useEffect(() => {
    if (!offlineReady) return undefined;
    const t = window.setTimeout(() => setOfflineReady(false), 5500);
    return () => window.clearTimeout(t);
  }, [offlineReady, setOfflineReady]);

  if (!needRefresh && !offlineReady) return null;

  return (
    <div
      className={
        inRun
          ? 'pointer-events-none fixed inset-x-0 bottom-0 z-[90] flex flex-col items-center gap-2 px-3'
          : 'pointer-events-none fixed inset-x-0 top-0 z-[90] flex flex-col items-center gap-2 px-3'
      }
      style={
        inRun
          ? { paddingBottom: 'calc(env(safe-area-inset-bottom, 0px) + 0.55rem)' }
          : { paddingTop: 'calc(env(safe-area-inset-top, 0px) + 0.5rem)' }
      }
      role="status"
      aria-live="polite"
    >
      {needRefresh && (
        <div className="glass-pill pointer-events-auto flex items-center gap-2.5 rounded-full px-3 py-1.5 text-xs font-semibold shadow-lg">
          <span>发现新版本，点击更新</span>
          <button
            type="button"
            className="rounded-full px-3 py-1 text-xs font-bold text-white cursor-pointer"
            style={{ background: 'var(--accent)' }}
            onClick={() => {
              setNeedRefresh(false);
              void updateServiceWorker();
            }}
          >
            更新
          </button>
          <button
            type="button"
            aria-label="稍后再更新"
            className="px-1.5 py-0.5 text-xs opacity-70 hover:opacity-100 cursor-pointer"
            onClick={() => setNeedRefresh(false)}
          >
            ✕
          </button>
        </div>
      )}
      {offlineReady && !needRefresh && (
        <div className="glass-pill pointer-events-auto flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold shadow-lg">
          <span>离线资源已就绪（含规则引擎）</span>
          <button
            type="button"
            aria-label="关闭提示"
            className="px-1 opacity-70 hover:opacity-100 cursor-pointer"
            onClick={() => setOfflineReady(false)}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}

export default function PwaBanner() {
  if (!isPwaEnabled()) return null;
  return <PwaBannerInner />;
}
