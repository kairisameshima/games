import { Paint, X, noise, project } from './paint.ts'

const sidewalk = ['#40516a', '#475772', '#42546e', '#4b5870', '#465671']
const leaves = [
  ['#112933', '#125051', '#287161', '#45936c', '#84b477'],
  ['#182437', '#263f52', '#345e66', '#36757b', '#73958a'],
  ['#261f36', '#6e3441', '#a54b38', '#d07836', '#ffb34f'],
]

function tree(p: Paint, x: number, y: number, size: number, kind: number): void {
  const [u, v] = project(x, y)
  const c = p.c
  c.save()
  c.translate(u, v)
  c.scale(size, size)
  p.glow(8, 4, 128, '#060f24c9', 0.48)
  p.oval(0, 0, 35, 15, '#1e2838')
  p.oval(0, -3, 31, 13, '#202434')
  p.poly(
    [
      [-12, 1],
      [-6, -54],
      [-18, -105],
      [5, -115],
      [6, -59],
      [11, 1],
    ],
    '#282030',
  )
  p.stroke('#765046', 4, [-6, -3], [-4, -57], [-21, -86])
  p.stroke('#3a2c39', 8, [1, -45], [23, -75], [29, -92])
  const palette = leaves[kind]
  for (let i = 0; i < 42; i++) {
    const seed = i + x * 276
    const angle = i * 2.4
    const r = Math.sqrt(i / 42)
    const cx = Math.cos(angle) * 56 * r
    const cy = -119 + Math.sin(angle) * 65 * r
    const radius = 22 + noise(seed) * 16
    const shade = Math.min(3, Math.max(0, Math.floor((-cy - cx * 0.42 - 52) / 42 + noise(i) * 0.8)))
    p.oval(cx, cy, radius, radius * 1.08, palette[shade])
    p.oval(cx - 4, cy - 6, radius * 0.87, radius * 0.83, palette[shade + 1] + '6b')
    for (let j = 0; j < 8; j++) {
      const theta = noise(seed + j * 12) * Math.PI * 2
      const px = cx + Math.cos(theta) * radius * 0.86
      const py = cy + Math.sin(theta) * radius * 0.92
      p.oval(px, py, 6 + noise(seed + j) * 5, 5, palette[shade + (py < cy && px < cx ? 1 : 0)], theta)
    }
  }
  p.glow(-27, -139, 77, kind === 2 ? '#ff923844' : '#59bc9830')
  c.restore()
}

function lamppost(p: Paint, x: number, y: number): void {
  const [u, v] = project(x, y)
  p.glow(u, v, 158, '#ff9e4640', 0.48)
  p.oval(u + 3, v + 1, 20, 8, '#142032b3')
  p.oval(u, v - 2, 11, 5, '#15182a')
  p.rect(u - 7, v - 31, 14, 30, '#1c2131', 6)
  p.rect(u - 4, v - 129, 8, 110, '#161e30', 3)
  p.rect(u - 3, v - 128, 2, 120, '#79614e')
  for (const h of [13, 34, 108, 120]) p.oval(u, v - h, 7, 3, '#966243')
  p.oval(u, v - 125, 14, 5, '#372634')
  p.glow(u, v - 142, 115, '#ff813033')
  p.glow(u, v - 142, 58, '#ffa14097')
  p.rect(u - 10, v - 153, 20, 28, p.gradient(0, v - 153, 0, 28, '#fffde2', '#ffe390', '#fd9742'), 5)
  p.rect(u - 3, v - 151, 2, 25, '#cc7539')
  p.poly(
    [
      [u - 17, v - 152],
      [u, v - 167],
      [u + 17, v - 152],
    ],
    '#272338',
  )
  p.stroke('#c88a50', 2, [u - 16, v - 152], [u + 16, v - 152])
  p.oval(u, v - 168, 3, 4, '#e69542')
}

