import type { BaseId } from './outfits.ts'
import { BASE, INK, TAPE, THREAD, bow, crescent, heart, star, type Design, type Mark, type Pen } from './thread.ts'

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

// --- O21 badhabit: a radiant cathedral cross flanked by pointed stained-glass arches. ---
const cathedralCross: Mark = p => {
  p.fill(INK, 'M-2.2 -24L2.2 -24L2.2 -7L9 -7L9 -2.2L2.2 -2.2L2.2 18L-2.2 18L-2.2 -2.2L-9 -2.2L-9 -7L-2.2 -7Z')
  p.fill(TAPE, 'M-19 4Q-21 -9 -13 -15Q-5 -9 -7 4Q-13 7 -19 4Z')
  p.fill(TAPE, 'M19 4Q21 -9 13 -15Q5 -9 7 4Q13 7 19 4Z')
  p.dot(THREAD, -13, -14, 1.5)
  p.dot(THREAD, 13, -14, 1.5)
  p.dot(THREAD, 0, -25, 1.7)
}

// --- O22 splithare: a horned hare split black and violet, ears tipped with hearts. ---
const hornedHare: Mark = p => {
  p.fill(INK, 'M-3 20Q-17 11 -15 -12Q-14 -25 -3 -27Z')
  p.fill(TAPE, 'M3 20Q17 11 15 -12Q14 -25 3 -27Z')
  p.at(-9, -26, 0.55, heart, -0.25)
  p.at(9, -26, 0.55, heart, 0.25)
  p.fill(INK, 'M-5 -7L0 -12L0 1Q-3 3 -5 1Z')
  p.fill(TAPE, 'M5 -7L0 -12L0 1Q3 3 5 1Z')
  p.fill(INK, 'M-10 1Q-11 16 0 18L0 -1Z')
  p.fill(TAPE, 'M10 1Q11 16 0 18L0 -1Z')
  for (let i = -1; i <= 1; i++) p.dot(THREAD, 0, 4 + i * 5, 0.6)
  p.at(0, 21, 0.55, heart)
}

// --- O23 hotpursuit: mirrored aviators guarding a five-point patrol star. ---
const aviatorBadge: Mark = p => {
  p.fill(INK, 'M-14 -2Q-18 -8 -10 -9Q-2 -9 -2 -2Q-2 6 -10 6Q-16 6 -14 -2Z')
  p.fill(INK, 'M14 -2Q18 -8 10 -9Q2 -9 2 -2Q2 6 10 6Q16 6 14 -2Z')
  p.stroke(TAPE, 1.6, 'M-2 -5L2 -5')
  p.stroke(TAPE, 1.3, 'M-18 -7Q-22 -4 -20 3M18 -7Q22 -4 20 3')
  p.fill(THREAD, 'M-13 -6L-7 -4L-11 0Z')
  p.fill(THREAD, 'M7 -4L13 -6L9 0Z')
  p.at(0, 18, 0.75, star)
}

// --- O24 foolaround: a harlequin diamond stacked with a heart and club pip. ---
function clubPip(p: Pen): void {
  p.dot(INK, 0, -8, 5)
  p.dot(INK, -5, -1, 5)
  p.dot(INK, 5, -1, 5)
  p.fill(INK, 'M-2 2L2 2L4 13L-4 13Z')
}

function argyleDiamond(p: Pen): void {
  p.stroke(TAPE, 1, 'M0 -9L9 0L0 9L-9 0Z')
}

const harlequinPip: Mark = p => {
  p.fill(TAPE, 'M0 -18L12 0L0 18L-12 0Z')
  p.fill(BASE, 'M0 -11L7 0L0 11L-7 0Z')
  p.at(-9, -8, 0.5, heart, -0.2)
  p.at(9, -8, 0.5, clubPip, 0.15)
  p.dot(THREAD, -10, 14, 2.2)
  p.dot(THREAD, 10, 14, 2.2)
  p.dot(THREAD, 0, 20, 2.4)
}

// --- O25 fullmoon: a cratered moon disc behind a howling wolf silhouette. ---
function furTuft(p: Pen): void {
  p.stroke(TAPE, 1.1, 'M0 4L-1.6 -4M0 4L0 -5M0 4L1.6 -4')
}

const wolfMoon: Mark = p => {
  p.dot(TAPE, 0, -2, 15)
  p.dot(INK, -6, -8, 1.8)
  p.dot(INK, 5, 2, 1.4)
  p.dot(INK, -1, 7, 1.2)
  p.fill(INK, 'M-6 11Q-9 3 -6 -3Q-8 -9 -3 -8Q-2 -13 2 -10Q6 -13 7 -8Q11 -8 9 -2Q12 4 7 8Q9 11 3 12Q0 15 -3 12Q-5 14 -6 11Z')
  p.dot(BASE, -3, 0, 1)
  p.stroke(THREAD, 1, 'M-7 10L-10 14M7 11L10 15M0 14L0 18')
  p.stroke(THREAD, 1.1, 'M-15 -10Q-19 -2 -16 6M15 -10Q19 -2 16 6')
}

