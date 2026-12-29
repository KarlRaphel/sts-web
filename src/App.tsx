import { useEffect } from 'react';
import { sfx } from './audio/synth.ts';
import PwaBanner from './pwa/PwaBanner.tsx';
import { useGameStore } from './store/gameStore.ts';
import { Overlays } from './ui/components/Overlays.tsx';
import { TopBar } from './ui/components/TopBar.tsx';
import { BattleScreen } from './ui/screens/BattleScreen.tsx';
import { LobbyScreen } from './ui/screens/LobbyScreen.tsx';
import { MapView } from './ui/screens/MapScreen.tsx';
import { NonCombatScreen } from './ui/screens/NonCombatScreens.tsx';

export function App() {
  const initEngine = useGameStore((s) => s.initEngine);
  const view = useGameStore((s) => s.view);
  const state = useGameStore((s) => s.state);

  // Initialize WASM engine once + optional ?debug=1 eruda mobile console
  useEffect(() => {
    void initEngine();
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('debug') === '1') {
      void import('eruda').then((m) => m.default.init()).catch(() => undefined);
    }
  }, [initEngine]);

  // Unlock Web Audio on first user interaction
  useEffect(() => {
    const unlock = () => sfx.resume();
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  // Desktop keyboard shortcuts (Esc / E / M / D)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      const store = useGameStore.getState();
      if (e.key === 'Escape') {
        if (store.inspectInfo) {
          store.setInspectInfo(null);
        } else if (store.activeModal) {
          store.setActiveModal(null);
        } else if (store.selectedHandIndex !== null || store.selectedPotionSlot !== null) {
          store.setSelectedHandIndex(null);
          store.setSelectedPotionSlot(null);
        }
        return;
      }

      if (store.view !== 'run' || !store.state || store.activeModal || store.inspectInfo) return;
      const k = e.key.toLowerCase();
      if (k === 'e' && store.state.inBattle && store.state.battle?.canEndTurn) {
        e.preventDefault();
        store.stepAction(store.state.battle.endTurnActionId);
      } else if (k === 'm') {
        e.preventDefault();
        store.setActiveModal('map');
      } else if (k === 'd') {
        e.preventDefault();
        store.setActiveModal('deck');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="stage-shell">
      <PwaBanner />

      <div className="stage-frame">
        {view === 'lobby' || !state ? (
          <LobbyScreen />
        ) : (
          <>
            <TopBar />
            {state.inBattle && !state.done ? (
              <BattleScreen />
            ) : state.screen === 'MAP_SCREEN' && !state.done ? (
              <div className="flex-1 min-h-0 overflow-hidden">
                <MapView interactive />
              </div>
            ) : (
              <NonCombatScreen />
            )}
          </>
        )}
        <Overlays />
      </div>

      {/* Mobile Portrait Orientation Guidance Overlay */}
      <div className="portrait-guard fixed inset-0 z-[95] flex-col items-center justify-center gap-4 p-8 text-center glass-panel-strong">
        <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--accent)' }}>
          <rect x="3" y="6" width="18" height="12" rx="2.5" />
          <path d="M17 12h.01" />
        </svg>
        <div className="text-lg font-bold">请横屏握持设备游玩</div>
        <p className="max-w-xs text-sm" style={{ color: 'var(--ink-soft)' }}>
          极简杀戮尖塔采用全屏自适应横屏牌桌布局，横屏或展开 iPhone Duo 内屏即可获得最佳卡牌排版与触控体验。
        </p>
      </div>
    </div>
  );
}
