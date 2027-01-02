import * as T from 'three'

/** Heights between which the skin of the low cuts passes over into her belly. Above, it lies exactly on it. `waist` in `hold-fit.ts` ends there too. */
export const SEAM = { from: 1.094, to: 1.112 }
/** Metres from which on something is not the same surface any more. */
const NEAR = 0.014

/** Lays the upper end of that skin on her belly: in the same places, looking the same way and moved by the same joints. Two surfaces that only
 * nearly agree show a ragged line where one comes through the other. */
export function joinBelly(inset: T.SkinnedMesh, limbs: T.SkinnedMesh): void {
  const { position: p, normal: n, skinIndex: joints, skinWeight: weights } = inset.geometry.attributes
  const { attributes: { position, normal, skinIndex, skinWeight }, index } = limbs.geometry
  const low = SEAM.from - NEAR, faces: number[] = []
  for (let i = 0; i < index!.count; i += 3) {
    const corners = [index!.getX(i), index!.getX(i + 1), index!.getX(i + 2)]
    if (corners.some(c => position.getY(c) > low) && corners.every(c => position.getY(c) < 1.20 && Math.abs(position.getX(c)) < 0.2)) faces.push(...corners)
  }
  const slots = limbs.skeleton.bones.map(bone => inset.skeleton.bones.findIndex(({ name }) => name === bone.name))
  const at = new T.Vector3(), best = new T.Vector3(), spot = new T.Vector3(), part = new T.Vector3(), way = new T.Vector3(), own = new T.Vector3(), corner = new T.Vector3(), triangle = new T.Triangle()
  for (let i = 0; i < p.count; i++) {
    const share = T.MathUtils.smoothstep(p.getY(i), SEAM.from, SEAM.to)
    if (!share) continue
    at.fromBufferAttribute(p, i)
    let least = NEAR * NEAR, face = -1
    for (let f = 0; f < faces.length; f += 3) {
      triangle.setFromAttributeAndIndices(position, faces[f], faces[f + 1], faces[f + 2]).closestPointToPoint(at, spot)
      const distance = spot.distanceToSquared(at)
      if (distance >= least) continue
      least = distance
      face = f
      best.copy(spot)
    }
    if (face < 0) continue
    triangle.setFromAttributeAndIndices(position, faces[face], faces[face + 1], faces[face + 2]).getBarycoord(best, part)
    const parts = [part.x, part.y, part.z], mixed = new Map<number, number>()
    way.set(0, 0, 0)
    for (let k = 0; k < 3; k++) {
      way.addScaledVector(corner.fromBufferAttribute(normal, faces[face + k]), parts[k])
      for (let j = 0; j < 4; j++) {
        const slot = slots[skinIndex.getComponent(faces[face + k], j)], weight = skinWeight.getComponent(faces[face + k], j) * parts[k] * share
        if (weight > 0) mixed.set(slot, (mixed.get(slot) ?? 0) + weight)
      }
    }
    for (let j = 0; j < 4; j++) {
      const weight = weights.getComponent(i, j) * (1 - share)
      if (weight > 0) mixed.set(joints.getComponent(i, j), (mixed.get(joints.getComponent(i, j)) ?? 0) + weight)
    }
    const strongest = [...mixed].sort((a, b) => b[1] - a[1]).slice(0, 4), all = strongest.reduce((sum, [, weight]) => sum + weight, 0)
    let left = 255
    for (let j = 3; j > 0; j--) {
      const weight = Math.round(255 * (strongest[j]?.[1] ?? 0) / all)
      joints.setComponent(i, j, strongest[j]?.[0] ?? 0)
      weights.setComponent(i, j, weight / 255)
      left -= weight
    }
    joints.setComponent(i, 0, strongest[0][0])
    weights.setComponent(i, 0, left / 255)
    at.lerp(best, share)
    p.setXYZ(i, at.x, at.y, at.z)
    own.fromBufferAttribute(n, i).lerp(way.normalize(), share).normalize()
    n.setXYZ(i, own.x, own.y, own.z)
  }
}