function pavement(p: Paint): void {
  p.box(-2.5, -2.5, -0.29, 22, 22, 0.28, '#283a54', '#243149', '#1a243c')
  for (let x = 0; x < 22; x++) {
    for (let y = 0; y < 22; y++) {
      if (x > 2 && x < 19 && y > 2 && y < 17) continue
      const random = noise(x * 22 + y)
      const color = sidewalk[Math.floor(random * sidewalk.length)]
      p.tile(x - 2.49, y - 2.49, 0, 0.98, 0.98, color)
      p.rod([x - 2.48, y - 1.51, 0], [x - 1.51, y - 1.51, 0], '#a6a5af30', 1.4)
    }
  }
  for (let i = -2.5; i < 19.5; i++) {
    p.box(i, 19.45, -0.24, 0.99, 0.21, 0.29, '#78778a', '#424255', '#27263b')
    p.box(19.45, i, -0.24, 0.21, 0.99, 0.29, '#646b81', '#424255', '#373549')
  }
  for (let i = 0; i < 105; i++) {
    const x = noise(i) * 21 - 2
    const y = 15 + noise(i + 130) * 4.4
    const [u, v] = i % 2 ? project(x, y) : project(17 + noise(i + 9) * 2, x)
    p.oval(u, v, 2 + noise(i + 81) * 4, 1.5, i % 3 ? '#d4925199' : '#e7b767ac', i)
  }
}

function tenement(p: Paint, x: number, y: number, floors: number): void {
  const w = 6.5
  const d = 6.5
  const h = floors * 2.45
  p.box(x, y, 0, w, d, h, '#304258', '#26334b', '#1b2c42')
  for (let story = 0; story < floors; story++) {
    const z = story * 2.45 + 0.52
    for (let i = 0; i < 4; i++) {
      for (const side of [false, true]) {
        const offset = 0.55 + i * 1.52
        p.plane(side ? 'side' : 'front', x + (side ? w : offset), y + (side ? offset + 0.92 : d), z + 1.54)
        const lit = noise(x * 37 + y * 19 + i * 13 + story * 17 + Number(side))
        p.rect(-4, -5, 54, 90, '#18243a', 2)
        p.rect(0, 0, 46, 80, lit > 0.68 ? '#e89a61' : lit > 0.39 ? '#476079' : '#223a56')
        if (lit > 0.68) {
          p.glow(20, 38, 109, '#ffad4b41')
          p.rect(0, 0, 46, 15 + lit * 20, '#965344')
        }
        p.rect(21, -2, 4, 84, '#172439')
        p.rect(-1, 29, 50, 4, '#172439')
        p.rect(-5, 82, 56, 6, '#35465e')
        p.c.restore()
      }
    }
  }
  p.box(x - 0.1, y - 0.1, h, w + 0.2, d + 0.2, 0.18, '#3b5166', '#293e57', '#213247')
}

function taxi(p: Paint, x: number, y: number): void {
  const [u, v] = project(x + 1.9, y + 0.85)
  p.glow(u, v, 162, '#080e23eb', 0.46)
  for (const offset of [0.7, 3.03]) {
    p.plane('front', x + offset, y + 1.63, 0.08)
    p.oval(0, 0, 18, 20, '#111526')
    p.oval(0, 0, 10, 11, '#696171')
    p.oval(0, 0, 7, 8, '#242037')
    p.c.restore()
  }
  p.box(x, y, 0.2, 3.8, 1.65, 0.49, '#daa04d', '#ab592c', '#87412e')
  p.box(x + 0.66, y + 0.12, 0.7, 2.03, 1.41, 0.63, '#df9954', '#753d33', '#763837')
  p.box(x + 0.72, y + 0.16, 0.75, 1.91, 1.38, 0.51, '#4e686d', '#263850', '#456075')
  p.box(x + 1.59, y + 1.52, 0.75, 0.08, 0.04, 0.53, '#d48b46', '#c17738', '#c17738')
  p.box(x + 0.64, y + 0.08, 1.29, 2.06, 1.49, 0.11, '#f6c675', '#c6793c', '#bc653b')
  p.box(x + 1.5, y + 0.5, 1.4, 0.48, 0.58, 0.17, '#fff6c0', '#fcb154', '#dfa65e')
  p.box(x + 3.72, y - 0.03, 0.2, 0.18, 1.7, 0.12, '#999094', '#60576a', '#737086')
  for (const off of [0.24, 1.4]) {
    p.lamp(x + 3.84, y + off, 0.54, 6)
    p.glow(...project(x + 4.7, y + off), 95, '#ffd67d3b', 0.43)
  }
}

