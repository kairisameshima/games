import * as T from 'three'
import { atmosphere } from './atmosphere.ts'
import { VISITORS } from './crowd.ts'
import { Stamp, type Kit } from './kit.ts'
import { ornamentsBetween } from './ornaments.ts'
import { center } from './path.ts'
import { Placer } from './placer.ts'
import { FLOOR, type Frame } from './scenery.ts'
import { bedAt } from './seabed.ts'
import { SEA_LEVEL } from './water.ts'

const { smoothstep } = T.MathUtils
const LEFT = Math.PI / 2
const FORWARD = Math.PI
/** Metres that stay empty where the place begins and ends. */
const MARGIN = 5

/** Penguins that walk along the gallery in single file, behind somebody who believes to be in charge. */
class Parade {
  private static readonly SPACING = 74
  private static readonly PACE = 0.75
  private static readonly ACROSS = 5.3
  private static readonly PENGUINS = 7
  private static readonly GROUPS = 4
  private readonly penguins: Stamp
  private readonly keeper: Stamp
  private readonly placer = new Placer()

  constructor(kit: Kit, root: T.Object3D) {
    this.penguins = new Stamp(kit.asset('penguin'), Parade.PENGUINS * Parade.GROUPS, root)
    this.keeper = new Stamp(kit.asset(VISITORS.walking[2]), Parade.GROUPS, root, { tinted: true })
  }

  update({ s, anchor, time, stretch }: Frame): void {
    const { SPACING, PACE, ACROSS, PENGUINS, GROUPS } = Parade, drift = PACE * time, first = Math.ceil((anchor - 16 - drift) / SPACING), { angles } = this.placer
    this.penguins.clear()
    this.keeper.clear()
    for (let n = first; n < first + GROUPS; n++) {
      const front = n * SPACING + drift, inside = (at: number): boolean => at > stretch.from + MARGIN && at < stretch.to - MARGIN
      angles.set(0, FORWARD, 0)
      if (inside(front + 1.3)) this.keeper.add(this.placer.place(front + 1.3, ACROSS, FLOOR), front - s > 50, new T.Color(0.32, 0.2, 0))
      for (let i = 0; i < PENGUINS; i++) {
        // The last one is small, and always a little behind.
        const last = i === PENGUINS - 1, step = time * (last ? 9.5 : 7) + i * 1.7, at = front - i * 0.72 - (last ? 0.9 + 0.5 * Math.sin(time * 0.6 + n) : 0)
        if (!inside(at)) continue
        angles.set(0, FORWARD + 0.16 * Math.sin(step * 0.5), 0.15 * Math.sin(step))
        this.penguins.add(this.placer.place(at, ACROSS + 0.05 * Math.sin(i * 2.4 + n), FLOOR + 0.03 * Math.abs(Math.cos(step)), last ? 0.85 : 1.25), at - s > 50)
      }
    }
    this.penguins.commit()
    this.keeper.commit()
  }
}

/** What waits in the water below the gaps: a fin or two going round, and in some a rubber duck that does not mind. */
class Pool {
  private static readonly LIMIT = 30
  private readonly fins: Stamp
  private readonly ducks: Stamp
  private readonly placer = new Placer()

  constructor(kit: Kit, root: T.Object3D) {
    this.fins = new Stamp(kit.asset('shark_fin'), Pool.LIMIT, root, { shadows: false })
    this.ducks = new Stamp(kit.asset('rubber_duck'), Pool.LIMIT, root, { shadows: false })
  }

  update({ s, anchor, time, gaps }: Frame): void {
    const { angles } = this.placer
    this.fins.clear()
    this.ducks.clear()
    for (const { from, to } of gaps().filter(gap => gap.to > anchor - 6 && gap.from < s + 110).slice(0, Pool.LIMIT / 2)) {
      const middle = (from + to) / 2, along = Math.min(3.6, Math.max(0.9, (to - from) / 2 - 1.2)), seed = Math.round(from)
      for (let i = 0; i < (to - from > 9 ? 2 : 1); i++) {
        const a = time * 0.62 + seed + i * Math.PI, ds = along * Math.sin(a), dx = 2.3 * Math.cos(a)
        // It looks where it is going, all the way round.
        angles.set(0, Math.atan2(-2.3 * Math.sin(a), -along * Math.cos(a)), 0.12)
        this.fins.add(this.placer.place(middle + ds, dx, SEA_LEVEL + 0.03 * Math.sin(time * 2 + i), 1.25), true)
      }
      if (seed % 3) continue
      angles.set(0.08 * Math.sin(time * 1.3 + seed), time * 0.2 + seed, 0.1 * Math.sin(time * 1.1 + seed))
      this.ducks.add(this.placer.place(middle, 0.5 * Math.sin(time * 0.3 + seed), SEA_LEVEL + 0.02 + 0.05 * Math.sin(time * 1.7 + seed), 1.3), true)
    }
    this.fins.commit()
    this.ducks.commit()
  }
}

