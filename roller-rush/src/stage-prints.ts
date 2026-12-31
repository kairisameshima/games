import type { BaseId } from './outfits.ts'
import { BASE, INK, TAPE, THREAD, bow, crescent, heart, star, type Design, type Mark, type Pen } from './thread.ts'

const bloomPetal: Mark = p => p.dot(INK, 0, -7, 3.3, 5.5)
const daisy: Mark = p => {
  for (let i = 0; i < 7; i++) p.at(0, 0, 1, bloomPetal, i * 2 * Math.PI / 7)
  p.dot(TAPE, 0, 0, 4.3)
  p.dot(THREAD, 0, 0, 3)
  p.dot(BASE, -1, -1, 0.9)
}

const lacePetal: Mark = p => p.stroke(INK, 1.35, 'M0 -2C-8 -13 8 -13 0 -2Z')
const laceFlower: Mark = p => {
  for (let i = 0; i < 6; i++) p.at(0, 0, 1, lacePetal, i * Math.PI / 3)
  p.dot(THREAD, 0, 0, 1.75)
}

const rose: Mark = p => {
  p.fill(THREAD, 'M-8 -10Q-4 -18 4 -12Q16 -13 13 -1Q17 8 7 12Q0 17 -5 12Q-14 11 -13 2Q-17 -7 -8 -10Z')
  p.stroke(TAPE, 1.45, 'M-10 -7Q-6 -10 5 -6Q10 -1 3 5Q-2 7 -6 1Q-6 -6 1 -5Q5 -3 1 1H-2M-12 -3Q-6 -4 -4 7Q2 14 10 6M10 -7Q11 -4 6 0M-8 9Q-10 5 -7 1')
}
const latticeCell: Mark = p => {
  p.stroke(INK, 1.4, 'M-12 0L0 12L12 0L0 -12Z')
  p.dot(THREAD, 0, 0, 1.7, 2.5)
}
const pendant: Mark = p => {
  p.fill(TAPE, 'M0 -14C0 -14 -11 -1 -11 4A11 11 0 0 0 11 4C11 -1 0 -14 0 -14Z')
  p.fill(THREAD, 'M0 -10C0 -10 -8 0 -8 4A8 8 0 0 0 8 4C8 0 0 -10 0 -10Z')
  p.stroke(BASE, 1.75, 'M-4 2Q-6 5 -3 7')
  p.dot(THREAD, 0, -16, 2)
}
const spoke: Mark = p => p.stroke(THREAD, 1.85, 'M0 0V-13M-4 -11L0 -7L4 -11')
const snowflake: Mark = p => {
  for (let i = 0; i < 6; i++) p.at(0, 0, 1, spoke, i * Math.PI / 3)
}

const fan: Mark = p => {
  p.fill(INK, 'M0 0L-16 -11Q-12 -17 0 -20Q12 -17 16 -11Z')
  p.stroke(THREAD, 1.5, 'M0 0L-16 -11L-10 -15L0 0L-5 -17L0 -20L5 -17L0 0L10 -15L16 -11Z M0 -20V0')
  p.dot(TAPE, 0, 0, 2.9)
}

const ribbonCross: Mark = p => {
  p.stroke(INK, 2.3, 'M-4 -6L4 6M4 -6L-4 6')
  p.dot(THREAD, 0, 0, 1.65)
}

function wash(p: Pen, height: number): void {
  const g = p.ctx.createLinearGradient(0, 0, 0, height)
  g.addColorStop(0, BASE)
  g.addColorStop(1, INK)
  p.band(g, 0, height)
  p.band(INK, height, 208 - height)
}

function pinstripe(p: Pen): void {
  p.band(TAPE, 10, 8)
  p.band(INK, 13, 1.4)
}

