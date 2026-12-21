import { screens } from './auditorium.ts'
import { Paint, X, Z, noise, project, serif } from './paint.ts'
import type { Room, Title } from './program.ts'

function sky(p: Paint, t: number): void {
  p.rect(0, 0, 440, 230, p.gradient(0, 0, 0, 220, '#202956', '#6e5280', '#ff9273', '#ffdc8d'))
  p.glow(283, 107, 122, '#ffe27788')
  p.oval(283, 107, 45, 45, '#fff5bf')
  for (let i = 0; i < 65; i++) {
    const u = noise(i) * 440
    const v = noise(i + 123) * 92
    const r = 0.7 + Math.sin(t * 1.6 + i) * 0.54
    p.oval(u, v, r, r, '#fff6ca')
  }
  for (let i = 0; i < 12; i++) {
    const u = ((noise(i + 66) * 555 + t * 3) % 555) - 71
    const v = noise(i + 76) * 78 + 39
    p.oval(u, v, 26 + noise(i) * 40, 1 + noise(i + 6) * 2, '#ffe0ae49')
  }
}

function mountains(p: Paint, t: number, express: boolean): void {
  sky(p, t)
  p.poly(
    [
      [0, 131],
      [47, 86],
      [65, 101],
      [121, 55],
      [190, 123],
      [225, 103],
      [278, 147],
      [365, 89],
      [440, 138],
      [440, 205],
      [0, 205],
    ],
    '#926184',
  )
  p.poly(
    [
      [70, 104],
      [121, 55],
      [164, 98],
      [126, 76],
      [116, 84],
      [114, 76],
    ],
    '#ffc79f',
  )
  p.poly(
    [
      [0, 106],
      [86, 159],
      [165, 103],
      [245, 164],
      [290, 164],
      [396, 110],
      [440, 129],
      [440, 205],
      [0, 205],
    ],
    '#534675',
  )
  p.rect(0, 166, 440, 64, p.gradient(0, 166, 0, 62, '#f69682', '#735683'))
  for (let i = 0; i < 32; i++) {
    const y = i * 1.9 + 166
    p.rect(262 - noise(i) * 22 + Math.cos(t + i) * 9, y, 22 + noise(i + 2) * 46, 1.26, '#ffdb89')
  }
  p.poly(
    [
      [0, 124],
      [129, 161],
      [200, 173],
      [63, 189],
      [0, 190],
    ],
    '#333463',
  )
  p.poly(
    [
      [440, 119],
      [371, 150],
      [303, 179],
      [440, 190],
    ],
    '#333463',
  )
  for (let i = 0; i < 39; i++) {
    const x = i % 2 ? noise(i + 12) * 158 : 337 + noise(i + 123) * 109
    const h = noise(i + 180) * 63 + 27
    for (let j = 0; j < 3; j++) {
      const y = 226 - h * 0.19 * j
      p.poly(
        [
          [x - h * 0.23, y],
          [x, y - h * 0.8],
          [x + h * 0.23, y],
        ],
        '#18294c',
      )
    }
  }
  p.poly(
    [
      [0, 170],
      [150, 218],
      [230, 230],
      [390, 201],
      [440, 181],
      [440, 230],
      [0, 230],
    ],
    '#18294c',
  )
  if (express) {
    p.rect(0, 148, 440, 6, '#132341')
    for (let x = 0; x < 440; x += 48) p.rect(x, 154, 6, 76, '#1b2347')
    for (let i = 0; i < 5; i++) {
      const x = ((t * 102) % 780) - i * 58 - 60
      p.rect(x, 128, 56, 21, '#772932', 5)
      for (let j = 0; j < 5; j++) p.rect(x + 5 + j * 10, 133, 7, 7, '#ffe89a')
      if (i === 0) p.glow(x + 56, 140, 41, '#ffda8eff')
    }
  } else {
    const x = ((t * 11) % 560) - 40
    for (let i = 0; i < 4; i++) {
      const y = 42 + i * 8 + Math.sin(t + i) * 4
      const rise = Math.sin(t * 4 + i) * 3
      p.stroke('#382d55', 2, [x + i * 8, y - rise], [x + i * 8 + 6, y], [x + i * 8 + 12, y - rise])
    }
  }
}

