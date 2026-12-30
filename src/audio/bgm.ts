// Procedural Web Audio API dynamic BGM engine for Slay the Spire PWA.
// Zero audio files (~6 KB code): 12 distinct musical themes covering Lobby,
// Acts 1–4, Boss battles, Shop, Rest campfire, and Special Events (Neow,
// Sacred Shrines, Cursed/Ghost events, Wheel/Carnival games).
// Uses a soft filtered delay reverb bus + smooth gain crossfades + iOS Safari
// gesture unlock & background pause.

import { syncIosAudioSession } from './iosAudioSession.ts';

export type BgmTrack =
  | 'lobby'
  | 'act1'
  | 'act2'
  | 'act3'
  | 'act4'
  | 'boss'
  | 'shop'
  | 'rest'
  | 'event_neow'
  | 'event_sacred'
  | 'event_cursed'
  | 'event_carnival';

export interface BgmSettings {
  muted: boolean;
  volume: number; // 0..1
}

interface TrackSpec {
  bpm: number;
  /** MIDI root note for bass drone */
  rootMidi: number;
  /** Scale intervals in semitones above rootMidi */
  scale: readonly number[];
  /** Bass progression offsets (in semitones from rootMidi, 1 per bar) */
  chords: readonly number[];
  /** Arpeggio step indices into `scale` (-1 = rest) */
  pattern: readonly number[];
  /** Lead synth character */
  leadWave: OscillatorType;
  /** Pad warmth filter cutoff (Hz) */
  padCutoff: number;
  /** Lead brightness filter cutoff (Hz) */
  leadCutoff: number;
  /** Percussion style */
  perc: 'none' | 'pulse' | 'tick' | 'heartbeat' | 'drive' | 'waltz';
  /** Optional octave shimmer / whale harmonic */
  special?: 'whale' | 'bell' | 'tremolo';
}

