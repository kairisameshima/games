import * as T from 'three'
import { SIDES, type Rig } from './rig.ts'
import type { Outfit } from './outfits.ts'
import { oneSeat } from './seat.ts'
import { Underlayer, type Inset } from './underlayer.ts'
import { hasSkirt, roundSeat } from './skirt-fit.ts'
import { HoldFit, loadHolds, readFit } from './hold-fit.ts'
import { addRecession } from './recede.ts'
import { layOnThighs, MOST } from './thigh-fit.ts'

// The fitted surface has a common set of points across outfits. Each panel point and
// its binding share a correction, even where UV seams split them into several vertices.
const CELL = 0.0125
const key = (x: number, y: number, z: number): number => x * 1048576 + y * 1024 + z

class Surface {
  private readonly points: Float32Array
  private readonly cells = new Map<number, number[]>()

  constructor(points: Float32Array) {
    this.points = points
    for (let i = 0; i < points.length; i += 4) {
      const cell = key(Math.floor(points[i] / CELL), Math.floor(points[i + 1] / CELL), Math.floor(points[i + 2] / CELL))
      const bucket = this.cells.get(cell)
      if (bucket) bucket.push(i)
      else this.cells.set(cell, [i])
    }
  }

  /** Look up a rest point once at load time. Lite may have collapsed a nearby edge. */
  nearest(x: number, y: number, z: number): number {
    const p = this.points
    const cell = key(Math.floor(x / CELL), Math.floor(y / CELL), Math.floor(z / CELL))
    let best = CELL * CELL, slot = 0
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
      const bucket = this.cells.get(cell + key(a, b, c))
      if (!bucket) continue
      for (const i of bucket) {
        const d = (x - p[i]) ** 2 + (y - p[i + 1]) ** 2 + (z - p[i + 2]) ** 2
        if (d < best) {
          best = d
          slot = p[i + 3]
        }
      }
    }
    return slot
  }

  /** Transfer the bend field once, not every frame. The shorts have a different
   * cut from the briefs, so blend nearby body samples and fade at the boundary. */
  drape(geometry: T.BufferGeometry, data: Model) {
    const { position } = geometry.attributes
    const indices = new Uint16Array(position.count)
    const stride = BEND * 6, first = 1 + data.panel, start = first + data.skin
    const basis = new Int16Array(position.count * stride)
    const sum = new Float64Array(stride), p = this.points
    let count = 0
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
      // The support cage fully replaces skinning between the two overlaps.
      if (z < -0.039 || (y >= 0.948 && y <= 1.072)) continue
      sum.fill(0)
      let total = 0
      const cell = key(Math.floor(x / CELL), Math.floor(y / CELL), Math.floor(z / CELL))
      for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) {
        const bucket = this.cells.get(cell + key(a, b, c))
        if (!bucket) continue
        for (const j of bucket) {
          const d = (x - p[j]) ** 2 + (y - p[j + 1]) ** 2 + (z - p[j + 2]) ** 2
          if (d >= 4 * CELL * CELL) continue
          const w = (1 - d / (4 * CELL * CELL)) ** 3
          total += w
          const at = (p[j + 3] - first) * stride
          for (let k = 0; k < stride; k++) sum[k] += w * data.body[at + k]
        }
      }
      if (!total) continue
      indices[i] = start + count
      for (let k = 0; k < stride; k++) basis[count * stride + k] = Math.round(sum[k] / Math.max(1, total))
      count++
    }
    return { indices, basis, count }
  }
}

const ELASTIC = 8, BEND = 10, FEATURES = 18
const MODES = ELASTIC + 2 * BEND

type Model = {
  keys: Float32Array
  poses: Float32Array
  surfaces: Surface[]
  stretch: Int16Array
  body: Int16Array
  garment: Int16Array
  seams: Uint16Array
  panel: number
  skin: number
}

/** Trained deformation asset, little endian. Each pose stores the two hip-relative
 * thigh matrices followed by the coefficients for elastic, skin and cloth modes.
 * The signed 16-bit basis scales are already folded into those coefficients. */
