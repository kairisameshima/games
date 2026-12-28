import * as T from 'three'
import { center } from './path.ts'
import { METER } from './course.ts'

/** A flat band given by its two edges, as offsets from the middle of the course. */
type Strip = { x1: number; y1: number; x2: number; y2: number }

/** Sweeps cross-section strips along the course so every part follows the same line as steering. */
export function sweep(start: number, end: number, rise: (x: number) => number, strips: readonly Strip[], info: readonly number[], across: number): T.BufferGeometry {
  const positions: number[] = [], normals: number[] = [], at: number[] = [], infos: number[] = [], faces: number[] = []
  const steps = Math.max(2, Math.ceil((end - start) / METER * 1.25))
  for (const { x1, y1, x2, y2 } of strips) {
    for (let i = 0; i <= steps; i++) {
      const x = start + (end - start) * i / steps
      const s = x / METER
      const top = rise(x)
      const middle = center(s)
      const pitch = (rise(x + 2) - rise(x - 2)) / 4 * METER
      for (let j = 0; j <= across; j++) {
        const t = j / across
        const o = x1 + (x2 - x1) * t, h = y1 + (y2 - y1) * t
        positions.push(middle + o, top + h, (start - x) / METER)
        const normal = new T.Vector3(-(y2 - y1), x2 - x1, 0).normalize()
        if (normal.y > 0.5) normal.set(0, 1, pitch).normalize()
        normals.push(normal.x, normal.y, normal.z)
        at.push(o, s)
        infos.push(...info)
      }
    }
    const width = across + 1
    const first = positions.length / 3 - (steps + 1) * width
    for (let i = 0; i < steps; i++) {
      for (let j = 0; j < across; j++) {
        const a = first + i * width + j
        faces.push(a, a + 1, a + width, a + width, a + 1, a + width + 1)
      }
    }
  }
  const geometry = new T.BufferGeometry()
  geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3))
  geometry.setAttribute('deckAt', new T.Float32BufferAttribute(at, 2))
  geometry.setAttribute('deckInfo', new T.Float32BufferAttribute(infos, 4))
  geometry.setIndex(faces)
  return geometry
}
