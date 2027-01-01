import { star, type SkateArt } from './skate-art.ts'
import type { BaseId } from './outfits.ts'
import type { Pen } from './thread.ts'

/** A tiny four-point glint, for lenses, buckles and night sparkle. */
function glint(p: Pen, color: string, x: number, y: number, s = 1): void {
  p.fill(color, `M${x} ${y - 4 * s}L${x + s} ${y - s}L${x + 4 * s} ${y}L${x + s} ${y + s}L${x} ${y + 4 * s}L${x - s} ${y + s}L${x - 4 * s} ${y}L${x - s} ${y - s}Z`)
}

/** A stroked outline circle: the standard two-arc trick for a full ring in a single path. */
function ring(p: Pen, color: string, cx: number, cy: number, r: number, width = 1.4): void {
  p.stroke(color, width, `M${cx - r} ${cy}A${r} ${r} 0 1 0 ${cx + r} ${cy}A${r} ${r} 0 1 0 ${cx - r} ${cy}`)
}

/** A toothed gear, centred on the origin. */
function gear(p: Pen, color: string, r: number, teeth: number, len: number): void {
  for (let i = 0; i < teeth; i++) p.at(0, 0, 1, q => q.rect(color, -len * 0.18, -r - len, len * 0.36, len), (i * 2 * Math.PI) / teeth)
  p.dot(color, 0, 0, r)
}

/** A six-armed snowflake. */
function snowflake(p: Pen, color: string, cx: number, cy: number, r: number): void {
  p.at(cx, cy, 1, q => {
    for (let i = 0; i < 6; i++) q.at(0, 0, 1, s => {
      s.stroke(color, 1.6, `M0 0V${r}`)
      s.stroke(color, 1.2, `M0 ${r * 0.5}L${r * 0.26} ${r * 0.66}M0 ${r * 0.5}L${-r * 0.26} ${r * 0.66}`)
    }, (i * Math.PI) / 3)
  })
}

/** An even-petalled flower, for a hibiscus, a peony and a crocheted bloom alike. */
function flower(p: Pen, petal: string, center: string, cx: number, cy: number, s = 1, petals = 5, len = 26): void {
  p.at(cx, cy, s, q => {
    for (let i = 0; i < petals; i++) q.at(0, 0, 1, r => r.fill(petal, `M0 0Q${-len * 0.25} ${-len * 0.6} 0 ${-len}Q${len * 0.25} ${-len * 0.6} 0 0`), (i * 2 * Math.PI) / petals)
    q.dot(center, 0, 0, len * 0.22)
  })
}

/** The opaque base every day deck starts from: a thin keyline border around the outfit's main colour. */
function deck(p: Pen, ink: string, main: string): void {
  p.rect(ink, -52, -202, 104, 404)
  p.rect(main, -50, -200, 100, 400)
}

/** After Dark decks drop straight to a dark full-bleed ground instead of the day's framed panel. */
function dark(p: Pen, ink: string): void {
  p.rect(ink, -52, -202, 104, 404)
}