function bench(p: Paint, x: number, y: number): void {
  for (const end of [0.18, 1.86]) {
    p.rod([x, y + end, 0], [x, y + end, 0.97], '#192337', 6)
    p.rod([x + 0.52, y + end, 0], [x + 0.52, y + end, 0.45], '#192337', 5)
  }
  for (let i = 0; i < 3; i++) {
    p.box(x + 0.19 * i, y, 0.43, 0.16, 2, 0.08, '#bf784d', '#825243', '#724238')
    p.box(x, y, 0.6 + 0.16 * i, 0.1, 2, 0.12, '#c7845c', '#664039', '#965038')
  }
}

export function street(p: Paint): void {
  p.rect(-3600, -2100, 7200, 4600, p.gradient(0, -620, 0, 1610, '#142438', '#263a56', '#34334b'))
  for (let i = -4; i <= 4; i++) {
    p.tile(i * 4, 22.2, -0.2, 2.1, 0.09, '#cec69258')
    p.tile(22.2, i * 4, -0.2, 0.09, 2.1, '#ccc89558')
  }
  for (let i = 0; i < 8; i++) {
    p.tile(14.5 + i * 0.6, 20.05, -0.2, 0.32, 4.8, '#c2c7ce53')
    p.tile(20.05, 14.5 + i * 0.6, -0.2, 4.8, 0.32, '#c2c7ce53')
  }
  for (let i = 0; i < 550; i++) {
    p.rect(
      (noise(i) - 0.5) * 2950,
      noise(i * 3) * 1300 - 250,
      8 + noise(i + 7) * 65,
      1 + noise(i + 4) * 3,
      '#9eb0ca0e',
      2,
    )
  }
  for (let i = -2; i < 6; i++) {
    tenement(p, i * 6.7, -14, 2 + Math.floor(noise(i) * 3))
    tenement(p, -14, i * 6.7, 2 + Math.floor(noise(i + 5) * 3))
  }
  for (let i = -3; i < 7; i++) {
    tree(p, -6, i * 4.6, 1.6, 1)
    tree(p, i * 4.6, -6, 1.6, 1)
  }
  p.rect(-3500, -2300, 7000, 4600, p.gradient(0, -600, 0, 1550, '#071428e3', '#14233e89', '#17253b40'))
  pavement(p)
  for (let i = 0; i < 5; i++) {
    tree(p, -1.5, i * 3.15, 1.36, i % 2)
    tree(p, i * 3.56, -1.65, 1.3, i % 2)
  }
  lamppost(p, -0.74, 14.95)
  lamppost(p, 17.85, 0.2)
  taxi(p, 1.6, 20.15)
}

export function sidewalkDetails(p: Paint): void {
  tree(p, -0.8, 16.8, 1.2, 2)
  tree(p, 18.67, 2.05, 0.61, 0)
  tree(p, 18.67, 5.48, 0.56, 1)
  lamppost(p, 18.84, 9.1)
  bench(p, 17.77, 10)
  tree(p, 18.4, 13.47, 0.91, 2)
  bench(p, 14.1, 16.25)
  lamppost(p, 2.4, 18.7)
  lamppost(p, 11.85, 18.85)
  for (let i = 0; i < 12; i++) {
    const [u, v] = project(3 + i * 0.73, 20.5)
    p.glow(u, v, 1.4 * X, '#ff99552a', 0.57)
  }
}
