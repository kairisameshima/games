import { LofiBand } from "./lofiBand.ts";

const MASTER_VOLUME = 0.7;
const NOISE_SECONDS = 2;
/** The music's low-pass: wide open on the snow, closed down in the air and after a wipeout. */
const MUSIC_OPEN_HZ = 12000;
const MUSIC_AIR_HZ = 1400;
const MUSIC_WIPEOUT_HZ = 450;
const WIPEOUT_MUFFLE_SECONDS = 1.6;
/** Air shorter than this is a roller bump and does not muffle the music. */
const MUFFLE_AIR_SECONDS = 0.3;

export interface RideSound {
  speed: number;
  /** 0..1 how hard the edge is biting. */
  carve: number;
  /** 0..1 how much the board is scraping sideways. */
  skid: number;
  powder: number;
  airTime: number;
  airborne: boolean;
}

/** Owns the audio graph: the lofi band, the snow under the board, wind, and event cues. */
export class Sound {
  private context: AudioContext | null = null;
  private master!: GainNode;
  private musicFilter!: BiquadFilterNode;
  private band!: LofiBand;
  private carveGain!: GainNode;
  private carveFilter!: BiquadFilterNode;
  private skidGain!: GainNode;
  private windGain!: GainNode;
  private windFilter!: BiquadFilterNode;
  private noise!: AudioBuffer;
  private muted = false;
  private muffledUntil = 0;
  private level = 0;
  private trackListener: (title: string) => void = () => {};

  get isMuted(): boolean {
    return this.muted;
  }

  set onTrackChange(listener: (title: string) => void) {
    this.trackListener = listener;
    if (this.context) this.band.onTrackChange = listener;
  }

  /** Builds the graph on first call; browsers only allow this inside a user gesture. */
  start(): void {
    if (this.context) {
      void this.context.resume();
      this.band.start();
      return;
    }
    const context = new AudioContext();
    this.context = context;
    this.noise = context.createBuffer(1, context.sampleRate * NOISE_SECONDS, context.sampleRate);
    const samples = this.noise.getChannelData(0);
    for (let index = 0; index < samples.length; index++) samples[index] = Math.random() * 2 - 1;

    const compressor = context.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.ratio.value = 3;
    compressor.connect(context.destination);
    this.master = context.createGain();
    this.master.gain.value = this.muted ? 0 : MASTER_VOLUME;
    this.master.connect(compressor);

    this.musicFilter = context.createBiquadFilter();
    this.musicFilter.type = "lowpass";
    this.musicFilter.frequency.value = MUSIC_OPEN_HZ;
    this.musicFilter.Q.value = 0.5;
    const musicGain = context.createGain();
    musicGain.gain.value = 0.9;
    this.musicFilter.connect(musicGain).connect(this.master);
    this.band = new LofiBand(context, this.musicFilter, this.noise);
    this.band.onTrackChange = this.trackListener;
    this.band.setLevel(this.level);
    this.band.start();

    // The board on snow: a soft hiss that brightens with speed, and a harsher scrape for skids.
    this.carveFilter = context.createBiquadFilter();
    this.carveFilter.type = "bandpass";
    this.carveFilter.Q.value = 0.8;
    this.carveGain = context.createGain();
    this.carveGain.gain.value = 0;
    this.loopNoise().connect(this.carveFilter).connect(this.carveGain).connect(this.master);

    const skidFilter = context.createBiquadFilter();
    skidFilter.type = "highpass";
    skidFilter.frequency.value = 1800;
    this.skidGain = context.createGain();
    this.skidGain.gain.value = 0;
    this.loopNoise().connect(skidFilter).connect(this.skidGain).connect(this.master);

    this.windFilter = context.createBiquadFilter();
    this.windFilter.type = "lowpass";
    this.windGain = context.createGain();
    this.windGain.gain.value = 0;
    this.loopNoise().connect(this.windFilter).connect(this.windGain).connect(this.master);
  }

  suspend(): void {
    if (!this.context) return;
    this.band.stop();
    void this.context.suspend();
  }

  toggleMute(): boolean {
    this.muted = !this.muted;
    if (this.context) this.master.gain.setTargetAtTime(this.muted ? 0 : MASTER_VOLUME, this.context.currentTime, 0.05);
    return this.muted;
  }

  setFlowLevel(level: number): void {
    this.level = level;
    if (this.context) this.band.setLevel(level);
  }

