import type { BaseId } from './outfits.ts'
import { BASE, INK, TAPE, THREAD, bow, crescent, heart, type Design, type Mark } from './thread.ts'

const scroll: Mark = p => {
  p.stroke(THREAD, 1.5, 'M-12 0Q-6 -10 0 0T12 0M0 0C-4 -5 4 -9 4 -3Q4 0 2 -2')
  p.dot(INK, -6, 1, 1.9, 2.6)
}

const ray: Mark = p => p.fill(THREAD, 'M-1.8 -7L0 -15L1.8 -7Z')
const sunburst: Mark = p => {
  for (let i = 0; i < 12; i++) p.at(0, 0, i % 2 ? 0.82 : 1, ray, i * Math.PI / 6)
  p.dot(TAPE, 0, 0, 6.4)
  p.dot(INK, 0, 0, 4.4)
}

const lobe: Mark = p => p.fill(INK, 'M0 -10C6 -10 9 -5 9 0C9 4 6 7 2 7C5 5 6 2 6 -1C6 -5 3 -8 0 -8Z')
const tomoe: Mark = p => {
  for (let i = 0; i < 3; i++) p.at(0, 0, 1, lobe, i * 2 * Math.PI / 3)
  p.stroke(TAPE, 1.6, 'M13 0A13 13 0 1 0 -13 0A13 13 0 1 0 13 0Z')
}
const foxfire: Mark = p => {
  p.fill(THREAD, 'M0 15C-7 10 -8 2 -3 -4C-4 0 -2 2 0 0C1 -4 -1 -9 3 -13C2 -7 6 -4 5 1C8 -2 9 -6 8 -10C11 -4 11 4 6 9C9 6 8 11 0 15Z')
  p.fill(INK, 'M0 12Q-4 8 0 3L1 7L5 2Q6 9 0 12Z')
}

const strap: Mark = p => {
  p.fill(INK, 'M-130 -9H130V9H-130Z')
  p.stroke(TAPE, 1.3, 'M-130 -7H130M-130 7H130')
}
const shuriken: Mark = p => {
  p.fill(THREAD, 'M0 -10L3 -3L10 0L3 3L0 10L-3 3L-10 0L-3 -3Z')
  p.dot(BASE, 0, 0, 2.3)
}

// Three offset triangles interlock; interrupt the lines where one passes under the next.
const knot: Mark = p => {
  p.stroke(INK, 2, 'M-8 0L0 -14L8 0ZM-14 11L-6 -3L2 11ZM-2 11L6 -3L14 11Z')
  p.stroke(BASE, 4, 'M-9 2L-6 -3L-3 2M3 11H-3M6 0H8L5 -5')
  p.stroke(TAPE, 1.7, 'M-9 2L-6 -3L-3 2M3 11H-3M6 0H8L5 -5')
}
const wing: Mark = p => {
  p.fill(THREAD, 'M0 0C6 -10 16 -12 22 -6C16 -4 11 -2 7 2Q16 1 21 9Q11 9 4 4Q10 12 8 18Q0 11 0 0Z')
  p.fill(THREAD, 'M0 0C-6 -10 -16 -12 -22 -6C-16 -4 -11 -2 -7 2Q-16 1 -21 9Q-11 9 -4 4Q-10 12 -8 18Q0 11 0 0Z')
  p.stroke(INK, 1.6, 'M0 0Q12 -14 22 -6M0 0Q-12 -14 -22 -6')
}

const scallop: Mark = p => {
  p.fill(TAPE, 'M-7 -4H7V0A7 6 0 0 1 -7 0Z')
  p.dot(INK, 0, 1, 1.5)
}
const pulse: Mark = p => p.stroke(TAPE, 1.85, 'M-21 0H-9L-6 -3L-3 1L1 -7L4 6L8 0H21')

const petal: Mark = p => p.fill(INK, 'M0 -2C-5 -5 -3 -11 0 -14C3 -11 5 -5 0 -2Z')
const edelweiss: Mark = p => {
  for (let i = 0; i < 8; i++) p.at(0, 0, i % 2 ? 0.81 : 1, petal, i * Math.PI / 4)
  p.dot(TAPE, 0, 0, 3.7)
  p.dot(THREAD, 0, 0, 1.4)
}
const ribbon: Mark = p => {
  p.band(THREAD, 2, 20)
  p.band(TAPE, 3, 1.6)
  p.band(TAPE, 19, 1.6)
  for (let x = -156; x <= 156; x += 26) {
    p.at(x, 12, 0.52, edelweiss)
    p.dot(TAPE, x + 13, 12, 1.9)
  }
}

const paw: Mark = p => {
  p.fill(THREAD, 'M-7 5C-6 1 -3 -2 0 -2C3 -2 6 1 7 5Q8 10 0 8Q-8 10 -7 5')
  for (const side of [-1, 1]) {
    p.dot(THREAD, side * 8, -4, 2.4, 3.1)
    p.dot(THREAD, side * 2.9, -8.2, 2.4, 3.6)
  }
}
const cable: Mark = p => {
  p.ctx.globalAlpha = 0.19
  p.stroke(INK, 1.7, 'M-4 -11C-4 -3 4 1 4 11M4 -11Q4 -6 1 -3M-1 3Q-4 6 -4 11')
}

