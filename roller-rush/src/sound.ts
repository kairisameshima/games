import type { Cue } from './run.ts'

export class Sounds {
  muted = false
  private context?: AudioContext
  private wheels?: GainNode
  private rumble?: BiquadFilterNode
  private buffer?: AudioBuffer
  /** The sound of the wheels, until it is started. */
  private noise?: AudioBufferSourceNode

  /** Opening the sound output can take longer than a frame, so that happens while the game loads. It stays silent until `unlock`. */
  constructor() {
    if (!window.AudioContext) return
    const audio = this.context = new AudioContext()
    const buffer = this.buffer = audio.createBuffer(1, audio.sampleRate, audio.sampleRate)
    const samples = buffer.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    const noise = this.noise = audio.createBufferSource()
    noise.buffer = buffer
    noise.loop = true
    this.rumble = audio.createBiquadFilter()
    this.rumble.type = 'bandpass'
    this.wheels = audio.createGain()
    this.wheels.gain.value = 0
    noise.connect(this.rumble).connect(this.wheels).connect(audio.destination)
  }

  /** Browsers only let a page make sound after a click, a tap or a key. Phones also stop it for a call or a trip to another app. */
  unlock(): void {
    if (this.muted || !this.context || this.context.state === 'running') return
    this.noise?.start()
    this.noise = undefined
    void this.context.resume()
  }

  roll(speed: number, grind: boolean, slide: boolean): void {
    if (!this.context || !this.wheels || !this.rumble) return
    const now = this.context.currentTime
    const level = !speed || this.muted ? 0 : grind ? 0.19 : slide ? 0.094 : 0.044
    this.wheels.gain.setTargetAtTime(level, now, 0.027)
    this.rumble.frequency.setTargetAtTime(grind ? 2550 : slide ? 1250 : speed * 0.73, now, 0.05)
  }

  play(cue: Cue, count: number): void {
    const audio = this.context
    if (!audio || this.muted) return
    const now = audio.currentTime
    const gain = audio.createGain()
    const noise = cue === 'crash' || cue === 'land' || cue === 'grind'
    const duration = cue === 'crash' ? 0.41 : cue === 'land' ? 0.11 : cue === 'shield' ? 0.58 : 0.23
    gain.gain.value = 0.0001
    gain.gain.exponentialRampToValueAtTime(noise ? 0.45 : 0.092, now + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    gain.connect(audio.destination)
    if (noise) {
      const hit = audio.createBufferSource()
      hit.buffer = this.buffer!
      const filter = audio.createBiquadFilter()
      filter.frequency.value = cue === 'grind' ? 3600 : 990
      filter.frequency.exponentialRampToValueAtTime(86, now + duration)
      hit.connect(filter).connect(gain)
      hit.start(now, 0, duration)
      return
    }
    if (cue === 'combo' || cue === 'faster') return cue === 'combo' ? this.sparkle(count) : this.rush()
    const pitch = 955 + (count % 5) * 105
    const frequencies = { star: [pitch, pitch * 1.35], pop: [190, 470], flip: [380, 850], launch: [160, 850], shield: [650, 1840], save: [1120, 122] }
    const [from, to] = frequencies[cue]
    const tone = audio.createOscillator()
    tone.type = cue === 'star' ? 'sine' : 'triangle'
    tone.frequency.value = from
    tone.frequency.exponentialRampToValueAtTime(to, now + duration * 0.55)
    tone.connect(gain)
    tone.start()
    tone.stop(now + duration)
  }

  /** Four rising notes, for an outfit that was just unlocked. */
  fanfare(): void {
    for (const [i, frequency] of [523, 659, 784, 1047].entries()) this.note(frequency, frequency, i * 0.095, i === 3 ? 0.55 : 0.2)
  }

  /** A new stage of the combo: a quick run upwards, higher with every stage. */
  private sparkle(stage: number): void {
    const root = 587 * 2 ** ((stage - 1) / 6)
    for (const [i, step] of [0, 4, 7, 12, 16].entries()) this.note(root * 2 ** (step / 12), root * 2 ** (step / 12), i * 0.055, i === 4 ? 0.7 : 0.18)
  }

  /** The pace goes up: two voices that climb together. */
  private rush(): void {
    this.note(165, 660, 0, 0.5)
    this.note(248, 990, 0.06, 0.5)
  }

  /** A landing with the combo alight, brighter with every stage. */
  chime(stage: number): void {
    const root = 1175 * 2 ** ((stage - 1) / 6)
    this.note(root, root, 0, 0.3)
    this.note(root * 1.5, root * 1.5, 0.045, 0.42)
  }

  /** A button was pressed. */
  tap(): void {
    this.note(720, 980, 0, 0.07)
  }

  /** The distance counts up, `share` of the way there. */
  tick(share: number): void {
    this.note(420 + 520 * share, 440 + 540 * share, 0, 0.05)
  }

  /** One beat before the run goes on, or the last one. */
  beat(last: boolean): void {
    this.note(last ? 880 : 440, last ? 880 : 440, 0, last ? 0.34 : 0.14)
  }

  /** For the twirl in which she changes clothes. */
  swish(): void {
    this.note(320, 1250, 0.18, 0.26)
  }

  private note(from: number, to: number, delay: number, duration: number): void {
    const audio = this.context
    if (!audio || this.muted) return
    const start = audio.currentTime + delay
    const gain = audio.createGain()
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(0.085, start + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    const tone = audio.createOscillator()
    tone.type = 'triangle'
    tone.frequency.setValueAtTime(from, start)
    tone.frequency.exponentialRampToValueAtTime(to, start + duration)
    tone.connect(gain).connect(audio.destination)
    tone.start(start)
    tone.stop(start + duration)
  }
}
