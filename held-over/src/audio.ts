export type Mode = 'lobby' | 'rush' | 'film' | 'report'
export type Cue = 'tap' | 'ticket' | 'doors' | 'snack' | 'projector' | 'applause' | 'upgrade' | 'win' | 'loss'

type NoteName = 'C' | 'D' | 'E' | 'F' | 'G' | 'A' | 'B' | 'Bb'
type Pitch = readonly [NoteName, number]

const SEMITONES: Record<NoteName, number> = { C: -9, D: -7, E: -5, F: -4, G: -2, A: 0, Bb: 1, B: 2 }

function noteFreq(note: NoteName, octave: number): number {
  return 440 * 2 ** ((SEMITONES[note] + (octave - 4) * 12) / 12)
}

// Each four-bar phrase answers the last over the same waltz turnaround.
// Rests let the percussion and the actual concession sounds come through.
const MELODY: readonly (Pitch | null)[] = [
  ['C', 5],
  ['A', 4],
  ['F', 4],
  ['A', 4],
  ['C', 5],
  ['D', 5],
  ['Bb', 4],
  ['A', 4],
  ['G', 4],
  ['E', 4],
  ['G', 4],
  null,
  ['A', 4],
  null,
  ['C', 5],
  ['D', 5],
  ['F', 5],
  ['E', 5],
  ['D', 5],
  null,
  ['Bb', 4],
  ['G', 4],
  ['E', 4],
  null,
  ['F', 4],
  ['G', 4],
  ['A', 4],
  ['C', 5],
  null,
  ['A', 4],
  ['Bb', 4],
  ['D', 5],
  ['F', 5],
  ['E', 5],
  ['D', 5],
  ['C', 5],
  ['A', 4],
  null,
  null,
  ['F', 4],
  ['A', 4],
  ['C', 5],
  ['Bb', 4],
  ['G', 4],
  null,
  ['E', 4],
  ['G', 4],
  ['Bb', 4],
]

const CHORDS: readonly Pitch[][] = [
  [
    ['F', 3],
    ['A', 3],
    ['C', 4],
    ['E', 4],
  ],
  [
    ['D', 3],
    ['F', 3],
    ['A', 3],
    ['C', 4],
  ],
  [
    ['G', 3],
    ['Bb', 3],
    ['D', 4],
    ['F', 4],
  ],
  [
    ['C', 3],
    ['E', 3],
    ['G', 3],
    ['Bb', 3],
  ],
]

const BASS: readonly { root: Pitch; fifth: Pitch }[] = [
  { root: ['F', 3], fifth: ['C', 4] },
  { root: ['D', 3], fifth: ['A', 3] },
  { root: ['G', 3], fifth: ['D', 4] },
  { root: ['C', 3], fifth: ['G', 3] },
]

interface ModeConfig {
  bpm: number
  swing: number
  melody: number
  bass: number
  pad: number
  perc: number
  padCutoff: number
}

const MODES: Record<Mode, ModeConfig> = {
  lobby: { bpm: 104, swing: 0.18, melody: 0.16, bass: 0.13, pad: 0.085, perc: 0.045, padCutoff: 2400 },
  rush: { bpm: 124, swing: 0.24, melody: 0.13, bass: 0.15, pad: 0.07, perc: 0.07, padCutoff: 2600 },
  film: { bpm: 66, swing: 0, melody: 0, bass: 0, pad: 0.05, perc: 0, padCutoff: 420 },
  report: { bpm: 90, swing: 0.12, melody: 0.12, bass: 0.08, pad: 0.07, perc: 0.02, padCutoff: 1900 },
}

const THROTTLE: Record<Cue, number> = {
  tap: 0.07,
  ticket: 0.15,
  doors: 0.3,
  snack: 0.12,
  projector: 0.5,
  applause: 0.8,
  upgrade: 0.2,
  win: 1,
  loss: 1,
}

function reportAudioError(error: unknown): void {
  console.warn('Could not change audio playback', error)
}

const SCHEDULE_AHEAD = 0.15
const LOOKAHEAD_MS = 30

interface LegacyWindow {
  // Older Safari only exposed the prefixed constructor; current Safari has window.AudioContext too.
  webkitAudioContext?: typeof AudioContext
}

