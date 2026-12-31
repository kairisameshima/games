import * as T from 'three'
import { atmosphere } from './atmosphere.ts'
import { seeded } from './course.ts'
import { handheld } from './device.ts'
import { center } from './path.ts'
import type { Frame, Scenery } from './scenery.ts'
import { HALL } from './headroom.ts'
import type { Rise } from './sealife.ts'

/** Glass cylinder in the gallery: the middle of its floor, and its size in metres. */
export type Tank = { position: T.Vector3; radius: number; height: number }

type Swarm = { across: readonly [from: number, to: number]; height: readonly [from: number, to: number]; count: number; size: readonly [from: number, to: number] }

/** Around the hall: over the reef, above the roof and beyond the gallery. Across and height are metres from the middle of the deck, a size is the radius of a bell. Where the roof rises, all of them spread out upward with it. */
const SWARMS: readonly Swarm[] = [
  { across: [HALL.left - 12, HALL.left - 2.4], height: [0.5, 9.5], count: 46, size: [0.32, 0.85] },
  { across: [-9, 14], height: [HALL.apex + 1.8, HALL.apex + 5.4], count: 30, size: [0.45, 1.1] },
  { across: [HALL.right + 3, HALL.right + 11], height: [0.5, 8.5], count: 22, size: [0.35, 0.8] },
]
/** Metres behind and ahead of her that they fill, and how fast they fall behind, in metres per second. Slower than she skates, so that each one stays in sight for a while. */
const RANGE = { behind: 10, ahead: 78 }
const DRIFT = { slowest: 2.2, fastest: 5.4 }
/** Share of them that is out in daylight. The others light up toward night. */
const BY_DAY = 0.3
/** Metres over which they fade where a place begins and ends. */
const EDGE = 14
/** Jellies in each tank, and the most tanks that can be in sight. */
const TANKED = 5
const TANKS = 14
const FEWER = handheld ? 0.5 : 1

/** Colour of the bell and of its rim and arms. Pink, violet, ice blue, amber and white. */
const COLORS = [[0xff5ec4, 0xffb0ec], [0x8a5cff, 0xcfa8ff], [0x35b8ff, 0xa8f2ff], [0xff8a3c, 0xffd79a], [0x9fc8ff, 0xffffff]].map(pair => pair.map(hex => new T.Color(hex)))

const vertexShader = /* glsl */`
// x is an angle around the bell, y runs from the crown to the rim or down an arm, z from edge to edge of an arm. The kind is 0 for the bell, 1 for a thread at the rim and 2 for a frilled arm.
attribute float kind;
attribute vec4 life;
attribute vec3 rimColor;
uniform float uTime;
varying vec3 vBell;
varying vec3 vRim;
varying vec4 vPlace;
varying float vFacing;
varying float vStrength;

// Closes quickly and opens slowly.
float beatAt(float t) {
  float x = fract(t);
  return x < 0.3 ? smoothstep(0.0, 0.3, x) : 1.0 - smoothstep(0.3, 1.0, x);
}

vec3 bellAt(float a, float v, float beat) {
  float bend = v * mix(1.78, 2.12, beat);
  float r = sin(bend) * (1.0 - 0.24 * beat * v) * (1.0 + 0.045 * cos(a * 12.0) * v * v * v);
  return vec3(cos(a) * r, cos(bend) * mix(0.62, 0.86, beat) + 0.16 * beat, sin(a) * r);
}

void main() {
  float a = position.x, share = position.y, side = position.z;
  float speed = life.x, phase = life.y, arms = life.z;
  float clock = uTime * speed + phase;
  // The beat runs down the arms like a wave.
  float beat = beatAt(clock - (kind > 0.5 ? 0.45 * share : 0.0));
  vec3 at, normal;
  if (kind < 0.5) {
    at = bellAt(a, share, beat);
    vec3 around = bellAt(a + 0.02, share, beat) - at, down = bellAt(a, share + 0.02, beat) - at;
    // At the crown all columns meet, and the way around has no length.
    normal = normalize(cross(around, down) + vec3(0.0, 1e-5, 0.0));
  } else {
    bool thread = kind < 1.5;
    vec3 root = thread ? bellAt(a, 1.0, beat) : vec3(cos(a) * 0.16, 0.12, sin(a) * 0.16);
    float reach = thread ? 1.5 * arms : 1.35 * arms;
    float spread = thread ? 1.0 - 0.45 * share : 1.0 + 0.5 * share;
    float sway = clock * 2.6 - share * 4.2 + a * 2.0;
    at = vec3(root.x * spread, root.y - reach * share, root.z * spread) + vec3(sin(sway), 0.0, cos(sway * 0.83 + 1.0)) * 0.17 * share * reach;
    float wide = thread ? 0.012 * (1.0 - 0.7 * share) : 0.13 * (1.0 - 0.75 * share) * (1.0 + 0.35 * sin(share * 24.0 + clock * 3.0 + side));
    at += vec3(-sin(a), 0.0, cos(a)) * side * wide;
    at.y += thread ? 0.0 : 0.05 * abs(side) * sin(share * 30.0 + a * 3.0);
    normal = vec3(cos(a), 0.0, sin(a));
  }
  vec4 world = modelMatrix * instanceMatrix * vec4(at, 1.0);
  vec3 view = cameraPosition - world.xyz;
  float range = length(view);
  vFacing = abs(dot(normalize(mat3(instanceMatrix) * normal), view / max(range, 0.01)));
  vPlace = vec4(a, share, side, kind);
  vBell = instanceColor;
  vRim = rimColor;
  // Water swallows light, and nothing may flash right in front of the lens.
  vStrength = life.w * exp(-range * 0.021) * smoothstep(1.2, 5.0, range);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

const fragmentShader = /* glsl */`
uniform float uDusk;
varying vec3 vBell;
varying vec3 vRim;
varying vec4 vPlace;
varying float vFacing;
varying float vStrength;

