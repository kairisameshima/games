import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { atmosphere } from './atmosphere.ts'
import { Swans, Train } from './bustle.ts'
import { seeded } from './course.ts'
import { handheld } from './device.ts'
import { finishGeometry, part, Stamp, type Kit } from './kit.ts'
import { mountains } from './mountains.ts'
import { center, heading } from './path.ts'
import type { Stretch } from './route.ts'
import { clearAt, FLOOR, type Frame, type Peak, type Scenery } from './scenery.ts'
import { SEA_LEVEL } from './water.ts'

const CHUNK = 26
/** The visible stretch is laid out again each time the skater has covered this many metres. */
const STEP = 13
const BEHIND = 12
const MARGIN = 3
const AHEAD = 248
/** Length of the stretch with full detail and shadows. */
const NEAR = handheld ? 70 : 84
/** Where the track's own ground ends and the river bank may begin. */
const BANK_EDGE = -4.3
const LEFT = Math.PI / 2
const TOWARD_WATER = Math.PI
const TOWARD_TRACK = -Math.PI / 2
/** The viaduct: metres from the track, along one arch, and up to its deck, with rails on it. */
const VIADUCT = { across: -52, span: 9, deck: SEA_LEVEL + 5.65, rails: 0.12 }
/** Metres before and behind her within which the other side of the river is there. It is seen over a longer way than the rest. */
const FAR = { behind: 60, ahead: 400 }
const GARLAND_SPAN = 12.4
const GARLAND_SAG = 1.1

/** Metres from the track to the street on the other side, and along one piece of it. */
const TOWN_ACROSS = -90
const PIECE = 30
/** What stands on one piece of the far bank: metres along it, metres behind the street, and its size. All of it faces the river. */
type Spot = readonly [name: string, along: number, behind: number, size?: number]
const HOUSES: readonly Spot[] = [['town_house_a', -11, 5], ['town_house_b', -2, 5.6], ['town_house_a', 7, 5], ['town_house_b', 1.4, 18], ['town_house_a', -8.6, 19], ['town_tree', 13, 6, 1.2], ['town_tree', 11, 17, 1.6]]
const TOWN: readonly (readonly Spot[])[] = [
  [['castle', 0, 34, 1.15], ['town_tree', -13, 9, 1.3], ['town_tree', -9.4, 14, 1.7], ['town_tree', 8.8, 12, 1.5], ['town_tree', 13, 8, 1.2], ['town_tree', -2, 9, 1]],
  HOUSES,
  [['bathhouse', -6, 5], ['town_house_a', 6.4, 5], ['town_tree', 12.6, 7, 1.5], ['town_house_b', 5, 18], ['town_tree', -13.4, 8, 1.3]],
  HOUSES,
  [['pagoda', 1, 15], ['town_tree', -8.6, 8, 1.6], ['town_tree', -13, 12, 1.3], ['town_tree', 9.8, 9, 1.5], ['town_house_a', 13, 20], ['town_tree', 5.4, 6, 1]],
  [['town_house_b', -9, 5.6], ['town_tree', -1.4, 7, 1.4], ['town_house_a', 6, 5], ['town_house_b', 13, 18], ['town_tree', 12.4, 6, 1.2]],
]
/** Metres from one gate in the water to the next, and to the track. */
const GATES = { spacing: 208, first: 120, across: -27 }

const GINKGOS = ['ginkgo_a', 'ginkgo_b', 'ginkgo_c', 'ginkgo_green'] as const
const MAPLES = ['maple_a', 'maple_b', 'maple_green'] as const
const DRIFTS = ['leaf_drift_a', 'leaf_drift_b'] as const

/** Most copies of each asset that can be inside the visible stretch at once. */
const LIMITS: Readonly<Record<string, number>> = {
  ginkgo_a: 64, ginkgo_b: 64, ginkgo_c: 48, ginkgo_green: 30, maple_a: 64, maple_b: 56, maple_green: 30,
  leaf_drift_a: 160, leaf_drift_b: 160, bench: 16, railing: 70, float_lantern: 60, swan_landing: 4, spider_lily: 90, pampas: 110,
  viaduct: 54, far_bank: 18, castle: 4, pagoda: 4, bathhouse: 4, town_house_a: 50, town_house_b: 40, town_tree: 70, torii: 4,
}
/** Colours for the trees and houses of the town. Multiplied over the model's own ones. */
const TINTS = [new T.Color(1, 1, 1), new T.Color(1.12, 0.74, 0.5), new T.Color(0.66, 1.02, 0.6), new T.Color(1.08, 0.94, 0.7), new T.Color(1.1, 0.6, 0.42)]
const SHADES = [new T.Color(1, 1, 1), new T.Color(0.92, 0.9, 0.96), new T.Color(1.05, 0.96, 0.84)]
/** Only seen from afar, so they cast no shadows. */
const DISTANT: ReadonlySet<string> = new Set(['viaduct', 'far_bank', ...TOWN.flat().map(([name]) => name)])
/** Flowers beyond this many metres would only cost time. */
const FLOWERS = 95