export class CinemaAudio {
  private ctx: AudioContext | null = null
  private noiseBuffer: AudioBuffer | null = null

  private melodyFilter!: BiquadFilterNode
  private bassFilter!: BiquadFilterNode
  private padFilter!: BiquadFilterNode
  private cueFilter!: BiquadFilterNode
  private melodyBus!: GainNode
  private bassBus!: GainNode
  private padBus!: GainNode
  private percBus!: GainNode
  private cueBus!: GainNode

  private enabled = false
  private mode: Mode = 'lobby'
  private activeBpm = MODES.lobby.bpm
  private swing = MODES.lobby.swing
  private beatInCycle = 0
  private nextNoteTime = 0
  private schedulerTimer: number | null = null
  private ambientTimer: number | null = null
  private readonly lastCue = new Map<Cue, number>()

  constructor() {
    document.addEventListener('visibilitychange', () => this.onVisibilityChange())
  }

  // Call only from a user gesture (first click, etc). Starts the lobby score; false suspends
  // it again without tearing anything down, so toggling back on is instant and silent in between.
  setEnabled(enabled: boolean): void {
    if (enabled === this.enabled) return
    this.enabled = enabled
    if (enabled) {
      this.ensureContext()
      const ctx = this.ctx
      if (!ctx) return
      ctx.resume().catch(reportAudioError)
      this.nextNoteTime = ctx.currentTime + 0.05
      this.applyModeTargets(0.6)
      if (this.schedulerTimer !== null) window.clearTimeout(this.schedulerTimer)
      this.scheduleLookahead()
      this.scheduleAmbientLaugh()
    } else {
      if (this.schedulerTimer !== null) {
        window.clearTimeout(this.schedulerTimer)
        this.schedulerTimer = null
      }
      this.clearAmbientLaugh()
      this.ctx?.suspend().catch(reportAudioError)
    }
  }

  // The score keeps the same turnaround running at all times; a mode switch only crossfades
  // each instrument's volume and the pad's brightness, and lets tempo/swing settle at the next
  // beat, so it always sounds like one continuous piece rather than a restart.
  setMode(mode: Mode): void {
    if (mode === this.mode) return
    this.mode = mode
    if (!this.enabled || !this.ctx) return
    this.applyModeTargets(1.3)
    if (mode === 'film') this.scheduleAmbientLaugh()
    else this.clearAmbientLaugh()
    if (mode === 'report') this.cueReportCadence(this.ctx.currentTime + 0.05)
  }

  play(cue: Cue): void {
    const ctx = this.ctx
    if (!this.enabled || !ctx || ctx.state !== 'running') return
    const now = ctx.currentTime
    const last = this.lastCue.get(cue) ?? -Infinity
    if (now - last < THROTTLE[cue]) return
    this.lastCue.set(cue, now)
    const t = now + 0.001
    switch (cue) {
      case 'tap':
        this.cueTap(t)
        break
      case 'ticket':
        this.cueTicket(t)
        break
      case 'doors':
        this.cueDoors(t)
        break
      case 'snack':
        this.cueSnack(t)
        break
      case 'projector':
        this.cueProjector(t)
        break
      case 'applause':
        this.cueApplause(t)
        break
      case 'upgrade':
        this.cueUpgrade(t)
        break
      case 'win':
        this.cueWin(t)
        break
      case 'loss':
        this.cueLoss(t)
        break
    }
  }

  private onVisibilityChange(): void {
    const ctx = this.ctx
    if (!this.enabled || !ctx) return
    if (document.hidden) {
      ctx.suspend().catch(reportAudioError)
      if (this.schedulerTimer !== null) window.clearTimeout(this.schedulerTimer)
      this.schedulerTimer = null
      this.clearAmbientLaugh()
    } else {
      ctx.resume().catch(reportAudioError)
      this.nextNoteTime = ctx.currentTime + 0.05
      if (this.schedulerTimer === null) this.scheduleLookahead()
      this.scheduleAmbientLaugh()
    }
  }