// --- O26 fallingleaves: a maple spray fanned from a single stem. ---
const mapleSpray: Mark = p => {
  for (let i = -3; i <= 3; i++) p.at(0, 2, 1, q => {
    q.fill(INK, 'M0 0Q-3 -11 0 -21Q3 -11 0 0Z')
  }, i * 0.32)
  p.dot(TAPE, 0, 2, 3)
  p.stroke(THREAD, 0.9, 'M0 1L0 -19M0 1L-6 -13M0 1L6 -13')
}

// --- O28 portofcall: a lifebuoy ring paired with a signal-flag pennant. ---
function braidBorder(p: Pen, y: number, width: number): void {
  p.stroke(TAPE, 2.2, `M${-width} ${y}Q${-width / 2} ${y - 6} 0 ${y}T${width} ${y}`)
  p.stroke(INK, 2.2, `M${-width} ${y + 5}Q${-width / 2} ${y - 1} 0 ${y + 5}T${width} ${y + 5}`)
}

const lifePreserver: Mark = p => {
  p.dot(TAPE, 0, 0, 13)
  p.dot(BASE, 0, 0, 7)
  p.stroke(INK, 3.2, ringPath(0, 13))
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2
    p.at(13 * Math.cos(a), 13 * Math.sin(a), 1, q => {
      q.stroke(INK, 5, 'M-4 -4L4 4M-4 4L4 -4')
    })
  }
  p.fill(THREAD, 'M16 -18L16 -2L30 -10Z')
  p.stroke(INK, 1.6, 'M16 -22L16 0')
  p.dot(INK, 16, -22, 1.2)
}

// --- O29 rabbithole: bent patent ears over a tiny satin bow tie and mesh heart panel. ---
function diamondMesh(p: Pen, y0: number, y1: number, step: number): void {
  for (let x = -190; x <= 190; x += step) p.stroke(TAPE, 1, `M${x} ${y0}L${x + (y1 - y0)} ${y1}`)
  for (let x = -190; x <= 190; x += step) p.stroke(TAPE, 1, `M${x} ${y1}L${x + (y1 - y0)} ${y0}`)
}

const bentEarBow: Mark = p => {
  p.fill(INK, 'M-4 10Q-16 6 -15 -10Q-14 -22 -4 -20Q-10 -10 -4 10Z')
  p.fill(INK, 'M4 10Q16 6 15 -10Q14 -22 4 -20Q10 -10 4 10Z')
  p.fill(TAPE, 'M-7 -8Q-10 -14 -5 -16Q-6 -11 -2 -10Z')
  p.fill(TAPE, 'M7 -8Q10 -14 5 -16Q6 -11 2 -10Z')
  p.dot(THREAD, -10, -18, 1)
  p.dot(THREAD, 10, -18, 1)
  p.at(0, 4, 0.5, bow)
  p.at(0, 17, 0.55, heart)
}

// --- O30 jadebloom: a camellia spray with a stemmed leaf pair. ---
const camelliaBranch: Mark = p => {
  for (let i = 0; i < 6; i++) p.at(0, -8, 1, q => {
    q.fill(TAPE, 'M0 0Q-6 -3 -6 -9Q-6 -14 0 -14Q6 -14 6 -9Q6 -3 0 0Z')
  }, i * Math.PI / 3)
  p.dot(INK, 0, -8, 3.4)
  for (let i = 0; i < 6; i++) p.dot(THREAD, 5 * Math.cos(i * Math.PI / 3), -8 + 5 * Math.sin(i * Math.PI / 3), 0.7)
  p.stroke(INK, 1.4, 'M0 6L0 22')
  p.fill(INK, 'M0 10Q-9 8 -10 16Q-4 18 0 10Z')
  p.fill(INK, 'M0 16Q9 14 10 22Q4 24 0 16Z')
}

// --- O31 plumwine: a jeweled gold frog clasp knotted between lace cords. ---
const frogClasp: Mark = p => {
  p.stroke(TAPE, 2.6, 'M-10 -8Q-16 0 -10 8Q-4 12 0 8Q4 12 10 8Q16 0 10 -8Q4 -12 0 -8Q-4 -12 -10 -8Z')
  p.dot(INK, 0, 0, 4)
  p.dot(THREAD, 0, 0, 1.8)
  p.stroke(INK, 1.6, 'M-10 -8Q-10 -16 -4 -16M10 -8Q10 -16 4 -16')
  p.dot(INK, -4, -16, 1.4)
  p.dot(INK, 4, -16, 1.4)
}