/** Metres between two bends of a long piece of the bank. */
const BEND = 1.3

/** A block that runs along the bank, with enough corners to follow the bends of the track. */
function longBlock(width: number, height: number, depth: number, x: number, y: number, z: number, finish: string, tint: number): T.BufferGeometry {
  return finishGeometry(new T.BoxGeometry(width, height, depth, 1, 1, Math.ceil(depth / BEND)).translate(x, y, z), finish, tint)
}

/** A few blades of grass. Both sides of each one are lit like the ground that they stand on. */
function tuft(x: number, z: number, random: () => number): T.BufferGeometry {
  const positions: number[] = []
  for (let i = 0; i < 4; i++) {
    const a = random() * Math.PI * 2, high = 0.09 + random() * 0.13, wide = 0.011 + random() * 0.008, lean = 0.02 + random() * 0.07
    const foot = [x + (random() - 0.5) * 0.09, z + (random() - 0.5) * 0.09], c = Math.cos(a), s = Math.sin(a)
    const left = [foot[0] - s * wide, 0, foot[1] + c * wide], right = [foot[0] + s * wide, 0, foot[1] - c * wide], tip = [foot[0] + c * lean, high, foot[1] + s * lean]
    positions.push(...left, ...right, ...tip, ...right, ...left, ...tip)
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(positions.map((_, i) => i % 3 === 1 ? 1 : 0), 3))
  return finishGeometry(geometry, 'cloth', [0x7a9a48, 0x5f8238, 0x94a850, 0x6c8c3e][Math.floor(random() * 4)])
}

/** A lawn with darker and drier patches. */
function lawn(width: number, length: number, random: () => number): T.BufferGeometry {
  const geometry = finishGeometry(new T.BoxGeometry(width, 0.16, length, 5, 1, Math.ceil(length / BEND)).translate(-width / 2, -0.08, -length / 2), 'sand', 0x7c9a4a)
  const position = geometry.getAttribute('position'), color = geometry.getAttribute('color'), dry = new T.Color(0xa8a058), fresh = new T.Color(0x5c8238), tint = new T.Color()
  const phase = random() * 9
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), z = position.getZ(i)
    // It repeats with the length of the bank, so that no seam shows between two of them.
    const turn = 2 * Math.PI * z / length, patch = 0.5 + 0.25 * Math.sin(turn * 5 + x * 2.6 + phase) + 0.25 * Math.sin(turn * 9 - x * 4.1 + phase * 2)
    tint.lerpColors(fresh, dry, patch)
    color.setXYZ(i, tint.r, tint.g, tint.b)
  }
  return geometry
}

/** One chunk of stone-and-concrete river bank: a grass shoulder over a terraced revetment down to the water.
 * Straight, and spans local Z from 0 to minus its length. `Banks` bends it to its place beside the track. */
function bank(seed: number): T.BufferGeometry {
  const parts: T.BufferGeometry[] = [], length = CHUNK
  const lawnDepth = 2.3
  const random = seeded(seed)
  parts.push(lawn(lawnDepth, length, random))
  parts.push(longBlock(0.16, 0.16, length, 0.08, 0.06, -length / 2, 'plaster', 0xb7b0a0))
  // Toward the track the bank ends in a wall, or she would see under the lawn from above a gap.
  const wall = FLOOR - SEA_LEVEL + 0.25
  parts.push(longBlock(0.12, wall, length, 0.06, -wall / 2, -length / 2, 'plaster', 0x968d78))
  const steps = 6, runDepth = 2.7, drop = FLOOR - (SEA_LEVEL - 0.25)
  for (let i = 0; i < steps; i++) {
    const x0 = -lawnDepth - (i * runDepth) / steps, x1 = x0 - runDepth / steps
    const top = FLOOR - (i * drop) / steps
    const bottom = SEA_LEVEL - 0.25
    const tone = i % 2 ? 0x968d78 : 0x7e8a7c
    parts.push(longBlock(x0 - x1 + 0.03, top - bottom, length - 0.1, (x0 + x1) / 2, (top + bottom) / 2, -length / 2, 'plaster', tone))
  }
  for (let i = 0; i < length * 9; i++) parts.push(tuft(-0.15 - random() * (lawnDepth - 0.3), -random() * length, random))
  return mergeGeometries(parts)
}

