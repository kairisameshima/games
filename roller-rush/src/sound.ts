import type { Venue } from './route.ts'
import type { Cue } from './run.ts'
import type { Ride } from './ride.ts'

/** Start and duration in seconds in foley.mp3. The loops have matching audio either side of the seam. */
const HITS = {
  skate: [0.075011, 0.277007], tail: [0.427029, 0.208005], trucks: [0.710045, 0.248005], sneakers: [1.033061, 0.282993],
  grind: [1.391066, 0.276009], cut: [1.742086, 0.215011], vault: [2.032109, 0.183991], boing: [2.291111, 0.511995],
  glass: [2.878118, 0.55], slam: [3.503129, 0.35], bail: [3.928141, 0.932993], launch: [4.936145, 0.45],
  burst: [5.461156, 1.05], shield: [6.586168, 0.8], save: [7.461179, 0.72], star: [8.25619, 0.386009],
  combo: [8.717211, 0.592993], freeze: [9.385215, 1.174989], arrival: [10.635215, 1.48],
  swatch: [12.190227, 0.485011], button: [12.750249, 0.17], road: [12.995261, 0.172018],
  boards: [13.24229, 0.21], tiles: [13.527302, 0.215011], rail: [13.817324, 0.18],
} as const
const LOOPS = {
  wheels: [14.132336, 1.955011], deck: [16.282358, 1.48], steel: [17.95737, 2.199909],
  pier: [20.35229, 7.25], school: [27.797302, 5.94], aquarium: [33.932313, 7.45], brooklyn: [41.577324, 7.23],
} as const
type Hit = keyof typeof HITS
type Loop = { name: keyof typeof LOOPS; source: AudioBufferSourceNode; gain: GainNode }
const LANDING: Record<Ride, Hit> = { skates: 'skate', board: 'trucks', parkour: 'sneakers' }
const STEPS: Record<Venue | 'wall' | 'rail', Hit> = { pier: 'road', school: 'boards', aquarium: 'tiles', brooklyn: 'road', wall: 'vault', rail: 'rail' }
const CONTACT: Partial<Record<Cue, Hit>> = {
  flip: 'cut', hop: 'cut', grind: 'grind', ride: 'vault', launch: 'launch', bounce: 'boing', slam: 'slam',
  smash: 'glass', mega: 'burst', loop: 'burst', helix: 'burst', corkscrew: 'burst', crash: 'bail', shield: 'shield', save: 'save',
}
/** A little pitch movement for the big changes of direction. */
const TONES: Partial<Record<Cue, readonly [from: number, to: number]>> = {
  pop: [190, 470], flip: [380, 850], hop: [330, 990], launch: [160, 850], mega: [90, 1180], loop: [140, 720], helix: [520, 210], corkscrew: [240, 640],
}
const ECHO = { level: 0.42, delay: 0.085, again: 0.46 }
/** How loud a note is that the game makes itself. */
const NOTE = 0.085
/** How loud a star is, as a share of its full sound. In a row each one has `fade` of the one before, down to `least`, and a pause of this many seconds ends the row. */
const STAR = { first: 0.6, fade: 0.9, least: 0.3, pause: 0.5 }
/** Steps of the scale that well-timed tricks climb, in semitones. It never sounds wrong, wherever a row of them stops. */
const SCALE = [0, 2, 4, 7, 9]
/** The note for a trick at the right moment, one step up the scale for every one in a `row`. The row is 0 if she hit something in the same instant, and the trick counts as its first. */
export function bellNote(row: number): number {
  const step = Math.min(Math.max(row, 1) - 1, 14)
  return 784 * 2 ** ((SCALE[step % SCALE.length] + 12 * Math.floor(step / SCALE.length)) / 12)
}

export class Sounds {
  ride: Ride = 'skates'
  /** The music shares the context opened by the player's first tap. */
  readonly context?: AudioContext
  private opened = false
  private off = false
  private master?: GainNode
  private out?: GainNode
  private echo?: GainNode
  private bank?: AudioBuffer
  private requested = false
  private air?: Loop
  private rolling?: Loop
  /** How many stars came before the last one in its row, and when that one was. */
  private starRow = 0
  private starAt = -Infinity

  constructor() {
    if (!window.AudioContext) return
    const audio = this.context = new AudioContext()
    const master = this.master = audio.createGain(), out = this.out = audio.createGain()
    const echo = this.echo = audio.createGain(), delay = audio.createDelay(), again = audio.createGain()
    out.connect(master).connect(audio.destination)
    echo.gain.value = 0
    delay.delayTime.value = ECHO.delay
    again.gain.value = ECHO.again
    out.connect(echo).connect(delay).connect(master)
    delay.connect(again).connect(delay)
  }

  get muted(): boolean { return this.off }

  set muted(off: boolean) {
    this.off = off
    // Silence the tails of effects already playing, including the tunnel return.
    if (this.master) this.master.gain.setTargetAtTime(off ? 0 : 1, this.context!.currentTime, 0.01)
  }

  get audible(): boolean { return this.opened && !this.off }

  unlock(): void {
    if (this.muted || !this.context) return
    this.opened = true
    if (this.context.state !== 'running') void this.context.resume()
  }

  /** A single mono bank, fetched only once the game is on screen and the player has enabled sound. */
  private async load(audio: AudioContext): Promise<void> {
    this.requested = true
    try {
      const reply = await fetch(new URL('./assets/foley.mp3', import.meta.url))
      if (!reply.ok) throw new Error(`foley: ${reply.status}`)
      this.bank = await audio.decodeAudioData(await reply.arrayBuffer())
    } catch (error) {
      console.warn('The sound effects did not load', error)
    }
  }

