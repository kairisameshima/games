import { sconce } from './auditorium.ts'
import type { Title } from './program.ts'
import { Paint, X, noise, project, sans, serif } from './paint.ts'

export type Posters = Record<Title, HTMLImageElement>
const brass = '#f2ae52'
const gold = '#ffdf89'
const timber = '#8e4735'
const dark = '#361b2a'
const claret = '#90233a'
const jade = '#13515a'

function plant(p: Paint, x: number, y: number, size = 1): void {
  const [u, v] = project(x, y)
  const c = p.c
  c.save()
  c.translate(u, v)
  c.scale(size, size)
  p.oval(1, 1, 24, 10, '#26192c7d')
  p.poly(
    [
      [-15, -2],
      [-22, -37],
      [22, -37],
      [15, -2],
    ],
    p.gradient(-21, 0, 42, 0, '#542a26', '#ffd16c', '#b76a37', '#562731'),
  )
  p.oval(0, -36, 23, 10, '#efaa51')
  p.oval(0, -36, 20, 8, dark)
  for (let i = 0; i < 15; i++) {
    const angle = i * 2.4
    const left = Math.sin(angle) * 45
    const top = -50 - 59 * noise(i + 191)
    const color = ['#15503f', '#28744f', '#489659', '#78ac56', '#3d925a'][i % 5]
    c.beginPath()
    c.moveTo(0, -34)
    c.quadraticCurveTo(left * 0.28 - 18, top + 6, left, top)
    c.quadraticCurveTo(left * 0.6 + 19, top + 9, 0, -34)
    c.fillStyle = p.gradient(0, -34, 0, top + 34, '#123e3b', color)
    c.fill()
    p.stroke('#b3c36675', 1.2, [0, -35], [left * 0.54, (top - 34) / 2 - 5], [left, top])
  }
  c.restore()
}

function counter(p: Paint, second: boolean): void {
  p.box(-0.25, 9.48, 0, 0.26, 5.52, 4.03, '#da7853', dark, jade)
  p.plane('side', 0.03, 14.94, 4)
  p.rect(0, 0, 274, 218, p.gradient(0, 0, 0, 218, '#195162', '#1b6d6a', '#17444c'))
  for (let x = 0; x < 275; x += 12) p.rect(x, 0, 1, 218, '#aae1b523')
  p.rect(6, 12, 262, 59, dark, 9)
  p.rect(9, 14, 256, 53, '#e87339', 7)
  p.rect(11, 16, 252, 48, p.gradient(0, 16, 0, 48, '#ffe6a4', '#fff7d2', '#ffbe69'), 7)
  p.text('P O P C O R N', 137, 42, `1000 37px ${sans}`, '#a32932', 229)
  for (let i = 0; i < 3; i++) {
    const x = 12 + i * 85
    p.rect(x, 80, 79, 58, '#efa354', 3)
    p.rect(x + 2, 82, 75, 54, '#102f3a', 2)
    p.text(['DRINKS', 'COMBOS', 'CANDY'][i], x + 39, 96, `1000 12px ${sans}`, gold, 66)
    for (let line = 0; line < 3; line++) {
      p.rect(x + 10, 108 + line * 8, 27 + noise(line + i) * 15, 2, '#dfd7a5')
      p.rect(x + 58, 108 + line * 8, 11, 2, '#ddb878')
    }
  }
  p.c.restore()
  p.box(-0.28, 9.47, 4.01, 0.55, 5.58, 0.15, brass, '#823234', '#c96534')
  p.box(-0.26, 9.49, 4.16, 0.48, 5.54, 0.1, '#58a292', jade, jade)
  p.box(0.06, 9.84, 0, 0.63, 4.94, 1, timber, dark, claret)
  for (let i = 0; i < 18; i++) {
    const y = 9.98 + 0.26 * i
    const [u, v] = project(0.49, y, 1.16)
    p.rect(u - 4, v - 11, 9, 21, ['#c84532', '#5cabae', '#eda348'][i % 3], 2)
    p.rect(u - 3, v - 15, 6, 8, '#ebd9a2', 2)
    p.rect(u - 4, v - 4, 9, 6, '#f1d49b')
  }
  p.box(1.4, 9.63, 0.09, 1.15, 5.18, 0.08, brass, '#ad5241', '#e59246')
  p.box(1.45, 9.7, 0.17, 1.06, 5.05, 0.89, '#7f302d', '#652537', '#9a2536')
  for (let i = 0; i < 17; i++) p.rod([2.52, 9.83 + i * 0.3, 0.21], [2.52, 9.83 + i * 0.3, 1.04], '#d85940', 5)
  p.box(1.4, 9.63, 1.04, 1.17, 5.19, 0.12, '#ffe8ac', '#e8914c', '#ffc667')
  p.box(1.63, 13.2, 1.16, 0.8, 1.25, 0.19, '#fda844', claret, '#d33825')
  for (let i = 0; i < 135; i++) {
    const x = 1.65 + noise(i) * 0.73
    const y = 13.26 + noise(i + 359) * 1.07
    const z = 1.36 + noise(i + 452) * 0.56 * (1 - Math.abs(y - 13.76))
    p.oval(...project(x, y, z), 4.5, 4.2, ['#ffe78a', '#ffbd42', '#fff5b3'][i % 3])
  }
  for (const x of [1.65, 2.41]) for (const y of [13.22, 14.44]) p.rod([x, y, 1.31], [x, y, 2.48], '#c33e24', 5)
  p.box(1.61, 13.17, 2.4, 0.86, 1.33, 0.28, '#ff8651', '#a02a27', '#c4412c')
  for (let i = 0; i < 6; i++) p.lamp(2.48, 13.29 + 0.21 * i, 2.55, 2.5)
  p.glow(...project(2.05, 13.76, 1.95), 82, '#ffe04454')
  for (const y of second ? [10.52, 12.55] : [11.2]) {
    p.box(1.75, y, 1.18, 0.51, 0.67, 0.25, '#429483', '#114645', '#103949')
    p.box(2.01, y + 0.04, 1.42, 0.18, 0.58, 0.27, brass, '#245359', '#113541')
    p.rod([2.21, y + 0.09, 1.56], [2.21, y + 0.57, 1.56], '#ffdc72', 5)
  }
  for (let i = 0; i < 4; i++) {
    const [u, v] = project(2.02, 11.95 + i * 0.13, 1.18)
    p.poly(
      [
        [u - 5, v],
        [u - 8, v - 19],
        [u + 8, v - 19],
        [u + 5, v],
      ],
      i % 2 ? '#fff0bb' : '#e34d34',
    )
    p.oval(u, v - 19, 8, 3, '#ffdfa0')
  }
}

