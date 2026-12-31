import type { BaseId } from './outfits.ts'
import { BASE, INK, TAPE, THREAD, bow, crescent, star, type Design, type Mark, type Pen } from './thread.ts'

const pearl: Mark = p => {
  p.dot(TAPE, 0, 0, 3.1)
  p.dot(THREAD, -0.5, -0.5, 2.2)
  p.dot(BASE, 1.45, 1.1, 0.6)
}

const pearlDrop: Mark = p => {
  p.fill(TAPE, 'M0 -13Q11 1 9 6A9.5 9.5 0 0 1 -9 6Q-11 1 0 -13')
  p.fill(THREAD, 'M0 -9Q8 2 6 6A6.5 6.5 0 0 1 -6 6Q-8 2 0 -9')
  p.stroke(INK, 1.5, 'M-3 2Q-5 6 0 8')
}

function pearls(p: Pen, width: number, depth: number, count: number): void {
  for (let i = -count; i <= count; i++) {
    const t = i / count
    p.at(t * width, 6 + depth * (1 - t * t), 1 - 0.4 * Math.abs(t), pearl)
  }
}

const diamond: Mark = p => {
  p.stroke(INK, 1.2, 'M-12 0L0 -12L12 0L0 12Z')
  p.dot(TAPE, 0, 0, 1.4)
}

const foxMask: Mark = p => {
  p.fill(THREAD, 'M-16 -16L-6 -10Q0 -12 6 -10L16 -16L14 -5Q19 6 0 15Q-19 6 -14 -5Z')
  p.fill(TAPE, 'M-13 -11L-8 -8L-12 -5ZM13 -11L8 -8L12 -5ZM-3 -7L0 -10L3 -7L0 -2ZM-12 3L-5 6L-9 6ZM12 3L5 6L9 6Z')
  p.stroke(BASE, 1.8, 'M-11 -2Q-6 -3 -4 2M11 -2Q6 -3 4 2M-2 8L0 9L2 8')
}

const feather: Mark = p => {
  p.fill(INK, 'M0 12Q-10 5 -4 -8L0 -5L-3 -11Q-1 -16 5 -19Q11 -11 7 -4L3 -2L7 -2Q6 6 0 12')
  p.stroke(THREAD, 1.6, 'M-2 15L4 -14M-2 0L1 4L5 1')
}

const compass: Mark = p => {
  p.dot(TAPE, 0, 0, 13)
  p.dot(BASE, 0, 0, 11)
  for (let i = 0; i < 8; i++) p.at(0, 0, i % 2 ? 0.47 : 1, p => {
    p.fill(THREAD, 'M0 -17L4 0H0Z')
    p.fill(INK, 'M0 -17L-4 0H0Z')
  }, i * Math.PI / 4)
  p.dot(THREAD, 0, 0, 2.6)
}

const rosette: Mark = p => {
  for (let i = 0; i < 10; i++) p.at(0, 0, 1, p => {
    p.fill(INK, 'M0 0Q-9 -10 -3 -13L0 -11L3 -14Q9 -7 0 0')
    p.stroke(TAPE, 1.4, 'M0 -4L-2 -10')
  }, i * Math.PI / 5)
  p.at(0, 0, 1.5, pearl)
}

const stud: Mark = p => {
  p.fill(THREAD, 'M0 -7L4 0L0 7L-4 0Z')
  p.fill(INK, 'M0 -5L2.8 0H0Z')
}

function lacing(p: Pen, width: number, rows: number): void {
  for (let i = 0; i < rows; i++) {
    const y = 7 + i * 11, a = width - i * 2, b = a - 2
    if (i) p.stroke(TAPE, 2.6, `M${-b} ${y}l${a + b} -11M${b} ${y}l${-a - b} -11`)
    for (const side of [-1, 1]) {
      p.dot(THREAD, side * b, y, 2.9)
      p.dot(BASE, side * b, y, 1.2)
    }
  }
}

function chequered(p: Pen, y: number, size: number): void {
  p.band(THREAD, y, 2 * size)
  for (let x = -180; x < 180; x += size * 2) {
    p.rect(TAPE, x, y, size, size)
    p.rect(TAPE, x + size, y + size, size, size)
  }
}

