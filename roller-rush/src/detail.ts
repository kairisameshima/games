import * as T from 'three'
import { MeshoptSimplifier } from 'three/addons/libs/meshopt_simplifier.module.js'

const LIGHT_SHARE = 0.22
/** Largest shift of the surface, relative to the size of the object. */
const LIGHT_ERROR = 0.012
/** Index entries below which an object is already cheap. */
const WORTH_REDUCING = 300
/** What else to keep, and how much a change of it counts. Without these, flat walls would pick up the shading of their neighbours. */
const KEPT = [{ name: 'normal', size: 3, weight: 0.05 }, { name: 'color', size: 3, weight: 0.05 }, { name: 'finish', size: 1, weight: 0.02 }] as const

/** Entries of an index that holds the full surface followed by a simplified one over the same vertices. */
type Counts = { full: number; light: number }
export type Detail = Counts & { skip?: Counts }

export const detailReady = MeshoptSimplifier.ready

function simplified(geometry: T.BufferGeometry, indices: Uint16Array | Uint32Array): Uint16Array | Uint32Array {
  const position = geometry.getAttribute('position')
  const kept = KEPT.filter(({ name }) => geometry.hasAttribute(name))
  const weights = kept.flatMap(({ size, weight }) => new Array<number>(size).fill(weight))
  const values = new Float32Array(position.count * weights.length)
  let column = 0
  for (const { name, size } of kept) {
    const attribute = geometry.getAttribute(name)
    for (let c = 0; c < size; c++, column++) {
      for (let i = 0; i < position.count; i++) values[i * weights.length + column] = attribute.getComponent(i, c)
    }
  }
  const target = Math.floor(indices.length * LIGHT_SHARE / 3) * 3
  return MeshoptSimplifier.simplifyWithAttributes(indices, position.array as Float32Array, 3, values, weights.length, weights, null, target, LIGHT_ERROR, ['Prune', 'Permissive'])[0]
}

/** Appends a simplified surface to the index of a geometry. */
export function addLightSurface(geometry: T.BufferGeometry): Detail {
  const full = geometry.index!.array as Uint16Array | Uint32Array
  const light = full.length < WORTH_REDUCING ? full : simplified(geometry, full)
  const indices = full instanceof Uint16Array ? new Uint16Array(full.length + light.length) : new Uint32Array(full.length + light.length)
  indices.set(full)
  indices.set(light, full.length)
  geometry.setIndex(new T.BufferAttribute(indices, 1))
  geometry.setDrawRange(0, full.length)
  return { full: full.length, light: light.length }
}

/** The simplified surface alone, for copies far away. */
export function lightSurface(geometry: T.BufferGeometry, detail: Detail): T.BufferGeometry {
  const out = new T.BufferGeometry()
  for (const [name, attribute] of Object.entries(geometry.attributes)) out.setAttribute(name, attribute)
  out.setIndex(new T.BufferAttribute(geometry.index!.array.slice(detail.full), 1))
  return out
}

const depthMaterials = new Map<string, T.Material>()

/** One material per kind of object. three.js would share a single one and look its program up again at every change of kind. */
function depthMaterial(mesh: T.Mesh): T.Material {
  const kind = [mesh instanceof T.InstancedMesh, mesh instanceof T.InstancedMesh && mesh.instanceColor !== null, mesh instanceof T.SkinnedMesh, mesh.morphTargetInfluences !== undefined].join()
  const material = depthMaterials.get(kind) ?? new T.MeshDepthMaterial()
  depthMaterials.set(kind, material)
  return material
}

/** Casts shadows with the simplified surface. Full detail would cost the shadow passes as much as the screen, and it cannot be seen. */
export function castLightly(mesh: T.Mesh, detail: Detail): void {
  // Leaves are cut out of a texture, which only the material three.js derives from their own can do.
  const cutOut = !Array.isArray(mesh.material) && mesh.material.alphaTest > 0
  // For a plant that is not drawn many times this would be a shader more, built in the moment the plant comes into view.
  if (cutOut && !(mesh instanceof T.InstancedMesh)) return
  mesh.castShadow = true
  // Clothing can shorten either draw range without moving the shadow indices.
  const start = detail.full
  mesh.onBeforeShadow = () => {
    const skip = detail.skip?.light ?? 0
    mesh.geometry.setDrawRange(start + skip, detail.light - skip)
  }
  mesh.onAfterShadow = () => {
    const skip = detail.skip?.full ?? 0
    mesh.geometry.setDrawRange(skip, detail.full - skip)
  }
  if (!cutOut) mesh.customDepthMaterial = depthMaterial(mesh)
}