void main() {
  // Multisampled edges of the thin arms read far past their ends.
  float a = vPlace.x, share = clamp(vPlace.y, 0.0, 1.0), side = clamp(vPlace.z, -1.0, 1.0);
  vec3 color;
  if (vPlace.w < 0.5) {
    // Thin skin is brightest where one looks along it.
    float rim = pow(clamp(1.0 - vFacing, 0.0, 1.0), 2.0);
    float edge = smoothstep(0.86, 1.0, share);
    float canals = pow(abs(cos(a * 8.0)), 18.0) * smoothstep(0.25, 0.6, share) * (1.0 - edge);
    // Four rings, as in the bell of a moon jelly.
    vec2 flat_ = vec2(cos(a), sin(a)) * share, quarter = abs(flat_);
    float ring = 1.0 - smoothstep(0.035, 0.075, abs(length(quarter - 0.26) - 0.15));
    color = vBell * (0.16 + 0.9 * rim + 0.35 * canals) + vRim * (0.75 * edge + 0.5 * rim * rim + 0.6 * ring);
  } else if (vPlace.w < 1.5) {
    color = vRim * 0.75 * (1.0 - share);
  } else {
    color = mix(vBell, vRim, abs(side)) * (0.24 + 0.5 * abs(side)) * (1.0 - share);
  }
  gl_FragColor = vec4(color * mix(0.42, 1.75, uDusk), vStrength);
}
`

const waterVertex = /* glsl */`
varying vec3 vNormalIn;
varying vec3 vView;
varying vec2 vPlace;
void main() {
  vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
  vNormalIn = normal;
  vView = cameraPosition - world.xyz;
  // Around the tank and up, in metres.
  vPlace = vec2(uv.x * 5.3 + world.z, uv.y * 4.1);
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

const waterFragment = /* glsl */`
uniform float uTime;
uniform float uDusk;
varying vec3 vNormalIn;
varying vec3 vView;
varying vec2 vPlace;

float hash(vec2 p) { return fract(sin(dot(p, vec2(41.7, 289.3))) * 43758.5453); }

// Bubbles in columns, each with a pace and a size of its own.
float bubbles(vec2 at, float pace) {
  vec2 grid = vec2(at.x, at.y - uTime * pace) / vec2(0.3, 0.42), cell = floor(grid);
  float seed = hash(cell);
  vec2 off = fract(grid) - 0.5 - 0.3 * vec2(sin(uTime * 2.0 + seed * 40.0) * 0.6, seed - 0.5);
  float r = length(off * vec2(0.3, 0.42)), size = 0.018 + 0.028 * fract(seed * 7.0);
  return step(0.55, seed) * (smoothstep(size * 0.55, size, r) - smoothstep(size, size * 1.25, r));
}

void main() {
  float range = length(vView);
  float facing = abs(dot(normalize(vNormalIn), vView / max(range, 0.01)));
  float edge = pow(clamp(1.0 - facing, 0.0, 1.0), 2.6), up = vPlace.y / 4.1;
  vec3 color = vec3(0.04, 0.42, 0.5) * (0.35 + 0.65 * up * up) + vec3(0.35, 1.0, 1.0) * edge * 0.55;
  color += vec3(0.55, 1.0, 1.0) * (bubbles(vPlace, 0.55) + 0.6 * bubbles(vPlace * 1.4 + 7.0, 0.8));
  gl_FragColor = vec4(color * mix(0.5, 1.15, uDusk), exp(-range * 0.018));
}
`

/** One jelly of radius 1: the bell, threads along its rim and four frilled arms. */
function jellyShape(): T.InstancedBufferGeometry {
  const points: number[] = [], kinds: number[] = [], index: number[] = []
  const patch = (columns: number, rows: number, kind: number, at: (column: number, row: number) => readonly [number, number, number]): void => {
    const first = kinds.length
    for (let row = 0; row <= rows; row++) for (let column = 0; column <= columns; column++) { points.push(...at(column / columns, row / rows)); kinds.push(kind) }
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const corner = first + row * (columns + 1) + column
        index.push(corner, corner + 1, corner + columns + 1, corner + 1, corner + columns + 2, corner + columns + 1)
      }
    }
  }
  const turn = Math.PI * 2
  patch(24, 9, 0, (column, row) => [column * turn, row, 0])
  for (let i = 0; i < 16; i++) patch(1, 6, 1, (column, row) => [(i + 0.5) / 16 * turn, row, column * 2 - 1])
  for (let i = 0; i < 4; i++) patch(2, 9, 2, (column, row) => [(i + 0.5) / 4 * turn, row, column * 2 - 1])
  const geometry = new T.InstancedBufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(points, 3))
  geometry.setAttribute('kind', new T.Float32BufferAttribute(kinds, 1))
  geometry.setIndex(index)
  return geometry
}

