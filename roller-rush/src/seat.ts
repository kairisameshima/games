import * as T from 'three'
import { piecesOf } from './belt-fit.ts'

export type Hips = 'classic' | 'new'
/** Whether her seat bends on her own joints alone, with the shorts as a part of it, or by the older rules in `hold-fit.ts` and `hip-fit.ts`. */
export const oneSeat = { value: false }

/** Metres that fill the numbers in which the way from her skin out to the shorts is kept. */
const OUT = 0.03

/** From each point of the skin in the low cuts out to the shorts, and which way the shorts look there. */
export type ShortsOnSeat = { ways: Int16Array; looks: Int8Array }

/** `light` for the model with fewer points that phones load. */
export async function loadShortsOnSeat(light: boolean): Promise<ShortsOnSeat> {
  const url = light ? new URL('./assets/seat-shorts_lite.bin', import.meta.url) : new URL('./assets/seat-shorts.bin', import.meta.url), response = await fetch(url)
  if (!response.ok) throw new Error(`Cannot load ${url.pathname}: ${response.status}`)
  const file = await response.arrayBuffer(), size = file.byteLength / 3
  return { ways: new Int16Array(file, 0, size), looks: new Int8Array(file, 2 * size, size) }
}

/** Lays the skin of the low cuts out where the shorts are. So they bend as the seat does, and nothing of her can come through them. */
export function layShorts({ ways, looks }: ShortsOnSeat, { attributes: { position, normal } }: T.BufferGeometry): void {
  if (3 * position.count !== ways.length) throw new Error(`The seat has ${position.count} points instead of ${ways.length / 3}`)
  for (let i = 0; i < position.count; i++) {
    const at = 3 * i
    position.setXYZ(i, position.getX(i) + ways[at] / 32767 * OUT, position.getY(i) + ways[at + 1] / 32767 * OUT, position.getZ(i) + ways[at + 2] / 32767 * OUT)
    normal.setXYZ(i, looks[at] / 127, looks[at + 1] / 127, looks[at + 2] / 127)
  }
}

/** Heights, in the unposed skater, between which the hem of a corset passes over from her hips to the seat. What goes on below `ends`, like a
 * garter, hangs on her legs. */
const HEM = { from: 1.125, to: 1.060, ends: 1.030 }
/** Metres from the seat up to which something lies on it, and from where on it does not. */
const NEAR = [0.030, 0.045] as const
const CELL = 0.03
/** How much further than the closest point of the seat others may lie and still count, in metres. */
const EVEN = 0.010
const BODY = /^(hips|spine|chest|thigh|brief)/

/** Lets a hem bend with the seat, or hang on her hips as it was made. */
export type HemSwitch = (soft: boolean) => void

/** The hem of a corset hangs on her hips alone, and sticks out like a plate when her seat moves away below it. So it can bend with the seat. */
export function softenHem(cloth: T.SkinnedMesh, seat: T.SkinnedMesh): HemSwitch {
  const { position, skinIndex, skinWeight } = cloth.geometry.attributes, { position: points, skinIndex: joints, skinWeight: weights } = seat.geometry.attributes
  const pieces = piecesOf(cloth.geometry), lowest = new Map<number, number>(), body = cloth.skeleton.bones.map(({ name }) => BODY.test(name)), cells = new Map<string, number[]>(), cell = (x: number, y: number, z: number): string => `${Math.floor(x / CELL)},${Math.floor(y / CELL)},${Math.floor(z / CELL)}`
  for (let i = 0; i < points.count; i++) {
    const at = cell(points.getX(i), points.getY(i), points.getZ(i))
    cells.set(at, [...cells.get(at) ?? [], i])
  }
  // Four joints and their weights for each point that changes.
  const changed: number[] = [], stiff: number[] = [], seated: number[] = []
  for (let i = 0; i < position.count; i++) lowest.set(pieces[i], Math.min(lowest.get(pieces[i]) ?? Infinity, position.getY(i)))
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i), y = position.getY(i), z = position.getZ(i)
    if (y > HEM.from || lowest.get(pieces[i])! < HEM.ends) continue
    if ([0, 1, 2, 3].some(k => skinWeight.getComponent(i, k) > 0 && !body[skinIndex.getComponent(i, k)])) continue
    const around: [point: number, far: number][] = []
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (let c = -2; c <= 2; c++) for (const j of cells.get(cell(x + a * CELL, y + b * CELL, z + c * CELL)) ?? []) {
      const far = Math.hypot(points.getX(j) - x, points.getY(j) - y, points.getZ(j) - z)
      if (far < NEAR[1]) around.push([j, far])
    }
    if (!around.length) continue
    // Points of the seat next to each other hang on her joints in slightly different shares. One of them alone would leave the hem ragged.
    const least = Math.min(...around.map(([, far]) => far)), parts = around.map(([j, far]) => [j, Math.exp(-(((far - least) / EVEN) ** 2))]), total = parts.reduce((sum, [, part]) => sum + part, 0)
    const share = T.MathUtils.smoothstep(HEM.from - y, 0, HEM.from - HEM.to) * (1 - T.MathUtils.smoothstep(least, ...NEAR)), mixed = new Map<number, number>()
    for (let k = 0; k < 4; k++) {
      const own = skinWeight.getComponent(i, k) * (1 - share)
      if (own > 0) mixed.set(skinIndex.getComponent(i, k), (mixed.get(skinIndex.getComponent(i, k)) ?? 0) + own)
      for (const [j, part] of parts) {
        const its = weights.getComponent(j, k) * share * part / total
        if (its > 0) mixed.set(joints.getComponent(j, k), (mixed.get(joints.getComponent(j, k)) ?? 0) + its)
      }
    }
    const strongest = [...mixed].sort((a, b) => b[1] - a[1]).slice(0, 4), all = strongest.reduce((sum, [, weight]) => sum + weight, 0)
    const shares = [1, 2, 3].map(k => Math.round(255 * (strongest[k]?.[1] ?? 0) / all))
    changed.push(i)
    for (let k = 0; k < 4; k++) {
      stiff.push(skinIndex.getComponent(i, k), skinWeight.getComponent(i, k))
      seated.push(strongest[k]?.[0] ?? 0, (k ? shares[k - 1] : 255 - shares[0] - shares[1] - shares[2]) / 255)
    }
  }
  return soft => {
    const from = soft ? seated : stiff
    for (const [n, i] of changed.entries()) for (let k = 0; k < 4; k++) {
      skinIndex.setComponent(i, k, from[8 * n + 2 * k])
      skinWeight.setComponent(i, k, from[8 * n + 2 * k + 1])
    }
    skinIndex.needsUpdate = skinWeight.needsUpdate = true
  }
}
