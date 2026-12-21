import { Paint, X, Z, project, sans } from './paint.ts'
import type { Room } from './program.ts'

const carpet = '#602039'
const trim = '#eaae59'
const wine = '#35172a'
const garnet = '#9e2539'
const gold = '#ffd982'

export function sconce(p: Paint, x: number, y: number, z: number): void {
  const [u, v] = project(x, y, z)
  p.glow(u, v, 105, '#ff963147', 1.65)
  p.glow(u, v, 45, '#ff98209a')
  p.oval(u, v, 14, 23, '#642d23')
  p.rect(u - 8, v - 27, 16, 51, '#bb6238', 6)
  p.rect(u - 6, v - 25, 12, 45, p.gradient(u - 6, 0, 12, 0, '#ffb842', '#fff3aa', '#ffb12a'), 5)
  p.oval(u, v - 23, 6, 3, '#fff9cd')
  p.rect(u - 9, v + 17, 18, 5, trim, 2)
  p.glow(u, v - 4, 25, '#ffe6885e')
}

function sideWall(p: Paint): void {
  p.box(-0.24, -0.22, 0, 0.24, 9.85, 6.12, trim, '#46162d', '#481529')
  p.plane('side', 0, 9.55, 6.05)
  p.rect(0, 0, 478, 327, p.gradient(0, 0, 0, 327, '#37122c', '#7f2038', '#551529', '#2a1128'))
  for (let i = 0; i < 6; i++) {
    const x = 80 * i
    p.rect(x + 3, 24, 72, 226, '#42182c', 36)
    p.rect(x + 6, 28, 66, 218, '#a04a46', 33)
    p.rect(x + 8, 31, 62, 211, p.gradient(0, 36, 0, 200, '#832238', '#58172e'), 31)
    for (let j = 0; j < 5; j++) {
      const u = x + 14 + j * 12
      p.rect(u, 267, 2, 60, '#211027')
      p.stroke('#aa5c48', 2, [x + 38, 153], [u, 94 - 12 * (2 - Math.abs(2 - j))])
      p.stroke('#963744', 2, [x + 38, 153], [u, 213])
    }
  }
  for (const y of [7, 16, 249, 259]) p.rect(0, y, 478, 4, '#cc7840')
  p.c.restore()
  for (const y of [1.03, 4, 7.18]) sconce(p, 0.13, y, 3.35)
  p.box(-0.29, -0.22, 6.09, 0.39, 9.85, 0.125, '#f6b870', '#ab6432', '#c2733a')
  p.box(-0.28, -0.22, 6.21, 0.35, 9.85, 0.155, '#934648', '#5f2835', '#5c2032')
}

function curtain(p: Paint, x: number, width: number, height: number, right: boolean): void {
  const c = p.c
  c.save()
  c.translate(x, 0)
  if (right) c.scale(-1, 1)
  for (let i = 0; i < 7; i++) {
    const left = (width * (i - 1)) / 7
    const edge = left + width / 3.5
    const knot = edge * 0.56
    c.beginPath()
    c.moveTo(left, 0)
    c.lineTo(edge, 0)
    c.bezierCurveTo(edge, height * 0.32, edge, height * 0.52, knot, height * 0.68)
    c.quadraticCurveTo(knot, height * 0.78, edge, height - 4)
    c.quadraticCurveTo(left, height + 4, left, height - 5)
    c.lineTo(left * 0.56, height * 0.68)
    c.closePath()
    c.fillStyle = p.gradient(left, 0, edge - left, 0, '#5c1325', '#c72b38', '#891430', '#430d21')
    c.fill()
  }
  p.stroke('#8a3d22', 9, [0, height * 0.64], [width * 0.72, height * 0.69])
  p.stroke(gold, 5, [0, height * 0.63], [width * 0.72, height * 0.68])
  p.stroke(trim, 4, [width * 0.68, height * 0.68], [width * 0.76, height * 0.79])
  c.restore()
}

export const screens = [
  { x: 1.2, z: 5.48, width: 8.85, height: 4.28 },
  { x: 12.02, z: 4.1, width: 4.45, height: 2.8 },
]

