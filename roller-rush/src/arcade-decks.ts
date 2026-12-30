import type { Pen } from './thread.ts'
import { star, type SkateArt } from './skate-art.ts'
import type { BaseId } from './outfits.ts'

/** A plump valentine heart, for nurse, succubus and gal. */
function heartAt(p: Pen, ink: string, cx: number, cy: number, s: number): void {
  p.fill(ink, `M${cx} ${cy + s * 0.9}C${cx - s * 1.9} ${cy - s * 0.4} ${cx - s * 0.7} ${cy - s * 1.4} ${cx} ${cy - s * 0.6}C${cx + s * 0.7} ${cy - s * 1.4} ${cx + s * 1.9} ${cy - s * 0.4} ${cx} ${cy + s * 0.9}Z`)
}

/** A jagged energy bolt, for gym's hot streak. */
function boltAt(p: Pen, ink: string, cx: number, cy: number, s: number): void {
  p.fill(ink, `M${cx - 0.3 * s} ${cy - s}L${cx + 0.5 * s} ${cy - 0.15 * s}L${cx + 0.05 * s} ${cy - 0.05 * s}L${cx + 0.35 * s} ${cy + s}L${cx - 0.55 * s} ${cy + 0.1 * s}L${cx - 0.05 * s} ${cy}Z`)
}

/** A four-toe paw print, for the lucky bunny and the black cat. */
function pawAt(p: Pen, ink: string, cx: number, cy: number, s: number): void {
  p.dot(ink, cx, cy + 0.5 * s, 0.55 * s, 0.45 * s)
  p.dot(ink, cx - 0.55 * s, cy - 0.35 * s, 0.22 * s)
  p.dot(ink, cx - 0.18 * s, cy - 0.6 * s, 0.24 * s)
  p.dot(ink, cx + 0.18 * s, cy - 0.6 * s, 0.24 * s)
  p.dot(ink, cx + 0.55 * s, cy - 0.35 * s, 0.22 * s)
}

/** A licking flame, for the devil's brimstone and the jade dragon's breath. */
function flameAt(p: Pen, ink: string, cx: number, cy: number, s: number): void {
  p.fill(ink, `M${cx} ${cy + s}Q${cx - 0.9 * s} ${cy + 0.2 * s} ${cx - 0.3 * s} ${cy - 0.6 * s}Q${cx - 0.1 * s} ${cy - 0.2 * s} ${cx} ${cy - s}Q${cx + 0.1 * s} ${cy - 0.2 * s} ${cx + 0.3 * s} ${cy - 0.6 * s}Q${cx + 0.9 * s} ${cy + 0.2 * s} ${cx} ${cy + s}Z`)
}

/** One scalloped bat wing, with the joint at the body. */
function wingAt(p: Pen, ink: string, cx: number, cy: number, s: number, side: 1 | -1): void {
  p.at(cx, cy, s / 20, q => {
    q.ctx.scale(side, 1)
    q.fill(ink, 'M0 0Q4 -20 19 -24L19 -18Q32 -17 42 -4Q30 -8 27 5Q16 -2 12 9Q5 3 0 7Z')
  })
}

/** An alternating grid of squares, for the race flag and the maid's gingham apron. */
function checkerBlock(p: Pen, a: string, b: string, x: number, y: number, cols: number, rows: number, cell: number): void {
  for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) p.rect((row + col) % 2 ? a : b, x + col * cell, y + row * cell, cell, cell)
}

