import type { WorldEvent } from "./sim/world.ts";

export interface Sound {
  /** Creates or resumes the audio context. Call it from a user gesture. */
  start(): void;
  play(events: readonly WorldEvent[]): void;
}

const MASTER_VOLUME = 0.22;
const PICKUP_BASE_HZ = 330;
// Each pickup plays one semitone higher than the last, so a long run sounds like it is building.
const PICKUP_MAX_SEMITONES = 24;
// Fast streaks move dozens of items or bills a second; playing every one turns into a buzz.
const MIN_GAP_SECONDS = 0.045;
const UNLOCK_NOTES_HZ = [523.25, 659.25, 783.99, 1046.5];
const UNLOCK_NOTE_GAP_SECONDS = 0.08;
const SILENT_GAIN = 0.0001;

export function createSound(): Sound {
  let context: AudioContext | null = null;
  let master: GainNode | null = null;
  const lastPlayedAt = { coin: 0, transfer: 0 };

  function tone(startHz: number, endHz: number, seconds: number, wave: OscillatorType, volume: number, delay = 0): void {
    if (!context || !master) return;
    const startAt = context.currentTime + delay;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(startHz, startAt);
    oscillator.frequency.exponentialRampToValueAtTime(endHz, startAt + seconds);
    gain.gain.setValueAtTime(volume, startAt);
    gain.gain.exponentialRampToValueAtTime(SILENT_GAIN, startAt + seconds);
    oscillator.connect(gain).connect(master);
    oscillator.start(startAt);
    oscillator.stop(startAt + seconds + 0.02);
  }

  function throttledTone(
    channel: keyof typeof lastPlayedAt,
    startHz: number,
    endHz: number,
    seconds: number,
    wave: OscillatorType,
    volume: number,
  ): void {
    if (!context || context.currentTime - lastPlayedAt[channel] < MIN_GAP_SECONDS) return;
    lastPlayedAt[channel] = context.currentTime;
    tone(startHz, endHz, seconds, wave, volume);
  }

  return {
    start() {
      if (!context) {
        context = new AudioContext();
        master = context.createGain();
        master.gain.value = MASTER_VOLUME;
        master.connect(context.destination);
      }
      void context.resume();
    },
    play(events) {
      if (!context) return;
      for (const event of events) {
        switch (event.type) {
          case "pickup": {
            const hz = PICKUP_BASE_HZ * 2 ** (Math.min(event.stackSize, PICKUP_MAX_SEMITONES) / 12);
            throttledTone("transfer", hz, hz * 1.5, 0.09, "triangle", 0.5);
            break;
          }
          case "drop":
            throttledTone("transfer", 520, 300, 0.08, "triangle", 0.4);
            break;
          case "cash":
            throttledTone("coin", 1600, 2100, 0.05, "square", 0.08);
            break;
          case "pay":
            throttledTone("coin", 900, 700, 0.05, "square", 0.07);
            break;
          case "sale":
            tone(880, 880, 0.12, "sine", 0.4);
            tone(1320, 1320, 0.2, "sine", 0.35, 0.08);
            break;
          case "order":
            if (event.outcome === "missed") tone(300, 150, 0.4, "triangle", 0.35);
            break;
          case "vip":
            if (event.outcome === "arrived") {
              tone(1046, 1046, 0.14, "sine", 0.35);
              tone(1568, 1568, 0.22, "sine", 0.3, 0.1);
            } else {
              tone(420, 210, 0.45, "triangle", 0.35);
            }
            break;
          case "sell-farm":
            break;
          case "truck":
            tone(330, 320, 0.18, "sawtooth", 0.25);
            tone(330, 320, 0.28, "sawtooth", 0.25, 0.24);
            break;
          case "unlock":
            UNLOCK_NOTES_HZ.forEach((hz, index) => tone(hz, hz, 0.22, "triangle", 0.45, index * UNLOCK_NOTE_GAP_SECONDS));
            break;
          case "spawn":
          case "remove":
            break;
        }
      }
    },
  };
}