export const nightPrints = {
  bridenight: {
    emblem: pearlDrop,
    cheeky: { original: [0xa775af, 0x3a223f, 0xe5baca, 0xfff5d5], alternate: [0xd78a74, 0x522137, 0xffc66e, 0xfff6d6] },
    brazilian: { original: [0x321f41, 0x98699b, 0xe4adf3, 0xffefc8], alternate: [0x61213c, 0xb45a53, 0xffb98c, 0xffeaae] },
    tBack: { original: [0x604367, 0xf1dbff, 0x23152f, 0xffeade], alternate: [0xba735d, 0xfff6de, 0x643649, 0xffcb86] },
    briefs: {
      finish: 'lace', original: [0x151121, 0x362e48, 0x8f87a0, 0xf0eafa], alternate: [0xffebda, 0xeecbb8, 0xc7825f, 0xffffef],
      paint(p) {
        p.repeat(24, 24, diamond)
        p.band(INK, 0, 8)
        pearls(p, 100, 34, 17)
        pearls(p, 74, 47, 12)
        p.at(0, 65, 1.1, pearlDrop)
      },
    },
    vCut: {
      finish: 'satin', edge: 'scalloped', original: [0x231936, 0x38304b, 0xa68aa5, 0xfff7fd], alternate: [0xffedd4, 0xc38166, 0xe4ad78, 0xfffdf1],
      paint(p) {
        p.band(TAPE, 5, 2)
        pearls(p, 36, 22, 6)
        p.at(0, 41, 0.95, pearlDrop)
      },
    },
  },
  kitsunenight: {
    emblem: foxMask,
    cheeky: { original: [0xb71b30, 0x2c101e, 0xffb631, 0xfff0c2], alternate: [0x1e98b4, 0x142347, 0x4de1ff, 0xeafffa] },
    brazilian: { original: [0x2b121f, 0x931329, 0xff9f25, 0xfff1e3], alternate: [0x101943, 0x1c729c, 0x4ccbe6, 0xfeffcf] },
    tBack: { original: [0xa30f28, 0xfdb838, 0x220e21, 0xfff2b2], alternate: [0x1a83ae, 0xedffff, 0x102553, 0xa8f6ff] },
    briefs: {
      finish: 'embroidery', original: [0x211526, 0x8e1424, 0xd53620, 0xffdb80], alternate: [0x194974, 0x2a6997, 0x50caff, 0xf4feff],
      paint(p) {
        p.repeat(32, 16, p => p.stroke(INK, 1.8, 'M-16 8A16 16 0 1 1 16 8M-11 8A11 11 0 1 1 11 8M-6 8A6 6 0 1 1 6 8'), true)
        p.band(TAPE, 0, 10)
        p.band(THREAD, 6, 2)
        p.at(0, 57, 1.46, foxMask)
      },
    },
    vCut: {
      finish: 'satin', edge: 'double', original: [0x280f1e, 0x951b23, 0xdc3021, 0xffcb63], alternate: [0x1a385e, 0x237fba, 0x6bcfff, 0xf3fcff],
      paint(p) {
        p.band(INK, 0, 16)
        for (let x = -144; x <= 144; x += 16) p.at(x, 9, 0.66, stud)
        p.at(0, 39, 0.89, foxMask)
      },
    },
  },
  gothnight: {
    emblem: stud,
    cheeky: { original: [0x8e1834, 0x1c101e, 0xd76483, 0xffdfd7], alternate: [0x663093, 0x241436, 0xdf91f2, 0xffedde] },
    brazilian: { original: [0x190e1d, 0x731630, 0xd9496e, 0xffdfd1], alternate: [0x21112d, 0x57227a, 0xba67dc, 0xffe8ff] },
    tBack: { original: [0x891031, 0xe76382, 0x120f1d, 0xfce8ed], alternate: [0x672598, 0xe7afff, 0x1b1029, 0xfde5ff] },
    briefs: {
      finish: 'velvet', original: [0x18111e, 0x3d1b2d, 0xca143a, 0xe1dce6], alternate: [0x281238, 0x572364, 0xbd5dff, 0xefe2ff],
      paint(p) {
        p.repeat(24, 24, diamond)
        p.fill(BASE, 'M-42 -5L-20 94H20L42 -5Z')
        lacing(p, 33, 7)
        p.at(0, 82, 1.1, bow)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'split', original: [0x17131b, 0x600d27, 0xcf1637, 0xddd9ef], alternate: [0x240e32, 0x7327b2, 0xb862ff, 0xefe6ff],
      paint(p) {
        lacing(p, 20, 4)
        p.at(0, 51, 1.2, stud)
      },
    },
  },
  racenight: {
    emblem: star,
    cheeky: { original: [0xd0233c, 0x1b142a, 0xf4f6ff, 0xffdf52], alternate: [0xff5a24, 0x192451, 0x41e2fb, 0xffffdc] },
    brazilian: { original: [0x21192a, 0xac1730, 0xff3741, 0xffe15d], alternate: [0x102249, 0x335083, 0xff702e, 0x69eeff] },
    tBack: { original: [0xef2640, 0x191827, 0xffece2, 0xffd952], alternate: [0x142653, 0x5ddaff, 0xff681b, 0xfff4cd] },
    briefs: {
      finish: 'sport', original: [0xbb122e, 0xff2848, 0x17151c, 0xf5f3f6], alternate: [0x1959ca, 0xff7a1a, 0x131837, 0xf8f8ff],
      paint(p) {
        p.fill(INK, 'M-133 3H-79L0 73L79 3H133L0 98Z')
        p.stroke(THREAD, 3.5, 'M-96 4L0 80L96 4')
        chequered(p, 4, 9)
        p.fill(TAPE, 'M-9 29H16L10 35L-6 58H-16L6 36H-14Z')
      },
    },
    vCut: {
      finish: 'sport', edge: 'dashed', original: [0x17151c, 0xe31e3d, 0x1c1621, 0xf5f3f6], alternate: [0x1e78e8, 0xff7a1a, 0x191434, 0xf8f8ff],
      paint(p) {
        chequered(p, 1, 6)
        p.stroke(INK, 5, 'M-38 16L0 41L38 16')
        p.stroke(THREAD, 2.5, 'M-24 36L0 51L24 36')
      },
    },
  },
  flamenconight: {
    emblem: rosette,
    cheeky: { original: [0xbe1530, 0x201025, 0xffb844, 0xffedd1], alternate: [0x2047b4, 0x0e193a, 0x95dcfc, 0xfff9ed] },
    brazilian: { original: [0x2d0e1e, 0xe72a38, 0xffca5d, 0xffefc3], alternate: [0x12183f, 0x3274f2, 0x92e1ff, 0xeaffff] },
    tBack: { original: [0xb5082c, 0xf4b846, 0x240c1a, 0xffe4ba], alternate: [0x1744c2, 0x9adcff, 0x131832, 0xf6fcff] },
    briefs: {
      finish: 'lace', original: [0x210e19, 0xce1026, 0x8b1022, 0xffc459], alternate: [0x0e1430, 0x204de0, 0x23326d, 0xdce9ff],
      paint(p) {
        p.band(TAPE, 0, 11)
        p.stroke(THREAD, 2, 'M-120 9Q-66 70 6 50T120 9')
        for (const x of [-44, -18, 12, 40]) p.at(x, 55 - 0.004 * x * x - 0.2 * x, Math.abs(x) < 20 ? 1.23 : 0.82, rosette, x * 0.13)
      },
    },
    vCut: {
      finish: 'satin', edge: 'scalloped', original: [0x1e101f, 0xd81329, 0x980e28, 0xffbc45], alternate: [0x13162a, 0x2a65ff, 0x1f328b, 0xf6f1ff],
      paint(p) {
        for (let x = -145; x < 155; x += 10) p.dot(TAPE, x, 10, 5.5)
        p.band(INK, 6, 4)
        p.at(0, 39, 1.06, rosette)
      },
    },
  },
  balletnight: {
    emblem: feather,
    cheeky: { original: [0x127577, 0x161831, 0x65d6ca, 0xe6fffb], alternate: [0xd38a85, 0x661d38, 0xffdfa5, 0xffffec] },
    brazilian: { original: [0x151a35, 0x269b94, 0x70dedc, 0xe6fffc], alternate: [0x6a1d38, 0xee9193, 0xffcb80, 0xfff4de] },
    tBack: { original: [0x14616d, 0x81e4db, 0x161632, 0xebfff2], alternate: [0xb96475, 0xffdab6, 0x793247, 0xfff5d9] },
    briefs: {
      finish: 'satin', original: [0x120f25, 0x26656c, 0x404269, 0xc5eeef], alternate: [0xffe3df, 0xe88c9e, 0xb56459, 0xfff9dd],
      paint(p) {
        for (const sign of [-1, 1]) for (let i = 0; i < 5; i++) p.at(sign * (10 + i * 14), 63 - i * 8, 1.4 - i * 0.12, feather, sign * (0.24 + i * 0.14))
        p.band(TAPE, 0, 9)
        p.at(0, 70, 1.26, bow)
      },
    },
    vCut: {
      finish: 'embroidery', edge: 'dotted', original: [0x191731, 0x287780, 0x386176, 0xe4fbff], alternate: [0xffe6e1, 0xeaa9a1, 0xb26469, 0xfff6e6],
      paint(p) {
        p.stroke(TAPE, 2.5, 'M-67 10Q0 61 67 10')
        p.at(-8, 35, 0.88, feather, -0.7)
        p.at(8, 35, 0.88, feather, 0.7)
        p.at(0, 48, 1, stud)
      },
    },
  },
  piratenight: {
    emblem: compass,
    cheeky: { original: [0x871d33, 0x28172a, 0xd09547, 0xffe298], alternate: [0x097977, 0x152939, 0xe6a562, 0xffefd2] },
    brazilian: { original: [0x291425, 0x9e2638, 0xe3a444, 0xffe49b], alternate: [0x122b41, 0x058783, 0xe69a59, 0xfff0b0] },
    tBack: { original: [0x701330, 0x25121f, 0xd49a43, 0xffe0a3], alternate: [0x087d77, 0x153142, 0xe69a55, 0xfff3c0] },
    briefs: {
      finish: 'embroidery', original: [0x3c0c25, 0x9d2537, 0xb47429, 0xffdc81], alternate: [0x0c3647, 0x168886, 0xba803e, 0xfff2d4],
      paint(p) {
        for (let x = -180; x <= 260; x += 18) p.stroke(INK, 4.5, `M${x} 0l-110 208`)
        p.band(TAPE, 0, 9)
        p.at(0, 57, 1.68, compass, -0.27)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'dashed', original: [0x19141f, 0x961134, 0xb76c26, 0xffd376], alternate: [0x0a3546, 0x34a794, 0xa46329, 0xffdfac],
      paint(p) {
        p.stroke(TAPE, 2.5, 'M-80 4Q0 47 80 4')
        p.at(0, 42, 1, compass)
      },
    },
  },
  witchnight: {
    emblem: crescent,
    cheeky: { original: [0x763d9a, 0x251331, 0xe990fb, 0xffd659], alternate: [0x128576, 0x231a32, 0x89ffc1, 0xffb375] },
    brazilian: { original: [0x280d3c, 0x7935a4, 0xdc7afd, 0xffc34d], alternate: [0x16352f, 0x157269, 0x7ffac0, 0xffab63] },
    tBack: { original: [0x57176d, 0xe69dff, 0x1d0b32, 0xffbf4a], alternate: [0x116252, 0xb1ffcd, 0x351929, 0xffa86a] },
    briefs: {
      finish: 'velvet', original: [0x210d30, 0x813caa, 0xc68436, 0xffd784], alternate: [0x0b2a32, 0x27846d, 0xba612f, 0xf7b880],
      paint(p) {
        p.stroke(INK, 1.7, 'M-119 33L-75 23L-47 63L0 48L32 73L65 31L109 27')
        for (const [x, y] of [[-119, 33], [-75, 23], [-47, 63], [32, 73], [65, 31], [109, 27]]) p.at(x, y, 0.56, star)
        p.dot(BASE, 0, 49, 23)
        p.at(0, 49, 1.85, crescent, -0.42)
        p.at(7, 45, 0.68, star)
        p.band(TAPE, 4, 3)
      },
    },
    vCut: {
      finish: 'lace', edge: 'dotted', original: [0x2d1148, 0x8749ae, 0xbb822a, 0xffde82], alternate: [0x103b31, 0x62b895, 0xc77747, 0xffcca2],
      paint(p) {
        p.band(INK, 4, 9)
        for (let x = -100; x <= 100; x += 20) p.at(x, 9, 0.4, star)
        p.at(0, 39, 1.34, crescent, -0.65)
        p.at(5, 35, 0.47, star)
      },
    },
  },
  campusnight: {
    emblem: diamond,
    cheeky: { original: [0xb92945, 0x24172f, 0xffba95, 0xffe58b], alternate: [0x158e83, 0x182241, 0xadeecf, 0xffc96d] },
    brazilian: { original: [0x28142a, 0xd9375a, 0xffab91, 0xffedac], alternate: [0x131d3b, 0x32c4b4, 0x7cfac9, 0xffc459] },
    tBack: { original: [0xa42448, 0xf2b4a2, 0x24152d, 0xffd98d], alternate: [0x087e75, 0x92efe1, 0x121a38, 0xfecd7a] },
    briefs: {
      finish: 'cotton', original: [0x24172c, 0x842042, 0x3a1930, 0xffce79], alternate: [0x132c35, 0x14735f, 0x173944, 0xffdb91],
      paint(p) {
        p.repeat(36, 40, diamond, true)
        p.band(TAPE, 0, 16)
        p.band(THREAD, 11, 1.5)
      },
    },
    vCut: {
      finish: 'sport', edge: 'double', original: [0x47172e, 0x9a244b, 0x1e1526, 0xffcc72], alternate: [0x154144, 0x158273, 0x0c2233, 0xffdb91],
      paint(p) {
        p.band(INK, 4, 11)
        for (let x = -160; x <= 160; x += 32) p.at(x, 11, 0.72, diamond)
        p.band(THREAD, 19, 1.5)
      },
    },
  },
  serafukunight: {
    emblem: crescent,
    cheeky: { original: [0x263dad, 0x141737, 0x96e9ff, 0xffda55], alternate: [0x9e2140, 0x331530, 0xffa665, 0xfff3a1] },
    brazilian: { original: [0x141733, 0x344ac4, 0x56cdff, 0xffdf68], alternate: [0x38132a, 0x9f1c43, 0xff9364, 0xffed83] },
    tBack: { original: [0x2747ac, 0xb6f6ff, 0x111637, 0xffd56b], alternate: [0xa2143e, 0xffc376, 0x39142d, 0xfff193] },
    briefs: {
      finish: 'sport', original: [0x161540, 0x4645b7, 0x82efff, 0xffe495], alternate: [0x381637, 0xa7204b, 0xff9160, 0xffdd89],
      paint(p) {
        for (let y = 9; y < 80; y += 16) p.stroke(INK, 3, `M-180 ${y}q30 -14 60 0t60 0t60 0t60 0t60 0t60 0`)
        p.band(TAPE, 5, 3)
        p.at(0, 37, 1.35, crescent, -0.45)
      },
    },
    vCut: {
      finish: 'sport', edge: 'double', original: [0x18205a, 0x4546ba, 0x66dcf5, 0xffe495], alternate: [0x581634, 0xb31835, 0xff945a, 0xffdd89],
      paint(p) {
        p.band(INK, 4, 12)
        p.band(TAPE, 14, 3)
        for (let x = -144; x <= 144; x += 36) p.at(x, 10, 0.48, star)
      },
    },
  },
  silkmoth: {
    emblem: bow,
    cheeky: { original: [0x7449bd, 0x281553, 0x89f6d2, 0xf9ddff], alternate: [0xc4376b, 0x521532, 0xffd493, 0xff9dba] },
    brazilian: { original: [0x27114e, 0x6a44c9, 0x65e4c3, 0xecd4ff], alternate: [0x55172d, 0xb62a53, 0xff975e, 0xffedbd] },
    tBack: { original: [0x5726af, 0xa8fff0, 0x26134c, 0xd7bdff], alternate: [0xb92761, 0xffdfb0, 0x531233, 0xff9a88] },
    briefs: {
      finish: 'satin', original: [0x251952, 0x6e52ad, 0x9676d8, 0xb7ffec], alternate: [0x912957, 0xe47178, 0xffae87, 0xfff3c2],
      paint(p) {
        p.repeat(42, 38, q => {
          q.fill(INK, 'M0 1Q-20 -16 -18 -6Q-16 3 -9 3L-13 11Q-3 10 0 1Q3 10 13 11L9 3Q16 3 18 -6Q20 -16 0 1')
          for (const x of [-10, 10]) q.dot(TAPE, x, -3, 2.6)
          q.dot(THREAD, 0, 1, 1.2, 4)
        }, true)
        p.band(TAPE, 0, 11)
        p.at(0, 10, 1.25, bow)
      },
    },
    vCut: {
      finish: 'lace', edge: 'scalloped', original: [0x311963, 0x7451c2, 0x9e85e2, 0x9bf8ec], alternate: [0xaa3654, 0xec7881, 0xffb381, 0xfff4c7],
      paint(p) {
        p.band(INK, 0, 22)
        for (let x = -168; x <= 168; x += 28) p.at(x, 12, 0.7, stud)
        p.band(TAPE, 20, 2)
        p.at(0, 41, 1.1, crescent, -0.35)
      },
    },
  },
} satisfies Partial<Record<BaseId, Design>>
