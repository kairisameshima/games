export type Brush = string | CanvasGradient
export type Point = [number, number]
export type Corner = [number, number, number]
export type Plane = 'front' | 'side' | 'floor'
export const X = 50
export const Y = 22
export const Z = 54
export const serif = '"Fraunces Variable", Georgia, serif'
export const sans = '"Nunito Sans Variable", sans-serif'

export function project(x: number, y: number, z = 0): Point {
  return [(x - y) * X, (x + y) * Y - z * Z]
}

// Scenery stays in place when the view is resized or a wing is restored.
export function noise(index: number): number {
  const seed = Math.sin(index * 133.313 + 91.7) * 43758.5453
  return seed - Math.floor(seed)
}

export class Paint {
  readonly c: CanvasRenderingContext2D
  constructor(context: CanvasRenderingContext2D) {
    this.c = context
    context.lineCap = 'round'
    context.lineJoin = 'round'
  }

  gradient(x: number, y: number, dx: number, dy: number, ...colors: string[]): CanvasGradient {
    const brush = this.c.createLinearGradient(x, y, x + dx, y + dy)
    colors.forEach((color, index) => brush.addColorStop(index / (colors.length - 1), color))
    return brush
  }

  poly(points: Point[], color: Brush, outline?: string, width = 1): void {
    const c = this.c
    c.beginPath()
    for (const [x, y] of points) c.lineTo(x, y)
    c.closePath()
    c.fillStyle = color
    c.fill()
    if (outline) {
      c.lineWidth = width
      c.strokeStyle = outline
      c.stroke()
    }
  }

  stroke(color: Brush, width: number, ...points: Point[]): void {
    const c = this.c
    c.beginPath()
    for (const [x, y] of points) c.lineTo(x, y)
    c.strokeStyle = color
    c.lineWidth = width
    c.stroke()
  }

  rect(x: number, y: number, w: number, h: number, color: Brush, radius = 0): void {
    const c = this.c
    c.fillStyle = color
    if (!radius) {
      c.fillRect(x, y, w, h)
      return
    }
    c.beginPath()
    c.roundRect(x, y, w, h, radius)
    c.fill()
  }

  oval(x: number, y: number, rx: number, ry: number, color: Brush, angle = 0): void {
    const c = this.c
    c.beginPath()
    c.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2)
    c.fillStyle = color
    c.fill()
  }

  glow(x: number, y: number, radius: number, color: string, squash = 1): void {
    const c = this.c
    c.save()
    c.translate(x, y)
    c.scale(1, squash)
    const brush = c.createRadialGradient(0, 0, 0, 0, 0, radius)
    brush.addColorStop(0, color)
    brush.addColorStop(1, `${color.slice(0, 7)}00`)
    c.fillStyle = brush
    c.fillRect(-radius, -radius, 2 * radius, 2 * radius)
    c.restore()
  }

  text(
    label: string,
    x: number,
    y: number,
    font: string,
    color: Brush,
    max: number,
    align: CanvasTextAlign = 'center',
  ): void {
    const c = this.c
    c.font = font
    c.fillStyle = color
    c.textAlign = align
    c.textBaseline = 'middle'
    c.fillText(label, x, y, max)
  }

  // Work in local, upright pixels on a projected surface. Pair with c.restore().
  plane(plane: Plane, x: number, y: number, z: number): void {
    const [left, top] = project(x, y, z)
    const c = this.c
    c.save()
    c.translate(left, top)
    if (plane === 'floor') c.transform(1, Y / X, -1, Y / X, 0, 0)
    else c.transform(1, plane === 'front' ? Y / X : -Y / X, 0, 1, 0, 0)
  }

  tile(x: number, y: number, z: number, w: number, d: number, color: Brush): void {
    this.poly([project(x, y, z), project(x + w, y, z), project(x + w, y + d, z), project(x, y + d, z)], color)
  }

  box(
    x: number,
    y: number,
    z: number,
    w: number,
    d: number,
    h: number,
    top: Brush,
    front: Brush,
    side: Brush,
  ): void {
    const left = project(x, y + d, z + h)
    const near = project(x + w, y + d, z + h)
    const right = project(x + w, y, z + h)
    const base = project(x + w, y + d, z)
    this.poly([left, near, base, project(x, y + d, z)], front)
    this.poly([near, right, project(x + w, y, z), base], side)
    this.poly([project(x, y, z + h), right, near, left], top)
  }

  rod(from: Corner, to: Corner, color: Brush, width: number): void {
    this.stroke(color, width, project(...from), project(...to))
  }

  lamp(x: number, y: number, z: number, r: number, color = '#ffb64b'): void {
    const [u, v] = project(x, y, z)
    this.glow(u, v, 6 * r, `${color}65`)
    this.oval(u, v, r * 1.3, r * 1.3, color)
    this.oval(u, v - 0.2 * r, r, r, '#fffbcc')
  }
}
