import * as T from 'three'
import { atmosphere } from './atmosphere.ts'
import { clamp, seeded } from './course.ts'
import { Stamp, type Kit } from './kit.ts'
import { center, heading } from './path.ts'
import type { Frame } from './scenery.ts'
import { SEA_LEVEL } from './water.ts'

/** Whether something big stands in the water at a point of the course, so that nothing may swim there. */
export type Occupied = (s: number) => boolean

/** An old plane that circles ahead of her and tows a banner. It keeps her company at any pace. */
export class Plane {
  /** The oval that it flies along, in metres. It is wide, so that the banner can be read most of the time. */
  private static readonly WIDE = 62
  private static readonly LONG = 47
  private static readonly TURN = 0.13
  /** It is larger than a real one, or nobody would see it. */
  private static readonly SIZE = 1.6
  /** Metres from the plane to where its banner begins, and how long that is. */
  private static readonly ROPE = 9
  private static readonly CLOTH = 14
  private readonly plane: T.Group
  private readonly banner: T.Group
  private readonly cloth: { position: T.BufferAttribute; rest: Float32Array }[] = []

  constructor(kit: Kit, root: T.Object3D) {
    this.plane = kit.mesh('plane')
    this.banner = kit.mesh('plane_banner')
    this.banner.traverse(child => {
      if (!(child instanceof T.Mesh)) return
      child.geometry = child.geometry.clone()
      child.frustumCulled = false
      child.castShadow = false
      const position = child.geometry.getAttribute('position') as T.BufferAttribute
      this.cloth.push({ position, rest: Float32Array.from({ length: position.count * 3 }, (_, i) => position.getComponent(Math.floor(i / 3), i % 3)) })
    })
    this.plane.scale.setScalar(Plane.SIZE)
    root.add(this.plane, this.banner)
  }

  private spot(angle: number, target: T.Vector3): T.Vector3 {
    return target.set(-52 + Plane.WIDE * Math.cos(angle), 23 + 3 * Math.sin(angle * 1.7), -104 + Plane.LONG * Math.sin(angle))
  }

  update({ s, time }: Frame): void {
    const { WIDE, LONG, TURN, ROPE, SIZE, CLOTH } = Plane, angle = time * TURN
    const here = this.spot(angle, new T.Vector3()), ahead = this.spot(angle + 0.02, new T.Vector3()).sub(here)
    this.plane.position.set(center(s) + here.x, here.y, -s + here.z)
    this.plane.rotation.set(-Math.atan2(ahead.y, Math.hypot(ahead.x, ahead.z)), Math.atan2(ahead.x, ahead.z), 0.26 * Math.cos(angle - 0.6), 'YXZ')
    this.banner.position.set(center(s), 0, -s)
    // The cloth follows the way that the plane has come, and ripples more toward its end.
    const steps = 44, step = (ROPE + CLOTH * SIZE + 0.5) / steps, path: T.Vector3[] = []
    let a = angle
    for (let i = 0; i <= steps; i++) {
      path.push(this.spot(a, new T.Vector3()))
      a -= step / Math.hypot(WIDE * Math.sin(a), LONG * Math.cos(a))
    }
    for (const { position, rest } of this.cloth) {
      for (let i = 0; i < position.count; i++) {
        const behind = -rest[i * 3 + 2] * SIZE, at = (behind + ROPE) / step, k = Math.min(steps - 1, Math.floor(at)), from = path[k], to = path[k + 1], share = at - k
        const dx = to.x - from.x, dz = to.z - from.z, long = Math.hypot(dx, dz), ripple = (0.05 + behind * 0.03) * Math.sin(behind * 0.95 - time * 5) + rest[i * 3]
        position.setXYZ(i, from.x + dx * share - dz / long * ripple, from.y + (to.y - from.y) * share - 0.35 + rest[i * 3 + 1] * SIZE + 0.1 * Math.sin(behind * 0.6 - time * 3.4), from.z + dz * share + dx / long * ripple)
      }
      position.needsUpdate = true
    }
  }
}