  /** A hit belongs to this instant. Never replay one later when the download finishes. */
  private hit(name: Hit, pitch = 1, delay = 0, level = 1): boolean {
    if (!this.bank || !this.audible) return false
    const audio = this.context!, source = audio.createBufferSource(), gain = audio.createGain()
    const [offset, duration] = HITS[name]
    source.buffer = this.bank
    source.playbackRate.value = pitch
    gain.gain.value = level
    source.connect(gain).connect(this.out!)
    source.start(audio.currentTime + delay, offset, duration)
    return true
  }

  private loop(previous: Loop | undefined, name: keyof typeof LOOPS | null, fade: number): Loop | undefined {
    if (previous?.name === name) return previous
    const audio = this.context!, now = audio.currentTime
    if (previous) {
      previous.gain.gain.setTargetAtTime(0, now, fade)
      previous.source.stop(now + 6 * fade)
    }
    if (!name) return
    const [offset, duration] = LOOPS[name]
    const source = audio.createBufferSource(), gain = audio.createGain()
    source.buffer = this.bank!
    source.loop = true
    source.loopStart = offset
    source.loopEnd = offset + duration
    gain.gain.value = 0
    source.connect(gain).connect(this.out!)
    source.start(now, offset)
    return { name, source, gain }
  }

  /** The sound of the place around her, or silence if there is none. */
  surround(venue: Venue | null, tunnel: boolean): void {
    const audio = this.context
    if (!audio || !this.opened) return
    if (!this.audible) venue = null
    const now = audio.currentTime
    this.echo!.gain.setTargetAtTime(tunnel && venue ? ECHO.level : 0, now, 0.12)
    if (!this.bank) {
      if (venue && !this.requested && audio.state === 'running') void this.load(audio)
      return
    }
    this.air = this.loop(this.air, venue, venue ? 0.24 : 0.025)
    this.air?.gain.gain.setTargetAtTime(tunnel ? 0.35 : 1, now, 0.22)
  }

  /** Bearing speed follows the run, including slow motion. A slide drags rather than rolls. */
  roll(speed: number, grind: boolean, slide: boolean): void {
    if (!this.bank) return
    const name = !speed || !this.audible ? null : grind || slide ? 'steel' : this.ride === 'board' ? 'deck' : 'wheels'
    this.rolling = this.loop(this.rolling, name, 0.023)
    if (!this.rolling) return
    const now = this.context!.currentTime, rate = Math.min(1.7, 0.52 + speed / 1050)
    this.rolling.source.playbackRate.setTargetAtTime(slide ? rate * 0.62 : rate, now, 0.05)
    this.rolling.gain.gain.setTargetAtTime(slide ? 0.55 : Math.min(1, speed / 385), now, 0.023)
  }

  step(on: 'rail' | 'wall' | Venue): void {
    const vary = 0.92 + Math.random() * 0.16
    if (!this.hit(STEPS[on], vary)) this.drum(155 * vary, 75, 0.07, 0, 0.08)
  }

  /** Counts keep the musical feedback in sync with stars, combo stages and timing streaks. */
  play(cue: Cue, count: number): void {
    if (!this.audible || (cue === 'grind' && this.ride === 'parkour')) return
    if (cue === 'pop' && this.ride === 'board' && this.hit('tail')) return
    const contact = cue === 'land' ? LANDING[this.ride] : CONTACT[cue]
    const struck = contact && this.hit(contact, 0.96 + Math.random() * 0.08)
    const tone = TONES[cue]
    if (tone) this.note(tone[0], tone[1], 0, 0.23, struck ? 0.04 : NOTE)
    // Keep the timing of impacts and pickups audible even on a slow first download.
    else if (contact && !struck) this.drum(190, 65, cue === 'crash' ? 0.43 : 0.14)
    else if (cue === 'star') this.star(count)
    else if (cue === 'combo') {
      this.hit('combo')
      this.sparkle(count)
    } else if (cue === 'faster') {
      this.hit('burst', 1.2)
      this.rush()
    } else if (cue === 'perfect' || cue === 'good') this.bell(count, cue === 'perfect')
    else if (cue === 'edge') this.note(990, 1480, 0.03, 0.16)
    else if (cue === 'miss') this.note(196, 147, 0, 0.13)
    else if (cue === 'arrive') {
      this.hit('arrival')
      this.arrive()
    }
  }

  /** There are more than a hundred a minute, so they stay behind everything else. */
  private star(count: number): void {
    const now = this.context!.currentTime, pitch = 955 + (count % 5) * 105
    this.starRow = now - this.starAt > STAR.pause ? 0 : this.starRow + 1
    this.starAt = now
    const level = Math.max(STAR.least, STAR.first * STAR.fade ** this.starRow)
    if (!this.hit('star', pitch / 1165, 0, level)) this.note(pitch, pitch * 1.35, 0, 0.23, NOTE * level)
  }

  private drum(struck: number, rings: number, duration: number, delay = 0, level = 0.5): void {
    const audio = this.context
    if (!audio || !this.audible) return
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
    this.hit('freeze')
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
    if (!this.hit('button')) this.note(720, 980, 0, 0.07)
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
    if (!this.hit('swatch', 1, 0.08)) this.note(320, 1250, 0.18, 0.26)
  }

  private note(from: number, to: number, delay: number, duration: number, level = NOTE): void {
    const audio = this.context
    if (!audio || !this.audible) return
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