export const SHIFT = {
  overtime: {
    original: ['#1c1418', '#fdf8f0', '#4a0f22', '#c81f35', '#caa355'],
    alternate: ['#241f18', '#fffaf0', '#f1e6cf', '#0d3b35', '#b9893c'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, -14, -4, 11)
      ring(p, pop, -14, -4, 11, 2.4)
      p.dot(ink, -14, -4, 4.5)
      p.rect(pop, -4, -8, 30, 7)
      p.rect(pop, 18, -1, 6, 10)
      p.rect(pop, 26, -1, 5, 8)
      p.stroke(trim, 2, 'M-4 -8H26M-4 -1H26')
      p.at(8, 20, 0.55, q => {
        ring(q, ink, -13, 0, 10, 3)
        ring(q, ink, 13, 0, 10, 3)
        q.stroke(ink, 3, 'M-3 0H3')
        q.stroke(ink, 2.4, 'M-23 -2Q-30 -8 -34 -4')
        q.dot(light, -13, 0, 6)
        q.dot(light, 13, 0, 6)
      })
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = -4; i <= 4; i++) p.stroke(trim, 2, `M${i * 11} -200V200`)
      p.rect(light, -50, -200, 100, 36)
      p.rect(light, -50, 164, 100, 36)
      p.stroke(trim, 3, 'M-50 -160Q0 -176 50 -160')
      p.stroke(trim, 3, 'M-50 160Q0 176 50 160')
      p.at(0, -4, 1.25, mark)
      glint(p, pop, -30, -180, 1.6)
      glint(p, pop, 30, 180, 1.6)
    },
  },
  overtimenight: {
    original: ['#1c1418', '#fdf8f0', '#4a0f22', '#c81f35', '#caa355'],
    alternate: ['#1c140a', '#fff3dc', '#3a2f22', '#7a5a2e', '#2fcf9e'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(trim, -14, -4, 11)
      ring(p, pop, -14, -4, 11, 2)
      p.dot(ink, -14, -4, 4.5)
      p.rect(trim, -4, -8, 30, 7)
      p.rect(trim, 18, -1, 6, 10)
      p.rect(trim, 26, -1, 5, 8)
      glint(p, pop, -14, -4, 2.2)
      p.at(10, 22, 0.5, q => {
        ring(q, pop, -13, 0, 10, 2.4)
        ring(q, pop, 13, 0, 10, 2.4)
        q.stroke(pop, 2.4, 'M-3 0H3')
        q.dot(main, -13, 0, 6)
        q.dot(main, 13, 0, 6)
        glint(q, light, -13, -8, 1.4)
      })
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let y = -190; y <= 190; y += 24) p.stroke(trim, 1.4, `M-50 ${y}H50`)
      p.fill(main, 'M0 -200Q30 -120 0 -40Q-30 -120 0 -200Z')
      p.fill(main, 'M0 200Q-30 120 0 40Q30 120 0 200Z')
      p.at(0, -4, 1.3, mark)
      glint(p, light, -34, -150, 1.6)
      glint(p, light, 34, 150, 1.6)
      glint(p, pop, 0, -180, 1.2)
    },
  },
  heatwave: {
    original: ['#0a2a28', '#fff6ea', '#179c94', '#ff7a3a', '#6ff5d4'],
    alternate: ['#2e1a06', '#fff7e0', '#f6c453', '#e08a2a', '#ffe9a8'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = 0; i < 12; i++) p.at(0, 0, 1, q => q.fill(i % 2 ? trim : pop, 'M-2 -30L2 -30L3 -38L-3 -38Z'), (i * Math.PI) / 6)
      p.dot(main, 0, 0, 19)
      p.stroke(ink, 3, 'M-20 -2Q0 10 20 -2')
      p.dot(ink, -10, -3, 9)
      p.dot(ink, 10, -3, 9)
      p.stroke(trim, 3, 'M-19 -3H-1M1 -3H19')
      p.dot(light, -10, -6, 3)
      p.dot(light, 10, -6, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      p.fill(light, 'M-50 -200H50V-10Q0 24 -50 -10Z')
      p.fill(trim, 'M-50 -70Q0 -20 50 -70V-10Q0 24 -50 -10Z')
      p.at(0, -76, 1.25, mark)
      flower(p, pop, light, -26, 70, 1)
      flower(p, light, pop, 26, 112, 0.8)
      flower(p, pop, light, -22, 180, 0.65)
      p.stroke(light, 3, 'M-40 40Q0 20 40 40')
    },
  },
  heatwavenight: {
    original: ['#0a2a28', '#fff6ea', '#179c94', '#ff7a3a', '#6ff5d4'],
    alternate: ['#1a0f04', '#ffeec2', '#9c6a16', '#f0a63a', '#ffd866'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      flower(p, main, pop, 0, 0, 1.25, 5, 30)
      ring(p, light, 0, 0, 7, 1.6)
      p.dot(ink, 0, 0, 3)
      p.stroke(trim, 2, 'M-10 0A10 10 0 0 1 10 0')
      glint(p, light, -24, -20, 1.4)
      glint(p, light, 22, 18, 1.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      p.fill(main, 'M0 -200Q40 -140 0 -90Q-40 -140 0 -200Z')
      p.fill(main, 'M0 200Q-40 140 0 90Q40 140 0 200Z')
      p.at(0, -6, 1.3, mark)
      glint(p, pop, -30, -150, 1.6)
      glint(p, pop, 30, 150, 1.6)
      ring(p, trim, 0, 60, 46, 2)
      glint(p, light, 0, -190, 1.2)
    },
  },
  grease: {
    original: ['#0f1a28', '#fdf6ea', '#24364f', '#caa35a', '#f0a429'],
    alternate: ['#201812', '#fff8ec', '#e9dcc4', '#8a4a52', '#c9922f'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      gear(p, main, 20, 10, 9)
      p.dot(ink, 0, 0, 13)
      p.dot(trim, 0, 0, 13, 13)
      p.dot(ink, 0, 0, 5)
      p.dot(light, 0, -3, 2.4)
      for (const s of [-1, 1]) p.fill(pop, `M${s * 20} -4Q${s * 44} -16 ${s * 52} -2Q${s * 40} 4 ${s * 20} 4Z`)
      p.stroke(ink, 1.6, 'M-20 -4Q-44 -16 -52 -2Q-40 4 -20 4M20 -4Q44 -16 52 -2Q40 4 20 4')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = -4; i <= 4; i++) p.stroke(i % 2 ? trim : pop, 10, `M${i * 22 - 150} -210L${i * 22 - 90} 210`)
      p.rect(ink, -52, -74, 104, 10)
      p.rect(ink, -52, 64, 104, 10)
      p.rect(light, -52, -64, 104, 2.5)
      p.rect(light, -52, 61.5, 104, 2.5)
      p.at(0, -4, 1.15, mark)
      p.fill(pop, 'M-44 -170L-30 -186L-16 -170L-30 -160Z')
      p.fill(pop, 'M16 160L30 176L44 160L30 150Z')
    },
  },
  greasenight: {
    original: ['#0f1a28', '#fdf6ea', '#24364f', '#caa35a', '#f0a429'],
    alternate: ['#17110a', '#fff2de', '#a99269', '#7a2e38', '#d9a23c'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(main, 10, 'M-30 -30L30 30')
      p.dot(main, -30, -30, 11)
      p.dot(ink, -30, -30, 11, 11)
      p.fill(main, 'M-38 -38Q-48 -38 -48 -28Q-48 -18 -38 -18Q-40 -28 -30 -30Z')
      p.stroke(trim, 9, 'M30 30L-30 -30')
      p.fill(trim, 'M30 30Q20 44 30 50Q40 56 44 44Z')
      p.fill(pop, 'M-10 10Q0 -4 10 10Q4 20 -4 20Z')
      p.stroke(ink, 1.6, 'M-10 10Q0 -4 10 10')
      p.dot(light, -30, -30, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let y = -190; y <= 190; y += 30) p.stroke(trim, 3, `M-52 ${y}L52 ${y + 15}`)
      p.at(0, -4, 1.3, mark)
      glint(p, pop, -28, -160, 1.4)
      glint(p, pop, 30, 170, 1.4)
      p.stroke(main, 2, 'M-52 0H52')
      glint(p, light, 0, 0, 1.2)
    },
  },
  apres: {
    original: ['#2a3a52', '#ffffff', '#9fd0ea', '#ff3d87', '#5ad8e0'],
    alternate: ['#141a2e', '#ffffff', '#e7edf7', '#2e4fae', '#4fd8c6'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-34 -4Q-34 -20 -14 -20H14Q34 -20 34 -4Q34 14 14 18H-14Q-34 14 -34 -4Z')
      p.fill(main, 'M-30 -4Q-30 -15 -14 -15H14Q30 -15 30 -4Q30 10 14 13H-14Q-30 10 -30 -4Z')
      p.fill(trim, 'M-26 -10Q-10 -4 0 -10Q10 -4 26 -10Q14 2 0 -2Q-14 2 -26 -10Z')
      for (const s of [-16, 16]) p.stroke(light, 1.4, `M${s} -8L${s} 2M${s - 4} -4L${s + 4} -4`)
      p.stroke(pop, 3, 'M-34 -4H-44M34 -4H44')
      p.dot(ink, 0, -4, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      snowflake(p, light, -28, -170, 20)
      snowflake(p, light, 30, -138, 14)
      snowflake(p, light, -30, 140, 14)
      snowflake(p, light, 28, 172, 20)
      p.stroke(trim, 3, 'M-40 -60Q0 -80 40 -60')
      p.stroke(trim, 3, 'M-40 60Q0 80 40 60')
      p.at(0, -4, 1.25, mark)
      glint(p, pop, 0, -4, 1.4)
    },
  },
  apresnight: {
    original: ['#2a3a52', '#ffffff', '#9fd0ea', '#ff3d87', '#5ad8e0'],
    alternate: ['#0c1424', '#ffffff', '#c3d6f0', '#355fc9', '#3fe8cf'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, 0, 0, 30)
      ring(p, pop, 0, 0, 30, 2.4)
      snowflake(p, light, 0, 0, 20)
      p.dot(ink, 0, 0, 5)
      p.stroke(trim, 1.6, 'M-30 0H30')
      glint(p, light, -14, -14, 1.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      snowflake(p, trim, -30, -160, 14)
      snowflake(p, trim, 28, -120, 10)
      snowflake(p, trim, -26, 120, 10)
      snowflake(p, trim, 30, 165, 16)
      p.at(0, -4, 1.3, mark)
      glint(p, light, -32, -40, 1.2)
      glint(p, light, 30, 50, 1.2)
      p.dot(pop, 0, 190, 4)
      p.dot(main, 0, -190, 4)
    },
  },
  pilates: {
    original: ['#1c1420', '#f3eee0', '#7c8a5c', '#3a1f32', '#c8e85a'],
    alternate: ['#20161c', '#fff1e4', '#efd2c0', '#c45f74', '#f3b27e'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(main, 6, 'M-34 6Q-17 -16 0 6Q17 28 34 6')
      p.stroke(trim, 3, 'M-34 18Q-17 -4 0 18Q17 40 34 18')
      p.dot(pop, 0, -28, 12)
      p.stroke(ink, 2.2, 'M-10 -34Q0 -40 10 -34M-10 -22Q0 -16 10 -22')
      p.dot(ink, 0, -28, 4)
      p.dot(light, 0, -28, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = -3; i <= 3; i++) p.stroke(i % 2 ? trim : pop, 5, `M-52 ${i * 50}Q0 ${i * 50 - 26} 52 ${i * 50}`)
      p.at(0, -6, 1.3, mark)
      glint(p, light, -30, -170, 1.4)
      glint(p, light, 30, 180, 1.4)
    },
  },
  pilatesnight: {
    original: ['#1c1420', '#f3eee0', '#7c8a5c', '#3a1f32', '#c8e85a'],
    alternate: ['#180f12', '#ffe6da', '#3a2a2e', '#b2525f', '#e39a63'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M10 -30A26 26 0 1 0 10 30A20 20 0 1 1 10 -30Z')
      p.dot(ink, 10, 0, 3)
      glint(p, pop, -6, -4, 1.4)
      p.stroke(trim, 4, 'M-34 20Q-17 2 0 20Q17 38 34 20')
      glint(p, light, 20, -16, 1.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let i = -4; i <= 4; i++) p.stroke(trim, 3, `M-52 ${i * 46}Q0 ${i * 46 - 24} 52 ${i * 46}`)
      p.at(0, -10, 1.3, mark)
      glint(p, light, -30, -150, 1.4)
      glint(p, light, 32, 160, 1.4)
      p.dot(pop, 0, 0, 3)
      p.dot(main, 0, 190, 5)
    },
  },
  lowbattery: {
    original: ['#241830', '#e9ddf5', '#a593d6', '#3a2048', '#c6f23a'],
    alternate: ['#0e1c16', '#f2fff8', '#9fe8c9', '#1f8f6b', '#ffb37a'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(ink, 6, 'M-22 2A22 22 0 0 1 22 2')
      p.dot(main, -22, 10, 8, 12)
      p.dot(main, 22, 10, 8, 12)
      p.dot(ink, -22, 10, 3, 5)
      p.rect(ink, -18, -36, 36, 18)
      p.rect(trim, -15, -33, 30, 12)
      p.rect(ink, -4, -40, 8, 4)
      p.rect(pop, -12, -30, 14, 6)
      p.dot(light, 0, 10, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = 0; i < 7; i++) p.rect(i % 2 ? trim : pop, -50, -200 + i * 10, 100, 5)
      p.rect(ink, -52, -150, 104, 300)
      p.rect(main, -48, -146, 96, 292)
      p.at(0, -4, 1.2, mark)
      for (let i = 0; i < 7; i++) p.rect(i % 2 ? pop : trim, -50, 190 - i * 10, 100, 5)
      glint(p, light, 0, 0, 1.4)
    },
  },
  lowbatterynight: {
    original: ['#241830', '#e9ddf5', '#a593d6', '#3a2048', '#c6f23a'],
    alternate: ['#0b1612', '#e3fff2', '#1c4a38', '#38d69e', '#ffb98a'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-36 -6Q-40 -20 -20 -20H20Q40 -20 36 -6L30 14Q24 22 16 14L8 6H-8L-16 14Q-24 22 -30 14Z')
      p.dot(ink, -18, -2, 7)
      p.stroke(pop, 2.4, 'M-18 -8V4M-24 -2H-12')
      p.dot(pop, 16, -6, 4)
      p.dot(trim, 24, -2, 4)
      p.dot(trim, 20, 4, 4)
      p.dot(light, 12, 0, 4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let y = -190; y <= 190; y += 20) for (let x = -44; x <= 44; x += 20) p.dot(trim, x, y, 1.6)
      p.at(0, -6, 1.3, mark)
      glint(p, pop, -30, -160, 1.4)
      glint(p, light, 30, 170, 1.2)
      p.dot(main, 0, 0, 2)
    },
  },
  redeye: {
    original: ['#1c0810', '#f7ecd8', '#5c1020', '#c41f2e', '#d8a94a'],
    alternate: ['#1c1710', '#fffaf0', '#e9ddc0', '#1d4f8a', '#c99a3c'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      for (const s of [-1, 1]) p.fill(pop, `M0 0Q${s * 20} -8 ${s * 40} -2Q${s * 24} 2 ${s * 42} 10Q${s * 22} 10 ${s * 36} 20Q${s * 14} 14 ${s * 20} 26Q${s * 4} 16 0 16Z`)
      p.dot(main, 0, 4, 11)
      p.dot(ink, 0, 4, 11, 11)
      p.fill(pop, star(0, 4, 8))
      p.stroke(trim, 1.6, 'M0 0Q20 -8 40 -2')
      p.stroke(trim, 1.6, 'M0 0Q-20 -8 -40 -2')
      p.dot(light, 0, 4, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      p.rect(trim, -50, -200, 100, 40)
      p.rect(trim, -50, 160, 100, 40)
      p.stroke(pop, 3, 'M-50 -160Q0 -176 50 -160')
      p.stroke(pop, 3, 'M-50 160Q0 176 50 160')
      p.at(0, -4, 1.2, mark)
      glint(p, light, -32, -180, 1.4)
      glint(p, light, 32, 180, 1.4)
    },
  },
  redeyenight: {
    original: ['#1c0810', '#f7ecd8', '#5c1020', '#c41f2e', '#d8a94a'],
    alternate: ['#120f0a', '#fff6e0', '#2a2419', '#1f4e82', '#e0b354'],
    panel: 'track',
    mark(p, [ink, light, main, trim, pop]) {
      for (const s of [-1, 1]) p.fill(main, `M0 0Q${s * 20} -8 ${s * 40} -2Q${s * 24} 2 ${s * 42} 10Q${s * 22} 10 ${s * 36} 20Q${s * 14} 14 ${s * 20} 26Q${s * 4} 16 0 16Z`)
      p.fill(pop, 'M-18 6Q0 -4 18 6Q6 14 0 10Q-6 14 -18 6Z')
      p.dot(trim, 0, 4, 7)
      p.dot(ink, 0, 4, 2.4)
      glint(p, light, -30, -12, 1.2)
      glint(p, light, 30, -8, 1.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (const [x, y] of [[-30, -170], [20, -150], [-20, 150], [30, 175], [0, -190], [0, 190]]) glint(p, light, x, y, 1.2)
      p.fill(main, 'M0 -200Q24 -150 0 -110Q-24 -150 0 -200Z')
      p.fill(main, 'M0 200Q-24 150 0 110Q24 150 0 200Z')
      p.at(0, -4, 1.2, mark)
      p.stroke(trim, 2, 'M-50 0H-30M30 0H50')
      p.dot(pop, 0, 0, 2)
    },
  },
  inkrush: {
    original: ['#15141c', '#f5f0e6', '#232230', '#c81f2e', '#5de8c4'],
    alternate: ['#1c1812', '#fff8ec', '#e9ddc4', '#a054c9', '#3fcf9e'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M0 0Q-6 -20 -30 -24Q-12 -8 -14 4Q-30 4 -40 16Q-16 14 -4 6Q-8 20 -22 30Q0 24 6 8Q12 24 30 30Q16 20 12 6Q24 14 40 16Q30 4 14 4Q12 -8 30 -24Q6 -20 0 0Z')
      p.stroke(ink, 1.6, 'M0 0Q-6 -20 -30 -24M0 0Q6 -20 30 -24')
      p.dot(trim, 0, -2, 3)
      p.dot(pop, -20, -2, 2)
      p.dot(light, 20, -2, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      flower(p, trim, pop, -28, -150, 0.9, 8, 22)
      flower(p, pop, trim, 30, -110, 0.7, 8, 22)
      p.at(0, -4, 1.3, mark)
      flower(p, trim, pop, -30, 130, 0.8, 8, 22)
      flower(p, pop, trim, 26, 175, 0.6, 8, 22)
      glint(p, light, 0, -4, 1.2)
    },
  },
  inkrushnight: {
    original: ['#15141c', '#f5f0e6', '#232230', '#c81f2e', '#5de8c4'],
    alternate: ['#17130e', '#fff1dc', '#3a3024', '#b06fd0', '#45d6a8'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M0 0Q-6 -18 -26 -22Q-10 -8 -12 2Q-26 4 -34 14Q-14 12 -4 6Q-8 18 -18 26Q0 22 6 8Q10 22 24 26Q16 18 12 6Q22 12 34 14Q26 4 12 2Q10 -8 26 -22Q6 -18 0 0Z')
      flower(p, trim, pop, 0, 0, 1, 8, 20)
      glint(p, light, -18, 10, 1.2)
      p.dot(main, 0, 0, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      p.stroke(trim, 3, 'M0 -200Q20 -120 -10 -40Q-22 10 0 70Q18 120 -6 200')
      for (const [x, y, s] of [[-16, -160, 0.8], [18, -90, 0.6], [-20, 60, 0.7], [14, 150, 0.6]] as const) flower(p, pop, light, x, y, s, 8, 20)
      p.at(0, -4, 1.15, mark)
      p.dot(main, 0, -4, 2)
    },
  },
  medusa: {
    original: ['#0a1a14', '#f3e6c0', '#123d2c', '#6fe8c0', '#d8a93a'],
    alternate: ['#1e1420', '#fff7fb', '#ece2ec', '#8a2a5c', '#c9943e'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M0 -30Q24 -26 20 -4Q30 6 16 18Q24 26 8 30Q-2 20 -6 6Q-20 10 -22 -8Q-26 -24 -8 -28Q0 -34 0 -30Z')
      for (let i = -24; i <= 20; i += 8) p.dot(trim, i * 0.6, 0.3 * i, 3.4, 2.4)
      p.dot(pop, 10, -22, 4)
      p.dot(ink, 10, -22, 1.6)
      p.stroke(light, 1.2, 'M-14 -10Q-6 -4 0 -12')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let y = -190; y <= 190; y += 18) for (let x = -44; x <= 44; x += 22) p.dot(trim, x + ((Math.round(y / 18) % 2) * 11), y, 7, 5)
      p.at(0, -4, 1.2, mark)
      glint(p, pop, -30, -170, 1.4)
      glint(p, pop, 30, 170, 1.4)
      glint(p, light, 0, 0, 1)
    },
  },
  medusanight: {
    original: ['#0a1a14', '#f3e6c0', '#123d2c', '#6fe8c0', '#d8a93a'],
    alternate: ['#17101c', '#fff0f8', '#d8c8d8', '#a93a6e', '#d9a854'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, 0, 0, 30)
      ring(p, trim, 0, 0, 30, 2.2)
      for (let i = -24; i <= 24; i += 12) for (let j = -24; j <= 24; j += 12) p.dot(ink, i, j, 5, 3.4)
      p.dot(pop, 0, 0, 9)
      p.dot(ink, 0, 0, 3.4)
      glint(p, light, -14, -14, 1.4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let y = -190; y <= 190; y += 16) for (let x = -44; x <= 44; x += 20) p.dot(trim, x + ((Math.round(y / 16) % 2) * 10), y, 6, 4)
      p.at(0, -4, 1.2, mark)
      glint(p, pop, -30, -170, 1.3)
      p.dot(light, 30, 170, 2)
      p.dot(main, 0, 0, 1.8)
    },
  },
  ninetails: {
    original: ['#3a1218', '#fffaf0', '#f0e6c8', '#9c1e28', '#d8a93a'],
    alternate: ['#161a20', '#f4fbff', '#d8e4ea', '#3a6f9e', '#5fc9bc'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-28 -10Q-30 -30 -14 -24L-6 -8Q0 -16 6 -8L14 -24Q30 -30 28 -10Q30 10 0 20Q-30 10 -28 -10Z')
      p.fill(trim, 'M-20 -18L-12 -4L-4 -14Z')
      p.fill(trim, 'M20 -18L12 -4L4 -14Z')
      p.fill(ink, 'M-5 0Q0 6 5 0L3 10H-3Z')
      p.stroke(ink, 1.6, 'M-3 10Q-8 16 -14 14M3 10Q8 16 14 14')
      p.dot(pop, -12, -6, 2.6)
      p.dot(pop, 12, -6, 2.6)
      p.dot(light, 0, -4, 1.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let y = -190; y <= -40; y += 18) p.fill(trim, `M-50 ${y}L-30 ${y + 9}L-50 ${y + 18}Z`)
      for (let y = 40; y <= 190; y += 18) p.fill(trim, `M50 ${y}L30 ${y + 9}L50 ${y + 18}Z`)
      p.at(0, -4, 1.3, mark)
      glint(p, pop, 0, 0, 1.2)
      glint(p, light, 0, -4, 1)
    },
  },
  ninetailsnight: {
    original: ['#3a1218', '#fffaf0', '#f0e6c8', '#9c1e28', '#d8a93a'],
    alternate: ['#0e1216', '#eef7fa', '#aec4cc', '#2c5f82', '#48a89c'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = 0; i < 9; i++) p.at(0, 20, 1, q => {
        q.fill(main, 'M0 0Q-6 -20 0 -38Q6 -20 0 0Z')
        q.dot(light, 0, -36, 3.4)
      }, -0.9 + i * 0.225)
      p.dot(ink, 0, 20, 7)
      p.dot(trim, 0, 20, 3)
      p.dot(pop, 0, 20, 1.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      p.at(0, -6, 1.3, mark)
      glint(p, trim, -34, -160, 1.4)
      glint(p, trim, 34, 170, 1.4)
      p.dot(pop, 0, -190, 3)
      p.dot(main, 0, 190, 3)
      glint(p, light, 0, 0, 1.2)
    },
  },
  primeval: {
    original: ['#1c2418', '#f0e4c8', '#5f6b38', '#b5572e', '#d8a23a'],
    alternate: ['#241a10', '#fff3dc', '#e0c99a', '#8a5a2e', '#c97a3a'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, 0, 0, 28)
      for (const [x, y] of [[-14, -10], [12, -14], [-16, 10], [14, 12], [0, -2], [-4, 20], [20, 2]]) {
        p.dot(ink, x, y, 6, 4)
        p.dot(trim, x, y, 3.4, 2.2)
      }
      p.dot(pop, -8, -4, 2)
      p.dot(pop, 8, -4, 2)
      p.stroke(light, 1.4, 'M-20 24Q0 30 20 24')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let y = -190; y <= 190; y += 26) for (let x = -40; x <= 40; x += 26) {
        p.dot(ink, x + ((Math.round(y / 26) % 2) * 13), y, 8, 5.4)
        p.dot(trim, x + ((Math.round(y / 26) % 2) * 13), y, 4.6, 3)
      }
      p.at(0, -4, 1.25, mark)
      glint(p, pop, -30, -180, 1.4)
      glint(p, light, 30, 180, 1.4)
    },
  },
  primevalnight: {
    original: ['#1c2418', '#f0e4c8', '#5f6b38', '#b5572e', '#d8a23a'],
    alternate: ['#1a120a', '#ffecc8', '#9c8458', '#6b3f1e', '#b85f2a'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, 0, 0, 28)
      for (const [x, y] of [[-16, -12], [14, -16], [-18, 8], [16, 10], [2, -2], [0, 20]]) p.dot(trim, x, y, 5, 3.4)
      p.stroke(pop, 3, 'M-30 -24L-6 24M-18 -28L4 26M-6 -30L16 24')
      p.dot(ink, 0, 0, 3)
      glint(p, light, -20, -20, 1.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      p.stroke(pop, 4, 'M-50 -190L-10 190M-30 -200L8 200M-10 -190L28 190')
      p.at(0, -4, 1.25, mark)
      p.dot(main, 0, -190, 3)
      glint(p, light, 0, 190, 1.4)
      p.stroke(trim, 1.6, 'M-50 0H50')
    },
  },
  potion: {
    original: ['#2a1030', '#ffe6ef', '#4a1f52', '#d23d7a', '#c9a15a'],
    alternate: ['#141a1c', '#f4fffb', '#dbe8e6', '#1a8f8c', '#9fd65c'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-10 -30H10V-16L24 18Q28 30 14 30H-14Q-28 30 -24 18Z')
      p.fill(ink, 'M-10 -30H10V-22H-10Z')
      p.fill(pop, 'M0 2C-14 -6 -8 -18 0 -12C8 -18 14 -6 0 2')
      p.dot(trim, -10, 18, 3)
      p.dot(trim, 8, 10, 2.2)
      p.dot(light, 2, 22, 2.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = 0; i < 10; i++) p.dot(trim, (i % 2 ? -1 : 1) * (14 + i * 2), -190 + i * 18, 4 - i * 0.2)
      for (let i = 0; i < 10; i++) p.dot(pop, (i % 2 ? 1 : -1) * (14 + i * 2), 190 - i * 18, 4 - i * 0.2)
      p.at(0, -4, 1.2, mark)
      glint(p, light, 0, 0, 1.2)
    },
  },
  potionnight: {
    original: ['#2a1030', '#ffe6ef', '#4a1f52', '#d23d7a', '#c9a15a'],
    alternate: ['#0c1414', '#eafaf6', '#b8ccc8', '#157a78', '#7eb84a'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, 0, 4, 28)
      p.stroke(trim, 3, 'M-16 -8Q0 4 16 -8Q0 20 -16 32')
      p.dot(pop, -10, -14, 4)
      p.dot(pop, 12, 2, 3)
      p.dot(light, 2, 18, 2.4)
      p.dot(ink, 0, 4, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let i = 0; i < 12; i++) glint(p, trim, (i % 2 ? -1 : 1) * (10 + i * 2.6), -195 + i * 17, 1.2)
      for (let i = 0; i < 12; i++) glint(p, pop, (i % 2 ? 1 : -1) * (10 + i * 2.6), 195 - i * 17, 1.2)
      p.at(0, -4, 1.25, mark)
      p.dot(main, 0, 0, 2)
      glint(p, light, 0, -190, 1.4)
    },
  },
  jackpot: {
    original: ['#0c0b10', '#f7f2e6', '#16151c', '#7a1020', '#d8a93a'],
    alternate: ['#1a1510', '#fffaf0', '#f0e4c4', '#0b6a4e', '#c9953e'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(pop, 'M0 -30Q14 -14 0 -2Q-14 -14 0 -30Z')
      p.fill(pop, 'M0 2L4 8H-4Z')
      p.fill(ink, 'M-24 6C-34 -2 -22 -14 -14 -6C-6 -14 6 -2 -4 6Z')
      p.fill(main, 'M24 20Q24 10 14 10Q14 2 24 2Q24 -6 34 2Q34 10 24 10Q34 10 34 20Q24 20 24 20Z')
      p.fill(trim, 'M-10 26Q-26 20 -22 8Q-10 10 -8 20Q-6 10 6 8Q10 20 -6 26Z')
      p.dot(light, 0, -16, 1.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let y = -190; y <= 190; y += 24) for (let x = -40; x <= 40; x += 24) p.dot((Math.round(x / 24) + Math.round(y / 24)) % 2 ? trim : pop, x, y, 8, 8)
      p.rect(ink, -52, -70, 104, 10)
      p.rect(ink, -52, 60, 104, 10)
      p.at(0, -4, 1.2, mark)
      glint(p, light, 0, 0, 1.4)
    },
  },
  jackpotnight: {
    original: ['#0c0b10', '#f7f2e6', '#16151c', '#7a1020', '#d8a93a'],
    alternate: ['#120e0a', '#fff3dc', '#d8caa0', '#0a5a42', '#d9a94a'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-30 0L-6 -14V14Z')
      p.fill(main, 'M30 0L6 -14V14Z')
      p.dot(ink, 0, 0, 8)
      p.dot(pop, 0, 0, 5)
      p.stroke(trim, 3, 'M-4 -24H6L-4 -4H6')
      glint(p, light, -22, -8, 1.4)
      glint(p, light, 22, 8, 1.4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let y = -190; y <= 190; y += 30) p.stroke(trim, 2, `M-52 ${y}H52`)
      p.at(0, -6, 1.3, mark)
      glint(p, pop, -30, -160, 1.6)
      glint(p, pop, 30, 170, 1.6)
      p.dot(main, 0, 0, 2)
      glint(p, light, 0, 0, 1.2)
    },
  },
  solarflare: {
    original: ['#0a2a2c', '#ffe9c2', '#138a8a', '#e8485a', '#e8762a'],
    alternate: ['#2a1606', '#fff7e2', '#f0b43c', '#d8742a', '#ffe28a'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = 0; i < 10; i++) p.at(0, 0, 1, q => q.fill(i % 2 ? trim : pop, 'M-3 -16L3 -16L5 -36L-5 -36Z'), (i * Math.PI) / 5)
      p.dot(main, 0, 0, 20)
      p.dot(ink, 0, 0, 13)
      p.dot(pop, 0, 0, 6)
      p.dot(light, 0, -4, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (const s of [-1, 1]) p.fill(trim, `M${s * 50} -200L${s * 10} 0L${s * 50} 200Z`)
      p.at(0, -4, 1.3, mark)
      glint(p, light, 0, -190, 1.4)
      glint(p, pop, 0, 190, 1.2)
    },
  },
  solarflarenight: {
    original: ['#0a2a2c', '#ffe9c2', '#138a8a', '#e8485a', '#e8762a'],
    alternate: ['#1c0f04', '#ffe9b8', '#a06818', '#e08a1e', '#ffcf5a'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = -4; i <= 4; i++) p.at(0, 0, 1, q => q.fill(i % 2 ? trim : pop, 'M0 0L-5 -24L0 -40L5 -24Z'), i * 0.18)
      p.dot(main, 0, 10, 16)
      p.stroke(ink, 2, 'M-16 10A16 16 0 0 1 16 10')
      p.dot(light, 0, 10, 4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let i = 0; i < 8; i++) p.at(0, 0, 1, q => q.fill(i % 2 ? trim : pop, 'M-4 -40L4 -40L8 -190L0 -210L-8 -190Z'), (i * Math.PI) / 4)
      p.at(0, -4, 1.2, mark)
      glint(p, light, 0, 0, 1.2)
      p.dot(main, 0, 190, 3)
    },
  },
  blackout: {
    original: ['#08070c', '#ffdfe2', '#141219', '#e01e2c', '#ff5a4a'],
    alternate: ['#0e1014', '#f4fbff', '#c8d4e2', '#3aa8c4', '#6a6fc9'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-34 -8H34V10Q34 20 0 22Q-34 20 -34 10Z')
      p.fill(trim, 'M-28 -4H28V8Q0 14 -28 8Z')
      const h = [10, 18, 26, 18, 10]
      h.forEach((v, i) => p.rect(pop, -24 + i * 12, -v - 2, 8, v))
      p.dot(light, 0, -4, 1.8)
      p.dot(main, 0, 16, 2.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = -4; i <= 4; i++) p.rect(i % 2 ? trim : pop, -50, i * 42, 100, 18)
      p.at(0, -4, 1.2, mark)
      glint(p, light, 0, -190, 1.4)
    },
  },
  blackoutnight: {
    original: ['#08070c', '#ffdfe2', '#141219', '#e01e2c', '#ff5a4a'],
    alternate: ['#0a0c10', '#e6f2fa', '#8fa0b8', '#2a7e94', '#4a4fa8'],
    panel: 'track',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) p.dot((i + j) % 2 === 0 ? pop : trim, i * 16, j * 16, 6)
      p.dot(light, 0, 0, 3)
      p.dot(ink, 0, 32, 2.4)
      p.dot(main, 0, -32, 2.4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let y = -190; y <= 190; y += 14) for (let x = -44; x <= 44; x += 14) p.dot((Math.round(x / 14) + Math.round(y / 14)) % 2 ? trim : main, x, y, 2.6)
      p.at(0, -4, 1.2, mark)
      glint(p, pop, 0, -190, 1.4)
      glint(p, light, 0, 190, 1.2)
    },
  },
  sugarcircuit: {
    original: ['#2a1a44', '#bff0ff', '#8fd4ea', '#ff6fb0', '#ffe14a'],
    alternate: ['#241a10', '#fffaf0', '#f0e4cc', '#e0944e', '#8ed65e'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M0 24C-26 6 -18 -16 0 -6C18 -16 26 6 0 24')
      p.fill(pop, star(0, -2, 9))
      p.stroke(ink, 1.6, 'M0 24C-26 6 -18 -16 0 -6C18 -16 26 6 0 24')
      p.dot(trim, -14, 4, 2)
      p.dot(light, 14, 4, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = 0; i < 8; i++) p.fill(i % 2 ? trim : pop, star(((i % 4) - 1.5) * 30, i < 4 ? -185 + i * 10 : 185 - (i - 4) * 10, 6))
      p.at(0, -4, 1.3, mark)
      glint(p, light, 0, 0, 1.2)
    },
  },
  sugarcircuitnight: {
    original: ['#2a1a44', '#bff0ff', '#8fd4ea', '#ff6fb0', '#ffe14a'],
    alternate: ['#1c140e', '#fff3e2', '#d8c6a4', '#c97a3e', '#6fbf48'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, -14, 0, 20)
      p.dot(main, 14, 0, 20)
      p.fill(ink, 'M-14 -10Q0 0 14 -10Q0 14 -14 -10Z')
      p.dot(pop, -14, 0, 5)
      p.dot(trim, 14, 0, 5)
      glint(p, light, -22, -10, 1.2)
      glint(p, light, 22, -10, 1.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let i = 0; i < 8; i++) glint(p, i % 2 ? trim : pop, (i < 4 ? -1 : 1) * 30, i < 4 ? -185 + i * 14 : -185 + (i - 4) * 14 + 220, 1.4)
      p.at(0, -4, 1.25, mark)
      p.dot(main, 0, 0, 2)
      glint(p, light, 0, -4, 1)
    },
  },
  mirage: {
    original: ['#2a1810', '#f0e6d0', '#9c4f2e', '#3ec4c4', '#c9933a'],
    alternate: ['#1c1710', '#fff9ec', '#e9ddc0', '#6a4f9e', '#c9793e'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(pop, 0, 0, 24)
      ring(p, main, 0, 0, 18, 2.4)
      ring(p, main, 0, 0, 11, 2)
      p.dot(main, 0, 0, 4)
      for (let i = 0; i < 8; i++) p.at(0, 0, 1, q => q.dot(trim, 0, -24, 2.2), (i * Math.PI) / 4)
      p.dot(ink, 0, 0, 1.6)
      p.dot(light, -12, -12, 1.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let y = -190; y <= 190; y += 36) for (let x = -34; x <= 34; x += 34) p.dot(trim, x + ((Math.round(y / 36) % 2) * 17), y, 10, 10)
      p.at(0, -4, 1.3, mark)
      glint(p, light, 0, -190, 1.4)
      glint(p, pop, 0, 190, 1.2)
    },
  },
  miragenight: {
    original: ['#2a1810', '#f0e6d0', '#9c4f2e', '#3ec4c4', '#c9933a'],
    alternate: ['#17120c', '#fff2de', '#d8cab0', '#4f3a7a', '#c76c38'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-30 -6Q-30 -18 -14 -18H14Q30 -18 30 -6Q30 8 14 10H-14Q-30 8 -30 -6Z')
      p.dot(trim, -14, -4, 9)
      p.dot(trim, 14, -4, 9)
      p.dot(pop, -14, -4, 4)
      p.dot(pop, 14, -4, 4)
      p.stroke(ink, 2, 'M-30 -6Q-44 0 -56 -4')
      p.stroke(ink, 2, 'M30 -6Q44 0 56 -4')
      p.dot(light, 0, -14, 1.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      p.stroke(trim, 6, 'M-52 -170Q0 -140 52 -170')
      p.stroke(trim, 6, 'M-52 170Q0 140 52 170')
      p.at(0, -4, 1.25, mark)
      glint(p, pop, -30, -60, 1.4)
      glint(p, pop, 30, 70, 1.4)
      p.dot(main, 0, 0, 2)
      glint(p, light, 0, 0, 1)
    },
  },
  acidrain: {
    original: ['#141a38', '#d8f5ff', '#1c2a6a', '#4ad8e8', '#c8f23a'],
    alternate: ['#061616', '#eafffd', '#1c6e6e', '#ff5fae', '#ffcf5a'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(pop, 'M-6 -32L10 -6L-2 -6L8 32L-16 0L-2 0Z')
      p.stroke(ink, 2, 'M-6 -32L10 -6L-2 -6L8 32L-16 0L-2 0Z')
      for (const [x, y] of [[-20, 10], [18, -12], [-10, -24]]) p.dot(main, x, y, 3)
      p.dot(trim, 0, 0, 2)
      p.dot(light, -14, -20, 1.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = -4; i <= 4; i++) p.stroke(trim, 3, `M${i * 20} -210L${i * 20 - 12} 210`)
      p.at(0, -4, 1.3, mark)
      glint(p, light, 0, -190, 1.4)
      glint(p, pop, 0, 190, 1.2)
    },
  },
  blackbox: {
    original: ['#121115', '#efebe2', '#26242b', '#b4b0aa', '#ffffff'],
    alternate: ['#f3efe7', '#141317', '#dcd5c9', '#2b292d', '#0c0c0f'],
    panel: 'petal',
    mark(p, [, light, , trim, pop]) {
      p.stroke(pop, 2.6, 'M0 -34Q12 -22 0 -8Q-12 -22 0 -34Z')
      p.stroke(pop, 2.6, 'M0 -8Q8 8 0 34Q-8 8 0 -8Z')
      for (const side of [-1, 1]) p.ctx.save(), p.ctx.scale(side, 1),
        p.stroke(light, 2.4, 'M4 -6Q20 -22 28 -8Q30 4 18 2Q14 -6 20 -8'),
        p.stroke(light, 2.2, 'M4 6Q16 4 22 14Q20 24 12 20Q12 14 16 14'),
        p.dot(trim, 30, -20, 2), p.ctx.restore()
    },
    print(p, [ink, light, main, trim], mark) {
      deck(p, ink, main)
      p.stroke(light, 2.4, 'M-42 -190H42V190H-42Z')
      p.stroke(trim, 1.2, 'M-36 -184H36V184H-36Z')
      p.at(0, -112, 1, mark)
      p.at(0, 0, 1.15, mark)
      p.at(0, 112, 1, mark)
    },
  },
  acidrainnight: {
    original: ['#141a38', '#d8f5ff', '#1c2a6a', '#4ad8e8', '#c8f23a'],
    alternate: ['#021010', '#dcfffb', '#0e4e4e', '#ff6fb8', '#ffdb6a'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M0 -30Q24 2 0 26Q-24 2 0 -30Z')
      p.fill(light, 'M-6 -8Q-10 4 -2 12Q-8 0 -4 -10Z')
      ring(p, pop, 0, 4, 20, 2)
      p.dot(trim, 0, 4, 2)
      p.dot(ink, 0, -20, 1.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      dark(p, ink)
      for (let i = 0; i < 16; i++) p.dot(trim, (i % 2 ? -1 : 1) * (10 + (i % 8) * 5), -195 + i * 24, 3, 5)
      p.at(0, -4, 1.25, mark)
      p.dot(main, 0, 0, 2)
      glint(p, pop, 0, -190, 1.4)
      glint(p, light, 0, 190, 1.2)
    },
  },
} satisfies Partial<Record<BaseId, SkateArt>>
