export type Cue =
  | 'tap'
  | 'scan'
  | 'contact'
  | 'plot'
  | 'depart'
  | 'brake'
  | 'deploy'
  | 'cut'
  | 'haul'
  | 'repair'
  | 'turn'
  | 'sell'
  | 'upgrade'
  | 'warning'
  | 'pulse'
  | 'enemy'
  | 'impact'
  | 'disable'
  | 'shield'
  | 'clear'
  | 'beacon';

interface EngineGraph {
  oscA: OscillatorNode;
  oscB: OscillatorNode;
  filter: BiquadFilterNode;
  gain: GainNode;
  noiseFilter: BiquadFilterNode;
  noiseGain: GainNode;
}

interface TreadGraph {
  filter: BiquadFilterNode;
  gain: GainNode;
  lfo: OscillatorNode;
  depth: GainNode;
}

interface ShimmerGraph {
  filter: BiquadFilterNode;
  gain: GainNode;
  tremGain: GainNode;
}

interface Graph {
  master: GainNode;
  ambientBus: GainNode;
  sfxBus: GainNode;
  noiseBuffer: AudioBuffer;
  windLowGain: GainNode;
  windHighGain: GainNode;
  engine: EngineGraph;
  tread: TreadGraph;
  scan: ShimmerGraph;
  battle: ShimmerGraph;
}

interface ToneOptions {
  type: OscillatorType;
  freq: number;
  freqEnd?: number;
  glideTime?: number;
  dur: number;
  attack: number;
  release: number;
  peak: number;
  delay?: number;
  filterType?: BiquadFilterType;
  filterFreq?: number;
  filterFreqEnd?: number;
  filterQ?: number;
  distortion?: number;
}

interface NoiseOptions {
  dur: number;
  attack: number;
  release: number;
  peak: number;
  delay?: number;
  filterType: BiquadFilterType;
  filterFreq: number;
  filterFreqEnd?: number;
  filterQ?: number;
}

const MASTER_LEVEL = 0.85;

export class Soundscape {
  private ctx: AudioContext | null = null;
  private graph: Graph | null = null;
  private muted = false;
  private visibilityBound = false;

  private lastTime: number | null = null;
  private lastSpeed = 0;
  private smoothedLoad = 0;

