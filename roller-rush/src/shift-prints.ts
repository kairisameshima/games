import { BASE, INK, TAPE, THREAD, bow, crescent, heart, star, type Design, type Mark, type Pen } from './thread.ts'

/** Every new base id (and its After Dark twin, where the brief marks it) that gets a swappable fitted panel. */
export type ShiftId =
  | 'overtime' | 'overtimenight' | 'heatwave' | 'heatwavenight' | 'greasenight' | 'apresnight' | 'pilatesnight'
  | 'redeye' | 'redeyenight' | 'inkrush' | 'medusa' | 'medusanight' | 'ninetailsnight' | 'primevalnight'
  | 'potion' | 'potionnight' | 'jackpotnight' | 'solarflare' | 'blackout' | 'sugarcircuitnight' | 'miragenight' | 'acidrainnight'
  | 'blackbox'

function pinstripe(p: Pen, spacing = 16): void {
  for (let x = -176; x <= 176; x += spacing) p.rect(TAPE, x - 0.9, 0, 1.8, 208)
}

const key: Mark = p => {
  p.stroke(TAPE, 3, 'M-14 0H6')
  p.fill(TAPE, 'M6 -3H10V-6H14V-3H18V3H14V6H10V3H6Z')
  p.dot(TAPE, -14, 0, 7)
  p.dot(BASE, -14, 0, 3.2)
}

const sun: Mark = p => {
  for (let i = 0; i < 8; i++) p.at(0, 0, 1, q => q.fill(THREAD, 'M0 -9L2.2 -16L0 -19L-2.2 -16Z'), i * Math.PI / 4)
  p.dot(TAPE, 0, 0, 8)
  p.dot(INK, 0, 0, 6)
}
const hibiscus: Mark = p => {
  for (let i = 0; i < 5; i++) p.at(0, 0, 1, q => q.fill(TAPE, 'M0 -2C-7 -6 -6 -15 0 -17C6 -15 7 -6 0 -2Z'), i * 2 * Math.PI / 5)
  p.dot(THREAD, 0, 0, 3.2)
  p.stroke(INK, 1.4, 'M0 2V9')
}
const shades: Mark = p => {
  p.stroke(INK, 2.4, 'M-18 0A6.5 5.5 0 1 0 -5 0A6.5 5.5 0 1 0 -18 0')
  p.stroke(INK, 2.4, 'M5 0A6.5 5.5 0 1 0 18 0A6.5 5.5 0 1 0 5 0')
  p.stroke(INK, 2, 'M-5 -1Q0 -3 5 -1')
  p.stroke(INK, 1.6, 'M-24 -3L-18 0M24 -3L18 0')
}

const gearWing: Mark = p => {
  p.fill(TAPE, 'M-3 -14H3L4 -10L8 -9L11 -12L15 -8L12 -5L13 -1V1L12 5L15 8L11 12L8 9L4 10L3 14H-3L-4 10L-8 9L-11 12L-15 8L-12 5L-13 1V-1L-12 -5L-15 -8L-11 -12L-8 -9L-4 -10Z')
  p.dot(BASE, 0, 0, 5)
  p.fill(THREAD, 'M0 -2C8 -6 16 -4 18 2C12 1 7 3 4 6Q10 7 13 12Q4 11 0 6Z')
  p.fill(THREAD, 'M0 -2C-8 -6 -16 -4 -18 2C-12 1 -7 3 -4 6Q-10 7 -13 12Q-4 11 0 6Z')
}
const wrench: Mark = p => p.fill(TAPE, 'M-15 -15A6 6 0 1 0 -6 -6L2 2L-2 6L6 14L10 10L14 14L18 10L10 2L14 -2L6 -10A6 6 0 1 0 -15 -15Z')

const snowflake: Mark = p => {
  for (let i = 0; i < 6; i++) p.at(0, 0, 1, q => q.stroke(THREAD, 1.8, 'M0 0V-14M-4 -11L0 -14L4 -11M-3 -6L0 -9L3 -6'), i * Math.PI / 3)
}
const goggles: Mark = p => {
  p.fill(TAPE, 'M-20 -8Q0 -14 20 -8Q24 0 20 8Q0 14 -20 8Q-24 0 -20 -8Z')
  p.fill(THREAD, 'M-16 -6Q0 -10 16 -6Q19 0 16 6Q0 10 -16 6Q-19 0 -16 -6Z')
  p.stroke(INK, 1.5, 'M-9 -4Q0 -6 9 -4')
}

const wave: Mark = p => p.stroke(THREAD, 2, 'M-18 0Q-9 -8 0 0T18 0')
function waves(p: Pen, y: number, rows: number): void {
  for (let i = 0; i < rows; i++) p.stroke(THREAD, 1.8, `M-180 ${y + i * 11}Q-150 ${y + i * 11 - 8} -120 ${y + i * 11}T-60 ${y + i * 11}T0 ${y + i * 11}T60 ${y + i * 11}T120 ${y + i * 11}T180 ${y + i * 11}`)
}
const bun: Mark = p => {
  p.dot(TAPE, 0, 0, 9)
  p.stroke(INK, 1.4, 'M0 -6Q5 -4 4 2Q2 7 -3 5')
}

const wings: Mark = p => {
  p.fill(TAPE, 'M0 0C8 -3 20 -2 28 -10C24 -2 20 2 14 2Q22 3 28 9Q16 8 8 4Q14 10 12 16Q4 10 0 0Z')
  p.fill(TAPE, 'M0 0C-8 -3 -20 -2 -28 -10C-24 -2 -20 2 -14 2Q-22 3 -28 9Q-16 8 -8 4Q-14 10 -12 16Q-4 10 0 0Z')
  p.dot(THREAD, 0, 0, 3.4)
}
const scarf: Mark = p => p.stroke(THREAD, 3, 'M-20 4Q-8 -6 0 2Q10 10 20 -2')

