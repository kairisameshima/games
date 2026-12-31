import type { BaseId } from './outfits.ts'
import { BASE, INK, TAPE, THREAD, bow, crescent, gingham, star, type Design, type Mark } from './thread.ts'

// Keep the jersey stripe centres at 0.951 m + n × 32 mm, including over the insert.
const bands: Mark = p => {
  for (let y = 18; y < 210; y += 32) p.band(INK, y - 6.72, 13.44)
}

const pixelHeart: Mark = p => {
  const outline = 'M-2 -6V-8H-8V-6H-10V0H-8V2H-6V4H-4V6H-2V8H2V6H4V4H6V2H8V0H10V-6H8V-8H2V-6Z'
  p.stroke(TAPE, 2, outline)
  p.fill(THREAD, outline)
  p.fill(BASE, 'M-7 -3V-5H-3V-3H-5V-1H-7Z')
}

const brokenHeart: Mark = p => {
  p.fill(THREAD, 'M-1 -6C-11 -16 -18 -2 -2 9L-5 1L0 -1L-4 -3Z M1 -5C10 -17 18 -3 0 10L-2 2L4 0L0 -3Z')
  p.stroke(TAPE, 1.5, 'M-11 -2H-4M4 3H11M8 -4H14')
}

function cherries(fruit: string, highlight: string): Mark {
  return p => {
    p.stroke(THREAD, 1.6, 'M-6 4Q0 1 1 -9Q2 -3 7 4')
    p.fill(THREAD, 'M1 -8Q-3 -15 -11 -10Q-7 -5 1 -8')
    p.dot(fruit, -6, 4, 5.2)
    p.dot(fruit, 6, 6, 5.2)
    p.dot(highlight, -7.5, 2.5, 1.25)
    p.dot(highlight, 4.5, 4.5, 1.25)
  }
}
const cherry = cherries(TAPE, BASE), cola = cherries(BASE, INK)

const anchor: Mark = p => {
  p.stroke(THREAD, 2.5, 'M0 -6V11M-6 -4H6M-10 2Q-6 11 0 11Q6 11 10 2')
  p.fill(THREAD, 'M-12 0L-12 7L-6 4ZM12 0L12 7L6 4Z')
  p.dot(THREAD, 0, -9, 4)
  p.dot(BASE, 0, -9, 1.7)
}

const holly: Mark = p => {
  p.fill(INK, 'M0 0Q-6 1 -7 -3Q-12 -3 -13 -10Q-9 -7 -6 -10Q-5 -6 -2 -7ZM0 0Q6 1 7 -3Q12 -3 13 -10Q9 -7 6 -10Q5 -6 2 -7Z')
  p.stroke(THREAD, 1, 'M-8 -6L0 0L8 -6')
  for (const x of [-4, 4, 0]) p.dot(THREAD, x, x ? 1 : 6, 3.2)
}

const calyx: Mark = p => {
  p.fill(THREAD, 'M0 10Q-4 7 -4 2Q-10 5 -14 3L-6 -3Q-10 -5 -12 -10Q-5 -10 0 -6Q5 -10 12 -10Q10 -5 6 -3L14 3Q10 5 4 2Q4 7 0 10')
  p.stroke(INK, 1.2, 'M-6 -7L0 -2L6 -7M0 -2V5')
  p.dot(TAPE, 0, -2, 1.7)
}

const check: Mark = p => {
  p.rect(INK, -11, -11, 11, 11)
  p.rect(INK, 0, 0, 11, 11)
}