function chase(p: Paint, t: number): void {
  sky(p, t)
  for (let i = 0; i < 20; i++) {
    const x = 470 - ((i * 26 + t * 108) % 520)
    const height = 17 + noise(i) * 81
    p.rect(x, 159 - height, 28, height, '#47314d')
    for (let j = 0; j < 6; j++) p.rect(x + 3, 163 - height + j * 12, 13, 4, '#ffaa58')
  }
  p.rect(0, 153, 440, 77, '#211731')
  for (let i = 0; i < 6; i++) p.rect(480 - ((t * 288 + i * 104) % 624), 201, 66, 6, '#f5ab69')
  const x = Math.sin(t * 1.6) * 95 + 123
  p.poly(
    [
      [x, 184],
      [x, 149],
      [x + 32, 144],
      [x + 68, 110],
      [x + 113, 110],
      [x + 150, 141],
      [x + 199, 152],
      [x + 200, 181],
    ],
    '#e5322c',
    '#ffb043',
    3,
  )
  p.poly(
    [
      [x + 44, 143],
      [x + 70, 115],
      [x + 108, 115],
      [x + 136, 143],
    ],
    '#141531',
  )
  for (const wheel of [x + 40, x + 159]) {
    p.oval(wheel, 180, 21, 21, '#0c1020')
    p.oval(wheel, 180, 12, 12, '#817696')
  }
  p.glow(x + 195, 159, 60, '#ffcf64ea')
}

function mystery(p: Paint, t: number, lobster: boolean): void {
  p.rect(0, 0, 440, 230, p.gradient(0, 0, 0, 230, '#101831', '#15808a', '#101331'))
  p.oval(220, 113, 90, 90, '#d8f6c0')
  for (let i = 0; i < 41; i++)
    p.rect(noise(i) * 450, ((noise(i + 13) * 250 + t * 106) % 250) - 16, 1, 13, '#cdfcea73')
  const x = 215 + Math.sin(t) * 47
  const y = Math.sin(t * 3) * 6
  p.poly(
    [
      [x - 92, 230],
      [x - 51, 145 + y],
      [x, 128 + y],
      [x + 53, 145 + y],
      [x + 90, 230],
    ],
    '#121021',
  )
  p.oval(x, 118 + y, 44, 63, lobster ? '#b22138' : '#131326')
  for (const s of [-1, 1]) {
    p.oval(x + s * 14, 115 + y, 5, 8, '#fff09f')
    if (lobster) {
      p.stroke('#d02a36', 14, [x + s * 55, 200], [x + s * 96, 175 + y], [x + s * 104, 100 + y])
      p.oval(x + s * 104, 87 + y, 28, 36, '#df363d')
      p.poly(
        [
          [x + s * 85, 55 + y],
          [x + s * 106, 98 + y],
          [x + s * 117, 44 + y],
        ],
        '#d8f6c0',
      )
    }
  }
  p.rect(x - 58, y + 85, 116, 11, '#121021', 4)
  p.rect(x - 38, y + 29, 76, 62, '#121021', 12)
  p.rect(x - 38, y + 70, 76, 8, '#772331')
}

function matinee(p: Paint, t: number, pigeon: boolean): void {
  p.rect(0, 0, 440, 230, p.gradient(0, 0, 0, 230, '#57cfe1', '#fff3a9'))
  p.oval(310, 76, 51, 51, '#fff59f')
  for (let i = 0; i < 8; i++) {
    const x = ((i * 110 + 880 - ((t * 32) % 880)) % 880) - 56
    p.rect(x, 125, 9, 105, '#995932')
    p.oval(x, 122, 68, 70, i % 2 ? '#5f9651' : '#9eb848')
    for (let j = 0; j < 7; j++) p.oval(x + noise(i * 10 + j) * 86 - 47, 86 + noise(j + i) * 67, 8, 8, '#ed5738')
  }
  p.oval(220, 235, 300, 66, '#508447')
  if (pigeon) {
    const y = Math.sin(t * 6) * 8
    p.oval(188, 190 + y, 83, 75, '#d1dcde')
    p.oval(175, 173 + y, 57, 36, '#6d859c', -0.5)
    p.oval(221, 93 + y, 57, 64, '#3f607c')
    p.oval(243, 74 + y, 18, 18, '#fff4c6')
    p.oval(249, 75 + y, 10, 10, '#26263e')
    p.poly(
      [
        [271, 86 + y],
        [306, 96 + y],
        [272, 108 + y],
      ],
      '#ffaf3d',
    )
    p.stroke('#d9412e', 23, [158, 122 + y], [257, 193 + y])
  }
}