  update(ride: RideSound): void {
    const context = this.context;
    if (!context) return;
    const now = context.currentTime;
    const onSnow = ride.airborne ? 0 : 1;
    const speedShare = Math.min(1, ride.speed / 28);
    this.carveGain.gain.setTargetAtTime(onSnow * (0.04 + speedShare * 0.1 + ride.carve * 0.16), now, 0.05);
    const edgeHz = 500 + ride.speed * 45 + ride.carve * 600;
    this.carveFilter.frequency.setTargetAtTime(edgeHz * (1 - .53 * ride.powder), now, .08);
    this.skidGain.gain.setTargetAtTime(onSnow * ride.skid * 0.22, now, 0.04);
    this.windGain.gain.setTargetAtTime(speedShare * speedShare * 0.12 + (ride.airborne ? 0.05 : 0), now, 0.2);
    this.windFilter.frequency.setTargetAtTime(250 + ride.speed * 30, now, 0.2);

    if (now < this.muffledUntil) return;
    const inTheAir = ride.airborne && ride.airTime > MUFFLE_AIR_SECONDS;
    this.musicFilter.frequency.setTargetAtTime(inTheAir ? MUSIC_AIR_HZ : MUSIC_OPEN_HZ, now, inTheAir ? 0.25 : 0.15);
  }

  pop(strength: number): void {
    this.tone(220 + strength * 80, 0.12, "sine", 0.12, 0, 0.5);
    this.burst(0.06, 2500, 0.08);
  }

  land(impact: number): void {
    this.burst(0.18 + impact * 0.02, 600, Math.min(0.35, 0.08 + impact * 0.03));
  }

  wipeout(): void {
    const context = this.context;
    if (!context) return;
    this.burst(0.5, 450, 0.45);
    this.burst(0.9, 1400, 0.15);
    const now = context.currentTime;
    this.muffledUntil = now + WIPEOUT_MUFFLE_SECONDS;
    this.musicFilter.frequency.cancelScheduledValues(now);
    this.musicFilter.frequency.setTargetAtTime(MUSIC_WIPEOUT_HZ, now, 0.05);
    this.musicFilter.frequency.setTargetAtTime(MUSIC_OPEN_HZ, now + WIPEOUT_MUFFLE_SECONDS * 0.6, 0.6);
  }

  bump(speed: number): void {
    this.burst(0.15, 700, Math.min(0.3, 0.06 + speed * 0.03));
  }

  /** A bell in the current key; higher `degree` climbs the pentatonic. */
  chime(degree: number, level = 0.1): void {
    if (!this.context) return;
    const frequency = this.band.chimeHz(degree);
    this.tone(frequency, 0.9, "sine", level);
    this.tone(frequency * 2, 0.4, "sine", level * 0.3);
  }

  /** A rising arpeggio for tricks and new flow levels. */
  flourish(startDegree: number, notes: number): void {
    for (let note = 0; note < notes; note++) {
      if (!this.context) return;
      this.tone(this.band.chimeHz(startDegree + note), 0.7, "sine", 0.08, note * 0.07);
    }
  }

  close(): void {
    this.burst(0.35, 3200, 0.07);
    this.chime(7, 0.06);
  }

  private loopNoise(): AudioBufferSourceNode {
    const source = this.context!.createBufferSource();
    source.buffer = this.noise;
    source.loop = true;
    source.start();
    return source;
  }

  private tone(frequency: number, duration: number, type: OscillatorType, level: number, delay = 0, slide = 1): void {
    const context = this.context;
    if (!context) return;
    const start = context.currentTime + delay;
    const oscillator = context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (slide !== 1) oscillator.frequency.exponentialRampToValueAtTime(frequency * slide, start + duration);
    const gain = context.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(level, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(this.master);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.05);
  }

  /** Filtered noise thump: snow landings, wipeouts, the whoosh past a tree. */
  private burst(duration: number, cutoff: number, level: number): void {
    const context = this.context;
    if (!context) return;
    const now = context.currentTime;
    const source = context.createBufferSource();
    source.buffer = this.noise;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = cutoff;
    const gain = context.createGain();
    gain.gain.setValueAtTime(level, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    source.connect(filter).connect(gain).connect(this.master);
    source.start(now, Math.random() * (NOISE_SECONDS - duration - 0.1));
    source.stop(now + duration + 0.05);
  }
}