export const fablePrints = {
  darkelf: {
    tBack: { original: [0x066457, 0xc4ffb0, 0x251845, 0xffcd55], alternate: [0x0d4b40, 0xfbf2c4, 0xd6973e, 0xffe49a] },
    briefs: {
      finish: 'embroidery', original: [0x1e1440, 0x22c488, 0x9a6d27, 0xe0b656], alternate: [0xe1ded6, 0x268a71, 0xb7832e, 0xeeae34],
      paint(p) {
        if (p.alt) {
          p.at(0, 60, 1.74, sunburst)
          p.at(-42, 61, 1.05, sunburst)
          p.at(42, 61, 1.05, sunburst)
        } else {
          p.dot(TAPE, 0, 60, 7.6)
          p.dot(INK, 0, 60, 5.6)
          p.at(-42, 61, 1.68, crescent)
          p.at(42, 61, 1.68, crescent, Math.PI)
        }
        for (let x = -156; x <= 156; x += 24) p.at(x, 13, 1, scroll)
        p.stroke(TAPE, 1.6, 'M-135 19Q-88 24 0 68Q88 24 135 19')
      },
    },
    vCut: {
      finish: 'metallic', edge: 'double', original: [0x30195c, 0x34d5a2, 0xe0b656, 0xffda70], alternate: [0xfff4df, 0x1e856c, 0xaf7024, 0xeeae34],
      paint(p) {
        if (p.alt) p.at(0, 41, 1.06, sunburst)
        else {
          p.dot(INK, 4, 39, 4.1)
          p.at(-1, 41, 1.16, crescent)
        }
        for (let x = -132; x <= 132; x += 24) p.at(x, 14, 1, scroll)
      },
    },
  },
  kitsune: {
    tBack: { original: [0x15385a, 0x53dbff, 0xec2838, 0xffe5ad], alternate: [0x782045, 0xe7b2ff, 0x20102c, 0xd69bff] },
    briefs: {
      finish: 'satin', original: [0xf6ebd3, 0x7e0c1c, 0xc4142a, 0x35b6ff], alternate: [0x1d1b1b, 0xdc9aff, 0xc4142a, 0xab35ff],
      paint(p) {
        p.at(0, 63, 1.8, tomoe)
        p.at(-42, 60, 1.2, foxfire, -0.2)
        p.at(42, 60, 1.2, foxfire, 0.2)
        p.band(TAPE, 5, 7)
        p.band(INK, 15, 2)
      },
    },
    vCut: {
      finish: 'satin', original: [0xb01128, 0xc4f6ff, 0xffdfaa, 0x259dff], alternate: [0x201626, 0xe6c4ff, 0xb92441, 0xaa54ff],
      paint(p) {
        p.band(TAPE, 8, 3)
        p.band(THREAD, 14, 1.6)
        p.at(-1, 41, 1.22, foxfire)
      },
    },
  },
  ninja: {
    tBack: { original: [0x6126ae, 0x26153d, 0xd493ff, 0x70f6ec], alternate: [0xaa1635, 0x300e1f, 0xf9eff1, 0xffb886] },
    briefs: {
      finish: 'sport', original: [0x15131f, 0x2c2450, 0x8a3ce0, 0xc28af6], alternate: [0xe4e6e7, 0x5a1a1f, 0xe03c4a, 0xff94a1],
      paint(p) {
        p.at(0, 60, 1, strap, 0.36)
        p.at(0, 60, 1, strap, -0.36)
        p.at(0, 60, 1.28, shuriken)
        for (let x = -150; x <= 150; x += 30) p.at(x, 14, 0.6, shuriken)
      },
    },
    vCut: {
      finish: 'cotton', edge: 'split', original: [0x15131f, 0x50418c, 0x8a3ce0, 0xae78e8], alternate: [0xe4e6e7, 0x5a1a1f, 0xe03c4a, 0xc8313f],
      paint(p) {
        p.at(0, 41, 1.36, shuriken, 0.22)
        p.stroke(TAPE, 4, 'M-100 15L80 5M-30 5L30 19')
      },
    },
  },
  valkyrie: {
    tBack: { original: [0x4873ad, 0xe6faff, 0x0f214a, 0xffd064], alternate: [0x2c2532, 0xff914c, 0xda853c, 0xffe2b0] },
    briefs: {
      finish: 'metallic', original: [0x142a5c, 0x5382d2, 0xe6bc58, 0xced6e2], alternate: [0x5c2c14, 0xe68758, 0x2c313a, 0xe68758],
      paint(p) {
        p.at(0, 57, 1.96, knot)
        p.at(-45, 60, 0.68, wing)
        p.at(45, 60, 0.68, wing)
        for (let x = -156; x <= 156; x += 26) p.at(x, 13, 0.64, knot)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'double', original: [0x142a5c, 0xced6e2, 0xb68d31, 0xf0cb64], alternate: [0x88431d, 0xffb476, 0x2c313a, 0x424354],
      paint(p) {
        p.at(0, 40, 0.89, wing)
        p.band(TAPE, 8, 7)
        for (let x = -150; x <= 150; x += 15) p.dot(INK, x, 11.5, 1.65)
      },
    },
  },
  maid: {
    tBack: { original: [0x504158, 0xf9f4ff, 0x171321, 0xd0bef6], alternate: [0x5b1939, 0xfff3e8, 0xf780ac, 0xffd9c8] },
    briefs: {
      finish: 'lace', original: [0x17151c, 0x494054, 0xf5f2ec, 0xb6b5ce], alternate: [0x6f2a41, 0xa44666, 0xf5f2ec, 0xf981a6],
      paint(p) {
        p.stroke(INK, 2, 'M-116 12Q-72 74 0 62Q72 74 116 12')
        p.at(0, 62, 1.85, bow)
        p.band(TAPE, 0, 14)
        for (let x = -154; x <= 154; x += 14) p.at(x, 16, 1, scallop)
      },
    },
    vCut: {
      finish: 'satin', edge: 'scalloped', original: [0x17151c, 0x443945, 0xf5f2ec, 0xb6b5ce], alternate: [0x983d5c, 0x6f2a41, 0xf5f2ec, 0xf981a6],
      paint(p) {
        p.at(0, 40, 1.2, bow)
        for (let x = -154; x <= 154; x += 14) p.at(x, 13, 1, scallop)
      },
    },
  },
  nurse: {
    tBack: { original: [0xf96c98, 0xfff6f9, 0xab123e, 0xffffff], alternate: [0x931742, 0xffc4d9, 0x24172c, 0xff7bb1] },
    briefs: {
      finish: 'cotton', original: [0xf8f4f5, 0xd9cbd2, 0xf58bb0, 0xd9487e], alternate: [0x1d1b1b, 0x665265, 0xf58bb0, 0xee6298],
      paint(p) {
        p.ctx.globalAlpha = 0.22
        for (let x = -168; x <= 168; x += 5) p.rect(INK, x, 0, 1, 208)
        p.ctx.globalAlpha = 1
        p.at(0, 60, 1.96, heart)
        p.at(-42, 60, 1.14, heart)
        p.at(42, 60, 1.14, heart)
        for (let x = -126; x <= 126; x += 42) p.at(x, 13, 1, pulse)
      },
    },
    vCut: {
      finish: 'cotton', edge: 'dotted', original: [0xffffff, 0xffedee, 0xda5282, 0xee85a7], alternate: [0x1d1b1b, 0x53213e, 0xf58bb0, 0xd9487e],
      paint(p) {
        p.at(0, 42, 1.38, heart)
        p.at(0, 42, 0.58, pulse)
        p.band(TAPE, 12, 2)
      },
    },
  },
  dirndl: {
    tBack: { original: [0x781d32, 0xfff7d2, 0x086442, 0xffc858], alternate: [0x1b305d, 0xffdcec, 0xd63a69, 0xffd360] },
    briefs: {
      finish: 'embroidery', original: [0x0f7a48, 0xfff3da, 0xe8b84a, 0x171420], alternate: [0xb82a5a, 0xbfe0f2, 0xe8b84a, 0x1c2850],
      paint(p) {
        ribbon(p)
        p.at(0, 59, 1.67, edelweiss)
        p.at(-36, 60, 0.8, edelweiss)
        p.at(36, 60, 0.8, edelweiss)
      },
    },
    vCut: {
      finish: 'embroidery', edge: 'double', original: [0x0a623b, 0xf8f4ec, 0xe8b84a, 0x171420], alternate: [0x9c1d48, 0xfce5ee, 0xe8b84a, 0x1c2850],
      paint(p) {
        p.band(THREAD, 8, 7)
        p.band(TAPE, 12, 2)
        p.at(0, 42, 1.12, edelweiss)
      },
    },
  },
  panda: {
    tBack: { original: [0x53201d, 0xffb165, 0xf6dbb4, 0xffebcc], alternate: [0xe6e3dc, 0x2d2632, 0x19161e, 0xa695ae] },
    briefs: {
      finish: 'cotton', original: [0xf5ead6, 0x8a3e20, 0xdcc6a0, 0x5c2812], alternate: [0xd8d8dc, 0x6e6e70, 0xb4b4b8, 0x323234],
      paint(p) {
        p.repeat(12, 22, cable, true)
        for (let x = -180; x < 180; x += 26) p.rect(INK, x, 0, 13, 19)
        p.band(TAPE, 19, 3)
        p.at(-21, 67, 1.43, paw, -0.29)
        p.at(18, 45, 1, paw, 0.32)
      },
    },
    vCut: {
      finish: 'cotton', original: [0x8a3e20, 0x5c2812, 0xf5ead6, 0xfff5e8], alternate: [0x323234, 0x161618, 0xd8d8dc, 0xb4b4b8],
      paint(p) {
        p.band(INK, 5, 12)
        for (let x = -168; x <= 168; x += 24) p.rect(TAPE, x - 6, 5, 12, 12)
        p.at(0, 41, 1.18, paw)
      },
    },
  },
} satisfies Partial<Record<BaseId, Design>>
