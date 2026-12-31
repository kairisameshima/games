// The canvas holds dye weights, not display colours. Black leaves the cloth bare;
// red is the print, green the binding, and blue the raised thread. The shader
// mixes the four yarns in linear light, including in the small mip levels.
export const BASE = '#000', INK = '#f00', TAPE = '#0f0', THREAD = '#00f'
export type Mark = (pen: Pen) => void
export type Finish = 'cotton' | 'sport' | 'satin' | 'velvet' | 'embroidery' | 'lace' | 'metallic'
export type Palette = readonly [base: number, ink: number, tape: number, thread: number]
type Cut = { finish: Finish; original: Palette; alternate: Palette; paint: Mark }
export type Design = {
  briefs: Cut
  tBack: Pick<Cut, 'original' | 'alternate'>
  vCut: Cut & { edge?: 'double' | 'dashed' | 'dotted' | 'split' | 'scalloped' }
}

// Millimetres down from the waistband in the rest pose. Room above and below
// each cut keeps their mip levels separate where the two drawings meet.
export const WIDTH = 360, HEIGHT = 240, ABOVE = 32

type Ink = string | CanvasGradient

export class Pen {
  readonly ctx: CanvasRenderingContext2D
  readonly alt: boolean
  private readonly paths = new Map<string, Path2D>()

  constructor(ctx: CanvasRenderingContext2D, alt: boolean) {
    this.ctx = ctx
    this.alt = alt
    ctx.lineCap = ctx.lineJoin = 'round'
  }

  private path(d: string): Path2D {
    let path = this.paths.get(d)
    if (!path) {
      path = new Path2D(d)
      this.paths.set(d, path)
    }
    return path
  }

  fill(ink: Ink, d: string): void {
    this.ctx.fillStyle = ink
    this.ctx.fill(this.path(d))
  }

  stroke(ink: Ink, width: number, d: string): void {
    this.ctx.strokeStyle = ink
    this.ctx.lineWidth = width
    this.ctx.stroke(this.path(d))
  }

  rect(ink: Ink, x: number, y: number, w: number, h: number): void {
    this.ctx.fillStyle = ink
    this.ctx.fillRect(x, y, w, h)
  }

  band(ink: Ink, y: number, height: number): void {
    this.rect(ink, -WIDTH / 2, y, WIDTH, height)
  }

  dot(ink: Ink, x: number, y: number, radius: number, ry = radius): void {
    const { ctx } = this
    ctx.beginPath()
    ctx.ellipse(x, y, radius, ry, 0, 0, 2 * Math.PI)
    ctx.fillStyle = ink
    ctx.fill()
  }

  at(x: number, y: number, scale: number, mark: Mark, radians = 0): void {
    const { ctx } = this
    ctx.save()
    ctx.translate(x, y)
    if (radians) ctx.rotate(radians)
    ctx.scale(scale, scale)
    mark(this)
    ctx.restore()
  }

  repeat(dx: number, dy: number, mark: Mark, stagger = false): void {
    const across = Math.ceil(WIDTH / (2 * dx))
    for (let row = 0; row <= Math.ceil((HEIGHT - ABOVE) / dy); row++) {
      const shift = stagger && row % 2 ? 0.5 : 0
      for (let col = -across; col <= across; col++) this.at((col + shift) * dx, row * dy, 1, mark)
    }
  }
}

/** Cross two translucent sets of yarns so the intersections carry more dye. */
export const gingham: Mark = p => {
  p.ctx.save()
  p.ctx.globalAlpha = 0.56
  for (let x = -168; x < 180; x += 24) p.rect(INK, x - 6, -4, 12, 220)
  for (let y = 0; y < 210; y += 24) p.band(INK, y - 6, 12)
  p.ctx.restore()
}

/** Two silk loops tied around a contrasting knot. Nominal width 26 mm. */
export const bow: Mark = p => {
  p.fill(TAPE, 'M0 0L-4 13L-7 9L-11 10L-3 -2H3L11 10L7 9L4 13Z')
  p.fill(THREAD, 'M0 0Q-16 -15 -13 0Q-14 10 0 2Q14 10 13 0Q16 -15 0 0')
  p.stroke(TAPE, 1.5, 'M-9 -2L-3 1L-9 2M9 -2L3 1L9 2')
  p.dot(TAPE, 0, 1, 3, 3.6)
  p.dot(THREAD, -0.8, 0, 1)
}

export const star: Mark = p => p.fill(THREAD, 'M0 -10L3 -3.3L10 -3L4.7 1.7L6.2 9L0 5L-6.2 9L-4.7 1.7L-10 -3L-3 -3.3Z')
export const heart: Mark = p => p.fill(THREAD, 'M0 9C-19 -4 -7 -14 0 -6C7 -14 19 -4 0 9')
export const crescent: Mark = p => p.fill(THREAD, 'M4 -10A10.5 10.5 0 1 0 10 5Q-1 9 -3 -1Q-4 -7 4 -10Z')
