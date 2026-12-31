import * as T from 'three'

/**
 * Where her hands find hold on something that stands in her way, or a foot. It is measured from the model, so that whatever a new place puts on the track can be vaulted
 * without any further word about it. All in metres: `x` to the right of where she passes, `y` up, and `z` from the middle of the thing toward whoever comes along.
 */
export type Grip = {
  /** The best place for a hand at even steps across, from left to right. One without any hold there has a height of 0. */
  holds: readonly T.Vector3[]
  /** How high all of it reaches where she passes, and how wide the part with a hold is. */
  crest: number
  width: number
  /** Where a foot can stand on it in the middle, if it is even enough for that. */
  step: T.Vector3 | null
}

/** What a model looks like from above, in columns from left to right: the middle of the highest surface that a hand can use, and how high all of it is. */
export type Relief = readonly { readonly y: number; readonly z: number; readonly crest: number }[]

/** Metres between the places at which it is measured, across and along it. */
const ACROSS = 0.08
const ALONG = 0.02
/** Rows to both sides of the middle, so half a metre, and columns to both sides of her in which she looks for a hold. */
const ROWS = 25
const REACH = 6
/** The highest hold that her arms are of any use on. */
const HIGH = 1.05
/** Share of the highest hold down to which the others count as its width. */
const SHARE = 0.8
/** Metres that her hand goes aside for a hold that is one metre higher. */
const WORTH = 0.8
/** Metres that an even surface goes up and down at most, and that a foot has it nearer or farther to its sides. */
const EVEN = 0.025
const STRAIGHT = 0.06

const UP = new T.Vector3(0, 1, 0)
const corners = [new T.Vector3(), new T.Vector3(), new T.Vector3()] as const
const cut = new T.Vector3()
const near = new T.Vector3()
const far = new T.Vector3()

/** Measures a model from the geometries that it is made of, as it stands there when it is turned by `yaw` radians. */
export function measure(geometries: readonly T.BufferGeometry[], yaw = 0): Relief {
  const box = new T.Box3()
  for (const geometry of geometries) {
    if (!geometry.boundingBox) geometry.computeBoundingBox()
    box.union(geometry.boundingBox!)
  }
  box.applyMatrix4(new T.Matrix4().makeRotationY(yaw))
  const half = Math.floor(Math.max(-box.min.x, box.max.x) / ACROSS), rows = 2 * ROWS + 1
  const heights = Array.from({ length: 2 * half + 1 }, () => new Float32Array(rows)), crests = new Float32Array(2 * half + 1)
  for (const geometry of geometries) {
    // Behind what is drawn the index may go on with a simplified surface.
    const at = geometry.getAttribute('position'), { index, drawRange } = geometry, total = Math.min(index ? index.count : at.count, drawRange.count)
    for (let i = 0; i < total; i += 3) {
      for (const [k, corner] of corners.entries()) {
        corner.fromBufferAttribute(at, index ? index.getX(i + k) : i + k)
        if (yaw) corner.applyAxisAngle(UP, yaw)
      }
      const last = Math.floor(Math.max(corners[0].x, corners[1].x, corners[2].x) / ACROSS)
      for (let column = Math.ceil(Math.min(corners[0].x, corners[1].x, corners[2].x) / ACROSS); column <= last; column++) {
        slice(column * ACROSS)
        crests[column + half] = Math.max(crests[column + half], near.y, far.y)
        // From one end of the cut to the other its height changes evenly.
        const profile = heights[column + half], from = Math.max(Math.round(far.z / ALONG), -ROWS), to = Math.min(Math.round(near.z / ALONG), ROWS)
        for (let row = from; row <= to; row++) {
          const share = near.z - far.z < 1e-6 ? 0 : T.MathUtils.clamp((row * ALONG - far.z) / (near.z - far.z), 0, 1)
          profile[row + ROWS] = Math.max(profile[row + ROWS], far.y + (near.y - far.y) * share)
        }
      }
    }
  }
  return heights.map((profile, column) => ({ ...surface(profile), crest: crests[column] }))
}

/** Cuts the triangle across at a place. `near` and `far` are the ends of the cut. */
function slice(x: number): void {
  near.z = -Infinity
  far.z = Infinity
  for (let k = 0; k < 3; k++) {
    const from = corners[k], to = corners[(k + 1) % 3]
    if ((from.x - x) * (to.x - x) > 0) continue
    cut.lerpVectors(from, to, from.x === to.x ? 0 : (x - from.x) / (to.x - from.x))
    if (cut.z > near.z) near.copy(cut)
    if (cut.z < far.z) far.copy(cut)
  }
}

/** The middle of the longest stretch at the greatest height that a hand gets to. */
function surface(profile: Float32Array): { y: number; z: number } {
  let top = 0
  for (const height of profile) if (height <= HIGH) top = Math.max(top, height)
  let start = 0, length = 0, run = 0
  for (const [row, height] of profile.entries()) {
    run = height > top - EVEN && height <= HIGH ? run + 1 : 0
    if (run <= length) continue
    length = run
    start = row - run + 1
  }
  const middle = start + (length - 1 >> 1)
  return { y: profile[middle], z: (middle - ROWS) * ALONG }
}

/** What she finds where she passes it, so many metres to the right of its middle. */
export function gripAt(relief: Relief, x = 0): Grip {
  const middle = (relief.length - 1) / 2 + Math.round(x / ACROSS)
  const there = Array.from({ length: 2 * REACH + 1 }, (_, i) => relief[middle + i - REACH] ?? { y: 0, z: 0, crest: 0 })
  const holds = there.map(({ y, z }, i) => new T.Vector3((i - REACH) * ACROSS, y, z)), best = Math.max(...holds.map(({ y }) => y)), top = holds[REACH]
  const even = there.slice(REACH - 1, REACH + 2).every(({ y, z, crest }) => Math.abs(y - top.y) < EVEN && crest < top.y + EVEN && Math.abs(z - top.z) < STRAIGHT)
  return { holds, crest: Math.max(...there.map(({ crest }) => crest)), width: holds.filter(({ y }) => y > SHARE * best).length * ACROSS, step: even ? top : null }
}

/** The best hold for a hand that would like to be at a place across. A low one between two higher ones is a gap, and she takes one beside it. */
export function holdAt({ holds }: Grip, x: number): T.Vector3 {
  const cost = (hold: T.Vector3): number => Math.abs(hold.x - x) - WORTH * hold.y
  return holds.reduce((best, hold) => cost(hold) < cost(best) ? hold : best)
}
