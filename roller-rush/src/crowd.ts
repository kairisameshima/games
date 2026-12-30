import * as T from 'three'
import { Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import { seeded } from './course.ts'

/** Who can be there, by what they do. All are names of models. */
export type Cast = { standing: readonly string[]; chatting: readonly string[]; sitting: readonly string[]; walking: readonly string[]; leaning: string }

export const VISITORS: Cast = {
  standing: ['person_stand_a', 'person_stand_b', 'person_cheer', 'person_stand_c', 'person_stand_d', 'person_clap', 'person_stand_e'],
  chatting: ['person_stand_a', 'person_stand_c', 'person_stand_e'],
  sitting: ['person_sit_a', 'person_sit_b', 'person_sit_c'],
  walking: ['person_walk_a', 'person_walk_b', 'person_walk_c', 'person_walk_d', 'person_walk_e'],
  leaning: 'person_lean',
}

/** The students of the culture festival and their guests, three of them in costume. */
export const STUDENTS: Cast = {
  standing: [
    'student_stand_a', 'student_stand_b', 'student_cheer', 'student_stand_c', 'student_stand_d', 'student_clap', 'student_stand_e', 'mascot_fox', 'mascot_daruma', 'mascot_ghost',
  ],
  chatting: ['student_stand_a', 'student_stand_c', 'student_stand_d'],
  sitting: ['student_sit_a', 'student_sit_b'],
  walking: ['student_walk_a', 'student_walk_b', 'student_walk_c', 'student_walk_d', 'student_walk_e'],
  leaning: 'student_lean',
}

const LIMIT = 48
const WALK_SPEED = 1.2
const UP = new T.Vector3(0, 1, 0)

/** One endless column of strollers each way. A place in the column always holds the same person, so nobody pops in or out. */
// The columns run between the palms at the edge and the knees of whoever sits on the benches.
const COLUMNS = [{ direction: 1, across: 6.7 }, { direction: -1, across: 7.85 }] as const
const SPACING = 15
const PRESENCE = 0.72
const COUPLES = 0.35
/** Hue turns for clothes. Zero keeps the colours the artist chose. */
const DYES = [0, 0, 0.1, 0.32, 0.5, 0.62, 0.85]

/** Onlookers and strollers on the promenade. Their bodies move in the shader, only the strollers change place. */
export class Crowd {
  readonly root = new T.Group()
  private readonly floor: number
  private readonly cast: Cast
  private readonly shift: number
  /** Everyone who stays put. */
  private readonly settled: readonly string[]
  private readonly stamps = new Map<string, Stamp>()
  private readonly dye = new T.Color()
  private start = 0
  private end = 0

  /** `shift` moves the strollers, in metres away from the track. */
  constructor(kit: Kit, floor: number, cast: Cast, shift = 0) {
    this.floor = floor
    this.cast = cast
    this.shift = shift
    this.settled = [...new Set([...cast.standing, ...cast.chatting, ...cast.sitting, cast.leaning])]
    for (const name of [...this.settled, ...cast.walking]) this.stamps.set(name, new Stamp(kit.asset(name), LIMIT, this.root, { tinted: true }))
  }

  /** Forgets everyone who stays put, before the ground between two points along the course is laid out again. */
  clear(start: number, end: number): void {
    this.start = start
    this.end = end
    for (const name of this.settled) this.stamps.get(name)!.clear()
  }

  commit(): void {
    for (const name of this.settled) this.stamps.get(name)!.commit()
  }

  /** Models face the camera. A yaw of -90 degrees looks at the track from the promenade. */
  private put(name: string, s: number, across: number, yaw: number, random: () => number, distant: boolean): void {
    // Seats and rails have a fixed height, so only people on their feet vary in size.
    const size = name === this.cast.leaning || this.cast.sitting.includes(name) ? 1 : 0.95 + random() * 0.08
    this.dye.setRGB(DYES[Math.floor(random() * DYES.length)], random(), 0)
    // Only now, so that the people after this one draw the same random numbers either way.
    if (s < this.start || s > this.end) return
    this.stamps.get(name)!.add(new T.Matrix4().compose(
      new T.Vector3(center(s) + across, this.floor, -s), new T.Quaternion().setFromAxisAngle(UP, heading(s) + yaw), new T.Vector3(size, size, size),
    ), distant, this.dye)
  }

  /** Consecutive values of `who` are different people, so a pair never matches. */
  stand(who: number, s: number, across: number, yaw: number, random: () => number, distant: boolean): void {
    this.put(this.cast.standing[who % this.cast.standing.length], s, across, yaw, random, distant)
  }

  /** Two people facing each other. */
  chat(s: number, across: number, random: () => number, distant: boolean): void {
    const { chatting } = this.cast, first = Math.floor(random() * chatting.length)
    this.put(chatting[first], s, across, 0.35 + random() * 0.3, random, distant)
    this.put(chatting[(first + 1) % chatting.length], s + 0.95, across - 0.2 + random() * 0.3, Math.PI - 0.3, random, distant)
  }

  sit(s: number, across: number, yaw: number, random: () => number, distant: boolean): void {
    const { sitting } = this.cast
    this.put(sitting[Math.floor(random() * sitting.length)], s, across, yaw, random, distant)
  }

  lean(s: number, across: number, yaw: number, random: () => number, distant: boolean): void {
    this.put(this.cast.leaning, s, across, yaw, random, distant)
  }

  /** Places the strollers between two points along the course. */
  stroll(from: number, to: number, time: number, nearEnd: number): void {
    const { walking } = this.cast
    for (const name of walking) this.stamps.get(name)!.clear()
    for (const [file, { direction, across }] of COLUMNS.entries()) {
      const drift = direction * WALK_SPEED * time
      for (let place = Math.ceil((from - drift) / SPACING); place * SPACING + drift < to; place++) {
        const random = seeded(Math.imul(place * 2 + file + 9000, 2654435761))
        if (random() > PRESENCE) continue
        const s = place * SPACING + drift + random() * SPACING * 0.6
        const lane = across + this.shift + random() * 0.3
        const yaw = direction > 0 ? Math.PI : 0
        const first = Math.floor(random() * walking.length)
        this.put(walking[first], s, lane, yaw, random, s > nearEnd)
        if (random() < COUPLES) this.put(walking[(first + 1) % walking.length], s + 0.22, lane + 0.62, yaw, random, s > nearEnd)
      }
    }
    for (const name of walking) this.stamps.get(name)!.commit()
  }
}