const peony: Mark = p => {
  for (let i = 0; i < 6; i++) p.at(0, 0, 0.9, q => q.fill(THREAD, 'M0 -2Q-6 -9 -2 -15Q0 -18 2 -15Q6 -9 0 -2Z'), i * Math.PI / 3)
  for (let i = 0; i < 6; i++) p.at(0, 0, 0.55, q => q.fill(THREAD, 'M0 -2Q-5 -8 -1 -12Q0 -14 1 -12Q5 -8 0 -2Z'), i * Math.PI / 3 + Math.PI / 6)
  p.dot(INK, 0, 0, 2.6)
}
const swallow: Mark = p => {
  p.fill(THREAD, 'M0 0Q-14 -6 -22 2Q-12 0 -8 4Q-16 8 -20 14Q-8 12 -2 6Q-4 11 -8 16Q2 10 4 2Z')
  p.fill(THREAD, 'M0 0Q14 -6 22 2Q12 0 8 4Q16 8 20 14Q8 12 2 6Q4 11 8 16Q-2 10 -4 2Z')
}

const snakeCoil: Mark = p => {
  p.stroke(TAPE, 2.4, 'M-12 10Q-14 -4 0 -4Q14 -4 12 8Q10 16 0 12Q-8 9 -2 2')
  p.fill(TAPE, 'M-2 2Q2 -4 8 -2Q12 0 10 4Q6 8 0 6Q-4 4 -2 2Z')
  p.dot(BASE, 6, -1, 0.9)
}
function scales(p: Pen, y: number, rows: number, size = 13): void {
  for (let row = 0; row < rows; row++) for (let x = -180 + (row % 2 ? size / 2 : 0); x < 180; x += size)
    p.stroke(INK, 1.3, `M${x} ${y + row * size * 0.7}q${size / 2} ${size * 0.5} ${size} 0`)
}

const foxMask: Mark = p => {
  p.fill(TAPE, 'M-14 -14L-5 -8Q0 -10 5 -8L14 -14L12 -3Q16 6 0 13Q-16 6 -12 -3Z')
  p.fill(INK, 'M-11 -9L-7 -7L-10 -4ZM11 -9L7 -7L10 -4Z')
  p.stroke(BASE, 1.5, 'M-9 -1Q-5 -2 -3 2M9 -1Q5 -2 3 2')
}
const tailFan: Mark = p => {
  for (let i = -4; i <= 4; i++) p.at(0, 0, 1, q => q.fill(THREAD, 'M0 0Q-3 -10 0 -20Q3 -10 0 0Z'), i * 0.18)
  p.dot(TAPE, 0, 0, 3)
}

const rosette: Mark = p => {
  p.stroke(INK, 1.6, 'M-5 0A5 5 0 1 0 5 0A5 5 0 1 0 -5 0')
  p.dot(THREAD, 0, 0, 2.2)
}
const catBuckle: Mark = p => {
  p.dot(TAPE, 0, 0, 8)
  p.dot(BASE, 0, 0, 5.5)
  p.fill(THREAD, 'M-2 -5L2 -5L0 -1ZM-2 5L2 5L0 1ZM-5 -2L-5 2L-1 0ZM5 -2L5 2L1 0Z')
}

const flask: Mark = p => {
  p.fill(TAPE, 'M-3 -14H3V-6L10 8Q13 16 0 16Q-13 16 -10 8L-3 -6Z')
  p.fill(THREAD, 'M-7 7Q0 2 7 7Q9 11 0 12Q-9 11 -7 7Z')
  p.fill(INK, 'M0 -2C-4 -5 -3 -9 0 -8C3 -9 4 -5 0 -2Z')
  p.stroke(BASE, 1.3, 'M-3 -14H3')
}
function bubbles(p: Pen, y: number): void {
  for (let i = -3; i <= 3; i++) p.dot(THREAD, i * 9, y + Math.abs(i) * 4, 2.4 - Math.abs(i) * 0.2)
}

const cardSuits: Mark = p => {
  p.fill(THREAD, 'M-14 -4Q-18 -10 -14 -14Q-10 -10 -14 -4ZM-14 -4Q-14 2 -17 2Q-11 2 -14 -4Z')
  p.fill(THREAD, 'M14 -10Q18 -14 22 -10Q22 -4 14 2Q6 -4 6 -10Q10 -14 14 -10Z')
  p.fill(TAPE, 'M-14 6L-10 12L-14 18L-18 12Z')
  p.fill(TAPE, 'M14 10Q16 6 20 8Q22 11 18 12Q22 13 20 16Q16 18 14 14Q12 18 8 16Q6 13 10 12Q6 11 8 8Q12 6 14 10Z')
}

const sunFeather: Mark = p => {
  for (let i = 0; i < 10; i++) p.at(0, 0, 1, q => q.fill(TAPE, 'M0 -8Q-3 -14 0 -20Q3 -14 0 -8Z'), i * Math.PI / 5)
  p.dot(THREAD, 0, 0, 7)
  p.dot(INK, 0, 0, 5)
}

const eqBars: Mark = p => {
  for (const [i, h] of [6, 14, 20, 11, 17, 8].entries()) p.rect(THREAD, (i - 2.5) * 6, -h, 4, h)
}

const dpad: Mark = p => {
  p.fill(TAPE, 'M-3 -11H3V-4H10V2H3V9H-3V2H-10V-4H-3Z')
  p.dot(BASE, 0, 0, 1.5)
}

const coin: Mark = p => {
  p.dot(TAPE, 0, 0, 9)
  p.dot(BASE, 0, 0, 7)
  for (let i = 0; i < 8; i++) p.at(0, 0, 1, q => q.fill(THREAD, 'M0 -2L1.4 -6L0 -7L-1.4 -6Z'), i * Math.PI / 4)
}
const braidWave: Mark = p => p.stroke(THREAD, 2.2, 'M-16 0Q-8 8 0 0T16 0')

