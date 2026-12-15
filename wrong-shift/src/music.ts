import { BPM, chart, type Note, type Task } from './shift.ts';

const SECONDS_PER_BEAT = 60 / BPM;
const CUE_LEAD = 1;
const LOOKAHEAD = .5;
const LOAD_TIMEOUT_MS = 20_000;
const START_LEAD_SECONDS = .05;
const phrases = chart.filter(note => note.phraseStart);
const TEXT_NOTES = { X: 72, S: 75, W: 77 };

function frequency(midi: number): number {
  return 440 * 2 ** ((midi - 69) / 12);
}

export class Music {
  private readonly ctx = new AudioContext({ latencyHint: 'interactive' });
  private readonly master = this.ctx.createGain();
  private readonly noise = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
  private song?: AudioBuffer;
  private backing?: AudioBufferSourceNode;
  private instruments = this.ctx.createGain();
  private readonly songLevel = this.ctx.createGain();
  private inhale?: AudioBufferSourceNode;
  private startedAt = 0;
  private nextPhrase = 0;

  constructor() {
    this.master.connect(this.ctx.destination);
    this.songLevel.connect(this.master);
    const samples = this.noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }

  private async loadSong(): Promise<AudioBuffer> {
    const response = await fetch('./no-overtime.mp3', { signal: AbortSignal.timeout(LOAD_TIMEOUT_MS) });
    if (!response.ok) throw new Error(`Soundtrack request failed: ${response.status}`);
    return this.ctx.decodeAudioData(await response.arrayBuffer());
  }

  async start(): Promise<void> {
    await this.ctx.resume();
    this.song ??= await this.loadSong();
    this.nextPhrase = 0;
    this.backing = this.ctx.createBufferSource();
    this.backing.buffer = this.song;
    this.backing.connect(this.songLevel);
    // Give each run its own bus so scheduled cues cannot bleed into a replay.
    this.instruments.disconnect();
    this.instruments = this.ctx.createGain();
    this.instruments.connect(this.master);
    this.startedAt = this.ctx.currentTime + START_LEAD_SECONDS;
    this.songLevel.gain.setValueAtTime(.77, this.startedAt);
    this.backing.start(this.startedAt);
  }

  get beat(): number {
    return Math.max(0, (this.ctx.currentTime - this.startedAt) / SECONDS_PER_BEAT);
  }

  update(): void {
    if (!this.backing) return;
    const now = this.ctx.currentTime;
    while (this.nextPhrase < phrases.length) {
      const phrase = phrases[this.nextPhrase];
      const when = this.startedAt + (phrase.beat - CUE_LEAD) * SECONDS_PER_BEAT;
      if (when > now + LOOKAHEAD) break;
      if (when >= now) this.cue(phrase.task, when);
      this.nextPhrase++;
    }
  }

  pause(): void {
    void this.ctx.suspend();
  }

  async resume(): Promise<void> {
    await this.ctx.resume();
  }

  stop(): void {
    const now = this.ctx.currentTime;
    const stopAt = now + .008;
    this.songLevel.gain.cancelScheduledValues(now);
    this.songLevel.gain.setValueAtTime(this.songLevel.gain.value, now);
    this.songLevel.gain.linearRampToValueAtTime(0, stopAt);
    this.backing?.stop(stopAt);
    this.backing = undefined;
    this.stopInhale(now);
    this.instruments.disconnect();
  }

  setMuted(muted: boolean): void {
    this.master.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, .008);
  }

  private cue(task: Task, when: number): void {
    switch (task) {
      case 'smoke':
        this.shaker(when, 6400, .09, .28);
        this.shaker(when + .125, 8400, .14, .19);
        break;
      case 'text':
        this.chime(77, when, .12);
        this.chime(84, when + .125, .11);
        break;
      case 'boss':
        for (const start of [when, when + .18]) {
          this.tone('sine', 349, 349, start, .14, .09);
          this.tone('sine', 523, 523, start, .14, .08);
        }
        break;
    }
  }

  hit(note: Note, phase: 'tap' | 'hold' | 'release'): void {
    const now = this.ctx.currentTime;
    if (phase === 'hold') {
      const length = note.duration * SECONDS_PER_BEAT;
      this.inhale = this.shaker(now, 1100, length + .3, .16, .14);
      return;
    }
    if (phase === 'release') {
      this.stopInhale(now);
      this.shaker(now, 2400, .45, .23, .024);
      return;
    }
    switch (note.key) {
      case 'Z':
        this.shaker(now, 7200, .057, .46);
        this.tone('triangle', 1800, 770, now, .052, .17);
        break;
      case 'A':
        this.shaker(now, 3800, .22, .34);
        this.shaker(now + .038, 6400, .11, .21);
        break;
      case 'X':
      case 'S':
      case 'W':
        this.chime(TEXT_NOTES[note.key], now, .15);
        break;
      case 'C':
        this.tone('triangle', 523, 175, now, .14, .22);
        break;
      case 'D':
      case 'E':
        this.vocal(now, note.phraseEnd);
        break;
    }
  }

  miss(): void {
    const now = this.ctx.currentTime;
    this.stopInhale(now);
    this.tone('triangle', 230, 54, now, .23, .29);
    this.tone('square', 172, 77, now, .126, .065);
  }

  private stopInhale(when: number): void {
    this.inhale?.stop(when);
    this.inhale = undefined;
  }

  private envelope(when: number, duration: number, peak: number, attack = .003): GainNode {
    const amp = this.ctx.createGain();
    amp.gain.setValueAtTime(0, when);
    amp.gain.linearRampToValueAtTime(peak, when + attack);
    amp.gain.exponentialRampToValueAtTime(.0001, when + duration);
    amp.connect(this.instruments);
    return amp;
  }

  private shaker(when: number, center: number, duration: number, volume: number, attack = .001): AudioBufferSourceNode {
    const source = this.ctx.createBufferSource();
    source.buffer = this.noise;
    source.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = center;
    filter.Q.value = 1.2;
    source.connect(filter).connect(this.envelope(when, duration, volume, attack));
    source.start(when);
    source.stop(when + duration);
    return source;
  }

  private tone(shape: OscillatorType, from: number, to: number, when: number, duration: number, level: number): void {
    const voice = this.ctx.createOscillator();
    voice.type = shape;
    voice.frequency.setValueAtTime(from, when);
    voice.frequency.exponentialRampToValueAtTime(to, when + duration);
    voice.connect(this.envelope(when, duration, level));
    voice.start(when);
    voice.stop(when + duration);
  }

  private chime(note: number, when: number, level: number): void {
    const pitch = frequency(note);
    this.tone('triangle', pitch, pitch, when, .33, level);
    this.tone('sine', pitch * 2.006, pitch * 2, when, .16, level * .36);
  }

  private vocal(when: number, last: boolean): void {
    const voice = this.ctx.createOscillator();
    voice.type = 'sawtooth';
    voice.frequency.setValueAtTime(frequency(last ? 41 : 48), when);
    voice.frequency.exponentialRampToValueAtTime(frequency(last ? 36 : 46), when + .18);
    const gain = this.envelope(when, .31, .44, .014);
    for (const center of last ? [570, 920] : [510, 1850]) {
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = center;
      filter.Q.value = 5;
      voice.connect(filter).connect(gain);
    }
    voice.start(when);
    voice.stop(when + .31);
    this.shaker(when + .11, 6700, .11, .12);
  }
}
