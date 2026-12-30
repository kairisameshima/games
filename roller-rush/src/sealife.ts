import * as T from 'three'
import { seeded } from './course.ts'
import { handheld } from './device.ts'
import { Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import type { Stretch } from './route.ts'
import type { Frame, Scenery } from './scenery.ts'
import { bedAt } from './seabed.ts'

/** Metres by which the roof of the hall is higher at a point of the course than on flat ground. */
export type Rise = (s: number) => number

/** Up to this far ahead animals are drawn in full and throw shadows. */
const NEAR = 24
/** Metres over which they fade in and out where a place begins and ends. */
const EDGE = 12
const FEWER = handheld ? 0.5 : 1

/** Where an animal is and how it lies in the water: metres along the course, to the right and up, and angles in radians. A yaw of 0 swims the way she skates. */
type Spot = { s: number; across: number; height: number; yaw: number; pitch: number; roll: number; size: number }

function wrap(value: number, from: number, to: number): number {
  const span = to - from
  return ((value - from) % span + span) % span + from
}

/** One kind of animal, drawn as often as it is needed. */
class Kind {
  private readonly stamp: Stamp
  /** How much of its own colour glows at night. */
  private readonly shine: number
  /** Metres of water that it keeps below itself. */
  private readonly depth: number
  private readonly matrix = new T.Matrix4()
  private readonly turn = new T.Quaternion()
  private readonly angles = new T.Euler(0, 0, 0, 'YXZ')
  private readonly at = new T.Vector3()
  private readonly size = new T.Vector3()
  private readonly pulse = new T.Color()
  private here = 0
  private stretch: Stretch = { from: 0, to: 0 }

  constructor(kit: Kit, name: string, limit: number, shine: number, depth: number, root: T.Object3D) {
    this.stamp = new Stamp(kit.asset(name), limit, root, { tinted: true })
    this.shine = shine
    this.depth = depth
  }

  begin({ s, stretch }: Frame): void {
    this.stamp.clear()
    this.here = s
    this.stretch = stretch
  }

  /** `speed` is how fast it beats, 1 is usual, and `phase` from 0 to 1 keeps neighbours from beating as one. */
  put({ s, across, height, yaw, pitch, roll, size }: Spot, speed: number, phase: number): void {
    const { from, to } = this.stretch
    // Beside the entrance of the next place there is nothing to hide behind, so they grow smaller there.
    const shown = size * T.MathUtils.smoothstep(Math.min(s - from, to - s), 1, EDGE)
    if (shown < 0.02) return
    this.turn.setFromEuler(this.angles.set(-pitch, heading(s) + Math.PI + yaw, roll))
    this.matrix.compose(this.at.set(center(s) + across, Math.max(height, bedAt(s, across) + this.depth), -s), this.turn, this.size.setScalar(shown))
    this.stamp.add(this.matrix, s - this.here > NEAR, this.pulse.setRGB(speed, phase, this.shine))
  }

  end(): void {
    this.stamp.commit()
  }
}

/** A river of fish that keeps her company along the glass. */
class Stream {
  private static readonly BEHIND = -14
  private static readonly AHEAD = 74
  private readonly fish: readonly { ahead: number; side: number; up: number; pace: number }[]
  private readonly kind: Kind

  constructor(kit: Kit, root: T.Object3D) {
    const random = seeded(41)
    this.fish = Array.from({ length: Math.round(120 * FEWER) }, () => ({ ahead: random() * 88 - 14, side: random() ** 1.6, up: random() * 2 - 1, pace: random() }))
    this.kind = new Kind(kit, 'fusilier', this.fish.length, 0.55, 0.9, root)
  }

  update(frame: Frame): void {
    const { s, time } = frame
    this.kind.begin(frame)
    for (const [i, { ahead, side, up, pace }] of this.fish.entries()) {
      const at = wrap(ahead - time * (1.7 + pace), Stream.BEHIND, Stream.AHEAD), wave = at * 0.1 + time * 0.42
      this.kind.put({
        s: s + at, across: -6.5 - 1.5 * Math.sin(wave) - side * 1.7 - 0.9, height: 2.3 + 1.9 * Math.sin(at * 0.063 + time * 0.23) + up * 1.15 + 0.12 * Math.sin(time * 2 + i),
        yaw: 0.22 * Math.cos(wave), pitch: 0.12 * Math.cos(at * 0.063 + time * 0.23), roll: 0, size: 1.75 + 0.7 * pace,
      }, 1 + pace * 0.4, i * 0.37 % 1)
    }
    this.kind.end()
  }
}

/** Sardines that circle in a tall column, one column at a time. */
class Tornado {
  private static readonly SPACING = 128
  private static readonly FIRST = 46
  private readonly count = Math.round(210 * FEWER)
  private readonly kind: Kind

  constructor(kit: Kit, root: T.Object3D) {
    this.kind = new Kind(kit, 'sardine', this.count, 0.5, 0.5, root)
  }

  update(frame: Frame): void {
    const { s, time, stretch } = frame, { SPACING, FIRST } = Tornado
    this.kind.begin(frame)
    const start = Math.max(0, stretch.from) + FIRST, middle = start + Math.max(0, Math.ceil((s - 16 - start) / SPACING)) * SPACING
    for (let i = 0; i < this.count; i++) {
      const up = (i + 0.5) / this.count, layer = i * 0.618034 % 1
      // It breathes, and leans over while it turns.
      const wide = (1.5 + 2.2 * Math.sin(Math.PI * up) ** 0.6) * (0.74 + 0.26 * Math.sin(time * 0.5 + up * 4)) + layer * 1.3
      const angle = i * 2.39996 + time * (0.95 - 0.35 * layer), lean = 1.4 * Math.sin(time * 0.31 + up * 2.2)
      this.kind.put({
        s: middle + wide * Math.sin(angle) * 1.15, across: -14.5 + lean + wide * Math.cos(angle), height: -2.4 + 10.5 * up + 0.3 * Math.sin(angle * 2),
        yaw: angle + Math.PI, pitch: 0, roll: -0.35, size: 1.6 + 0.5 * layer,
      }, 1.3, layer)
    }
    this.kind.end()
  }
}

/** Groups of reef fish that hover around the coral on both sides. */
class Reef {
  private static readonly SPACING = 13
  private static readonly RANGE = { behind: 8, ahead: 78 }
  /** Kinds, how many there can be, how many swim together, how far they stray, in metres, and how many times their real size they are, or nobody would see them at this speed. */
  private static readonly KINDS = [
    { name: 'anthias', limit: 170, group: 26, stray: 1.7, large: 2.3, shine: 1.1 }, { name: 'yellow_tang', limit: 44, group: 7, stray: 1.9, large: 2.1, shine: 0.8 },
    { name: 'blue_tang', limit: 36, group: 6, stray: 1.8, large: 2.1, shine: 0.9 }, { name: 'moorish_idol', limit: 20, group: 3, stray: 1.4, large: 1.9, shine: 0.4 },
    { name: 'clownfish', limit: 24, group: 4, stray: 1, large: 2.6, shine: 0.7 },
  ] as const
  private readonly kinds: readonly Kind[]

  constructor(kit: Kit, root: T.Object3D) {
    this.kinds = Reef.KINDS.map(({ name, limit, shine }) => new Kind(kit, name, limit, shine, 0.7, root))
  }

  update(frame: Frame): void {
    const { s, time } = frame, { SPACING, RANGE, KINDS } = Reef, left = KINDS.map(({ limit }) => limit)
    for (const kind of this.kinds) kind.begin(frame)
    for (let slot = Math.ceil((s - RANGE.behind) / SPACING); slot * SPACING < s + RANGE.ahead; slot++) {
      const random = seeded(Math.imul(slot + 700, 2654435761))
      for (let place = 0; place < 2; place++) {
        const which = Math.floor(random() * KINDS.length), { group, stray, large } = KINDS[which], right = place === 1 && random() < 0.6
        const at = slot * SPACING + random() * SPACING, across = right ? 13.4 + random() * 5 : -6.9 - random() * 5.5, height = right ? 0.5 + random() * 5 : -1.6 + random() * 4.4
        for (let i = 0; i < Math.round(group * FEWER) && left[which] > 0; i++) {
          left[which]--
          this.hover(this.kinds[which], at, across, height, stray, large, random, time)
        }
      }
    }
    for (const kind of this.kinds) kind.end()
  }

  /** Swims in a small loop of its own around the middle of the group. */
  private hover(kind: Kind, s: number, across: number, height: number, stray: number, large: number, random: () => number, time: number): void {
    const phase = random(), a = time * (0.35 + 0.4 * random()) + phase * 6.283, wide = stray * (0.35 + 0.65 * random()), up = (random() * 2 - 1) * stray * 0.7, off = (random() * 2 - 1) * stray
    kind.put({
      s: s + off + wide * Math.sin(a), across: across + wide * 0.6 * Math.cos(a), height: height + up + 0.18 * Math.sin(a * 1.7),
      yaw: Math.atan2(0.6 * Math.sin(a), Math.cos(a)), pitch: 0.2 * Math.cos(a * 1.7), roll: 0, size: large * (0.8 + 0.45 * random()),
    }, 0.7 + 0.5 * random(), phase)
  }
}

/** Sharks that patrol along both walls. Some come toward her. */
class Patrol {
  private static readonly SHARKS = [
    { kind: 0, across: -6.7, height: 1.3, drift: -4.6, offset: 0, size: 1 }, { kind: 0, across: -8.6, height: 3.4, drift: -5.4, offset: 37, size: 1.15 }, { kind: 0, across: -7.4, height: 0.2, drift: -21, offset: 60, size: 0.95 },
    { kind: 1, across: -9.8, height: 4.8, drift: -3.9, offset: 70, size: 1 }, { kind: 1, across: 14.6, height: 4.6, drift: -4.4, offset: 20, size: 1.05 }, { kind: 0, across: 13.2, height: 2.6, drift: -19, offset: 90, size: 1.1 },
  ] as const
  private readonly kinds: readonly Kind[]

  constructor(kit: Kit, root: T.Object3D) {
    this.kinds = ['reef_shark', 'hammerhead'].map(name => new Kind(kit, name, 4, 0.05, 1.5, root))
  }

  update(frame: Frame): void {
    const { s, time } = frame
    for (const kind of this.kinds) kind.begin(frame)
    for (const [i, { kind, across, height, drift, offset, size }] of Patrol.SHARKS.entries()) {
      const ahead = wrap(offset + drift * time, -16, 94), sway = time * 0.4 + i * 2.1, toward = drift < -12
      this.kinds[kind].put({
        s: s + ahead, across: across + Math.sign(across) * 0.8 * (1 + Math.sin(sway)), height: height + 0.7 * Math.sin(time * 0.27 + i),
        yaw: (toward ? Math.PI : 0) - 0.14 * Math.cos(sway) * (toward ? -1 : 1), pitch: 0.08 * Math.cos(time * 0.27 + i), roll: 0.12 * Math.sin(sway), size: size * 1.2,
      }, toward ? 1.3 : 1.1, i * 0.23 % 1)
    }
    for (const kind of this.kinds) kind.end()
  }
}

/** The great ones: a whale shark that passes beside her and then above her, rays in the light over the roof, turtles, and now and then a sunfish. */
class Giants {
  /** Metres before and behind an animal at which it looks how high the roof is, so that it climbs in good time. */
  private static readonly FORESIGHT = [-14, -7, 0, 7, 14] as const
  /** Seconds between two visits of the whale shark, and how long one takes. */
  private static readonly VISIT = 44
  private static readonly STAY = 30
  private readonly whale: Kind
  private readonly manta: Kind
  private readonly turtle: Kind
  private readonly sunfish: Kind
  private readonly barracuda: Kind
  private readonly rise: Rise

  constructor(kit: Kit, root: T.Object3D, rise: Rise) {
    this.rise = rise
    this.whale = new Kind(kit, 'whale_shark', 1, 0, 2.6, root)
    this.manta = new Kind(kit, 'manta', 3, 0.05, 2, root)
    this.turtle = new Kind(kit, 'turtle', 4, 0.35, 1.2, root)
    this.sunfish = new Kind(kit, 'sunfish', 1, 0.2, 1.8, root)
    this.barracuda = new Kind(kit, 'barracuda', 11, 0.1, 0.8, root)
  }

  update(frame: Frame): void {
    const kinds = [this.whale, this.manta, this.turtle, this.sunfish, this.barracuda]
    for (const kind of kinds) kind.begin(frame)
    this.visit(frame)
    this.soar(frame)
    this.paddle(frame)
    this.line(frame)
    for (const kind of kinds) kind.end()
  }

  /** Metres by which something that swims above the roof has to be higher at a point. */
  private over(s: number): number {
    return Math.max(...Giants.FORESIGHT.map(ahead => this.rise(s + ahead)))
  }

  private visit({ s, time }: Frame): void {
    const { VISIT, STAY } = Giants, turn = Math.floor((time + 21) / VISIT), t = ((time + 21) % VISIT) / STAY
    // It comes up quickly, glides for a long while where the camera sees it best, even on a narrow phone, and falls back.
    const ahead = 34 - 58 * (2 * t - 1) ** 3 - 10 * (2 * t - 1)
    if (t < 1) {
      const above = turn % 2 === 1
      // Beside her it comes close to the glass and leaves again. Above her it crosses from left to right.
      const spot = above ? { across: -17 + 25 * t, height: 13.9 + this.over(s + ahead) + 0.6 * Math.sin(t * 5), yaw: -0.2, roll: 0.1 } : { across: -17.5 + 7.6 * Math.sin(Math.PI * Math.min(1, t * 1.15)), height: 3 + 1.4 * Math.cos(t * 4), yaw: -0.16 * Math.cos(Math.PI * t), roll: 0.08 * Math.sin(t * 6) }
      this.whale.put({ s: s + ahead, pitch: 0.04 * Math.cos(t * 5), size: 1.15, ...spot }, 1, 0)
    }
    const far = wrap(140 - time * 2.6, -20, 190)
    if (far < 90) this.sunfish.put({ s: s + far, across: -12.6 + 0.8 * Math.sin(time * 0.2), height: 1.6 + 0.8 * Math.sin(time * 0.13), yaw: -0.25, pitch: 0, roll: 0.06 * Math.sin(time * 0.5), size: 1.05 }, 1, 0.3)
  }

  private soar({ s, time }: Frame): void {
    for (let i = 0; i < 3; i++) {
      // Wide loops over the roof, banked like gliders.
      const a = time * 0.19 + i * 2.2, dAcross = -12 * 0.19 * Math.sin(a), dAhead = 21 * 0.31 * Math.cos(a * 1.63 + i), at = s + 27 + 21 * Math.sin(a * 1.63 + i)
      this.manta.put({
        s: at, across: -1 + 12 * Math.cos(a), height: 12.9 + this.over(at) + i * 0.7 + 0.5 * Math.sin(a * 2.3),
        yaw: -Math.atan2(dAcross, 9 + dAhead), pitch: 0.06 * Math.cos(a * 2.3), roll: -0.42 * Math.cos(a), size: 0.95 + i * 0.12,
      }, 1, i * 0.33)
    }
  }

  private paddle({ s, time }: Frame): void {
    for (let i = 0; i < 4; i++) {
      const ahead = wrap(i * 29 + 12 - time * (2.6 + i * 0.35), -12, 98), sway = time * 0.33 + i * 1.7, over = i === 2
      this.turtle.put({
        s: s + ahead, across: over ? -2 + 4 * Math.sin(sway * 0.6) : -7.3 - i * 0.9 - 0.7 * Math.sin(sway), height: over ? 12 + this.over(s + ahead) + 0.4 * Math.sin(sway) : 4.2 + i * 0.7 + 0.9 * Math.sin(sway * 1.2),
        yaw: 0.2 * Math.cos(sway), pitch: 0.16 * Math.cos(sway * 1.2), roll: 0.16 * Math.sin(sway * 1.2), size: 1.35 + 0.12 * i,
      }, 0.9 + 0.1 * i, i * 0.29)
    }
  }

  /** Barracudas hang beside the gallery in a staggered line. */
  private line({ s, time }: Frame): void {
    const ahead = wrap(50 - time * 1.9, -22, 88)
    for (let i = 0; i < 11; i++) {
      const drift = 0.35 * Math.sin(time * 0.6 + i * 1.3)
      this.barracuda.put({ s: s + ahead + i * 1.05 + drift, across: 13.2 + (i % 3) * 0.75 + i * 0.12, height: 5.6 - (i % 4) * 0.5 + 0.3 * Math.sin(time * 0.4 + i), yaw: 0.05 * Math.sin(time * 0.5 + i), pitch: 0, roll: 0, size: 1.3 + 0.12 * (i % 3) }, 0.5, i * 0.27 % 1)
    }
  }
}

/** Everything that swims around the hall of the aquarium. It keeps her company at any speed, so that there is always something to see. */
export class SeaLife implements Scenery {
  readonly root = new T.Group()
  private readonly groups: readonly { update(frame: Frame): void }[]

  constructor(kit: Kit, rise: Rise) {
    this.groups = [new Stream(kit, this.root), new Tornado(kit, this.root), new Reef(kit, this.root), new Patrol(kit, this.root), new Giants(kit, this.root, rise)]
  }

  update(frame: Frame): void {
    for (const group of this.groups) group.update(frame)
  }
}