/** Banks that differ in their grass. Building one takes longer than a frame lasts, so they are made while loading. */
const BANK_KINDS = 3
/** More than can be in sight at once, and a multiple of the kinds, so that a chunk always gets the same kind. */
const BANK_PLACES = 12

/** The river bank. Every piece in sight is bent along the track, because a straight one would drift metres away from it. */
class Banks {
  readonly root = new T.Group()
  private readonly kinds = Array.from({ length: BANK_KINDS }, (_, i) => bank(i + 1))
  private readonly places: { mesh: T.Mesh; laid: string }[]

  constructor(material: T.Material) {
    this.places = Array.from({ length: BANK_PLACES }, (_, i) => {
      const kind = this.kinds[i % BANK_KINDS], geometry = new T.BufferGeometry()
      for (const name of ['uv', 'color', 'finish']) geometry.setAttribute(name, kind.getAttribute(name))
      for (const name of ['position', 'normal']) geometry.setAttribute(name, kind.getAttribute(name).clone())
      geometry.setIndex(kind.index)
      const mesh = new T.Mesh(geometry, material)
      mesh.position.y = FLOOR
      mesh.receiveShadow = true
      mesh.frustumCulled = false
      this.root.add(mesh)
      return { mesh, laid: '' }
    })
  }

  hide(): void {
    for (const { mesh } of this.places) mesh.visible = false
  }

  /** Shows the bank of a chunk, squeezed into what is left of it where the stretch begins or ends. */
  lay(k: number, start: number, end: number): void {
    const index = ((k % BANK_PLACES) + BANK_PLACES) % BANK_PLACES, place = this.places[index], { mesh } = place
    mesh.visible = true
    const laid = `${start} ${end}`
    if (laid === place.laid) return
    place.laid = laid
    mesh.position.z = -start
    const kind = this.kinds[index % BANK_KINDS], share = (end - start) / CHUNK
    const from = kind.getAttribute('position'), facing = kind.getAttribute('normal')
    const position = mesh.geometry.getAttribute('position'), normal = mesh.geometry.getAttribute('normal')
    const direction = new T.Vector3()
    for (let i = 0; i < position.count; i++) {
      const z = from.getZ(i) * share, s = start - z
      position.setXYZ(i, center(s) + BANK_EDGE + from.getX(i), from.getY(i), z)
      direction.fromBufferAttribute(facing, i)
      direction.z -= Math.tan(heading(s)) * direction.x
      direction.normalize()
      normal.setXYZ(i, direction.x, direction.y, direction.z)
    }
    position.needsUpdate = normal.needsUpdate = true
  }
}

/** Every fifth chunk is open water, with a landing for boats. */
function bankAt(k: number): boolean {
  return ((k % 5) + 5) % 5 !== 4
}

/** Whether there is ground to the left of the track at a point. */
export function banked(s: number): boolean {
  return bankAt(Math.floor(s / CHUNK))
}

/** A simple catenary cord strung with warm paper-lantern glows, hung above the track like bunkasai night decorations. */
function lanternGarland(span: number, sag: number): T.BufferGeometry {
  const parts: T.BufferGeometry[] = []
  const at = (t: number): T.Vector3 => new T.Vector3(span * t, -sag * 4 * t * (1 - t), 0)
  const cable = new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => at(i / 12))), 24, 0.012, 4)
  parts.push(finishGeometry(cable, 'rubber', 0x1c1a26))
  const colors = [0xff8a4a, 0xffd27a, 0xff5a6a, 0xffd27a]
  for (let i = 1; i < 8; i++) {
    const p = at(i / 8)
    parts.push(finishGeometry(new T.CylinderGeometry(0.02, 0.028, 0.05, 6, 1, true).translate(p.x, p.y - 0.03, p.z), 'rubber', 0x1c1a26))
    parts.push(finishGeometry(new T.SphereGeometry(0.075, 8, 6).scale(1, 1.2, 1).translate(p.x, p.y - 0.14, p.z), 'lamp', colors[i % colors.length]))
  }
  return mergeGeometries(parts)
}

