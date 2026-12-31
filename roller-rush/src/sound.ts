import type { Venue } from './route.ts'
import type { Cue } from './run.ts'
import type { Ride } from './ride.ts'

/** Tones that glide from one pitch to another, in hertz. */
const TONES: Partial<Record<Cue, readonly [from: number, to: number]>> = {
  pop: [190, 470], flip: [380, 850], launch: [160, 850], shield: [650, 1840], save: [1120, 122], hop: [330, 990], ride: [150, 620], bounce: [210, 980], slam: [120, 1240], mega: [90, 1180], loop: [140, 720], helix: [520, 210], corkscrew: [240, 640],
}
/** Noise through a filter that closes: how bright it starts, and how many seconds it takes. */
const HITS: Partial<Record<Cue, readonly [brightness: number, duration: number]>> = {
  crash: [990, 0.41], land: [990, 0.11], grind: [3600, 0.23], ride: [2100, 0.34], smash: [3100, 0.3], mega: [2600, 0.6], loop: [2200, 0.8], helix: [1900, 0.7], corkscrew: [2050, 0.75], slam: [1400, 0.3],
}
/** Something with a skin or a body that is struck: its pitch at the stroke and after it, and how many seconds it rings. */
const DRUMS: Partial<Record<Cue, readonly [struck: number, rings: number, duration: number]>> = {
  bounce: [185, 66, 0.5], slam: [150, 46, 0.8], smash: [310, 95, 0.16],
}
/** What a place sounds like from afar: noise around a pitch, in how wide a band, how loud, and how much and how often it swells. */
const AIRS: Readonly<Record<Venue, { pitch: number; focus: number; level: number; swell: number; rate: number }>> = {
  // Surf, a crowd, the hum of deep water, and traffic.
  pier: { pitch: 430, focus: 0.5, level: 0.055, swell: 0.75, rate: 0.13 },
  school: { pitch: 640, focus: 1.4, level: 0.05, swell: 0.3, rate: 0.7 },
  aquarium: { pitch: 120, focus: 1.1, level: 0.2, swell: 0.35, rate: 0.19 },
  brooklyn: { pitch: 230, focus: 0.6, level: 0.085, swell: 0.45, rate: 0.21 },
}
/** Beats of the drum at the festival, in seconds, and how long until they start over. */
const TAIKO = [0, 0.42, 0.84, 1.05, 1.26, 2.1, 2.31, 2.52]
const TAIKO_BAR = 5.2
/** Average seconds between two groups of bubbles. */
const BUBBLES = 1.7
/** Average seconds between two cars that honk, and the two tones of a horn in hertz. */
const HONKS = 7
const HORN = [370, 466] as const
/** How much of every sound comes back in a tunnel, after how many seconds, and how much of that again. */
const ECHO = { level: 0.42, delay: 0.085, again: 0.46 }
const TONE_TIME = 0.23
const SHIELD_TIME = 0.58
/** A step on foot: the pitch and level of the thump, and how loud and bright the sole is on it. */
const STEPS = {
  road: { thump: 128, level: 0.08, grain: 0.09, bright: 900 },
  // Hollow below.
  boards: { thump: 164, level: 0.1, grain: 0.07, bright: 620 },
  tiles: { thump: 150, level: 0.065, grain: 0.09, bright: 2000 },
  wall: { thump: 190, level: 0.09, grain: 0.08, bright: 1300 },
  rail: { thump: 240, level: 0.05, grain: 0.05, bright: 2600 },
} as const
/** What the track is made of. */
const FLOORS: Readonly<Record<Venue, keyof typeof STEPS>> = { pier: 'road', school: 'boards', aquarium: 'tiles', brooklyn: 'road' }
/** Steps of the scale that well-timed tricks climb, in semitones. It never sounds wrong, wherever a row of them stops. */
const SCALE = [0, 2, 4, 7, 9]
/** The note for a trick at the right moment, one step up the scale for every one in a `row`. The row is 0 if she hit something in the same instant, and the trick counts as its first. */
export function bellNote(row: number): number {
  const step = Math.min(Math.max(row, 1) - 1, 14)
  return 784 * 2 ** ((SCALE[step % SCALE.length] + 12 * Math.floor(step / SCALE.length)) / 12)
}

