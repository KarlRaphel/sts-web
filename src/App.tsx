import { useEffect } from 'react';
import { bgm, resolveBgmTrack } from './audio/bgm.ts';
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
  const choreo = useGameStore((s) => s.choreo);
  const resolvedTheme = useGameStore((s) => s.resolvedTheme);

  // Initialize WASM engine once + optional dev-only ?debug=1 eruda mobile console
  useEffect(() => {
    void initEngine();
    if (
      import.meta.env.DEV &&
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('debug') === '1'
    ) {
      void import('eruda').then((m) => m.default.init()).catch(() => undefined);
    }
  }, [initEngine]);

  // Sync [data-theme], theme-color meta, and solid root background for seamless iOS PWA chrome
  useEffect(() => {
    const bg = resolvedTheme === 'dark' ? '#11151b' : '#e5dac4';
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    document.documentElement.style.backgroundColor = bg;
    document.body.style.backgroundColor = bg;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', bg);
  }, [resolvedTheme]);

  // Unlock Web Audio (SFX + dynamic BGM) on first user gesture + pause cleanly in background
  useEffect(() => {
    const unlock = () => {
      sfx.resume();
      bgm.resume();
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        sfx.resume();
        bgm.resume();
      } else {
        bgm.pauseForBackground();
      }
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, []);

  // Dynamically switch procedural BGM track by Act / Boss / Shop / Rest / Special Event
  useEffect(() => {
    const enc = (state?.battle?.encounter ?? '').toUpperCase();
    const isBossEncounter = [
      'SLIME_BOSS',
      'THE_GUARDIAN',
      'HEXAGHOST',
      'AUTOMATON',
      'CHAMP',
      'COLLECTOR',
      'AWAKENED_ONE',
      'TIME_EATER',
      'DONU_AND_DECA',
      'THE_HEART',
    ].some((b) => enc.includes(b));
    const isBossBattle =
      !!state?.inBattle &&
      (isBossEncounter ||
        (state.battle?.monsters.some((m) =>
          ['SLIME_BOSS', 'THE_GUARDIAN', 'HEXAGHOST', 'BRONZE_AUTOMATON', 'THE_CHAMP', 'THE_COLLECTOR', 'AWAKENED_ONE', 'TIME_EATER', 'DONU', 'DECA', 'CORRUPT_HEART'].includes(
            m.enumName,
          ),
        ) ??
          false));
    const track = resolveBgmTrack({
      view,
      act: state?.act,
      screen: state?.screen,
      inBattle: state?.inBattle,
      isBossBattle,
      curEvent: state?.curEvent,
      done: state?.done,
    });
    bgm.setTrack(track);
  }, [view, state?.act, state?.screen, state?.inBattle, state?.curEvent, state?.done, state?.battle?.encounter]);

  // Desktop keyboard shortcuts (Esc / E / M / D)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      const store = useGameStore.getState();
      if (e.key === 'Escape') {
        if (store.inspectInfo) {
          store.setInspectInfo(null);
        } else if (store.outcomeModal) {
          store.setOutcomeModal(null);
        } else if (store.activeModal) {
          store.setActiveModal(null);
        } else if (store.selectedHandIndex !== null || store.selectedPotionSlot !== null) {
          store.setSelectedHandIndex(null);
          store.setSelectedPotionSlot(null);
        }
        return;
      }

      if ((e.key === 'Enter' || e.key === ' ') && store.outcomeModal && !store.inspectInfo) {
        e.preventDefault();
        store.setOutcomeModal(null);
        return;
      }

      if (store.view !== 'run' || !store.state || store.activeModal || store.inspectInfo || store.outcomeModal) return;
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
    <div className="app-viewport">
      <PwaBanner />

      <div className="stage-frame">
        {view === 'lobby' || !state ? (
          <LobbyScreen />
        ) : (
          <>
            <TopBar />
            {(state.inBattle && !state.done) ||
            (choreo.frozenState?.inBattle &&
              (choreo.phase === 'discarding' ||
                choreo.phase === 'enemy_turn' ||
                choreo.phase === 'victory_settle' ||
                choreo.phase === 'defeat_settle')) ? (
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
          杀戮尖塔·Web采用横屏牌桌布局，横屏即可正常游玩。
        </p>
      </div>
    </div>
  );
}
