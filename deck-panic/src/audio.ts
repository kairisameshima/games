import type { Cue } from './shift'

// Closing Bell: 32 bars of the main groove followed by 16 bars for the executive suite.
const barSeconds = 4 * 60 / 150
const suiteStart = 32 * barSeconds
const suiteEnd = suiteStart + 16 * barSeconds
const musicLevel = .15

const notes: Record<Exclude<Cue,'miss'>, number[]> = {
  shot: [340, 145], slam: [160, 78, 54], hit: [680,900], sent: [710,960,1420], request: [620,830],
  damage: [210,150,110,80], dodged: [530,355], reload: [310,415,620],
  travel: [220,330,440,660], empty: [100], lost: [440,392,330,293,220,110],
  won: [330,440,554,660,880,660,880,1108],
}

export class Sound {
  private context?: AudioContext
  private voice?: AudioBufferSourceNode
  private voiceRequest?: AbortController
  private output?: GainNode
  private soundtrack?: Promise<AudioBuffer>
  private playing?: AudioBufferSourceNode
  private nextSection?: AudioBufferSourceNode
  private music?: GainNode
  private startedAt = 0
  private suite = false
  private paused = false
  muted = false

  enable(): void {
    if (!this.context && window.AudioContext) {
      this.context = new AudioContext()
      this.output = this.context.createGain()
      this.output.gain.value = this.muted ? 0 : .12
      this.output.connect(this.context.destination)
    }
    if (!this.paused && this.context?.state === 'suspended') void this.context.resume()
  }

  async startMusic(speed = 1): Promise<void> {
    this.paused = false
    this.enable()
    const context = this.context
    if (!context) return
    this.suite = false
    const music = context.createGain()
    this.music = music
    music.gain.value = this.muted ? 0 : musicLevel
    music.connect(context.destination)
    try {
      this.soundtrack ??= loadSoundtrack(context)
      const song = await this.soundtrack
      if (this.music !== music) return
      this.startedAt = context.currentTime
      this.playing = loop(context, music, song, this.suite, this.startedAt)
      this.playing.playbackRate.value = speed
    } catch (error) {
      this.soundtrack = undefined
      console.warn('Closing Bell could not be loaded', error)
    }
  }

  stopVoice(): void {
    this.voiceRequest?.abort()
    this.voiceRequest = undefined
    if (this.voice) {
      this.voice.onended = null
      this.voice.stop()
      this.voice.disconnect()
      this.voice = undefined
    }
  }

  async speak(url: string, ended: () => void): Promise<void> {
    const context = this.context
    if (!context || this.muted) return
    const request = new AbortController()
    this.voiceRequest = request
    try {
      const response = await fetch(url,{signal:request.signal})
      if (!response.ok) throw new Error(`Dialogue returned ${response.status}`)
      const buffer = await context.decodeAudioData(await response.arrayBuffer())
      if (request.signal.aborted) return
      const voice = context.createBufferSource()
      voice.buffer = buffer
      voice.connect(context.destination)
      voice.onended = ended
      this.voice = voice
      voice.start()
    } catch (error) {
      if (!request.signal.aborted) console.warn('Playing subtitles only',error)
    }
  }

  enterSuite(): void {
    this.suite = true
    if (!this.playing?.buffer || !this.context || !this.music) return
    const elapsed = this.context.currentTime - this.startedAt
    const downbeat = this.startedAt + Math.ceil(elapsed / barSeconds) * barSeconds
    this.playing.stop(downbeat)
    this.nextSection = loop(this.context, this.music, this.playing.buffer, true, downbeat)
  }

  pause(paused: boolean): void {
    this.paused = paused
    if (paused) void this.context?.suspend()
    else void this.context?.resume()
  }

  stopMusic(): void {
    if (this.context && this.music) {
      const now = this.context.currentTime
      this.music.gain.setTargetAtTime(0, now, .045)
      this.playing?.stop(now + .24)
      this.nextSection?.stop(now + .24)
    }
    this.music = undefined
    this.playing = undefined
    this.nextSection = undefined
    this.paused = false
  }

  toggle(): void {
    this.muted = !this.muted
    this.enable()
    if (this.output) this.output.gain.value = this.muted ? 0 : .12
    if (this.music) this.music.gain.value = this.muted ? 0 : musicLevel
    if (!this.muted) this.play('reload')
  }

  play(cue: Exclude<Cue,'miss'>): void {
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

async function loadSoundtrack(context: AudioContext): Promise<AudioBuffer> {
  const response = await fetch(`${import.meta.env.BASE_URL}closing-bell.mp3`)
  if (!response.ok) throw new Error(`Soundtrack returned ${response.status}`)
  return context.decodeAudioData(await response.arrayBuffer())
}

function loop(context: AudioContext, output: GainNode, song: AudioBuffer, suite: boolean, when: number): AudioBufferSourceNode {
  const source = context.createBufferSource()
  source.buffer = song
  source.loop = true
  source.loopStart = suite ? suiteStart : 0
  source.loopEnd = suite ? suiteEnd : suiteStart
  source.connect(output)
  source.start(when, source.loopStart)
  return source
}
