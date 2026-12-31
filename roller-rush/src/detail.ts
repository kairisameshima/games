import * as T from 'three'
import { simplifierReady, simplify, type Indices, type Surface, type Trait } from './simplify.ts'

/** Index entries below which an object is already cheap. */
const WORTH_REDUCING = 300
/** What else to keep, and how much a change of it counts. Without these, flat walls would pick up the shading of their neighbours. */
const KEPT = [{ name: 'normal', size: 3, weight: 0.05 }, { name: 'color', size: 3, weight: 0.05 }, { name: 'finish', size: 1, weight: 0.02 }] as const

/** Entries of an index that holds the full surface and a simplified one over the same vertices, and where that begins. */
export type Counts = { full: number; light: number }
export type Detail = Counts & { from: number; skip?: Counts }

export const detailReady = simplifierReady

/** The whole number that stands for 1, by how the numbers are stored. */
const LARGEST = new Map<unknown, number>([[Int8Array, 127], [Uint8Array, 255], [Int16Array, 32767], [Uint16Array, 65535]])

function surfaceOf(geometry: T.BufferGeometry): Surface {
  const traits = KEPT.flatMap(({ name, size, weight }): Trait[] => {
    const attribute = geometry.getAttribute(name) as T.BufferAttribute | T.InterleavedBufferAttribute | undefined
    if (!attribute) return []
    const { array, stride, offset } = attribute instanceof T.InterleavedBufferAttribute
      ? { array: attribute.data.array, stride: attribute.data.stride, offset: attribute.offset } : { array: attribute.array, stride: attribute.itemSize, offset: 0 }
    return [{ array: array as Trait['array'], stride, offset, size, weight, scale: attribute.normalized ? 1 / LARGEST.get(array.constructor)! : 1 }]
  })
  return { indices: geometry.index!.array as Indices, positions: geometry.getAttribute('position').array as Float32Array, traits }
}

/** Appends a simplified surface to the index of a geometry. */
function append(geometry: T.BufferGeometry, light: Indices): Detail {
  const full = geometry.index!.array as Indices
  const indices = full instanceof Uint16Array ? new Uint16Array(full.length + light.length) : new Uint32Array(full.length + light.length)
  indices.set(full)
  indices.set(light, full.length)
  geometry.setIndex(new T.BufferAttribute(indices, 1))
  geometry.setDrawRange(0, full.length)
  return { full: full.length, from: full.length, light: light.length }
}

export function addLightSurface(geometry: T.BufferGeometry): Detail {
  const full = geometry.index!.array as Indices
  return append(geometry, full.length < WORTH_REDUCING ? full : simplify(surfaceOf(geometry)))
}

let worker: Worker | undefined
/** Without it everything casts its shadow in full detail, which looks the same. */
let broken = false
/** What to do with the answers that are on their way, in their order. */
const orders: ((light: Indices | null) => void)[] = []
/** Settles with the last of them. */
let latest: Promise<void> = Promise.resolve()

function hire(): Worker {
  const hired = new Worker(new URL('./simplify.worker.ts', import.meta.url), { type: 'module' })
  hired.onmessage = ({ data }: MessageEvent<Indices | null>) => orders.shift()!(data)
  // It answers whatever goes wrong with a surface, so this is only for when it cannot be loaded.
  hired.onerror = event => {
    console.warn('Shadows stay in full detail', event)
    broken = true
    hired.terminate()
    for (const answer of orders.splice(0)) answer(null)
  }
  return hired
}

/** The worker takes one after the other, so they come back in the order in which they were sent. */
function order({ indices, positions, traits }: Surface, deliver: (light: Indices) => void): void {
  if (broken) return
  worker ??= hire()
  latest = new Promise(resolve => {
    orders.push(light => {
      if (light) deliver(light)
      resolve()
    })
  })
  // The game goes on using its own numbers, so the worker gets copies, and only of this shape: those of a whole file lie in one piece.
  const copy = { indices: indices.slice(), positions: positions.slice(), traits: traits.map(trait => ({ ...trait, array: trait.array.slice() })) }
  worker.postMessage(copy, [copy.indices, copy.positions, ...copy.traits.map(({ array }) => array)].map(({ buffer }) => buffer))
}

/** Settles when every simplified surface that was wanted until now is here. */
export function lightened(): Promise<void> {
  return latest
}

/**
 * The same for scenery, of which there is so much that it would hold up the start. It is worked out beside the game, and until it is here the full surface
 * stands in for it. `distant` has the simplified surface alone, for copies far away.
 */
export function lighten(geometry: T.BufferGeometry): { detail: Detail; distant: T.BufferGeometry } {
  const { count } = geometry.index!, detail: Detail = { full: count, from: 0, light: count }, distant = new T.BufferGeometry()
  for (const [name, attribute] of Object.entries(geometry.attributes)) distant.setAttribute(name, attribute)
  distant.setIndex(geometry.index)
  distant.boundingSphere = geometry.boundingSphere
  geometry.setDrawRange(0, count)
  if (count >= WORTH_REDUCING) {
    order(surfaceOf(geometry), light => {
      Object.assign(detail, append(geometry, light))
      distant.setIndex(new T.BufferAttribute(light, 1))
    })
  }
  return { detail, distant }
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
  mesh.onBeforeShadow = () => {
    const skip = detail.skip?.light ?? 0
    mesh.geometry.setDrawRange(detail.from + skip, detail.light - skip)
  }
  mesh.onAfterShadow = () => {
    const skip = detail.skip?.full ?? 0
    mesh.geometry.setDrawRange(skip, detail.full - skip)
  }
  if (!cutOut) mesh.customDepthMaterial = depthMaterial(mesh)
}