// ------------------------------------------------------------------ fireworks --

type Shell = { start: number; rise: number; life: number; launch: T.Vector3; apex: T.Vector3; color: T.Color; color2: T.Color; type: number }

const SHELL_COUNT = 4
const SPARKS_PER_SHELL = 360
const HANABI_COLORS = [0xff5a3c, 0xffd24a, 0x4ad8ff, 0xff5ac0, 0x9cff6a, 0xffffff, 0xb088ff]

const fireworkVertex = /* glsl */`
attribute float aShell;
attribute vec3 aDir;
attribute float aRing;
attribute float aVar;
uniform float uTime;
uniform vec3 uLaunch[${SHELL_COUNT}];
uniform vec3 uApex[${SHELL_COUNT}];
uniform float uStart[${SHELL_COUNT}];
uniform float uRise[${SHELL_COUNT}];
uniform float uLife[${SHELL_COUNT}];
uniform float uShellType[${SHELL_COUNT}];
uniform vec3 uColor[${SHELL_COUNT}];
uniform vec3 uColor2[${SHELL_COUNT}];
uniform float uMirror;
uniform float uWaterLevel;
uniform float uPixelRatio;
uniform float uDusk;
varying vec3 vColor;
varying float vAlpha;
float hash(float n) { return fract(sin(n * 91.345) * 47453.5453); }
void main() {
  int i = int(aShell + 0.5);
  float start = uStart[i];
  float rise = uRise[i];
  float life = uLife[i];
  float u = uTime - start;
  vec3 pos;
  float alpha = 0.0;
  float size = 2.6;
  float mixed = 0.0;
  if (u < 0.0) {
    pos = uLaunch[i];
  } else if (u < rise) {
    // A short tail of sparks trailing the rising shell, each a little behind by its own aVar.
    float t = clamp(u / rise - aVar * 0.22, 0.0, 1.0);
    pos = mix(uLaunch[i], uApex[i], t);
    alpha = aRing < 0.5 ? (1.0 - aVar * 0.6) : 0.0;
    size = 3.6 * (1.0 - aVar * 0.5);
  } else {
    float t = clamp((u - rise) / life, 0.0, 1.0);
    float type = uShellType[i];
    vec3 dir = aDir;
    if (type > 1.5) {
      // Ring/double-ring: flatten the spread into a disc, two radius bands picked by aVar.
      float band = aVar < 0.5 ? 1.0 : 0.72;
      dir = normalize(vec3(cos(aRing), 0.12, sin(aRing))) * band;
    }
    float spread = 15.0 + aVar * 10.0;
    float eased = 1.0 - pow(1.0 - t, 2.2);
    float gravity = type > 0.5 && type < 1.5 ? 2.8 : 1.2;
    pos = uApex[i] + dir * spread * eased;
    pos.y -= gravity * t * t * 3.6;
    float fade = type > 0.5 && type < 1.5 ? (1.0 - smoothstep(0.2, 1.0, t)) : (1.0 - smoothstep(0.5, 1.0, t));
    // A last glitter: a share of the sparks blink rapidly just before they die out.
    float glitter = step(0.78, t) * step(0.5, hash(aVar * 133.7 + floor(u * 24.0)));
    alpha = aRing < 0.5 ? max(fade, glitter * smoothstep(0.78, 0.86, t) * (1.0 - t)) : 0.0;
    size = mix(2.8, 0.7, t);
    // Some shells crackle into a second colour as they fade, like real two-break hanabi shells.
    mixed = smoothstep(0.35, 0.95, t);
  }
  if (uMirror > 0.5) pos.y = 2.0 * uWaterLevel - pos.y;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = size * uPixelRatio * 420.0 / max(1.0, -mv.z);
  vAlpha = alpha * (uMirror > 0.5 ? 0.4 : 1.0) * smoothstep(0.35, 0.65, uDusk);
  vColor = mix(uColor[i], uColor2[i], mixed);
}
`
const fireworkFragment = /* glsl */`
varying vec3 vColor;
varying float vAlpha;
void main() {
  if (vAlpha < 0.01) discard;
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float glow = (1.0 - smoothstep(0.0, 0.5, d));
  gl_FragColor = vec4(vColor * glow * 3.0, vAlpha * glow);
}
`

