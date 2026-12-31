import { MeshoptSimplifier } from 'three/addons/libs/meshopt_simplifier.module.js'

const LIGHT_SHARE = 0.22
/** Largest shift of the surface, relative to the size of the object. */
const LIGHT_ERROR = 0.012

export type Indices = Uint16Array | Uint32Array
/** Something else to keep besides the shape, as it lies in memory, and how much a change of it counts. */
export type Trait = { array: Int8Array | Uint8Array | Int16Array | Uint16Array | Float32Array; stride: number; offset: number; size: number; scale: number; weight: number }
export type Surface = { indices: Indices; positions: Float32Array; traits: readonly Trait[] }

export const simplifierReady = MeshoptSimplifier.ready

/** A surface with fewer triangles over the same vertices. */
export function simplify({ indices, positions, traits }: Surface): Indices {
  const count = positions.length / 3, weights = traits.flatMap(({ size, weight }) => new Array<number>(size).fill(weight)), wide = weights.length
  const values = new Float32Array(count * wide)
  let column = 0
  for (const { array, stride, offset, size, scale } of traits) {
    for (let c = 0; c < size; c++, column++) {
      for (let i = 0, from = offset + c, to = column; i < count; i++, from += stride, to += wide) values[to] = Math.max(array[from] * scale, -1)
    }
  }
  const target = Math.floor(indices.length * LIGHT_SHARE / 3) * 3
  return MeshoptSimplifier.simplifyWithAttributes(indices, positions, 3, values, wide, weights, null, target, LIGHT_ERROR, ['Prune', 'Permissive'])[0]
}
