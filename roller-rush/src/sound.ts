import type { Cue } from './run.ts'

export class Sounds {
  muted = false
  private context?: AudioContext
  private wheels?: GainNode
  private rumble?: BiquadFilterNode
  private buffer?: AudioBuffer

  unlock(): void {
    if (this.muted || !window.AudioContext) return
    if (this.context) {
      // Phones also stop the sound for a call or a trip to another app, under a state of its own.
      if (this.context.state !== 'running') void this.context.resume()
      return
    }
    const audio = this.context = new AudioContext()
    const buffer = this.buffer = audio.createBuffer(1, audio.sampleRate, audio.sampleRate)
    const samples = buffer.getChannelData(0)
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
    const noise = audio.createBufferSource()
    noise.buffer = buffer
    noise.loop = true
    this.rumble = audio.createBiquadFilter()
    this.rumble.type = 'bandpass'
    this.wheels = audio.createGain()
    this.wheels.gain.value = 0
    noise.connect(this.rumble).connect(this.wheels).connect(audio.destination)
    noise.start()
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