function model(buffer: ArrayBuffer, keys: Float32Array): Model {
  const [samples, panel, skin, cloth, ...counts] = new Uint32Array(buffer, 0, 8)
  let offset = 32
  function floats(n: number): Float32Array {
    const data = new Float32Array(buffer, offset, n)
    offset += data.byteLength
    return data
  }
  function basis(n: number): Int16Array {
    const data = new Int16Array(buffer, offset, n)
    offset += data.byteLength
    return data
  }
  const poses = floats(samples * (FEATURES + MODES))
  const surfaces = counts.map(count => new Surface(floats(count * 4)))
  const stretch = basis(panel * ELASTIC * 3)
  const body = basis(skin * BEND * 6), garment = basis(cloth * BEND * 6)
  const seams = new Uint16Array(buffer, offset, cloth)
  return { poses, surfaces, stretch, body, garment, seams, panel, skin, keys }
}

let shared: Promise<Model> | undefined
let drape: ReturnType<Surface['drape']> | undefined

async function load(): Promise<Model> {
  const [fit, keys] = await Promise.all([readFit(new URL('./assets/hip-fit.bin', import.meta.url)), loadHolds()])
  return model(fit, keys)
}

// Two RGBA texels per point: displacement and normal change. Index zero is stationary.
const PER_ROW = 64

/** Metres by which the skirt wins over the front of what is below it, and the shorts over the thigh all around. */
const SKIRT_LEAD = 0.06, SHORTS_LEAD = 0.012
/** Metres by which a skirt wins over her seat. */
const SEAT_LEAD = 0.012

/** Metres by which shorts and low cuts win over her belly and sides above them, and stockings over the thigh that the low cuts bring. */
const WAIST_LEAD = 0.040, STOCKING_LEAD = 0.022
/** Metres by which a top wins over the waist of the shorts. Her belly stays further back than that, so that the shorts still win over it. */
const TOPS_LEAD = 0.010
const WAIST_ROOM = `${WAIST_LEAD.toFixed(4)} * (1.0 - 0.7 * smoothstep(0.0, 0.05, position.z))`

/** In a deep bend or in the wind a skirt sinks a few millimetres into her seat, between two of the chains that it hangs on. */
function coverSeat(material: T.Material): void {
  addRecession(material, {
    name: 'seat',
    // It fades out toward the thighs, which share an edge with the low cuts, and below the waistbands.
    first: 'float seat = smoothstep(0.0, 0.03, position.z) * smoothstep(0.925, 0.955, position.y) * (1.0 - smoothstep(1.035, 1.060, position.y));',
    metres: `${SEAT_LEAD.toFixed(4)} * seat`,
  })
}

/** Metres by which a skirt wins over the front of a raised thigh, close to the belt. */
const LAP_LEAD = 0.090

/** In a deep crouch her thighs come up past the belt and would cut through the strip of a skirt that is sewn to it. */
function coverLap(material: T.Material): void {
  addRecession(material, {
    name: 'lap',
    metres: `${LAP_LEAD.toFixed(4)} * (1.0 - smoothstep(-0.02, 0.03, position.z)) * smoothstep(0.79, 0.84, position.y) * (1.0 - smoothstep(1.035, 1.060, position.y))`,
  })
}

/** When she bends to one side, her belly and her side come down over the top of the shorts or the low cuts.
 * Less at her back, where the front of the shorts on a raised thigh comes close from inside and would show. */
function behindWaist(material: T.Material): void {
  addRecession(material, { name: 'waist', metres: `${WAIST_ROOM} * smoothstep(1.02, 1.05, position.y) * (1.0 - smoothstep(1.14, 1.19, position.y)) * step(abs(position.x), 0.20)` })
}

/** Corsets and tops end below the waist of the shorts and lie over them. */
function underTops(material: T.Material): void {
  addRecession(material, { name: 'under', metres: `${TOPS_LEAD.toFixed(4)} * smoothstep(1.015, 1.045, position.y)` })
}

/** The skin above the low cuts ends on her belly. It goes as far back there as the belly does, or its end would show as a line. */
function joinWaist(material: T.Material): void {
  addRecession(material, { name: 'join', metres: `${WAIST_ROOM} * smoothstep(1.100, 1.117, position.y)` })
}