type Drifter = { swarm: Swarm; ahead: number; across: number; height: number; pace: number; size: number; phase: number; speed: number; arms: number; color: number; rank: number; lean: number }

/** Jellyfish around the hall and in its tanks. They are drawn as light, so that one shines through the other. */
export class Jellies implements Scenery {
  readonly root = new T.Group()
  private readonly mesh: T.InstancedMesh
  private readonly life: T.InstancedBufferAttribute
  private readonly rims: T.InstancedBufferAttribute
  /** Water in the tanks. */
  private readonly water: T.InstancedMesh
  private readonly drifters: readonly Drifter[]
  private readonly tanksBetween: (from: number, to: number) => readonly Tank[]
  private readonly rise: Rise
  private readonly matrix = new T.Matrix4()
  private readonly at = new T.Vector3()
  private readonly turn = new T.Quaternion()
  private readonly lean = new T.Euler()
  private readonly size = new T.Vector3()
  private count = 0

  constructor(tanksBetween: (from: number, to: number) => readonly Tank[], rise: Rise) {
    this.tanksBetween = tanksBetween
    this.rise = rise
    const random = seeded(97), between = ([from, to]: readonly [number, number]): number => from + (to - from) * random()
    this.drifters = SWARMS.flatMap(swarm => Array.from({ length: Math.round(swarm.count * FEWER) }, () => ({
      swarm, ahead: random() * (RANGE.ahead + RANGE.behind), across: between(swarm.across), height: between(swarm.height), pace: DRIFT.slowest + (DRIFT.fastest - DRIFT.slowest) * random(),
      size: between(swarm.size), phase: random(), speed: 0.34 + 0.2 * random(), arms: 0.7 + 1.3 * random() ** 2, color: Math.floor(random() * COLORS.length), rank: random(), lean: random() * Math.PI * 2,
    })))
    const capacity = this.drifters.length + TANKED * TANKS, geometry = jellyShape()
    this.life = new T.InstancedBufferAttribute(new Float32Array(capacity * 4), 4)
    this.rims = new T.InstancedBufferAttribute(new Float32Array(capacity * 3), 3)
    geometry.setAttribute('life', this.life)
    geometry.setAttribute('rimColor', this.rims)
    this.mesh = new T.InstancedMesh(geometry, new T.ShaderMaterial({
      vertexShader, fragmentShader, uniforms: { uTime: atmosphere.uTime, uDusk: atmosphere.uDusk }, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending,
    }), capacity)
    this.mesh.instanceColor = new T.InstancedBufferAttribute(new Float32Array(capacity * 3), 3)
    this.mesh.frustumCulled = false
    this.mesh.name = 'jellies'
    this.water = new T.InstancedMesh(new T.CylinderGeometry(1, 1, 1, 32, 1, true).translate(0, 0.5, 0), new T.ShaderMaterial({
      vertexShader: waterVertex, fragmentShader: waterFragment, uniforms: { uTime: atmosphere.uTime, uDusk: atmosphere.uDusk }, transparent: true, depthWrite: false, blending: T.AdditiveBlending,
    }), TANKS)
    this.water.frustumCulled = false
    this.water.name = 'tanks'
    this.root.add(this.mesh, this.water)
  }

