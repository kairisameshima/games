import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

/** Per-frame action driving animateActor; shared across all actor archetypes. */
export type ActorAction = 'idle' | 'walk' | 'work' | 'carry' | 'attack' | 'flee'

export interface PartSpec {
  geo: THREE.BufferGeometry
  matrix: THREE.Matrix4
  color: THREE.Color
}

const colorCache = new Map<number, THREE.Color>()
export function col(hex: number): THREE.Color {
  let c = colorCache.get(hex)
  if (!c) {
    c = new THREE.Color(hex)
    colorCache.set(hex, c)
  }
  return c
}

const _pos = new THREE.Vector3()
const _quat = new THREE.Quaternion()
const _scale = new THREE.Vector3()
const _euler = new THREE.Euler()

/** Builds a baked local transform matrix for one composite body-part primitive. */
export function xform(
  px = 0, py = 0, pz = 0,
  rx = 0, ry = 0, rz = 0,
  sx = 1, sy = 1, sz = 1,
): THREE.Matrix4 {
  _pos.set(px, py, pz)
  _euler.set(rx, ry, rz)
  _quat.setFromEuler(_euler)
  _scale.set(sx, sy, sz)
  return new THREE.Matrix4().compose(_pos, _quat, _scale)
}

export function part(geometry: THREE.BufferGeometry, matrix: THREE.Matrix4, hex: number): PartSpec {
  return { geo: geometry, matrix, color: col(hex) }
}

function paint(source: THREE.BufferGeometry, matrix: THREE.Matrix4, color: THREE.Color): THREE.BufferGeometry {
  // Icosahedra have no index. Every shape in a merged draw needs the same layout.
  const g = source.index ? source.toNonIndexed() : source.clone()
  g.deleteAttribute('uv')
  g.applyMatrix4(matrix)
  const count = g.attributes.position.count
  const data = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    data[i * 3] = color.r
    data[i * 3 + 1] = color.g
    data[i * 3 + 2] = color.b
  }
  g.setAttribute('color', new THREE.BufferAttribute(data, 3))
  return g
}

/** Merges several painted primitives into one shadow-casting mesh: one draw call per composite body part. */
export function buildMesh(parts: PartSpec[], material: THREE.Material): THREE.Mesh {
  const geometry = mergeGeometries(parts.map((p) => paint(p.geo, p.matrix, p.color)), false)
  const mesh = new THREE.Mesh(geometry, material)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

const standardCache = new Map<string, THREE.MeshStandardMaterial>()
/** Shared vertex-colored material reused across every composite body part of one archetype. */
export function vertexMaterial(key: string, opts: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
  let m = standardCache.get(key)
  if (!m) {
    m = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, ...opts })
    standardCache.set(key, m)
  }
  return m
}

const tintCache = new Map<string, THREE.MeshStandardMaterial>()
/** Shared flat-tint material (e.g. a tinted glass dome) with no per-vertex colors. */
export function tintMaterial(key: string, opts: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial {
  let m = tintCache.get(key)
  if (!m) {
    m = new THREE.MeshStandardMaterial({ flatShading: true, ...opts })
    tintCache.set(key, m)
  }
  return m
}

const glowCache = new Map<number, THREE.MeshBasicMaterial>()
/** Cheap unlit accent material (lamps, visors, muzzle flashes). Never mutate it per-instance:
 *  only toggle an accent mesh's own .visible / .scale, since the material is shared by hex. */
export function glowMaterial(hex: number): THREE.MeshBasicMaterial {
  let m = glowCache.get(hex)
  if (!m) {
    m = new THREE.MeshBasicMaterial({ color: hex })
    glowCache.set(hex, m)
  }
  return m
}

/** Low-segment primitives for a faceted, painterly silhouette. */
export const geo = {
  box: (w: number, h: number, d: number): THREE.BoxGeometry => new THREE.BoxGeometry(w, h, d),
  capsule: (r: number, len: number, capSeg = 3, radSeg = 6): THREE.CapsuleGeometry =>
    new THREE.CapsuleGeometry(r, len, capSeg, radSeg),
  cone: (r: number, h: number, seg = 6): THREE.ConeGeometry => new THREE.ConeGeometry(r, h, seg),
  cyl: (rt: number, rb: number, h: number, seg = 8): THREE.CylinderGeometry =>
    new THREE.CylinderGeometry(rt, rb, h, seg),
  sphere: (r: number, w = 7, h = 5): THREE.SphereGeometry => new THREE.SphereGeometry(r, w, h),
  ico: (r: number, detail = 0): THREE.IcosahedronGeometry => new THREE.IcosahedronGeometry(r, detail),
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}
export function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v
}
/** Triangular impulse, 1 at `center` fading to 0 across `width`; drives recoil/flash snaps. */
export function spike(t: number, center: number, width: number): number {
  const d = Math.abs(t - center) / width
  return d >= 1 ? 0 : 1 - d
}

/** Per-actor real-time clock that keeps advancing smoothly even when the caller resets the
 *  `seconds` passed to animateActor back to 0 on every attack shot. Used only for ambient motion
 *  (sail flutter, spinning turbines) that must never stutter once an actor starts shooting. */
export function tick(root: THREE.Object3D, seconds: number): number {
  const u = root.userData as { _clock?: number; _raw?: number }
  const prevClock = u._clock ?? 0
  const prevRaw = u._raw ?? seconds
  let delta = seconds - prevRaw
  if (delta < 0 || delta > 0.25) delta = 1 / 60
  const clock = prevClock + delta
  u._clock = clock
  u._raw = seconds
  return clock
}
