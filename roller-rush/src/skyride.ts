import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { seeded } from './course.ts'
import { VISITORS } from './crowd.ts'
import { finishGeometry, part, Stamp, type Kit } from './kit.ts'
import { center } from './path.ts'
import type { Stretch } from './route.ts'
import { FLOOR } from './scenery.ts'

/** Metres from the middle of the track to the masts, from one mast to the next, and up to the cables. */
const ACROSS = 18.4
const SPAN = 28
const HEIGHT = 10.2
/** Metres from a mast to the cable on either side, and by which a cable sags. */
const REACH = 1.1
const SAG = 0.55
const SPACING = 9.3
const PACE = 2.3
/** Metres from a cable down to the seats, minus the height at which people sit. */
const SEAT = 2.82
const TAKEN = 0.72
const LIMIT = 64
const SHADES = [new T.Color(1, 1, 1), new T.Color(0.4, 0.95, 1), new T.Color(1, 0.92, 0.5), new T.Color(0.78, 0.7, 1)]

/** Both cables between two masts, along -Z. */
function cables(): T.BufferGeometry {
  const tubes = [-REACH, REACH].map(x => {
    const points = Array.from({ length: 9 }, (_, i) => new T.Vector3(x, -4 * SAG * (i / 8) * (1 - i / 8), -SPAN * i / 8))
    return finishGeometry(new T.TubeGeometry(new T.CatmullRomCurve3(points), 16, 0.03, 4), 'rubber', 0x2a2732)
  })
  return mergeGeometries(tubes)
}

/** Seats that hang from a cable over the roofs of the shops. One side goes her way and the other one comes back. */
export class SkyRide {
  private readonly masts: Stamp
  private readonly cable: Stamp
  private readonly chairs: Stamp
  private readonly riders: readonly Stamp[]
  private readonly matrix = new T.Matrix4()
  private readonly at = new T.Vector3()
  private readonly turn = new T.Quaternion()
  private readonly angles = new T.Euler(0, 0, 0, 'YXZ')
  private readonly size = new T.Vector3(1, 1, 1)
  private readonly dye = new T.Color()

  constructor(kit: Kit, root: T.Object3D) {
    this.masts = new Stamp(kit.asset('ride_tower'), 14, root)
    this.cable = new Stamp({ name: 'ride_cable', parts: [part(cables(), kit.solid)], origin: new T.Vector3(), data: {} }, 14, root, { shadows: false })
    this.chairs = new Stamp(kit.asset('ride_chair'), LIMIT, root, { tinted: true })
    this.riders = VISITORS.sitting.map(name => new Stamp(kit.asset(name), LIMIT, root, { shadows: false, tinted: true }))
  }

  /** Masts between two points along the course. A cable leads from each one to the next. */
  lay(from: number, to: number, { from: first, to: last }: Stretch, nearEnd: number): void {
    this.masts.clear()
    this.cable.clear()
    for (let n = Math.ceil((Math.max(from, first) + 4) / SPAN); n * SPAN < Math.min(to, last - 4); n++) {
      const s = n * SPAN, next = s + SPAN
      this.angles.set(0, Math.atan2(center(s) - center(next), SPAN), 0)
      this.matrix.compose(this.at.set(center(s) + ACROSS, FLOOR, -s), this.turn.setFromEuler(this.angles), this.size.setScalar(1))
      this.masts.add(this.matrix, s > nearEnd)
      if (next > last - 4) continue
      // In a bend the way from mast to mast is a little longer than the course.
      this.size.z = Math.hypot(center(next) - center(s), SPAN) / SPAN
      this.cable.add(this.matrix.compose(this.at.setY(FLOOR + HEIGHT), this.turn, this.size))
    }
    this.masts.commit()
    this.cable.commit()
  }

  /** Moves the seats that hang between two points along the course. */
  run(from: number, to: number, { from: first, to: last }: Stretch, time: number, nearEnd: number): void {
    this.chairs.clear()
    for (const rider of this.riders) rider.clear()
    this.size.setScalar(1)
    const begin = Math.max(from, (Math.ceil((first + 4) / SPAN)) * SPAN), end = Math.min(to, Math.floor((last - 4) / SPAN) * SPAN)
    for (const [file, direction] of ([1, -1] as const).entries()) {
      const drift = direction * PACE * time
      for (let place = Math.ceil((begin - drift) / SPACING); place * SPACING + drift < end; place++) {
        const s = place * SPACING + drift, random = seeded(Math.imul(place * 2 + file + 4400, 2654435761))
        const mast = Math.floor(s / SPAN) * SPAN, t = (s - mast) / SPAN
        const x = center(mast) + (center(mast + SPAN) - center(mast)) * t + ACROSS + direction * REACH, y = FLOOR + HEIGHT - 4 * SAG * t * (1 - t)
        const yaw = Math.atan2(center(mast) - center(mast + SPAN), SPAN) + (direction > 0 ? Math.PI : 0)
        // It swings a little, most of all right behind a mast.
        this.angles.set(0.05 * Math.sin(time * 1.7 + place) * (1.4 - t), yaw, 0.03 * Math.sin(time * 1.1 + place * 2))
        this.matrix.compose(this.at.set(x, y, -s), this.turn.setFromEuler(this.angles), this.size)
        this.chairs.add(this.matrix, s > nearEnd, SHADES[Math.floor(random() * SHADES.length)])
        for (const side of [-0.36, 0.36]) {
          const who = Math.floor(random() * this.riders.length), taken = random() < TAKEN
          this.dye.setRGB(random(), random(), 0)
          if (!taken) continue
          this.at.set(side, -SEAT, 0.02).applyQuaternion(this.turn)
          this.riders[who].add(this.matrix.compose(this.at.set(x + this.at.x, y + this.at.y, -s + this.at.z), this.turn, this.size), false, this.dye)
        }
      }
    }
    this.chairs.commit()
    for (const rider of this.riders) rider.commit()
  }
}
