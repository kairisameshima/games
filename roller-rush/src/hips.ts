import * as T from 'three'

const smooth = T.MathUtils.smoothstep

/** Where the middle of her hips lies in the model, in metres toward her back. */
export const HIPS_Z = -0.015

/** Metres that her seat is fuller than in the models, at its fullest point. Her hips and thighs stay as wide as they are.
 * What she wears under a skirt already has a seat of its own (`seatVolume`), and with the smaller share both are equally full, 125 mm. */
export const SEAT_DEPTH = { bare: 0.028, fitted: 0.008 }
/** It is fullest halfway down, runs out softly below the belt, and turns in more roundly above the thighs. */
const FULLEST = 0.992
export const SEAT_TOP = 1.105, SEAT_BOTTOM = 0.895

/** Share of that depth at a point of the unposed model. It only says how high and how far to the side the point is, so skin and every layer
 * of cloth over it move together. */
export function seatFullness(x: number, y: number, z: number): number {
  const side = Math.abs(x)
  if (y <= SEAT_BOTTOM || y >= SEAT_TOP || side >= 0.15) return 0
  const above = y > FULLEST, away = ((y - FULLEST) / (above ? SEAT_TOP - FULLEST : FULLEST - SEAT_BOTTOM)) ** 2
  const arc = (1 - away) ** 2 * (1 + (above ? 0.85 : 1.25) * away)
  const across = (0.62 + 0.38 * smooth(side, 0, 0.055)) * (1 - smooth(side, 0.07, 0.15))
  return arc * across * smooth(z, -0.02, 0.05)
}

const TOP = 1.11, ROW = 0.02, WAYS = 12
/** Millimetres from that middle to cloth pulled around her hips while she stands, in whatever she wears below.
 * A row for every height from the waist down, each from her front over her side to her back. The seat is shaped
 * in the shader, so these were read back from there and not from the model. */
const GIRTH = [
  [103, 106, 107, 111, 117, 125, 126, 124, 115, 103, 85, 76, 73],
  [104, 106, 107, 111, 124, 134, 135, 133, 130, 125, 108, 97, 94],
  [102, 103, 107, 119, 134, 143, 144, 142, 141, 137, 127, 114, 110],
  [99, 103, 109, 122, 143, 150, 152, 149, 149, 145, 139, 124, 120],
  [95, 98, 109, 129, 150, 157, 158, 156, 152, 151, 146, 131, 127],
  [93, 97, 108, 132, 156, 163, 165, 161, 156, 153, 149, 135, 130],
  [98, 102, 113, 138, 161, 168, 170, 164, 158, 154, 148, 134, 130],
  [101, 104, 116, 141, 163, 171, 171, 164, 156, 151, 142, 130, 125],
  [101, 105, 117, 142, 164, 171, 171, 162, 151, 143, 131, 117, 113],
  [101, 105, 117, 142, 165, 172, 171, 158, 144, 129, 109, 98, 94],
  [100, 104, 116, 141, 164, 171, 168, 155, 131, 104, 85, 76, 74],
  [99, 102, 114, 140, 163, 170, 166, 150, 119, 86, 70, 63, 61],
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
