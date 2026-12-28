import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { atmosphere, skyModel } from './atmosphere.ts'
import { seeded } from './course.ts'
import { handheld } from './device.ts'
import { finishGeometry, part, Stamp, type Kit } from './kit.ts'
import { loadTexture } from './library.ts'
import { center, heading } from './path.ts'
import type { Stretch } from './route.ts'
import { FLOOR, type Frame, type Scenery } from './scenery.ts'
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
const BRIDGE_ACROSS = -52
const BRIDGE_SPAN = 9
const TOWN_ACROSS = -92
const TOWN_SPACING = 150
const GARLAND_SPAN = 12.4

const GINKGOS = ['ginkgo_a', 'ginkgo_b', 'ginkgo_c', 'ginkgo_green'] as const
const MAPLES = ['maple_a', 'maple_b', 'maple_green'] as const
const DRIFTS = ['leaf_drift_a', 'leaf_drift_b'] as const

/** Most copies of each asset that can be inside the visible stretch at once. */
const LIMITS: Readonly<Record<string, number>> = {
  ginkgo_a: 64, ginkgo_b: 64, ginkgo_c: 48, ginkgo_green: 30, maple_a: 64, maple_b: 56, maple_green: 30,
  leaf_drift_a: 160, leaf_drift_b: 160, bench: 16, railing: 70, lantern: 44,
  truss_bay: 42, bridge_pylon: 24,
}

function timber(width: number, height: number, depth: number, x: number, y: number, z: number, finish: string, tint: number): T.BufferGeometry {
  return finishGeometry(new T.BoxGeometry(width, height, depth).translate(x, y, z), finish, tint)
}

/** A thin tilted sliver standing on the lawn, the cheapest stand-in for a blade of grass. */
function blade(x: number, z: number, random: () => number): T.BufferGeometry {
  const h = 0.05 + random() * 0.06
  const tone = 0x5d7a3e + (random() < 0.5 ? 0x060800 : -0x050700)
  const geometry = new T.BoxGeometry(0.012, h, 0.003).translate(0, h / 2, 0)
  geometry.rotateX((random() - 0.5) * 0.9)
  geometry.rotateY(random() * Math.PI * 2)
  geometry.translate(x, 0, z)
  return finishGeometry(geometry, 'paint', tone)
}

/** One chunk of stone-and-concrete river bank: a grass shoulder over a terraced revetment down to the water.
 * Spans local Z from 0 to minus its length, so it tiles edge to edge like the boardwalk's own `bay()`. */
function bank(seed: number): T.BufferGeometry {
  const parts: T.BufferGeometry[] = [], length = CHUNK
  const lawnDepth = 2.3
  parts.push(timber(lawnDepth, 0.16, length - 0.08, -lawnDepth / 2, -0.08, -length / 2, 'paint', 0x5d7a3e))
  parts.push(timber(lawnDepth * 0.55, 0.05, length * 0.6, -lawnDepth * 0.4, 0.012, -length * 0.4, 'paint', 0x6d8c47))
  parts.push(timber(0.16, 0.16, length, 0.08, 0.06, -length / 2, 'plaster', 0xb7b0a0))
  const steps = 6, runDepth = 2.7, drop = FLOOR - (SEA_LEVEL - 0.25)
  for (let i = 0; i < steps; i++) {
    const x0 = -lawnDepth - (i * runDepth) / steps, x1 = x0 - runDepth / steps
    const top = FLOOR - (i * drop) / steps
    const bottom = SEA_LEVEL - 0.25
    const tone = i % 2 ? 0x968d78 : 0x7e8a7c
    parts.push(timber(x0 - x1 + 0.03, top - bottom, length - 0.1, (x0 + x1) / 2, (top + bottom) / 2, -length / 2, 'plaster', tone))
  }
  // A scatter of grass blades breaks up the lawn's flat colour.
  const random = seeded(seed)
  const bladeCount = Math.round(length * 7)
  for (let i = 0; i < bladeCount; i++) {
    const x = -0.15 - random() * (lawnDepth - 0.3)
    const z = -random() * length
    parts.push(blade(x, z, random))
  }
  return mergeGeometries(parts)
}

/** Banks that differ in their grass. Building one takes longer than a frame lasts, so they are made while loading and drawn again and again. */
const BANKS = ['bank_a', 'bank_b', 'bank_c'] as const
const BANK_LIMIT = 6