/** A small yellow submarine that keeps her company on the side of the reef. */
class Submarine {
  private static readonly STERN = new T.Vector3(0, 0, -2.86)
  private readonly hull: Stamp
  private readonly screw: Stamp
  private readonly placer = new Placer()

  constructor(kit: Kit, root: T.Object3D) {
    this.hull = new Stamp(kit.asset('submarine'), 1, root)
    this.screw = new Stamp(kit.asset('sub_screw'), 1, root, { shadows: false })
  }

  update({ s, time, stretch }: Frame): void {
    this.hull.clear()
    this.screw.clear()
    const at = s + 27 + 19 * Math.sin(time * 0.13 + 2), across = -11.2 - 2.4 * Math.sin(time * 0.19)
    // It grows smaller where the place begins and ends, for want of anything to hide behind.
    const size = 1.05 * smoothstep(Math.min(at - stretch.from, stretch.to - at), 2, 16)
    if (size > 0.05) {
      const height = Math.max(4.6 + 0.8 * Math.sin(time * 0.23), bedAt(at, across) + 4.2), { angles } = this.placer
      angles.set(0.06 * Math.sin(time * 0.31), FORWARD + 0.14 * Math.cos(time * 0.19), 0.05 * Math.sin(time * 0.4))
      this.hull.add(this.placer.place(at, across, height, size), at - s > 40)
      const stern = Submarine.STERN.clone().multiplyScalar(size)
      // The screw turns around the long axis of the hull.
      angles.z += time * 9
      this.screw.add(this.placer.place(at, across, height, size, stern), true)
    }
    this.hull.commit()
    this.screw.commit()
  }
}

/** Where bubbles rise from: a point in the world, and how many of them there are, from 0 to 1. */
type Spring = { at: T.Vector3; strength: number }

/** Bubbles that rise in columns. */
class Bubbles {
  private static readonly SPRINGS = 10
  private static readonly EACH = 26
  readonly points: T.Points
  private readonly springs = Array.from({ length: Bubbles.SPRINGS }, () => new T.Vector4())

  constructor() {
    const { SPRINGS, EACH } = Bubbles, count = SPRINGS * EACH, of = new Float32Array(count), seed = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      of[i] = i % SPRINGS
      seed[i] = (i * 0.61803) % 1
    }
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(count * 3), 3))
    geometry.setAttribute('of', new T.BufferAttribute(of, 1))
    geometry.setAttribute('seed', new T.BufferAttribute(seed, 1))
    this.points = new T.Points(geometry, new T.ShaderMaterial({
      uniforms: { uTime: atmosphere.uTime, uDusk: atmosphere.uDusk, uSprings: { value: this.springs }, uPixels: { value: Math.min(2, window.devicePixelRatio || 1) * 430 } },
      vertexShader: /* glsl */`
        attribute float of;
        attribute float seed;
        uniform float uTime;
        uniform float uPixels;
        uniform vec4 uSprings[${SPRINGS}];
        varying float vStrength;
        void main() {
          vec4 spring = uSprings[int(of + 0.5)];
          float up = fract(uTime * (0.16 + 0.07 * seed) + seed * 7.13), wide = 0.08 + 0.5 * up;
          // They wobble on their way, and grow as the weight of the water gets less.
          vec3 at = spring.xyz + vec3(sin(uTime * 2.6 + seed * 40.0) * wide, up * 6.5, cos(uTime * 2.1 + seed * 53.0) * wide);
          vec4 view = viewMatrix * vec4(at, 1.0);
          gl_Position = projectionMatrix * view;
          float range = max(0.5, -view.z);
          gl_PointSize = min(40.0, uPixels * (0.05 + 0.13 * fract(seed * 11.0)) * (0.55 + 0.6 * up) / range);
          vStrength = spring.w * smoothstep(0.0, 0.05, up) * (1.0 - smoothstep(0.75, 1.0, up)) * exp(-range * 0.03);
        }`,
      fragmentShader: /* glsl */`
        uniform float uDusk;
        varying float vStrength;
        void main() {
          vec2 at = gl_PointCoord * 2.0 - 1.0;
          float r = length(at);
          if (r > 1.0 || vStrength < 0.01) discard;
          float rim = smoothstep(0.6, 0.92, r) * (1.0 - smoothstep(0.92, 1.0, r)), spark = 1.0 - smoothstep(0.1, 0.3, length(at - vec2(-0.35, -0.4)));
          gl_FragColor = vec4(mix(vec3(0.75, 1.0, 1.0), vec3(0.5, 0.8, 1.0), uDusk) * (0.12 + 0.75 * rim + 0.9 * spark), vStrength);
        }`,
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    }))
    this.points.frustumCulled = false
    this.points.renderOrder = 12
  }

  set(springs: readonly Spring[]): void {
    for (const [i, target] of this.springs.entries()) {
      const spring = springs[i]
      if (spring) target.set(spring.at.x, spring.at.y, spring.at.z, spring.strength)
      else target.w = 0
    }
  }
}