  update({ s, time, stretch }: Frame): void {
    const span = RANGE.behind + RANGE.ahead, out = BY_DAY + (1 - BY_DAY) * atmosphere.uDusk.value
    this.count = 0
    for (const { ahead, across, height, pace, size, phase, speed, arms, color, rank, lean } of this.drifters) {
      const along = s - RANGE.behind + (((ahead - time * pace) % span) + span) % span
      // They come and go one by one, and none pops up at the far end.
      const strength = T.MathUtils.smoothstep(out - rank, 0, 0.12) * T.MathUtils.smoothstep(s + RANGE.ahead - along, 0, 16) * T.MathUtils.smoothstep(Math.min(along - stretch.from, stretch.to - along), 0, EDGE)
      if (strength > 0.01) this.put(along, across + 0.5 * Math.sin(time * 0.21 + lean), height * (1 + this.rise(along) / HALL.apex) + 0.6 * Math.sin(time * 0.33 + phase * 6.283), size, 0.24, lean + time * 0.1, [speed, phase, arms, strength], color)
    }
    const tanks = this.tanksBetween(Math.max(s - RANGE.behind, stretch.from), Math.min(s + RANGE.ahead * 1.6, stretch.to)).slice(0, TANKS)
    this.water.count = tanks.length
    this.water.instanceMatrix.needsUpdate = true
    for (const [i, { position, radius, height }] of tanks.entries()) {
      this.water.setMatrixAt(i, this.matrix.compose(position, this.turn.identity(), this.size.set(radius, height, radius)))
    }
    for (const { position, radius, height } of tanks) {
      for (let i = 0; i < TANKED; i++) {
        const phase = T.MathUtils.euclideanModulo(i * 0.618 + position.z * 0.137, 1), up = (time * 0.035 + phase) % 1, around = time * 0.2 + i * 2.4
        this.at.set(position.x + Math.cos(around) * radius * 0.42, position.y + height * (0.24 + 0.62 * up), position.z + Math.sin(around) * radius * 0.42)
        this.place(radius * (0.24 + 0.05 * (i % 3)), 0.16, around, [0.42, phase, 0.9, 0.85 * Math.min(1, up * 8, (1 - up) * 8)], T.MathUtils.euclideanModulo(Math.floor(i * 0.4 - position.z / 20), COLORS.length))
      }
    }
    const { mesh } = this
    mesh.count = this.count
    mesh.instanceMatrix.needsUpdate = mesh.instanceColor!.needsUpdate = this.life.needsUpdate = this.rims.needsUpdate = true
  }

  private put(s: number, across: number, height: number, size: number, tilt: number, way: number, life: readonly [number, number, number, number], color: number): void {
    this.at.set(center(s) + across, height, -s)
    this.place(size, tilt, way, life, color)
  }

  private place(size: number, tilt: number, way: number, life: readonly [number, number, number, number], color: number): void {
    const [bell, rim] = COLORS[color]
    this.matrix.compose(this.at, this.turn.setFromEuler(this.lean.set(tilt * Math.cos(way), way, tilt * Math.sin(way))), this.size.setScalar(size))
    this.mesh.setMatrixAt(this.count, this.matrix)
    this.mesh.setColorAt(this.count, bell)
    this.life.setXYZW(this.count, ...life)
    this.rims.setXYZ(this.count, rim.r, rim.g, rim.b)
    this.count++
  }
}