  private ensureContext(): void {
    if (this.ctx) return
    const legacyWindow = window as LegacyWindow
    const AudioCtor = window.AudioContext ?? legacyWindow.webkitAudioContext
    if (!AudioCtor) return
    const ctx = new AudioCtor()
    this.ctx = ctx

    const master = ctx.createGain()
    const compressor = ctx.createDynamicsCompressor()
    compressor.threshold.value = -26
    compressor.knee.value = 24
    compressor.ratio.value = 3
    compressor.attack.value = 0.02
    compressor.release.value = 0.3
    master.connect(compressor)
    compressor.connect(ctx.destination)

    this.melodyFilter = ctx.createBiquadFilter()
    this.melodyFilter.type = 'lowpass'
    this.melodyFilter.frequency.value = 3200
    this.melodyFilter.Q.value = 0.3

    this.bassFilter = ctx.createBiquadFilter()
    this.bassFilter.type = 'lowpass'
    this.bassFilter.frequency.value = 460
    this.bassFilter.Q.value = 0.6

    this.padFilter = ctx.createBiquadFilter()
    this.padFilter.type = 'lowpass'
    this.padFilter.frequency.value = MODES[this.mode].padCutoff
    this.padFilter.Q.value = 0.5

    this.cueFilter = ctx.createBiquadFilter()
    this.cueFilter.type = 'lowpass'
    this.cueFilter.frequency.value = 5200
    this.cueFilter.Q.value = 0.3

    this.melodyBus = ctx.createGain()
    this.melodyBus.gain.value = 0
    this.bassBus = ctx.createGain()
    this.bassBus.gain.value = 0
    this.padBus = ctx.createGain()
    this.padBus.gain.value = 0
    this.percBus = ctx.createGain()
    this.percBus.gain.value = 0
    this.cueBus = ctx.createGain()
    this.cueBus.gain.value = 0.55

    this.melodyFilter.connect(this.melodyBus)
    this.melodyBus.connect(master)
    this.bassFilter.connect(this.bassBus)
    this.bassBus.connect(master)
    this.padFilter.connect(this.padBus)
    this.padBus.connect(master)
    this.percBus.connect(master)
    this.cueFilter.connect(this.cueBus)
    this.cueBus.connect(master)

    const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 2), ctx.sampleRate)
    const data = noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    this.noiseBuffer = noise

    this.beatInCycle = 0
    this.activeBpm = MODES[this.mode].bpm
    this.swing = MODES[this.mode].swing
  }

  private applyModeTargets(ramp: number): void {
    const ctx = this.ctx
    if (!ctx) return
    const cfg = MODES[this.mode]
    const at = ctx.currentTime + ramp
    this.melodyBus.gain.linearRampToValueAtTime(cfg.melody, at)
    this.bassBus.gain.linearRampToValueAtTime(cfg.bass, at)
    this.padBus.gain.linearRampToValueAtTime(cfg.pad, at)
    this.percBus.gain.linearRampToValueAtTime(cfg.perc, at)
    this.padFilter.frequency.linearRampToValueAtTime(cfg.padCutoff, at)
    this.activeBpm = cfg.bpm
    this.swing = cfg.swing
  }

  private scheduleLookahead(): void {
    const ctx = this.ctx
    if (!this.enabled || !ctx) {
      this.schedulerTimer = null
      return
    }
    while (this.nextNoteTime < ctx.currentTime + SCHEDULE_AHEAD) {
      this.scheduleBeat(this.beatInCycle, this.nextNoteTime)
      this.nextNoteTime += 60 / this.activeBpm
      this.beatInCycle = (this.beatInCycle + 1) % MELODY.length
    }
    this.schedulerTimer = window.setTimeout(() => this.scheduleLookahead(), LOOKAHEAD_MS)
  }

  private scheduleBeat(beat: number, time: number): void {
    const bar = Math.floor(beat / 3) % CHORDS.length
    const beatInBar = beat % 3
    const secPerBeat = 60 / this.activeBpm
    const step = MELODY[beat]
    if (step) {
      const length = MELODY[beat + 1] === null ? 1.85 : 0.97
      this.pluck(this.melodyFilter, noteFreq(...step), time, secPerBeat * length, 0.15, 'triangle', 0.012)
    }

    if (beatInBar === 0) {
      for (const [note, oct] of CHORDS[bar]) {
        this.pluck(this.padFilter, noteFreq(note, oct), time, secPerBeat * 3 * 0.9, 0.05, 'triangle', 0.25)
      }
      const [rNote, rOct] = BASS[bar].root
      this.pluck(this.bassFilter, noteFreq(rNote, rOct), time, secPerBeat * 0.85, 0.15, 'triangle', 0.008)
    } else if (beatInBar === 2) {
      const [fNote, fOct] = BASS[bar].fifth
      this.pluck(this.bassFilter, noteFreq(fNote, fOct), time, secPerBeat * 0.7, 0.12, 'triangle', 0.008)
    }

    const swingOffset = secPerBeat * (0.5 + this.swing * 0.18)
    this.noiseHit(this.percBus, time + swingOffset, 0.045, 0.05, 'bandpass', 7200, 1.4)

    // A tiny pickup grace note into the loop point, only when the room has some bustle to it.
    if (beat === 11 && (this.mode === 'lobby' || this.mode === 'rush')) {
      this.pluck(
        this.melodyFilter,
        noteFreq('D', 5),
        time + secPerBeat * 0.7,
        secPerBeat * 0.3,
        0.08,
        'triangle',
        0.006,
      )
    }
  }

  private scheduleAmbientLaugh(): void {
    if (!this.enabled || !this.ctx || this.mode !== 'film' || this.ambientTimer !== null) return
    const delay = 1500 + Math.random() * 2300
    this.ambientTimer = window.setTimeout(() => {
      this.ambientTimer = null
      const ctx = this.ctx
      if (this.enabled && ctx && this.mode === 'film' && ctx.state === 'running') {
        this.laughSwell(ctx.currentTime + 0.02)
      }
    }, delay)
  }

  private clearAmbientLaugh(): void {
    if (this.ambientTimer !== null) {
      window.clearTimeout(this.ambientTimer)
      this.ambientTimer = null
    }
  }

  // A whole room laughing through the wall: two soft muffled noise swells mixed into the same
  // pad bus the film score already sits on.
  private laughSwell(time: number): void {
    this.noiseHit(this.padBus, time, 1.6, 0.045, 'bandpass', 500, 1.1)
    this.noiseHit(this.padBus, time + 0.12, 1.3, 0.03, 'bandpass', 1400, 1.3)
  }

  // A short tone with a quick attack and an exponential-ish decay, shared by every melodic
  // voice (lead, pad, bass, chimes). `dur` is the whole note length including the attack.
  private pluck(
    destination: AudioNode,
    freqHz: number,
    time: number,
    dur: number,
    peak: number,
    type: OscillatorType,
    attack: number,
  ): void {
    const ctx = this.ctx
    if (!ctx) return
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.setValueAtTime(freqHz, time)
    const env = ctx.createGain()
    const release = Math.max(dur - attack, 0.03)
    env.gain.setValueAtTime(0, time)
    env.gain.linearRampToValueAtTime(peak, time + attack)
    env.gain.setTargetAtTime(0, time + attack, release / 2.5)
    osc.connect(env)
    env.connect(destination)
    osc.start(time)
    const stopAt = time + attack + release + 0.15
    osc.stop(stopAt)
    osc.onended = () => {
      osc.disconnect()
      env.disconnect()
    }
  }

  // A filtered burst from the shared noise buffer, used for brushes and every foley texture.
  private noiseHit(
    destination: AudioNode,
    time: number,
    dur: number,
    peak: number,
    filterType: BiquadFilterType,
    freqHz: number,
    q: number,
  ): void {
    const ctx = this.ctx
    if (!ctx || !this.noiseBuffer) return
    const src = ctx.createBufferSource()
    src.buffer = this.noiseBuffer
    const filt = ctx.createBiquadFilter()
    filt.type = filterType
    filt.frequency.value = freqHz
    filt.Q.value = q
    const env = ctx.createGain()
    const attack = Math.min(0.01, dur / 3)
    env.gain.setValueAtTime(0, time)
    env.gain.linearRampToValueAtTime(peak, time + attack)
    env.gain.setTargetAtTime(0, time + attack, dur / 2.5)
    src.connect(filt)
    filt.connect(env)
    env.connect(destination)
    src.start(time)
    const stopAt = time + dur + 0.2
    src.stop(stopAt)
    src.onended = () => {
      src.disconnect()
      filt.disconnect()
      env.disconnect()
    }
  }

  private cueTap(t: number): void {
    this.pluck(this.cueFilter, noteFreq('A', 5), t, 0.07, 0.1, 'sine', 0.004)
  }

  private cueTicket(t: number): void {
    this.noiseHit(this.cueFilter, t, 0.1, 0.09, 'highpass', 1500, 0.9)
    this.pluck(this.cueFilter, 115, t + 0.03, 0.09, 0.13, 'sine', 0.003)
  }

  private cueDoors(t: number): void {
    this.noiseHit(this.cueFilter, t, 0.55, 0.085, 'lowpass', 750, 0.7)
    this.pluck(this.cueFilter, 92, t + 0.34, 0.2, 0.15, 'sine', 0.012)
    this.pluck(this.cueFilter, noteFreq('D', 6), t + 0.36, 0.14, 0.045, 'triangle', 0.004)
  }

  private cueSnack(t: number): void {
    for (let i = 0; i < 4; i++) {
      const dt = i * 0.05 + Math.random() * 0.02
      this.noiseHit(this.cueFilter, t + dt, 0.035, 0.065, 'bandpass', 1700 + Math.random() * 900, 2.6)
    }
  }

  private cueProjector(t: number): void {
    const ctx = this.ctx
    if (!ctx) return
    const osc = ctx.createOscillator()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(68, t)
    osc.frequency.linearRampToValueAtTime(96, t + 0.55)
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(0.1, t + 0.1)
    env.gain.linearRampToValueAtTime(0.06, t + 0.45)
    env.gain.setTargetAtTime(0, t + 0.45, 0.2)
    osc.connect(env)
    env.connect(this.cueFilter)
    osc.start(t)
    osc.stop(t + 0.85)
    osc.onended = () => {
      osc.disconnect()
      env.disconnect()
    }
    for (let i = 0; i < 6; i++) {
      this.noiseHit(this.cueFilter, t + i * 0.09, 0.02, 0.03, 'bandpass', 2600, 4)
    }
  }

  private cueApplause(t: number): void {
    const hits = 26
    for (let i = 0; i < hits; i++) {
      const progress = i / hits
      const envelope = Math.sin(progress * Math.PI)
      const when = t + progress * 1.1 + Math.random() * 0.02
      this.noiseHit(this.cueFilter, when, 0.05, 0.05 * envelope, 'bandpass', 1600 + Math.random() * 1600, 1.8)
    }
  }

  private cueUpgrade(t: number): void {
    const notes: readonly Pitch[] = [
      ['G', 4],
      ['C', 5],
      ['E', 5],
    ]
    notes.forEach(([note, oct], i) => {
      this.pluck(this.cueFilter, noteFreq(note, oct), t + i * 0.08, 0.22, 0.12, 'triangle', 0.006)
    })
  }

  private cueWin(t: number): void {
    const arpeggio: readonly Pitch[] = [
      ['F', 4],
      ['A', 4],
      ['C', 5],
      ['F', 5],
    ]
    arpeggio.forEach(([note, oct], i) => {
      this.pluck(this.cueFilter, noteFreq(note, oct), t + i * 0.1, 0.3, 0.12, 'triangle', 0.006)
    })
    const chord: readonly Pitch[] = [
      ['F', 4],
      ['A', 4],
      ['C', 5],
    ]
    for (const [note, oct] of chord) {
      this.pluck(this.padFilter, noteFreq(note, oct), t + 0.42, 1.2, 0.05, 'triangle', 0.15)
    }
  }

  private cueLoss(t: number): void {
    const notes: readonly Pitch[] = [
      ['A', 4],
      ['F', 4],
      ['D', 4],
    ]
    notes.forEach(([note, oct], i) => {
      this.pluck(this.cueFilter, noteFreq(note, oct), t + i * 0.18, 0.5, 0.095, 'sine', 0.02)
    })
  }

  private cueReportCadence(t: number): void {
    const notes: readonly Pitch[] = [
      ['C', 5],
      ['E', 5],
      ['G', 5],
      ['C', 6],
    ]
    notes.forEach(([note, oct], i) => {
      this.pluck(this.cueFilter, noteFreq(note, oct), t + i * 0.1, 0.4, 0.13, 'triangle', 0.008)
    })
  }
}