/** Divers beside the glass. They wave, and each holds up a board so that nothing gets it wrong. */
class Divers {
  private static readonly SPACING = 63
  private static readonly FIRST = 44
  private static readonly ACROSS = -6.2
  private static readonly SHOULDER = new T.Vector3(0.17, 0.42, 0)
  private static readonly MOUTH = new T.Vector3(0.05, 0.75, 0.15)
  private static readonly SIZE = 1.25
  private readonly bodies: Stamp
  private readonly arms: Stamp
  private readonly placer = new Placer()

  constructor(kit: Kit, root: T.Object3D) {
    this.bodies = new Stamp(kit.asset('diver'), 5, root)
    this.arms = new Stamp(kit.asset('diver_arm'), 5, root)
  }

  update({ s, anchor, time, stretch }: Frame, springs: Spring[]): void {
    const { SPACING, FIRST, ACROSS, SHOULDER, MOUTH, SIZE } = Divers, { angles } = this.placer
    this.bodies.clear()
    this.arms.clear()
    for (let n = Math.ceil((anchor - 10 - FIRST) / SPACING); FIRST + n * SPACING < Math.min(anchor + 130, stretch.to - MARGIN); n++) {
      const at = FIRST + n * SPACING
      if (at < stretch.from + MARGIN) continue
      const height = Math.max(1.5, bedAt(at, ACROSS) + 2.4) + 0.16 * Math.sin(time * 0.8 + n), yaw = LEFT - 0.55 + 0.1 * Math.sin(time * 0.5 + n), far = at - s > 40
      angles.set(0.06, yaw, 0.05 * Math.sin(time * 0.7 + n))
      this.bodies.add(this.placer.place(at, ACROSS, height, SIZE), far)
      const mouth = MOUTH.clone().multiplyScalar(SIZE).applyAxisAngle(new T.Vector3(0, 1, 0), yaw)
      // Whoever comes closer gets a proper wave.
      const eager = 1 - smoothstep(Math.abs(at - s), 14, 34), wave = -0.35 + (0.12 + 0.42 * eager) * Math.sin(time * (3 + 4 * eager) + n)
      angles.z += wave
      // The arm swings around the shoulder, which stays where it is.
      this.arms.add(this.placer.place(at, ACROSS, height, SIZE, SHOULDER.clone().multiplyScalar(SIZE).applyAxisAngle(new T.Vector3(0, 0, 1), -wave)), far)
      // They breathe out every few seconds.
      springs.push({ at: new T.Vector3(center(at) + ACROSS + mouth.x, height + mouth.y, -at + mouth.z), strength: 0.25 + 0.75 * smoothstep(Math.sin(time * 1.5 + n * 2), 0.1, 0.6) })
    }
    this.bodies.commit()
    this.arms.commit()
  }
}

/** The lids of the treasure chests. They open now and then to let out some air, as in every fish tank. */
class Lids {
  private static readonly HINGE = new T.Vector3(0, 1.2, -0.85)
  private readonly lids: Stamp
  private readonly placer = new Placer()

  constructor(kit: Kit, root: T.Object3D) {
    this.lids = new Stamp(kit.asset('treasure_lid'), 5, root)
  }

  update({ s, anchor, time, stretch }: Frame, springs: Spring[]): void {
    this.lids.clear()
    for (const { name, s: at, across, yaw, size } of ornamentsBetween(Math.max(anchor - 14, stretch.from + MARGIN), Math.min(anchor + 150, stretch.to - MARGIN))) {
      if (name !== 'treasure_chest') continue
      const beat = (time * 0.17 + at * 0.031) % 1, open = smoothstep(beat, 0.2, 0.3) * (1 - smoothstep(beat, 0.72, 0.8)), height = bedAt(at, across) - 0.12
      this.placer.angles.set(-0.12 - 1.05 * open, yaw, 0)
      const hinge = Lids.HINGE.clone().multiplyScalar(size).applyAxisAngle(new T.Vector3(1, 0, 0), 0.12 + 1.05 * open)
      this.lids.add(this.placer.place(at, across, height, size, hinge), at - s > 40)
      springs.push({ at: new T.Vector3(center(at) + across, height + 1.4 * size, -at), strength: open })
    }
    this.lids.commit()
  }
}

/** Everything in and around the hall that moves and is not a fish. */
export class Exhibits {
  readonly root = new T.Group()
  private readonly parade: Parade
  private readonly pool: Pool
  private readonly submarine: Submarine
  private readonly divers: Divers
  private readonly lids: Lids
  private readonly bubbles = new Bubbles()

  constructor(kit: Kit) {
    this.parade = new Parade(kit, this.root)
    this.pool = new Pool(kit, this.root)
    this.submarine = new Submarine(kit, this.root)
    this.divers = new Divers(kit, this.root)
    this.lids = new Lids(kit, this.root)
    this.root.add(this.bubbles.points)
  }

  update(frame: Frame): void {
    const springs: Spring[] = []
    this.parade.update(frame)
    this.pool.update(frame)
    this.submarine.update(frame)
    this.divers.update(frame, springs)
    this.lids.update(frame, springs)
    // The nearest ones come first, and there are more places for them than can be close by.
    this.bubbles.set(springs.sort((a, b) => b.at.z - a.at.z))
  }
}
