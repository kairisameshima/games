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
const COIN_MIN_GAP_SECONDS = 0.045;
const UNLOCK_NOTES_HZ = [523.25, 659.25, 783.99, 1046.5];
const UNLOCK_NOTE_GAP_SECONDS = 0.08;
const SILENT_GAIN = 0.0001;

export function createSound(): Sound {
  let context: AudioContext | null = null;
  let master: GainNode | null = null;
  let lastCoinAt = 0;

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

  /** Coins arrive every few frames; playing all of them turns into a buzz. */
  function coinTone(startHz: number, endHz: number, volume: number): void {
    if (!context || context.currentTime - lastCoinAt < COIN_MIN_GAP_SECONDS) return;
    lastCoinAt = context.currentTime;
    tone(startHz, endHz, 0.05, "square", volume);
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
            tone(hz, hz * 1.5, 0.09, "triangle", 0.5);
            break;
          }
          case "drop":
            tone(520, 300, 0.08, "triangle", 0.4);
            break;
          case "cash":
            coinTone(1600, 2100, 0.08);
            break;
          case "pay":
            coinTone(900, 700, 0.07);
            break;
          case "sale":
            tone(880, 880, 0.12, "sine", 0.4);
            tone(1320, 1320, 0.2, "sine", 0.35, 0.08);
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
