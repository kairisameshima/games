import type { BaseId } from './outfits.ts'
import { BASE, INK, TAPE, THREAD, type Design, type Mark, type Pen } from './thread.ts'

// --- O11 walkoff: a lipstick-kiss print left on an oversized shirttail. ---
const kiss: Mark = p => {
  p.fill(INK, 'M0 -4Q-3 -8 -6 -5Q-12 -2 -12 2Q-12 8 -5 8Q-2 9 0 7Q2 9 5 8Q12 8 12 2Q12 -2 6 -5Q3 -8 0 -4Z')
  p.fill(TAPE, 'M0 -2Q-2 -5 -4 -3Q-7 -1 -7 1Q-7 5 -3 5Q-1 5.5 0 4Q1 5.5 3 5Q7 5 7 1Q7 -1 4 -3Q2 -5 0 -2Z')
  p.dot(THREAD, -6, -3, 1.1, 1.8)
  p.dot(THREAD, 5.5, -2.5, 0.9, 1.5)
}

function crossLace(p: Pen, rows: number): void {
  for (let i = 0; i < rows; i++) {
    const y = 8 + i * 13
    p.stroke(TAPE, 2.6, `M-30 ${y}L30 ${y + 11}M30 ${y}L-30 ${y + 11}`)
    p.dot(INK, -30, y, 2.2)
    p.dot(INK, 30, y, 2.2)
  }
}

// --- O12 whaletail: a Y2K rhinestone butterfly with curled antennae. ---
const butterfly: Mark = p => {
  p.fill(THREAD, 'M-1 -1Q-6 -17 -16 -14Q-23 -10 -15 -2Q-9 3 -1 -1Z')
  p.fill(THREAD, 'M-1 1Q-5 16 -14 15Q-22 13 -15 5Q-8 0 -1 1Z')
  p.fill(THREAD, 'M1 -1Q6 -17 16 -14Q23 -10 15 -2Q9 3 1 -1Z')
  p.fill(THREAD, 'M1 1Q5 16 14 15Q22 13 15 5Q8 0 1 1Z')
  p.fill(TAPE, 'M-1 -1Q-4 -11 -10 -9Q-14 -7 -10 -3Q-6 0 -1 -1Z')
  p.fill(TAPE, 'M1 -1Q4 -11 10 -9Q14 -7 10 -3Q6 0 1 -1Z')
  p.fill(INK, 'M0 -13L1.6 0L0 12L-1.6 0Z')
  p.stroke(INK, 1, 'M-0.8 -12Q-5 -17 -3.5 -20M0.8 -12Q5 -17 3.5 -20')
  p.dot(INK, -3.5, -20, 0.9)
  p.dot(INK, 3.5, -20, 0.9)
}

// --- O13 viponly: a layered VIP star draped with a velvet rope swag. ---
const vipStar: Mark = p => {
  p.fill(TAPE, 'M0 -14L4.2 -4.62L14 -4.2L6.58 2.38L8.68 12.6L0 7L-8.68 12.6L-6.58 2.38L-14 -4.2L-4.2 -4.62Z')
  p.fill(INK, 'M0 -6.5L1.95 -2.145L6.5 -1.95L3.055 1.105L4.03 5.85L0 3.25L-4.03 5.85L-3.055 1.105L-6.5 -1.95L-1.95 -2.145Z')
  p.stroke(THREAD, 1.6, 'M-15 15Q0 22 15 15')
  p.dot(THREAD, -15, 15, 1.5)
  p.dot(THREAD, 15, 15, 1.5)
}

// --- O14 sincity: a bold spade pip for the crossed-lace corset panel. ---
const spade: Mark = p => {
  p.fill(INK, 'M0 -13Q14 -3 10 6Q7 12 0 9Q-7 12 -10 6Q-14 -3 0 -13Z')
  p.fill(INK, 'M0 7Q-3 13 -9 12Q-3 16 0 9Q3 16 9 12Q3 13 0 7Z')
  p.dot(TAPE, 0, -2, 1.7)
  p.stroke(BASE, 1.3, 'M0 9L0 15')
}

