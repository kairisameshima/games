import * as T from 'three'

/**
 * Where her hands find hold on something that stands in her way. It is measured from the model, so that whatever a new place puts on the track can be vaulted without
 * any further word about it. All in metres from the middle of the thing: `x` to the right, `y` up, and `z` toward whoever comes along.
 */
export type Grip = {
  /** The best place for a hand at even steps across, from left to right. One without any hold there has a height of 0. */
  holds: readonly T.Vector3[]
  /** How high all of it reaches where she passes, and how wide the part with a hold is. */
  crest: number
  width: number
}

/** How far to each side and at which steps it is measured, how far from the middle a hold may be, and the highest one that her arms are of any use on. */
const REACH = { half: 0.48, step: 0.08, deep: 0.5, high: 1.05 }
/** Share of the highest hold down to which the others count as the same surface. */
const LEVEL = 0.8

const UP = new T.Vector3(0, 1, 0)
const corners = [new T.Vector3(), new T.Vector3(), new T.Vector3()]
const cut = new T.Vector3()

/** Measures a model from the geometries that it is made of, as it stands there when it is turned by `yaw` radians. */
export function measure(geometries: readonly T.BufferGeometry[], yaw = 0): Grip {
  const count = Math.round(2 * REACH.half / REACH.step) + 1
  const holds = Array.from({ length: count }, (_, i) => new T.Vector3(-REACH.half + i * REACH.step, 0, 0))
  let crest = 0
  for (const geometry of geometries) {
    const at = geometry.getAttribute('position'), { index } = geometry, total = index ? index.count : at.count
    for (let i = 0; i < total; i += 3) {
      for (const [k, corner] of corners.entries()) {
        corner.fromBufferAttribute(at, index ? index.getX(i + k) : i + k)
        if (yaw) corner.applyAxisAngle(UP, yaw)
      }
      const least = Math.min(corners[0].x, corners[1].x, corners[2].x), most = Math.max(corners[0].x, corners[1].x, corners[2].x)
      for (const hold of holds) {
        if (hold.x < least || hold.x > most) continue
        // Where the edges of this triangle cross the plane through the place. The highest point of the cut is one of them.
        for (let k = 0; k < 3; k++) {
          const from = corners[k], to = corners[(k + 1) % 3]
          if ((from.x - hold.x) * (to.x - hold.x) > 0) continue
          cut.lerpVectors(from, to, from.x === to.x ? 0 : (hold.x - from.x) / (to.x - from.x))
          crest = Math.max(crest, cut.y)
          if (cut.y > hold.y && cut.y <= REACH.high && Math.abs(cut.z) <= REACH.deep) hold.copy(cut).setX(hold.x)
        }
      }
    }
  }
  const best = Math.max(...holds.map(hold => hold.y))
  return { holds, crest, width: holds.filter(hold => hold.y > LEVEL * best).length * REACH.step }
}

/** The hold nearest to a place across. */
export function holdAt({ holds }: Grip, x: number): T.Vector3 {
  return holds[Math.round(T.MathUtils.clamp((x + REACH.half) / REACH.step, 0, holds.length - 1))]
}