export const stagePrints = {
  bloom: {
    emblem: daisy,
    cheeky: { original: [0xe63579, 0x471754, 0xffad39, 0xffed83], alternate: [0x0bbdb6, 0x432874, 0x91f7eb, 0xf5ff77] },
    brazilian: { original: [0x47143e, 0xff8a25, 0xff478e, 0xffeea7], alternate: [0x272367, 0x48fbde, 0x16b8ac, 0xedff75] },
    tBack: { original: [0x55136c, 0xfff58b, 0xff4084, 0xff9826], alternate: [0x362078, 0x96ffdc, 0x10d4d5, 0xeaff83] },
    briefs: {
      finish: 'sport',
      original: [0x21192f, 0xfa287c, 0xff7929, 0xcaff25],
      alternate: [0x1b2146, 0x22ebdb, 0x9376ff, 0xcafff0],
      paint(p) {
        p.repeat(31, 28, p => p.at(0, 0, 0.76, daisy), true)
        p.band(TAPE, 0, 8)
        p.band(INK, 2, 4)
        if (p.alt) p.repeat(31, 56, p => p.dot(THREAD, 15, 14, 1.7))
      },
    },
    vCut: {
      finish: 'satin',
      original: [0xfa287c, 0xfff2fc, 0xff7929, 0xfaff74],
      alternate: [0x16cfcf, 0xeaffff, 0x6544bf, 0xbeffa9],
      edge: 'scalloped',
      paint(p) {
        p.band(TAPE, 10, 7)
        for (let x = -90; x <= 90; x += 9) p.dot(THREAD, x, 13.5, 1.7)
        p.at(0, 41, 1.3, daisy)
      },
    },
  },
  bloomnight: {
    emblem: star,
    cheeky: { original: [0xf54a20, 0x65102f, 0xff92ae, 0xfff690], alternate: [0xc31e4a, 0x481335, 0xffb723, 0xfff5c5] },
    brazilian: { original: [0x421838, 0xd92d54, 0xff742e, 0xffea69], alternate: [0x5c1130, 0xcf1f44, 0xffba1b, 0xfff6aa] },
    tBack: { original: [0xf04b20, 0x35122e, 0xfa2688, 0xfff477], alternate: [0xb50733, 0x371127, 0xffb629, 0xfff2b1] },
    briefs: {
      finish: 'metallic',
      original: [0xa00651, 0xff408a, 0xff812b, 0xf7e6ff],
      alternate: [0x39132f, 0xe51a42, 0xfa4466, 0xffdb65],
      paint(p) {
        wash(p, 96)
        p.band(TAPE, 0, 7)
        for (const sign of [-1, 1]) {
          p.ctx.save()
          p.ctx.scale(sign, 1)
          p.stroke(THREAD, 1.7, 'M0 61Q35 67 83 8M0 49Q38 58 104 7')
          for (const [x, y] of [[21, 61], [43, 52], [63, 37]]) p.at(x, y, 0.53, star, x * 0.2)
          p.ctx.restore()
        }
        p.dot(BASE, 0, 57, 15)
        p.at(0, 57, 1.14, daisy)
      },
    },
    vCut: {
      finish: 'embroidery',
      original: [0x21192f, 0xff7929, 0xfa287c, 0xf8eaff],
      alternate: [0x321323, 0xffc44d, 0xf41b4a, 0xffdf89],
      edge: 'split',
      paint(p) {
        p.band(TAPE, 10, 6)
        p.stroke(THREAD, 1.7, 'M-35 12Q0 60 35 12')
        p.at(0, 41, 0.87, daisy)
        for (const x of [-13, 13]) p.at(x, 33, 0.4, star, x * 0.08)
        if (p.alt) p.at(0, 59, 0.4, star)
      },
    },
  },
  ballet: {
    emblem: bow,
    cheeky: { original: [0xf9c0ce, 0x893857, 0xd15c8c, 0xffefd9], alternate: [0x8d1239, 0x211629, 0xcd839d, 0xffead3] },
    brazilian: { original: [0x873452, 0xc96b88, 0xffabc1, 0xffeddc], alternate: [0x261329, 0x861a43, 0xe397b1, 0xffcebb] },
    tBack: { original: [0xe59bbc, 0xfff5ef, 0x9c2856, 0xffe2c3], alternate: [0x800f29, 0xd59fb3, 0x171424, 0xe6dbe7] },
    briefs: {
      finish: 'embroidery',
      original: [0xff8fb4, 0xd8507c, 0xfff3f8, 0xdcdce2],
      alternate: [0x17151a, 0x8c1020, 0x241a20, 0xdcdce2],
      paint(p) {
        p.repeat(21, 19, ribbonCross, true)
        p.band(TAPE, 0, 7)
        p.dot(BASE, 0, 60, 24, 15)
        p.at(0, 60, 1.64, bow)
        if (p.alt) p.at(28, 54, 0.55, crescent, -0.5)
      },
    },
    vCut: {
      finish: 'satin',
      original: [0xfff3f8, 0xff8fb4, 0xd8507c, 0xc3396b],
      alternate: [0x241a20, 0x17151a, 0x8c1020, 0xdcdce2],
      edge: 'double',
      paint(p) {
        pinstripe(p)
        p.stroke(INK, 3, 'M-18 11L14 58M18 11L-14 58')
        p.at(0, 40, 1.12, bow)
        if (p.alt) p.at(15, 46, 0.42, crescent, 0.6)
      },
    },
  },
  belly: {
    emblem: pendant,
    cheeky: { original: [0x09888e, 0x112e4b, 0xf1ba5b, 0xfff6b6], alternate: [0xcf3b65, 0x531432, 0xf3a943, 0xffeca2] },
    brazilian: { original: [0x0a3246, 0x167e86, 0x3bd8c6, 0xffde88], alternate: [0x55122e, 0xa31a4d, 0xff6b83, 0xffdf75] },
    tBack: { original: [0x108f94, 0x063349, 0xf4be57, 0xfff3aa], alternate: [0xb82648, 0x490c21, 0xfac84d, 0xffe2a2] },
    briefs: {
      finish: 'embroidery',
      original: [0x0e8a90, 0x8a6018, 0x5ae0d8, 0xf0c050],
      alternate: [0x900e24, 0x8a6e18, 0xe05a70, 0xd0a218],
      paint(p) {
        p.repeat(24, 24, latticeCell, false)
        p.band(TAPE, 0, 6)
        p.stroke(THREAD, 2, 'M-72 6Q-23 24 0 46Q23 24 72 6')
        p.at(0, 62, 1, pendant)
        if (p.alt) p.stroke(INK, 1.2, 'M-22 46L-14 56M22 46L14 56')
      },
    },
    vCut: {
      finish: 'satin',
      original: [0x064650, 0x5ae0d8, 0x8a6018, 0xf0c050],
      alternate: [0x500612, 0xe05a70, 0x8a6e18, 0xd0a218],
      edge: 'double',
      paint(p) {
        p.band(TAPE, 10, 8)
        for (let x = -120; x <= 120; x += 12) p.at(x, 14, 0.5, latticeCell)
        p.at(0, 40, 0.91, pendant)
      },
    },
  },
  bride: {
    emblem: laceFlower,
    cheeky: { original: [0xffeedb, 0x99485f, 0xd57987, 0xfff9de], alternate: [0xa91538, 0x30132a, 0xff8091, 0xffead3] },
    brazilian: { original: [0x9f475f, 0xfff3e6, 0xfaa298, 0xffdd9f], alternate: [0x38132c, 0xffdee7, 0xe83e65, 0xffc780] },
    tBack: { original: [0xd590a3, 0xfffae2, 0x9f425f, 0xfff7f1], alternate: [0x92112e, 0xf6d6da, 0x241326, 0xfed196] },
    briefs: {
      finish: 'lace',
      original: [0xf6f0ea, 0xd8ccc6, 0xffb0be, 0xd6d8e0],
      alternate: [0x221c26, 0x151118, 0xc41834, 0x8e90a0],
      paint(p) {
        p.repeat(26, 22, laceFlower, true)
        for (let x = -130; x <= 130; x += 13) p.dot(TAPE, x, 6, 7.2)
        p.band(TAPE, 0, 6)
        p.stroke(TAPE, 2, 'M-76 7Q-60 40 0 64Q60 40 76 7')
        p.dot(BASE, 0, 64, 24, 16)
        p.at(0, 64, 1.5, bow)
      },
    },
    vCut: {
      finish: 'satin',
      original: [0xfffaf4, 0xd6899e, 0xebc3cd, 0xbc536e],
      alternate: [0x2c2430, 0xd9a7b0, 0xc41834, 0xb5a5b5],
      edge: 'scalloped',
      paint(p) {
        p.band(TAPE, 8, 3)
        for (let x = -144; x <= 144; x += 8) p.dot(TAPE, x, 12.5, 2.6)
        p.stroke(TAPE, 1.6, 'M-52 14Q-34 38 0 40Q34 38 52 14')
        p.at(0, 40, 1.48, laceFlower)
        p.at(0, 62, 0.3, pendant)
      },
    },
  },
  flamenco: {
    emblem: rose,
    cheeky: { original: [0xc21431, 0x23111d, 0xffbd6b, 0xff6e66], alternate: [0x14764e, 0x0f2331, 0xe9ac42, 0xfff2cc] },
    brazilian: { original: [0x241122, 0x9e0e27, 0xffc652, 0xf82942], alternate: [0x0e2932, 0x11654c, 0x44bd82, 0xffdf8a] },
    tBack: { original: [0xcf1137, 0xffda80, 0x251122, 0xffa041], alternate: [0x007950, 0xf3c45c, 0x101925, 0xffecbe] },
    briefs: {
      finish: 'satin',
      original: [0x17131a, 0xd0142a, 0xeaa84a, 0x7e0c1c],
      alternate: [0x17131a, 0x109566, 0xf4c062, 0x096543],
      paint(p) {
        p.repeat(20, 20, p => p.dot(INK, 0, 0, 3.2), true)
        p.band(TAPE, 0, 6)
        p.at(0, 60, 1.28, rose)
        if (p.alt) { p.dot(TAPE, -30, 46, 1.4); p.dot(TAPE, 26, 50, 1.4); p.dot(TAPE, -14, 80, 1.3); p.dot(TAPE, 20, 82, 1.3) }
      },
    },
    vCut: {
      finish: 'satin',
      original: [0x17131a, 0xffbc68, 0xe13647, 0x6c061b],
      alternate: [0x17131a, 0x04402a, 0x0c8a5a, 0xffc23a],
      paint(p) {
        pinstripe(p)
        p.at(0, 40, 1.09, rose)
        p.dot(INK, 0, 40, 1.85)
      },
    },
  },
  ice: {
    emblem: snowflake,
    cheeky: { original: [0x74caf9, 0x264691, 0xe0feff, 0xa7faff], alternate: [0x8d72bf, 0x372565, 0x83feff, 0xffe5ff] },
    brazilian: { original: [0x203d82, 0x509adb, 0x9efbff, 0xffffff], alternate: [0x342472, 0x7353ae, 0x41ebfb, 0xffedfc] },
    tBack: { original: [0x2875b6, 0xc4f3ff, 0xf6fdff, 0xb2ceff], alternate: [0x4d298c, 0xe2cdff, 0x5ff5bf, 0xedfffa] },
    briefs: {
      finish: 'satin',
      original: [0x3e86d0, 0x9cd8fa, 0xdde6f0, 0xf2fbff],
      alternate: [0x5a2fa8, 0x5ae8b0, 0xdde6f0, 0xdcfff0],
      paint(p) {
        wash(p, 170)
        p.repeat(42, 42, p => p.at(0, 0, 0.54, snowflake), true)
        p.band(TAPE, 0, 6)
        p.at(0, 58, 1.47, snowflake)
        if (p.alt) {
          p.stroke(INK, 2.0, 'M-120 30Q-40 8 40 32Q100 48 150 22')
          p.stroke(INK, 1.5, 'M-130 60Q-50 40 50 64Q110 80 150 54')
        }
      },
    },
    vCut: {
      finish: 'satin',
      original: [0x9cd8fa, 0xf2fbff, 0xdde6f0, 0x3e86d0],
      alternate: [0x5ae8b0, 0xdcfff0, 0xdde6f0, 0x5a2fa8],
      edge: 'dotted',
      paint(p) {
        wash(p, 86)
        p.band(TAPE, 10, 6)
        for (let x = -24; x <= 24; x += 8) p.stroke(THREAD, 1.4, `M${x} 12L${x} 18`)
        p.at(0, 40, 1.06, snowflake)
        if (p.alt) p.stroke(INK, 1.4, 'M-18 56Q0 48 18 56')
      },
    },
  },
  jazz: {
    emblem: p => p.at(0, 8, 0.87, fan),
    cheeky: { original: [0x995533, 0x2a1725, 0xe5a34e, 0xffe69d], alternate: [0x1c6950, 0x102730, 0xe6af4a, 0xffebb1] },
    brazilian: { original: [0x26172b, 0x8c3d27, 0xe59737, 0xffdf86], alternate: [0x12262c, 0x319575, 0xe6a349, 0xffedc2] },
    tBack: { original: [0x703f25, 0xffda76, 0x211522, 0xfff3c0], alternate: [0x0d302d, 0x42b48c, 0xf1b552, 0xffe8ac] },
    briefs: {
      finish: 'velvet',
      original: [0x18151a, 0x34303a, 0x8a5c24, 0xe2ae52],
      alternate: [0x0c4a38, 0x1a6a50, 0x0a5a3e, 0xe2ae52],
      paint(p) {
        for (let x = -156; x <= 156; x += 26) p.at(x, 7, 0.78, fan, Math.PI)
        p.band(TAPE, 0, 5)
        p.at(0, 73, 1.66, fan)
      },
    },
    vCut: {
      finish: 'velvet',
      original: [0x34303a, 0x18151a, 0x8a5c24, 0xe2ae52],
      alternate: [0x1a6a50, 0x0c4a38, 0x0a5a3e, 0xe2ae52],
      edge: 'dashed',
      paint(p) {
        p.band(TAPE, 10, 7)
        for (let x = -132; x <= 132; x += 12) p.at(x, 10, 0.37, fan, Math.PI)
        p.at(0, 52, 1, fan)
      },
    },
  },
  idol: {
    emblem: star,
    cheeky: { original: [0xe051aa, 0x321a70, 0xffe8ee, 0xffde4e], alternate: [0xe74b64, 0x7e204b, 0xffbe77, 0xfff6e4] },
    brazilian: { original: [0x372075, 0x9656bf, 0xff68cf, 0xffea81], alternate: [0x841841, 0xc63348, 0xff7856, 0xffefab] },
    tBack: { original: [0x392376, 0xb8adff, 0xff60cd, 0xfff1b0], alternate: [0x921d4b, 0xf9abb7, 0xff693e, 0xfff2ce] },
    briefs: {
      finish: 'satin',
      original: [0x2e2270, 0x8adcff, 0xff8adc, 0xe0e4f0],
      alternate: [0x751d24, 0xff8a94, 0xff8a94, 0xe0e4f0],
      paint(p) {
        wash(p, 170)
        p.repeat(36, 36, p => p.at(0, 0, 0.42, star), true)
        p.band(TAPE, 0, 6)
        p.at(0, 56, 1.4, star)
        p.at(-28, 70, 0.9, star)
        p.at(28, 70, 0.9, star)
        if (p.alt) { p.ctx.globalAlpha = 0.25; p.fill(INK, 'M-36 110L0 24L36 110Z'); p.ctx.globalAlpha = 1 }
      },
    },
    vCut: {
      finish: 'satin',
      original: [0x7a5ae8, 0x2e2270, 0xff8adc, 0xe0e4f0],
      alternate: [0xe85a66, 0x751d24, 0xff8a94, 0xe0e4f0],
      edge: 'double',
      paint(p) {
        p.band(TAPE, 10, 6)
        for (let x = -20; x <= 20; x += 13) p.at(x, 14, 0.4, star)
        p.at(0, 40, 1.2, star)
        if (p.alt) { p.ctx.globalAlpha = 0.25; p.fill(INK, 'M-14 55L0 20L14 55Z'); p.ctx.globalAlpha = 1 }
      },
    },
  },
  magic: {
    emblem: heart,
    cheeky: { original: [0xff8cc1, 0x9f1558, 0xffebcc, 0xffdf56], alternate: [0x335dba, 0x181e43, 0xb7f3ff, 0xffc34a] },
    brazilian: { original: [0x931455, 0xf3569a, 0xffb0d2, 0xffe354], alternate: [0x192e6e, 0x4169c7, 0xc0e3ff, 0xffdb50] },
    tBack: { original: [0xb42672, 0xffd4eb, 0xfff9e4, 0xffc739], alternate: [0x3045bb, 0xd0dfff, 0x141035, 0xffc84d] },
    briefs: {
      finish: 'satin',
      original: [0xfcf6fa, 0xff92cc, 0xe0428e, 0xf4cc60],
      alternate: [0x16163a, 0x92a4ff, 0x425ce0, 0xf4cc60],
      paint(p) {
        p.repeat(36, 36, p => p.at(0, 0, 0.42, star), true)
        p.stroke(INK, 22, 'M-88 -8L52 114M88 -8L-52 114')
        p.stroke(TAPE, 2, 'M-88 -8L52 114M88 -8L-52 114')
        p.at(0, 66, 1.88, heart)
        p.band(TAPE, 0, 6)
        if (p.alt) p.at(-30, 42, 0.5, crescent, 0.3)
      },
    },
    vCut: {
      finish: 'satin',
      original: [0xff92cc, 0xfcf6fa, 0xe0428e, 0xf4cc60],
      alternate: [0x16163a, 0xb6bee6, 0x425ce0, 0xf4cc60],
      edge: 'double',
      paint(p) {
        p.band(TAPE, 10, 7)
        for (let x = -18; x <= 18; x += 12) p.at(x, 14, 0.4, star)
        p.at(0, 40, 0.68, heart)
        p.dot(TAPE, 0, 36, 2.0)
        if (p.alt) p.at(-18, 48, 0.42, crescent, -0.4)
      },
    },
  },
} satisfies Partial<Record<BaseId, Design>>