function proscenium(p: Paint, room: Room): void {
  const small = room === 1
  const x = small ? 11.52 : 0
  const w = small ? 5.48 : 11.32
  const h = small ? 4.72 : 6.32
  const screen = screens[room]
  p.box(x, -0.28, 0, w, 0.4, h, '#b96147', wine, '#602035')
  p.plane('front', x, 0.13, h)
  const width = w * X
  const height = h * Z
  p.rect(0, 0, width, height, p.gradient(0, 0, 0, height, '#8c2238', '#330e1f', '#371129'))
  p.rect(0, 12, width, 4, '#ffb745')
  p.rect(0, 23, width, 4, '#cf603b')
  p.rect(
    (screen.x - x) * X - 8,
    (h - screen.z) * Z - 8,
    screen.width * X + 16,
    screen.height * Z + 16,
    '#f7ae59',
    3,
  )
  p.rect(
    (screen.x - x) * X - 6,
    (h - screen.z) * Z - 6,
    screen.width * X + 12,
    screen.height * Z + 12,
    '#1d1729',
    3,
  )
  curtain(p, 0, small ? 22 : 53, height, false)
  curtain(p, width, small ? 22 : 53, height, true)
  p.c.restore()
  p.box(x - 0.08, -0.35, h, w + 0.16, 0.56, 0.12, '#ffce82', '#d58342', '#ac4a29')
  p.box(x - 0.04, -0.36, h + 0.12, w + 0.08, 0.52, 0.11, '#ba604f', '#6e2633', '#632338')
  p.box(x, 0.16, 0, w, 0.62, 0.36, '#89273b', '#390f23', wine)
  p.rod([x, 0.8, 0.31], [x + w, 0.8, 0.31], trim, 2)
  for (let i = 0.24; i < w; i += 0.46) p.lamp(x + i, 0.68, 0.4, 2.4)
  for (let i = 0.23; i < w; i += 0.42) p.lamp(x + i, 0.21, h - 0.14, 2)
}

export function seatPosition(room: Room, row: number, column: number): [number, number, number] {
  if (room) return [12.33 + column * 0.78, 2.07 + row * 0.94, row * 0.1]
  return [1.17 + column * 0.9 + (column >= 5 ? 0.86 : 0), 1.85 + row * 0.77, row * 0.085]
}

function armchair(p: Paint, room: Room, row: number, col: number): void {
  const [x, y, z] = seatPosition(room, row, col)
  const [u, v] = project(x, y, z)
  const width = room ? 35 : 41
  p.oval(u + 5, v, width * 0.8, 15, '#260e2096')
  p.rect(u - 6, v - 29, 14, 31, '#31152a', 3)
  p.plane('floor', x, y, z + 0.39)
  p.rect(-width / 2, -16, width, 29, '#6c1930', 6)
  p.rect(-width / 2, -18, width, 28, p.gradient(0, -17, 0, 29, '#ff7760', '#c32c3e', '#620f27'), 7)
  p.c.restore()
  p.rod([x + 0.36, y - 0.24, z + 0.5], [x + 0.36, y + 0.22, z + 0.5], '#341324', 7)
  p.rod([x + 0.36, y - 0.22, z + 0.54], [x + 0.36, y + 0.22, z + 0.54], '#de854e', 3)
  p.plane('front', x, y + 0.24, z + 1.04)
  const left = -width / 2
  p.rect(left + 3, -3, width, 42, '#490e24', 10)
  p.rect(left + 1, -3, width, 39, p.gradient(0, -5, 0, 39, '#ff9870', '#ff544d', '#b52b38', '#70112b'), 9)
  p.rect(left + 2, 1, width - 2, 34, p.gradient(0, 0, 0, 33, '#c5313c', '#922133', '#67152c'), 8)
  p.rect(left + 6, 5, width - 10, 2, '#ef685166', 1)
  p.oval(1, 20, 2, 2, '#5b1325')
  p.c.restore()
}

function seating(p: Paint, room: Room, balcony: boolean): void {
  const x = room ? 11.5 : 0
  const width = room ? 5.5 : 11.32
  const rows = room ? 5 : balcony ? 10 : 8
  const cols = room ? 6 : 10
  p.tile(x, 0.82, 0.01, width, room ? 6.48 : 8.68, carpet)
  for (let row = 0; row < rows; row++) {
    const [, y, z] = seatPosition(room, row, 0)
    const depth = room ? 0.94 : 0.77
    p.tile(x + 0.02, y - depth / 2, z, width - 0.05, depth + 0.04, row % 2 ? '#591931' : '#5e1d33')
    p.rod([x, y + depth / 2, z], [x + width, y + depth / 2, z], '#331529', 4)
    p.lamp(x + 0.34, y, z + 0.03, 2)
    p.lamp(x + width - 0.32, y, z + 0.03, 2)
    if (!room) {
      p.tile(5.2, y - depth / 2, z + 0.02, 0.92, depth, '#992039')
      for (const edge of [5.22, 6.07]) {
        p.rod([edge, y - depth / 2, z + 0.04], [edge, y + depth / 2, z + 0.04], '#d47c43', 2)
      }
    }
    for (let col = 0; col < cols; col++) armchair(p, room, row, col)
  }
  if (!balcony && !room) {
    p.box(0.3, 7.94, 0, 9.6, 1.42, 0.48, wine, '#3b142c', '#281126')
    for (let i = 0; i < 24; i++) {
      p.box(0.3 + i * 0.4, 7.94, 0.48, 0.39, 1.42, 0.09, i % 2 ? '#794034' : '#693438', '#522234', wine)
    }
  }
}

