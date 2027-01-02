import type * as T from 'three'
import { handheld } from './device.ts'

/** Whether her seat bends on her own joints alone, with the shorts as a part of it, or by the older rules in `hold-fit.ts` and `hip-fit.ts`. */
export const oneSeat = { value: true }

/** Metres that fill the numbers in which the way from her skin out to the shorts is kept. */
const OUT = 0.03

/** From each point of the skin in the low cuts out to the shorts, and which way the shorts look there. */
export type ShortsOnSeat = { ways: Int16Array; looks: Int8Array }

export async function loadShortsOnSeat(): Promise<ShortsOnSeat> {
  const url = handheld ? new URL('./assets/seat-shorts_lite.bin', import.meta.url) : new URL('./assets/seat-shorts.bin', import.meta.url), response = await fetch(url)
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