const TRACKS: Record<BgmTrack, TrackSpec> = {
  // D Dorian contemplative spire prelude
  lobby: {
    bpm: 74,
    rootMidi: 38, // D2
    scale: [0, 2, 3, 5, 7, 9, 10, 12, 14, 15],
    chords: [0, -2, -4, -2],
    pattern: [0, 4, 7, -1, 5, 4, 2, -1, 0, 7, 9, 7, 4, -1, 2, -1],
    leadWave: 'triangle',
    padCutoff: 520,
    leadCutoff: 1450,
    perc: 'none',
    special: 'bell',
  },
  // Act 1 Exordium — mysterious minor ruins
  act1: {
    bpm: 88,
    rootMidi: 38, // D2
    scale: [0, 2, 3, 5, 7, 8, 10, 12, 14, 15],
    chords: [0, 0, -4, -2],
    pattern: [0, 2, 4, 7, 4, 2, 3, -1, 0, 4, 7, 8, 7, 4, 2, -1],
    leadWave: 'triangle',
    padCutoff: 480,
    leadCutoff: 1550,
    perc: 'pulse',
  },
  // Act 2 The City — Gothic clockwork harpsichord in G Harmonic Minor
  act2: {
    bpm: 104,
    rootMidi: 43, // G2
    scale: [0, 2, 3, 5, 7, 8, 11, 12, 14, 15],
    chords: [0, -4, -5, -1],
    pattern: [0, 4, 7, 6, 4, 2, 3, 7, 0, 4, 8, 7, 6, 4, 2, 0],
    leadWave: 'sawtooth',
    padCutoff: 620,
    leadCutoff: 1750,
    perc: 'tick',
  },
  // Act 3 The Beyond — ethereal alien glass chimes
  act3: {
    bpm: 78,
    rootMidi: 42, // F#2
    scale: [0, 1, 4, 6, 7, 8, 11, 12, 13, 16],
    chords: [0, 1, -2, 0],
    pattern: [0, -1, 4, 7, -1, 6, 3, -1, 1, 7, -1, 8, 6, -1, 4, -1],
    leadWave: 'sine',
    padCutoff: 560,
    leadCutoff: 2100,
    perc: 'pulse',
    special: 'bell',
  },
  // Act 4 The Ending — ominous cardiac pulse in C Phrygian Dominant
  act4: {
    bpm: 118,
    rootMidi: 36, // C2
    scale: [0, 1, 4, 5, 7, 8, 10, 12, 13, 16],
    chords: [0, 1, 0, -2],
    pattern: [0, 1, 4, 0, 7, 5, 4, 1, 0, 4, 8, 7, 5, 4, 1, 0],
    leadWave: 'sawtooth',
    padCutoff: 540,
    leadCutoff: 1650,
    perc: 'heartbeat',
  },
  // Boss battle — driving minor ostinato with percussion
  boss: {
    bpm: 128,
    rootMidi: 40, // E2
    scale: [0, 2, 3, 5, 7, 8, 10, 12, 14, 15],
    chords: [0, -2, -4, -5],
    pattern: [0, 0, 7, 4, 3, 4, 7, 8, 0, 0, 7, 9, 8, 7, 4, 2],
    leadWave: 'sawtooth',
    padCutoff: 680,
    leadCutoff: 1950,
    perc: 'drive',
  },
  // Merchant Shop — jaunty medieval folk lute
  shop: {
    bpm: 108,
    rootMidi: 45, // A2
    scale: [0, 2, 3, 5, 7, 9, 10, 12, 14, 15],
    chords: [0, 3, 5, -2],
    pattern: [0, 4, 7, 5, 4, 2, 0, 4, 3, 5, 7, 9, 7, 5, 4, -1],
    leadWave: 'triangle',
    padCutoff: 740,
    leadCutoff: 1900,
    perc: 'waltz',
  },
  // Rest Campfire — warm pentatonic lullaby
  rest: {
    bpm: 62,
    rootMidi: 41, // F2
    scale: [0, 2, 4, 7, 9, 12, 14, 16],
    chords: [0, 5, 2, 0],
    pattern: [0, -1, 4, -1, 5, 4, 2, -1, 3, -1, 5, -1, 4, -1, 2, -1],
    leadWave: 'sine',
    padCutoff: 460,
    leadCutoff: 1350,
    perc: 'none',
    special: 'bell',
  },
  // Special Event: Neow — abyssal deep resonant drone + whale harmonics
  event_neow: {
    bpm: 58,
    rootMidi: 37, // C#2
    scale: [0, 2, 3, 7, 8, 12, 14, 15],
    chords: [0, -4, -2, 0],
    pattern: [0, -1, -1, 4, -1, 3, -1, -1, 0, -1, 5, -1, 4, -1, 2, -1],
    leadWave: 'sine',
    padCutoff: 400,
    leadCutoff: 1100,
    perc: 'none',
    special: 'whale',
  },
  // Special Event: Sacred Shrine / Fountain / Altar — luminous Lydian organ & chimes
  event_sacred: {
    bpm: 66,
    rootMidi: 43, // G2
    scale: [0, 2, 4, 6, 7, 9, 11, 12, 14],
    chords: [0, 2, 4, 0],
    pattern: [0, 4, 7, -1, 6, 4, 2, -1, 0, 6, 7, -1, 4, -1, 2, -1],
    leadWave: 'triangle',
    padCutoff: 640,
    leadCutoff: 1850,
    perc: 'none',
    special: 'bell',
  },
  // Special Event: Cursed Tome / Ghosts / Vampires / Mask Bandits — eerie diminished tension
  event_cursed: {
    bpm: 74,
    rootMidi: 35, // B1
    scale: [0, 1, 3, 5, 6, 8, 10, 12, 13],
    chords: [0, 1, 6, 0],
    pattern: [0, 3, 6, -1, 4, 3, 1, -1, 0, 6, 8, 6, 4, 3, 1, -1],
    leadWave: 'triangle',
    padCutoff: 440,
    leadCutoff: 1300,
    perc: 'pulse',
    special: 'tremolo',
  },
  // Special Event: Wheel of Change / Colosseum / Match & Keep — mischievous carnival waltz
  event_carnival: {
    bpm: 124,
    rootMidi: 38, // D2
    scale: [0, 2, 3, 6, 7, 8, 11, 12, 14],
    chords: [0, 5, -2, -1],
    pattern: [0, 4, 7, 6, 4, 3, 2, 6, 7, 4, 3, 2, 0, 3, 6, 7],
    leadWave: 'sawtooth',
    padCutoff: 700,
    leadCutoff: 1800,
    perc: 'waltz',
  },
};