export class Sounds {
  muted = false
  /** What she rides: lower and rougher wheels, and a wooden knock instead of a tone for the pop of a jump. */
  ride: Ride = 'skates'
  /** The music plays through the same one, because it is the one that the player's first tap opens. */
  readonly context?: AudioContext
  private wheels?: GainNode
  private rumble?: BiquadFilterNode
  private buffer?: AudioBuffer
  /** Everything goes through here, and in a tunnel some of it comes back. */
  private out?: GainNode
  private echo?: GainNode
  private air?: { filter: BiquadFilterNode; gain: GainNode }
  /** Time at which the next accent of a place is due. */
  private accent = 0
  private adjusted = 0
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
    const out = this.out = audio.createGain(), echo = this.echo = audio.createGain(), delay = audio.createDelay(), again = audio.createGain()
    out.connect(audio.destination)
    echo.gain.value = 0
    delay.delayTime.value = ECHO.delay
    again.gain.value = ECHO.again
    out.connect(echo).connect(delay).connect(audio.destination)
    delay.connect(again).connect(delay)
    const air = this.air = { filter: audio.createBiquadFilter(), gain: audio.createGain() }
    air.filter.type = 'bandpass'
    air.gain.gain.value = 0
    noise.connect(this.rumble).connect(this.wheels).connect(out)
    noise.connect(air.filter).connect(air.gain).connect(out)
  }

  /** Browsers only let a page make sound after a click, a tap or a key. Phones also stop it for a call or a trip to another app. */
  unlock(): void {
    if (this.muted || !this.context || this.context.state === 'running') return
    this.noise?.start()
    this.noise = undefined
    void this.context.resume()
  }

  /** The sound of the place around her, or silence if there is none. Call it in every frame. */
  surround(venue: Venue | null, tunnel: boolean): void {
    const { context: audio, air, echo } = this
    if (!audio || !air || !echo) return
    const now = audio.currentTime, silent = venue === null || this.muted
    echo.gain.setTargetAtTime(tunnel && !silent ? ECHO.level : 0, now, 0.12)
    if (silent) {
      air.gain.gain.setTargetAtTime(0, now, 0.08)
      return
    }
    // Ten times a second is as good as in every frame, and leaves the browser fewer changes to keep track of.
    if (now < this.adjusted) return
    this.adjusted = now + 0.1
    const { pitch, focus, level, swell, rate } = AIRS[venue]
    const wave = 1 - swell * (0.5 + 0.3 * Math.sin(now * rate * Math.PI * 2) + 0.2 * Math.sin(now * rate * 14.7))
    air.filter.frequency.setTargetAtTime(pitch, now, 0.3)
    air.filter.Q.setTargetAtTime(focus, now, 0.3)
    air.gain.gain.setTargetAtTime(level * wave * (tunnel ? 0.35 : 1), now, 0.25)
    if (now < this.accent) return
    if (venue === 'school') {
      this.accent = now + TAIKO_BAR
      if (!tunnel) for (const [i, beat] of TAIKO.entries()) this.drum(i % 3 ? 118 : 142, 58, 0.34, beat, 0.075)
    } else if (venue === 'aquarium') {
      this.accent = now + BUBBLES * (0.4 + Math.random() * 1.2)
      for (let i = 0; i < 4; i++) this.note(260 + Math.random() * 300, 700 + Math.random() * 500, i * 0.07 + Math.random() * 0.05, 0.08, 0.014)
    } else if (venue === 'brooklyn') {
      this.accent = now + HONKS * (0.4 + Math.random() * 1.2)
      const pitch = 0.9 + Math.random() * 0.25, twice = Math.random() < 0.5
      if (!tunnel) for (const tone of HORN) for (const delay of twice ? [0, 0.17] : [0]) this.note(tone * pitch, tone * pitch, delay, twice ? 0.12 : 0.34, 0.011)
    }
  }

  roll(speed: number, grind: boolean, slide: boolean): void {
    if (!this.context || !this.wheels || !this.rumble) return
    const now = this.context.currentTime, board = this.ride === 'board'
    const level = !speed || this.muted ? 0 : grind ? 0.19 : slide ? 0.094 : board ? 0.068 : 0.044
    this.wheels.gain.setTargetAtTime(level, now, 0.027)
    this.rumble.frequency.setTargetAtTime(grind ? 2550 : slide ? 1250 : speed * (board ? 0.4 : 0.73), now, 0.05)
    this.rumble.Q.setTargetAtTime(board ? 0.55 : 1, now, 0.15)
  }

  /** One step in sneakers, on a rail, on a wall, or on the track of a place. No two sound quite the same. */
  step(on: 'rail' | 'wall' | Venue): void {
    const audio = this.context
    if (!audio || this.muted) return
    const { thump, level, grain, bright } = STEPS[on === 'rail' || on === 'wall' ? on : FLOORS[on]], now = audio.currentTime, vary = 0.92 + Math.random() * 0.16
    this.drum(thump * vary, thump * 0.45, 0.07, 0, level)
    const noise = audio.createBufferSource(), filter = audio.createBiquadFilter(), gain = audio.createGain()
    noise.buffer = this.buffer!
    filter.type = 'bandpass'
    filter.frequency.value = bright * vary
    filter.Q.value = 1.1
    gain.gain.setValueAtTime(grain, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05)
    noise.connect(filter).connect(gain).connect(this.out!)
    noise.start(now, Math.random() * 0.5, 0.05)
    // A rail rings.
    if (on === 'rail') this.note(1480 * vary, 1460 * vary, 0, 0.11, 0.016)
  }

  /** A wooden knock: the pop of an ollie, a low thump with a short grain of a click on top. */
  private wood(): void {
    const audio = this.context
    if (!audio || this.muted) return
    const now = audio.currentTime, thump = audio.createGain(), osc = audio.createOscillator()
    thump.gain.setValueAtTime(0.0001, now)
    thump.gain.exponentialRampToValueAtTime(0.5, now + 0.004)
    thump.gain.exponentialRampToValueAtTime(0.0001, now + 0.09)
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(230, now)
    osc.frequency.exponentialRampToValueAtTime(85, now + 0.08)
    osc.connect(thump).connect(this.out!)
    osc.start(now)
    osc.stop(now + 0.1)
    const click = audio.createBufferSource(), filter = audio.createBiquadFilter(), clickGain = audio.createGain()
    click.buffer = this.buffer!
    filter.type = 'bandpass'
    filter.frequency.value = 1500
    filter.Q.value = 2
    clickGain.gain.setValueAtTime(0.32, now)
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03)
    click.connect(filter).connect(clickGain).connect(this.out!)
    click.start(now, 0, 0.03)
  }

  /** `count` raises the pitch: stars so far, the stage of the combo, or how many tricks in a row were timed well. */
  play(cue: Cue, count: number): void {
    const tone = TONES[cue], hit = HITS[cue], drum = DRUMS[cue]
    if (cue === 'pop' && this.ride === 'board') this.wood()
    else if (tone) this.note(tone[0], tone[1], 0, cue === 'shield' ? SHIELD_TIME : TONE_TIME)
    if (hit && !(cue === 'grind' && this.ride === 'parkour')) this.hit(hit[0], hit[1])
    if (drum) this.drum(drum[0], drum[1], drum[2])
    if (cue === 'star') {
      const pitch = 955 + (count % 5) * 105
      this.note(pitch, pitch * 1.35, 0, TONE_TIME)
    } else if (cue === 'combo') this.sparkle(count)
    else if (cue === 'faster') this.rush()
    else if (cue === 'perfect' || cue === 'good') this.bell(count, cue === 'perfect')
    else if (cue === 'edge') this.note(990, 1480, 0.03, 0.16)
    else if (cue === 'miss') this.note(196, 147, 0, 0.13)
    else if (cue === 'arrive') this.arrive()
  }

  private hit(brightness: number, duration: number): void {
    const audio = this.context
    if (!audio || this.muted) return
    const now = audio.currentTime, gain = audio.createGain(), filter = audio.createBiquadFilter(), noise = audio.createBufferSource()
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.45, now + 0.008)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    filter.frequency.setValueAtTime(brightness, now)
    filter.frequency.exponentialRampToValueAtTime(86, now + duration)
    noise.buffer = this.buffer!
    noise.connect(filter).connect(gain).connect(this.out!)
    noise.start(now, 0, duration)
  }

  private drum(struck: number, rings: number, duration: number, delay = 0, level = 0.5): void {
    const audio = this.context
    if (!audio || this.muted) return
    const now = audio.currentTime + delay, gain = audio.createGain(), skin = audio.createOscillator()
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(level, now + 0.006)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)
    skin.frequency.setValueAtTime(struck, now)
    skin.frequency.exponentialRampToValueAtTime(rings, now + 0.09)
    skin.connect(gain).connect(this.out!)
    skin.start(now)
    skin.stop(now + duration)
  }

  /** A trick at the right moment. */
  private bell(row: number, perfect: boolean): void {
    const root = bellNote(row)
    this.note(root, root, 0, perfect ? 0.5 : 0.22)
    if (perfect) this.note(root * 1.5, root * 1.5, 0.05, 0.6)
  }

  /** Out of the tunnel and into a new place. */
  private arrive(): void {
    for (const [i, frequency] of [392, 523, 659, 784, 1047].entries()) this.note(frequency, frequency, i * 0.07, i === 4 ? 0.9 : 0.24)
  }

  /** Four rising notes, for an outfit that was just unlocked. */
  fanfare(): void {
    for (const [i, frequency] of [523, 659, 784, 1047].entries()) this.note(frequency, frequency, i * 0.095, i === 3 ? 0.55 : 0.2)
  }

  /** Time stops with a long fall in pitch, and goes on `after` seconds later with a blow. */
  ultimate(after: number): void {
    this.note(1400, 70, 0, 0.9, 0.14)
    this.hit(5200, 0.8)
    for (const [i, step] of [0, 7, 12, 16, 19, 24].entries()) this.note(294 * 2 ** (step / 12), 294 * 2 ** (step / 12), 0.45 + i * 0.22, 0.9, 0.05)
    this.drum(150, 46, 0.8, after)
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

  /** A number that has never been as high. */
  ding(): void {
    this.note(1175, 1175, 0, 0.1)
    this.note(1568, 1568, 0.08, 0.26)
  }

  /** One beat before the run goes on, or the last one. */
  beat(last: boolean): void {
    this.note(last ? 880 : 440, last ? 880 : 440, 0, last ? 0.34 : 0.14)
  }

  /** For the twirl in which she changes clothes. */
  swish(): void {
    this.note(320, 1250, 0.18, 0.26)
  }

  private note(from: number, to: number, delay: number, duration: number, level = 0.085): void {
    const audio = this.context
    if (!audio || this.muted) return
    const start = audio.currentTime + delay
    const gain = audio.createGain()
    gain.gain.setValueAtTime(0.0001, start)
    gain.gain.exponentialRampToValueAtTime(level, start + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
    const tone = audio.createOscillator()
    tone.type = 'triangle'
    tone.frequency.setValueAtTime(from, start)
    tone.frequency.exponentialRampToValueAtTime(to, start + duration)
    tone.connect(gain).connect(this.out!)
    tone.start(start)
    tone.stop(start + duration)
  }
}
