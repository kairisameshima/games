import type { Cue } from './shift'

const notes: Record<Cue, number[]> = {
  shot: [340, 145], hit: [680,900], sent: [710,960,1420], request: [620,830],
  damage: [210,150,110,80], dodged: [530,355], reload: [310,415,620],
  travel: [220,330,440,660], empty: [100], lost: [440,392,330,293,220,110],
  won: [330,440,554,660,880,660,880,1108],
}

export class Sound {
  private context?: AudioContext
  private output?: GainNode
  muted = false

  enable(): void {
    if (!this.context && window.AudioContext) {
      this.context = new AudioContext()
      this.output = this.context.createGain()
      this.output.gain.value = this.muted ? 0 : .12
      this.output.connect(this.context.destination)
    }
    if (this.context?.state === 'suspended') void this.context.resume()
  }

  toggle(): void {
    this.muted = !this.muted
    this.enable()
    if (this.output) this.output.gain.value = this.muted ? 0 : .12
    if (!this.muted) this.play('reload')
  }

  play(cue: Cue): void {
    if (!this.context || !this.output || this.muted) return
    const duration = cue==='shot' ? .035 : cue==='won' || cue==='lost' ? .135 : .067
    for (const [i,frequency] of notes[cue].entries()) {
      const start = this.context.currentTime+i*duration
      const tone = this.context.createOscillator()
      const gain = this.context.createGain()
      tone.type = cue==='damage' || cue==='shot' ? 'sawtooth' : 'triangle'
      tone.frequency.value = frequency
      gain.gain.setValueAtTime(.01,start)
      gain.gain.linearRampToValueAtTime(.72,start+.006)
      gain.gain.exponentialRampToValueAtTime(.001,start+duration*2.2)
      tone.connect(gain).connect(this.output)
      tone.start(start)
      tone.stop(start+duration*2.25)
    }
  }
}