class Fireworks {
  readonly sparks: T.Points
  readonly reflection: T.Points
  private readonly shells: Shell[]
  private readonly uLaunch: T.Vector3[]
  private readonly uApex: T.Vector3[]
  private readonly uStart: Float32Array
  private readonly uRise: Float32Array
  private readonly uLife: Float32Array
  private readonly uShellType: Float32Array
  private readonly uColor: T.Color[]
  private readonly uColor2: T.Color[]
  private readonly random = seeded(0xf12e2b1)
  private next = 0

  constructor() {
    const count = SHELL_COUNT * SPARKS_PER_SHELL
    const aShell = new Float32Array(count), aDir = new Float32Array(count * 3), aRing = new Float32Array(count), aVar = new Float32Array(count)
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let s = 0; s < SHELL_COUNT; s++) {
      for (let i = 0; i < SPARKS_PER_SHELL; i++) {
        const idx = s * SPARKS_PER_SHELL + i
        aShell[idx] = s
        const y = 1 - (2 * i) / (SPARKS_PER_SHELL - 1)
        const r = Math.sqrt(Math.max(0, 1 - y * y))
        const a = golden * i
        aDir.set([Math.cos(a) * r, y, Math.sin(a) * r], idx * 3)
        aRing[idx] = (i / SPARKS_PER_SHELL) * Math.PI * 2
        aVar[idx] = (i * 37) % 97 / 97
      }
    }
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(count * 3), 3))
    geometry.setAttribute('aShell', new T.Float32BufferAttribute(aShell, 1))
    geometry.setAttribute('aDir', new T.Float32BufferAttribute(aDir, 3))
    geometry.setAttribute('aRing', new T.Float32BufferAttribute(aRing, 1))
    geometry.setAttribute('aVar', new T.Float32BufferAttribute(aVar, 1))
    geometry.boundingSphere = new T.Sphere(new T.Vector3(), 400)

    this.uLaunch = Array.from({ length: SHELL_COUNT }, () => new T.Vector3())
    this.uApex = Array.from({ length: SHELL_COUNT }, () => new T.Vector3())
    this.uStart = new Float32Array(SHELL_COUNT).fill(-100)
    this.uRise = new Float32Array(SHELL_COUNT)
    this.uLife = new Float32Array(SHELL_COUNT)
    this.uShellType = new Float32Array(SHELL_COUNT)
    this.uColor = Array.from({ length: SHELL_COUNT }, () => new T.Color())
    this.uColor2 = Array.from({ length: SHELL_COUNT }, () => new T.Color())
    this.shells = Array.from({ length: SHELL_COUNT }, () => ({ start: -100, rise: 1.3, life: 2.2, launch: new T.Vector3(), apex: new T.Vector3(), color: new T.Color(), color2: new T.Color(), type: 0 }))

    const uniforms = {
      uTime: atmosphere.uTime, uDusk: atmosphere.uDusk, uLaunch: { value: this.uLaunch }, uApex: { value: this.uApex }, uStart: { value: this.uStart },
      uRise: { value: this.uRise }, uLife: { value: this.uLife }, uShellType: { value: this.uShellType },
      uColor: { value: this.uColor }, uColor2: { value: this.uColor2 }, uMirror: { value: 0 }, uWaterLevel: { value: SEA_LEVEL },
      uPixelRatio: { value: Math.min(2, window.devicePixelRatio || 1) },
    }
    const material = new T.ShaderMaterial({ vertexShader: fireworkVertex, fragmentShader: fireworkFragment, uniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending })
    this.sparks = new T.Points(geometry, material)
    this.sparks.frustumCulled = false
    const reflectUniforms = { ...uniforms, uMirror: { value: 1 } }
    this.reflection = new T.Points(geometry, new T.ShaderMaterial({ vertexShader: fireworkVertex, fragmentShader: fireworkFragment, uniforms: reflectUniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending }))
    this.reflection.frustumCulled = false
  }

  update(s: number, time: number): void {
    if (atmosphere.uDusk.value < 0.45) return
    for (let i = 0; i < SHELL_COUNT; i++) {
      const shell = this.shells[i]
      if (time < shell.start + shell.rise + shell.life) continue
      const ahead = s + 120 + this.random() * 80
      shell.launch.set(center(ahead) - 90 - this.random() * 60, SEA_LEVEL + 0.3, -ahead)
      shell.apex.set(shell.launch.x + (this.random() - 0.5) * 6, SEA_LEVEL + 40 + this.random() * 30, shell.launch.z + (this.random() - 0.5) * 6)
      shell.rise = 1.3 + this.random() * 0.6
      shell.life = 2.6 + this.random() * 1.4
      shell.type = Math.floor(this.random() * 3)
      shell.color.setHex(HANABI_COLORS[Math.floor(this.random() * HANABI_COLORS.length)])
      shell.color2.setHex(HANABI_COLORS[Math.floor(this.random() * HANABI_COLORS.length)])
      // Launches overlap heavily, so at least one shell is always somewhere in its bloom.
      shell.start = time + 0.2 + this.next * 0.5 + this.random() * 0.7
      this.next = (this.next + 1) % SHELL_COUNT
      this.uLaunch[i].copy(shell.launch)
      this.uApex[i].copy(shell.apex)
      this.uStart[i] = shell.start
      this.uRise[i] = shell.rise
      this.uLife[i] = shell.life
      this.uShellType[i] = shell.type
      this.uColor[i].copy(shell.color)
      this.uColor2[i].copy(shell.color2)
    }
  }
}