function railing(p: Paint, x: number, y: number, w: number): void {
  p.box(x, y, 0, w, 0.29, 0.89, '#b97642', '#0f424b', '#192c40')
  for (let i = 0.07; i < w - 0.1; i += 0.34) {
    p.rod([x + i, y + 0.3, 0.09], [x + i, y + 0.3, 0.76], '#28706b', 3)
  }
  p.box(x - 0.03, y - 0.03, 0.86, w + 0.06, 0.35, 0.1, gold, '#d18743', '#ac5140')
  for (const end of [x + 0.05, x + w - 0.1]) {
    p.box(end - 0.08, y - 0.025, 0, 0.23, 0.37, 1.12, brass, dark, timber)
    p.lamp(end, y + 0.16, 1.27, 6)
  }
}

function lounge(p: Paint, posters: Posters, studio: boolean): void {
  if (!studio) {
    p.tile(11.56, 7.63, 0, 5.44, 2, '#a77454')
  } else {
    p.tile(11.56, 6.99, 0, 5.44, 2.64, '#905449')
  }
  for (let i = 0; i < 3; i++) {
    const x = 11.99 + i * 1.65
    const y = studio ? 8.77 : 9.31
    p.box(x - 0.03, y, 0, 1.42, 0.18, 2.48, gold, dark, '#512929')
    p.plane('front', x, y + 0.2, 2.41)
    p.rect(0, 0, 68, 126, '#ca7339')
    p.rect(2, 2, 64, 121, '#24303e')
    p.c.drawImage([posters.pigeon, posters.velocity, posters.lobster][i], 4, 6, 60, 84)
    p.text('R I A L T O', 34, 105, `900 10px ${sans}`, gold, 52)
    p.c.restore()
    p.lamp(x + 0.64, y + 0.31, 2.51, 3.6)
  }
  plant(p, 11.7, 10.2, 0.84)
  plant(p, 16.47, 10.44, 0.88)
  p.tile(12.34, 10.39, 0.01, 3.86, 2.95, '#e4975e')
  p.tile(12.42, 10.47, 0.02, 3.7, 2.79, '#33635d')
  p.tile(12.56, 10.61, 0.03, 3.42, 2.51, '#c6824b')
  p.tile(12.62, 10.67, 0.04, 3.3, 2.39, '#216063')
  for (let i = 0; i < 3; i++) {
    const x = 12.82 + i * 0.88
    p.box(x, 10.44, 0.17, 0.86, 0.97, 0.35, '#f1ab59', '#ba623a', '#8e4434')
    p.box(x, 10.36, 0.52, 0.86, 0.27, 0.56, '#ffce77', '#d07b3f', '#aa4834')
  }
  for (const x of [12.6, 15.42]) p.box(x, 10.35, 0.16, 0.25, 1.1, 0.64, '#f9ad52', '#b05237', '#7c3f35')
  p.box(13.61, 11.94, 0.05, 1.11, 0.48, 0.41, '#b3593b', '#633340', '#482533')
  p.box(13.45, 11.89, 0.48, 1.47, 0.67, 0.09, '#fae2ab', '#a75c40', '#c4783e')
  plant(p, 14.14, 12.22, 0.33)
  p.box(13.56, 11.94, 0.58, 0.3, 0.4, 0.035, '#a12630', '#7c3639', '#4b2430')
  railing(p, 12.02, 14.54, 4.91)
}