// --- O15 wetwild: a lightning bolt struck through a raindrop. ---
const raindrop: Mark = p => {
  p.fill(TAPE, 'M0 -15Q11 0 9 7A9.5 9.5 0 0 1 -9 7Q-11 0 0 -15Z')
  p.fill(INK, 'M0 -11Q8 1 6 6A6.5 6.5 0 0 1 -6 6Q-8 1 0 -11Z')
  p.fill(BASE, 'M2 -9L-4 1H0L-3 10L6 -1H1Z')
  p.dot(THREAD, -4, -5, 1, 1.4)
}

// --- O16 baddecisions: a flaming skull for the torn, leopard-spotted mini. ---
const skull: Mark = p => {
  p.fill(THREAD, 'M-8 -19Q-12 -25 -7 -29Q-9 -24 -3 -24Q-6 -30 0 -33Q-3 -26 3 -25Q0 -31 6 -28Q2 -23 7 -21Q10 -24 9 -19Z')
  p.fill(TAPE, 'M-10 -10Q-10 -20 0 -20Q10 -20 10 -10Q10 -2 6 2L7 10L4 7L2 11L0 7L-2 11L-4 7L-7 10L-6 2Q-10 -2 -10 -10Z')
  p.dot(INK, -4, -9, 2, 2.6)
  p.dot(INK, 4, -9, 2, 2.6)
  p.fill(INK, 'M-1.3 -4L0 1L1.3 -4Z')
}

function leopardSpot(p: Pen): void {
  p.fill(TAPE, 'M-5 -3Q-6 2 -1 4Q5 6 6 0Q6 -5 0 -5Q-4 -5 -5 -3Z')
  p.dot(BASE, 0, 0, 1.6, 2.1)
}

// --- O17 privatedance: a fan of gold ray-diamonds around a rhinestone. ---
const fan: Mark = p => {
  for (let i = -3; i <= 3; i++) p.at(0, 0, 1, q => {
    q.fill(TAPE, 'M0 0L-2.2 -15L0 -18L2.2 -15Z')
  }, i * 0.26)
  p.dot(INK, 0, 0, 3.4)
  p.dot(THREAD, 0, 0, 1.4)
}

function chainLine(p: Pen, x0: number, y0: number, x1: number, y1: number, count: number): void {
  for (let i = 0; i <= count; i++) {
    const t = i / count
    p.dot(TAPE, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, 2.6, 1.9)
  }
}

// --- O18 roomservice: a sakura spray over a golden hotel key and ribbon. ---
const sakuraKey: Mark = p => {
  for (let i = 0; i < 5; i++) p.at(0, -10, 0.9, q => {
    q.fill(TAPE, 'M0 0Q-4 -2 -5 -8Q-5.5 -11 -1.3 -10L0 -8L1.3 -10Q5.5 -11 5 -8Q4 -2 0 0Z')
    q.dot(INK, 0, -4, 0.6)
  }, i * 2 * Math.PI / 5)
  p.dot(INK, 0, -10, 1.6)
  p.fill(INK, 'M-1.8 -2Q-1.8 -8 0 -8Q1.8 -8 1.8 -2L1.8 13H-1.8Z')
  p.dot(BASE, 0, -5, 2.1)
  p.fill(INK, 'M-1.8 8H3L3 11H-1.8ZM-1.8 12H4L4 15H-1.8Z')
  p.fill(THREAD, 'M-7 15L-1 11L-1 18L-7 22ZM7 15L1 11L1 18L7 22Z')
}

function plume(p: Pen, x: number, y: number, scale: number, rot: number): void {
  p.at(x, y, scale, q => {
    q.stroke(TAPE, 1.6, 'M0 14L0 -14')
    for (let i = -5; i <= 5; i++) q.stroke(THREAD, 1.1, `M0 ${i * 2.4}L${6 - Math.abs(i) * 0.6} ${i * 2.4 - 2}`)
  }, rot)
}

// --- O19 nostrings: oversized interlocking rings, each eclipsed dark. ---
function ringPath(cx: number, r: number): string {
  return `M${cx - r} 0A${r} ${r} 0 1 1 ${cx + r} 0A${r} ${r} 0 1 1 ${cx - r} 0`
}

