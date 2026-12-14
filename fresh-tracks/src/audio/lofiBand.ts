// A small procedural lofi band: electric piano chords, sine bass, swung boom-bap drums, a sparse
// melody and vinyl crackle. Layers fade in with the rider's flow level.

interface Chord {
  /** MIDI note of the bass root, in C before the track's key shift. */
  bass: number;
  /** Close-voiced MIDI notes for the electric piano. */
  notes: number[];
}

interface Track {
  title: string;
  progression: Chord[];
  /** Semitones above C. */
  key: number;
  bpm: number;
}

const DM9_G13_CMAJ9_AM9: Chord[] = [
  { bass: 38, notes: [53, 57, 60, 64] },
  { bass: 43, notes: [53, 57, 59, 64] },
  { bass: 36, notes: [52, 55, 59, 62] },
  { bass: 45, notes: [55, 59, 60, 64] },
];
const FMAJ7_EM7_DM7_CMAJ7: Chord[] = [
  { bass: 41, notes: [53, 57, 60, 64] },
  { bass: 40, notes: [52, 55, 59, 62] },
  { bass: 38, notes: [53, 57, 60, 62] },
  { bass: 36, notes: [52, 55, 59, 60] },
];
const AM9_FMAJ9_CMAJ7_G6: Chord[] = [
  { bass: 45, notes: [55, 59, 60, 64] },
  { bass: 41, notes: [55, 57, 60, 64] },
  { bass: 36, notes: [52, 55, 59, 60] },
  { bass: 43, notes: [52, 55, 59, 62] },
];
const FMAJ7_G6_EM7_AM7: Chord[] = [
  { bass: 41, notes: [53, 57, 60, 64] },
  { bass: 43, notes: [52, 55, 59, 62] },
  { bass: 40, notes: [50, 55, 59, 62] },
  { bass: 45, notes: [52, 55, 60, 64] },
];

const TRACKS: readonly Track[] = [
  { title: "first chair", progression: DM9_G13_CMAJ9_AM9, key: 0, bpm: 74 },
  { title: "cocoa break", progression: FMAJ7_EM7_DM7_CMAJ7, key: -3, bpm: 70 },
  { title: "pine shadows", progression: AM9_FMAJ9_CMAJ7_G6, key: 2, bpm: 78 },
  { title: "snow globe", progression: FMAJ7_G6_EM7_AM7, key: -5, bpm: 72 },
  { title: "last lift up", progression: DM9_G13_CMAJ9_AM9, key: 5, bpm: 76 },
  { title: "frozen lake", progression: AM9_FMAJ9_CMAJ7_G6, key: -2, bpm: 68 },
];

const BARS_PER_TRACK = 16;
const STEPS_PER_BAR = 16;
const LOOKAHEAD_SECONDS = 0.15;
const SCHEDULER_INTERVAL_MS = 25;
/** Delay on every off-beat sixteenth, as a share of a sixteenth: the lazy lofi swing. */
const SWING = 0.22;
const PENTATONIC = [0, 2, 4, 7, 9];
const MELODY_LOW = 69;
const MELODY_HIGH = 84;
const LAYER_FADE_SECONDS = 1.2;

/** Flow level each layer needs before it fades in. */
const LAYER_LEVEL = { bass: 1, hats: 1, beat: 2, melody: 3, extra: 4 } as const;
type Layer = keyof typeof LAYER_LEVEL;

function midiToHz(midi: number): number {
  return 440 * 2 ** ((midi - 69) / 12);
}

export class LofiBand {
  onTrackChange: (title: string) => void = () => {};
  private readonly context: AudioContext;
  private readonly noise: AudioBuffer;
  private readonly layers: Record<Layer, GainNode>;
  private readonly keysBus: GainNode;
  private readonly drumBus: GainNode;
  private readonly melodyBus: GainNode;
  private readonly wow: GainNode;
  private timer: number | null = null;
  private trackIndex = 0;
  private bar = 0;
  private step = 0;
  private nextStepTime = 0;
  private level = 0;
  private lastMelodyNote = 0;

  constructor(context: AudioContext, destination: AudioNode, noise: AudioBuffer) {
    this.context = context;
    this.noise = noise;

    // Keys: a gentle low-pass and tremolo give the worn electric-piano sound.
    const keysFilter = this.filter("lowpass", 2100, 0.4);
    const tremolo = context.createGain();
    tremolo.gain.value = 0.85;
    this.lfo(4.2, 0.13, tremolo.gain);
    this.keysBus = context.createGain();
    this.keysBus.connect(keysFilter).connect(tremolo).connect(destination);

    // Tape wow: every pitched voice gets its detune wobbled by this one slow LFO.
    this.wow = this.lfo(0.45, 9);

    this.drumBus = context.createGain();
    this.drumBus.connect(this.filter("lowpass", 5200, 0.3)).connect(destination);

    const echo = context.createDelay(2);
    echo.delayTime.value = 0.6;
    const feedback = context.createGain();
    feedback.gain.value = 0.32;
    const echoTone = this.filter("lowpass", 1800, 0.3);
    echo.connect(echoTone).connect(feedback).connect(echo);
    this.melodyBus = context.createGain();
    this.melodyBus.connect(destination);
    this.melodyBus.connect(echo);
    echoTone.connect(destination);

    this.layers = {
      bass: this.layerGain(this.filter("lowpass", 420, 0.6, destination)),
      hats: this.layerGain(this.drumBus),
      beat: this.layerGain(this.drumBus),
      melody: this.layerGain(this.melodyBus),
      extra: this.layerGain(this.drumBus),
    };

    const crackle = context.createBufferSource();
    crackle.buffer = createCrackle(context);
    crackle.loop = true;
    const crackleGain = context.createGain();
    crackleGain.gain.value = 0.5;
    crackle.connect(this.filter("bandpass", 2400, 0.5)).connect(crackleGain).connect(destination);
    crackle.start();
  }