// ------------------------------------------------------------------- scenery --


export class Riverside implements Scenery {
  readonly root = new T.Group()
  private readonly stamps = new Map<string, Stamp>()
  private readonly fireworks = new Fireworks()
  private readonly banks: Banks
  private lift: Frame['lift'] = () => 0
  private peaks: readonly Peak[] = []
  private readonly train: Train
  private readonly swans: Swans
  private readonly boats: { group: T.Group; lane: number; pace: number; phase: number }[] = []
  private readonly herons: { group: T.Group; lane: number; phase: number }[] = []
  private start = Number.NaN
  /** Where boats wait, along the part that is laid out. */
  private readonly landings: number[] = []
  private stretch: Stretch = { from: 0, to: 0 }

  private constructor(kit: Kit) {
    for (const [name, limit] of Object.entries(LIMITS)) this.stamps.set(name, new Stamp(kit.asset(name), limit, this.root, { shadows: !DISTANT.has(name), tinted: name.startsWith('town_') }))
    this.stamps.set('lantern_string', new Stamp({ name: 'lantern_string', parts: [part(lanternGarland(GARLAND_SPAN, GARLAND_SAG), kit.solid)], origin: new T.Vector3(), data: {} }, 30, this.root, { shadows: false }))
    this.banks = new Banks(kit.solid.single)
    this.root.add(this.banks.root, mountains(), this.fireworks.sparks, this.fireworks.reflection)
    this.train = new Train(kit, this.root, VIADUCT.across, VIADUCT.deck + VIADUCT.rails)
    this.swans = new Swans(kit, this.root)
    for (let i = 0; i < 2; i++) {
      const group = kit.mesh('row_boat')
      this.boats.push({ group, lane: -18 - i * 17, pace: 0.5 + i * 0.3, phase: i * 1.7 })
      this.root.add(group)
    }
    for (let i = 0; i < 3; i++) {
      const group = kit.mesh('heron')
      this.herons.push({ group, lane: -18 - i * 22, phase: i * 2.3 })
      this.root.add(group)
    }
  }

  static async load(kit: Kit): Promise<Riverside> {
    await kit.add(['autumn', 'props', 'festival', 'students'], ['autumn_leaf', 'leaf', 'festival_signs'])
    return new Riverside(kit)
  }

  update(frame: Frame): void {
    this.lift = frame.lift
    const { s, anchor, time, stretch, peaks } = frame
    const start = Math.floor((anchor - BEHIND) / STEP) * STEP
    if (stretch !== this.stretch) {
      this.stretch = stretch
      this.start = Number.NaN
    }
    if (start !== this.start) {
      this.peaks = peaks()
      this.lay(start, anchor + AHEAD)
    }
    this.train.update(frame)
    this.swans.update(frame, this.landings)
    this.sailBoats(s, time)
    this.flyHerons(s, time)
    this.fireworks.update(s, time)
  }

  private sailBoats(s: number, time: number): void {
    for (const [i, boat] of this.boats.entries()) {
      const loop = 300
      const along = ((i * 67 + time * boat.pace - s) % loop + loop) % loop - 60
      const boatS = s + along
      boat.group.position.set(center(boatS) + boat.lane, SEA_LEVEL + 0.1 + 0.04 * Math.sin(time * 0.8 + boat.phase), -boatS)
      boat.group.rotation.set(0.02 * Math.sin(time * 0.7 + boat.phase), heading(boatS) + Math.PI + 0.1 * Math.sin(i * 2.1), 0.03 * Math.sin(time * 0.6 + boat.phase))
    }
  }

