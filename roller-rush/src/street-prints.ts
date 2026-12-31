import type { BaseId } from './outfits.ts'
import { BASE, INK, TAPE, THREAD, bow, gingham, star, type Design, type Mark } from './thread.ts'

const wing: Mark = p => {
  p.fill(THREAD, 'M-15 -6H15L12 -2H5L11 0L8 3H3L0 8L-3 3H-8L-11 0L-5 -2H-12Z')
  p.dot(TAPE, 0, -2, 6)
  p.at(0, -2, 0.45, star)
}

const blossom: Mark = p => {
  for (let i = 0; i < 5; i++) p.at(0, 0, 1, q => {
    q.fill(THREAD, 'M0 0C-5 -3 -6 -10 -1.6 -11L0 -9L1.6 -11C6 -10 5 -3 0 0')
    q.stroke(INK, 1.2, 'M0 0L-0.6 -5')
  }, i * 2 * Math.PI / 5)
  p.dot(TAPE, 0, 0, 2.3)
}

const ball: Mark = p => {
  p.dot(THREAD, 0, 0, 10)
  p.stroke(BASE, 1.75, 'M-6 -7.5Q2 -4 -8 5M6 7.5Q-2 4 8 -5')
}

const pearl: Mark = p => {
  p.dot(THREAD, 0, 0, 6.5)
  p.stroke(TAPE, 1.35, 'M-4 0Q-4 -3 -1 -4')
}

const flame: Mark = p => {
  p.fill(TAPE, 'M-1 13C-16 10 -12 -2 -9 -8Q-9 -2 -5 -1C-9 -11 4 -10 -1 -23C11 -15 1 -8 6 -5Q10 -7 9 -12C17 2 9 13 -1 13')
  p.fill(INK, 'M0 11Q-11 8 -7 0L-3 3Q-4 -4 2 -11Q0 -2 6 2L8 -3Q11 9 0 11')
  p.fill(THREAD, 'M0 10Q-5 7 0 1Q6 7 0 10')
}

const poodle: Mark = p => {
  p.stroke(THREAD, 1.8, 'M-7 -1Q-12 1 -14 -8M-6 0L-8 10M6 0V10M-4 0L-2 8M6 0L12 4L12 7')
  p.stroke(THREAD, 4, 'M-6 0L6 -1L9 -10H14')
  p.dot(THREAD, -14, -8, 3.5)
  p.dot(THREAD, 5, -1, 5)
  p.dot(THREAD, 9, -11, 4)
  p.dot(THREAD, 5, -10, 2.2, 3.6)
  p.dot(THREAD, -6, 0, 3.5)
  for (const x of [-8, -2, 6, 12]) p.dot(THREAD, x, x === 12 ? 7 : x === -2 ? 8 : 10, 2.2)
  p.stroke(TAPE, 1.65, 'M5 -7L10 -5')
  p.dot(BASE, 10, -11, 0.95)
}

const smile: Mark = p => {
  p.at(0, 0, 1.5, star)
  p.dot(TAPE, -3.3, -1.7, 1.2, 1.8)
  p.dot(TAPE, 3.3, -1.7, 1.2, 1.8)
  p.stroke(TAPE, 1.5, 'M-4 2Q0 8 4 2')
}

