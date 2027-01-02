import * as T from 'three'
import { hipGirth, HIPS_Z } from './hips.ts'

/** Heights between which a belt lies. What reaches further up or down, like a top or a skirt, is no belt. */
const LOW = 0.96, HIGH = 1.16
/** Directions around her, and rows with their height in metres, in which its room is measured. */
const WAYS = 24, ROW = 0.02, ROWS = Math.ceil((HIGH - LOW) / ROW) + 1
/** Metres that a belt keeps over her hips, for what she wears below it, and the most that it is drawn in. */
const ROOM = 0.006, MOST = 0.030

/** The pieces of a mesh that are not joined to each other, as the number of one of its points for each point. Points in the same place count as one. */
export function piecesOf({ attributes: { position }, index }: T.BufferGeometry): Int32Array {
  const first = new Map<string, number>(), above = new Int32Array(position.count)
  for (let i = 0; i < above.length; i++) {
    const place = `${position.getX(i)},${position.getY(i)},${position.getZ(i)}`
    above[i] = first.get(place) ?? i
    if (above[i] === i) first.set(place, i)
  }
  const top = (i: number): number => {
    while (above[i] !== i) i = above[i] = above[above[i]]
    return i
  }
  for (let t = 0; t < index!.count; t += 3) {
    const a = top(index!.getX(t))
    for (const corner of [index!.getX(t + 1), index!.getX(t + 2)]) above[top(corner)] = a
  }
  return above.map((_, i) => top(i))
}

/** Belts and the frills on them are modelled as loose rings, and from above one looks into the dark behind them. Draws them in until they lie on her hips. */
export function drawInBelts({ geometry, skeleton }: T.SkinnedMesh): void {
  const { lerp, clamp } = T.MathUtils, { position, skinIndex, skinWeight, fitIndex } = geometry.attributes, pieces = piecesOf(geometry)
  const limbs = skeleton.bones.map(({ name }) => /^(thigh|shin|foot|arm|fore|hand)/.test(name)), rings = new Set(pieces)
  for (let i = 0; i < position.count; i++) {
    const y = position.getY(i)
    let held = 0
    for (let k = 0; k < 4; k++) if (limbs[skinIndex.getComponent(i, k)]) held += skinWeight.getComponent(i, k)
    if (y < LOW || y > HIGH || held > 0.5 || fitIndex?.getX(i)) rings.delete(pieces[i])
  }
  const sides = new Map([...rings].map(piece => [piece, 0]))
  for (let i = 0; i < position.count; i++) if (rings.has(pieces[i])) sides.set(pieces[i], sides.get(pieces[i])! | 1 << (position.getX(i) > 0 ? 1 : 0) + (position.getZ(i) > HIPS_Z ? 2 : 0))
  // A bow or a tail sits on one side of her. Only what goes all the way around is a belt.
  for (const [piece, seen] of sides) if (seen !== 0b1111) rings.delete(piece)
  if (!rings.size) return
  const room = new Float32Array(ROWS * WAYS).fill(Infinity), cell = (x: number, y: number, z: number): [row: number, way: number] => [(y - LOW) / ROW, (Math.atan2(x, -z) / (2 * Math.PI) + 1) % 1 * WAYS]
  for (let i = 0; i < position.count; i++) {
    if (!rings.has(pieces[i])) continue
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i) - HIPS_Z, [row, way] = cell(x, y, z), at = Math.round(row) * WAYS + Math.round(way) % WAYS
    room[at] = Math.min(room[at], Math.hypot(x, z) - hipGirth(x, y, z) - ROOM)
  }
  let moves = room.map(free => Number.isFinite(free) ? clamp(free, 0, MOST) : NaN)
  // The cloth moves as a whole, so every place takes part in what its neighbours do.
  for (let pass = 0; pass < 4; pass++) moves = moves.map((own, i) => {
    const row = Math.floor(i / WAYS), way = i % WAYS
    let sum = 0, total = 0
    for (const [r, w, share] of [[row, way, 2], [row, (way + 1) % WAYS, 1], [row, (way + WAYS - 1) % WAYS, 1], [row - 1, way, 1], [row + 1, way, 1]]) {
      const value = r < 0 || r >= ROWS ? NaN : moves[r * WAYS + w]
      if (Number.isNaN(value)) continue
      sum += share * value
      total += share
    }
    return total ? sum / total : own
  })
  for (let i = 0; i < position.count; i++) {
    if (!rings.has(pieces[i])) continue
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i) - HIPS_Z, [row, way] = cell(x, y, z), r = Math.min(ROWS - 2, Math.floor(row)), w = Math.floor(way) % WAYS, next = (w + 1) % WAYS
    const value = (q: number, v: number): number => Number.isNaN(moves[q * WAYS + v]) ? 0 : moves[q * WAYS + v]
    const move = lerp(lerp(value(r, w), value(r, next), way % 1), lerp(value(r + 1, w), value(r + 1, next), way % 1), row - r), radius = Math.hypot(x, z)
    position.setXYZ(i, x * (1 - move / radius), y, z * (1 - move / radius) + HIPS_Z)
  }
}
