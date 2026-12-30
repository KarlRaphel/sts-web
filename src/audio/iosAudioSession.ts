// iOS Safari / Home Screen PWA Audio Session helper.
// By default, WebKit routes pure Web Audio API (AudioContext) through iOS's
// `AVAudioSessionCategoryAmbient`, which is silenced by the hardware Ring/Silent
// switch. Setting `navigator.audioSession.type = 'playback'` (Safari 16.4+ / iOS 17+)
// switches the WebKit audio session to the Media Playback channel so game audio
// respects Media Volume even when the phone is in Silent Mode — matching native games.

interface NavigatorWithAudioSession extends Navigator {
  audioSession?: {
    type: 'auto' | 'playback' | 'transient' | 'transient-solo' | 'ambient' | 'play-and-record';
  };
}

// 44-byte header + 4 zero samples of 8kHz 8-bit mono PCM WAV (silent, <100 bytes)
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

let legacyFallbackUnlocked = false;

export function syncIosAudioSession(wantPlayback: boolean): void {
  if (typeof navigator === 'undefined') return;
  try {
    const nav = navigator as NavigatorWithAudioSession;
    if (nav.audioSession) {
      const target = wantPlayback ? 'playback' : 'ambient';
      if (nav.audioSession.type !== target) {
        nav.audioSession.type = target;
      }
      return;
    }

    // Fallback for older iOS Safari (<16.4) without navigator.audioSession:
    // playing a tiny silent <audio> inside a user gesture promotes the audio session.
    if (wantPlayback && !legacyFallbackUnlocked && typeof Audio !== 'undefined') {
      legacyFallbackUnlocked = true;
      const el = new Audio(SILENT_WAV_DATA_URI);
      el.setAttribute('playsinline', '');
      void el.play().catch(() => {
        legacyFallbackUnlocked = false;
      });
    }
  } catch {
    // Strictly best-effort across all browsers
  }
}
