import type { Venue } from './route.ts'

const FILES = import.meta.glob<string>('./assets/music/*.mp3', { eager: true, query: '?url', import: 'default' })
/** Seconds from the start of a file to its loop. What lies around the loop repeats it, so the delay that a decoder adds is not heard. */
const LEAD = 0.25
/** Length of each loop in seconds. */
const LOOPS: Readonly<Record<Venue, number>> = { pier: 38.713271, school: 36.366917, aquarium: 39.082563, brooklyn: 41.739138 }
/** Under the sounds of the skating, which tell the player what happens. */
const LOUDNESS = 0.3
/** Seconds until a change of loudness is mostly done. */
const SWELL = 0.25
/** Seconds after which a tune that fades out cannot be heard any more. */
const GONE = 1.5

type Tune = { source: AudioBufferSourceNode; gain: GainNode }

/** One tune for every place. */
export class Music {
  private readonly audio?: AudioContext
  private readonly loaded = new Map<Venue, Promise<AudioBuffer | null>>()
  private venue: Venue | null = null
  private tune: Tune | null = null
  private level = 0

  constructor(audio?: AudioContext) {
    this.audio = audio
  }

  /** Call it in every frame. `share` is how loud, from 0 to 1. `next` is a place that comes soon, so that its tune is there in time. */
  follow(venue: Venue, share: number, next?: Venue): void {
    // Nothing is downloaded before the player allows sound.
    if (!this.audio || this.audio.state !== 'running') return
    if (share > 0) {
      if (venue !== this.venue) this.change(this.audio, venue)
      if (next) void this.load(this.audio, next)
    }
    if (share === this.level) return
    this.level = share
    this.tune?.gain.gain.setTargetAtTime(share * LOUDNESS, this.audio.currentTime, SWELL)
  }

  /** The tune falls silent and goes on from there later. */
  hush(): void {
    this.level = 0
    if (this.audio) this.tune?.gain.gain.setTargetAtTime(0, this.audio.currentTime, SWELL / 3)
  }

  private change(audio: AudioContext, venue: Venue): void {
    this.tune?.gain.gain.setTargetAtTime(0, audio.currentTime, SWELL)
    this.tune?.source.stop(audio.currentTime + GONE)
    this.tune = null
    this.venue = venue
    // Unpacked, a tune takes 15 MB, too much to keep them all on a phone.
    for (const place of this.loaded.keys()) if (place !== venue) this.loaded.delete(place)
    void this.load(audio, venue).then(buffer => {
      if (buffer && this.venue === venue && !this.tune) this.start(audio, buffer, LOOPS[venue])
    })
  }

  private start(audio: AudioContext, buffer: AudioBuffer, length: number): void {
    const source = audio.createBufferSource(), gain = audio.createGain()
    source.buffer = buffer
    source.loop = true
    source.loopStart = LEAD
    source.loopEnd = LEAD + length
    gain.gain.value = 0
    gain.gain.setTargetAtTime(this.level * LOUDNESS, audio.currentTime, SWELL)
    source.connect(gain).connect(audio.destination)
    source.start(0, LEAD)
    this.tune = { source, gain }
  }

  private load(audio: AudioContext, venue: Venue): Promise<AudioBuffer | null> {
    const known = this.loaded.get(venue)
    if (known) return known
    const buffer = download(audio, venue).catch((error: unknown) => {
      // The game goes on without music, and the next visit to the place tries again.
      console.warn('This music did not load', error)
      return null
    })
    this.loaded.set(venue, buffer)
    return buffer
  }
}

async function download(audio: AudioContext, venue: Venue): Promise<AudioBuffer> {
  const reply = await fetch(FILES[`./assets/music/${venue}.mp3`])
  if (!reply.ok) throw new Error(`${venue}: ${reply.status}`)
  return audio.decodeAudioData(await reply.arrayBuffer())
}
