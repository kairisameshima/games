/** Where the middle of her hips lies in the model, in metres toward her back. */
export const HIPS_Z = -0.015

const TOP = 1.11, ROW = 0.02, WAYS = 12
/** Millimetres from that middle to cloth pulled around her hips while she stands, in whatever she wears below.
 * A row for every height from the waist down, each from her front over her side to her back. The seat is shaped
 * in the shader, so these were read back from there and not from the model. */
const GIRTH = [
  [103, 106, 107, 111, 117, 125, 126, 124, 114, 103, 85, 76, 73],
  [104, 106, 107, 111, 124, 134, 135, 133, 129, 124, 106, 95, 92],
  [102, 103, 107, 119, 134, 143, 144, 142, 140, 133, 122, 109, 105],
  [99, 103, 109, 122, 143, 150, 152, 149, 148, 143, 131, 118, 114],
  [95, 98, 109, 129, 150, 157, 158, 156, 152, 148, 138, 124, 119],
  [93, 97, 108, 132, 156, 163, 165, 161, 156, 151, 141, 126, 122],
  [98, 102, 113, 138, 161, 168, 170, 164, 157, 151, 140, 126, 122],
  [101, 104, 116, 141, 163, 171, 171, 164, 155, 147, 134, 121, 117],
  [101, 105, 117, 142, 164, 171, 171, 162, 150, 139, 123, 110, 106],
  [101, 105, 117, 142, 165, 172, 171, 158, 144, 125, 103, 92, 89],
  [100, 104, 116, 141, 164, 171, 168, 155, 131, 101, 83, 74, 72],
  [99, 102, 114, 140, 163, 170, 166, 150, 119, 85, 70, 63, 60],
  [98, 101, 113, 138, 161, 168, 163, 147, 114, 80, 66, 59, 57],
  [96, 100, 111, 136, 159, 166, 160, 143, 108, 77, 63, 56, 54],
]

/** Metres from the middle of her hips to their hull in the direction of `x` and `z`, which starts at `HIPS_Z`. */
export function hipGirth(x: number, y: number, z: number): number {
  const row = Math.min(Math.max((TOP - y) / ROW, 0), GIRTH.length - 1.001), way = Math.min(Math.atan2(Math.abs(x), -z) / Math.PI * WAYS, WAYS - 0.001)
  const r = Math.floor(row), w = Math.floor(way), down = row - r, around = way - w
  const between = (girth: number[]): number => girth[w] + (girth[w + 1] - girth[w]) * around
  const above = between(GIRTH[r]), below = between(GIRTH[r + 1])
  return (above + (below - above) * down) / 1000
}