const rings: Mark = p => {
  p.stroke(TAPE, 3, ringPath(-6, 7) + ringPath(6, 7))
  p.dot(INK, -6, 0, 4)
  p.dot(INK, 6, 0, 4)
  p.dot(THREAD, -7.5, -1.6, 1.2, 2)
  p.dot(THREAD, 4.8, -1.6, 1.2, 2)
}

// --- O20 beachclub: a fluted seashell rising into a ray-lined sunrise. ---
const shell: Mark = p => {
  p.fill(TAPE, 'M0 11Q-13 11 -13 -2Q-13 -14 0 -16Q13 -14 13 -2Q13 11 0 11Z')
  for (const i of [-4, -2, 0, 2, 4]) p.stroke(INK, 1.1, `M${i * 2.4} 10Q${i * 1.6} -2 0 -15`)
  p.fill(INK, 'M-3 9Q0 13 3 9L2 11H-2Z')
  p.stroke(THREAD, 1.6, 'M-9 -20L-11 -24M9 -20L11 -24M0 -22L0 -26M-15 -16L-18 -19M15 -16L18 -19')
  p.dot(THREAD, 0, -16, 5)
}

function crochetRow(p: Pen, y: number, r: number): void {
  for (let x = -170; x <= 170; x += r * 2) p.stroke(TAPE, 1.4, `M${x - r} ${y}A${r} ${r} 0 0 0 ${x + r} ${y}`)
}

function palmFrond(p: Pen, x: number, y: number, scale: number, rot: number): void {
  p.at(x, y, scale, q => {
    q.stroke(THREAD, 1.6, 'M0 0L0 -20')
    for (let i = 1; i <= 4; i++) {
      q.stroke(THREAD, 1.3, `M0 ${-i * 4}Q${6 + i} ${-i * 4 - 3} ${10 + i * 2} ${-i * 4 - 8}`)
      q.stroke(THREAD, 1.3, `M0 ${-i * 4}Q${-6 - i} ${-i * 4 - 3} ${-10 - i * 2} ${-i * 4 - 8}`)
    }
  }, rot)
}