/** The front of a raised thigh fills out further than stockings on it do. Behind, her seat is so thin in some poses that the front of the
 * briefs would win over it. */
function coverThigh(material: T.Material): void {
  addRecession(material, {
    name: 'stocking',
    pars: 'attribute float stocking;',
    metres: `${STOCKING_LEAD.toFixed(4)} * stocking * (1.0 - smoothstep(-0.020, 0.020, position.z)) * (1.0 - smoothstep(0.878, 0.908, position.y))`,
  })
}

export class HipFit {
  readonly underlayer: Underlayer
  private readonly shorts: ReturnType<Surface['drape']>
  private readonly data: Model
  private readonly holds: HoldFit
  private readonly skirted: boolean
  private readonly pixels: Float32Array
  private readonly texture: T.DataTexture
  private readonly weights = new Float64Array(MODES)
  private readonly rotation = new T.Matrix4()
  private readonly inverse = new T.Quaternion()
  private readonly relative = new T.Quaternion()
  private readonly axis = new T.Vector3()
  private readonly panel: Uint16Array
  private readonly body: Uint16Array
  private readonly garment: Uint16Array
  private bent = false

  static async create(scene: T.Object3D, outfit: Outfit, inset: (skin: T.Data3DTexture) => Inset): Promise<HipFit> {
    shared ??= load().catch(error => { shared = undefined; throw error })
    const holds = new HoldFit(outfit.snug)
    const [data, underlayer] = await Promise.all([shared, Underlayer.create(scene, outfit, skin => {
      const fitted = inset(skin)
      holds.shade(fitted.material, 'inset')
      if (hasSkirt(scene)) {
        coverSeat(fitted.material)
        coverLap(fitted.material)
      }
      joinWaist(fitted.material)
      coverThigh(fitted.material)
      return fitted
    })])
    return new HipFit(data, scene, underlayer, holds)
  }

  private constructor(data: Model, scene: T.Object3D, underlayer: Underlayer, holds: HoldFit) {
    this.data = data
    this.holds = holds
    this.underlayer = underlayer
    this.shorts = drape ??= data.surfaces[0].drape(underlayer.shorts.geometry, data)
    // The field above is bound to the surface as it was modelled.
    roundSeat(underlayer.shorts.geometry, 'fitted')
    underlayer.shorts.geometry.setAttribute('fitIndex', new T.BufferAttribute(this.shorts.indices, 1))
    const rows = Math.ceil((1 + data.panel + data.skin + this.shorts.count) / PER_ROW)
    this.pixels = new Float32Array(rows * PER_ROW * 8)
    this.texture = new T.DataTexture(this.pixels, PER_ROW * 2, rows, T.RGBAFormat, T.FloatType)
    this.texture.needsUpdate = true
    this.shade(underlayer.shorts.material, 'shorts')
    this.skirted = hasSkirt(scene)
    const { seatShorts } = underlayer
    roundSeat(seatShorts.geometry, 'fitted')
    holds.shade(seatShorts.material, 'shorts')
    if (underlayer.thighEnd !== undefined) this.yieldFront(seatShorts.material, 'shorts')
    if (!this.skirted) underTops(seatShorts.material)
    for (const { material } of [underlayer.shorts, seatShorts]) if (this.skirted) {
      coverSeat(material)
      coverLap(material)
    }
    const used = new Uint8Array(1 + data.panel + data.skin)
    for (const name of ['limbs', 'cloth']) {
      const mesh = scene.getObjectByName(name) as T.SkinnedMesh
      const { position, uv } = mesh.geometry.attributes
      const indices = new Uint16Array(position.count)
      for (let i = 0; i < position.count; i++) {
        // Separate atlas tiles distinguish the panel and the two rolled edges from
        // adjacent clothing. Restore the original UV before sampling the atlas.
        const tile = name === 'limbs' ? 0 : Math.floor((uv.getX(i) + 0.25) / 2)
        if (name === 'cloth' && !tile) continue
        const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
        if (!tile && (y < 0.812 || y > 1.106 || Math.abs(x) > 0.177 || z < -0.029)) continue
        const slot = data.surfaces[tile].nearest(x, y, z)
        if (tile && !slot) throw new Error('Unbound garment vertex')
        indices[i] = slot
        // The panel still needs its tag for cut selection. Generate old bend
        // corrections only where the two deformation fields actually overlap.
        if (y < 0.948 || (!tile && y > 1.072)) used[slot] = 1
      }
      mesh.geometry.setAttribute('fitIndex', new T.BufferAttribute(indices, 1))
    }
    underlayer.stockings = layOnThighs(scene.getObjectByName('cloth') as T.SkinnedMesh, underlayer.bare)
    // Skip points discarded by phone simplification.
    const active = (length: number, first: number) => Uint16Array.from({ length }, (_, i) => i).filter(i => used[first + i])
    this.panel = active(data.panel, 1)
    this.body = active(data.skin, data.panel + 1)
    this.garment = Uint16Array.from(data.seams, (_, i) => i).filter(i => used[data.seams[i]])
  }