  private flyHerons(s: number, time: number): void {
    for (const [i, heron] of this.herons.entries()) {
      const loop = 260
      const along = ((i * 83 - s) % loop + loop) % loop - 40
      const heronS = s + along
      const perch = Math.sin(time * 0.1 + heron.phase) > 0.3
      heron.group.position.set(center(heronS) + heron.lane, perch ? SEA_LEVEL + 0.05 : SEA_LEVEL + 4 + 2 * Math.sin(time * 0.15 + heron.phase), -heronS)
      heron.group.rotation.y = heading(heronS) + (perch ? 0 : Math.PI)
    }
  }

  private get nearEnd(): number {
    return this.start + NEAR
  }

  private lay(start: number, end: number): void {
    this.start = start
    const { from, to } = this.stretch
    const chunk = Math.floor(Math.max(start, from) / CHUNK), last = Math.floor(Math.min(end, to) / CHUNK)
    for (const stamp of this.stamps.values()) stamp.clear()
    this.landings.length = 0
    this.banks.hide()
    for (let k = chunk; k <= last; k++) {
      if (bankAt(k)) this.pave(k)
      this.furnish(k, bankAt(k))
    }
    this.otherSide(start - FAR.behind, start + FAR.ahead)
    for (const stamp of this.stamps.values()) stamp.commit()
  }

  private pave(k: number): void {
    const start = Math.max(k * CHUNK, this.stretch.from), end = Math.min((k + 1) * CHUNK, this.stretch.to)
    if (end <= start) return
    this.banks.lay(k, start, end)
  }

