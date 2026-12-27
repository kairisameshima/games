declare module 'three/addons/libs/meshopt_simplifier.module.js' {
  export const MeshoptSimplifier: {
    ready: Promise<void>
    simplifyWithAttributes<Indices extends Uint16Array | Uint32Array>(
      indices: Indices, positions: Float32Array, positionStride: number, attributes: Float32Array, attributeStride: number, weights: readonly number[],
      locked: Uint8Array | null, targetIndexCount: number, targetError: number, flags?: ('LockBorder' | 'Sparse' | 'ErrorAbsolute' | 'Prune' | 'Permissive')[],
    ): [indices: Indices, error: number]
  }
}