export const classicPrints = {
  egirl: {
    emblem: pixelHeart,
    cheeky: { original: [0xda3679, 0x351435, 0xffedc9, 0xff79ad], alternate: [0x19ae9a, 0x183845, 0xfff5bc, 0x78ffdf] },
    brazilian: { original: [0x341937, 0x9c3f72, 0xff5a96, 0xfff0c8], alternate: [0x15283d, 0x2c948a, 0x50f1c7, 0xffedb7] },
    tBack: { original: [0xff459c, 0xfff1a6, 0x412056, 0x6ffff4], alternate: [0x23ceb1, 0xfff3b4, 0x173754, 0xfda2fc] },
    briefs: {
      finish: 'cotton', original: [0xffffff, 0xff8ac4, 0xd44e94, 0xff97c8], alternate: [0xffffff, 0x61e5c2, 0x239a90, 0x78f3cf],
      paint(p) {
        bands(p)
        p.at(0, 66, 1.35, pixelHeart)
        p.stroke(TAPE, 1.6, 'M-16 63H-31L-26 68H-17M16 63H31L26 68H17')
      },
    },
    vCut: {
      finish: 'cotton', original: [0x201b30, 0xffffff, 0xff8ac4, 0xef3f99], alternate: [0x18272e, 0xffffff, 0x94ffe0, 0x27bd9c],
      paint(p) {
        p.band(TAPE, 7, 2)
        for (let x = -150; x <= 150; x += 25) p.at(x, 15, 0.44, pixelHeart)
        p.at(0, 41, 1.18, pixelHeart)
      },
    },
  },
  player: {
    emblem: brokenHeart,
    cheeky: { original: [0xf33b4f, 0x281630, 0xffffff, 0xffb0aa], alternate: [0x16c780, 0x112536, 0xf8ffe9, 0xaaff9a] },
    brazilian: { original: [0x2c1b2b, 0xa22344, 0xff4255, 0xffe8e2], alternate: [0x112638, 0x087258, 0x30efa0, 0xf9ffc4] },
    tBack: { original: [0xd61039, 0xfff5ea, 0x20162c, 0xffa092], alternate: [0x00aa71, 0xeffffc, 0x111e37, 0xccff3d] },
    briefs: {
      finish: 'sport', original: [0xfffaf8, 0xff2e4e, 0x18161c, 0xf61b47], alternate: [0xfffaf8, 0x2aff9a, 0x18161c, 0x00ca7b],
      paint(p) {
        bands(p)
        p.dot(TAPE, 0, 60, 22)
        p.dot(BASE, 0, 60, 19.5)
        p.at(0, 61, 1.45, brokenHeart)
        for (const x of [-33, 33]) p.rect(TAPE, x - 5, 61, 10, 3)
      },
    },
    vCut: {
      finish: 'sport', edge: 'dashed', original: [0x19171e, 0x4c2736, 0xff2e4e, 0xff455e], alternate: [0x161821, 0x173c34, 0x2aff9a, 0x58ffb3],
      paint(p) {
        for (let x = -160; x < 160; x += 32) {
          p.rect(TAPE, x, 9, 18, 4)
          p.rect(THREAD, x + 15, 14, 11, 2)
        }
        p.at(0, 41, 1.28, brokenHeart)
      },
    },
  },
  alice: {
    emblem: bow,
    cheeky: { original: [0x72bce9, 0x1e315a, 0xfff9df, 0xff597c], alternate: [0x4cb599, 0x45265b, 0xffefce, 0xffb871] },
    brazilian: { original: [0x203554, 0x436996, 0x97defd, 0xffefca], alternate: [0x321e53, 0x5962a0, 0x66f1c5, 0xffdf94] },
    tBack: { original: [0x233b69, 0xf9f2df, 0x8ddfff, 0xff5162], alternate: [0x148476, 0xe7ffdf, 0x351755, 0xffd47a] },
    briefs: {
      finish: 'cotton', original: [0x9cc4f0, 0xfffbf6, 0x282032, 0xffffff], alternate: [0x6a3fa8, 0x241c37, 0x32b2a3, 0xc6f5e7],
      paint(p) {
        p.repeat(26, 18, q => q.fill(INK, 'M0 -8L6 0L0 8L-6 0Z'), true)
        for (let x = -160; x <= 160; x += 16) {
          p.dot(THREAD, x, 11, 8.2)
          p.dot(BASE, x, 14, 2)
        }
        p.band(TAPE, 6, 4)
        p.at(0, 24, 1.3, bow)
      },
    },
    vCut: {
      finish: 'satin', original: [0x94bfed, 0xc81c30, 0x16141d, 0x352935], alternate: [0x55308d, 0xfcf3db, 0x16655e, 0x40c6af],
      paint(p) {
        p.band(TAPE, 11, 4)
        p.at(0, 32, 1.2, bow)
        p.fill(INK, 'M0 44L5 51L0 58L-5 51Z')
      },
    },
  },
  diner: {
    emblem: cherry,
    cheeky: { original: [0x65dbba, 0x284e51, 0xff3156, 0xfff7e6], alternate: [0xffd2a2, 0x612339, 0xc8123a, 0xfff9de] },
    brazilian: { original: [0x173b45, 0x3fcbaa, 0xff4d5a, 0xfff3bf], alternate: [0x591b30, 0xf2916d, 0xffcf9b, 0x5ae3b6] },
    tBack: { original: [0xf44357, 0xfff8d7, 0x10695f, 0x86ffcd], alternate: [0x127464, 0xffe4b9, 0x76092a, 0xffa998] },
    briefs: {
      finish: 'cotton', original: [0x8adcc0, 0xfffaf0, 0xf74959, 0x20634c], alternate: [0xfff5e8, 0xd52c40, 0xa00928, 0x237260],
      paint(p) {
        gingham(p)
        p.repeat(72, 48, q => q.at(0, 10, 0.79, cherry, -0.17), true)
        p.band(TAPE, 5, 3)
      },
    },
    vCut: {
      finish: 'satin', edge: 'double', original: [0x8adcc0, 0xfffdf0, 0xff5362, 0x266c58], alternate: [0xc8182c, 0xfff5e8, 0x7adcc8, 0x266c58],
      paint(p) {
        p.band(INK, 11, 2)
        p.dot(INK, 0, 41, 16)
        p.at(0, 41, 1, p.alt ? cola : cherry)
      },
    },
  },
  goth: {
    emblem: crescent,
    cheeky: { original: [0x6a436f, 0x211629, 0xe4a9e7, 0xffeced], alternate: [0x624d88, 0x1b142b, 0x99eac9, 0xfff4f7] },
    brazilian: { original: [0x19131e, 0x682c4c, 0xbb86c4, 0xffefda], alternate: [0x231938, 0x684797, 0x97fbda, 0xffdefc] },
    tBack: { original: [0x663562, 0xd9c8f9, 0x150e21, 0xe1a8ca], alternate: [0x32204e, 0x99ffde, 0xdbb5ff, 0xfffbe5] },
    briefs: {
      finish: 'lace', original: [0x16141a, 0x432d52, 0xb8b7c8, 0x775184], alternate: [0xa98ad8, 0x744c9a, 0xfff6fc, 0x9aeed9],
      paint(p) {
        p.repeat(39, 26, q => {
          q.fill(INK, 'M0 -13L10 0L0 13L-10 0Z')
          q.stroke(THREAD, 1.35, 'M0 6V-7M0 4C-12 -3 -3 -7 -3 -1M0 4C12 -3 3 -7 3 -1')
        }, true)
        p.stroke(TAPE, 1.6, 'M-160 9Q-30 11 0 39Q30 11 160 9')
        p.at(0, 47, 0.92, crescent)
      },
    },
    vCut: {
      finish: 'satin', edge: 'scalloped', original: [0x191520, 0x543656, 0x75657e, 0xe2e3ed], alternate: [0x956dc4, 0x744c9a, 0xa0efd7, 0xfff6fc],
      paint(p) {
        p.stroke(TAPE, 2, 'M-165 10Q-32 9 0 30Q32 9 165 10')
        p.at(-1, 42, 1.12, crescent)
        p.dot(THREAD, 0, 58, 1.8, 3.4)
      },
    },
  },
  sailor: {
    emblem: anchor,
    cheeky: { original: [0x244482, 0x150f34, 0xfffcf0, 0xff5256], alternate: [0xf0ecdf, 0xa62737, 0x162b56, 0xffcd50] },
    brazilian: { original: [0x151e4d, 0x4572b1, 0xf33b52, 0xfff4c6], alternate: [0xa9273b, 0x571738, 0xffdb75, 0xfff8e4] },
    tBack: { original: [0xc62340, 0xfde9ac, 0x101e57, 0xfffdf9], alternate: [0x263d86, 0xfef6d8, 0xe6424b, 0xffc854] },
    briefs: {
      finish: 'cotton', original: [0x16296e, 0xfaf8f4, 0xe8bc4e, 0xf4cc68], alternate: [0xf4f1ea, 0x1c2c6e, 0xc8202e, 0xd41f33],
      paint(p) {
        for (let y = 12; y < 200; y += 22) p.band(INK, y, 5.3)
        p.dot(TAPE, 0, 59, 22)
        p.dot(BASE, 0, 59, 19.5)
        p.at(0, 59, 1.28, anchor)
      },
    },
    vCut: {
      finish: 'embroidery', original: [0x192e76, 0xffffff, 0xe8bc4e, 0xf9cf62], alternate: [0xf8f4eb, 0x1c2c6e, 0xc8202e, 0xc8202e],
      paint(p) {
        p.band(INK, 8, 2.4)
        p.band(INK, 14, 2.4)
        p.at(0, 41, 1.08, anchor)
      },
    },
  },
  santa: {
    emblem: holly,
    cheeky: { original: [0xb61e36, 0x164132, 0xffefd2, 0xff3845], alternate: [0x156749, 0x4b1728, 0xffdc77, 0xfff9e9] },
    brazilian: { original: [0x6e122a, 0x229665, 0xffca66, 0xfff6d6], alternate: [0x12382e, 0x50db94, 0xfb5265, 0xffe8ac] },
    tBack: { original: [0x0c412c, 0xf7cc72, 0xff3847, 0xfff3d6], alternate: [0x921633, 0xf7d78c, 0x47ce91, 0xfffbec] },
    briefs: {
      finish: 'velvet', original: [0xb8162b, 0xfffcf5, 0xfff8ed, 0xecc056], alternate: [0x198449, 0xfffcf5, 0xfff8ed, 0xecc056],
      paint(p) {
        for (let x = -384; x < 192; x += 32) p.at(x, 0, 1, q => {
          q.fill(INK, 'M0 0H10L220 210H210Z')
          q.stroke(THREAD, 1.35, 'M15 0L225 210')
        })
        p.band(TAPE, 0, 14)
      },
    },
    vCut: {
      finish: 'velvet', original: [0xb5172a, 0x1d7941, 0xfffbf3, 0xffcf62], alternate: [0x0c683b, 0xc81828, 0xfffbf3, 0xffcf62],
      paint(p) {
        p.band(TAPE, 6, 9)
        p.band(THREAD, 16, 1.5)
        p.at(0, 41, 1.12, holly)
      },
    },
  },
  strawberry: {
    emblem: calyx,
    cheeky: { original: [0xe53852, 0x135439, 0xfff4dc, 0x94e273], alternate: [0x6756ac, 0x261f4d, 0xffdfdf, 0xa9e8ff] },
    brazilian: { original: [0x961e3b, 0x80d677, 0xffaaac, 0xffef95], alternate: [0x2c2051, 0x937dec, 0xefa8fa, 0xebfcff] },
    tBack: { original: [0xffadb2, 0xa90532, 0x267448, 0xffee89], alternate: [0x2d215f, 0xc8ceff, 0x999aff, 0xe9cfff] },
    briefs: {
      finish: 'cotton', original: [0xe6283e, 0xffe08a, 0xfff4e4, 0x66a849], alternate: [0x4a5fd0, 0xdce6ff, 0xfff4e4, 0xc8b4ff],
      paint(p) {
        p.repeat(22, 19, q => q.fill(INK, 'M0 -4Q5 4 0 4Q-5 4 0 -4'), true)
        p.band(TAPE, 0, 9)
        for (let x = -144; x <= 144; x += 32) p.at(x, 14, 0.65, calyx)
      },
    },
    vCut: {
      finish: 'satin', original: [0xdf1e38, 0xffe08a, 0xfff1d9, 0x5aa648], alternate: [0x4356b0, 0xdce6ff, 0xf2ecff, 0xc8b4ff],
      paint(p) {
        for (let x = -150; x <= 150; x += 15) p.dot(INK, x, 13, 1.6, 2.8)
        p.at(0, 39, 1.14, calyx)
      },
    },
  },
  witch: {
    emblem: crescent,
    cheeky: { original: [0x7340ae, 0x281536, 0xff9855, 0xffeb8b], alternate: [0x008c99, 0x122845, 0xff896e, 0xbbfff8] },
    brazilian: { original: [0x211430, 0x6b33ae, 0xe998ff, 0xffb33f], alternate: [0x11263d, 0x087877, 0x64ffe4, 0xffab68] },
    tBack: { original: [0x1e102c, 0xc284ff, 0xf58132, 0xffed98], alternate: [0x0c253d, 0x80fff2, 0xeb7446, 0xffd69a] },
    briefs: {
      finish: 'metallic', original: [0x4e2480, 0x9462cc, 0x1c1426, 0xe8bc4a], alternate: [0x1c656a, 0x3eabad, 0x102a2a, 0xff946a],
      paint(p) {
        p.repeat(35, 27, q => {
          q.at(0, 0, 0.7, star, 0.18)
          q.dot(INK, 12, 7, 1.55)
          q.dot(INK, 9, 11, 1)
        }, true)
        p.band(TAPE, 0, 9)
        p.band(THREAD, 11, 1.4)
      },
    },
    vCut: {
      finish: 'metallic', original: [0x371a61, 0x9462cc, 0xe8bc4a, 0xffd661], alternate: [0x154b50, 0x62dcdc, 0xe8744a, 0xff986e],
      paint(p) {
        for (let x = -144; x <= 144; x += 36) p.at(x, 13, 0.47, star)
        p.at(-3, 40, 1.12, crescent)
        p.at(7, 35, 0.54, star)
        p.stroke(INK, 1.7, 'M-5 56Q0 61 5 56')
      },
    },
  },
  race: {
    emblem: star,
    cheeky: { original: [0xed2b3e, 0x201a2b, 0xfffcf5, 0xffc54d], alternate: [0x195dde, 0x13223c, 0xe3fcff, 0x34ecfe] },
    brazilian: { original: [0x211d29, 0x9c2035, 0xff3848, 0xffedb2], alternate: [0x0f1835, 0x2455b2, 0x28d9ff, 0xf7fffa] },
    tBack: { original: [0xe91c31, 0x180f27, 0xfcf9ed, 0xffaa35], alternate: [0x1151cd, 0x101934, 0xe7ffff, 0x38e6ff] },
    briefs: {
      finish: 'sport', original: [0x181922, 0xf7f8ff, 0xe62435, 0xffebee], alternate: [0x15141a, 0xf7f8ff, 0x1f6fe0, 0xd3ecff],
      paint(p) {
        p.repeat(44, 44, q => q.at(0, 0, 2, check))
        p.stroke(TAPE, 14, 'M-114 0L-54 131M114 0L54 131')
        p.stroke(THREAD, 2, 'M-114 0L-54 131M114 0L54 131')
        p.band(TAPE, 0, 10)
      },
    },
    vCut: {
      finish: 'satin', original: [0x15141a, 0xffffff, 0xe01f36, 0xfff1f1], alternate: [0x15141a, 0xffffff, 0x1f6fe0, 0xd3ecff],
      paint(p) {
        for (let x = -165; x <= 165; x += 11) p.at(x, 12, 0.5, check)
        p.band(TAPE, 18, 2.5)
        p.rect(TAPE, -6, 21, 8, 178)
        p.rect(THREAD, 4, 21, 1.75, 178)
      },
    },
  },
} satisfies Partial<Record<BaseId, Design>>