  get trackTitle(): string {
    return TRACKS[this.trackIndex].title;
  }

  start(): void {
    if (this.timer !== null) return;
    this.nextStepTime = this.context.currentTime + 0.1;
    this.timer = window.setInterval(() => this.schedule(), SCHEDULER_INTERVAL_MS);
    this.onTrackChange(this.trackTitle);
  }

  stop(): void {
    if (this.timer === null) return;
    window.clearInterval(this.timer);
    this.timer = null;
  }

  setLevel(level: number): void {
    this.level = level;
    const now = this.context.currentTime;
    for (const layer of Object.keys(LAYER_LEVEL) as Layer[]) {
      this.layers[layer].gain.setTargetAtTime(level >= LAYER_LEVEL[layer] ? 1 : 0, now, LAYER_FADE_SECONDS / 3);
    }
  }

  /** Frequency of a pentatonic degree in the current key, for chimes that sit inside the music. */
  chimeHz(degree: number): number {
    const octave = Math.floor(degree / PENTATONIC.length);
    const step = PENTATONIC[((degree % PENTATONIC.length) + PENTATONIC.length) % PENTATONIC.length];
    return midiToHz(72 + TRACKS[this.trackIndex].key + octave * 12 + step);
  }

  private schedule(): void {
    while (this.nextStepTime < this.context.currentTime + LOOKAHEAD_SECONDS) {
      const track = TRACKS[this.trackIndex];
      const sixteenth = 60 / track.bpm / 4;
      const swing = this.step % 2 === 1 ? SWING * sixteenth : 0;
      this.playStep(track, this.nextStepTime + swing, sixteenth);
      this.advance(sixteenth);
    }
  }

  private advance(sixteenth: number): void {
    this.nextStepTime += sixteenth;
    this.step++;
    if (this.step < STEPS_PER_BAR) return;
    this.step = 0;
    this.bar++;
    if (this.bar < BARS_PER_TRACK) return;
    this.bar = 0;
    this.trackIndex = (this.trackIndex + 1) % TRACKS.length;
    this.onTrackChange(this.trackTitle);
  }

  private playStep(track: Track, time: number, sixteenth: number): void {
    const chord = track.progression[this.bar % track.progression.length];
    const step = this.step;
    const barSeconds = sixteenth * STEPS_PER_BAR;

    if (step === 0) this.strum(chord, track.key, time, barSeconds * 0.95, 1);
    else if (step === 10 && Math.random() < (this.level >= LAYER_LEVEL.extra ? 0.8 : 0.4)) this.strum(chord, track.key, time, sixteenth * 6, 0.5);

    if (step === 0) this.bass(chord.bass + track.key, time, sixteenth * 6);
    else if (step === 10) this.bass(chord.bass + track.key, time, sixteenth * 4);
    else if (step === 14 && Math.random() < 0.3) this.bass(chord.bass + track.key + 7, time, sixteenth * 2);

    if (step === 0 || step === 7 || (step === 10 && Math.random() < 0.4)) this.kick(time);
    if (step === 4 || step === 12) this.snare(time);
    if (step % 2 === 0) this.hat(time, step % 4 === 0 ? 0.55 : 0.4, this.layers.hats);
    else if (Math.random() < 0.25) this.hat(time, 0.15, this.layers.hats);
    if (step === 14 && Math.random() < 0.5) this.hat(time, 0.35, this.layers.extra, 0.22);

    if (step % 2 === 0 && Math.random() < 0.22) this.melody(chord, track.key, time, sixteenth * (Math.random() < 0.5 ? 2 : 4));
  }

  private strum(chord: Chord, key: number, time: number, duration: number, velocity: number): void {
    chord.notes.forEach((note, index) => this.electricPiano(note + key, time + index * 0.018, duration, velocity));
  }

  private electricPiano(midi: number, time: number, duration: number, velocity: number): void {
    const frequency = midiToHz(midi);
    const envelope = this.context.createGain();
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(0.1 * velocity, time + 0.012);
    envelope.gain.setTargetAtTime(0.045 * velocity, time + 0.02, 0.5);
    envelope.gain.setTargetAtTime(0, time + duration, 0.18);
    envelope.connect(this.keysBus);
    // Body plus a fast-fading upper partial: the tine's bell at the start of each note.
    this.voice("sine", frequency, time, duration + 1, envelope);
    const tine = this.context.createGain();
    tine.gain.setValueAtTime(0.35, time);
    tine.gain.setTargetAtTime(0, time, 0.12);
    tine.connect(envelope);
    this.voice("sine", frequency * 4.01, time, 0.6, tine);
  }