function midiToHz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/** Resolve the appropriate BGM track for the current game screen, Act, Boss, or Event. */
export function resolveBgmTrack(params: {
  view: 'lobby' | 'run';
  act?: number;
  screen?: string;
  inBattle?: boolean;
  isBossBattle?: boolean;
  curEvent?: string;
  done?: boolean;
}): BgmTrack {
  if (params.view === 'lobby' || params.done) return 'lobby';
  if (params.inBattle) {
    if (params.act && params.act >= 4) return 'act4';
    if (params.isBossBattle) return 'boss';
    if (params.act === 2) return 'act2';
    if (params.act === 3) return 'act3';
    return 'act1';
  }
  if (params.screen === 'SHOP_ROOM') return 'shop';
  if (params.screen === 'REST_ROOM') return 'rest';
  if (params.screen === 'EVENT_SCREEN' && params.curEvent) {
    const k = params.curEvent.toLowerCase();
    if (k === 'neow') return 'event_neow';
    if (
      k.includes('shrine') ||
      k.includes('altar') ||
      k.includes('fountain') ||
      k.includes('bonfire') ||
      k.includes('cleric') ||
      k.includes('golden_wing')
    ) {
      return 'event_sacred';
    }
    if (
      k.includes('ghost') ||
      k.includes('vamp') ||
      k.includes('tome') ||
      k.includes('skull') ||
      k.includes('bandit') ||
      k.includes('mask') ||
      k.includes('mausoleum') ||
      k.includes('cursed') ||
      k.includes('blacksmith') ||
      k.includes('face_trader')
    ) {
      return 'event_cursed';
    }
    if (k.includes('wheel') || k.includes('colosseum') || k.includes('joust') || k.includes('match')) {
      return 'event_carnival';
    }
  }
  if (params.act && params.act >= 4) return 'act4';
  if (params.act === 3) return 'act3';
  if (params.act === 2) return 'act2';
  return 'act1';
}

class SpireBgm {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private reverbIn: GainNode | null = null;
  private settings: BgmSettings = { muted: false, volume: 0.32 };
  private unlocked = false;
  private hidden = false;
  private track: BgmTrack = 'lobby';
  private timer: number | null = null;
  private stepIdx = 0;

  configure(settings: BgmSettings): void {
    this.settings = settings;
    this.applyMasterGain();
    if (settings.muted) {
      this.stopLoop();
    } else if (this.unlocked && !this.hidden) {
      this.ensureLoop();
    }
  }