export function projectFilm(p: Paint, room: Room, title: Title | null, t: number): void {
  const { x, z, width, height } = screens[room]
  const c = p.c
  p.plane('front', x, 0.14, z)
  c.scale((width * X) / 440, (height * Z) / 230)
  c.beginPath()
  c.rect(0, 0, 440, 230)
  c.clip()
  switch (title) {
    case 'velocity':
      chase(p, t)
      break
    case 'ghost':
    case 'lobster':
      mystery(p, t, title === 'lobster')
      break
    case 'pigeon':
    case 'orchard':
      matinee(p, t, title === 'pigeon')
      break
    default:
      mountains(p, t, title === 'comet')
  }
  if (!title && room) p.text('II', 220, 104, `900 130px ${serif}`, '#fff4c0', 260)
  p.rect(0, 0, 440, 230, p.gradient(0, 0, 440, 0, '#421a4560', '#fff5b90a', '#351b4955'))
  for (let y = 1; y < 230; y += 4) p.rect(0, y, 440, 1, '#ffefbe16')
  c.restore()
  if (title) p.glow(...project(x + width * 0.5, 0.26, z - height / 2), width * 38, '#ffe3ba36', 0.71)
}

export function projector(p: Paint, room: Room, time: number): void {
  const { x, width } = screens[room]
  const lensX = x + width * 0.54
  const lensY = room ? 6.72 : 9.31
  const height = room ? 1.64 : 2.06
  const [u, v] = project(lensX, lensY, height)
  p.c.save()
  p.c.translate(u, v)
  p.c.scale(room ? 0.72 : 1, room ? 0.72 : 1)
  p.rect(-38, 9, 24, 51, '#382837', 3)
  p.rect(-35, 12, 8, 47, '#785341', 2)
  p.rect(-50, -11, 44, 33, '#171d30', 5)
  p.rect(-47, -9, 40, 27, p.gradient(0, -10, 0, 30, '#4a5360', '#262c3e'), 4)
  p.rect(-17, -5, 20, 13, '#a97745', 3)
  p.rect(-5, -8, 10, 19, '#efbf75', 2)
  for (const center of [-41, -15]) {
    p.oval(center, -17, 14, 14, '#191c2a')
    p.oval(center, -17, 12, 12, '#bc915d')
    for (let i = 0; i < 5; i++) {
      const phase = time * 2 + i * Math.PI * 0.4
      p.oval(center + Math.cos(phase) * 7, -17 + Math.sin(phase) * 7, 3.2, 3.2, '#2c2533')
    }
    p.oval(center, -17, 2.3, 2.3, '#ffe197')
  }
  for (const y of [2, 7, 12]) p.rect(-41, y, 16, 2, '#131828')
  p.c.restore()
}

export function houseLights(p: Paint, room: Room, time: number): void {
  const { x, z, width, height } = screens[room]
  const c = p.c
  const left = room ? 11.57 : 0
  const right = room ? 16.97 : 11.26
  const rear = room ? 6.8 : 9.39
  c.save()
  c.beginPath()
  c.moveTo(...project(left, 0.2, 0))
  c.lineTo(...project(right, 0.2, 0))
  c.lineTo(...project(right, rear, 0.91))
  c.lineTo(...project(left, rear, 0.91))
  c.closePath()
  c.clip()
  p.rect(-500, -200, 1400, 880, '#120f2d70')
  p.glow(...project(x + width / 2, 2, 1), width * 43, '#a7ccee40', 0.53)
  c.restore()

  const [u, v] = project(x + width * 0.5, 0.25, z - height / 2)
  const lamp = project(x + width * 0.54, rear - 0.08, room ? 1.64 : 2.06)
  const beam = p.gradient(lamp[0], lamp[1], u - lamp[0], v - lamp[1], '#fffbd46b', '#ffefb226', '#fffabd0a')
  p.poly([lamp, project(x, 0.16, z), project(x + width, 0.16, z), project(x + width, 0.16, z - height)], beam)
  for (let i = 0; i < 28; i++) {
    const t = (noise(i) + time * 0.08) % 1
    p.oval(
      lamp[0] + (u - lamp[0]) * t,
      lamp[1] + (v - lamp[1]) * t + (noise(i + 33) - 0.5) * t * 99,
      1.2,
      1.2,
      '#fff8e191',
    )
  }
  p.glow(...lamp, 42 + Math.sin(time * 16) * 3, '#fff3bfc4')
  p.oval(...lamp, 5, 5, '#fffae0')
}