function bankAt(k: number): boolean {
  return ((k % 5) + 5) % 5 !== 4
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

/** Hazy, slightly blue-green hills far behind the opposite bank. Sits at infinity like the sky. */
function hillsMesh(): T.Mesh {
  const positions: number[] = [], layers: number[] = [], faces: number[] = []
  const wave = (a: number, f: number, p: number): number => Math.sin(a * f + p)
  for (const [layer, base] of [[1, 0.17], [0.5, 0.115], [0, 0.07]] as const) {
    const first = positions.length / 3
    const count = 220
    for (let i = 0; i <= count; i++) {
      const a = -Math.PI + (2 * Math.PI * i) / count
      // Tallest over the far bank to the left (-x, where the river and town lie), but never fully flat
      // anywhere, so the line she is skating along always has layered hills, not an empty horizon.
      const land = 0.4 + 0.6 * Math.max(0, -Math.sin(a))
      const crest = base * land * (0.7 + 0.2 * wave(a, 8, layer * 4) + 0.12 * wave(a, 19, layer * 7 + 1) + 0.05 * wave(a, 53, layer * 2))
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
  const vertexShader = /* glsl */`
    attribute float layer;
    varying float vLayer;
    varying vec3 vDirection;
    void main() {
      vLayer = layer;
      vDirection = position;
      vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(position, 1.0);
      gl_Position = p.xyww;
    }`
  const fragmentShader = /* glsl */`
    varying float vLayer;
    varying vec3 vDirection;
    uniform float uDusk;
    ${skyModel}
    void main() {
      vec3 dir = normalize(vDirection);
      vec3 air = skyGradient(normalize(vec3(dir.x, max(dir.y, 0.015), dir.z)));
      // Three wooded layers in autumn colour, nearest in green, then gold and rust, farthest fading blue with haze.
      float isNear = step(0.75, vLayer);
      float isMid = step(0.25, vLayer) * (1.0 - isNear);
      float isFar = 1.0 - isNear - isMid;
      vec3 dayLand = vec3(0.26, 0.4, 0.2) * isNear + vec3(0.58, 0.36, 0.13) * isMid + vec3(0.4, 0.46, 0.58) * isFar;
      vec3 haze = mix(vec3(1.0), air / max(max(air.r, air.g), max(air.b, 0.2)), 0.2 + 0.3 * vLayer);
      vec3 land = mix(dayLand * haze, vec3(0.02, 0.03, 0.08), uDusk);
      float solid = smoothstep(-0.015, 0.065, dir.y + 0.02);
      gl_FragColor = vec4(mix(air, land, solid), 1.0);
    }`
  const mesh = new T.Mesh(geometry, new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...atmosphere }, side: T.DoubleSide, depthWrite: false }))
  mesh.frustumCulled = false
  mesh.renderOrder = 1001
  return mesh
}

// ------------------------------------------------------------- falling leaves --

/** UV rectangles inside src/assets/tex/autumn_leaf_c.webp (see LAYOUT in art/autumn.py). */
const RECT_GINKGO = new T.Vector4(0.5, 0.25, 0.75, 0.5)
const RECT_MAPLE = new T.Vector4(0.75, 0.25, 1.0, 0.5)
const LEAF_COUNT = 240

const leafVertex = /* glsl */`
attribute vec3 aSeed;
attribute float aKind;
uniform float uTime;
uniform vec3 uHero;
uniform float uPixelRatio;
varying float vKind;
varying float vAngle;
varying float vLight;
varying float vFade;
void main() {
  float speed = 0.45 + aSeed.x * 0.5;
  float t = uTime * speed + aSeed.y * 90.0;
  float boxH = 7.5, boxW = 13.0, boxL = 24.0;
  float fy = mod(t * 0.85, boxH);
  vec3 base = uHero;
  base.x += (fract(aSeed.x * 13.17) - 0.5) * boxW + sin(t * 1.05 + aSeed.z * 6.2832) * 0.6;
  base.y += boxH * 0.52 - fy + 1.1;
  base.z -= (fract(aSeed.y * 17.71) - 0.5) * boxL - 3.0;
  vec4 mv = modelViewMatrix * vec4(base, 1.0);
  gl_Position = projectionMatrix * mv;
  float size = (0.1 + 0.07 * fract(aSeed.z * 9.31));
  gl_PointSize = size * uPixelRatio * 420.0 / max(0.6, -mv.z);
  vKind = aKind;
  vAngle = t * (1.1 + aSeed.x * 1.6) + aSeed.y * 6.2832;
  vLight = 0.72 + 0.28 * sin(t * 2.1 + aSeed.z * 6.2832);
  vFade = smoothstep(0.0, 0.5, fy) * (1.0 - smoothstep(boxH - 0.6, boxH, fy));
}
`
const leafFragment = /* glsl */`
uniform sampler2D uAtlas;
uniform vec4 uRectGinkgo;
uniform vec4 uRectMaple;
uniform vec3 uGold;
uniform vec3 uRed;
varying float vKind;
varying float vAngle;
varying float vLight;
varying float vFade;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float s = sin(vAngle), co = cos(vAngle);
  vec2 r = vec2(c.x * co - c.y * s, c.x * s + c.y * co) + 0.5;
  if (r.x < 0.0 || r.x > 1.0 || r.y < 0.0 || r.y > 1.0) discard;
  vec4 rect = vKind < 0.5 ? uRectGinkgo : uRectMaple;
  vec2 uv = rect.xy + r * (rect.zw - rect.xy);
  vec4 tex = texture2D(uAtlas, uv);
  if (tex.a < 0.5 || vFade < 0.02) discard;
  vec3 tint = mix(uGold, uRed, vKind);
  gl_FragColor = vec4(tex.rgb * tint * vLight, 1.0);
}
`