  /** Apply both corrections after skinning, in the same space as the posed joints. */
  shade(material: T.Material, surface: 'limbs' | 'briefs' | 'shorts'): void {
    const compile = material.onBeforeCompile, key = material.customProgramCacheKey()
    material.customProgramCacheKey = () => `${key}-fitted`
    material.onBeforeCompile = (shader, renderer) => {
      compile.call(material, shader, renderer)
      shader.uniforms.uFit = { value: this.texture }
      shader.uniforms.uOneSeat = oneSeat
      shader.vertexShader = `${surface === 'limbs' ? 'uniform bool uOneSeat;' : ''} attribute float fitIndex;
        uniform highp sampler2D uFit;
        vec3 correction(int part) {
          int i = int(fitIndex);
          return texelFetch(uFit, ivec2(2 * (i % ${PER_ROW}) + part, i / ${PER_ROW}), 0).xyz;
        }\n` + shader.vertexShader
        .replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\nif (!uOneSeat && fitIndex > 0.0) objectNormal += correction(1);')
        .replace('#include <skinning_vertex>', '#include <skinning_vertex>\nif (!uOneSeat && fitIndex > 0.0) transformed += correction(0);')
    }
    if (surface !== 'briefs' && this.underlayer.thighEnd !== undefined) this.yieldFront(material, surface)
    if (surface === 'limbs') {
      behindWaist(material)
      if (this.skirted) coverLap(material)
    }
    if (surface === 'briefs') this.lay(material)
    if (surface !== 'limbs') this.holds.shade(material, surface)
  }

  /** What she wears on her thighs makes room for the skin of the low cuts. */
  private lay(material: T.Material): void {
    const compile = material.onBeforeCompile, key = material.customProgramCacheKey(), { underlayer } = this
    material.customProgramCacheKey = () => `${key}-laid`
    material.onBeforeCompile = (shader, renderer) => {
      compile.call(material, shader, renderer)
      shader.uniforms.uLaid = { get value() { return underlayer.clothing === 'shorts' ? 0 : MOST } }
      shader.vertexShader = 'attribute vec4 lying; uniform float uLaid;\n' + shader.vertexShader.replace('#include <skinning_vertex>', 'transformed += uLaid * lying.xyz;\n#include <skinning_vertex>')
    }
  }

  /** A lifted thigh comes up through the top of the skirt beside her waist. Light shorts would show there, so they and
   * the thigh count as further away than they are, and the skirt covers them. The shorts cover the thigh in the same way.
   * Only the front of the thigh comes up there. Behind it, the bow and the other leg are close enough to show through. */
  private yieldFront(material: T.Material, surface: 'limbs' | 'shorts'): void {
    const { underlayer } = this, below = surface === 'limbs' ? SHORTS_LEAD : 0
    addRecession(material, {
      name: `front-${surface}`,
      pars: 'uniform float uRecede;',
      // The other cuts share an edge with the thigh, so nothing may move then.
      uniforms: { uRecede: { get value() { return underlayer.clothing === 'shorts' ? 1 : 0 } } },
      first: /* glsl */`
        float front = smoothstep(-0.02, 0.03, -position.z);
        float receding = uRecede * (${below.toFixed(4)} + ${SKIRT_LEAD.toFixed(4)} * front) * smoothstep(0.76, 0.84, position.y) * (1.0 - smoothstep(1.12, 1.16, position.y)) * step(abs(position.x), 0.20);`,
      metres: 'receding',
    })
  }

