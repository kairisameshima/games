import * as T from 'three'

/** Heights between which the skin of the low cuts overlaps her thighs, and how far from it cloth still lies on it, in metres. */
const BOTTOM = 0.815, TOP = 0.950, NEAR = 0.0125
/** Room that cloth keeps over that skin, and the most that it moves for it. */
const ROOM = 0.0018
export const MOST = 0.007
/** How much further out than its model that skin is drawn, at its lower end and above it. `inlay` in `hold-fit.ts` does it. */
const LAP = { low: 0.0028, high: 0.00075, from: 0.853, to: 0.874, ends: 0.920 }

const cell = (v: number): number => Math.floor(v / NEAR)
const key = (x: number, y: number, z: number): number => x * 1048576 + y * 1024 + z

/** The low cuts bring skin of their own, which is fuller at the top of the thigh than the one that stockings, garters and straps were made
 * on. Stores for every point of the clothes the way out to where it lies on that skin, as the attribute `lying` in shares of `MOST`. Returns
 * for every point of that skin whether any of them covers it, as 255 or 0. */
export function layOnThighs(cloth: T.SkinnedMesh, skin: T.BufferGeometry): Uint8Array {
  const { smoothstep, lerp, clamp } = T.MathUtils
  const { position: p, normal: n } = skin.attributes, { position, normal, skinIndex, skinWeight } = cloth.geometry.attributes
  const cells = new Map<number, number[]>()
  for (let j = 0; j < p.count; j++) {
    if (p.getY(j) > TOP + NEAR) continue
    const at = key(cell(p.getX(j)), cell(p.getY(j)), cell(p.getZ(j))), others = cells.get(at)
    if (others) others.push(j)
    else cells.set(at, [j])
  }
  /** Calls back for all points of the skin around one of the clothes, with the square of the distance. */
  const around = (x: number, y: number, z: number, found: (j: number, d: number) => void): void => {
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
      for (const j of cells.get(key(cell(x) + a, cell(y) + b, cell(z) + c)) ?? []) {
        const d = (x - p.getX(j)) ** 2 + (y - p.getY(j)) ** 2 + (z - p.getZ(j)) ** 2
        if (d < NEAR * NEAR) found(j, d)
      }
    }
  }
  const leg = cloth.skeleton.bones.map(({ name }) => name.startsWith('thigh'))
  const worn: number[] = [], needed = new Float32Array(p.count), covered = new Uint8Array(p.count)
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
    if (y < BOTTOM || y > TOP || Math.abs(x) > 0.2) continue
    let held = 0
    for (let k = 0; k < 4; k++) if (leg[skinIndex.getComponent(i, k)]) held += skinWeight.getComponent(i, k)
    if (held < 0.9) continue
    worn.push(i)
    around(x, y, z, j => {
      const nx = n.getX(j), ny = n.getY(j), nz = n.getZ(j), height = p.getY(j)
      // Only the outside of a piece counts. The edge of a band turns in under it.
      if (normal.getX(i) * nx + normal.getY(i) * ny + normal.getZ(i) * nz < 0.7) return
      // Skin just above the edge lies free.
      if (y > height) covered[j] = 255
      const lap = lerp(LAP.low, LAP.high, smoothstep(height, LAP.from, LAP.to)) * (1 - smoothstep(height, LAP.to, LAP.ends))
      const gap = (x - p.getX(j)) * nx + (y - height) * ny + (z - p.getZ(j)) * nz - lap
      if (gap > -MOST) needed[j] = Math.max(needed[j], clamp(ROOM - gap, 0, MOST))
    })
  }
  const lying = new Int8Array(4 * position.count)
  for (const i of worn) {
    let total = 0, x = 0, y = 0, z = 0
    around(position.getX(i), position.getY(i), position.getZ(i), (j, d) => {
      const share = (1 - d / (NEAR * NEAR)) ** 2, out = share * needed[j]
      total += share
      x += out * n.getX(j)
      y += out * n.getY(j)
      z += out * n.getZ(j)
    })
    if (total) for (const [k, way] of [x, y, z].entries()) lying[4 * i + k] = Math.round(127 * way / total / MOST)
  }
  cloth.geometry.setAttribute('lying', new T.BufferAttribute(lying, 4, true))
  return covered
}