/** Dolphins that leap out of the water beside her, a few at a time. */
export class Dolphins {
  private static readonly POD = 3
  private static readonly PAUSE = 7.5
  /** Seconds that a leap takes, how far and how high it leads, and the seconds from one of them to the next. */
  private static readonly LEAP = { time: 1.55, long: 7.4, high: 2.9, after: 0.42 }
  private static readonly SPRAY = 0.75
  private readonly bodies: Stamp
  private readonly splashes: Stamp
  private readonly random = seeded(0x51ea)
  /** When the next leaps begin, and where, which is decided right then. */
  private begins = 4
  private from: number | null = null
  private across = 0
  private last = { s: 0, time: 0 }
  private readonly matrix = new T.Matrix4()
  private readonly turn = new T.Quaternion()
  private readonly angles = new T.Euler(0, 0, 0, 'YXZ')

  constructor(kit: Kit, root: T.Object3D) {
    this.bodies = new Stamp(kit.asset('dolphin'), Dolphins.POD, root, { shadows: false })
    this.splashes = new Stamp(kit.asset('splash'), Dolphins.POD * 2, root, { shadows: false })
  }

  update({ s, time, stretch }: Frame, occupied: Occupied): void {
    const { POD, PAUSE, LEAP, SPRAY } = Dolphins, total = LEAP.time + LEAP.after * (POD - 1) + SPRAY
    const pace = clamp((s - this.last.s) / Math.max(1e-3, time - this.last.time), 0, 45)
    this.last = { s, time }
    if (time > this.begins + total || time < this.begins - PAUSE * 2) {
      this.begins = time + PAUSE * (0.6 + this.random() * 0.8)
      this.from = null
    }
    if (time >= this.begins && this.from === null) {
      // Where she will see them best while they are in the air.
      const from = s + 27 + pace * LEAP.time * 0.8
      if (occupied(from) || from > stretch.to - 20) this.begins = time + 2
      else {
        this.from = from
        this.across = -13.5 - this.random() * 4
      }
    }
    this.bodies.clear()
    this.splashes.clear()
    if (this.from !== null) for (let i = 0; i < POD; i++) this.leap(this.from + i * 1.5, i, time - this.begins - i * LEAP.after)
    this.bodies.commit()
    this.splashes.commit()
  }

  private leap(along: number, i: number, passed: number): void {
    const { LEAP, SPRAY } = Dolphins, t = passed / LEAP.time, across = this.across + (i % 2) * 1.6
    if (t >= 0 && t <= 1) {
      const s = along + LEAP.long * t, rise = 4 * LEAP.high * (1 - 2 * t) / LEAP.long
      this.angles.set(-Math.atan(rise), heading(s) + Math.PI, 0.16 * Math.sin(i * 2 + 1))
      this.matrix.compose(new T.Vector3(center(s) + across, SEA_LEVEL - 0.5 + 4 * LEAP.high * t * (1 - t), -s), this.turn.setFromEuler(this.angles), new T.Vector3(1.7, 1.7, 1.7))
      this.bodies.add(this.matrix)
    }
    // Water flies up where it comes out and where it goes in again.
    for (const [s, since] of [[along + LEAP.long * 0.1, passed - LEAP.time * 0.05], [along + LEAP.long * 0.92, passed - LEAP.time * 0.9]]) {
      const k = since / SPRAY
      if (k <= 0 || k >= 1) continue
      const wide = 0.6 + 1.4 * Math.sqrt(k), high = 2.1 * Math.sin(Math.PI * Math.min(1, k * 1.08 + 0.02))
      this.splashes.add(this.matrix.compose(new T.Vector3(center(s) + across, SEA_LEVEL - 0.05, -s), this.turn.identity(), new T.Vector3(wide, Math.max(0.02, high), wide)))
    }
  }
}

/** Blown-up flamingos that drift between the track and the open sea, some of them with somebody in the middle. */
export class Floats {
  private static readonly SPACING = 31
  private static readonly LIMIT = 10
  private readonly floats: Stamp
  private readonly guests: Stamp
  private readonly matrix = new T.Matrix4()
  private readonly turn = new T.Quaternion()
  private readonly angles = new T.Euler(0, 0, 0, 'YXZ')

  constructor(kit: Kit, root: T.Object3D) {
    this.floats = new Stamp(kit.asset('flamingo'), Floats.LIMIT, root, { tinted: true })
    this.guests = new Stamp(kit.asset('person_sit_b'), Floats.LIMIT, root, { shadows: false, tinted: true })
  }