  dispose(): void {
    this.texture.dispose()
  }

  update(rig: Rig): void {
    this.underlayer.show(oneSeat.value)
    const { weights, rotation, data, pixels } = this
    const { pose } = this.holds
    const cut = this.underlayer.clothing
    const briefs = cut === 'briefs'
    const hips = rig.turn('hips')
    this.inverse.copy(hips).invert()
    let straight = -1
    for (let i = 0; i < SIDES.length; i++) {
      const side = SIDES[i], thigh = rig.turn(`thigh${side}`)
      rotation.makeRotationFromQuaternion(this.relative.multiplyQuaternions(this.inverse, thigh))
      this.holds.thigh(i, rotation)
      this.relative.copy(thigh).invert().multiply(rig.turn(`shin${side}`))
      straight = Math.max(straight, this.axis.set(0, 1, 0).applyQuaternion(this.relative).y)
    }
    this.holds.update(rig, data.keys)
    if (oneSeat.value) return
    // The straighter knee limits the underlying bend at the leg overlap.
    const bend = 1 - T.MathUtils.smoothstep(straight, -0.10, 0.82)
    // Only the original briefs use the elastic panel and its bindings.
    if (!briefs && !bend && !this.bent) return
    const first = briefs ? 0 : ELASTIC
    const count = briefs ? (bend ? MODES : ELASTIC) : ELASTIC + BEND
    weights.fill(0)
    const { poses } = data
    for (let i = 0; i < poses.length; i += FEATURES + MODES) {
      let distance = 0
      for (let k = 0; k < FEATURES; k++) distance += (pose[k] - poses[i + k]) ** 2
      const influence = Math.exp(-0.32 * distance)
      for (let k = first; k < count; k++) weights[k] += influence * poses[i + FEATURES + k]
    }
    for (let k = first; k < count; k++) weights[k] *= k < ELASTIC ? 0.6 : bend
    rotation.makeRotationFromQuaternion(hips)
    if (!bend && this.bent) pixels.fill(0)
    this.bent = bend > 0
    if (briefs) for (const i of this.panel) this.combine(data.stretch, i * ELASTIC * 3, 3, 0, (i + 1) * 8)
    if (bend) {
      for (const i of this.body) this.combine(data.body, i * BEND * 6, 6, ELASTIC, (data.panel + 1 + i) * 8)
      if (briefs) {
        for (const i of this.garment) this.combine(data.garment, i * BEND * 6, 6, ELASTIC + BEND, data.seams[i] * 8)
      } else if (cut === 'shorts') {
        const firstShort = data.panel + 1 + data.skin
        for (let i = 0; i < this.shorts.count; i++) this.combine(this.shorts.basis, i * BEND * 6, 6, ELASTIC, (firstShort + i) * 8)
      }
    }
    this.texture.needsUpdate = true
  }

  private combine(basis: Int16Array, start: number, stride: number, first: number, out: number): void {
    const { weights, pixels } = this, m = this.rotation.elements
    const n = stride === 3 ? ELASTIC : BEND
    for (let c = 0; c < stride; c += 3) {
      let x = 0, y = 0, z = 0
      for (let k = 0, i = start + c; k < n; k++, i += stride) {
        const w = weights[first + k]
        x += basis[i] * w
        y += basis[i + 1] * w
        z += basis[i + 2] * w
      }
      // The fit was trained with normal differences scaled to 12 mm. Cloth bend
      // positions add to, rather than replace, the elastic offset written above.
      const scale = c ? 1 / 0.012 : 1
      const add = first === ELASTIC + BEND && !c
      for (let r = 0; r < 3; r++) {
        const index = out + (c ? 4 : 0) + r
        pixels[index] = (add ? pixels[index] : 0) + scale * (m[r] * x + m[r + 4] * y + m[r + 8] * z)
      }
    }
  }
}