export function lobby(p: Paint, posters: Posters, register: boolean, studio: boolean): void {
  p.plane('floor', 0, 9.5, 0)
  p.rect(0, 0, 850, 275, '#aa6c51')
  for (let i = 0; i < 34; i++)
    for (let j = 0; j < 11; j++) {
      p.rect(i * 25, j * 25, 24.45, 24.45, (i + j) % 2 ? '#f8cf91' : '#c2845d')
    }
  p.rect(0, 0, 850, 275, p.gradient(0, 0, 0, 275, '#59193581', '#fbc77815', '#76423c20'))
  for (const [x, y, w, h] of [
    [299, 0, 138, 276],
    [299, 47, 260, 86],
    [489, 0, 70, 127],
  ]) {
    p.rect(x, y, w, h, '#6e2335')
    p.rect(x + 5, y, w - 10, h, '#eea853')
    p.rect(x + 8, y, w - 16, h, '#ac2f38')
  }
  p.oval(369, 154, 47, 47, '#842939')
  p.oval(369, 154, 41, 41, '#dc8851')
  p.oval(369, 154, 38, 38, '#9c2636')
  p.text('R', 369, 157, `italic 800 54px ${serif}`, gold, 50)
  p.c.restore()
  railing(p, 0, 9.28, 9.55)
  lounge(p, posters, studio)
  counter(p, register)
  plant(p, 3.2, 9.98, 0.85)
  plant(p, 9.31, 9.95, 0.81)
  sconce(p, 11.37, 9.49, 1.73)
  p.glow(...project(4.31, 11.67, 0), 200, '#ffb63e50', 0.64)
}

function doors(p: Paint, open: boolean): void {
  if (open) {
    railing(p, 3.26, 14.66, 2.37)
    railing(p, 9.1, 14.66, 2.46)
  } else {
    vestibule(p)
  }
  ticketBooth(p)
}

function vestibule(p: Paint): void {
  p.box(3.3, 14.66, 0, 8.25, 0.28, 2.46, jade, '#12333d', '#102135')
  p.plane('front', 3.37, 14.96, 2.36)
  p.rect(0, 0, 404, 128, '#b36234')
  for (let i = 0; i < 8; i++) {
    const x = i * 50 + 3
    p.rect(x, 0, 48, 125, '#08505a', 2)
    p.rect(x + 3, 7, 42, 110, '#ffe092', 2)
    p.rect(x + 5, 9, 38, 106, p.gradient(x + 4, 0, 30, 114, '#3a4c59', '#e6a453', '#f8c46c', '#803c30'))
    p.poly(
      [
        [x + 6, 73],
        [x + 6, 52],
        [x + 42, 14],
        [x + 42, 35],
      ],
      '#ffebac49',
    )
    p.rect(x + 3, 83, 43, 6, '#763e2a')
    p.rect(x + (i % 2 ? 6 : 36), 64, 5, 27, gold, 2)
  }
  p.c.restore()
  for (const x of [3.19, 11.32]) {
    p.box(x, 14.53, 0, 0.36, 0.64, 2.72, brass, '#125258', '#11313d')
    p.box(x - 0.02, 14.51, 0, 0.4, 0.68, 0.24, '#ec9a4a', '#9b4434', '#743338')
    sconce(p, x + 0.15, 15.24, 1.57)
  }
}

function ticketBooth(p: Paint): void {
  p.box(3.63, 15.02, 0, 1.88, 1.3, 1.07, '#fcd67b', claret, '#782037')
  for (let i = 0; i < 10; i++) p.rod([3.69 + i * 0.19, 16.34, 0.1], [3.69 + i * 0.19, 16.34, 1.02], brass, 3)
  p.box(3.58, 14.95, 1.04, 1.99, 1.48, 0.12, '#ffe18d', '#b98245', '#b3693e')
  p.box(3.74, 14.95, 1.17, 1.67, 1.16, 1.11, '#fec969', '#ffb455', '#dc7140')
  p.plane('front', 3.76, 16.13, 2.21)
  p.rect(0, 0, 81, 52, '#482436', 6)
  p.rect(3, 3, 75, 49, '#fdce68', 5)
  p.rect(6, 6, 69, 43, '#8d402b', 4)
  p.text('TICKETS', 40, 16, `1000 14px ${sans}`, '#ffefb1', 62)
  p.oval(40, 41, 13, 13, '#402637')
  p.c.restore()
}

