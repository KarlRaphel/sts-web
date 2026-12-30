// Pure Web Audio API non-human sound synthesis for Slay the Spire PWA.
// Zero audio files, zero voices. Unlocks cleanly on first user gesture.
import { syncIosAudioSession } from './iosAudioSession.ts';

export interface SynthSettings {
  muted: boolean;
  volume: number; // 0..1
}

export type SfxKind =
  | 'select'
  | 'draw'
  | 'attack'
  | 'block'
  | 'power'
  | 'damage'
  | 'heal'
  | 'gold'
  | 'potion'
  | 'orb'
  | 'stance'
  | 'endTurn'
  | 'victory'
  | 'defeat'
  | 'click';

class SpireSynth {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private settings: SynthSettings = { muted: false, volume: 0.65 };
  private unlocked = false;

  configure(settings: SynthSettings): void {
    this.settings = settings;
    if (this.master && this.ctx) {
      this.master.gain.setValueAtTime(settings.muted ? 0 : settings.volume, this.ctx.currentTime);
    }
  }

  resume(): void {
    try {
      if (!this.settings.muted) {
        syncIosAudioSession(true);
      }
      if (!this.ctx) {
        const AC: typeof AudioContext | undefined =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AC) return;
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = this.settings.muted ? 0 : this.settings.volume;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      this.unlocked = true;
    } catch {
      // Audio is strictly best-effort.
    }
  }

  private get ready(): boolean {
    return this.unlocked && this.ctx !== null && this.master !== null && !this.settings.muted;
  }

  private tone(
    freq: number,
    dur: number,
    type: OscillatorType = 'sine',
    gain = 0.14,
    delay = 0,
    sweepTo?: number,
  ): void {
    if (!this.ready) return;
    try {
      const ctx = this.ctx as AudioContext;
      const t0 = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (sweepTo) osc.frequency.exponentialRampToValueAtTime(Math.max(24, sweepTo), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g).connect(this.master as GainNode);
      osc.start(t0);
      osc.stop(t0 + dur + 0.02);
    } catch {
      /* ignore */
    }
  }

  private noise(
    dur: number,
    filterFreq: number,
    type: BiquadFilterType = 'bandpass',
    gain = 0.1,
    delay = 0,
    q = 1,
  ): void {
    if (!this.ready) return;
    try {
      const ctx = this.ctx as AudioContext;
      const t0 = ctx.currentTime + delay;
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = filterFreq;
      filter.Q.value = q;
      const g = ctx.createGain();
      g.gain.setValueAtTime(gain, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      src.connect(filter).connect(g).connect(this.master as GainNode);
      src.start(t0);
      src.stop(t0 + dur + 0.02);
    } catch {
      /* ignore */
    }
  }

  play(kind: SfxKind): void {
    switch (kind) {
      case 'select':
        this.tone(1320, 0.04, 'sine', 0.06);
        break;
      case 'click':
        this.tone(920, 0.035, 'triangle', 0.05, 0, 740);
        break;
      case 'draw':
        this.noise(0.075, 2800, 'bandpass', 0.08, 0, 0.8);
        break;
      case 'attack':
        this.tone(240, 0.09, 'sawtooth', 0.12, 0, 82);
        this.noise(0.06, 1200, 'highpass', 0.09);
        break;
      case 'block':
        this.tone(420, 0.11, 'triangle', 0.16, 0, 560);
        this.tone(840, 0.09, 'sine', 0.08, 0.02);
        break;
      case 'power':
        this.tone(440, 0.16, 'sine', 0.11, 0);
        this.tone(659.25, 0.18, 'sine', 0.1, 0.06);
        this.tone(880, 0.24, 'triangle', 0.09, 0.12);
        break;
      case 'damage':
        this.tone(76, 0.2, 'sine', 0.26, 0, 44);
        this.noise(0.1, 240, 'lowpass', 0.18);
        break;
      case 'heal':
        this.tone(523.25, 0.14, 'sine', 0.1, 0);
        this.tone(659.25, 0.16, 'sine', 0.1, 0.08);
        this.tone(783.99, 0.22, 'sine', 0.11, 0.16);
        break;
      case 'gold':
        this.tone(1568, 0.07, 'sine', 0.08, 0);
        this.tone(2093, 0.11, 'sine', 0.09, 0.05);
        break;
      case 'potion':
        this.tone(360, 0.12, 'sine', 0.1, 0, 720);
        this.tone(740, 0.14, 'sine', 0.09, 0.08, 1080);
        break;
      case 'orb':
        this.tone(620, 0.12, 'sine', 0.09, 0, 930);
        this.tone(1240, 0.14, 'triangle', 0.06, 0.04);
        break;
      case 'stance':
        this.tone(330, 0.15, 'triangle', 0.12, 0, 495);
        this.tone(660, 0.2, 'sine', 0.1, 0.06);
        break;
      case 'endTurn':
        this.tone(320, 0.09, 'triangle', 0.1, 0, 220);
        this.noise(0.05, 1600, 'bandpass', 0.06, 0.02);
        break;
      case 'victory':
        this.tone(523.25, 0.18, 'triangle', 0.12, 0);
        this.tone(659.25, 0.18, 'triangle', 0.12, 0.1);
        this.tone(783.99, 0.22, 'triangle', 0.13, 0.2);
        this.tone(1046.5, 0.38, 'sine', 0.14, 0.3);
        break;
      case 'defeat':
        this.tone(146.83, 0.45, 'sine', 0.18, 0, 110);
        this.tone(110, 0.65, 'triangle', 0.12, 0.18, 73.42);
        break;
    }
  }
}

export const sfx = new SpireSynth();