// --- O32 vespers: a tracery rose window held above a single candle. ---
const roseWindow: Mark = p => {
  p.stroke(TAPE, 1.8, ringPath(0, 15))
  for (let i = 0; i < 8; i++) p.at(0, 0, 1, q => {
    q.stroke(TAPE, 1.2, 'M0 0L0 -15')
    q.fill(INK, 'M0 -4Q-4 -8 0 -13Q4 -8 0 -4Z')
  }, i * Math.PI / 4)
  p.dot(INK, 0, 0, 3)
  p.dot(THREAD, 0, 0, 1.3)
  p.fill(INK, 'M-2 20L2 20L2 30L-2 30Z')
  p.fill(THREAD, 'M0 20Q-3 24 0 28Q3 24 0 20Z')
}

// --- O33 laneeight: a numeral eight racing patch over crossed bandage straps. ---
const laneNumber: Mark = p => {
  p.stroke(INK, 3.4, 'M-14 -10L14 10M14 -10L-14 10')
  p.dot(INK, -10, -10, 3)
  p.dot(INK, 10, -10, 3)
  p.dot(INK, -10, 10, 3)
  p.dot(INK, 10, 10, 3)
  p.stroke(THREAD, 3, 'M-6 -9A6 6 0 1 1 6 -9A6 6 0 1 1 -6 -9')
  p.stroke(THREAD, 3, 'M-7 9A7 7 0 1 1 7 9A7 7 0 1 1 -7 9')
}

// --- O34 doubletake: a knotted necktie set above a belt buckle. ---
function tartanWeave(p: Pen): void {
  p.stroke(INK, 0.9, 'M-9 -9L9 9')
  p.stroke(INK, 0.9, 'M-9 9L9 -9')
}

const necktieBuckle: Mark = p => {
  p.fill(TAPE, 'M-5 -14L5 -14L7 -6L0 -2L-7 -6Z')
  p.fill(TAPE, 'M-3 -2L3 -2L5 16L0 20L-5 16Z')
  p.stroke(INK, 1, 'M0 -2L0 16')
  p.fill(INK, 'M-11 23H11V31H-11Z')
  p.stroke(THREAD, 2, 'M-6 27H6')
  p.dot(THREAD, 0, 27, 1.3)
}