export const streetPrints = {
  campus: {
    emblem: wing,
    cheeky: { original: [0xad314d, 0x162641, 0xffdd9b, 0xfffbeb], alternate: [0x1c715e, 0x122338, 0xe8fffa, 0xffd961] },
    brazilian: { original: [0x182444, 0x952345, 0xf1928c, 0xffd27d], alternate: [0x142d42, 0x177255, 0xdba447, 0xf2fff0] },
    tBack: { original: [0x951637, 0xf7ce93, 0x101c3f, 0xfff7d9], alternate: [0x13634f, 0xf5ffef, 0x102d33, 0xf2be58] },
    briefs: {
      finish: 'cotton', original: [0x152144, 0xa72242, 0x273967, 0xffedc0], alternate: [0xffffff, 0xe2f0eb, 0xfafffa, 0x22755c],
      paint(p) {
        if (p.alt) {
          // White on white, except for the green running stitch at the waist.
          p.band(INK, 4, 13)
          for (let x = -162; x < 162; x += 7) p.rect(THREAD, x, 13, 4.5, 1.5)
        } else {
          p.band(INK, 0, 25)
          p.band(TAPE, 9, 7)
          for (let x = -160; x <= 160; x += 32) {
            p.rect(TAPE, x - 4, 0, 8, 25)
            p.rect(THREAD, x + 8, 0, 1.3, 25)
          }
          p.band(THREAD, 19, 1.5)
          p.at(0, 47, 1.25, wing)
        }
      },
    },
    vCut: {
      finish: 'sport', original: [0x152144, 0xe63550, 0x981f3f, 0xffedc0], alternate: [0xffffff, 0x14936f, 0x103e3b, 0xe8c36d],
      paint(p) {
        p.band(INK, 6, 7)
        p.band(THREAD, 15, 2)
        p.at(0, 38, 0.95, wing)
      },
    },
  },
  serafuku: {
    emblem: blossom,
    cheeky: { original: [0x254575, 0x141932, 0xe63b57, 0xfff0ed], alternate: [0xa16aab, 0x381e51, 0xff91bd, 0xfff5ed] },
    brazilian: { original: [0x122443, 0x53679e, 0xffe6e1, 0xff5276], alternate: [0x41204e, 0x985a99, 0xffb7d7, 0xfff2dc] },
    tBack: { original: [0x1a3061, 0xfff9ec, 0xc72147, 0xffaac4], alternate: [0x783884, 0xffe0fb, 0x230f3e, 0xff7faf] },
    briefs: {
      finish: 'cotton', original: [0xffffff, 0xe4eaf6, 0xf8faff, 0xffbdcf], alternate: [0x230f38, 0x623b79, 0xd8b3f5, 0xff9bcb],
      paint(p) {
        for (let x = -168; x <= 168; x += 24) p.at(x, 17, 1, q => {
          q.stroke(INK, 1.35, 'M-12 0A12 12 0 0 1 12 0M-8 0A8 8 0 0 1 8 0M-4 0A4 4 0 0 1 4 0')
        })
        p.band(INK, 19, 1.4)
        p.at(44, 46, 1.06, blossom, -0.22)
        p.at(63, 34, 0.58, blossom, 0.37)
        p.at(32, 64, 0.43, blossom)
      },
    },
    vCut: {
      finish: 'cotton', original: [0xffffff, 0xc83458, 0x1e3264, 0xff9eb8], alternate: [0x35184d, 0xff60ab, 0xd8b3f5, 0xffc1db],
      paint(p) {
        p.band(TAPE, 9, 3)
        p.band(TAPE, 15, 1.8)
        p.stroke(INK, 2.5, 'M-19 12L0 25L19 12')
        p.at(0, 40, 1.18, blossom)
      },
    },
  },
  tennis: {
    emblem: ball,
    cheeky: { original: [0xf7ffe8, 0x146b4b, 0x80bc4f, 0xd7ff37], alternate: [0x4651bd, 0x151d46, 0xedffff, 0xcdfd47] },
    brazilian: { original: [0x104e3e, 0x299d62, 0xf7ffdd, 0xd5fe38], alternate: [0x212755, 0x4f60d2, 0xc0ed43, 0xfffbee] },
    tBack: { original: [0x096040, 0xf4ffd0, 0xeaf9ec, 0xd7ff39], alternate: [0x4059b2, 0xd8ff51, 0x121e45, 0xf7ffab] },
    briefs: {
      finish: 'sport', original: [0xf8f8f4, 0x1e8a56, 0x0e5434, 0xc6e632], alternate: [0x1c2850, 0xc8f03a, 0x759425, 0xecff7a],
      paint(p) {
        p.band(INK, 6, 6)
        p.band(INK, 15, 2)
        p.stroke(INK, 6, 'M-90 0L-53 120M90 0L53 120')
        p.stroke(INK, 2, 'M-82 0L-45 120M82 0L45 120')
        p.at(-38, 48, 1, ball, 0.36)
      },
    },
    vCut: {
      finish: 'sport', edge: 'double', original: [0xf8f8f4, 0x0e5434, 0x1e8a56, 0xc8e432], alternate: [0x1c2850, 0x899bef, 0xc8f03a, 0xecff7a],
      paint(p) {
        p.stroke(INK, 2.5, 'M-160 4Q-65 26 0 11Q65 -4 160 15')
        p.at(0, 40, 1.25, ball, -0.35)
      },
    },
  },
  boba: {
    emblem: pearl,
    cheeky: { original: [0xe0a969, 0x4e2a2a, 0xffefc2, 0xffbc76], alternate: [0xa7c778, 0x2a4933, 0xfeebbd, 0xddfa9c] },
    brazilian: { original: [0x452321, 0xb57552, 0xffbc84, 0xffedd1], alternate: [0x284134, 0x619044, 0xbbe687, 0xffedc8] },
    tBack: { original: [0x703631, 0xffd4a0, 0xffeccf, 0x331523], alternate: [0x294529, 0xb9eb83, 0xfff4c4, 0x85ba56] },
    briefs: {
      finish: 'cotton', original: [0xf6e8d2, 0xc98a4a, 0xffe6b4, 0x492323], alternate: [0xe4f0d4, 0x72a549, 0xf6ffd4, 0x273425],
      paint(p) {
        const tea = p.ctx.createLinearGradient(0, 16, 0, 125)
        tea.addColorStop(0, BASE)
        tea.addColorStop(1, INK)
        p.band(tea, 0, 210)
        p.fill(INK, 'M-170 0H170V18Q120 34 60 19T-55 20T-170 15Z')
        p.stroke(TAPE, 2.5, 'M-160 21Q-121 39 -55 26T60 25T160 22')
        for (let i = -3; i <= 3; i++) {
          p.at(i * 26, 56 + (i % 2) * 8, 0.86, pearl)
          p.at(i * 26 + 11, 92 - (i % 2) * 9, 1.2, pearl)
          p.at(i * 20, 125 + (i % 3) * 6, 1, pearl)
        }
      },
    },
    vCut: {
      finish: 'satin', edge: 'dotted', original: [0xcf8f52, 0x572c29, 0xffebc7, 0x492323], alternate: [0x669539, 0x22391b, 0xeff9d6, 0x283525],
      paint(p) {
        p.band(TAPE, 7, 10)
        for (let x = -154; x <= 154; x += 14) p.dot(INK, x, 12, 2.75)
        p.at(-6, 36, 0.78, pearl)
        p.at(6, 38, 0.86, pearl)
        p.at(0, 51, 1, pearl)
      },
    },
  },
  rocka: {
    emblem: flame,
    cheeky: { original: [0xd61e36, 0x191323, 0xffa647, 0xffefb5], alternate: [0x2268bd, 0x101c36, 0x51d4fc, 0xf1fffc] },
    brazilian: { original: [0x24172b, 0xc9212e, 0xff6139, 0xffec86], alternate: [0x142341, 0x3e60cd, 0x56c2ff, 0xfeffbd] },
    tBack: { original: [0xa60f27, 0xffce50, 0x1b1221, 0xff773b], alternate: [0x1657ab, 0xd5f5ff, 0x0d173e, 0x56defe] },
    briefs: {
      finish: 'satin', original: [0xd8192c, 0xfff9ea, 0x17151a, 0xffca66], alternate: [0x1c4fa6, 0xfff9ea, 0x17161c, 0x85deff],
      paint(p) {
        p.repeat(31, 24, q => q.dot(INK, 0, 0, 6), true)
        p.band(TAPE, 0, 11)
        p.band(THREAD, 12, 1.6)
        p.at(0, 26, 1.25, bow)
      },
    },
    vCut: {
      finish: 'satin', original: [0x17151a, 0xff7a1a, 0xd8192c, 0xffd24a], alternate: [0x152345, 0x5ac8ff, 0x226ee0, 0xf4fbff],
      paint(p) {
        for (let x = -150; x <= 150; x += 15) p.at(x, 14, 0.55, flame)
        p.at(0, 46, 1.09, flame)
      },
    },
  },
  poodle: {
    emblem: poodle,
    cheeky: { original: [0xf892c4, 0x502347, 0xffebf1, 0xffc7d9], alternate: [0x2d2237, 0xd33881, 0xffeddf, 0xffc0c2] },
    brazilian: { original: [0x491d45, 0xaa527e, 0xff8fbf, 0xffefec], alternate: [0x941a56, 0x541b45, 0xffabc1, 0xfff8e3] },
    tBack: { original: [0x4f2047, 0xfff4ed, 0xff83bf, 0xffc6e2], alternate: [0xe15892, 0xfff4e9, 0x201628, 0xffa6c5] },
    briefs: {
      finish: 'cotton', original: [0xff80b3, 0xfff9f6, 0xce356e, 0x241927], alternate: [0x211d26, 0x564355, 0xfef3ff, 0xff81b0],
      paint(p) {
        gingham(p)
        p.stroke(TAPE, 1.8, 'M-145 14Q-35 8 5 37C50 70 64 16 34 24Q19 30 44 50')
        p.at(28, 65, 1.78, poodle)
      },
    },
    vCut: {
      finish: 'satin', edge: 'dotted', original: [0xff7fb2, 0xfff6fb, 0x17151c, 0x372639], alternate: [0x201c24, 0xfff6fb, 0xc64c86, 0xff8fbc],
      paint(p) {
        p.band(TAPE, 7, 10)
        for (let x = -160; x <= 160; x += 10) p.dot(INK, x, 12, 1.9)
        p.at(0, 38, 1.3, bow)
      },
    },
  },
  harajuku: {
    emblem: smile,
    cheeky: { original: [0xf43890, 0x5a1b65, 0x53f4dd, 0xfff660], alternate: [0x8f32c9, 0x311853, 0x16e9ff, 0xc3ff5d] },
    brazilian: { original: [0x222451, 0x1ab4a9, 0xff4992, 0xfbff78], alternate: [0x4c1576, 0x9e49de, 0x46fbd5, 0xff8ee6] },
    tBack: { original: [0x18ad9c, 0xfff67c, 0xfd2887, 0xfffcf3], alternate: [0x8325ac, 0x8fff3f, 0x12deff, 0xff66c1] },
    briefs: {
      finish: 'embroidery', original: [0xff9ccb, 0x9cf0cf, 0x413058, 0xffe98a], alternate: [0x20172d, 0xa24aff, 0x17131c, 0x9bff3c],
      paint(p) {
        p.fill(INK, 'M-180 -5H-46L-63 72L-180 40ZM-63 72L16 60L30 210H-63ZM16 60L28 -5H180V96Z')
        p.ctx.setLineDash([3.5, 3])
        p.stroke(TAPE, 1.25, 'M-46 0L-63 72L16 60L28 0M-150 47L-63 72V150M140 87L16 60L30 202')
        p.ctx.setLineDash([])
        p.at(-21, 48, 1.58, smile, -0.18)
        p.at(49, 76, 0.84, smile, 0.32)
      },
    },
    vCut: {
      finish: 'sport', edge: 'split', original: [0xfff5fa, 0x62dfbd, 0xff55a8, 0xffdc55], alternate: [0x17131c, 0x35e8ff, 0xff3eb5, 0xa7ff48],
      paint(p) {
        p.rect(INK, -170, 9, 170, 6)
        p.rect(TAPE, 0, 9, 170, 6)
        p.at(0, 40, 1.05, smile, 0.13)
      },
    },
  },
} satisfies Partial<Record<BaseId, Design>>