  private put(name: string, s: number, across: number, yaw = 0, size = 1, height = FLOOR): void {
    if (s < this.start || s < this.stretch.from + MARGIN || s > this.stretch.to - MARGIN) return
    const matrix = new T.Matrix4().compose(
      new T.Vector3(center(s) + across, height, -s), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), heading(s) + yaw), new T.Vector3(size, size, size),
    )
    this.stamps.get(name)!.add(matrix, s > this.nearEnd)
  }

  /** Unlike what stands beside the track, this is not in the way of a tunnel. */
  private putFar(name: string, s: number, across: number, yaw: number, size = 1, height = FLOOR, tint?: T.Color): void {
    const matrix = new T.Matrix4().compose(
      new T.Vector3(center(s) + across, height, -s), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), heading(s) + yaw), new T.Vector3(size, size, size),
    )
    this.stamps.get(name)!.add(matrix, true, tint)
  }

  /** A tree close to the bank edge, pairing it with a drift of its own fallen leaves. `tall` picks
   * from the tallest kinds for the far row; the near row stays short so nothing below 6 m, where
   * the camera rides, crosses over the track. */
  private tree(s: number, across: number, random: () => number, tall: boolean): void {
    const list = random() < 0.42 ? MAPLES : GINKGOS
    const pool = tall ? list.filter(name => !name.endsWith('green')) : list.filter(name => name !== 'ginkgo_c' && name !== 'maple_b')
    const name = pool[Math.floor(random() * pool.length)]
    this.put(name, s, across - random() * 0.9, random() * 6.28, (tall ? 1.05 : 0.68) + random() * (tall ? 0.3 : 0.14))
    this.put(random() < 0.6 ? DRIFTS[0] : DRIFTS[1], s + (random() - 0.5) * 1.3, across - 0.3 + random() * 0.6, random() * 6.28, 1.2 + random() * 0.7)
  }

  private furnish(k: number, hasBank: boolean): void {
    const start = k * CHUNK
    const random = seeded(Math.imul(k + 61000, 2654435761))
    // A string of festival lanterns over the track roughly every two chunks.
    if (k % 2 === 0) {
      const at = start + 4 + random() * 4, height = FLOOR + 3.9 + this.lift(at)
      if (clearAt(this.peaks, at, height - GARLAND_SAG)) this.put('lantern_string', at, -4.0, 0, 1, height)
    }
    if (hasBank) {
      for (let i = 0; i < 6; i++) this.put('railing', start + i * 4, BANK_EDGE - 2.25, LEFT)
      // A near row of trees close enough to overhang the track, tight enough that crowns overlap.
      for (let s = start + 1.5; s < start + CHUNK; s += 4.4 + random() * 1.4) this.tree(s, BANK_EDGE - 2.1, random, false)
      // A taller back row, set further out, for depth and a fuller skyline.
      for (let s = start + 3; s < start + CHUNK; s += 7 + random() * 2.5) this.tree(s, BANK_EDGE - 3.4 - random() * 1.2, random, true)
      if (random() < 0.7) this.put('bench', start + CHUNK * 0.5, BANK_EDGE - 1.7, TOWARD_WATER)
      for (let i = 0; i < 2; i++) this.put('float_lantern', start + 6 + i * 11 + random() * 3, BANK_EDGE - 5.8 - random() * 2, random() * 6.28, 1.5, SEA_LEVEL)
      this.bloom(k, start, random)
      // A closed carpet of fallen leaves against the railing, along the grass, and a few afloat by the bank.
      for (let s = start + 1; s < start + CHUNK; s += 2.1 + random() * 1.1) {
        this.put(random() < 0.5 ? DRIFTS[0] : DRIFTS[1], s, BANK_EDGE - 1.9 - random() * 0.7, random() * 6.28, 1.6 + random() * 0.9)
      }
      for (let s = start + 1.5; s < start + CHUNK; s += 3 + random() * 2) {
        this.put(random() < 0.5 ? DRIFTS[0] : DRIFTS[1], s, BANK_EDGE - 5.2 - random() * 0.6, random() * 6.28, 1.1 + random() * 0.5, SEA_LEVEL + 0.04)
      }
    } else {
      // The river opens up, and swans are for rent.
      const at = start + CHUNK * 0.5
      if (at > this.stretch.from + 10 && at < this.stretch.to - 10 && at > this.start) {
        this.put('swan_landing', at, BANK_EDGE - 0.7, TOWARD_TRACK, 1, SEA_LEVEL + 0.95)
        this.landings.push(at)
      }
      for (let i = 0; i < 5; i++) this.put('float_lantern', start + 2 + i * 5 + random() * 3, BANK_EDGE - 8 - random() * 9, random() * 6.28, 1.5, SEA_LEVEL)
      for (let s = start + 1; s < start + CHUNK; s += 3 + random() * 2) {
        this.put(random() < 0.5 ? DRIFTS[0] : DRIFTS[1], s, BANK_EDGE - 1.2 - random() * 1.5, random() * 6.28, 1.3 + random() * 0.7, SEA_LEVEL + 0.04)
      }
    }
  }

  /** Red lilies in the grass on one bank, and pampas along the wall of the next. */
  private bloom(k: number, start: number, random: () => number): void {
    if (start - this.start > FLOWERS) return
    for (let i = 0; i < 9; i++) {
      const s = start + 1.6 + i * 2.7 + random() * 1.4
      if (k % 2 === 0) this.put('spider_lily', s, BANK_EDGE - 0.55 - random() * 0.5, random() * 6.28, 0.95 + random() * 0.4)
      this.put('pampas', s + 1, BANK_EDGE - 2.5 - random() * 0.3, random() * 6.28, 0.7 + random() * 0.4, FLOOR - 0.12)
    }
  }

  /** The viaduct, the town behind it, and gates in the water before it. */
  private otherSide(start: number, end: number): void {
    const { across, span, deck } = VIADUCT
    for (let k = Math.ceil(start / span); k * span < end; k++) this.putFar('viaduct', k * span, across, LEFT, 1, deck)
    for (let k = Math.ceil(start / PIECE); k * PIECE < end; k++) {
      const at = k * PIECE
      this.putFar('far_bank', at, TOWN_ACROSS, 0)
      for (const [i, [name, along, behind, size]] of TOWN[((k % TOWN.length) + TOWN.length) % TOWN.length].entries()) {
        const paints = name === 'town_tree' ? TINTS : SHADES
        this.putFar(name, at + along, TOWN_ACROSS - behind, LEFT, size, FLOOR, paints[(((i * 3 + k) % paints.length) + paints.length) % paints.length])
      }
    }
    for (let n = Math.ceil((this.start - GATES.first) / GATES.spacing); GATES.first + n * GATES.spacing < this.start + AHEAD; n++) this.putFar('torii', GATES.first + n * GATES.spacing, GATES.across, 0.3, 1, SEA_LEVEL)
  }
}