function canopy(p: Paint): void {
  p.box(2.92, 14.54, 2.38, 9, 2.11, 0.19, '#c14d36', '#762334', '#5a192b')
  p.box(2.89, 14.53, 2.53, 9.06, 2.17, 0.13, gold, '#ffb449', '#fe9439')
  p.box(3, 14.58, 2.68, 8.84, 2.03, 0.76, '#ffde8f', '#fff2ba', '#ffd278')
  p.box(2.84, 14.51, 3.44, 9.16, 2.22, 0.11, brass, '#9b2d27', '#923127')
  p.box(2.85, 14.51, 3.55, 9.14, 2.21, 0.12, '#207573', '#19525e', '#103b49')
  p.box(2.89, 14.56, 3.67, 9.06, 2.12, 0.1, '#36847b', '#eca04c', '#ba5a37')
  p.plane('front', 3, 16.42, 5.15)
  const width = 8.84 * X
  p.rect(15, 25, width - 30, 62, '#592036', 9)
  p.rect(18, 20, width - 36, 64, '#f3a649', 7)
  p.rect(21, 23, width - 42, 58, '#a42232', 5)
  p.rect(42, 12, width - 84, 70, '#e88540', 7)
  p.rect(45, 15, width - 90, 65, '#af2330', 6)
  p.rect(55, 5, width - 110, 76, '#fead52', 7)
  p.rect(58, 8, width - 116, 71, '#b82029', 5)
  for (let i = 0; i < 6; i++) {
    const x = (width - 6 * 53) / 2 + i * 53 + 26
    const letter = 'RIALTO'[i]
    p.text(letter, x + 2, 52, `1000 72px ${sans}`, '#811426', 50)
    p.text(letter, x, 48, `1000 72px ${sans}`, '#fff3b6', 50)
  }
  for (const x of [35, width - 35]) {
    p.poly(
      [
        [x, 31],
        [x + 9, 52],
        [x, 71],
        [x - 9, 52],
      ],
      '#ffe988',
    )
    p.glow(x, 52, 21, '#ffdd8060')
  }
  p.c.restore()
  for (let i = 0; i < 31; i++) {
    const x = 3 + i * 0.294
    p.lamp(x, 16.73, 3.6, 2.7)
    p.lamp(x, 16.73, 2.55, 2.8)
  }
  for (let i = 0; i < 7; i++) p.lamp(12.02, 14.66 + i * 0.29, 3.6, 2.9)
  p.plane('side', 11.85, 16.59, 3.42)
  p.text('C I N E M A', 50, 21, `1000 17px ${sans}`, '#97292e', 86)
  p.c.restore()
}

export function facade(p: Paint, open: boolean): void {
  p.glow(...project(7, 16.6, 0), 360, '#ff983889', 0.42)
  p.plane('floor', 5.96, 14.87, 0.04)
  p.rect(0, 0, 140, 186, '#a52835')
  p.rect(5, 0, 130, 181, '#ec9b4a')
  p.rect(8, 0, 124, 178, '#b33235')
  if (open) p.text('RIALTO', 70, 82, `900 27px ${sans}`, gold, 113)
  p.c.restore()
  doors(p, open)
  if (!open) {
    canopy(p)
  } else {
    p.box(3.53, 14.87, 2.28, 2.09, 1.49, 0.18, '#bd3236', '#ffbf54', '#ed9048')
    p.box(3.59, 14.94, 2.46, 1.97, 1.36, 0.12, '#367e75', '#1b5054', '#103b44')
    for (let i = 0; i < 11; i++) p.lamp(3.6 + i * 0.19, 16.39, 2.38, 2.4)
  }
  for (const x of [5.86, 8.88]) {
    for (let i = 0; i < 3; i++) {
      const y = 16 + i * 1.17
      p.oval(...project(x, y), 12, 5, '#724035')
      p.rod([x, y, 0], [x, y, 0.88], brass, 5)
      p.oval(...project(x, y, 0.88), 6, 6, gold)
      if (i > 0) {
        const c = p.c
        c.strokeStyle = '#912739'
        c.lineWidth = 6
        c.beginPath()
        c.moveTo(...project(x, y - 1.17, 0.81))
        c.quadraticCurveTo(...project(x, y - 0.55, 0.21), ...project(x, y, 0.81))
        c.stroke()
      }
    }
  }
}

export function marquee(p: Paint, label: string): void {
  p.plane('front', 3, 16.62, 3.44)
  p.text(label.split('').join(' '), 221, 23, `1000 26px ${sans}`, '#562437', 403)
  p.c.restore()
}