class FallingLeaves {
  readonly points: T.Points

  constructor(atlas: T.Texture) {
    const geometry = new T.BufferGeometry()
    const seed = new Float32Array(LEAF_COUNT * 3), kind = new Float32Array(LEAF_COUNT)
    const random = seeded(0x1eaf1eaf)
    for (let i = 0; i < LEAF_COUNT; i++) {
      seed.set([random(), random(), random()], i * 3)
      kind[i] = random() < 0.55 ? 0 : 1
    }
    geometry.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(LEAF_COUNT * 3), 3))
    geometry.setAttribute('aSeed', new T.Float32BufferAttribute(seed, 3))
    geometry.setAttribute('aKind', new T.Float32BufferAttribute(kind, 1))
    geometry.boundingSphere = new T.Sphere(new T.Vector3(), 50)
    const material = new T.ShaderMaterial({
      vertexShader: leafVertex, fragmentShader: leafFragment, transparent: false, depthWrite: true,
      uniforms: {
        uTime: atmosphere.uTime, uHero: atmosphere.uHero, uPixelRatio: { value: Math.min(2, window.devicePixelRatio || 1) },
        uAtlas: { value: atlas }, uRectGinkgo: { value: RECT_GINKGO }, uRectMaple: { value: RECT_MAPLE },
        uGold: { value: new T.Color(0xf0c04a) }, uRed: { value: new T.Color(0xd8602a) },
      },
    })
    this.points = new T.Points(geometry, material)
    this.points.frustumCulled = false
  }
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
  private readonly kit: Kit
  private readonly stamps = new Map<string, Stamp>()
  private readonly hills = hillsMesh()
  private readonly leaves: FallingLeaves
  private readonly fireworks = new Fireworks()
  private readonly train: T.Group
  private readonly town: T.Group
  private readonly boats: { group: T.Group; lane: number; pace: number; phase: number }[] = []
  private readonly herons: { group: T.Group; lane: number; phase: number }[] = []
  private start = Number.NaN
  private townIndex = Number.NaN
  private stretch: Stretch = { from: 0, to: 0 }

  private constructor(kit: Kit, leafAtlas: T.Texture) {
    this.kit = kit
    for (const [name, limit] of Object.entries(LIMITS)) this.stamps.set(name, new Stamp(kit.asset(name), limit, this.root, { shadows: !name.startsWith('truss') && !name.startsWith('bridge') }))
    this.stamps.set('lantern_string', new Stamp({ name: 'lantern_string', parts: [part(lanternGarland(GARLAND_SPAN, 1.1), kit.solid)], origin: new T.Vector3(), data: {} }, 30, this.root, { shadows: false }))
    for (const [i, name] of BANKS.entries()) this.stamps.set(name, new Stamp({ name, parts: [part(bank(i + 1), kit.solid)], origin: new T.Vector3(), data: {} }, BANK_LIMIT, this.root))
    this.leaves = new FallingLeaves(leafAtlas)
    this.root.add(this.hills, this.leaves.points, this.fireworks.sparks, this.fireworks.reflection)

    this.train = this.buildTrain()
    this.root.add(this.train)
    this.town = this.buildTown()
    this.root.add(this.town)
    for (let i = 0; i < 4; i++) {
      const group = kit.mesh('row_boat')
      this.boats.push({ group, lane: -24 - i * 14, pace: 0.5 + (i % 3) * 0.3, phase: i * 1.7 })
      this.root.add(group)
    }
    for (let i = 0; i < 3; i++) {
      const group = kit.mesh('heron')
      this.herons.push({ group, lane: -18 - i * 22, phase: i * 2.3 })
      this.root.add(group)
    }
  }

  static async load(kit: Kit): Promise<Riverside> {
    const [, leafAtlas] = await Promise.all([kit.add(['autumn', 'props'], ['autumn_leaf', 'leaf']), loadTexture('autumn_leaf_c', 'color')])
    return new Riverside(kit, leafAtlas)
  }

  update(frame: Frame): void {
    const { s, time, stretch } = frame
    const start = Math.floor((s - BEHIND) / STEP) * STEP
    if (stretch !== this.stretch) {
      this.stretch = stretch
      this.start = Number.NaN
    }
    if (start !== this.start) this.lay(start, s + AHEAD)
    this.hills.rotation.y = heading(s)
    this.runTrain(s, time)
    this.runTown(s)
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
    for (let k = chunk; k <= last; k++) {
      if (bankAt(k)) this.pave(k)
      this.furnish(k, bankAt(k))
    }
    this.bridge(start, end)
    for (const stamp of this.stamps.values()) stamp.commit()
  }

  private pave(k: number): void {
    const start = Math.max(k * CHUNK, this.stretch.from), end = Math.min((k + 1) * CHUNK, this.stretch.to)
    if (end <= start) return
    // Where the stretch begins or ends, a bank is squeezed into what is left of its chunk.
    const matrix = new T.Matrix4().compose(
      new T.Vector3(center(start) + BANK_EDGE, FLOOR, -start), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), heading(start)), new T.Vector3(1, 1, (end - start) / CHUNK),
    )
    this.stamps.get(BANKS[((k % BANKS.length) + BANKS.length) % BANKS.length])!.add(matrix, start > this.nearEnd)
  }

  private put(name: string, s: number, across: number, yaw = 0, size = 1, height = FLOOR): void {
    if (s < this.start || s < this.stretch.from + MARGIN || s > this.stretch.to - MARGIN) return
    const matrix = new T.Matrix4().compose(
      new T.Vector3(center(s) + across, height, -s), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), heading(s) + yaw), new T.Vector3(size, size, size),
    )
    this.stamps.get(name)!.add(matrix, s > this.nearEnd)
  }

  private putFar(name: string, s: number, across: number, yaw = 0, size = 1, height = FLOOR): void {
    if (s < this.start) return
    const matrix = new T.Matrix4().compose(
      new T.Vector3(center(s) + across, height, -s), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), heading(s) + yaw), new T.Vector3(size, size, size),
    )
    this.stamps.get(name)!.add(matrix, true)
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
    if (k % 2 === 0) this.put('lantern_string', start + 4 + random() * 4, -4.0, 0, 1, FLOOR + 3.9)
    if (hasBank) {
      for (let i = 0; i < 6; i++) this.put('railing', start + i * 4, BANK_EDGE - 2.25, LEFT)
      // A near row of trees close enough to overhang the track, tight enough that crowns overlap.
      for (let s = start + 1.5; s < start + CHUNK; s += 4.4 + random() * 1.4) this.tree(s, BANK_EDGE - 2.1, random, false)
      // A taller back row, set further out, for depth and a fuller skyline.
      for (let s = start + 3; s < start + CHUNK; s += 7 + random() * 2.5) this.tree(s, BANK_EDGE - 3.4 - random() * 1.2, random, true)
      if (random() < 0.7) this.put('bench', start + CHUNK * 0.5, BANK_EDGE - 1.7, TOWARD_WATER)
      for (let i = 0; i < 2; i++) this.put('lantern', start + 6 + i * 11 + random() * 3, BANK_EDGE - 4.6 - random() * 1.4, 0, 1, SEA_LEVEL + 0.08)
      // A closed carpet of fallen leaves against the railing, along the grass, and a few afloat by the bank.
      for (let s = start + 1; s < start + CHUNK; s += 2.1 + random() * 1.1) {
        this.put(random() < 0.5 ? DRIFTS[0] : DRIFTS[1], s, BANK_EDGE - 1.9 - random() * 0.7, random() * 6.28, 1.6 + random() * 0.9)
      }
      for (let s = start + 1.5; s < start + CHUNK; s += 3 + random() * 2) {
        this.put(random() < 0.5 ? DRIFTS[0] : DRIFTS[1], s, BANK_EDGE - 5.2 - random() * 0.6, random() * 6.28, 1.1 + random() * 0.5, SEA_LEVEL + 0.04)
      }
    } else {
      // The river opens up, but a tree or two still stands right at the water's edge, no platform under them.
      for (let s = start + 2; s < start + CHUNK; s += 7 + random() * 3) this.tree(s, BANK_EDGE - 0.2, random, random() < 0.5)
      for (let i = 0; i < 2; i++) this.put('lantern', start + 4 + i * 12 + random() * 4, BANK_EDGE - 5.2 - random() * 3, 0, 1, SEA_LEVEL + 0.08)
      for (let s = start + 1; s < start + CHUNK; s += 3 + random() * 2) {
        this.put(random() < 0.5 ? DRIFTS[0] : DRIFTS[1], s, BANK_EDGE - 1.2 - random() * 1.5, random() * 6.28, 1.3 + random() * 0.7, SEA_LEVEL + 0.04)
      }
    }
  }

  private bridge(start: number, end: number): void {
    const chunk = Math.floor(start / BRIDGE_SPAN), last = Math.ceil(end / BRIDGE_SPAN)
    for (let k = chunk; k <= last; k++) {
      const s = k * BRIDGE_SPAN + BRIDGE_SPAN / 2
      this.putFar('truss_bay', s, BRIDGE_ACROSS, 0, 1, SEA_LEVEL + 5.2)
      if (k % 2 === 0) this.putFar('bridge_pylon', s, BRIDGE_ACROSS, 0, 1, SEA_LEVEL - 2.0)
    }
  }

  private buildTrain(): T.Group {
    const group = new T.Group()
    const cars = 4, carLength = 4.8, gap = 0.4
    const front = this.kit.mesh('train_front')
    front.position.x = 0
    group.add(front)
    for (let i = 0; i < cars; i++) {
      const car = this.kit.mesh('train_car')
      car.position.x = -(carLength / 2 + 0.25) - i * (carLength + gap)
      group.add(car)
    }
    return group
  }

  /** The train crosses one loop length at a time, timed so it passes at least every 20 seconds. */
  private runTrain(s: number, time: number): void {
    const loop = 220, pace = 15
    const base = Math.floor((s - loop * 0.3) / loop) * loop
    const trainS = base + ((time * pace) % loop)
    this.train.position.set(center(trainS) + BRIDGE_ACROSS, SEA_LEVEL + 5.65, -trainS)
    this.train.rotation.y = heading(trainS) + Math.PI / 2
  }

  private buildTown(): T.Group {
    const group = new T.Group()
    const blockSpots: [string, number, number, number][] = [
      ['town_block_a', -10, 6, 0], ['town_block_b', 2, -11, 0.3], ['town_block_b', -2, 16, -0.2],
      ['town_block_a', -22, -4, 0.15], ['town_block_b', 12, 4, 0], ['town_block_a', -14, -16, -0.1],
      ['town_block_b', 16, -8, 0.2], ['bathhouse', 4, -22, 0],
    ]
    for (const [name, x, z, yaw] of blockSpots) {
      const mesh = this.kit.mesh(name)
      mesh.position.set(x, 0, z)
      mesh.rotation.y = yaw
      group.add(mesh)
    }
    // A riverside wall of rust-coloured maples in front of the buildings, and a red torii standing in the water.
    for (let i = 0; i < 6; i++) {
      const tree = this.kit.mesh(MAPLES[i % MAPLES.length])
      tree.position.set(16 + i * 2.2, -0.4, -2 + i * 5)
      tree.scale.setScalar(0.72)
      group.add(tree)
    }
    const shrine = this.kit.mesh('shrine_gate')
    shrine.position.set(20, SEA_LEVEL - FLOOR + 0.2, 10)
    shrine.rotation.y = Math.PI / 2
    const field = this.kit.mesh('sports_field')
    field.position.set(-2, 0, 30)
    group.add(shrine, field)
    for (let i = 0; i < 6; i++) {
      const pole = this.kit.mesh('power_pole')
      pole.position.set(-26 + i * 8, 0, -24 + i * 4)
      group.add(pole)
    }
    return group
  }

  private runTown(s: number): void {
    const index = Math.round(s / TOWN_SPACING)
    if (index === this.townIndex) return
    this.townIndex = index
    const at = index * TOWN_SPACING
    this.town.position.set(center(at) + TOWN_ACROSS, FLOOR, -at)
    this.town.rotation.y = heading(at)
  }
}
