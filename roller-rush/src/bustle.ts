import * as T from 'three'
import { clamp, seeded } from './course.ts'
import { STUDENTS } from './crowd.ts'
import { Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import { FLOOR, type Frame } from './scenery.ts'
import { SEA_LEVEL } from './water.ts'

const LEFT = Math.PI / 2
const TOWARD_WATER = -Math.PI / 2

/** Places models beside the track, at any angle. */
class Placer {
  readonly angles = new T.Euler(0, 0, 0, 'YXZ')
  private readonly matrix = new T.Matrix4()
  private readonly turn = new T.Quaternion()
  private readonly at = new T.Vector3()
  private readonly size = new T.Vector3()

  /** `angles` is how the model tilts and turns against the course. `aside` moves it within its own directions. */
  place(s: number, across: number, height: number, size = 1, aside?: T.Vector3): T.Matrix4 {
    const { x, y, z } = this.angles
    this.turn.setFromEuler(this.angles.set(x, y + heading(s), z))
    this.angles.set(x, y, z)
    this.at.set(0, 0, 0)
    if (aside) this.at.copy(aside).applyQuaternion(this.turn)
    this.at.x += center(s) + across
    this.at.y += height
    this.at.z -= s
    return this.matrix.compose(this.at, this.turn, this.size.setScalar(size))
  }
}

/** The local train on its viaduct. It comes from behind, passes her at any pace, and after a while there is the next one. */
export class Train {
  private static readonly CARS = 4
  private static readonly LENGTH = 12.35
  /** Metres per second at least, and by how much it is faster than her. */
  private static readonly PACE = 15
  private static readonly LEAD = 8
  /** Metres behind her where it sets out, too far to the side to be seen, and ahead of her where it is lost in the haze. */
  private static readonly BEHIND = 45
  private static readonly AHEAD = 380
  private readonly heads: Stamp
  private readonly cars: Stamp
  private readonly placer = new Placer()
  private readonly across: number
  private readonly height: number
  private front = Number.NaN
  private last = 0

  constructor(kit: Kit, root: T.Object3D, across: number, height: number) {
    this.across = across
    this.height = height
    this.heads = new Stamp(kit.asset('train_head'), 2, root, { shadows: false })
    this.cars = new Stamp(kit.asset('train_car'), Train.CARS - 2, root, { shadows: false })
  }

  update({ s, dt }: Frame): void {
    const { CARS, LENGTH, PACE, LEAD, BEHIND, AHEAD } = Train
    const pace = dt > 0 ? clamp((s - this.last) / dt, 0, 45) : 0
    this.last = s
    this.front += Math.max(PACE, pace + LEAD) * dt
    if (!(this.front > s - 200 && this.front < s + AHEAD + CARS * LENGTH)) this.front = s - BEHIND
    this.heads.clear()
    this.cars.clear()
    for (let i = 0; i < CARS; i++) {
      const last = i === CARS - 1
      // The last car is a head that looks back.
      this.placer.angles.set(0, last ? -LEFT : LEFT, 0)
      const stamp = i === 0 || last ? this.heads : this.cars
      stamp.add(this.placer.place(this.front - (i + 0.5) * LENGTH, this.across, this.height), true)
    }
    this.heads.commit()
    this.cars.commit()
  }
}

/** Boats that look like swans. Some wait at a landing and some are out on the river, with two who pedal. */
export class Swans {
  private static readonly OUT = [{ lane: -14.5, pace: 0.9 }, { lane: -22, pace: 0.65 }, { lane: -31, pace: 1.1 }, { lane: -39, pace: 0.8 }] as const
  private static readonly LOOP = 260
  /** Where they wait, in metres along the landing, and how far away from the track. */
  private static readonly BERTHS = [-3.4, -0.6, 2.2]
  private static readonly MOORED = -10.6
  private static readonly SEATS = [new T.Vector3(-0.34, 0.44, -0.42), new T.Vector3(0.34, 0.44, -0.42)]
  private static readonly PAINTS = [new T.Color(1, 1, 1), new T.Color(1, 0.74, 0.82), new T.Color(0.7, 0.9, 1), new T.Color(1, 0.93, 0.6)]
  private readonly boats: Stamp
  private readonly guests: readonly Stamp[]
  private readonly placer = new Placer()
  private readonly dye = new T.Color()

  constructor(kit: Kit, root: T.Object3D) {
    this.boats = new Stamp(kit.asset('swan_boat'), 24, root, { tinted: true })
    this.guests = STUDENTS.sitting.map(name => new Stamp(kit.asset(name), Swans.OUT.length * 2, root, { shadows: false, tinted: true }))
  }

  /** `landings` are the places along the course where boats wait. */
  update({ s, time }: Frame, landings: readonly number[]): void {
    const { OUT, LOOP, BERTHS, MOORED, SEATS, PAINTS } = Swans, { angles } = this.placer
    this.boats.clear()
    for (const stamp of this.guests) stamp.clear()
    for (const [i, landing] of landings.entries()) {
      for (const [k, berth] of BERTHS.entries()) {
        const seed = landing + k * 2.3
        angles.set(0.03 * Math.sin(time * 0.9 + seed), TOWARD_WATER + 0.12 * Math.sin(seed * 3), 0.04 * Math.sin(time * 0.7 + seed * 2))
        this.boats.add(this.placer.place(landing + berth, MOORED, this.afloat(time, seed)), landing - s > 60, PAINTS[(i + k) % PAINTS.length])
      }
    }
    for (const [i, { lane, pace }] of OUT.entries()) {
      const along = ((i * 71 + time * pace - s) % LOOP + LOOP) % LOOP - 30, at = s + along, seed = i * 1.9
      angles.set(0.03 * Math.sin(time * 0.8 + seed), Math.PI + 0.16 * Math.sin(time * 0.13 + seed), 0.04 * Math.sin(time * 0.62 + seed))
      const height = this.afloat(time, seed)
      this.boats.add(this.placer.place(at, lane, height), along > 60, PAINTS[(i * 3 + 1) % PAINTS.length])
      const random = seeded(i + 40)
      for (const [k, seat] of SEATS.entries()) this.guests[(i + k) % this.guests.length].add(this.placer.place(at, lane, height, 1, seat), false, this.dye.setRGB(random(), random(), 0))
    }
    this.boats.commit()
    for (const stamp of this.guests) stamp.commit()
  }

  private afloat(time: number, seed: number): number {
    return SEA_LEVEL + 0.04 * Math.sin(time * 1.1 + seed * 2)
  }
}

/** Balloons above the school that carry the name of the festival. */
export class Balloons {
  private static readonly SPACING = 118
  private static readonly FIRST = 84
  private static readonly COUNT = 3
  /** They hang from ropes that are tied to something behind the front of the house. */
  private static readonly ACROSS = 22.5
  private static readonly HEIGHT = FLOOR + 5
  private readonly stamp: Stamp
  private readonly placer = new Placer()

  constructor(kit: Kit, root: T.Object3D) {
    this.stamp = new Stamp(kit.asset('ad_balloon'), Balloons.COUNT, root, { shadows: false })
  }

  update({ s, time, stretch }: Frame): void {
    const { SPACING, FIRST, COUNT, ACROSS, HEIGHT } = Balloons, first = Math.ceil((s - 10 - FIRST) / SPACING)
    this.stamp.clear()
    for (let n = first; n < first + COUNT; n++) {
      const at = FIRST + n * SPACING
      if (at < stretch.from + 10 || at > stretch.to - 10) continue
      this.placer.angles.set(0.05 * Math.sin(time * 0.31 + n), 0.3 * Math.sin(time * 0.17 + n * 2), 0.05 + 0.05 * Math.sin(time * 0.23 + n * 1.4))
      this.stamp.add(this.placer.place(at, ACROSS, HEIGHT), true)
    }
    this.stamp.commit()
  }
}