export const ARCADE = {
  bunny: {
    original: ['#120a10', '#fff4f8', '#1b0f14', '#ffffff', '#ff6fae'],
    alternate: ['#2a1620', '#fff7fa', '#ffffff', '#1b0f14', '#ff6fae'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      const ears = 'M-16 -44Q-23 -8 -12 12L-2 -1Q-9 -27 -4 -44Z M16 -44Q23 -8 12 12L2 -1Q9 -27 4 -44Z'
      p.fill(main, ears)
      p.stroke(ink, 2, ears)
      p.fill(pop, 'M-13 -38Q-17 -13 -10 4L-5 -3Q-10 -23 -7 -38Z M13 -38Q17 -13 10 4L5 -3Q10 -23 7 -38Z')
      p.dot(ink, 0, 16, 29, 25)
      p.dot(main, 0, 16, 27, 23)
      p.dot(light, -9, 10, 4.6)
      p.dot(light, 9, 10, 4.6)
      p.dot(ink, -9, 10, 1.8)
      p.dot(ink, 9, 10, 1.8)
      p.dot(pop, 0, 20, 5, 3.4)
      p.stroke(trim, 1.3, 'M-21 22L-5 19M-21 28L-5 24M21 22L5 19M21 28L5 24')
      p.fill(pop, 'M0 32L-7 40L0 37L7 40Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      const ears = 'M-19 -188Q-27 -118 -13 -66L-2 -74Q-9 -138 -5 -188Z M19 -188Q27 -118 13 -66L2 -74Q9 -138 5 -188Z'
      p.fill(main, ears)
      p.stroke(ink, 2.4, ears)
      p.fill(pop, 'M-15 -176Q-20 -122 -10 -74L-5 -80Q-11 -130 -9 -176Z M15 -176Q20 -122 10 -74L5 -80Q11 -130 9 -176Z')
      p.stroke(trim, 2.4, 'M0 46Q-11 66 0 86Q11 106 0 118')
      p.at(0, -8, 1.5, mark)
      pawAt(p, main, -16, 100, 18)
      pawAt(p, main, 16, 150, 18)
      pawAt(p, main, 0, 180, 16)
      p.fill(pop, 'M0 192Q-8 186 -8 195Q-8 202 0 198Q8 202 8 195Q8 186 0 192Z')
    },
  },
  dragon: {
    original: ['#061612', '#eafff6', '#135c3f', '#d9b23c', '#e0283c'],
    alternate: ['#1a0608', '#fff0ea', '#8c1024', '#d9b23c', '#3fc8e0'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      const head = 'M-24 34L-32 17L-20 17L-41 -2L-27 -1L-41 -24L-16 -15L-25 -35L0 -21L18 -15L19 -5L39 -2L38 9L16 10L8 17L32 15L26 24L6 23L-6 37L-8 24Z'
      p.stroke(ink, 4, head)
      p.fill(main, head)
      p.fill(trim, 'M-10 -19L-22 -41L-2 -28L-6 -42L10 -19ZM-36 -11L-12 -3L-19 4ZM-26 7L-10 9L-17 15Z')
      p.fill(ink, 'M-7 -13L15 -7L5 1ZM28 0H36L34 4Z')
      p.fill(light, 'M0 -9L10 -6L6 -4ZM18 9L20 15L25 9Z')
      p.stroke(trim, 2, 'M1 10Q-17 17 -8 32T19 30')
      flameAt(p, pop, 38, 19, 10)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      p.dot(pop, 0, -92, 35)
      const spine = 'M15 -195C-50 -133 62 -107 1 -56S-45 12 2 33S28 119 -5 129Q-43 154 2 196'
      p.stroke(ink, 25, spine)
      p.stroke(main, 20, spine)
      p.ctx.setLineDash([3, 8])
      p.stroke(trim, 13, spine)
      p.ctx.setLineDash([])
      p.dot(ink, 0, -8, 48)
      p.dot(light, 0, -8, 45)
      p.at(0, -8, 1.05, mark)
      flameAt(p, pop, -25, 83, 28)
      flameAt(p, trim, -25, 88, 14)
    },
  },
  devil: {
    original: ['#1c0406', '#ffe9d4', '#c81425', '#140608', '#ffcc33'],
    alternate: ['#04121c', '#eafbff', '#1aa8c8', '#0a1420', '#cfe9ff'],
    panel: 'blaze',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(trim, 'M-30 -10Q-40 -34 -22 -40Q-26 -22 -14 -18Z M30 -10Q40 -34 22 -40Q26 -22 14 -18Z')
      const face = 'M0 -24Q-26 -22 -28 2Q-28 26 0 36Q28 26 28 2Q26 -22 0 -24Z'
      p.fill(main, face)
      p.stroke(ink, 2, face)
      p.dot(light, -11, 2, 4, 6)
      p.dot(light, 11, 2, 4, 6)
      p.dot(ink, -11, 2, 1.6, 2.6)
      p.dot(ink, 11, 2, 1.6, 2.6)
      flameAt(p, pop, 0, 34, 10)
      p.stroke(light, 1.6, 'M-14 -16Q0 -20 14 -16')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      p.fill(trim, 'M-16 -188Q-30 -164 -10 -150Q-16 -170 -2 -178Z M16 -188Q30 -164 10 -150Q16 -170 2 -178Z')
      wingAt(p, ink, -4, -62, 21, -1)
      wingAt(p, ink, 4, -62, 21, 1)
      p.at(0, -8, 1.31, mark)
      const bib = 'M-14 36Q0 44 14 36L10 60Q0 66 -10 60Z'
      p.fill(main, bib)
      p.stroke(ink, 1.6, bib)
      p.stroke(trim, 1.6, 'M0 70L0 150')
      p.fill(ink, 'M-9 142L9 142L5 158L-5 158Z')
      flameAt(p, pop, -12, 172, 16)
      flameAt(p, pop, 12, 188, 14)
    },
  },
  maid: {
    original: ['#120a0d', '#fffaf3', '#f5efe6', '#19121a', '#d9748c'],
    alternate: ['#000000', '#f5efe6', '#19121a', '#ffe0ea', '#ff8aa8'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      const handle = 'M-4 -40L10 36'
      p.stroke(main, 5, handle)
      p.stroke(trim, 1.6, handle)
      p.fill(ink, 'M2 24L30 40L-2 40L-14 30Z')
      p.stroke(light, 1.6, 'M4 28L24 38M0 32L18 40M-4 36L10 40')
      p.fill(pop, 'M-10 -8L-2 -14L4 -8L-2 2Z')
      p.dot(light, -16, -20, 2.4)
      p.fill(light, star(18, -26, 4))
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      checkerBlock(p, main, trim, -50, -200, 10, 3, 10)
      checkerBlock(p, main, trim, -50, 170, 10, 3, 10)
      p.stroke(ink, 2, 'M-50 -170Q0 -160 50 -170M-50 200Q0 190 50 200')
      p.at(0, -8, 2.1, mark)
      p.fill(pop, star(-26, -100, 7))
      p.fill(pop, star(24, -70, 5))
      p.fill(pop, star(-20, 100, 6))
      p.fill(pop, star(22, 150, 8))
      p.fill(pop, 'M0 184Q-10 176 -10 188Q-10 198 0 192Q10 198 10 188Q10 176 0 184Z')
    },
  },
  nurse: {
    original: ['#2a0812', '#fff5f7', '#fdf1f3', '#ff8fb3', '#e8384f'],
    alternate: ['#000000', '#ffe3ec', '#15090d', '#ff8fb3', '#e8384f'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(ink, 0, 0, 42)
      p.dot(main, 0, 0, 34)
      const cross = 'M-10 -30H10V-10H30V10H10V30H-10V10H-30V-10H-10Z'
      p.fill(pop, cross)
      p.stroke(ink, 1.6, cross)
      p.stroke(trim, 2.6, 'M-32 0H-14L-9 -15L-1 13L5 -3L10 0H32')
      p.dot(light, 0, -16, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      const sash = 'M-40 -34L-30 -44L40 30L30 40Z'
      p.fill(main, sash)
      p.stroke(ink, 1.6, sash)
      p.stroke(trim, 2, 'M-50 -170H50M-50 170H50')
      p.stroke(main, 6, 'M-50 -102H-23L-15 -126L-3 -80L9 -107L16 -102H50')
      p.at(0, -8, 1.09, mark)
      p.stroke(trim, 3, 'M0 44L-14 70L6 92L-10 116L0 136')
      heartAt(p, pop, -18, 158, 13)
      heartAt(p, pop, 18, 184, 10)
      p.stroke(ink, 10, 'M-50 -186H50M-50 186H50')
    },
  },
  race: {
    original: ['#1a0608', '#fff0f0', '#d9222f', '#f5f5f5', '#141414'],
    alternate: ['#060a1a', '#eef4ff', '#1854c4', '#f5f5f5', '#141414'],
    panel: 'track',
    mark(p, [ink, light, main, trim, pop]) {
      checkerBlock(p, ink, main, -40, -40, 8, 2, 10)
      p.fill(main, 'M-30 -14L30 -14L10 10L30 34L-30 34L-10 10Z')
      p.stroke(trim, 1.4, 'M-30 -14L30 -14M-30 34L30 34')
      p.fill(pop, 'M-16 -2L16 -2L4 10L16 22L-16 22L-4 10Z')
      p.dot(light, 0, 10, 4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      checkerBlock(p, ink, main, -50, -196, 10, 3, 10)
      checkerBlock(p, ink, main, -50, 166, 10, 3, 10)
      p.rect(ink, -8, -160, 16, 320)
      p.stroke(trim, 1.4, 'M-7 -160V160M7 -160V160')
      p.at(0, -8, 2.2, mark)
      p.fill(main, 'M-6 50L6 50L0 66Z M-6 76L6 76L0 92Z M-6 102L6 102L0 118Z')
      p.fill(pop, 'M-6 -192L6 -192L0 -178Z')
      p.dot(pop, 0, 192, 6)
    },
  },
  gym: {
    original: ['#042824', '#eafffa', '#1fd3b0', '#fff8f0', '#c6ff3c'],
    alternate: ['#2a1004', '#fff3e6', '#ff7a1f', '#fff8f0', '#c6ff3c'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(ink, 0, 4, 34)
      p.dot(main, 0, 4, 28)
      p.rect(ink, -8, -42, 16, 10)
      p.stroke(light, 2.4, 'M-8 -40L8 -40')
      boltAt(p, pop, 0, 4, 22)
      p.stroke(light, 2, 'M0 4L0 -14M0 4L14 10')
      p.stroke(trim, 1.6, 'M0 -28L0 -24M20 4L16 4M-20 4L-16 4M0 36L0 32')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      for (let y = -186; y < -40; y += 18) p.stroke(main, 3, `M-30 ${y}L-14 ${y + 8}`)
      for (let y = -186; y < -40; y += 18) p.stroke(main, 3, `M30 ${y}L14 ${y + 8}`)
      p.at(0, -8, 1.28, mark)
      boltAt(p, pop, -16, 60, 22)
      boltAt(p, pop, 16, 110, 18)
      p.dot(ink, 0, 170, 30, 30)
      p.dot(trim, 0, 170, 24, 24)
      boltAt(p, pop, 0, 170, 20)
    },
  },
  cat: {
    original: ['#100b08', '#fff8ea', '#f0d9b0', '#1c1410', '#e8a23c'],
    alternate: ['#000000', '#f0d9b0', '#141014', '#2a2018', '#e8a23c'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-30 -20L-14 -42L-4 -16Z M30 -20L14 -42L4 -16Z')
      p.fill(pop, 'M-24 -22L-15 -34L-9 -18Z M24 -22L15 -34L9 -18Z')
      p.dot(ink, 0, 10, 32, 28)
      p.dot(light, -11, 4, 5)
      p.dot(light, 11, 4, 5)
      p.dot(main, -11, 5, 6, 2.4)
      p.dot(main, 11, 5, 6, 2.4)
      p.fill(pop, 'M0 16L-5 10L5 10Z')
      p.stroke(trim, 3, 'M-14 42Q0 48 14 42')
      p.stroke(light, 1.3, 'M-30 18H-8M-30 24H-8M30 18H8M30 24H8')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      const ears = 'M-20 -188L-6 -158L-26 -164Z M20 -188L6 -158L26 -164Z'
      p.fill(main, ears)
      p.stroke(ink, 2, ears)
      p.at(0, -8, 1.18, mark)
      p.stroke(ink, 3, 'M-40 -97L-12 -87M-40 -87L-12 -79M-40 -77L-12 -71')
      pawAt(p, trim, -16, 60, 16)
      pawAt(p, trim, 14, 100, 16)
      pawAt(p, trim, -12, 140, 16)
      pawAt(p, trim, 10, 176, 16)
      p.dot(pop, 0, 192, 6)
    },
  },
  witch: {
    original: ['#1c0a06', '#ffe8c6', '#5a2a7a', '#ff9a3c', '#2fc8b8'],
    alternate: ['#041412', '#d8fff4', '#102824', '#2fc8b8', '#ff9a3c'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M0 -42L16 -4L-16 -4Z')
      p.rect(ink, -26, -4, 52, 8)
      p.fill(trim, 'M-16 -14L16 -14L12 -4L-12 -4Z')
      p.dot(pop, 10, -24, 4)
      p.fill(main, 'M-10 6L10 6L7 32Q0 38 -7 32Z')
      p.rect(trim, -5, 0, 10, 8)
      p.dot(light, 0, 20, 4, 6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      p.fill(ink, 'M0 -190L22 -150L-22 -150Z')
      p.rect(main, -22, -154, 44, 8)
      p.fill(pop, star(-26, -170, 6))
      p.fill(pop, star(24, -130, 5))
      p.at(0, -8, 1.59, mark)
      p.dot(trim, -14, 60, 5)
      p.dot(trim, 12, 90, 7)
      p.dot(trim, -10, 130, 9)
      p.fill(ink, 'M14 180Q4 160 20 150Q12 168 24 174Q18 180 10 180Z')
    },
  },
  gal: {
    original: ['#4a1a2a', '#fff0f6', '#ff8fc0', '#f0d08a', '#ffffff'],
    alternate: ['#0a1c3a', '#eaf6ff', '#3a8fd9', '#f0d08a', '#ffffff'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = 0; i < 5; i++) {
        const a = (i * 2 * Math.PI) / 5 - Math.PI / 2
        const cx = Math.cos(a) * 20, cy = Math.sin(a) * 20
        p.dot(ink, cx, cy, 16, 11)
        p.dot(main, cx, cy, 14, 9)
      }
      p.dot(ink, 0, 0, 12)
      p.dot(trim, 0, 0, 6)
      p.dot(light, 10, -24, 3)
      p.fill(pop, star(-30, -30, 5))
      p.fill(pop, star(30, 26, 4))
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      for (let y = -186, i = 0; y < -20; y += 24, i++) {
        const x = i % 2 ? -14 : 14
        p.dot(ink, x, y, 10, 7)
        p.dot(main, x, y, 8, 5)
      }
      p.at(0, -8, 1.35, mark)
      heartAt(p, main, -16, 60, 14)
      heartAt(p, main, 16, 100, 11)
      p.fill(pop, star(0, 82, 5))
      p.fill(trim, star(-18, 150, 9))
      p.fill(trim, star(16, 182, 7))
      p.dot(main, 0, 192, 6)
    },
  },
  vampire: {
    original: ['#08070a', '#ffd0d8', '#5c0c1c', '#18121a', '#d01024'],
    alternate: ['#060810', '#d0e4ff', '#1a2c5c', '#18121a', '#2a5cd0'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(trim, 'M-26 -16Q0 -30 26 -16L18 -2Q0 -12 -18 -2Z')
      p.fill(ink, 'M-30 -30Q-20 -40 -10 -30L-16 -16Z M30 -30Q20 -40 10 -30L16 -16Z')
      p.dot(main, 0, 6, 32, 30)
      p.dot(light, -10, -2, 4.4)
      p.dot(light, 10, -2, 4.4)
      p.dot(pop, -10, -2, 1.8)
      p.dot(pop, 10, -2, 1.8)
      p.fill(light, 'M-7 18L-9 32L-3 22Z M7 18L9 32L3 22Z')
      p.stroke(pop, 1.6, 'M-18 8Q0 2 18 8')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      p.dot(ink, 0, -182, 10, 10)
      p.dot(pop, 0, -75, 37)
      wingAt(p, ink, -2, -57, 22, -1)
      wingAt(p, ink, 2, -57, 22, 1)
      p.fill(trim, 'M-48 2L0 30L48 2L21 48L49 160L0 182L-49 160L-21 48Z')
      p.fill(main, 'M-24 29L0 44L24 29L0 123Z')
      p.fill(light, 'M-16 28L0 36L16 28L0 75Z')
      p.fill(ink, 'M-23 31L0 39L23 31V52L0 43L-23 52Z')
      p.dot(pop, 0, 41, 5)
      p.at(0, -8, 1.28, mark)
      p.dot(pop, 0, 188, 7)
    },
  },
  darkelf: {
    original: ['#241c30', '#f0ecff', '#9a96ac', '#d4d2e2', '#6adfff'],
    alternate: ['#2a1c08', '#fff4e0', '#c9a04a', '#f0d890', '#ff9a3c'],
    panel: 'court',
    mark(p, [ink, light, main, trim, pop]) {
      const earL = 'M-8 -40Q-30 -20 -14 10Q-6 2 0 -4Q-4 -20 -8 -40Z'
      const earR = 'M8 -40Q30 -20 14 10Q6 2 0 -4Q4 -20 8 -40Z'
      p.fill(ink, earL)
      p.fill(ink, earR)
      p.stroke(trim, 1.4, earL)
      p.stroke(trim, 1.4, earR)
      p.stroke(main, 3, 'M-30 20L30 -20')
      p.stroke(main, 3, 'M-30 -20L30 20')
      p.dot(pop, 0, 0, 7)
      p.dot(light, 0, 0, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      p.dot(ink, 0, -180, 20, 20)
      p.dot(trim, 0, -180, 15, 15)
      p.dot(pop, 0, -180, 10, 10)
      p.at(0, -8, 1.42, mark)
      p.stroke(main, 2, 'M0 40Q-16 60 0 80Q16 100 0 120Q-16 140 0 160Q16 180 0 194')
      p.dot(pop, -16, 70, 4)
      p.dot(pop, 16, 110, 4)
      p.dot(pop, -16, 150, 4)
    },
  },
  succubus: {
    original: ['#1a0620', '#ffd8f4', '#5c1a6e', '#e0309c', '#ff8ad8'],
    alternate: ['#061a10', '#d8ffe8', '#1a5c3a', '#e0309c', '#4dff9a'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      heartAt(p, ink, 0, 4, 24)
      wingAt(p, main, -14, -4, 14, -1)
      wingAt(p, main, 14, -4, 14, 1)
      p.stroke(trim, 1.2, 'M-14 -4Q-20 -14 -26 -10M14 -4Q20 -14 26 -10')
      p.dot(pop, 0, 4, 5)
      p.fill(pop, 'M0 28L-6 40L0 36L6 40Z')
      p.dot(light, -8, -4, 2)
      p.dot(light, 8, -4, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      p.dot(main, 0, -178, 20, 15)
      p.dot(ink, 0, -178, 14, 11)
      wingAt(p, trim, -6, -170, 26, -1)
      wingAt(p, trim, 6, -170, 26, 1)
      p.fill(trim, 'M0 48Q-80 -18 0 -60Q80 -18 0 48Z')
      p.at(0, -8, 1, mark)
      heartAt(p, ink, -18, 60, 11)
      heartAt(p, ink, 16, 96, 9)
      heartAt(p, ink, -14, 150, 13)
      p.dot(pop, 16, 130, 4)
      p.fill(trim, 'M0 184L-8 172L8 172Z')
    },
  },
  angel: {
    original: ['#4a3a14', '#fffbe8', '#f8f2e0', '#f0d890', '#8ad8ff'],
    alternate: ['#000000', '#ece6f8', '#141008', '#f0d890', '#5a2cd0'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(ink, 0, -30, 18, 6)
      p.dot(trim, 0, -30, 13, 4)
      for (const side of [-1, 1]) {
        p.ctx.save()
        p.ctx.scale(side, 1)
        const feathers = 'M2 3Q10 -10 24 -13L42 -25Q45 -12 30 -5L41 -7Q40 4 25 7L34 8Q27 22 7 18Z'
        p.stroke(ink, 4, feathers)
        p.fill(main, feathers)
        p.stroke(trim, 3, 'M4 6Q20 3 34 -14M7 11Q20 10 27 4')
        p.stroke(light, 1.6, 'M5 3Q20 0 34 -17')
        p.ctx.restore()
      }
      p.fill(ink, star(0, 12, 18, 6, 4))
      p.fill(pop, star(0, 12, 13, 4, 4))
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(main, -52, -202, 104, 404)
      p.fill(light, 'M-52 -200H52L0 -32ZM-52 200H52L0 14Z')
      p.dot(ink, 0, -182, 16, 6)
      p.dot(trim, 0, -182, 10, 4)
      p.fill(pop, star(0, -10, 92, 28, 12))
      p.dot(trim, 0, -10, 47)
      p.dot(light, 0, -10, 42)
      p.at(0, -8, 1.03, mark)
      p.fill(trim, 'M-52 46Q-4 53 0 91Q4 53 52 46Q24 70 0 145Q-24 70 -52 46Z')
      p.fill(pop, star(-18, 90, 7))
      p.fill(pop, star(16, 130, 6))
      p.fill(pop, star(-14, 176, 9))
    },
  },
} satisfies Partial<Record<BaseId, SkateArt>>
