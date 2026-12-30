import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { atmosphere, skyModel } from './atmosphere.ts'
import { finishGeometry, Stamp, type Kit } from './kit.ts'
import { Dolphins, Floats, Lighthouses, Plane } from './offshore.ts'
import { center } from './path.ts'
import { FLOOR, type Frame } from './scenery.ts'
import { SEA_LEVEL } from './water.ts'

/** The fun park returns at this spacing, so there is always one ahead or beside the skater. */
const PARK_SPACING = 420
const PARK_START = 128
const PARK_WIDTH = 46
const PARK_LENGTH = 66
const PARK_OFFSET = -15
const GULLS = 9
const BOATS = 7

const ridgeVertex = /* glsl */`
attribute float layer;
varying float vLayer;
varying float vHeight;
varying vec3 vDirection;
void main() {
  vLayer = layer;
  vHeight = position.y;
  vDirection = position;
  vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}
`

const ridgeFragment = /* glsl */`
varying float vLayer;
varying float vHeight;
varying vec3 vDirection;
uniform float uDusk;
${skyModel}
void main() {
  vec3 dir = normalize(vDirection);
  vec3 air = skyGradient(normalize(vec3(dir.x, max(dir.y, 0.015), dir.z)));
  vec3 rock = mix(vec3(0.34, 0.2, 0.36), vec3(0.04, 0.035, 0.12), uDusk);
  float solid = mix(0.62, 0.3, vLayer) * smoothstep(-0.01, 0.05, dir.y + 0.02);
  gl_FragColor = vec4(mix(air, rock * dot(air, vec3(0.5)), solid), 1.0);
}
`