  /** Lazily creates and resumes the audio context. Call from a user gesture handler. */
  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    // Safari legacy prefix, not present in lib.dom's Window type
    const legacyWindow = window as unknown as { webkitAudioContext?: typeof AudioContext };
    const AudioCtor = window.AudioContext ?? legacyWindow.webkitAudioContext;
    if (!AudioCtor) return;
    const ctx = new AudioCtor();
    this.ctx = ctx;
    this.graph = this.buildGraph(ctx);
    void ctx.resume();
    this.bindVisibility();
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    const ctx = this.ctx;
    const g = this.graph;
    if (!ctx || !g) return;
    const now = ctx.currentTime;
    g.master.gain.cancelScheduledValues(now);
    g.master.gain.setTargetAtTime(muted ? 0 : MASTER_LEVEL, now, 0.12);
    if (!muted && typeof document !== 'undefined' && !document.hidden) {
      void ctx.resume();
    }
  }

  /** Drives the ambient bed. Pure AudioParam automation — safe to call every frame. */
  update(seconds: number, speed: number, scanning: boolean, inBattle: boolean): void {
    const ctx = this.ctx;
    const g = this.graph;
    const dt = this.lastTime === null ? 0 : Math.max(0, Math.min(0.25, seconds - this.lastTime));
    if (dt > 0) {
      const rawLoad = Math.min(1, (Math.abs(speed - this.lastSpeed) / dt) * 0.6);
      const loadK = 1 - Math.exp(-dt / 0.4);
      this.smoothedLoad += (rawLoad - this.smoothedLoad) * loadK;
    }
    this.lastSpeed = speed;
    this.lastTime = seconds;

    if (!ctx || !g) return;
    const s = Math.max(0, Math.min(1, speed));
    const now = ctx.currentTime;
    const tc = 0.5;

    const fundamental = 26 + s * 46;
    g.engine.oscA.frequency.setTargetAtTime(fundamental, now, tc);
    g.engine.oscB.frequency.setTargetAtTime(fundamental * 1.005, now, tc);
    g.engine.filter.frequency.setTargetAtTime(220 + s * 360, now, tc);
    g.engine.gain.gain.setTargetAtTime(0.05 + s * 0.16, now, tc);
    g.engine.noiseGain.gain.setTargetAtTime(0.02 + s * 0.05 + this.smoothedLoad * 0.07, now, 0.25);

    const cadence = 0.35 + s * 2.85;
    g.tread.lfo.frequency.setTargetAtTime(cadence, now, 0.2);
    g.tread.depth.gain.setTargetAtTime(s * (0.05 + s * 0.1), now, 0.2);

    g.windHighGain.gain.setTargetAtTime(0.03 + s * 0.035, now, 0.8);
    g.windLowGain.gain.setTargetAtTime(0.05 + s * 0.02, now, 0.8);

    g.scan.gain.gain.setTargetAtTime(scanning ? 0.05 : 0, now, scanning ? 0.5 : 0.8);
    g.battle.gain.gain.setTargetAtTime(inBattle ? 0.055 : 0, now, inBattle ? 0.6 : 1.1);
  }

  /** Plays a one-shot synthesized sound effect, panned -1 (left) .. 1 (right). */
  play(cue: Cue, pan = 0): void {
    const ctx = this.ctx;
    const g = this.graph;
    if (!ctx || !g || this.muted || ctx.state !== 'running') return;
    const p = Math.max(-1, Math.min(1, pan));

    switch (cue) {
      case 'tap':
        this.tone(g, ctx, p, { type: 'triangle', freq: 920, dur: 0.07, attack: 0.002, release: 0.07, peak: 0.16 });
        this.noise(g, ctx, p, { dur: 0.03, attack: 0.001, release: 0.03, peak: 0.05, filterType: 'bandpass', filterFreq: 4200, filterQ: 3 });
        break;
      case 'scan':
        this.tone(g, ctx, p, { type: 'sine', freq: 560, freqEnd: 1760, glideTime: 0.45, dur: 0.5, attack: 0.02, release: 0.42, peak: 0.14 });
        this.noise(g, ctx, p, { dur: 0.5, attack: 0.08, release: 0.4, peak: 0.04, filterType: 'bandpass', filterFreq: 1200, filterFreqEnd: 2600, filterQ: 1.2 });
        break;
      case 'contact':
        this.tone(g, ctx, p, { type: 'sine', freq: 660, dur: 0.3, attack: 0.004, release: 0.28, peak: 0.15 });
        this.tone(g, ctx, p, { type: 'sine', freq: 990, dur: 0.26, attack: 0.004, release: 0.24, peak: 0.08, delay: 0.015 });
        break;
      case 'plot':
        this.tone(g, ctx, p, { type: 'triangle', freq: 520, dur: 0.1, attack: 0.003, release: 0.09, peak: 0.14 });
        this.tone(g, ctx, p, { type: 'triangle', freq: 780, dur: 0.11, attack: 0.003, release: 0.1, peak: 0.14, delay: 0.09 });
        break;
      case 'depart':
        this.tone(g, ctx, p, { type: 'sine', freq: 90, freqEnd: 60, glideTime: 0.3, dur: 0.35, attack: 0.004, release: 0.32, peak: 0.22 });
        this.noise(g, ctx, p, { dur: 0.6, attack: 0.05, release: 0.55, peak: 0.09, filterType: 'lowpass', filterFreq: 220, filterFreqEnd: 900 });
        break;
      case 'brake':
        this.noise(g, ctx, p, { dur: 0.5, attack: 0.01, release: 0.46, peak: 0.17, filterType: 'bandpass', filterFreq: 1300, filterFreqEnd: 320, filterQ: 2.4 });
        this.tone(g, ctx, p, { type: 'sine', freq: 85, dur: 0.12, attack: 0.002, release: 0.1, peak: 0.16, delay: 0.42 });
        break;
      case 'deploy':
        this.tone(g, ctx, p, { type: 'sawtooth', freq: 150, freqEnd: 460, glideTime: 0.32, dur: 0.34, attack: 0.01, release: 0.3, peak: 0.12, filterType: 'lowpass', filterFreq: 1800 });
        this.tone(g, ctx, p, { type: 'sine', freq: 95, dur: 0.12, attack: 0.002, release: 0.1, peak: 0.18, delay: 0.3 });
        break;
      case 'cut':
        this.noise(g, ctx, p, { dur: 0.09, attack: 0.001, release: 0.08, peak: 0.22, filterType: 'bandpass', filterFreq: 2600, filterQ: 9 });
        break;
      case 'haul':
        this.tone(g, ctx, p, { type: 'sawtooth', freq: 118, freqEnd: 72, glideTime: 0.55, dur: 0.6, attack: 0.03, release: 0.55, peak: 0.16, filterType: 'lowpass', filterFreq: 420, distortion: 0.3 });
        this.noise(g, ctx, p, { dur: 0.6, attack: 0.05, release: 0.5, peak: 0.05, filterType: 'bandpass', filterFreq: 300, filterQ: 1 });
        break;
      case 'repair':
        for (let i = 0; i < 3; i++) {
          this.noise(g, ctx, p, { dur: 0.05, attack: 0.001, release: 0.045, peak: 0.1, delay: i * 0.11, filterType: 'bandpass', filterFreq: 3200 + i * 400, filterQ: 6 });
        }
        break;
      case 'turn':
        this.tone(g, ctx, p, { type: 'triangle', freq: 420, freqEnd: 640, glideTime: 0.22, dur: 0.24, attack: 0.01, release: 0.2, peak: 0.1 });
        break;
      case 'sell':
        this.tone(g, ctx, p, { type: 'sine', freq: 523.25, dur: 0.32, attack: 0.004, release: 0.3, peak: 0.14 });
        this.tone(g, ctx, p, { type: 'sine', freq: 784, dur: 0.34, attack: 0.004, release: 0.32, peak: 0.14, delay: 0.09 });
        break;
      case 'upgrade':
        this.tone(g, ctx, p, { type: 'sawtooth', freq: 200, freqEnd: 900, glideTime: 0.5, dur: 0.52, attack: 0.02, release: 0.46, peak: 0.1, filterType: 'lowpass', filterFreq: 2200 });
        this.tone(g, ctx, p, { type: 'sine', freq: 1800, dur: 0.2, attack: 0.01, release: 0.18, peak: 0.08, delay: 0.38 });
        break;
      case 'warning':
        this.tone(g, ctx, p, { type: 'square', freq: 880, dur: 0.1, attack: 0.002, release: 0.09, peak: 0.1 });
        this.tone(g, ctx, p, { type: 'square', freq: 740, dur: 0.1, attack: 0.002, release: 0.09, peak: 0.1, delay: 0.14 });
        break;
      case 'pulse':
        this.tone(g, ctx, p, { type: 'sine', freq: 440, dur: 0.4, attack: 0.003, release: 0.38, peak: 0.16 });
        this.tone(g, ctx, p, { type: 'sine', freq: 440, dur: 0.3, attack: 0.003, release: 0.28, peak: 0.06, delay: 0.19 });
        break;
      case 'enemy':
        this.tone(g, ctx, p, { type: 'sawtooth', freq: 98, dur: 0.5, attack: 0.03, release: 0.44, peak: 0.14, filterType: 'lowpass', filterFreq: 260, distortion: 0.4 });
        this.tone(g, ctx, p, { type: 'sawtooth', freq: 104, dur: 0.5, attack: 0.03, release: 0.44, peak: 0.1, filterType: 'lowpass', filterFreq: 260 });
        break;
      case 'impact':
        this.tone(g, ctx, p, { type: 'sine', freq: 140, freqEnd: 55, glideTime: 0.12, dur: 0.18, attack: 0.001, release: 0.16, peak: 0.24 });
        this.noise(g, ctx, p, { dur: 0.08, attack: 0.001, release: 0.07, peak: 0.14, filterType: 'highpass', filterFreq: 2000 });
        break;
      case 'disable':
        this.tone(g, ctx, p, { type: 'sawtooth', freq: 480, freqEnd: 55, glideTime: 0.55, dur: 0.58, attack: 0.01, release: 0.52, peak: 0.13, filterType: 'lowpass', filterFreq: 1400 });
        this.noise(g, ctx, p, { dur: 0.5, attack: 0.02, release: 0.45, peak: 0.06, filterType: 'highpass', filterFreq: 2600 });
        break;
      case 'shield':
        this.noise(g, ctx, p, { dur: 0.6, attack: 0.1, release: 0.48, peak: 0.08, filterType: 'bandpass', filterFreq: 400, filterFreqEnd: 1600, filterQ: 1.5 });
        this.tone(g, ctx, p, { type: 'sine', freq: 1200, dur: 0.6, attack: 0.08, release: 0.5, peak: 0.05 });
        this.tone(g, ctx, p, { type: 'sine', freq: 1206, dur: 0.6, attack: 0.08, release: 0.5, peak: 0.05 });
        break;
      case 'clear':
        this.tone(g, ctx, p, { type: 'sine', freq: 784, dur: 0.3, attack: 0.01, release: 0.28, peak: 0.14 });
        break;
      case 'beacon':
        for (let i = 0; i < 3; i++) {
          this.tone(g, ctx, p, { type: 'sine', freq: 920, dur: 0.12, attack: 0.004, release: 0.1, peak: 0.12 * (1 - i * 0.22), delay: i * 0.22 });
        }
        break;
    }
  }

  private bindVisibility(): void {
    if (this.visibilityBound || typeof document === 'undefined') return;
    this.visibilityBound = true;
    document.addEventListener('visibilitychange', () => {
      const ctx = this.ctx;
      if (!ctx) return;
      if (document.hidden) {
        void ctx.suspend();
      } else if (!this.muted) {
        void ctx.resume();
      }
    });
  }

  private buildGraph(ctx: AudioContext): Graph {
    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : MASTER_LEVEL;
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 24;
    compressor.ratio.value = 3;
    compressor.attack.value = 0.01;
    compressor.release.value = 0.25;
    master.connect(compressor);
    compressor.connect(ctx.destination);

    const ambientBus = ctx.createGain();
    ambientBus.connect(master);
    const sfxBus = ctx.createGain();
    sfxBus.connect(master);

    const noiseBuffer = this.makeNoiseBuffer(ctx);
    const pulseCurve = this.pulseCurve();

    // --- wind: slow low rumbling gust layer, gently panning side to side ---
    const windLowSrc = ctx.createBufferSource();
    windLowSrc.buffer = noiseBuffer;
    windLowSrc.loop = true;
    const windLowFilter = ctx.createBiquadFilter();
    windLowFilter.type = 'lowpass';
    windLowFilter.frequency.value = 420;
    windLowFilter.Q.value = 0.7;
    const windLowGustLfo = ctx.createOscillator();
    windLowGustLfo.frequency.value = 0.07;
    const windLowGustDepth = ctx.createGain();
    windLowGustDepth.gain.value = 180;
    windLowGustLfo.connect(windLowGustDepth);
    windLowGustDepth.connect(windLowFilter.frequency);
    const windLowGain = ctx.createGain();
    windLowGain.gain.value = 0.05;
    const windLowPan = ctx.createStereoPanner();
    const windLowPanLfo = ctx.createOscillator();
    windLowPanLfo.frequency.value = 0.045;
    const windLowPanDepth = ctx.createGain();
    windLowPanDepth.gain.value = 0.5;
    windLowPanLfo.connect(windLowPanDepth);
    windLowPanDepth.connect(windLowPan.pan);
    windLowSrc.connect(windLowFilter);
    windLowFilter.connect(windLowGain);
    windLowGain.connect(windLowPan);
    windLowPan.connect(ambientBus);

    // --- wind: higher airy hiss layer, independent gust rate for natural randomness ---
    const windHighSrc = ctx.createBufferSource();
    windHighSrc.buffer = noiseBuffer;
    windHighSrc.loop = true;
    const windHighFilter = ctx.createBiquadFilter();
    windHighFilter.type = 'bandpass';
    windHighFilter.frequency.value = 2400;
    windHighFilter.Q.value = 0.5;
    const windHighGustLfo = ctx.createOscillator();
    windHighGustLfo.frequency.value = 0.11;
    const windHighGustDepth = ctx.createGain();
    windHighGustDepth.gain.value = 700;
    windHighGustLfo.connect(windHighGustDepth);
    windHighGustDepth.connect(windHighFilter.frequency);
    const windHighGain = ctx.createGain();
    windHighGain.gain.value = 0.03;
    const windHighPan = ctx.createStereoPanner();
    const windHighPanLfo = ctx.createOscillator();
    windHighPanLfo.frequency.value = 0.063;
    const windHighPanDepth = ctx.createGain();
    windHighPanDepth.gain.value = 0.6;
    windHighPanLfo.connect(windHighPanDepth);
    windHighPanDepth.connect(windHighPan.pan);
    windHighSrc.connect(windHighFilter);
    windHighFilter.connect(windHighGain);
    windHighGain.connect(windHighPan);
    windHighPan.connect(ambientBus);

    // --- engine: two detuned low oscillators beating together, plus mechanical grit noise ---
    const engineOscA = ctx.createOscillator();
    engineOscA.type = 'sawtooth';
    engineOscA.frequency.value = 26;
    const engineOscB = ctx.createOscillator();
    engineOscB.type = 'triangle';
    engineOscB.frequency.value = 26 * 1.005;
    const engineFilter = ctx.createBiquadFilter();
    engineFilter.type = 'lowpass';
    engineFilter.frequency.value = 220;
    engineFilter.Q.value = 0.6;
    const engineGain = ctx.createGain();
    engineGain.gain.value = 0.05;
    engineOscA.connect(engineFilter);
    engineOscB.connect(engineFilter);
    engineFilter.connect(engineGain);
    engineGain.connect(ambientBus);

    const engineNoiseSrc = ctx.createBufferSource();
    engineNoiseSrc.buffer = noiseBuffer;
    engineNoiseSrc.loop = true;
    const engineNoiseFilter = ctx.createBiquadFilter();
    engineNoiseFilter.type = 'bandpass';
    engineNoiseFilter.frequency.value = 650;
    engineNoiseFilter.Q.value = 0.9;
    const engineNoiseGain = ctx.createGain();
    engineNoiseGain.gain.value = 0.02;
    engineNoiseSrc.connect(engineNoiseFilter);
    engineNoiseFilter.connect(engineNoiseGain);
    engineNoiseGain.connect(ambientBus);

    // --- treads: filtered noise gated by a cubic-shaped LFO pulse for a rhythmic clatter ---
    const treadSrc = ctx.createBufferSource();
    treadSrc.buffer = noiseBuffer;
    treadSrc.loop = true;
    const treadFilter = ctx.createBiquadFilter();
    treadFilter.type = 'bandpass';
    treadFilter.frequency.value = 220;
    treadFilter.Q.value = 1.1;
    const treadGain = ctx.createGain();
    treadGain.gain.value = 0;
    const treadLfo = ctx.createOscillator();
    treadLfo.type = 'sine';
    treadLfo.frequency.value = 0.4;
    const treadShaper = ctx.createWaveShaper();
    treadShaper.curve = pulseCurve;
    const treadDepth = ctx.createGain();
    treadDepth.gain.value = 0;
    treadLfo.connect(treadShaper);
    treadShaper.connect(treadDepth);
    treadDepth.connect(treadGain.gain);
    treadSrc.connect(treadFilter);
    treadFilter.connect(treadGain);
    treadGain.connect(ambientBus);

    // --- scanning shimmer: two close sine partials with a slow tremolo, faded in while scanning ---
    const scanOscA = ctx.createOscillator();
    scanOscA.type = 'sine';
    scanOscA.frequency.value = 1180;
    const scanOscB = ctx.createOscillator();
    scanOscB.type = 'sine';
    scanOscB.frequency.value = 1770;
    const scanFilter = ctx.createBiquadFilter();
    scanFilter.type = 'bandpass';
    scanFilter.frequency.value = 1500;
    scanFilter.Q.value = 1.8;
    const scanGain = ctx.createGain();
    scanGain.gain.value = 0;
    const scanTremLfo = ctx.createOscillator();
    scanTremLfo.type = 'sine';
    scanTremLfo.frequency.value = 2.3;
    const scanTremDepth = ctx.createGain();
    scanTremDepth.gain.value = 0.35;
    const scanTremGain = ctx.createGain();
    scanTremGain.gain.value = 1;
    scanTremLfo.connect(scanTremDepth);
    scanTremDepth.connect(scanTremGain.gain);
    scanOscA.connect(scanFilter);
    scanOscB.connect(scanFilter);
    scanFilter.connect(scanGain);
    scanGain.connect(scanTremGain);
    scanTremGain.connect(ambientBus);

    // --- battle tension: a low dissonant sustained interval with a slow breathing pulse ---
    const battleOscA = ctx.createOscillator();
    battleOscA.type = 'sawtooth';
    battleOscA.frequency.value = 55;
    const battleOscB = ctx.createOscillator();
    battleOscB.type = 'sawtooth';
    battleOscB.frequency.value = 77.8;
    const battleFilter = ctx.createBiquadFilter();
    battleFilter.type = 'lowpass';
    battleFilter.frequency.value = 300;
    battleFilter.Q.value = 0.8;
    const battleGain = ctx.createGain();
    battleGain.gain.value = 0;
    const battlePulseLfo = ctx.createOscillator();
    battlePulseLfo.type = 'sine';
    battlePulseLfo.frequency.value = 0.3;
    const battlePulseDepth = ctx.createGain();
    battlePulseDepth.gain.value = 0.3;
    const battlePulseGain = ctx.createGain();
    battlePulseGain.gain.value = 1;
    battlePulseLfo.connect(battlePulseDepth);
    battlePulseDepth.connect(battlePulseGain.gain);
    battleOscA.connect(battleFilter);
    battleOscB.connect(battleFilter);
    battleFilter.connect(battleGain);
    battleGain.connect(battlePulseGain);
    battlePulseGain.connect(ambientBus);

    for (const node of [
      windLowSrc, windLowGustLfo, windLowPanLfo,
      windHighSrc, windHighGustLfo, windHighPanLfo,
      engineOscA, engineOscB, engineNoiseSrc,
      treadSrc, treadLfo,
      scanOscA, scanOscB, scanTremLfo,
      battleOscA, battleOscB, battlePulseLfo,
    ]) {
      node.start();
    }

    return {
      master,
      ambientBus,
      sfxBus,
      noiseBuffer,
      windLowGain,
      windHighGain,
      engine: {
        oscA: engineOscA,
        oscB: engineOscB,
        filter: engineFilter,
        gain: engineGain,
        noiseFilter: engineNoiseFilter,
        noiseGain: engineNoiseGain,
      },
      tread: { filter: treadFilter, gain: treadGain, lfo: treadLfo, depth: treadDepth },
      scan: { filter: scanFilter, gain: scanGain, tremGain: scanTremGain },
      battle: { filter: battleFilter, gain: battleGain, tremGain: battlePulseGain },
    };
  }

  private makeNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 4);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  /** Cubic-rectified sine: maps an oscillator's -1..1 output to sharp 0..1 pulses. */
  private pulseCurve(): Float32Array<ArrayBuffer> {
    const n = 1024;
    const curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1;
      const v = Math.max(0, x);
      curve[i] = v * v * v;
    }
    return curve;
  }

  private distortionCurve(amount: number): Float32Array<ArrayBuffer> {
    const n = 256;
    const curve = new Float32Array(n);
    const k = amount * 50;
    for (let i = 0; i < n; i++) {
      const x = (i / (n - 1)) * 2 - 1;
      curve[i] = ((1 + k) * x) / (1 + k * Math.abs(x));
    }
    return curve;
  }

  private tone(g: Graph, ctx: AudioContext, pan: number, opts: ToneOptions): void {
    const start = ctx.currentTime + (opts.delay ?? 0);
    const osc = ctx.createOscillator();
    osc.type = opts.type;
    osc.frequency.setValueAtTime(opts.freq, start);
    if (opts.freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(1, opts.freqEnd), start + (opts.glideTime ?? opts.dur));
    }

    let node: AudioNode = osc;
    if (opts.filterType) {
      const filter = ctx.createBiquadFilter();
      filter.type = opts.filterType;
      filter.frequency.setValueAtTime(opts.filterFreq ?? 1000, start);
      if (opts.filterFreqEnd !== undefined) {
        filter.frequency.linearRampToValueAtTime(opts.filterFreqEnd, start + opts.dur);
      }
      filter.Q.value = opts.filterQ ?? 1;
      node.connect(filter);
      node = filter;
    }
    if (opts.distortion) {
      const shaper = ctx.createWaveShaper();
      shaper.curve = this.distortionCurve(opts.distortion);
      node.connect(shaper);
      node = shaper;
    }

    const gain = ctx.createGain();
    node.connect(gain);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(opts.peak, start + opts.attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + opts.attack + opts.release);

    const panner = ctx.createStereoPanner();
    panner.pan.value = pan;
    gain.connect(panner);
    panner.connect(g.sfxBus);

    osc.start(start);
    const stopAt = start + opts.attack + opts.release + 0.05;
    osc.stop(stopAt);
    osc.onended = () => panner.disconnect();
  }

  private noise(g: Graph, ctx: AudioContext, pan: number, opts: NoiseOptions): void {
    const start = ctx.currentTime + (opts.delay ?? 0);
    const src = ctx.createBufferSource();
    src.buffer = g.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = opts.filterType;
    filter.frequency.setValueAtTime(opts.filterFreq, start);
    if (opts.filterFreqEnd !== undefined) {
      filter.frequency.linearRampToValueAtTime(opts.filterFreqEnd, start + opts.dur);
    }
    filter.Q.value = opts.filterQ ?? 1;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(opts.peak, start + opts.attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + opts.attack + opts.release);

    const panner = ctx.createStereoPanner();
    panner.pan.value = pan;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(g.sfxBus);

    const offset = Math.random() * Math.max(0, g.noiseBuffer.duration - opts.dur - 0.2);
    src.start(start, offset);
    const stopAt = start + opts.attack + opts.release + 0.05;
    src.stop(stopAt);
    src.onended = () => panner.disconnect();
  }
}