// --- O35 clockworkrose: an art deco clock face beneath an angular rose and cog. ---
const clockRose: Mark = p => {
  p.stroke(TAPE, 2, ringPath(0, 16))
  p.dot(INK, 0, 0, 1.6)
  p.stroke(INK, 1.6, 'M0 -16L0 -12M16 0L12 0M0 16L0 12M-16 0L-12 0')
  p.stroke(THREAD, 1.8, 'M0 0L0 -10M0 0L7 2')
  p.dot(THREAD, 0, 0, 1.2)
  for (let i = 0; i < 5; i++) p.at(0, -24, 1, q => {
    q.fill(TAPE, 'M0 0L-5 -8L0 -14L5 -8Z')
  }, i * 2 * Math.PI / 5)
  p.dot(INK, 0, -24, 2.6)
  for (let i = 0; i < 8; i++) p.at(20, 10, 1, q => {
    q.fill(THREAD, 'M0 -5L2 -7L2 -9L-2 -9L-2 -7Z')
  }, i * Math.PI / 4)
  p.dot(THREAD, 20, 10, 4)
  p.dot(BASE, 20, 10, 2)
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
  badhabit: {
    emblem: cathedralCross,
    cheeky: { original: [0xa1b2cf, 0x1b2445, 0xf7fbff, 0x51d6ff], alternate: [0xdd9286, 0x4d1f40, 0xfff1df, 0xec4868] },
    brazilian: { original: [0xa1b2cf, 0xf7fbff, 0xddeaff, 0x51d6ff], alternate: [0xdd9286, 0xfff1df, 0xffd9b8, 0xec4868] },
    tBack: { original: [0xa1b2cf, 0x51d6ff, 0xf7fbff, 0xddeaff], alternate: [0xdd9286, 0xec4868, 0xfff1df, 0xffd9b8] },
    briefs: {
      finish: 'metallic', original: [0xf7fbff, 0x1b2445, 0xa1b2cf, 0x51d6ff], alternate: [0xfff1df, 0x4d1f40, 0xdd9286, 0xec4868],
      paint(p) {
        p.band(TAPE, 0, 9)
        chainLine(p, -150, 14, 150, 14, 24)
        p.stroke(INK, 1.6, 'M-170 20Q-90 30 0 22T170 20')
        p.at(0, 62, 1.5, cathedralCross)
        p.at(-110, 40, 0.6, cathedralCross, -0.1)
        p.at(110, 40, 0.6, cathedralCross, 0.1)
      },
    },
    vCut: {
      finish: 'metallic', edge: 'double', original: [0xa1b2cf, 0xddeaff, 0xf7fbff, 0xa1b2cf], alternate: [0xdd9286, 0xffd9b8, 0xfff1df, 0xdd9286],
      paint(p) {
        p.band(INK, 2, 4)
        chainLine(p, -70, 10, 0, 24, 6)
        chainLine(p, 70, 10, 0, 24, 6)
        p.at(0, 40, 1.2, cathedralCross)
      },
    },
  },
  splithare: {
    emblem: hornedHare,
    cheeky: { original: [0x211832, 0x963bba, 0xf0a8ff, 0xc6d1ee], alternate: [0x411d53, 0x18a8b9, 0xfff4df, 0xf35394] },
    brazilian: { original: [0xc6d1ee, 0xf0a8ff, 0x963bba, 0x211832], alternate: [0xf35394, 0xfff4df, 0x18a8b9, 0x411d53] },
    tBack: { original: [0x211832, 0xc6d1ee, 0xf0a8ff, 0x963bba], alternate: [0x411d53, 0xf35394, 0xfff4df, 0x18a8b9] },
    briefs: {
      finish: 'cotton', original: [0xf0a8ff, 0x963bba, 0x211832, 0xc6d1ee], alternate: [0xfff4df, 0x18a8b9, 0x411d53, 0xf35394],
      paint(p) {
        p.band(INK, 0, 10)
        p.rect(TAPE, 0, 10, 180, 90)
        p.stroke(THREAD, 2, 'M0 10L0 100')
        p.at(0, 55, 1.6, hornedHare)
        p.at(-90, 30, 0.55, hornedHare, -0.1)
        p.at(90, 30, 0.55, hornedHare, 0.1)
      },
    },
    vCut: {
      finish: 'satin', edge: 'dotted', original: [0x963bba, 0xf0a8ff, 0xc6d1ee, 0x211832], alternate: [0x18a8b9, 0xfff4df, 0xf35394, 0x411d53],
      paint(p) {
        p.band(TAPE, 0, 5)
        p.stroke(INK, 2.2, 'M-9 5L9 48M9 5L-9 48')
        p.at(0, 34, 1.15, hornedHare)
      },
    },
  },
  hotpursuit: {
    emblem: aviatorBadge,
    cheeky: { original: [0x111222, 0x383650, 0xd5e6fc, 0x3387ff], alternate: [0x3d2126, 0xb36338, 0xffcc61, 0xfff3cf] },
    brazilian: { original: [0x111222, 0xd5e6fc, 0x3387ff, 0xed374f], alternate: [0x3d2126, 0xffcc61, 0xfff3cf, 0x00e1c3] },
    tBack: { original: [0x111222, 0x383650, 0x3387ff, 0xed374f], alternate: [0x3d2126, 0xb36338, 0xfff3cf, 0x00e1c3] },
    briefs: {
      finish: 'metallic', original: [0x383650, 0xd5e6fc, 0x3387ff, 0xed374f], alternate: [0xb36338, 0xffcc61, 0xfff3cf, 0x00e1c3],
      paint(p) {
        p.band(INK, 0, 8)
        for (let x = -180; x <= 180; x += 24) p.stroke(TAPE, 6, `M${x} 8L${x + 14} 30`)
        p.stroke(INK, 2, 'M-180 30L180 30')
        for (let x = -150; x <= 150; x += 30) p.dot(THREAD, x, 40, 1.6)
        p.at(0, 70, 1.6, aviatorBadge)
      },
    },
    vCut: {
      finish: 'satin', edge: 'dashed', original: [0x111222, 0x383650, 0xd5e6fc, 0xed374f], alternate: [0x3d2126, 0xb36338, 0xffcc61, 0x00e1c3],
      paint(p) {
        p.band(TAPE, 2, 4)
        p.stroke(INK, 3, 'M-70 8Q0 20 70 8')
        p.dot(TAPE, 0, 6, 3)
        p.at(0, 38, 1.2, aviatorBadge)
      },
    },
  },
  foolaround: {
    emblem: harlequinPip,
    cheeky: { original: [0x1c1329, 0xf12e4a, 0xf7c44e, 0xfff7e5], alternate: [0x381d67, 0xac68f6, 0x18c39c, 0xfff0fb] },
    brazilian: { original: [0xfff7e5, 0xf7c44e, 0xf12e4a, 0x1c1329], alternate: [0xfff0fb, 0x18c39c, 0xac68f6, 0x381d67] },
    tBack: { original: [0x1c1329, 0xfff7e5, 0xf7c44e, 0xf12e4a], alternate: [0x381d67, 0xfff0fb, 0x18c39c, 0xac68f6] },
    briefs: {
      finish: 'embroidery', original: [0xfff7e5, 0xf12e4a, 0x1c1329, 0xf7c44e], alternate: [0xfff0fb, 0xac68f6, 0x381d67, 0x18c39c],
      paint(p) {
        p.repeat(26, 20, argyleDiamond, true)
        p.band(INK, 0, 9)
        p.at(0, 60, 1.6, harlequinPip)
      },
    },
    vCut: {
      finish: 'satin', edge: 'double', original: [0xf12e4a, 0xfff7e5, 0xf7c44e, 0x1c1329], alternate: [0xac68f6, 0xfff0fb, 0x18c39c, 0x381d67],
      paint(p) {
        p.band(INK, 2, 3)
        p.stroke(TAPE, 2, 'M-70 7Q0 20 70 7')
        p.at(0, 38, 1.2, harlequinPip)
      },
    },
  },
  fullmoon: {
    emblem: wolfMoon,
    cheeky: { original: [0x232638, 0x585f79, 0xb1bbce, 0xfffafa], alternate: [0x361b24, 0xb65333, 0xffe4c0, 0xffae3c] },
    brazilian: { original: [0x777f95, 0x697085, 0x8c94a5, 0xb1bbce], alternate: [0xca6b42, 0xb65333, 0xd67740, 0xf29c66] },
    tBack: { original: [0x232638, 0x585f79, 0xfffafa, 0x75e9ec], alternate: [0x361b24, 0xffae3c, 0xffe4c0, 0xb65333] },
    briefs: {
      finish: 'cotton', original: [0x585f79, 0xb1bbce, 0xfffafa, 0x75e9ec], alternate: [0xffe4c0, 0xb65333, 0x361b24, 0xffae3c],
      paint(p) {
        p.repeat(18, 14, furTuft, true)
        p.band(INK, 0, 8)
        p.at(0, 55, 1.6, wolfMoon)
        p.fill(INK, 'M150 90Q168 85 165 100Q160 112 145 105Q148 96 150 90Z')
        p.fill(TAPE, 'M165 100Q172 97 170 108Q165 113 160 108Q162 103 165 100Z')
      },
    },
    vCut: {
      finish: 'cotton', edge: 'double', original: [0x777f95, 0x585f79, 0xb1bbce, 0x75e9ec], alternate: [0xca6b42, 0xffe4c0, 0xffae3c, 0x361b24],
      paint(p) {
        p.band(TAPE, 2, 4)
        p.stroke(INK, 1.3, 'M-60 8Q0 22 60 8')
        p.at(0, 38, 1.2, wolfMoon)
      },
    },
  },
  fallingleaves: {
    emblem: mapleSpray,
    cheeky: { original: [0x171322, 0xcb1739, 0xff5332, 0xe9af56], alternate: [0x122651, 0x234889, 0x58efe0, 0xeefcff] },
    brazilian: { original: [0xe9af56, 0xff5332, 0xcb1739, 0x171322], alternate: [0x122651, 0x58efe0, 0xeefcff, 0x99aeff] },
    tBack: { original: [0x171322, 0xe9af56, 0xff5332, 0xcb1739], alternate: [0x122651, 0x234889, 0xeefcff, 0x99aeff] },
    briefs: {
      finish: 'embroidery', original: [0xe9af56, 0xcb1739, 0x171322, 0xff5332], alternate: [0x234889, 0x58efe0, 0xeefcff, 0x99aeff],
      paint(p) {
        p.band(INK, 0, 8)
        p.at(-90, 40, 1.1, mapleSpray, -0.2)
        p.at(90, 40, 1.1, mapleSpray, 0.2)
        p.at(0, 70, 1.6, mapleSpray)
        p.stroke(TAPE, 1.4, 'M-150 20Q-80 50 0 30T150 20')
      },
    },
    vCut: {
      finish: 'lace', edge: 'split', original: [0xcb1739, 0xe9af56, 0xff5332, 0x171322], alternate: [0x122651, 0x234889, 0x58efe0, 0x99aeff],
      paint(p) {
        p.band(INK, 0, 5)
        crossLace(p, 3)
        p.at(0, 60, 1.1, mapleSpray)
      },
    },
  },
  afterhours: {
    emblem: bow,
    cheeky: { original: [0x332e46, 0xc7cce3, 0xfffbf3, 0xdd3157], alternate: [0x506bd3, 0xffd483, 0xe3f6ff, 0x40dfdd] },
    brazilian: { original: [0xfffbf3, 0xc7cce3, 0xdd3157, 0x141320], alternate: [0xe3f6ff, 0xffd483, 0x40dfdd, 0x232561] },
    tBack: { original: [0x141320, 0xc7cce3, 0xfffbf3, 0xdd3157], alternate: [0x232561, 0xffd483, 0xe3f6ff, 0x40dfdd] },
    briefs: {
      finish: 'embroidery', original: [0x141320, 0xfffbf3, 0xc7cce3, 0xdd3157], alternate: [0x232561, 0xe3f6ff, 0xffd483, 0x40dfdd],
      paint(p) {
        p.band(INK, 0, 10)
        crochetRow(p, 10, 7)
        p.at(0, 22, 1.6, bow)
        for (const side of [-1, 1]) {
          p.stroke(INK, 1.7, `M${side * 22} 17q${side * 57} 62 ${side * 134} 5`)
          p.at(side * 90, 62, 1.15, crescent, -0.3)
        }
      },
    },
    vCut: {
      finish: 'satin', edge: 'scalloped', original: [0x332e46, 0xfffbf3, 0x141320, 0xc7cce3], alternate: [0x506bd3, 0xe3f6ff, 0x232561, 0xffd483],
      paint(p) {
        p.band(TAPE, 0, 9)
        for (let x = -176; x <= 176; x += 11) p.dot(INK, x, 5, 1.8)
        p.at(0, 27, 1.2, bow)
        p.at(0, 61, 0.9, crescent)
      },
    },
  },
  portofcall: {
    emblem: lifePreserver,
    cheeky: { original: [0x152953, 0xd52044, 0xfff9ed, 0xe6b569], alternate: [0x12565d, 0xff735c, 0xd8fff6, 0xffc364] },
    brazilian: { original: [0x152953, 0xfff9ed, 0x3962b0, 0xd52044], alternate: [0x12565d, 0xd8fff6, 0x54e3ca, 0xff735c] },
    tBack: { original: [0x152953, 0xd52044, 0x3962b0, 0xe6b569], alternate: [0x12565d, 0xff735c, 0x54e3ca, 0xffc364] },
    briefs: {
      finish: 'cotton', original: [0xfff9ed, 0xd52044, 0x152953, 0xe6b569], alternate: [0xd8fff6, 0xff735c, 0x12565d, 0xffc364],
      paint(p) {
        p.band(INK, 0, 10)
        p.band(TAPE, 11, 3)
        p.band(TAPE, 16, 3)
        braidBorder(p, 24, 170)
        p.at(0, 60, 1.6, lifePreserver)
        p.at(-100, 40, 0.6, lifePreserver, -0.15)
        p.at(100, 40, 0.6, lifePreserver, 0.15)
      },
    },
    vCut: {
      finish: 'embroidery', edge: 'double', original: [0x3962b0, 0xfff9ed, 0xe6b569, 0x152953], alternate: [0x54e3ca, 0xd8fff6, 0xffc364, 0x12565d],
      paint(p) {
        p.band(TAPE, 0, 4)
        braidBorder(p, 10, 70)
        p.at(0, 40, 1.2, lifePreserver)
      },
    },
  },
  rabbithole: {
    emblem: bentEarBow,
    cheeky: { original: [0x100f1b, 0x372b44, 0xfff7ef, 0xff669f], alternate: [0x4a1029, 0x9d1540, 0xffded8, 0xff3d53] },
    brazilian: { original: [0x100f1b, 0xfff7ef, 0xff669f, 0xc2cbdf], alternate: [0x4a1029, 0xffded8, 0xff3d53, 0xf8bc71] },
    tBack: { original: [0x100f1b, 0x372b44, 0xff669f, 0xc2cbdf], alternate: [0x4a1029, 0x9d1540, 0xff3d53, 0xf8bc71] },
    briefs: {
      finish: 'lace', original: [0x372b44, 0xfff7ef, 0xff669f, 0xc2cbdf], alternate: [0x9d1540, 0xffded8, 0xff3d53, 0xf8bc71],
      paint(p) {
        p.band(INK, 0, 8)
        diamondMesh(p, 9, 45, 16)
        p.rect(TAPE, -14, 45, 28, 50)
        p.at(0, 70, 1.3, heart)
        p.at(0, 30, 1.6, bentEarBow)
      },
    },
    vCut: {
      finish: 'satin', edge: 'scalloped', original: [0x100f1b, 0x372b44, 0xfff7ef, 0xc2cbdf], alternate: [0x4a1029, 0x9d1540, 0xffded8, 0xf8bc71],
      paint(p) {
        p.band(TAPE, 0, 4)
        diamondMesh(p, 6, 30, 12)
        p.at(0, 40, 1.15, bentEarBow)
      },
    },
  },
  jadebloom: {
    emblem: camelliaBranch,
    cheeky: { original: [0x073638, 0x0d7772, 0xffcea2, 0xe7bd67], alternate: [0x6d2042, 0xe26a7e, 0xffefe1, 0xffe283] },
    brazilian: { original: [0x073638, 0xffcea2, 0xf08d62, 0x0d7772], alternate: [0x6d2042, 0xffefe1, 0x79d5ac, 0xe26a7e] },
    tBack: { original: [0x073638, 0x0d7772, 0xf08d62, 0xe7bd67], alternate: [0x6d2042, 0xe26a7e, 0x79d5ac, 0xffe283] },
    briefs: {
      finish: 'satin', original: [0x0d7772, 0xffcea2, 0xf08d62, 0xe7bd67], alternate: [0xe26a7e, 0xffefe1, 0x79d5ac, 0xffe283],
      paint(p) {
        p.band(INK, 0, 9)
        p.stroke(TAPE, 1.3, 'M-160 14Q-80 28 0 16T160 14')
        p.at(-90, 45, 1, camelliaBranch, -0.15)
        p.at(90, 60, 0.85, camelliaBranch, 0.2)
        p.at(0, 75, 1.5, camelliaBranch)
      },
    },
    vCut: {
      finish: 'embroidery', edge: 'dotted', original: [0x073638, 0xf08d62, 0xe7bd67, 0xffcea2], alternate: [0x6d2042, 0xffefe1, 0xffe283, 0x79d5ac],
      paint(p) {
        p.band(TAPE, 2, 4)
        p.stroke(INK, 1.2, 'M-60 8Q0 20 60 8')
        p.at(0, 40, 1.1, camelliaBranch)
      },
    },
  },
  plumwine: {
    emblem: frogClasp,
    cheeky: { original: [0x260f26, 0x771831, 0xb73251, 0xe3bc72], alternate: [0x170e35, 0x4c287d, 0x9362ce, 0xf3dffc] },
    brazilian: { original: [0x260f26, 0xb73251, 0x60cdbf, 0x771831], alternate: [0x170e35, 0x9362ce, 0x6effdc, 0x4c287d] },
    tBack: { original: [0x260f26, 0x771831, 0x60cdbf, 0xe3bc72], alternate: [0x170e35, 0x4c287d, 0x6effdc, 0xf3dffc] },
    briefs: {
      finish: 'velvet', original: [0x771831, 0xb73251, 0x60cdbf, 0xe3bc72], alternate: [0x4c287d, 0x9362ce, 0x6effdc, 0xf3dffc],
      paint(p) {
        p.band(TAPE, 0, 8)
        p.rect(INK, -40, 8, 80, 90)
        crossLace(p, 5)
        crochetRow(p, 95, 8)
        p.at(0, 85, 1.5, frogClasp)
      },
    },
    vCut: {
      finish: 'lace', edge: 'scalloped', original: [0x260f26, 0xb73251, 0xe3bc72, 0x60cdbf], alternate: [0x170e35, 0x9362ce, 0xf3dffc, 0x6effdc],
      paint(p) {
        p.band(INK, 0, 4)
        crossLace(p, 3)
        p.at(0, 50, 1.2, frogClasp)
      },
    },
  },
  vespers: {
    emblem: roseWindow,
    cheeky: { original: [0x161421, 0x40384d, 0xfff9ee, 0xffad56], alternate: [0x411e43, 0xd1b69c, 0xede4dc, 0xd58c67] },
    brazilian: { original: [0x161421, 0xfff9ee, 0xaea8be, 0x40384d], alternate: [0x411e43, 0xede4dc, 0x6adecc, 0xd1b69c] },
    tBack: { original: [0x161421, 0x40384d, 0xaea8be, 0xffad56], alternate: [0x411e43, 0xd1b69c, 0x6adecc, 0xd58c67] },
    briefs: {
      finish: 'velvet', original: [0x40384d, 0xfff9ee, 0xaea8be, 0xffad56], alternate: [0xd1b69c, 0xede4dc, 0x6adecc, 0xd58c67],
      paint(p) {
        p.band(INK, 0, 10)
        p.fill(TAPE, 'M-70 10L0 70L70 10L60 10L0 55L-60 10Z')
        p.at(0, 85, 1.6, roseWindow)
        p.at(-110, 40, 0.55, roseWindow, -0.15)
        p.at(110, 40, 0.55, roseWindow, 0.15)
      },
    },
    vCut: {
      finish: 'lace', edge: 'scalloped', original: [0xaea8be, 0xfff9ee, 0xffad56, 0x161421], alternate: [0x6adecc, 0xede4dc, 0xd58c67, 0x411e43],
      paint(p) {
        p.band(TAPE, 2, 4)
        p.stroke(INK, 1.2, 'M-70 8Q0 22 70 8')
        p.at(0, 40, 1.15, roseWindow)
      },
    },
  },
  laneeight: {
    emblem: laneNumber,
    cheeky: { original: [0x151c4d, 0x424889, 0xfcfdff, 0x57d9ff], alternate: [0x005360, 0x009986, 0xfffae0, 0xb8ff95] },
    brazilian: { original: [0x151c4d, 0x242957, 0x151c4d, 0x424889], alternate: [0x005360, 0x00646c, 0x005360, 0x009986] },
    tBack: { original: [0x151c4d, 0x424889, 0xff81ac, 0x57d9ff], alternate: [0x005360, 0x009986, 0xffaf3d, 0xb8ff95] },
    briefs: {
      finish: 'sport', original: [0x424889, 0xfcfdff, 0xff81ac, 0x57d9ff], alternate: [0x009986, 0xfffae0, 0xffaf3d, 0xb8ff95],
      paint(p) {
        p.band(INK, 0, 9)
        p.stroke(TAPE, 2.2, 'M-170 12L170 12M-170 18L170 18')
        for (let x = -150; x <= 150; x += 50) p.dot(THREAD, x, 30, 2)
        p.at(0, 65, 1.7, laneNumber)
      },
    },
    vCut: {
      finish: 'sport', edge: 'double', original: [0x151c4d, 0x242957, 0xfcfdff, 0x57d9ff], alternate: [0x005360, 0x00646c, 0xfffae0, 0xffaf3d],
      paint(p) {
        p.band(TAPE, 2, 3)
        p.stroke(INK, 2, 'M-60 7Q0 18 60 7')
        p.at(0, 36, 1.2, laneNumber)
      },
    },
  },
  doubletake: {
    emblem: necktieBuckle,
    cheeky: { original: [0x153964, 0x912643, 0x9ac6db, 0xffda85], alternate: [0x431945, 0x147c80, 0xe6b381, 0x9ff1c2] },
    brazilian: { original: [0x153964, 0x9ac6db, 0xfffbf8, 0x912643], alternate: [0x431945, 0xe6b381, 0xfff7ea, 0x147c80] },
    tBack: { original: [0x153964, 0x912643, 0xfffbf8, 0xffda85], alternate: [0x431945, 0x147c80, 0xe6b381, 0xfff7ea] },
    briefs: {
      finish: 'cotton', original: [0x9ac6db, 0x912643, 0xfffbf8, 0xffda85], alternate: [0x147c80, 0xe6b381, 0xfff7ea, 0x9ff1c2],
      paint(p) {
        p.repeat(18, 18, tartanWeave, true)
        p.band(TAPE, 0, 10)
        p.stroke(INK, 2, 'M-170 10L170 10M-170 16L170 16')
        p.at(0, 60, 1.6, necktieBuckle)
      },
    },
    vCut: {
      finish: 'embroidery', edge: 'dashed', original: [0xfffbf8, 0x9ac6db, 0xffda85, 0x153964], alternate: [0xfff7ea, 0xe6b381, 0x9ff1c2, 0x431945],
      paint(p) {
        p.band(INK, 2, 4)
        p.stroke(TAPE, 1.4, 'M-60 8Q0 20 60 8')
        p.at(0, 40, 1.15, necktieBuckle)
      },
    },
  },
  clockworkrose: {
    emblem: clockRose,
    cheeky: { original: [0x151424, 0x45304b, 0xeaba65, 0xc93650], alternate: [0x0a2530, 0x136368, 0xcbedff, 0x40d9b3] },
    brazilian: { original: [0xfff0ca, 0xeaba65, 0xc93650, 0x151424], alternate: [0xf4ffff, 0xcbedff, 0x40d9b3, 0x0a2530] },
    tBack: { original: [0x151424, 0x45304b, 0xc93650, 0xfff0ca], alternate: [0x0a2530, 0x136368, 0x40d9b3, 0xf4ffff] },
    briefs: {
      finish: 'metallic', original: [0x45304b, 0xeaba65, 0xc93650, 0xfff0ca], alternate: [0x136368, 0xcbedff, 0x40d9b3, 0xf4ffff],
      paint(p) {
        p.band(INK, 0, 8)
        p.stroke(TAPE, 1.6, 'M-170 12Q-90 22 0 14T170 12')
        p.at(-100, 45, 0.55, clockRose, -0.1)
        p.at(100, 45, 0.55, clockRose, 0.1)
        p.at(0, 70, 1.5, clockRose)
      },
    },
    vCut: {
      finish: 'satin', edge: 'double', original: [0xeaba65, 0x45304b, 0xfff0ca, 0x151424], alternate: [0xcbedff, 0x136368, 0xf4ffff, 0x0a2530],
      paint(p) {
        p.band(TAPE, 2, 4)
        p.stroke(INK, 1.3, 'M-60 8Q0 20 60 8')
        p.at(0, 40, 1.1, clockRose)
      },
    },
  },
} satisfies Partial<Record<BaseId, Design>>