  update({ s, time, stretch }: Frame, occupied: Occupied): void {
    const { SPACING, LIMIT } = Floats
    this.floats.clear()
    this.guests.clear()
    const first = Math.ceil((Math.max(s - 14, stretch.from + 8)) / SPACING)
    for (let n = first; n < first + LIMIT && n * SPACING < stretch.to - 30; n++) {
      const random = seeded(Math.imul(n + 1200, 2654435761)), at = n * SPACING + random() * 14, across = -10.6 - random() * 4.4
      if (occupied(at) || random() < 0.3) continue
      const drift = 0.6 * Math.sin(time * 0.14 + n), bob = 0.07 * Math.sin(time * 1.3 + n * 2)
      this.angles.set(0.05 * Math.sin(time * 1.1 + n), random() * 6.28 + 0.4 * Math.sin(time * 0.2 + n), 0.06 * Math.sin(time * 0.9 + n * 1.7))
      const place = new T.Vector3(center(at) + across + drift, SEA_LEVEL + bob, -at)
      this.matrix.compose(place, this.turn.setFromEuler(this.angles), new T.Vector3(1.15, 1.15, 1.15))
      this.floats.add(this.matrix, at - s > 60)
      if (random() < 0.6) this.guests.add(this.matrix.compose(place.setY(place.y - 0.32), this.turn, new T.Vector3(1, 1, 1)), false, new T.Color(random(), random(), 0))
    }
    this.floats.commit()
    this.guests.commit()
  }
}

/** A lighthouse out on the water now and then. Its light goes around once it gets dark. */
export class Lighthouses {
  private static readonly SPACING = 420
  private static readonly FIRST = 330
  private static readonly ACROSS = -96
  private static readonly LAMP = 31.2
  private readonly houses: readonly { group: T.Group; beams: T.Mesh }[]

  constructor(kit: Kit, root: T.Object3D) {
    this.houses = [0, 1].map(() => {
      const group = kit.mesh('lighthouse'), beams = new T.Mesh(beamGeometry(), beamMaterial())
      beams.position.y = Lighthouses.LAMP
      beams.frustumCulled = false
      beams.renderOrder = 15
      group.add(beams)
      root.add(group)
      return { group, beams }
    })
  }

  update({ s, time }: Frame): void {
    const { SPACING, FIRST, ACROSS } = Lighthouses, first = Math.max(0, Math.ceil((s - 60 - FIRST) / SPACING))
    // The next one is there as well, so that none appears while it is in sight.
    for (const [i, { group, beams }] of this.houses.entries()) {
      const at = FIRST + (first + i) * SPACING
      group.position.set(center(at) + ACROSS, SEA_LEVEL, -at)
      group.rotation.y = 0.6
      beams.rotation.y = time * 0.7
      beams.visible = atmosphere.uDusk.value > 0.2
    }
  }
}

const BEAM = { long: 120, narrow: 0.7, wide: 7 }

/** Two flat wedges in opposite directions, crossed with two upright ones, so that they have some body from everywhere. */
function beamGeometry(): T.BufferGeometry {
  const positions: number[] = [], along: number[] = [], faces: number[] = []
  for (const way of [1, -1]) {
    for (const upright of [false, true]) {
      const first = positions.length / 3
      for (const [t, wide] of [[0, BEAM.narrow], [1, BEAM.wide]]) {
        for (const side of [-1, 1]) {
          const off = side * wide
          positions.push(way * (1.4 + BEAM.long * t), upright ? off : 0, upright ? 0 : off)
          along.push(t, side)
        }
      }
      faces.push(first, first + 1, first + 2, first + 2, first + 1, first + 3)
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('along', new T.Float32BufferAttribute(along, 2))
  geometry.setIndex(faces)
  return geometry
}

function beamMaterial(): T.Material {
  return new T.ShaderMaterial({
    vertexShader: /* glsl */`
      attribute vec2 along;
      varying vec2 vAlong;
      void main() {
        vAlong = along;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */`
      varying vec2 vAlong;
      uniform float uDusk;
      void main() {
        // Multisampled edges can lie a little outside, and a negative number has no such power.
        float edge = max(0.0, 1.0 - vAlong.y * vAlong.y), fade = pow(max(0.0, 1.0 - vAlong.x), 1.6);
        gl_FragColor = vec4(vec3(1.0, 0.86, 0.58) * 0.62, edge * edge * fade * smoothstep(0.25, 0.8, uDusk));
      }`,
    uniforms: { uDusk: atmosphere.uDusk }, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
  })
}