const bolt: Mark = p => p.fill(THREAD, 'M3 -18L-9 2H-1L-4 18L10 -4H2Z')
const droplet: Mark = p => p.fill(TAPE, 'M0 -14Q10 0 10 8A10 10 0 1 1 -10 8Q-10 0 0 -14Z')
function sheen(p: Pen, y: number, height: number): void {
  p.ctx.save()
  p.ctx.globalAlpha = 0.35
  for (let x = -200; x < 200; x += 18) p.stroke(THREAD, 4, `M${x} ${y}l40 ${height}`)
  p.ctx.restore()
}

/** Plain white cotton in both colourways. Its edges are a shade darker, or it would vanish against white skirts and stockings. */
const WHITE = { original: [0xf4f2ef, 0xe9e7e5, 0xcfced0, 0xf9f8f6], alternate: [0xf4f2ef, 0xe9e7e5, 0xcfced0, 0xf9f8f6] } as const
const plainCotton: Mark = () => {}

export const shiftPrints: Record<ShiftId, Design> = {
  overtime: {
    emblem: key,
    cheeky: { original: [0x3a1a28, 0x1f0d17, 0x6e1f2f, 0xc9a455], alternate: [0xf4ecdd, 0xdcc9a6, 0x15a493, 0x8a6a2e] },
    brazilian: { original: [0x1f0d17, 0x3a1a28, 0xc9a455, 0x6e1f2f], alternate: [0xdcc9a6, 0xf4ecdd, 0x8a6a2e, 0x15a493] },
    tBack: { original: [0x6e1f2f, 0x1f0d17, 0xc9a455, 0x3a1a28], alternate: [0x15a493, 0xf4ecdd, 0x8a6a2e, 0xdcc9a6] },
    briefs: {
      finish: 'cotton', original: [0x3a1a28, 0xc9a455, 0x6e1f2f, 0xf1ece0], alternate: [0xf4ecdd, 0x8a6a2e, 0x15a493, 0x132f39],
      paint(p) {
        pinstripe(p)
        p.band(TAPE, 0, 18)
        p.band(THREAD, 7, 1.4)
        p.at(0, 62, 1.3, key)
      },
    },
    vCut: {
      finish: 'satin', edge: 'dashed', original: [0x1f0d17, 0x6e1f2f, 0xc9a455, 0xf1ece0], alternate: [0xdcc9a6, 0x15a493, 0x8a6a2e, 0xf4ecdd],
      paint(p) {
        pinstripe(p, 14)
        p.band(INK, 7, 3)
        p.at(0, 40, 1, key)
      },
    },
  },
  overtimenight: {
    emblem: key,
    cheeky: { original: [0x1f0d17, 0x120609, 0x4a1420, 0xd9b35c], alternate: [0xf4ecdd, 0xdcc9a6, 0x3fe8cb, 0x8a6a2e] },
    brazilian: { original: [0x120609, 0x1f0d17, 0xd9b35c, 0x4a1420], alternate: [0xdcc9a6, 0xf4ecdd, 0x8a6a2e, 0x3fe8cb] },
    tBack: { original: [0x4a1420, 0x120609, 0xd9b35c, 0x1f0d17], alternate: [0x15a493, 0xf4ecdd, 0x8a6a2e, 0xdcc9a6] },
    briefs: {
      finish: 'velvet', original: [0x1f0d17, 0xd9b35c, 0x4a1420, 0xe6ddcb], alternate: [0xf4ecdd, 0x8a6a2e, 0x15a493, 0x0a1b21],
      paint(p) {
        pinstripe(p)
        p.band(TAPE, 0, 18)
        p.band(THREAD, 7, 1.6)
        p.at(0, 62, 1.3, key)
      },
    },
    vCut: {
      finish: 'satin', edge: 'dashed', original: [0x120609, 0xd9b35c, 0x4a1420, 0xe6ddcb], alternate: [0xdcc9a6, 0x3fe8cb, 0x8a6a2e, 0xf4ecdd],
      paint(p) {
        pinstripe(p, 14)
        p.band(INK, 7, 3)
        p.at(0, 40, 1, key)
      },
    },
  },
  heatwave: {
    emblem: hibiscus,
    cheeky: { original: [0x1f6e73, 0x123c3f, 0xe2763f, 0xf2ede6], alternate: [0xfff0bc, 0xf7d98a, 0xffb347, 0x713cae] },
    brazilian: { original: [0x123c3f, 0x1f6e73, 0xf2ede6, 0xe2763f], alternate: [0xf7d98a, 0xfff0bc, 0x713cae, 0xffb347] },
    tBack: { original: [0xe2763f, 0x123c3f, 0xf2ede6, 0x1f6e73], alternate: [0xffb347, 0xfff0bc, 0x713cae, 0xf7d98a] },
    briefs: {
      finish: 'cotton', original: [0x1f6e73, 0xf2ede6, 0xe2763f, 0x123c3f], alternate: [0xfff0bc, 0x713cae, 0xffb347, 0xf7d98a],
      paint(p) {
        p.band(TAPE, 0, 10)
        p.at(0, 60, 1.6, sun)
        for (const x of [-46, 46]) p.at(x, 56, 0.9, hibiscus, x * 0.02)
        p.at(0, 34, 0.9, shades)
      },
    },
    vCut: {
      finish: 'satin', edge: 'scalloped', original: [0x123c3f, 0xe2763f, 0xf2ede6, 0x1f6e73], alternate: [0x713cae, 0xffb347, 0xfff0bc, 0xf7d98a],
      paint(p) {
        p.band(TAPE, 8, 4)
        p.at(0, 38, 1.1, hibiscus)
      },
    },
  },
  heatwavenight: {
    emblem: hibiscus,
    cheeky: { original: [0xffffff, 0xf2e6c8, 0xd9a847, 0x1f6e73], alternate: [0xffffff, 0xffe9a8, 0xd4a637, 0xff83ae] },
    brazilian: { original: [0xf2e6c8, 0xffffff, 0x1f6e73, 0xd9a847], alternate: [0xffe9a8, 0xffffff, 0xff83ae, 0xd4a637] },
    tBack: { original: [0xd9a847, 0xf2e6c8, 0x1f6e73, 0xffffff], alternate: [0xd4a637, 0xffe9a8, 0xff83ae, 0xffffff] },
    briefs: {
      finish: 'satin', original: [0xffffff, 0x1f6e73, 0xd9a847, 0xf2e6c8], alternate: [0xffffff, 0xff83ae, 0xd4a637, 0xffe9a8],
      paint(p) {
        p.band(TAPE, 0, 10)
        p.at(0, 60, 1.6, sun)
        for (const x of [-46, 46]) p.at(x, 56, 0.9, hibiscus, x * 0.02)
        p.at(0, 34, 0.9, shades)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'scalloped', original: [0x1f6e73, 0xd9a847, 0xffffff, 0xf2e6c8], alternate: [0xff83ae, 0xd4a637, 0xffffff, 0xffe9a8],
      paint(p) {
        p.band(TAPE, 8, 4)
        p.at(0, 38, 1.1, hibiscus)
      },
    },
  },
  greasenight: {
    emblem: gearWing,
    cheeky: { original: [0x2b3350, 0x1c2238, 0xd4a93c, 0xefe9df], alternate: [0xf3ead9, 0xd7c6a2, 0xcb5f6f, 0x8a6a2e] },
    brazilian: { original: [0x1c2238, 0x2b3350, 0xefe9df, 0xd4a93c], alternate: [0xd7c6a2, 0xf3ead9, 0x8a6a2e, 0xcb5f6f] },
    tBack: { original: [0xd4a93c, 0x1c2238, 0xefe9df, 0x2b3350], alternate: [0xcb5f6f, 0xf3ead9, 0x8a6a2e, 0xd7c6a2] },
    briefs: {
      finish: 'cotton', original: [0x2b3350, 0xefe9df, 0xd4a93c, 0x1c2238], alternate: [0xf3ead9, 0x8a6a2e, 0xcb5f6f, 0x423464],
      paint(p) {
        p.band(TAPE, 0, 12)
        p.band(INK, 10, 4)
        p.at(0, 62, 1.5, gearWing)
        p.at(-40, 20, 0.7, wrench, -0.4)
      },
    },
    vCut: {
      finish: 'cotton', edge: 'dashed', original: [0x1c2238, 0xd4a93c, 0xefe9df, 0x2b3350], alternate: [0xd7c6a2, 0xcb5f6f, 0x8a6a2e, 0xf3ead9],
      paint(p) {
        p.band(TAPE, 8, 6)
        p.at(0, 39, 1, gearWing)
      },
    },
  },
  apresnight: {
    emblem: snowflake,
    cheeky: { original: [0xa8c8e8, 0x6f97c4, 0xf5f8fa, 0xe0a0c0], alternate: [0xffffff, 0xe9edf5, 0x8760e0, 0x65f4d5] },
    brazilian: { original: [0x6f97c4, 0xa8c8e8, 0xe0a0c0, 0xf5f8fa], alternate: [0xe9edf5, 0xffffff, 0x65f4d5, 0x8760e0] },
    tBack: { original: [0xf5f8fa, 0x6f97c4, 0xe0a0c0, 0xa8c8e8], alternate: [0x8760e0, 0xffffff, 0x65f4d5, 0xe9edf5] },
    briefs: {
      finish: 'embroidery', original: [0xa8c8e8, 0xe0a0c0, 0xf5f8fa, 0xffffff], alternate: [0xffffff, 0x8760e0, 0x65f4d5, 0xe9edf5],
      paint(p) {
        for (let y = 6; y < 100; y += 16) p.band(TAPE, y, 7)
        p.at(0, 60, 1.5, goggles)
        p.at(-50, 20, 0.6, snowflake)
        p.at(50, 20, 0.6, snowflake)
      },
    },
    vCut: {
      finish: 'embroidery', edge: 'double', original: [0x6f97c4, 0xf5f8fa, 0xe0a0c0, 0xffffff], alternate: [0xe9edf5, 0x65f4d5, 0x8760e0, 0xffffff],
      paint(p) {
        for (let y = 6; y < 40; y += 11) p.band(TAPE, y, 5)
        p.at(0, 44, 0.9, snowflake)
      },
    },
  },
  pilatesnight: {
    emblem: wave,
    cheeky: { original: [0x2e1f35, 0x1c1320, 0x6b7a5e, 0xe8e2cf], alternate: [0x16434a, 0x0c2529, 0x4fc9c2, 0xffe4b4] },
    brazilian: { original: [0x1c1320, 0x2e1f35, 0xe8e2cf, 0x6b7a5e], alternate: [0x0c2529, 0x16434a, 0xffe4b4, 0x4fc9c2] },
    tBack: { original: [0x6b7a5e, 0x1c1320, 0xe8e2cf, 0x2e1f35], alternate: [0x4fc9c2, 0x0c2529, 0xffe4b4, 0x16434a] },
    briefs: {
      finish: 'satin', original: [0x2e1f35, 0x6b7a5e, 0xe8e2cf, 0x1c1320], alternate: [0x16434a, 0x4fc9c2, 0xffe4b4, 0x0c2529],
      paint(p) {
        waves(p, 20, 4)
        p.band(TAPE, 0, 8)
        p.at(0, 70, 1.3, bun)
      },
    },
    vCut: {
      finish: 'satin', edge: 'scalloped', original: [0x1c1320, 0xe8e2cf, 0x6b7a5e, 0x2e1f35], alternate: [0x0c2529, 0xffe4b4, 0x4fc9c2, 0x16434a],
      paint(p) {
        waves(p, 10, 2)
        p.at(0, 42, 0.9, bun)
      },
    },
  },
  redeye: {
    emblem: wings,
    cheeky: { original: [0x5c1626, 0x350d16, 0xc9a455, 0xd9b35c], alternate: [0xf6edd9, 0xdfc9a0, 0x226eba, 0x8a6a2e] },
    brazilian: { original: [0x350d16, 0x5c1626, 0xd9b35c, 0xc9a455], alternate: [0xdfc9a0, 0xf6edd9, 0x8a6a2e, 0x226eba] },
    tBack: { original: [0xc9a455, 0x350d16, 0xd9b35c, 0x5c1626], alternate: [0x226eba, 0xf6edd9, 0x8a6a2e, 0xdfc9a0] },
    briefs: {
      finish: 'satin', original: [0x5c1626, 0xd9b35c, 0xc9a455, 0xefe6da], alternate: [0xf6edd9, 0x8a6a2e, 0x226eba, 0x102850],
      paint(p) {
        p.band(TAPE, 0, 10)
        p.at(0, 60, 1.6, wings)
        p.at(0, 30, 1, scarf)
      },
    },
    vCut: {
      finish: 'satin', edge: 'double', original: [0x350d16, 0xc9a455, 0xd9b35c, 0xefe6da], alternate: [0xdfc9a0, 0x226eba, 0x8a6a2e, 0xf6edd9],
      paint(p) {
        p.band(TAPE, 8, 3)
        p.at(0, 40, 1.05, wings)
      },
    },
  },
  redeyenight: {
    emblem: wings,
    cheeky: { original: [0x3a0e18, 0x200810, 0xd9b35c, 0xc9a455], alternate: [0xf6edd9, 0xdfc9a0, 0x4a98f0, 0x8a6a2e] },
    brazilian: { original: [0x200810, 0x3a0e18, 0xc9a455, 0xd9b35c], alternate: [0xdfc9a0, 0xf6edd9, 0x8a6a2e, 0x4a98f0] },
    tBack: { original: [0xd9b35c, 0x200810, 0xc9a455, 0x3a0e18], alternate: [0x4a98f0, 0xf6edd9, 0x8a6a2e, 0xdfc9a0] },
    briefs: {
      finish: 'metallic', original: [0x3a0e18, 0xc9a455, 0xd9b35c, 0xe6ddcb], alternate: [0xf6edd9, 0x8a6a2e, 0x4a98f0, 0x0a1c38],
      paint(p) {
        p.band(TAPE, 0, 10)
        p.at(0, 60, 1.6, wings)
        p.at(0, 30, 1, scarf)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'double', original: [0x200810, 0xd9b35c, 0xc9a455, 0xe6ddcb], alternate: [0xdfc9a0, 0x4a98f0, 0x8a6a2e, 0xf6edd9],
      paint(p) {
        p.band(TAPE, 8, 3)
        p.at(0, 40, 1.05, wings)
      },
    },
  },
  inkrush: {
    emblem: peony,
    cheeky: { original: [0x1e1822, 0x100d14, 0xa4273a, 0xe8e2d8], alternate: [0xf2ecdc, 0xd9cda4, 0xbf79e9, 0x56ebc1] },
    brazilian: { original: [0x100d14, 0x1e1822, 0xe8e2d8, 0xa4273a], alternate: [0xd9cda4, 0xf2ecdc, 0x56ebc1, 0xbf79e9] },
    tBack: { original: [0xa4273a, 0x100d14, 0xe8e2d8, 0x1e1822], alternate: [0xbf79e9, 0xf2ecdc, 0x56ebc1, 0xd9cda4] },
    briefs: {
      finish: 'cotton', original: [0x1e1822, 0xe8e2d8, 0xa4273a, 0x100d14], alternate: [0xf2ecdc, 0xbf79e9, 0x56ebc1, 0xd9cda4],
      paint(p) {
        p.band(INK, 0, 24)
        p.at(-40, 60, 1, peony)
        p.at(40, 54, 0.8, swallow)
        p.at(0, 30, 0.6, swallow, Math.PI)
      },
    },
    vCut: {
      finish: 'lace', edge: 'dashed', original: [0x100d14, 0xa4273a, 0xe8e2d8, 0x1e1822], alternate: [0xd9cda4, 0x56ebc1, 0xbf79e9, 0xf2ecdc],
      paint(p) {
        p.at(0, 40, 1.05, peony)
        p.at(-30, 20, 0.5, swallow)
      },
    },
  },
  medusa: {
    emblem: snakeCoil,
    cheeky: { original: [0x2e4a3a, 0x16281f, 0xc9a455, 0x8fcbb5], alternate: [0xf3ecee, 0xd9cfd4, 0xb1387d, 0xf7c776] },
    brazilian: { original: [0x16281f, 0x2e4a3a, 0x8fcbb5, 0xc9a455], alternate: [0xd9cfd4, 0xf3ecee, 0xf7c776, 0xb1387d] },
    tBack: { original: [0xc9a455, 0x16281f, 0x8fcbb5, 0x2e4a3a], alternate: [0xb1387d, 0xf3ecee, 0xf7c776, 0xd9cfd4] },
    briefs: {
      finish: 'metallic', original: [0x2e4a3a, 0x8fcbb5, 0xc9a455, 0x16281f], alternate: [0xf3ecee, 0xb1387d, 0xf7c776, 0xd9cfd4],
      paint(p) {
        scales(p, 2, 6)
        p.band(TAPE, 0, 6)
        p.at(0, 62, 1.5, snakeCoil)
      },
    },
    vCut: {
      finish: 'satin', edge: 'scalloped', original: [0x16281f, 0xc9a455, 0x8fcbb5, 0x2e4a3a], alternate: [0xd9cfd4, 0xf7c776, 0xb1387d, 0xf3ecee],
      paint(p) {
        scales(p, 4, 2)
        p.at(0, 40, 1, snakeCoil)
      },
    },
  },
  medusanight: {
    emblem: snakeCoil,
    cheeky: { original: [0x162a1f, 0x0c1a12, 0xd9b35c, 0x5fae96], alternate: [0xf3ecee, 0xd9cfd4, 0xc14d8f, 0x8a6a2e] },
    brazilian: { original: [0x0c1a12, 0x162a1f, 0x5fae96, 0xd9b35c], alternate: [0xd9cfd4, 0xf3ecee, 0x8a6a2e, 0xc14d8f] },
    tBack: { original: [0xd9b35c, 0x0c1a12, 0x5fae96, 0x162a1f], alternate: [0xc14d8f, 0xf3ecee, 0x8a6a2e, 0xd9cfd4] },
    briefs: {
      finish: 'metallic', original: [0x162a1f, 0x5fae96, 0xd9b35c, 0x0c1a12], alternate: [0xf3ecee, 0xc14d8f, 0x8a6a2e, 0xd9cfd4],
      paint(p) {
        scales(p, 2, 6)
        p.band(TAPE, 0, 6)
        p.at(0, 62, 1.5, snakeCoil)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'scalloped', original: [0x0c1a12, 0xd9b35c, 0x5fae96, 0x162a1f], alternate: [0xd9cfd4, 0x8a6a2e, 0xc14d8f, 0xf3ecee],
      paint(p) {
        scales(p, 4, 2)
        p.at(0, 40, 1, snakeCoil)
      },
    },
  },
  ninetailsnight: {
    emblem: foxMask,
    cheeky: { original: [0x7a1420, 0x4a0c14, 0xc9a455, 0xf1ece0], alternate: [0xe9edf0, 0xc9d1da, 0x208fd0, 0x9ef4ea] },
    brazilian: { original: [0x4a0c14, 0x7a1420, 0xf1ece0, 0xc9a455], alternate: [0xc9d1da, 0xe9edf0, 0x9ef4ea, 0x208fd0] },
    tBack: { original: [0xc9a455, 0x4a0c14, 0xf1ece0, 0x7a1420], alternate: [0x208fd0, 0xe9edf0, 0x9ef4ea, 0xc9d1da] },
    briefs: {
      finish: 'satin', original: [0x7a1420, 0xf1ece0, 0xc9a455, 0xe6ddcb], alternate: [0xe9edf0, 0x208fd0, 0x9ef4ea, 0xc9d1da],
      paint(p) {
        p.band(TAPE, 0, 10)
        p.at(0, 60, 1.6, foxMask)
        p.at(-44, 46, 0.9, tailFan, -0.3)
        p.at(44, 46, 0.9, tailFan, 0.3)
      },
    },
    vCut: {
      finish: 'satin', edge: 'double', original: [0x4a0c14, 0xc9a455, 0xf1ece0, 0x7a1420], alternate: [0xc9d1da, 0x9ef4ea, 0x208fd0, 0xe9edf0],
      paint(p) {
        p.band(TAPE, 8, 4)
        p.at(0, 40, 1, foxMask)
      },
    },
  },
  primevalnight: {
    emblem: rosette,
    cheeky: { original: [0x5a6a3a, 0x2c3a1f, 0x8a6a3a, 0x7a4a2a], alternate: [0xe9dcc3, 0xccb98f, 0x8e4a9c, 0xffaf59] },
    brazilian: { original: [0x2c3a1f, 0x5a6a3a, 0x7a4a2a, 0x8a6a3a], alternate: [0xccb98f, 0xe9dcc3, 0xffaf59, 0x8e4a9c] },
    tBack: { original: [0x8a6a3a, 0x2c3a1f, 0x7a4a2a, 0x5a6a3a], alternate: [0x8e4a9c, 0xe9dcc3, 0xffaf59, 0xccb98f] },
    briefs: {
      finish: 'cotton', original: [0x5a6a3a, 0x7a4a2a, 0x8a6a3a, 0x2c3a1f], alternate: [0xe9dcc3, 0x8e4a9c, 0xffaf59, 0xccb98f],
      paint(p) {
        p.repeat(26, 24, rosette, true)
        p.band(TAPE, 0, 10)
        p.at(0, 60, 1.1, catBuckle)
      },
    },
    vCut: {
      finish: 'embroidery', edge: 'split', original: [0x2c3a1f, 0x8a6a3a, 0x7a4a2a, 0x5a6a3a], alternate: [0xccb98f, 0xffaf59, 0x8e4a9c, 0xe9dcc3],
      paint(p) {
        p.repeat(22, 20, rosette, true)
        p.at(0, 40, 0.9, catBuckle)
      },
    },
  },
  potion: {
    emblem: flask,
    cheeky: { original: [0x3a1f3a, 0x200f22, 0xc45a7a, 0xf0c7d6], alternate: [0xf0f0ec, 0xd4d6cc, 0x08afac, 0xcfee77] },
    brazilian: { original: [0x200f22, 0x3a1f3a, 0xf0c7d6, 0xc45a7a], alternate: [0xd4d6cc, 0xf0f0ec, 0xcfee77, 0x08afac] },
    tBack: { original: [0xc45a7a, 0x200f22, 0xf0c7d6, 0x3a1f3a], alternate: [0x08afac, 0xf0f0ec, 0xcfee77, 0xd4d6cc] },
    briefs: {
      finish: 'satin', original: [0x3a1f3a, 0xf0c7d6, 0xc45a7a, 0x200f22], alternate: [0xf0f0ec, 0x08afac, 0xcfee77, 0xd4d6cc],
      paint(p) {
        p.band(TAPE, 0, 9)
        bubbles(p, 20)
        p.at(0, 62, 1.5, flask)
      },
    },
    vCut: {
      finish: 'lace', edge: 'scalloped', original: [0x200f22, 0xc45a7a, 0xf0c7d6, 0x3a1f3a], alternate: [0xd4d6cc, 0xcfee77, 0x08afac, 0xf0f0ec],
      paint(p) {
        bubbles(p, 12)
        p.at(0, 42, 1, flask)
      },
    },
  },
  potionnight: {
    emblem: flask,
    cheeky: { original: [0x200f22, 0x120713, 0x9c3a5c, 0xe8a6bc], alternate: [0xf0f0ec, 0xd4d6cc, 0x3fd6d2, 0xcfee77] },
    brazilian: { original: [0x120713, 0x200f22, 0xe8a6bc, 0x9c3a5c], alternate: [0xd4d6cc, 0xf0f0ec, 0xcfee77, 0x3fd6d2] },
    tBack: { original: [0x9c3a5c, 0x120713, 0xe8a6bc, 0x200f22], alternate: [0x3fd6d2, 0xf0f0ec, 0xcfee77, 0xd4d6cc] },
    briefs: {
      finish: 'metallic', original: [0x200f22, 0xe8a6bc, 0x9c3a5c, 0x120713], alternate: [0xf0f0ec, 0x3fd6d2, 0xcfee77, 0xd4d6cc],
      paint(p) {
        p.band(TAPE, 0, 9)
        bubbles(p, 20)
        p.at(0, 62, 1.5, flask)
      },
    },
    vCut: {
      finish: 'lace', edge: 'scalloped', original: [0x120713, 0x9c3a5c, 0xe8a6bc, 0x200f22], alternate: [0xd4d6cc, 0xcfee77, 0x3fd6d2, 0xf0f0ec],
      paint(p) {
        bubbles(p, 12)
        p.at(0, 42, 1, flask)
      },
    },
  },
  jackpotnight: {
    emblem: cardSuits,
    cheeky: { original: [0x1c1620, 0x100c12, 0x8a1a2a, 0xece6e0], alternate: [0xfbf2df, 0xe6d5a6, 0x098865, 0xf9c765] },
    brazilian: { original: [0x100c12, 0x1c1620, 0xece6e0, 0x8a1a2a], alternate: [0xe6d5a6, 0xfbf2df, 0xf9c765, 0x098865] },
    tBack: { original: [0x8a1a2a, 0x100c12, 0xece6e0, 0x1c1620], alternate: [0x098865, 0xfbf2df, 0xf9c765, 0xe6d5a6] },
    briefs: {
      finish: 'satin', original: [0x1c1620, 0xece6e0, 0x8a1a2a, 0x100c12], alternate: [0xfbf2df, 0x098865, 0xf9c765, 0xe6d5a6],
      paint(p) {
        p.band(TAPE, 0, 9)
        p.at(0, 60, 1.5, cardSuits)
        p.at(0, 34, 0.9, bow)
      },
    },
    vCut: {
      finish: 'satin', edge: 'double', original: [0x100c12, 0x8a1a2a, 0xece6e0, 0x1c1620], alternate: [0xe6d5a6, 0xf9c765, 0x098865, 0xfbf2df],
      paint(p) {
        p.band(TAPE, 8, 4)
        p.at(0, 40, 1, cardSuits)
      },
    },
  },
  solarflare: {
    emblem: sunFeather,
    cheeky: { original: [0x1a7a8a, 0x0f4852, 0xe0822a, 0xf4c868], alternate: [0xfff0c2, 0xf0d685, 0xf74799, 0x4aefff] },
    brazilian: { original: [0x0f4852, 0x1a7a8a, 0xf4c868, 0xe0822a], alternate: [0xf0d685, 0xfff0c2, 0x4aefff, 0xf74799] },
    tBack: { original: [0xe0822a, 0x0f4852, 0xf4c868, 0x1a7a8a], alternate: [0xf74799, 0xfff0c2, 0x4aefff, 0xf0d685] },
    briefs: {
      finish: 'sport', original: [0x1a7a8a, 0xf4c868, 0xe0822a, 0x0f4852], alternate: [0xfff0c2, 0xf74799, 0x4aefff, 0xf0d685],
      paint(p) {
        p.band(TAPE, 0, 10)
        p.at(0, 60, 1.6, sunFeather)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'scalloped', original: [0x0f4852, 0xe0822a, 0xf4c868, 0x1a7a8a], alternate: [0xf0d685, 0x4aefff, 0xf74799, 0xfff0c2],
      paint(p) {
        p.band(TAPE, 8, 4)
        p.at(0, 40, 1, sunFeather)
      },
    },
  },
  blackout: {
    emblem: eqBars,
    cheeky: { original: [0x17121c, 0x0c090e, 0x8a1a2a, 0x2b2432], alternate: [0xdfe3ea, 0xb9c0cc, 0x40f0ff, 0x8373ef] },
    brazilian: { original: [0x0c090e, 0x17121c, 0x2b2432, 0x8a1a2a], alternate: [0xb9c0cc, 0xdfe3ea, 0x8373ef, 0x40f0ff] },
    tBack: { original: [0x8a1a2a, 0x0c090e, 0x2b2432, 0x17121c], alternate: [0x40f0ff, 0xdfe3ea, 0x8373ef, 0xb9c0cc] },
    briefs: {
      finish: 'sport', original: [0x17121c, 0x2b2432, 0x8a1a2a, 0x0c090e], alternate: [0xdfe3ea, 0x40f0ff, 0x8373ef, 0xb9c0cc],
      paint(p) {
        p.band(TAPE, 0, 9)
        p.at(0, 60, 1.6, eqBars)
        p.at(0, 30, 0.7, crescent, Math.PI)
      },
    },
    vCut: {
      finish: 'sport', edge: 'split', original: [0x0c090e, 0x8a1a2a, 0x2b2432, 0x17121c], alternate: [0xb9c0cc, 0x8373ef, 0x40f0ff, 0xdfe3ea],
      paint(p) {
        p.band(TAPE, 8, 3)
        p.at(0, 40, 1, eqBars)
      },
    },
  },
  sugarcircuitnight: {
    emblem: heart,
    cheeky: { original: [0xe8699c, 0x8a2f5c, 0x6a9ad8, 0xffc3dc], alternate: [0xfbf2e6, 0xe9d6c3, 0xffb368, 0xaeff75] },
    brazilian: { original: [0x8a2f5c, 0xe8699c, 0xffc3dc, 0x6a9ad8], alternate: [0xe9d6c3, 0xfbf2e6, 0xaeff75, 0xffb368] },
    tBack: { original: [0x6a9ad8, 0x8a2f5c, 0xffc3dc, 0xe8699c], alternate: [0xffb368, 0xfbf2e6, 0xaeff75, 0xe9d6c3] },
    briefs: {
      finish: 'cotton', original: [0xe8699c, 0xffc3dc, 0x6a9ad8, 0x8a2f5c], alternate: [0xfbf2e6, 0xffb368, 0xaeff75, 0xe9d6c3],
      paint(p) {
        p.band(TAPE, 0, 9)
        p.at(-40, 58, 1, heart)
        p.at(40, 58, 1, heart)
        p.at(0, 30, 0.9, dpad)
        p.at(0, 70, 0.6, star)
      },
    },
    vCut: {
      finish: 'lace', edge: 'scalloped', original: [0x8a2f5c, 0x6a9ad8, 0xffc3dc, 0xe8699c], alternate: [0xe9d6c3, 0xaeff75, 0xffb368, 0xfbf2e6],
      paint(p) {
        p.at(0, 40, 1.1, heart)
        p.at(0, 22, 0.5, dpad)
      },
    },
  },
  miragenight: {
    emblem: coin,
    cheeky: { original: [0xc9a876, 0x8a6a4a, 0x9a5a3a, 0x6a4a30], alternate: [0xf4ecdd, 0xdccba4, 0x7558bd, 0xfea86c] },
    brazilian: { original: [0x8a6a4a, 0xc9a876, 0x6a4a30, 0x9a5a3a], alternate: [0xdccba4, 0xf4ecdd, 0xfea86c, 0x7558bd] },
    tBack: { original: [0x9a5a3a, 0x8a6a4a, 0x6a4a30, 0xc9a876], alternate: [0x7558bd, 0xf4ecdd, 0xfea86c, 0xdccba4] },
    briefs: {
      finish: 'embroidery', original: [0xc9a876, 0x6a4a30, 0x9a5a3a, 0x8a6a4a], alternate: [0xf4ecdd, 0x7558bd, 0xfea86c, 0xdccba4],
      paint(p) {
        p.band(TAPE, 0, 10)
        p.at(0, 62, 1.5, coin)
        p.at(-44, 26, 0.8, braidWave)
        p.at(44, 26, 0.8, braidWave)
        p.at(0, 34, 0.9, goggles)
      },
    },
    vCut: {
      finish: 'lace', edge: 'dotted', original: [0x8a6a4a, 0x9a5a3a, 0x6a4a30, 0xc9a876], alternate: [0xdccba4, 0xfea86c, 0x7558bd, 0xf4ecdd],
      paint(p) {
        p.at(0, 40, 1, coin)
        p.at(0, 20, 0.7, braidWave)
      },
    },
  },
  acidrainnight: {
    emblem: bolt,
    cheeky: { original: [0x2a7a8a, 0x163f47, 0x9ad83a, 0x6fc23a], alternate: [0xdcf2f0, 0xb6dedb, 0xff3da4, 0xffb539] },
    brazilian: { original: [0x163f47, 0x2a7a8a, 0x6fc23a, 0x9ad83a], alternate: [0xb6dedb, 0xdcf2f0, 0xffb539, 0xff3da4] },
    tBack: { original: [0x9ad83a, 0x163f47, 0x6fc23a, 0x2a7a8a], alternate: [0xff3da4, 0xdcf2f0, 0xffb539, 0xb6dedb] },
    briefs: {
      finish: 'sport', original: [0x2a7a8a, 0x6fc23a, 0x9ad83a, 0x163f47], alternate: [0xdcf2f0, 0xff3da4, 0xffb539, 0xb6dedb],
      paint(p) {
        sheen(p, 0, 90)
        p.band(TAPE, 0, 9)
        p.at(0, 60, 1.5, bolt)
        for (const x of [-46, 46]) p.at(x, 40, 0.8, droplet)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'double', original: [0x163f47, 0x9ad83a, 0x6fc23a, 0x2a7a8a], alternate: [0xb6dedb, 0xffb539, 0xff3da4, 0xdcf2f0],
      paint(p) {
        sheen(p, 0, 40)
        p.at(0, 40, 1, bolt)
      },
    },
  },
  blackbox: {
    emblem: plainCotton,
    cheeky: WHITE,
    brazilian: WHITE,
    tBack: WHITE,
    briefs: { ...WHITE, finish: 'cotton', paint: plainCotton },
    vCut: { ...WHITE, finish: 'cotton', paint: plainCotton },
  },
} satisfies Record<ShiftId, Design>