export const velvetPrints = {
  walkoff: {
    emblem: kiss,
    cheeky: { original: [0x21172c, 0xfa395a, 0x961535, 0xfff6e9], alternate: [0x151e42, 0x56fce2, 0x057d85, 0xd6f4ff] },
    brazilian: { original: [0xfff6e9, 0x961535, 0xfa395a, 0x21172c], alternate: [0xd6f4ff, 0x057d85, 0x56fce2, 0x151e42] },
    tBack: { original: [0x21172c, 0xe5b668, 0x961535, 0xfa395a], alternate: [0x151e42, 0xd0daf3, 0x057d85, 0x56fce2] },
    briefs: {
      finish: 'satin', original: [0xfff6e9, 0xfa395a, 0x21172c, 0xe5b668], alternate: [0xd6f4ff, 0x151e42, 0xd0daf3, 0x057d85],
      paint(p) {
        p.band(TAPE, 0, 9)
        p.stroke(INK, 2, 'M-150 9Q-100 16 -60 10T20 14T100 9T150 14')
        p.fill(INK, 'M-10 9L10 9L5 40L0 56L-5 40Z')
        p.stroke(TAPE, 1.6, 'M-10 9L10 9M-7 25L7 25')
        p.at(-55, 46, 1.3, kiss, -0.18)
        p.at(70, 64, 0.85, kiss, 0.35)
        p.at(-20, 78, 0.6, kiss, 0.1)
        p.at(100, 20, 0.5, kiss, -0.4)
      },
    },
    vCut: {
      finish: 'lace', edge: 'scalloped', original: [0x961535, 0xfff6e9, 0xe5b668, 0x21172c], alternate: [0x151e42, 0xd6f4ff, 0xd0daf3, 0x057d85],
      paint(p) {
        p.band(TAPE, 4, 3)
        p.stroke(INK, 1.4, 'M-80 8Q-40 20 0 10T80 8')
        p.rect(THREAD, -170, 10, 70, 90)
        p.stroke(TAPE, 1.2, 'M110 10V96M126 10V96M142 10V96')
        p.at(0, 42, 1.15, kiss, -0.1)
      },
    },
  },
  whaletail: {
    emblem: butterfly,
    cheeky: { original: [0x315588, 0xff68b9, 0xece4ff, 0x99eaff], alternate: [0xb085ff, 0xc0ff30, 0xeaf3ff, 0x1b2236] },
    brazilian: { original: [0xece4ff, 0x315588, 0xff68b9, 0x241532], alternate: [0xeaf3ff, 0x1b2236, 0xc0ff30, 0xb085ff] },
    tBack: { original: [0x241532, 0x99eaff, 0xff68b9, 0xece4ff], alternate: [0x1b2236, 0xeaf3ff, 0xc0ff30, 0xb085ff] },
    briefs: {
      finish: 'cotton', original: [0x241532, 0x315588, 0xff68b9, 0x99eaff], alternate: [0x1b2236, 0xb085ff, 0xc0ff30, 0xeaf3ff],
      paint(p) {
        p.band(TAPE, 0, 7)
        for (let x = -150; x <= 150; x += 30) p.dot(THREAD, x, 4, 2.2)
        p.fill(INK, 'M-46 7H46L62 90Q0 110 -62 90Z')
        p.stroke(TAPE, 2, 'M-46 7L-62 90M46 7L62 90')
        p.at(0, 46, 1.5, butterfly)
        p.stroke(THREAD, 1.6, 'M-70 60Q-85 50 -78 38')
        p.stroke(THREAD, 1.6, 'M70 60Q85 50 78 38')
      },
    },
    vCut: {
      finish: 'metallic', edge: 'dashed', original: [0x315588, 0xff68b9, 0x99eaff, 0xece4ff], alternate: [0x1b2236, 0xc0ff30, 0xb085ff, 0xeaf3ff],
      paint(p) {
        p.band(INK, 0, 14)
        p.stroke(TAPE, 2.2, 'M-160 14Q-80 22 0 15T160 14')
        p.at(0, 13, 1.1, butterfly)
        p.stroke(THREAD, 1.4, 'M-120 10Q-135 2 -125 -6')
        p.stroke(THREAD, 1.4, 'M120 10Q135 2 125 -6')
        p.at(0, 44, 0.7, butterfly, 0.5)
      },
    },
  },
  viponly: {
    emblem: vipStar,
    cheeky: { original: [0xffd2ef, 0x5a0844, 0xfa2798, 0xc9defb], alternate: [0x81ffdf, 0x271451, 0x7936e7, 0xeaf4ff] },
    brazilian: { original: [0xc9defb, 0xfa2798, 0x5a0844, 0xffd2ef], alternate: [0xeaf4ff, 0x7936e7, 0x271451, 0x81ffdf] },
    tBack: { original: [0x5a0844, 0xc9defb, 0xffd2ef, 0xfa2798], alternate: [0x271451, 0xeaf4ff, 0x81ffdf, 0x7936e7] },
    briefs: {
      finish: 'velvet', original: [0x5a0844, 0xfa2798, 0xffd2ef, 0xc9defb], alternate: [0x271451, 0x7936e7, 0x81ffdf, 0xeaf4ff],
      paint(p) {
        const posts = [-144, -96, -48, 0, 48, 96, 144]
        for (const x of posts) p.dot(TAPE, x, 6, 2.6)
        for (let i = 0; i < posts.length - 1; i++) p.stroke(TAPE, 2, `M${posts[i]} 6Q${(posts[i] + posts[i + 1]) / 2} 20 ${posts[i + 1]} 6`)
        p.band(INK, 18, 5)
        for (let i = -5; i <= 5; i++) p.dot(THREAD, i * 26, 40 + (i % 2) * 10, 1.6)
        p.at(0, 60, 1.6, vipStar)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'double', original: [0xfa2798, 0x5a0844, 0xc9defb, 0xffd2ef], alternate: [0x7936e7, 0x271451, 0xeaf4ff, 0x81ffdf],
      paint(p) {
        p.band(TAPE, 2, 3)
        for (let x = -120; x <= 120; x += 40) p.at(x, 10, 0.5, vipStar)
        p.stroke(INK, 3, 'M-70 8Q0 26 70 8')
        p.at(0, 34, 1.3, vipStar)
      },
    },
  },
  sincity: {
    emblem: spade,
    cheeky: { original: [0xda113c, 0x181522, 0x71092a, 0xe7af5d], alternate: [0xfff2dd, 0x10244b, 0x224fcb, 0xd1e8ff] },
    brazilian: { original: [0xe7af5d, 0x71092a, 0xda113c, 0x181522], alternate: [0xd1e8ff, 0x10244b, 0x224fcb, 0xfff2dd] },
    tBack: { original: [0x181522, 0xe7af5d, 0xda113c, 0x71092a], alternate: [0x10244b, 0xfff2dd, 0x224fcb, 0xd1e8ff] },
    briefs: {
      finish: 'satin', original: [0x181522, 0xda113c, 0xe7af5d, 0x71092a], alternate: [0x10244b, 0x224fcb, 0xd1e8ff, 0xfff2dd],
      paint(p) {
        p.band(INK, 0, 8)
        for (let x = -150; x <= 150; x += 25) p.dot(TAPE, x, 4, 1.8)
        crossLace(p, 6)
        p.at(0, 95, 1.4, spade)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'split', original: [0x71092a, 0xe7af5d, 0x181522, 0xda113c], alternate: [0x224fcb, 0xd1e8ff, 0x10244b, 0xfff2dd],
      paint(p) {
        p.band(TAPE, 4, 3)
        p.fill(INK, 'M-90 10L90 10L70 34L-70 34Z')
        p.dot(TAPE, 0, 22, 5)
        p.dot(BASE, 0, 22, 2.6)
        p.at(0, 50, 1.2, spade)
      },
    },
  },
  wetwild: {
    emblem: raindrop,
    cheeky: { original: [0xe6ff35, 0x063650, 0x12dcdb, 0xb2fcff], alternate: [0xff7224, 0x211738, 0x9131e8, 0xffa0cf] },
    brazilian: { original: [0xb2fcff, 0x063650, 0x12dcdb, 0xe6ff35], alternate: [0xffa0cf, 0x9131e8, 0x211738, 0xff7224] },
    tBack: { original: [0x063650, 0x12dcdb, 0xe6ff35, 0xb2fcff], alternate: [0x211738, 0x9131e8, 0xff7224, 0xffa0cf] },
    briefs: {
      finish: 'sport', original: [0x063650, 0xe6ff35, 0x12dcdb, 0xb2fcff], alternate: [0x211738, 0xff7224, 0x9131e8, 0xffa0cf],
      paint(p) {
        p.band(TAPE, 0, 10)
        p.stroke(INK, 5, 'M-150 10L-130 90M150 10L130 90')
        p.at(-90, 30, 0.8, raindrop)
        p.at(-40, 55, 1.1, raindrop)
        p.at(20, 40, 0.6, raindrop)
        p.at(70, 65, 0.9, raindrop)
        p.at(-10, 85, 0.5, raindrop)
        p.stroke(THREAD, 3, 'M-20 95L10 70L-5 70L25 40')
      },
    },
    vCut: {
      finish: 'satin', edge: 'dotted', original: [0x12dcdb, 0x063650, 0xb2fcff, 0xe6ff35], alternate: [0x9131e8, 0x211738, 0xffa0cf, 0xff7224],
      paint(p) {
        p.band(INK, 4, 6)
        for (let x = -160; x <= 160; x += 20) p.dot(TAPE, x, 16 + ((x / 20) % 2) * 6, 1.6)
        p.at(0, 44, 1.3, raindrop)
      },
    },
  },
  baddecisions: {
    emblem: skull,
    cheeky: { original: [0xfd3439, 0x201c24, 0xdf9648, 0xfcdfbd], alternate: [0xff6fa0, 0x2a1340, 0x3effef, 0xfcdfbd] },
    brazilian: { original: [0xdf9648, 0x201c24, 0xfd3439, 0xfcdfbd], alternate: [0x3effef, 0x2a1340, 0xff6fa0, 0xfcdfbd] },
    tBack: { original: [0x201c24, 0xfcdfbd, 0xfd3439, 0xdf9648], alternate: [0x2a1340, 0xfcdfbd, 0xff6fa0, 0x3effef] },
    briefs: {
      finish: 'embroidery', original: [0x201c24, 0xfd3439, 0xdf9648, 0xfcdfbd], alternate: [0x2a1340, 0x3effef, 0xff6fa0, 0xfcdfbd],
      paint(p) {
        p.repeat(30, 22, leopardSpot, true)
        p.band(INK, 0, 9)
        p.stroke(THREAD, 1.3, 'M-120 14Q-100 30 -110 50Q-120 65 -100 80')
        p.stroke(THREAD, 1.3, 'M120 14Q100 30 110 50Q120 65 100 80')
        p.at(0, 70, 1.5, skull)
      },
    },
    vCut: {
      finish: 'lace', edge: 'dashed', original: [0x201c24, 0xdf9648, 0xfd3439, 0xfcdfbd], alternate: [0x2a1340, 0xff6fa0, 0x3effef, 0xfcdfbd],
      paint(p) {
        for (let x = -170; x <= 170; x += 14) p.stroke(TAPE, 1.1, `M${x} 2L${x + 30} ${34 + (Math.abs(x) % 28)}`)
        for (let x = -170; x <= 170; x += 14) p.stroke(TAPE, 1.1, `M${x} ${34 + (Math.abs(x) % 28)}L${x + 30} 2`)
        p.band(INK, 0, 6)
        p.at(0, 42, 1.1, skull)
      },
    },
  },
  privatedance: {
    emblem: fan,
    cheeky: { original: [0xffe9ac, 0x311625, 0xf1b944, 0x9f288b], alternate: [0xeeffff, 0x111933, 0xcde2f2, 0x2affda] },
    brazilian: { original: [0xf1b944, 0x9f288b, 0xffe9ac, 0x311625], alternate: [0xcde2f2, 0x111933, 0x2affda, 0xeeffff] },
    tBack: { original: [0x311625, 0xffe9ac, 0x9f288b, 0xf1b944], alternate: [0x111933, 0xeeffff, 0x2affda, 0xcde2f2] },
    briefs: {
      finish: 'metallic', original: [0x311625, 0xf1b944, 0x9f288b, 0xffe9ac], alternate: [0x111933, 0xcde2f2, 0x2affda, 0xeeffff],
      paint(p) {
        p.band(INK, 0, 7)
        chainLine(p, -150, 10, 150, 10, 20)
        for (let x = -140; x <= 140; x += 35) p.dot(THREAD, x, 20, 1.8)
        p.at(0, 60, 1.6, fan)
      },
    },
    vCut: {
      finish: 'satin', edge: 'double', original: [0x9f288b, 0xf1b944, 0x311625, 0xffe9ac], alternate: [0x2affda, 0x111933, 0xcde2f2, 0xeeffff],
      paint(p) {
        chainLine(p, -90, 8, 0, 26, 7)
        chainLine(p, 90, 8, 0, 26, 7)
        p.at(0, 44, 1.2, fan)
      },
    },
  },
  roomservice: {
    emblem: sakuraKey,
    cheeky: { original: [0xff95a7, 0x181225, 0xb11145, 0xebc568], alternate: [0x95f8ec, 0x211239, 0x008882, 0xffc49e] },
    brazilian: { original: [0xebc568, 0xb11145, 0x181225, 0xff95a7], alternate: [0xffc49e, 0x008882, 0x211239, 0x95f8ec] },
    tBack: { original: [0x181225, 0xebc568, 0xff95a7, 0xb11145], alternate: [0x211239, 0xffc49e, 0x95f8ec, 0x008882] },
    briefs: {
      finish: 'satin', original: [0x181225, 0xb11145, 0xebc568, 0xff95a7], alternate: [0x211239, 0x95f8ec, 0x008882, 0xffc49e],
      paint(p) {
        p.band(TAPE, 0, 8)
        plume(p, -120, 50, 1.3, -0.3)
        plume(p, 120, 50, 1.3, 0.3)
        plume(p, -70, 85, 0.9, -0.15)
        plume(p, 70, 85, 0.9, 0.15)
        p.at(0, 55, 1.5, sakuraKey)
      },
    },
    vCut: {
      finish: 'embroidery', edge: 'scalloped', original: [0xb11145, 0x181225, 0xff95a7, 0xebc568], alternate: [0x008882, 0x95f8ec, 0x211239, 0xffc49e],
      paint(p) {
        p.band(INK, 2, 5)
        p.stroke(TAPE, 2, 'M-150 8Q-75 24 0 14T150 8')
        p.at(-100, 14, 0.5, sakuraKey, -0.2)
        p.at(100, 14, 0.5, sakuraKey, 0.2)
        p.at(0, 40, 1.2, sakuraKey)
      },
    },
  },
  nostrings: {
    emblem: rings,
    cheeky: { original: [0xf13bd9, 0x160f28, 0x5e18b2, 0xfdc54a], alternate: [0xffd544, 0x3e1728, 0xff3f26, 0xffe197] },
    brazilian: { original: [0xfdc54a, 0x5e18b2, 0xf13bd9, 0x160f28], alternate: [0xffe197, 0xff3f26, 0xffd544, 0x3e1728] },
    tBack: { original: [0x160f28, 0xfdc54a, 0xf13bd9, 0x5e18b2], alternate: [0x3e1728, 0xffe197, 0xffd544, 0xff3f26] },
    briefs: {
      finish: 'sport', original: [0x160f28, 0xf13bd9, 0xfdc54a, 0x5e18b2], alternate: [0x3e1728, 0xff3f26, 0xffe197, 0xffd544],
      paint(p) {
        p.band(TAPE, 0, 6)
        p.stroke(INK, 7, 'M-150 6L-90 90M-70 6L-10 90M10 6L70 90M90 6L150 90')
        for (let i = -4; i <= 4; i++) p.dot(THREAD, i * 30, 30, 1.4)
        p.at(0, 70, 1.5, rings)
      },
    },
    vCut: {
      finish: 'lace', edge: 'split', original: [0x5e18b2, 0xf13bd9, 0x160f28, 0xfdc54a], alternate: [0xff3f26, 0x3e1728, 0xffd544, 0xffe197],
      paint(p) {
        p.band(INK, 0, 5)
        for (let x = -170; x < 0; x += 14) for (let y = 10; y <= 60; y += 12) p.dot(TAPE, x, y, 1.3)
        p.rect(TAPE, 4, 10, 170, 6)
        p.at(0, 40, 1.2, rings)
      },
    },
  },
  beachclub: {
    emblem: shell,
    cheeky: { original: [0xf5bb49, 0x017c80, 0xff6349, 0xffeaca], alternate: [0xcfe5ff, 0x1735ac, 0xff529f, 0xd7faff] },
    brazilian: { original: [0xff6349, 0x017c80, 0xf5bb49, 0xffeaca], alternate: [0xff529f, 0x1735ac, 0xcfe5ff, 0xd7faff] },
    tBack: { original: [0xffeaca, 0xff6349, 0x017c80, 0xf5bb49], alternate: [0xd7faff, 0xff529f, 0x1735ac, 0xcfe5ff] },
    briefs: {
      finish: 'metallic', original: [0xffeaca, 0x017c80, 0xf5bb49, 0xff6349], alternate: [0xd7faff, 0x1735ac, 0xcfe5ff, 0xff529f],
      paint(p) {
        crochetRow(p, 6, 9)
        p.band(INK, 14, 3)
        palmFrond(p, -130, 70, 0.9, -0.1)
        palmFrond(p, 130, 70, 0.9, 0.1)
        p.at(0, 55, 1.5, shell)
      },
    },
    vCut: {
      finish: 'lace', edge: 'dotted', original: [0x017c80, 0xff6349, 0xffeaca, 0xf5bb49], alternate: [0x1735ac, 0xff529f, 0xd7faff, 0xcfe5ff],
      paint(p) {
        p.band(TAPE, 0, 6)
        crochetRow(p, 10, 7)
        p.at(0, 38, 1.2, shell)
      },
    },
  },
} satisfies Partial<Record<BaseId, Design>>