  private bass(midi: number, time: number, duration: number): void {
    const envelope = this.context.createGain();
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(0.2, time + 0.02);
    envelope.gain.setTargetAtTime(0, time + duration, 0.08);
    envelope.connect(this.layers.bass);
    this.voice("sine", midiToHz(midi), time, duration + 0.5, envelope);
    this.voice("triangle", midiToHz(midi), time, duration + 0.5, envelope, 0.25);
  }

  private melody(chord: Chord, key: number, time: number, duration: number): void {
    // Chord tones and the pentatonic both sit well over any of these chords.
    const pool = [...chord.notes.map((note) => note + 12), ...PENTATONIC.map((step) => 72 + step)]
      .map((note) => note + key)
      .filter((note) => note >= MELODY_LOW + key && note <= MELODY_HIGH + key && note !== this.lastMelodyNote);
    const note = pool[Math.floor(Math.random() * pool.length)];
    this.lastMelodyNote = note;
    const envelope = this.context.createGain();
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(0.07, time + 0.03);
    envelope.gain.setTargetAtTime(0, time + duration * 0.6, 0.15);
    envelope.connect(this.layers.melody);
    this.voice("triangle", midiToHz(note), time, duration + 0.8, envelope);
  }

  private kick(time: number): void {
    const body = this.context.createOscillator();
    body.frequency.setValueAtTime(115, time);
    body.frequency.exponentialRampToValueAtTime(42, time + 0.13);
    const envelope = this.context.createGain();
    envelope.gain.setValueAtTime(0.4, time);
    envelope.gain.exponentialRampToValueAtTime(0.001, time + 0.42);
    body.connect(envelope).connect(this.layers.beat);
    body.start(time);
    body.stop(time + 0.45);
  }

  private snare(time: number): void {
    this.noiseHit(time, 0.2, 0.18, this.filter("bandpass", 1700, 0.8, this.layers.beat));
    const crack = this.context.createGain();
    crack.gain.setValueAtTime(0.1, time);
    crack.gain.exponentialRampToValueAtTime(0.001, time + 0.07);
    crack.connect(this.layers.beat);
    this.voice("triangle", 185, time, 0.08, crack);
  }

  private hat(time: number, velocity: number, layer: GainNode, decay = 0.04): void {
    this.noiseHit(time, decay, 0.09 * velocity, this.filter("highpass", 7200, 0.5, layer));
  }

  private noiseHit(time: number, decay: number, level: number, destination: AudioNode): void {
    const source = this.context.createBufferSource();
    source.buffer = this.noise;
    const envelope = this.context.createGain();
    envelope.gain.setValueAtTime(level, time);
    envelope.gain.exponentialRampToValueAtTime(0.001, time + decay);
    source.connect(envelope).connect(destination);
    source.start(time, Math.random() * (this.noise.duration - 0.5));
    source.stop(time + decay + 0.05);
  }

  private voice(type: OscillatorType, frequency: number, time: number, duration: number, destination: AudioNode, level = 1): void {
    const oscillator = this.context.createOscillator();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    this.wow.connect(oscillator.detune);
    let output: AudioNode = oscillator;
    if (level !== 1) {
      const gain = this.context.createGain();
      gain.gain.value = level;
      output = oscillator.connect(gain);
    }
    output.connect(destination);
    oscillator.start(time);
    oscillator.stop(time + duration);
    oscillator.onended = () => this.wow.disconnect(oscillator.detune);
  }

  private filter(type: BiquadFilterType, frequency: number, q: number, destination?: AudioNode): BiquadFilterNode {
    const filter = this.context.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = frequency;
    filter.Q.value = q;
    if (destination) filter.connect(destination);
    return filter;
  }

  private layerGain(destination: AudioNode): GainNode {
    const gain = this.context.createGain();
    gain.gain.value = 0;
    gain.connect(destination);
    return gain;
  }

  /** A running sine LFO scaled to `depth`; connected to `target` when given. */
  private lfo(rate: number, depth: number, target?: AudioParam): GainNode {
    const oscillator = this.context.createOscillator();
    oscillator.frequency.value = rate;
    const gain = this.context.createGain();
    gain.gain.value = depth;
    oscillator.connect(gain);
    if (target) gain.connect(target);
    oscillator.start();
    return gain;
  }
}

/** Four seconds of record surface: faint hiss with sparse clicks and pops. */
function createCrackle(context: AudioContext): AudioBuffer {
  const length = context.sampleRate * 4;
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let sample = 0; sample < length; sample++) {
    data[sample] = (Math.random() * 2 - 1) * 0.012;
    if (Math.random() < 0.0006) data[sample] += (Math.random() * 2 - 1) * (Math.random() < 0.1 ? 0.6 : 0.25);
  }
  return buffer;
}