function boardedRoom(p: Paint): void {
  p.box(11.48, -0.27, 0, 5.52, 0.39, 4.84, '#56837f', '#1a5060', '#143244')
  p.box(11.4, -0.31, 4.84, 5.68, 0.54, 0.13, '#efb271', '#a96542', '#793732')
  p.box(11.44, -0.32, 4.97, 5.6, 0.49, 0.12, '#589388', '#2b615f', '#193748')
  p.plane('front', 11.6, 0.13, 4.73)
  p.rect(7, 6, 250, 236, '#b7824c', 9)
  p.rect(10, 9, 244, 230, '#112d3b', 8)
  for (let i = 0; i < 12; i++) {
    const x = 11 + i * 20
    const folds = p.gradient(x, 0, 21, 0, '#0d2539', '#235458', '#1d4852', '#12273b')
    p.rect(x, 11, 21, 230, folds, 5)
    p.rect(x, 21, 21, 46, p.gradient(x, 0, 20, 0, '#163849', '#38756e', '#163849'), 7)
  }
  for (const x of [51, 132, 213]) {
    p.oval(x, 53, 40, 15, '#a66a40')
    p.oval(x, 49, 40, 15, '#245e60')
    p.oval(x, 47, 31, 13, '#34716b')
  }
  p.rect(9, 9, 247, 12, '#b77c4f')
  p.rect(59, 85, 147, 85, '#9a693f', 11)
  p.rect(62, 88, 141, 79, '#112e3c', 9)
  p.text('S C R E E N', 132, 107, `1000 18px ${sans}`, '#dca964', 112)
  p.text('II', 132, 141, `1000 42px ${sans}`, '#ffcd80', 80)
  p.rect(72, 177, 121, 32, '#f3c374', 5)
  p.text('C L O S E D', 132, 194, `1000 16px ${sans}`, '#512832', 108)
  p.c.restore()
  p.tile(11.47, 0.13, 0.01, 5.53, 7.5, '#174453')
  for (let i = 0; i < 14; i++) {
    const y = 0.3 + i * 0.52
    p.rod([11.53, y, 0.04], [17, y, 0.04], '#133444', 2)
  }
  for (let i = 0; i < 5; i++) {
    const y = 1.4 + i * 1.06
    p.box(12.41, y, 0, 3.86, 0.69, 0.55, '#36545a', '#183846', '#122633')
    p.box(12.42, y + 0.47, 0.52, 3.85, 0.29, 0.54, '#638587', '#284451', '#163444')
    for (let j = 0; j < 10; j++) {
      const x = 12.41 + j * 0.386
      p.rod([x, y + 0.77, 0.12], [x + 0.07, y + 0.77, 1.05], '#53676d', 2.5)
    }
  }
  p.box(11.63, 6.92, 0, 5.3, 0.44, 1.29, '#356664', '#133447', '#122b3d')
  for (const x of [11.68, 14.25, 16.74]) p.box(x, 6.95, 0, 0.16, 0.44, 1.6, gold, '#714136', '#452731')
  for (let i = 0; i < 3; i++)
    p.box(11.58, 7.4, 0.11 + 0.47 * i, 5.39, 0.05, 0.38, '#b57750', i % 2 ? '#875140' : '#93583c', '#562d33')
  for (const x of [11.9, 16.59]) sconce(p, x, 0.29, 2.48)
}

export function auditoriums(p: Paint, studio: boolean, balcony: boolean): void {
  p.tile(0, 0, 0, 17, 9.5, wine)
  sideWall(p)
  proscenium(p, 0)
  seating(p, 0, balcony)
  p.box(11.29, -0.27, 0, 0.25, 0.58, 5.04, trim, '#642239', '#651831')
  p.box(11.28, 0.3, 0, 0.26, 7.39, 1.13, trim, wine, '#692037')
  p.rod([11.42, 0.36, 1.18], [11.42, 7.69, 1.18], gold, 3)
  for (const y of [0.41, 3.99, 7.65]) p.lamp(11.42, y, 1.26, 4)
  if (studio) {
    proscenium(p, 1)
    seating(p, 1, false)
    p.box(11.6, 6.62, 0, 4.41, 0.38, 0.74, trim, garnet, wine)
    p.box(11.54, 6.7, 0, 0.3, 0.99, 1.04, trim, '#39122d', garnet)
    p.box(11.56, 6.99, 0.74, 4.56, 0.1, 0.12, gold, trim, wine)
  } else boardedRoom(p)
  p.box(11.22, 7.68, 0, 0.35, 1.78, 1.22, trim, wine, garnet)
}
