import type { Venue } from './route.ts'

type Song = { file: string; title: string; lead?: number }

/** The original loops have a quarter-second copy of the opposite end on each side. */
export const SONGS: Readonly<Record<Venue, readonly Song[]>> = {
  pier: [
    { file: 'pier-sunwheel', title: 'Sunwheel' },
    { file: 'pier-saltwater', title: 'Saltwater Slalom' },
    { file: 'pier', title: 'Boardwalk', lead: 0.25 },
  ],
  school: [
    { file: 'school-lantern', title: 'Lantern Relay' },
    { file: 'school-courtyard', title: 'Courtyard Comet' },
    { file: 'school', title: 'School Festival', lead: 0.25 },
  ],
  aquarium: [
    { file: 'aquarium-prism', title: 'Prism Current' },
    { file: 'aquarium-moonpool', title: 'Moonpool Arcade' },
    { file: 'aquarium', title: 'Aquarium', lead: 0.25 },
  ],
  brooklyn: [
    { file: 'brooklyn-viaduct', title: 'Viaduct Shift' },
    { file: 'brooklyn-painted', title: 'Painted Steel' },
    { file: 'brooklyn', title: 'Brooklyn', lead: 0.25 },
  ],
}

/** Leave the sounds of the skating in front of the music. */
const LOUDNESS = 0.3
const PREPARE = 6
const OVERLAP = 0.8

type Tune = { source: AudioBufferSourceNode; gain: GainNode; end: number }
type Incoming = { song: Song; controller: AbortController; buffer?: AudioBuffer | null }

export class Music {
  private readonly audio?: AudioContext
  private readonly volume?: GainNode
  private readonly announce: (venue: Venue, title: string, position: string) => void
  private readonly cursor = new Map<Venue, number>()
  private venue?: Venue
  private tune?: Tune
  private incoming?: Incoming
  private failures = 0
  private level = 0

  constructor(audio: AudioContext | undefined, announce: (venue: Venue, title: string, position: string) => void) {
    this.audio = audio
    this.announce = announce
    if (!audio) return
    this.volume = audio.createGain()
    this.volume.gain.value = 0
    this.volume.connect(audio.destination)
  }

  /** Leave the current song playing until its replacement is ready. */
  skip(): void {
    if (this.tune) this.tune.end = 0
    this.failures = 0
  }

  /** A tunnel gives the next place priority over another song for this one. */
  follow(venue: Venue, share: number, next?: Venue): void {
    const audio = this.audio
    if (!audio || audio.state !== 'running') return
    if (!share) return this.hush()
    const now = audio.currentTime
    if (this.level !== share) {
      this.level = share
      this.volume!.gain.setTargetAtTime(share * LOUDNESS, now, 0.18)
    }
    if (venue !== this.venue) {
      this.fade(now)
      this.venue = venue
      this.failures = 0
    }
    const left = this.tune ? this.tune.end - now : 0
    if (this.tune && !next && left > PREPARE) return
    const place = this.tune && next ? next : venue
    const list = SONGS[place]
    if (place === venue && this.failures >= list.length) return
    // Start with one of the new tracks. Every subsequent visit picks up at the next song.
    if (!this.cursor.has(place)) this.cursor.set(place, Math.floor(Math.random() * (list.length - 1)))
    const index = this.cursor.get(place)!, song = list[index]
    if (this.incoming?.song !== song) {
      this.incoming?.controller.abort()
      const request = this.incoming = { song, controller: new AbortController() }
      void download(audio, request)
      return
    }
    const { buffer } = this.incoming
    if (buffer === undefined || place !== venue || left > OVERLAP) return
    this.incoming = undefined
    this.cursor.set(place, (index + 1) % list.length)
    if (!buffer) {
      this.failures++
      return
    }
    this.failures = 0
    this.fade(now)
    const source = audio.createBufferSource(), gain = audio.createGain()
    const lead = song.lead ?? 0
    source.buffer = buffer
    // On a slow connection, keep the music going rather than falling silent at the end.
    source.loop = true
    source.loopStart = lead
    source.loopEnd = buffer.duration - lead
    gain.gain.value = 0
    gain.gain.setTargetAtTime(1, now, 0.12)
    source.connect(gain).connect(this.volume!)
    source.start(now, lead)
    this.tune = { source, gain, end: now + buffer.duration - 2 * lead }
    this.announce(venue, song.title, `${index + 1}/${list.length}`)
  }

  /** The same volume control silences both sides of a crossfade. */
  hush(): void {
    if (!this.level) return
    this.level = 0
    this.volume!.gain.setTargetAtTime(0, this.audio!.currentTime, 0.03)
  }

  private fade(now: number): void {
    if (!this.tune) return
    this.tune.gain.gain.setTargetAtTime(0, now, 0.14)
    this.tune.source.stop(now + OVERLAP)
    this.tune = undefined
  }
}

/** Only the playing and incoming songs need decoded buffers, even after many laps. */
async function download(audio: AudioContext, request: Incoming): Promise<void> {
  const { signal } = request.controller
  try {
    const url = new URL(`./assets/music/${request.song.file}.mp3`, import.meta.url)
    const reply = await fetch(url, { signal })
    if (!reply.ok) throw new Error(`${request.song.title}: ${reply.status}`)
    const bytes = await reply.arrayBuffer()
    if (!signal.aborted) request.buffer = await audio.decodeAudioData(bytes)
  } catch (error) {
    if (signal.aborted) return
    console.warn('This music did not load', error)
    request.buffer = null
  }
}
