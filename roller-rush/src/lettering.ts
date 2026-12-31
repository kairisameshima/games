import * as T from 'three'

/** Everything that names of tricks, places and points are made of. */
export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!'+,-"

/** Pixels of an em in the picture of all letters, and pixels around each of them in which it tells how far away the edge is. */
const EM = 60
const REACH = 12
/** Size of the field that each of them has, where it begins in there, and where the line runs that it stands on. */
const CELL = { wide: 92, high: 80, left: 15, base: 62 } as const
export const COLUMNS = 8
export const ROWS = Math.ceil(LETTERS.length / COLUMNS)
const FACE = `italic 900 ${EM}px Barlow`
/** Share of an em by which they move together, as everywhere in the game. */
const TIGHT = 0.03
const FAR = 1e20

/** The field of a letter in em: its size, and its middle seen from where the letter begins on its line. */
export const FIELD = { wide: CELL.wide / EM, high: CELL.high / EM, x: (CELL.wide / 2 - CELL.left) / EM, y: (CELL.base - CELL.high / 2) / EM } as const
/** By how much the picture changes from an edge outward for every em. */
export const FALLS = EM / (2 * REACH)

export type Laid = { wide: number; letters: readonly { cell: number; x: number }[] }

/** Squared distances to the nearest pixel that is marked, along one row or column, after Felzenszwalb and Huttenlocher. */
function sweep(grid: Float64Array, start: number, stride: number, count: number, line: Float64Array, at: Uint16Array, from: Float64Array): void {
  for (let i = 0; i < count; i++) line[i] = grid[start + i * stride]
  at[0] = 0
  from[0] = -FAR
  from[1] = FAR
  for (let i = 1, k = 0; i < count; i++) {
    let meet: number
    do {
      const last = at[k]
      meet = (line[i] - line[last] + i * i - last * last) / (i - last) / 2
    } while (meet <= from[k] && --k > -1)
    at[++k] = i
    from[k] = meet
    from[k + 1] = FAR
  }
  for (let i = 0, k = 0; i < count; i++) {
    while (from[k + 1] < i) k++
    grid[start + i * stride] = line[at[k]] + (i - at[k]) ** 2
  }
}

/** The letters of the words in the world. Their picture says how far every pixel is from an edge, which keeps them sharp however close the camera comes. */
export class Lettering {
  private drawn?: T.DataTexture
  private readonly pen: CanvasRenderingContext2D
  /** How wide each letter is alone, in em. */
  private readonly alone: readonly number[]

  private constructor(pen: CanvasRenderingContext2D) {
    this.pen = pen
    pen.font = FACE
    this.alone = [...LETTERS].map(letter => this.wide(letter))
  }

  /** Drawing it takes a while, so nobody waits for it who never sees it. */
  get picture(): T.DataTexture {
    return this.drawn ??= this.draw()
  }

  static async load(): Promise<Lettering> {
    // Without the font they look like the rest of the page does then.
    await document.fonts.load(FACE, LETTERS).catch((error: unknown) => console.warn('The font did not load', error))
    const canvas = document.createElement('canvas')
    canvas.width = CELL.wide
    canvas.height = CELL.high
    return new Lettering(canvas.getContext('2d', { willReadFrequently: true })!)
  }

  private draw(): T.DataTexture {
    const { pen } = this, { wide, high } = CELL, size = wide * high, longest = Math.max(wide, high)
    const data = new Uint8Array(COLUMNS * wide * ROWS * high), out = new Float64Array(size), into = new Float64Array(size)
    const line = new Float64Array(longest), at = new Uint16Array(longest), from = new Float64Array(longest + 1)
    for (const [cell, letter] of [...LETTERS].entries()) {
      pen.clearRect(0, 0, wide, high)
      pen.fillText(letter, CELL.left, CELL.base)
      const { data: drawn } = pen.getImageData(0, 0, wide, high)
      for (let i = 0; i < size; i++) {
        // A pixel that is only partly covered says where in it the edge runs.
        const covered = drawn[i * 4 + 3] / 255
        out[i] = covered === 1 ? 0 : covered === 0 ? FAR : Math.max(0, 0.5 - covered) ** 2
        into[i] = covered === 1 ? FAR : covered === 0 ? 0 : Math.max(0, covered - 0.5) ** 2
      }
      for (const grid of [out, into]) {
        for (let x = 0; x < wide; x++) sweep(grid, x, wide, high, line, at, from)
        for (let y = 0; y < high; y++) sweep(grid, y * wide, 1, wide, line, at, from)
      }
      const corner = Math.floor(cell / COLUMNS) * high * COLUMNS * wide + cell % COLUMNS * wide
      for (let i = 0; i < size; i++) {
        const outside = Math.sqrt(out[i]) - Math.sqrt(into[i])
        data[corner + Math.floor(i / wide) * COLUMNS * wide + i % wide] = Math.round(255 * T.MathUtils.clamp(0.5 - outside / (2 * REACH), 0, 1))
      }
    }
    const picture = new T.DataTexture(data, COLUMNS * wide, ROWS * high, T.RedFormat)
    picture.minFilter = picture.magFilter = T.LinearFilter
    picture.needsUpdate = true
    return picture
  }

  /** How wide a line is, in em. */
  wide(text: string): number {
    return this.pen.measureText(text).width / EM - (text.length - 1) * TIGHT
  }

  /** Where the letters of a line stand, from its left end and in em. */
  lay(text: string): Laid {
    const letters: { cell: number; x: number }[] = []
    for (let i = 0; i < text.length; i++) {
      const cell = LETTERS.indexOf(text[i])
      // Measured together with what stands in front of it, because some pairs move closer.
      if (cell >= 0) letters.push({ cell, x: this.wide(text.slice(0, i + 1)) - this.alone[cell] })
    }
    return { wide: this.wide(text), letters }
  }
}
