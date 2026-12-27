import * as T from 'three'
import { Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import { seeded } from './run.ts'

const STANDING = ['person_stand_a', 'person_stand_b', 'person_cheer', 'person_stand_c', 'person_stand_d', 'person_clap', 'person_stand_e'] as const
const CHATTING = ['person_stand_a', 'person_stand_c', 'person_stand_e'] as const
const SITTING = ['person_sit_a', 'person_sit_b', 'person_sit_c'] as const
const WALKING = ['person_walk_a', 'person_walk_b', 'person_walk_c', 'person_walk_d', 'person_walk_e'] as const
const LEANING = 'person_lean'
type Person = (typeof STANDING)[number] | (typeof SITTING)[number] | (typeof WALKING)[number] | typeof LEANING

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
  private readonly stamps = new Map<string, Stamp>()
  private readonly dye = new T.Color()
  private start = 0

  constructor(kit: Kit, floor: number) {
    this.floor = floor
    for (const name of [...STANDING, ...SITTING, ...WALKING, LEANING]) this.stamps.set(name, new Stamp(kit.asset(name), LIMIT, this.root, { tinted: true }))
  }

  /** Forgets everyone who stays put, before the promenade is laid out again from `start`. */
  clear(start: number): void {
    this.start = start
    for (const name of [...STANDING, ...SITTING, LEANING]) this.stamps.get(name)!.clear()
  }

  commit(): void {
    for (const name of [...STANDING, ...SITTING, LEANING]) this.stamps.get(name)!.commit()
  }

  /** Models face the camera. A yaw of -90 degrees looks at the track from the promenade. */
  private put(name: Person, s: number, across: number, yaw: number, random: () => number, distant: boolean): void {
    // Seats and rails have a fixed height, so only people on their feet vary in size.
    const size = name === LEANING || name.includes('sit') ? 1 : 0.95 + random() * 0.08
    this.dye.setRGB(DYES[Math.floor(random() * DYES.length)], random(), 0)
    // Only now, so that the people after this one draw the same random numbers either way.
    if (s < this.start) return
    this.stamps.get(name)!.add(new T.Matrix4().compose(
      new T.Vector3(center(s) + across, this.floor, -s), new T.Quaternion().setFromAxisAngle(UP, heading(s) + yaw), new T.Vector3(size, size, size),
    ), distant, this.dye)
  }

  /** Consecutive values of `who` are different people, so a pair never matches. */
  stand(who: number, s: number, across: number, yaw: number, random: () => number, distant: boolean): void {
    this.put(STANDING[who % STANDING.length], s, across, yaw, random, distant)
  }

  /** Two people facing each other. */
  chat(s: number, across: number, random: () => number, distant: boolean): void {
    const first = Math.floor(random() * CHATTING.length)
    this.put(CHATTING[first], s, across, 0.35 + random() * 0.3, random, distant)
    this.put(CHATTING[(first + 1) % CHATTING.length], s + 0.95, across - 0.2 + random() * 0.3, Math.PI - 0.3, random, distant)
  }

  sit(s: number, across: number, yaw: number, random: () => number, distant: boolean): void {
    this.put(SITTING[Math.floor(random() * SITTING.length)], s, across, yaw, random, distant)
  }

  lean(s: number, across: number, yaw: number, random: () => number, distant: boolean): void {
    this.put(LEANING, s, across, yaw, random, distant)
  }

  /** Places the strollers between two points along the course. */
  stroll(from: number, to: number, time: number, nearEnd: number): void {
    for (const name of WALKING) this.stamps.get(name)!.clear()
    for (const [file, { direction, across }] of COLUMNS.entries()) {
      const drift = direction * WALK_SPEED * time
      for (let place = Math.ceil((from - drift) / SPACING); place * SPACING + drift < to; place++) {
        const random = seeded(Math.imul(place * 2 + file + 9000, 2654435761))
        if (random() > PRESENCE) continue
        const s = place * SPACING + drift + random() * SPACING * 0.6
        const lane = across + random() * 0.3
        const yaw = direction > 0 ? Math.PI : 0
        const first = Math.floor(random() * WALKING.length)
        this.put(WALKING[first], s, lane, yaw, random, s > nearEnd)
        if (random() < COUPLES) this.put(WALKING[(first + 1) % WALKING.length], s + 0.22, lane + 0.62, yaw, random, s > nearEnd)
      }
    }
    for (const name of WALKING) this.stamps.get(name)!.commit()
  }
}