/** Hazy headlands on the horizon. They sit at infinity and only turn with the camera. */
function ridges(): T.Mesh {
  const positions: number[] = [], layers: number[] = [], faces: number[] = []
  const wave = (a: number, f: number, p: number): number => Math.sin(a * f + p)
  for (const [layer, base] of [[1, 0.052], [0.45, 0.034], [0, 0.021]] as const) {
    const first = positions.length / 3
    const count = 260
    for (let i = 0; i <= count; i++) {
      // Headlands rise to the left of the sun and behind the town, and leave the open sea clear.
      const a = -Math.PI + 2 * Math.PI * i / count
      const land = Math.max(0, 0.18 + 0.9 * Math.sin(a * 1 + 2.2) + 0.25 * Math.sin(a * 2.7 + layer * 4))
      const crest = base * Math.min(1, land) * (0.72 + 0.22 * wave(a, 9, layer * 5) + 0.13 * wave(a, 23, layer * 9 + 1) + 0.06 * wave(a, 61, layer * 3) + 0.03 * wave(a, 131, 2))
      for (const y of [-0.02, Math.max(-0.015, crest)]) {
        positions.push(Math.sin(a), y, -Math.cos(a))
        layers.push(layer)
      }
      if (i === count) continue
      const v = first + i * 2
      faces.push(v, v + 2, v + 1, v + 1, v + 2, v + 3)
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('layer', new T.Float32BufferAttribute(layers, 1))
  geometry.setIndex(faces)
  const mesh = new T.Mesh(geometry, new T.ShaderMaterial({ vertexShader: ridgeVertex, fragmentShader: ridgeFragment, uniforms: { ...atmosphere }, side: T.DoubleSide, depthWrite: false }))
  mesh.frustumCulled = false
  mesh.renderOrder = 1001
  return mesh
}

/** Decking, edge beams and piles for the ride platform. Local -X points out to sea, -Z down the course. */
function platform(): T.BufferGeometry {
  const parts: T.BufferGeometry[] = [
    finishGeometry(new T.BoxGeometry(PARK_WIDTH, 0.18, PARK_LENGTH, 6, 1, 8).translate(-PARK_WIDTH / 2, -0.09, 0), 'planks', 0xc09a72),
  ]
  for (const x of [0.1, -PARK_WIDTH - 0.1]) parts.push(finishGeometry(new T.BoxGeometry(0.24, 0.5, PARK_LENGTH + 0.4).translate(x, -0.24, 0), 'timber', 0x7d5a42))
  for (const z of [-PARK_LENGTH / 2 - 0.1, PARK_LENGTH / 2 + 0.1]) parts.push(finishGeometry(new T.BoxGeometry(PARK_WIDTH + 0.4, 0.5, 0.24).translate(-PARK_WIDTH / 2, -0.24, z), 'timber', 0x7d5a42))
  for (let i = 0; i <= 6; i++) {
    for (let j = 0; j <= 9; j++) {
      const x = -0.8 - (PARK_WIDTH - 1.6) * i / 6, z = -PARK_LENGTH / 2 + 0.8 + (PARK_LENGTH - 1.6) * j / 9
      parts.push(finishGeometry(new T.CylinderGeometry(0.24, 0.28, 4.6, 8).translate(x, -2.4, z), 'bark', 0x5f4838))
    }
  }
  return mergeGeometries(parts)
}

type Gull = { radius: number; height: number; speed: number; phase: number; drift: number }

export class Coast {
  readonly root = new T.Group()
  private readonly kit: Kit
  private readonly park = new T.Group()
  private readonly rotor: T.Group
  private readonly cabins: Stamp
  private readonly train: T.Group
  private readonly track: [number, number][]
  private readonly ring: T.Group
  private readonly horses: T.Group
  private readonly far: T.Group
  private readonly boats: { group: T.Group; lane: number; pace: number; phase: number }[] = []
  private readonly gulls: Gull[]
  private readonly bodies: Stamp
  private readonly wings: Stamp[]
  private readonly plane: Plane
  private readonly dolphins: Dolphins
  private readonly floats: Floats
  private readonly lighthouses: Lighthouses
  private parkIndex = Number.NaN

  constructor(kit: Kit) {
    this.kit = kit
    this.root.add(ridges(), this.park)

    const base = new T.Mesh(platform(), kit.solid.single)
    base.castShadow = base.receiveShadow = true
    const wheel = kit.mesh('wheel')
    wheel.position.set(-24, 0, -8)
    wheel.rotation.y = 0.5
    this.rotor = kit.mesh('wheel_rotor')
    this.rotor.position.copy(kit.asset('wheel_rotor').origin)
    this.cabins = new Stamp(kit.asset('wheel_cabin'), 20, wheel)
    wheel.add(this.rotor)
    const coaster = kit.mesh('coaster')
    coaster.position.set(-8.5, 0, 8)
    coaster.rotation.y = Math.PI / 2
    this.train = kit.mesh('coaster_train')
    this.track = kit.asset('coaster').data.path as [number, number][]
    coaster.add(this.train)
    const tower = kit.mesh('drop_tower')
    tower.position.set(-39, 0, 14)
    tower.scale.setScalar(1.25)
    this.ring = kit.mesh('drop_ring')
    tower.add(this.ring)
    const carousel = kit.mesh('carousel')
    carousel.position.set(-19, 0, 22)
    this.horses = kit.mesh('carousel_ring')
    carousel.add(this.horses)
    this.park.add(base, wheel, coaster, tower, carousel)
    this.far = kit.mesh('amusement_pier')
    this.root.add(this.far)

    for (let i = 0; i < BOATS; i++) {
      const group = kit.mesh(['sailboat_a', 'sailboat_b', 'sailboat_a', 'yacht'][i % 4])
      this.boats.push({ group, lane: -46 - 34 * i - (i % 3) * 21, pace: 0.7 + (i % 3) * 0.5, phase: i * 1.9 })
      this.root.add(group)
    }
    this.gulls = Array.from({ length: GULLS }, (_, i) => ({ radius: 7 + (i * 5.3) % 16, height: 5.5 + (i * 2.7) % 9, speed: 0.22 + (i * 0.037) % 0.16, phase: i * 2.4, drift: 18 + (i * 13) % 70 }))
    this.bodies = new Stamp(kit.asset('gull'), GULLS, this.root, { shadows: false })
    this.wings = ['gull_wing_l', 'gull_wing_r'].map(name => new Stamp(kit.asset(name), GULLS, this.root, { shadows: false }))
    this.plane = new Plane(kit, this.root)
    this.dolphins = new Dolphins(kit, this.root)
    this.floats = new Floats(kit, this.root)
    this.lighthouses = new Lighthouses(kit, this.root)
  }

  update(frame: Frame): void {
    const { s, time } = frame
    const index = Math.max(0, Math.round((s - PARK_START) / PARK_SPACING + 0.12))
    if (index !== this.parkIndex) {
      this.parkIndex = index
      const at = PARK_START + index * PARK_SPACING
      this.park.position.set(center(at) + PARK_OFFSET, FLOOR + 0.1, -at)
      this.far.position.set(center(at) - 150, SEA_LEVEL + 3.2, -(at + 150))
      this.far.rotation.y = 0.35
    }
    this.rotor.rotation.z = time * 0.16
    this.swingCabins(time)
    this.runTrain(time)
    this.horses.rotation.y = time * 0.5
    // Slow climb, a pause at the top, then a fall that brakes near the ground.
    const cycle = (time / 11) % 1
    const climb = T.MathUtils.smoothstep(cycle, 0.05, 0.62), fall = T.MathUtils.clamp((cycle - 0.74) / 0.12, 0, 1)
    this.ring.position.y = 2 + 16.4 * climb * (1 - (fall < 0.7 ? fall * fall / 0.7 : 0.7 + 0.3 * (1 - ((1 - fall) / 0.3) ** 2)))
    this.sail(s, time)
    this.fly(s, time)
    // The fun park stands on piles right beside the track.
    const park = PARK_START + index * PARK_SPACING, occupied = (at: number): boolean => Math.abs(at - park) < PARK_LENGTH / 2 + 10
    this.plane.update(frame)
    this.dolphins.update(frame, occupied)
    this.floats.update(frame, occupied)
    this.lighthouses.update(frame)
  }

  private swingCabins(time: number): void {
    const { radius, count } = this.kit.asset('wheel_cabin').data as { radius: number; count: number }
    const hub = this.rotor.position
    const matrix = new T.Matrix4(), turn = new T.Quaternion(), axis = new T.Vector3(0, 0, 1), one = new T.Vector3(1, 1, 1)
    this.cabins.clear()
    for (let i = 0; i < count; i++) {
      const a = this.rotor.rotation.z + i / count * Math.PI * 2
      turn.setFromAxisAngle(axis, 0.05 * Math.sin(time * 1.4 + i * 1.7))
      this.cabins.add(matrix.compose(new T.Vector3(hub.x + Math.cos(a) * radius, hub.y + Math.sin(a) * radius, hub.z), turn, one))
    }
    this.cabins.commit()
  }

  private runTrain(time: number): void {
    const { track } = this
    // Faster downhill: remap time so speed follows the drop from the highest point.
    const span = track.length - 1
    const u = (0.5 - 0.5 * Math.cos((time * 0.21) % 1 * Math.PI)) * (span - 8) + 7.5
    const i = Math.floor(u)
    const [x0, y0] = track[i], [x1, y1] = track[Math.min(span, i + 1)]
    this.train.position.set(x0 + (x1 - x0) * (u - i), y0 + (y1 - y0) * (u - i), 0)
    this.train.rotation.z = Math.atan2(y1 - y0, x1 - x0) * 0.8
  }

  private sail(s: number, time: number): void {
    for (const [i, boat] of this.boats.entries()) {
      const loop = 520
      const along = ((i * 83 + time * boat.pace - s) % loop + loop) % loop - 90
      boat.group.position.set(center(s) + boat.lane, SEA_LEVEL + 0.08 * Math.sin(time * 0.9 + boat.phase), -(s + along))
      boat.group.rotation.set(0.02 * Math.sin(time * 0.8 + boat.phase), Math.PI + 0.35 * Math.sin(i * 2.2), 0.05 * Math.sin(time * 0.63 + boat.phase * 2) + (i % 2 ? 0.09 : -0.07))
    }
  }

  private fly(s: number, time: number): void {
    const body = new T.Matrix4(), wing = new T.Matrix4(), turn = new T.Quaternion(), euler = new T.Euler(), one = new T.Vector3(1, 1, 1)
    this.bodies.clear()
    for (const stamp of this.wings) stamp.clear()
    for (const gull of this.gulls) {
      const a = time * gull.speed + gull.phase
      const ahead = s + gull.drift
      const at = new T.Vector3(center(ahead) - 4 + Math.cos(a) * gull.radius, gull.height + 0.9 * Math.sin(a * 2.3), -ahead + Math.sin(a) * gull.radius * 1.3)
      // Beats come in bursts between long glides.
      const effort = T.MathUtils.smoothstep(Math.sin(time * 0.7 + gull.phase * 3), -0.1, 0.5)
      const beat = 0.16 + Math.sin(time * 11 + gull.phase * 5) * 0.62 * effort
      turn.setFromEuler(euler.set(0.32, -a, 0, 'YXZ'))
      this.bodies.add(body.compose(at, turn, one))
      for (const [i, name] of ['gull_wing_l', 'gull_wing_r'].entries()) {
        const side = i ? 1 : -1
        wing.compose(this.kit.asset(name).origin, turn.setFromAxisAngle(new T.Vector3(0, 0, 1), side * beat), one)
        this.wings[i].add(wing.premultiply(body))
      }
    }
    for (const stamp of [this.bodies, ...this.wings]) stamp.commit()
  }
}
