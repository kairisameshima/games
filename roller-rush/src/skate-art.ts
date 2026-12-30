import type { Mark, Pen } from './thread.ts'

/** Dark keyline, light highlight, and three outfit colours, shared by the deck and sneakers. */
export type Inks = readonly [ink: string, light: string, main: string, trim: string, pop: string]
export type Panel = 'wing' | 'orbit' | 'court' | 'blaze' | 'swell' | 'bolt' | 'check' | 'petal' | 'claw' | 'track'

export type SkateArt = {
  original: Inks
  alternate: Inks
  panel: Panel
  /** A patch for the quarter, tongue and grip tape. Centred on the origin, 90 units across. */
  mark: (pen: Pen, inks: Inks) => void
  /** Full-bleed underside. 100 × 400, centred on the origin, nose up. */
  print: (pen: Pen, inks: Inks, mark: Mark) => void
}

/** Die-cut stars and sunbursts shared by the screen prints. */
export function star(cx: number, cy: number, outer: number, inner = outer * 0.42, points = 5, rotation = -Math.PI / 2): string {
  let d = ''
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner, a = rotation + i * Math.PI / points
    d += `${i === 0 ? 'M' : 'L'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`
  }
  return d + 'Z'
}