  setTrack(track: BgmTrack): void {
    if (this.track === track) return;
    this.track = track;
    this.stepIdx = 0;
    // Brief subtle dip on transition for smooth feel
    if (this.master && this.ctx && !this.settings.muted && !this.hidden) {
      const now = this.ctx.currentTime;
      const target = this.effectiveGain();
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
      this.master.gain.linearRampToValueAtTime(target * 0.35, now + 0.18);
      this.master.gain.linearRampToValueAtTime(target, now + 0.65);
    }
    if (this.unlocked && !this.settings.muted && !this.hidden) {
      this.restartLoop();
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
        this.master.gain.value = 0.0001;
        this.master.connect(this.ctx.destination);

        // Soft stereo-like filtered delay reverb bus
        this.reverbIn = this.ctx.createGain();
        this.reverbIn.gain.value = 0.32;
        const delay = this.ctx.createDelay(1.0);
        delay.delayTime.value = 0.29;
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 1250;
        const fb = this.ctx.createGain();
        fb.gain.value = 0.38;
        this.reverbIn.connect(delay);
        delay.connect(lp);
        lp.connect(fb);
        fb.connect(delay);
        lp.connect(this.master);
      }
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      this.unlocked = true;
      this.hidden = false;
      this.applyMasterGain();
      if (!this.settings.muted) {
        this.ensureLoop();
      }
    } catch {
      // Strictly best-effort
    }
  }

  pauseForBackground(): void {
    this.hidden = true;
    this.stopLoop();
    if (this.master && this.ctx) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.0001, now, 0.05);
    }
  }

  private effectiveGain(): number {
    // Keep BGM comfortably below SFX (~0.24 max master scaling)
    return this.settings.muted || this.hidden ? 0.0001 : Math.max(0.0001, this.settings.volume * 0.26);
  }

  private applyMasterGain(): void {
    if (!this.master || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(this.effectiveGain(), now, 0.14);
  }

  private stopLoop(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  private restartLoop(): void {
    this.stopLoop();
    this.ensureLoop();
  }

  private ensureLoop(): void {
    if (this.timer !== null || typeof window === 'undefined') return;
    const spec = TRACKS[this.track];
    // 8th-note grid interval in ms
    const stepMs = Math.round((60 / spec.bpm / 2) * 1000);
    this.tick();
    this.timer = window.setInterval(() => this.tick(), stepMs);
  }

  private tick(): void {
    if (!this.ctx || !this.master || !this.reverbIn || this.settings.muted || this.hidden) return;
    if (this.ctx.state !== 'running') return;

    const spec = TRACKS[this.track];
    const stepDur = 60 / spec.bpm / 2;
    const step = this.stepIdx;
    const inBar = step % 8;
    const chordIdx = Math.floor(step / 8) % spec.chords.length;
    const chordOffset = spec.chords[chordIdx];
    const now = this.ctx.currentTime + 0.02;

    // 1. Warm Bass Drone + Fifth Pad on downbeat of each bar
    if (inBar === 0) {
      const bassMidi = spec.rootMidi + chordOffset;
      this.playPad(midiToHz(bassMidi), stepDur * 7.8, spec.padCutoff, 0.24, now);
      this.playPad(midiToHz(bassMidi + 7), stepDur * 7.4, spec.padCutoff * 1.1, 0.11, now + 0.04);
      if (spec.special === 'whale') {
        this.playWhale(midiToHz(bassMidi + 12), stepDur * 6.5, now + 0.2);
      }
    }

    // 2. Melodic Arpeggio / Pluck Voice (with slight organic variation every 4 bars)
    const patIdx = step % spec.pattern.length;
    const deg = spec.pattern[patIdx];
    if (deg >= 0) {
      const cycle = Math.floor(step / 16);
      const octaveShift = cycle % 3 === 2 && inBar % 4 === 0 ? 12 : 0;
      const semi = spec.scale[deg % spec.scale.length] + chordOffset + 12 + octaveShift;
      const vel = inBar % 2 === 0 ? 0.14 : 0.095;
      this.playPluck(
        midiToHz(spec.rootMidi + semi),
        stepDur * (spec.special === 'bell' ? 2.4 : 1.35),
        spec.leadWave,
        spec.leadCutoff,
        vel,
        now,
        spec.special === 'tremolo',
      );
    }

    // 3. Rhythmic Percussion Layer
    if (spec.perc === 'pulse' && (inBar === 0 || inBar === 4)) {
      this.playKick(now, inBar === 0 ? 0.2 : 0.12, 76);
    } else if (spec.perc === 'tick') {
      if (inBar % 2 === 0) this.playTick(now, inBar === 0 ? 0.08 : 0.045);
      if (inBar === 0 || inBar === 5) this.playKick(now, 0.15, 84);
    } else if (spec.perc === 'heartbeat') {
      if (inBar === 0) this.playKick(now, 0.28, 66);
      if (inBar === 1) this.playKick(now + stepDur * 0.15, 0.18, 56);
    } else if (spec.perc === 'drive') {
      if (inBar === 0 || inBar === 3 || inBar === 6) this.playKick(now, inBar === 0 ? 0.26 : 0.17, 78);
      if (inBar === 2 || inBar === 6) this.playTick(now, 0.075);
    } else if (spec.perc === 'waltz') {
      if (inBar % 6 === 0) this.playKick(now, 0.14, 92);
      else if (inBar % 6 === 2 || inBar % 6 === 4) this.playTick(now, 0.05);
    }

    this.stepIdx = (step + 1) % 256;
  }

  private playPad(freq: number, dur: number, cutoff: number, gain: number, t0: number): void {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, t0);
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(cutoff, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + Math.min(0.45, dur * 0.25));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(flt).connect(g);
    g.connect(this.master!);
    g.connect(this.reverbIn!);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  private playPluck(
    freq: number,
    dur: number,
    wave: OscillatorType,
    cutoff: number,
    gain: number,
    t0: number,
    tremolo: boolean,
  ): void {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, t0);
    if (tremolo) {
      osc.frequency.linearRampToValueAtTime(freq * 0.985, t0 + dur * 0.5);
      osc.frequency.linearRampToValueAtTime(freq * 1.01, t0 + dur);
    }
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(cutoff, t0);
    flt.frequency.exponentialRampToValueAtTime(Math.max(260, cutoff * 0.28), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(gain, t0 + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(flt).connect(g);
    g.connect(this.master!);
    g.connect(this.reverbIn!);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  private playWhale(freq: number, dur: number, t0: number): void {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 1.12, t0);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.86, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.11, t0 + dur * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(this.reverbIn!);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  private playKick(t0: number, gain: number, startHz: number): void {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startHz, t0);
    osc.frequency.exponentialRampToValueAtTime(32, t0 + 0.14);
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.16);
    osc.connect(g).connect(this.master!);
    osc.start(t0);
    osc.stop(t0 + 0.18);
  }

  private playTick(t0: number, gain: number): void {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1650, t0);
    flt.type = 'highpass';
    flt.frequency.value = 1100;
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.045);
    osc.connect(flt).connect(g).connect(this.master!);
    osc.start(t0);
    osc.stop(t0 + 0.06);
  }
}

export const bgm = new SpireBgm();
