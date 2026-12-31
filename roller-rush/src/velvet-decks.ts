import type { BaseId } from './outfits.ts'
import { star, type SkateArt } from './skate-art.ts'
import type { Pen } from './thread.ts'

/** A stroked outline circle: the standard two-arc trick for a full ring in a single path. */
function ring(p: Pen, ink: string, cx: number, cy: number, r: number, width = 1.4): void {
  p.stroke(ink, width, `M${cx - r} ${cy}A${r} ${r} 0 1 0 ${cx + r} ${cy}A${r} ${r} 0 1 0 ${cx - r} ${cy}`)
}

/** A tiny four-point glint, for chrome, crystal and sunrise sparkle. */
function spark(p: Pen, ink: string, x: number, y: number, s = 1): void {
  p.fill(ink, `M${x} ${y - 4 * s}L${x + s} ${y - s}L${x + 4 * s} ${y}L${x + s} ${y + s}L${x} ${y + 4 * s}L${x - s} ${y + s}L${x - 4 * s} ${y}L${x - s} ${y - s}Z`)
}

/** A two-lobe heart, shared by zippers, pips and chest charms. */
function heart(cx: number, cy: number, s: number): string {
  return `M${cx} ${cy + 7 * s}C${cx - 11 * s} ${cy - 3 * s} ${cx - 5 * s} ${cy - 11 * s} ${cx} ${cy - 4 * s}C${cx + 5 * s} ${cy - 11 * s} ${cx + 11 * s} ${cy - 3 * s} ${cx} ${cy + 7 * s}Z`
}

export const VELVET = {
  walkoff: {
    original: ['#21172c', '#fff6e9', '#961535', '#e5b668', '#fa395a'],
    alternate: ['#151e42', '#d6f4ff', '#057d85', '#d0daf3', '#56fce2'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      const upper = 'M-32 -2Q-26 -16 -12 -11Q-4 -18 0 -9Q4 -18 12 -11Q26 -16 32 -2Q22 4 12 -1Q4 6 0 -1Q-4 6 -12 -1Q-22 4 -32 -2Z'
      const lower = 'M-28 2Q-18 24 0 17Q18 24 28 2Q16 16 0 12Q-16 16 -28 2Z'
      p.fill(pop, upper)
      p.fill(pop, lower)
      p.stroke(ink, 2.2, upper)
      p.stroke(ink, 2.2, lower)
      p.fill(light, 'M-24 -6Q-16 -13 -8 -10Q-16 -4 -24 -6Z')
      p.fill(trim, 'M-20 8Q-8 18 4 15Q-6 20 -20 8Z')
      p.stroke(main, 1.6, 'M-12 -1Q0 3 12 -1')
      p.dot(ink, 0, -1, 1.6)
      p.fill(ink, 'M18 22L28 22L32 30L14 30Z')
      p.fill(trim, 'M20 30L26 30L28 38L18 38Z')
    },
    print(p, [ink, light, main, trim], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(light, 'M-52 -201H52V-120L0 -72L-52 -120Z')
      p.fill(ink, 'M-52 -201H-20L0 -100L-52 -120Z')
      p.fill(ink, 'M52 -201H20L0 -100L52 -120Z')
      p.stroke(trim, 2, 'M-20 -201L0 -100L20 -201')
      p.fill(ink, 'M-9 -100L9 -100L14 160L0 186L-14 160Z')
      p.stroke(trim, 2.2, 'M-9 -100L-14 160M9 -100L14 160')
      p.fill(main, 'M-9 -100L9 -100L11 -60L-11 -60Z')
      p.at(0, -6, 1, mark)
      for (let y = 62; y < 196; y += 16) p.rect(main, -52, y, 44, 8)
      for (let i = 0; i < 9; i++) p.dot(trim, 10 + (i % 3) * 14, 70 + Math.floor(i / 3) * 42, 6)
      for (let x = -48; x < 52; x += 12) p.fill(light, `M${x} 196L${x + 6} 206L${x + 12} 196Z`)
    },
  },

  whaletail: {
    original: ['#241532', '#ece4ff', '#315588', '#99eaff', '#ff68b9'],
    alternate: ['#241532', '#eaf6ff', '#15161f', '#b085ff', '#c0ff30'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      for (const side of [-1, 1]) p.at(0, 0, 1, q => {
        q.ctx.scale(side, 1)
        q.fill(main, 'M3 -2Q10 -34 34 -28Q40 -8 20 2Q38 10 30 30Q10 24 3 4Z')
        q.fill(trim, 'M5 -3Q14 -24 30 -22Q28 -10 16 -4ZM6 3Q20 6 24 22Q10 18 6 3Z')
        q.stroke(pop, 2, 'M3 -2Q10 -34 34 -28M3 4Q10 24 30 30')
        q.dot(pop, 22, -14, 2.2)
        q.dot(pop, 18, 14, 2)
      })
      p.fill(ink, 'M-4 -6L0 -16L4 -6L0 4Z')
      p.dot(ink, 0, -14, 3)
      p.stroke(light, 1.6, 'M-2 -18Q-10 -28 -16 -24M2 -18Q10 -28 16 -24')
      p.dot(pop, -16, -24, 1.4)
      p.dot(pop, 16, -24, 1.4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(main, -52, -202, 104, 404)
      for (let x = -44; x <= 44; x += 11) p.stroke(trim, 1, `M${x} -200V196`)
      p.stroke(light, 2.4, 'M-30 -200Q-40 -40 -50 60Q-54 140 -40 198')
      p.stroke(light, 2.4, 'M30 -200Q40 -40 50 60Q54 140 40 198')
      p.fill(pop, 'M-52 140Q0 110 52 140V198H-52Z')
      p.fill(main, 'M-52 150Q0 122 52 150L44 198H-44Z')
      p.stroke(ink, 2, 'M-52 150Q0 122 52 150')
      p.at(0, -6, 1, mark)
      for (let i = 0; i < 5; i++) p.dot(trim, -30 + i * 15, -170 + (i % 2) * 10, 2)
    },
  },

  viponly: {
    original: ['#5a0844', '#ffd2ef', '#b9c6dd', '#c9defb', '#fa2798'],
    alternate: ['#271451', '#eef5ff', '#c7cfe8', '#81ffdf', '#7936e7'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, star(0, -6, 30, 12))
      p.fill(pop, star(0, -6, 26, 10))
      p.stroke(trim, 2, star(0, -6, 26, 10))
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + i * 2 * Math.PI / 5
        p.dot(light, Math.cos(a) * 17, -6 + Math.sin(a) * 17, 2)
      }
      p.stroke(main, 6, 'M-34 24Q0 42 34 24')
      p.stroke(trim, 1.6, 'M-34 24Q0 42 34 24')
      p.dot(trim, -34, 24, 4)
      p.dot(trim, 34, 24, 4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(pop, 'M-52 -202H52V-160Q0 -130 -52 -160Z')
      for (let i = 0; i < 10; i++) p.dot(pop, -45 + i * 10, -178 + (i % 2) * 6, 7, 10)
      p.fill(main, 'M-52 -120L52 -140V-40L-52 -20Z')
      p.stroke(trim, 2, 'M-52 -120L52 -140M-52 -60L52 -80')
      p.at(0, -6, 1, mark)
      for (const y of [100, 150]) {
        p.stroke(main, 5, `M-40 ${y}Q0 ${y + 18} 40 ${y}`)
        p.dot(trim, -40, y, 5)
        p.dot(trim, 40, y, 5)
      }
      for (let i = 0; i < 6; i++) p.dot(light, -30 + i * 12, 190, 2)
    },
  },

  sincity: {
    original: ['#181522', '#ffd9d1', '#da113c', '#71092a', '#e7af5d'],
    alternate: ['#10244b', '#fff2dd', '#224fcb', '#d1e8ff', '#eac873'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      const spade = 'M0 -30Q24 -6 24 12Q24 28 8 28Q2 28 0 20Q-2 28 -8 28Q-24 28 -24 12Q-24 -6 0 -30Z'
      p.fill(main, spade)
      p.stroke(ink, 2.4, spade)
      p.fill(trim, 'M0 16Q6 24 0 34Q-6 24 0 16Z')
      p.fill(light, 'M-10 -10Q-4 -20 4 -14Q0 -6 -10 -10Z')
      p.dot(ink, 0, 34, 7)
      p.dot(pop, 0, 34, 5)
      p.stroke(pop, 1.6, 'M-6 34H6')
      p.stroke(trim, 2, 'M-18 42L18 54M18 42L-18 54')
      for (const [x, y] of [[-18, 42], [18, 42], [-18, 54], [18, 54]] as const) p.dot(ink, x, y, 1.6)
    },
    print(p, [ink, light, , trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(trim, 'M-52 -202H52V-80L0 -56L-52 -80Z')
      p.stroke(light, 1.4, 'M-52 -202H52V-80L0 -56L-52 -80Z')
      for (let y = -190; y < -90; y += 16) p.stroke(pop, 1.6, `M-40 ${y}L0 ${y + 8}L40 ${y}`)
      p.at(0, -6, 1, mark)
      p.fill(trim, 'M-52 60L0 84L52 60V202H-52Z')
      p.stroke(light, 1.4, 'M-52 60L0 84L52 60')
      for (let y = 96; y < 190; y += 16) p.stroke(pop, 1.6, `M-40 ${y}L0 ${y + 8}L40 ${y}`)
      for (const y of [-196, 196]) p.dot(pop, 0, y, 4)
    },
  },

  wetwild: {
    original: ['#063650', '#b2fcff', '#12dcdb', '#0a7b82', '#e6ff35'],
    alternate: ['#211738', '#ffa0cf', '#9131e8', '#4a1f7a', '#ff7224'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      const drop = 'M0 -36Q24 -4 24 16Q24 36 0 36Q-24 36 -24 16Q-24 -4 0 -36Z'
      p.fill(main, drop)
      p.stroke(ink, 2.4, drop)
      p.fill(light, 'M-12 -12Q-16 2 -8 8Q-14 -6 -6 -16Z')
      p.fill(pop, 'M6 -24L-6 2L4 2L-6 26L10 -2L0 -2Z')
      p.stroke(ink, 1.4, 'M6 -24L-6 2L4 2L-6 26L10 -2L0 -2Z')
      p.dot(trim, 0, 32, 2)
    },
    print(p, [ink, light, , trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let x = -40; x <= 40; x += 20) p.stroke(light, 1, `M${x} -198V198`)
      p.stroke(trim, 3, 'M-52 -150Q0 -190 52 -150')
      p.stroke(trim, 3, 'M-52 150Q0 190 52 150')
      for (let y = -140; y < 150; y += 22) p.dot(light, y % 44 === 0 ? -30 : 30, y, 2.4)
      p.fill(pop, 'M-18 70L18 70L0 110Z')
      p.stroke(ink, 1.6, 'M-18 70L18 70L0 110Z')
      p.at(0, -6, 1, mark)
    },
  },

  baddecisions: {
    original: ['#201c24', '#fcdfbd', '#fd3439', '#df9648', '#ffd23f'],
    alternate: ['#241229', '#fcdfbd', '#ff6fb0', '#3effef', '#ff3d54'],
    panel: 'blaze',
    mark(p, [ink, light, main, trim]) {
      const skull = 'M0 -34Q24 -34 24 -8Q24 6 16 14L16 28L8 36H-8L-16 28L-16 14Q-24 6 -24 -8Q-24 -34 0 -34Z'
      p.fill(light, skull)
      p.stroke(ink, 2.4, skull)
      p.dot(ink, -10, -6, 6, 7)
      p.dot(ink, 10, -6, 6, 7)
      p.fill(ink, 'M-3 10L3 10L0 18Z')
      p.stroke(ink, 2, 'M-12 22L-4 22M4 22L12 22M-8 22L-4 28M8 22L4 28')
      for (const [x, s] of [[-14, 0.8], [0, 1], [14, 0.8]] as const) p.at(x, -34, s, q => {
        q.fill(main, 'M0 0Q-8 -14 0 -26Q8 -14 0 0Z')
        q.fill(trim, 'M0 -2Q-4 -12 0 -20Q4 -12 0 -2Z')
      })
    },
    print(p, [ink, , main, trim], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let y = -190; y < -70; y += 26) p.stroke(trim, 3, `M-52 ${y}L-10 ${y + 20}`)
      for (let y = -190; y < -70; y += 26) p.stroke(trim, 3, `M52 ${y}L10 ${y + 20}`)
      p.at(0, -6, 1, mark)
      p.fill(trim, 'M-52 70H52V202H-52Z')
      for (let i = 0; i < 18; i++) {
        const x = -44 + (i % 6) * 17, y = 86 + Math.floor(i / 6) * 36
        p.fill(ink, `M${x} ${y}Q${x + 6} ${y - 6} ${x + 12} ${y}Q${x + 6} ${y + 6} ${x} ${y}Z`)
      }
      for (const [x, y] of [[-16, 50], [16, 168]] as const) p.at(x, y, 1.3, q => {
        q.fill(main, 'M0 0Q-8 -14 0 -26Q8 -14 0 0Z')
        q.fill(trim, 'M0 -2Q-4 -12 0 -20Q4 -12 0 -2Z')
      })
    },
  },

  privatedance: {
    original: ['#311625', '#ffe9ac', '#f1b944', '#b5752f', '#9f288b'],
    alternate: ['#111933', '#eeffff', '#cde2f2', '#8fa5c4', '#2affda'],
    panel: 'wing',
    mark(p, [ink, , main, trim, pop]) {
      for (let i = -3; i <= 3; i++) p.at(0, 10, 1, q => {
        q.fill(main, 'M0 0L-5 -38L0 -46L5 -38Z')
        q.fill(trim, 'M0 -8L-2 -34L0 -40L2 -34Z')
        q.fill(pop, 'M0 -46L-4 -38L0 -32L4 -38Z')
      }, i * 0.27)
      p.dot(ink, 0, 10, 11)
      p.dot(main, 0, 10, 8)
      p.dot(pop, 0, 10, 3)
      for (let i = 0; i < 5; i++) ring(p, trim, -16 + i * 8, 30 + Math.abs(i - 2) * 2, 4, 2)
    },
    print(p, [ink, light, main, trim], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let i = -6; i <= 6; i++) p.at(0, -6, 1, q => {
        q.fill(main, 'M0 0L-7 -160L0 -176L7 -160Z')
      }, i * 0.18)
      p.dot(ink, 0, -6, 40)
      ring(p, trim, 0, -6, 38, 2.4)
      for (let y = -196; y < 196; y += 16) {
        ring(p, trim, -46, y, 4, 1.6)
        ring(p, trim, 46, y, 4, 1.6)
      }
      p.at(0, -6, 1, mark)
      for (const [x, y] of [[-20, 120], [22, 150], [-14, -140], [18, -170]] as const) spark(p, light, x, y, 1.8)
    },
  },

  roomservice: {
    original: ['#181225', '#ff95a7', '#b11145', '#d46b86', '#ebc568'],
    alternate: ['#211239', '#95f8ec', '#008882', '#5bb89a', '#ffc49e'],
    panel: 'court',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = 0; i < 5; i++) p.at(0, -4, 1, q => {
        q.fill(light, 'M0 -6Q10 -20 2 -30Q0 -34 -2 -30Q-10 -20 0 -6Z')
        q.fill(main, 'M0 -10Q5 -18 1 -24Q0 -26 -1 -24Q-5 -18 0 -10Z')
      }, i * 2 * Math.PI / 5)
      p.dot(trim, 0, -4, 5)
      p.dot(ink, 0, -4, 2)
      p.stroke(main, 4, 'M-20 14Q0 26 20 14')
      p.stroke(trim, 1.4, 'M-20 14Q0 26 20 14')
      p.dot(pop, 0, 32, 7)
      p.dot(ink, 0, 32, 3)
      p.fill(pop, 'M-3 38L3 38L3 48L-3 48ZM-6 48L-3 48L-3 52L-6 52ZM3 48L6 48L6 52L3 52Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(main, -52, -202, 104, 404)
      p.fill(ink, 'M-52 -202H-10L-30 -100H-52Z')
      p.fill(ink, 'M52 -202H10L30 -100H52Z')
      p.stroke(trim, 2, 'M-10 -202L-30 -100M10 -202L30 -100')
      for (let y = -190; y < -110; y += 18) p.stroke(light, 1.2, `M-50 ${y}q6 10 0 20`)
      for (let y = -190; y < -110; y += 18) p.stroke(light, 1.2, `M50 ${y}q-6 10 0 20`)
      p.at(0, -6, 1, mark)
      p.stroke(trim, 3, 'M-30 70Q-40 120 -20 170Q-10 190 0 198')
      for (const [x, y] of [[-32, 80], [-22, 110], [-14, 150], [-6, 180]] as const) p.at(x, y, 0.55, q => {
        for (let i = 0; i < 5; i++) q.at(0, 0, 1, r => {
          r.fill(light, 'M0 -6Q10 -20 2 -30Q0 -34 -2 -30Q-10 -20 0 -6Z')
        }, i * 2 * Math.PI / 5)
        q.dot(trim, 0, 0, 3)
      })
      p.dot(pop, 24, 170, 8)
      p.dot(ink, 24, 170, 3)
    },
  },

  nostrings: {
    original: ['#160f28', '#f2e3ff', '#5e18b2', '#fdc54a', '#f13bd9'],
    alternate: ['#3e1728', '#fff0da', '#ff3f26', '#ffe197', '#ffd544'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(ink, -8, 0, 26)
      ring(p, trim, -8, 0, 26, 6)
      ring(p, trim, 10, 0, 26, 6)
      p.dot(main, 10, 0, 20)
      ring(p, pop, 10, 0, 20, 2)
      spark(p, light, -20, -18, 1.6)
      spark(p, light, 24, 16, 1.4)
      p.stroke(pop, 4, 'M-32 -30L32 30')
      p.stroke(light, 1.4, 'M-32 -30L32 30')
    },
    print(p, [ink, , main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const y of [-150, 150]) {
        ring(p, trim, -14, y, 30, 6)
        ring(p, trim, 14, y, 30, 6)
        p.dot(main, 14, y, 24)
        ring(p, pop, 14, y, 24, 2)
      }
      for (let y = -100; y < 100; y += 20) p.stroke(pop, 2, `M-50 ${y}L50 ${y + 16}`)
      for (let y = -92; y < 100; y += 20) p.stroke(pop, 2, `M50 ${y}L-50 ${y + 16}`)
      p.at(0, -6, 1, mark)
    },
  },

  beachclub: {
    original: ['#052e30', '#ffeaca', '#f5bb49', '#017c80', '#ff6349'],
    alternate: ['#1735ac', '#d7faff', '#cfe5ff', '#3f6fd4', '#ff529f'],
    panel: 'track',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(pop, 0, 6, 26)
      for (let i = 0; i < 7; i++) {
        const a = Math.PI + i * Math.PI / 6
        p.stroke(pop, 2, `M0 6L${Math.cos(a) * 34} ${6 + Math.sin(a) * 34}`)
      }
      const shell = 'M0 -30Q24 -16 20 10Q16 30 0 32Q-16 30 -20 10Q-24 -16 0 -30Z'
      p.fill(light, shell)
      p.stroke(ink, 2.2, shell)
      for (const x of [-12, -6, 0, 6, 12]) p.stroke(trim, 2, `M0 28L${x} ${-26 + Math.abs(x) * 0.3}`)
      p.dot(main, 0, 20, 4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(light, -52, -202, 104, 404)
      for (let y = -196; y < -100; y += 10) for (let x = -48; x <= 48; x += 16) ring(p, trim, x, y, 4, 1.2)
      p.fill(main, 'M-30 -130L30 -130L0 -90Z')
      p.stroke(ink, 2, 'M-30 -130L30 -130L0 -90Z')
      p.at(0, -6, 1, mark)
      for (const side of [-1, 1]) p.at(side * 38, side < 0 ? 120 : 160, 1, q => {
        q.ctx.scale(side, 1)
        q.stroke(ink, 3.2, 'M0 40Q-14 10 -4 -16')
        for (let i = 0; i < 5; i++) q.at(-4, -16, 1, r => {
          r.fill(ink, 'M0 0Q14 -8 22 -2Q12 4 0 0Z')
        }, -0.8 + i * 0.4)
      })
      for (let y = 170; y < 198; y += 8) p.stroke(pop, 1.6, `M-50 ${y}Q0 ${y + 6} 50 ${y}`)
    },
  },

  badhabit: {
    original: ['#1b2445', '#f7fbff', '#a1b2cf', '#51d6ff', '#cfe9ff'],
    alternate: ['#4d1f40', '#fff1df', '#dd9286', '#ec4868', '#ffcf9e'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = 0; i < 8; i++) p.at(0, 0, 1, q => {
        const arc = 'M0 -40Q10 -30 0 -20Q-10 -30 0 -40Z'
        q.fill(i % 2 ? main : trim, arc)
        q.stroke(ink, 1.2, arc)
      }, i * Math.PI / 4)
      const cross = 'M-7 -34L7 -34L7 -8L32 -8L32 8L7 8L7 34L-7 34L-7 8L-32 8L-32 -8L-7 -8Z'
      p.fill(light, cross)
      p.stroke(ink, 2.4, cross)
      p.fill(main, 'M-4 -30L4 -30L4 30L-4 30Z')
      p.fill(main, 'M-30 -4L30 -4L30 4L-30 4Z')
      spark(p, trim, 0, -36, 2.4)
      spark(p, trim, 36, 0, 1.8)
      spark(p, trim, -36, 0, 1.8)
      spark(p, pop, 0, 36, 1.8)
      p.dot(pop, 0, 0, 5)
      p.dot(ink, 0, 0, 2.2)
    },
    print(p, [ink, light, main, trim], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const side of [-1, 1]) for (let y = -194; y < 194; y += 36) {
        p.stroke(trim, 2, `M${side * 50} ${y}Q${side * 38} ${y + 18} ${side * 50} ${y + 36}`)
      }
      p.rect(light, -12, -198, 24, 396)
      p.stroke(ink, 2, 'M-12 -198V198M12 -198V198')
      p.rect(light, -40, -36, 80, 24)
      p.stroke(ink, 2, 'M-40 -36H40M-40 -12H40')
      p.at(0, -24, 1.3, mark)
      for (let y = 24; y < 180; y += 46) {
        const glass = `M-10 ${y}Q0 ${y - 16} 10 ${y}L10 ${y + 28}L-10 ${y + 28}Z`
        p.fill(y % 92 === 24 ? main : trim, glass)
        p.stroke(ink, 1.6, glass)
      }
      for (const [x, y] of [[-30, -150], [30, -150], [-30, 160], [30, 160]] as const) spark(p, trim, x, y, 2.4)
    },
  },

  splithare: {
    original: ['#211832', '#f0a8ff', '#963bba', '#c6d1ee', '#ff5fd1'],
    alternate: ['#411d53', '#fff4df', '#18a8b9', '#f35394', '#eaffff'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      for (const side of [-1, 1]) {
        const ear = `M${side * 10} -2Q${side * 16} -22 ${side * 9} -36Q${side * 4} -24 ${side * 2} -2Z`
        p.fill(side < 0 ? ink : main, ear)
        p.stroke(ink, 1.6, ear)
        p.fill(trim, heart(side * 9, -36, 0.6))
      }
      for (const side of [-1, 1]) p.fill(trim, `M${side * 5} -18Q${side * 11} -26 ${side * 6} -33Q${side * 2} -27 ${side * 5} -18Z`)
      const face = 'M0 -22A22 22 0 1 1 0 22A22 22 0 1 1 0 -22Z'
      p.fill(ink, 'M0 -22A22 22 0 0 0 0 22Z')
      p.fill(main, 'M0 -22A22 22 0 0 1 0 22Z')
      p.stroke(light, 2, face)
      p.dot(light, -8, -2, 2.6)
      p.dot(trim, 8, -2, 2.6)
      p.fill(trim, heart(0, 8, 1.6))
      p.stroke(ink, 1.4, heart(0, 8, 1.6))
      p.dot(pop, -3, 4, 1.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 52, 404)
      p.rect(main, 0, -202, 52, 404)
      p.stroke(trim, 2.6, 'M0 -202V202')
      for (const side of [-1, 1]) {
        const ear = `M${side * 16} -198Q${side * 36} -110 ${side * 14} -24Q${side * 5} -60 ${side * 3} -198Z`
        p.fill(side < 0 ? light : trim, ear)
        p.stroke(ink, 2, ear)
        p.fill(pop, heart(side * 11, -186, 1.1))
      }
      for (const side of [-1, 1]) p.fill(trim, `M${side * 8} -26Q${side * 18} -42 ${side * 9} -56Q${side * 3} -44 ${side * 8} -26Z`)
      let zip = 'M0 -20'
      for (let y = -10; y <= 60; y += 10) zip += `L${(y / 10) % 2 ? 4 : -4} ${y}`
      p.stroke(light, 2, zip)
      p.at(0, 20, 1.5, mark)
      for (let y = 76; y < 196; y += 26) {
        p.fill(pop, heart(0, y, 1.1))
        p.stroke(ink, 1.3, heart(0, y, 1.1))
      }
    },
  },

  hotpursuit: {
    original: ['#111222', '#d5e6fc', '#383650', '#3387ff', '#ed374f'],
    alternate: ['#3d2126', '#fff3cf', '#b36338', '#ffcc61', '#00e1c3'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      const cap = 'M-26 -6Q-30 -30 0 -34Q30 -30 26 -6Q14 -14 0 -12Q-14 -14 -26 -6Z'
      p.fill(main, cap)
      p.stroke(ink, 2.2, cap)
      p.fill(ink, 'M-28 -6Q0 2 28 -6Q28 2 0 6Q-28 2 -28 -6Z')
      p.fill(light, star(0, -20, 11))
      p.stroke(trim, 1.6, star(0, -20, 11))
      for (const side of [-1, 1]) {
        p.dot(ink, side * 13, 18, 11, 8.5)
        p.dot(light, side * 13, 18, 8, 6)
        p.stroke(pop, 1.8, `M${side * 13 - 5} 13L${side * 13 + 5} 23`)
      }
      p.stroke(ink, 3.4, 'M-4 18H4')
      p.dot(trim, 0, 18, 1.6)
      p.stroke(pop, 2, 'M-24 36Q0 44 24 36')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(main, -52, -202, 104, 404)
      p.rect(ink, -52, -202, 104, 30)
      p.dot(pop, -22, -187, 14)
      p.dot(trim, 22, -187, 14)
      p.dot(ink, -22, -187, 6)
      p.dot(ink, 22, -187, 6)
      for (let y = -150; y < 150; y += 24) {
        p.stroke(trim, 6, `M-52 ${y}L52 ${y + 14}`)
        p.stroke(pop, 6, `M-52 ${y + 14}L52 ${y + 28}`)
      }
      p.rect(ink, -52, -8, 104, 16)
      p.at(0, 0, 1.4, mark)
      for (let i = 0; i < 10; i++) p.fill(i % 2 ? ink : light, `M${-50 + i * 10} 182L${-40 + i * 10} 182L${-40 + i * 10} 198L${-50 + i * 10} 198Z`)
    },
  },

  foolaround: {
    original: ['#1c1329', '#fff7e5', '#f12e4a', '#f7c44e', '#7a1ccf'],
    alternate: ['#381d67', '#fff0fb', '#ac68f6', '#18c39c', '#ff2f8f'],
    panel: 'court',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = -2; i <= 2; i++) p.fill(i % 2 ? main : light, `M${i * 14} -34L${i * 14 + 7} -26L${i * 14} -18L${i * 14 - 7} -26Z`)
      p.fill(trim, heart(-14, 8, 1.4))
      p.stroke(ink, 1.6, heart(-14, 8, 1.4))
      for (const [dx, dy] of [[14, -2], [6, 10], [22, 10]] as const) p.dot(pop, dx, dy, 7)
      p.fill(pop, 'M11 14L17 14L15 24L13 24Z')
      p.dot(main, 0, 34, 8)
      p.dot(light, 0, 34, 4)
      p.dot(ink, -16, 34, 5)
      p.dot(ink, 16, 34, 5)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let y = -196; y < -40; y += 26) for (let x = -44; x <= 44; x += 22) {
        p.fill((Math.round((y + 196) / 26) + Math.round((x + 44) / 22)) % 2 ? main : light, `M${x} ${y}L${x + 11} ${y + 13}L${x} ${y + 26}L${x - 11} ${y + 13}Z`)
      }
      p.at(0, -6, 1.4, mark)
      for (let y = 60; y < 196; y += 20) p.stroke(trim, 3, `M-50 ${y}Q0 ${y + 14} 50 ${y}`)
      for (let i = 0; i < 7; i++) p.dot(i % 2 ? main : pop, -42 + i * 14, 188, 7)
    },
  },

  fullmoon: {
    original: ['#232638', '#fffafa', '#585f79', '#b1bbce', '#75e9ec'],
    alternate: ['#361b24', '#ffe4c0', '#b65333', '#ffae3c', '#3f7a4a'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(pop, 0, -8, 24)
      p.dot(light, 0, -8, 20)
      for (const side of [-1, 1]) p.fill(main, `M${side * 14} -26Q${side * 22} -40 ${side * 10} -40Q${side * 6} -34 ${side * 2} -24Z`)
      const head = 'M0 -20Q-20 -16 -20 2Q-20 20 0 24Q20 20 20 2Q20 -16 0 -20Z'
      p.fill(main, head)
      p.stroke(ink, 2, head)
      p.fill(trim, 'M0 6Q-10 2 -12 14Q-6 22 0 16Q6 22 12 14Q10 2 0 6Z')
      p.dot(ink, -7, -2, 2.6)
      p.dot(ink, 7, -2, 2.6)
      p.dot(pop, -7, -2.6, 1)
      p.dot(pop, 7, -2.6, 1)
      p.fill(ink, 'M-2 4L2 4L0 10Z')
      p.fill(light, 'M6 28Q20 34 16 44Q9 40 6 28Z')
      p.fill(ink, 'M13 38Q18 41 16 44Q13 43 13 38Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.dot(pop, 0, -108, 58)
      p.dot(light, 0, -108, 50)
      for (let i = 0; i < 9; i++) p.dot(trim, -42 + (i * 41) % 84, -196 + (i * 23) % 60, 2)
      p.at(0, -108, 1.7, mark)
      for (let y = -6; y < 150; y += 14) {
        p.stroke(main, 3, `M-20 ${y}L-12 ${y + 10}`)
        p.stroke(trim, 1.6, `M20 ${y}L12 ${y + 10}`)
      }
      const tail = 'M-26 158Q0 128 26 158Q30 188 0 198Q-30 188 -26 158Z'
      p.fill(light, tail)
      p.stroke(ink, 2, tail)
      p.fill(main, 'M-10 168Q0 158 10 168Q12 186 0 192Q-12 186 -10 168Z')
    },
  },

  fallingleaves: {
    original: ['#171322', '#f6d9c9', '#cb1739', '#ff5332', '#e9af56'],
    alternate: ['#122651', '#eefcff', '#234889', '#58efe0', '#99aeff'],
    panel: 'track',
    mark(p, [ink, light, main, trim, pop]) {
      const leaf = star(0, -4, 34, 13, 7)
      p.fill(main, leaf)
      p.stroke(ink, 2.2, leaf)
      const core = star(0, -4, 23, 9, 7)
      p.fill(trim, core)
      let veins = ''
      for (let i = 0; i < 7; i++) {
        const a = -Math.PI / 2 + i * 2 * Math.PI / 7
        veins += `M0 -4L${(34 * Math.cos(a)).toFixed(1)} ${(-4 + 34 * Math.sin(a)).toFixed(1)}`
      }
      p.stroke(pop, 1.3, veins)
      p.fill(ink, 'M-3 26L3 26L2 38L-2 38Z')
      let lace = 'M-22 40'
      for (let x = -22; x < 22; x += 8.8) lace += `Q${(x + 4.4).toFixed(1)} 44 ${(x + 8.8).toFixed(1)} 40`
      p.stroke(ink, 2, lace)
      for (let x = -18; x <= 18; x += 8.8) p.dot(light, x, 42, 1)
    },
    print(p, [ink, , , trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const side of [-1, 1]) for (let y = -198; y < 198; y += 18) {
        p.stroke(trim, 1.4, `M${side * 50} ${y}Q${side * 44} ${y + 9} ${side * 50} ${y + 18}`)
      }
      p.at(0, -24, 1.6, mark)
      const falling = [[-30, 50, 0.5, 0.4], [26, 90, 0.4, -0.3], [-20, 140, 0.45, 0.6], [22, 182, 0.35, -0.5]] as const
      for (const [x, y, s, r] of falling) p.at(x, y, s, mark, r)
      for (let i = 0; i < 10; i++) p.dot(pop, -40 + (i * 23) % 80, -150 + (i * 31) % 90, 1.6)
    },
  },

  afterhours: {
    original: ['#141320', '#fffbf3', '#332e46', '#c7cce3', '#dd3157'],
    alternate: ['#232561', '#e3f6ff', '#506bd3', '#ffd483', '#40dfdd'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(light, 'M3 -27A26 26 0 1 0 25 11A23 23 0 0 1 3 -27Z')
      spark(p, trim, 14, -12, 2.8)
      spark(p, light, 25, -21, 1.1)
      const loops = 'M0 16Q-24 -1 -21 17Q-20 31 0 19Q20 31 21 17Q24 -1 0 16Z'
      p.fill(main, loops)
      p.stroke(trim, 1.7, loops)
      p.dot(ink, 0, 17, 6)
      p.dot(pop, 0, 17, 4)
      p.dot(light, -1, 16, 1.3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const side of [-1, 1]) {
        const x = side * 37
        p.stroke(trim, 1.6, `M${x} -200V200`)
        for (let y = -192; y < 200; y += 16) {
          p.stroke(light, 2, `M${x} ${y}q${side * 16} 8 0 16`)
          p.dot(trim, x, y, 2.8)
        }
      }
      p.fill(main, 'M-37 -201H37V-121Q0 -86 -37 -121ZM-37 201H37V121Q0 86 -37 121Z')
      for (const y of [-145, 145]) {
        ring(p, trim, 0, y, 19)
        spark(p, light, 0, y, 3.2)
        p.dot(pop, 0, y, 3.6)
      }
      p.rect(light, -37, -66, 74, 9)
      p.rect(light, -37, 57, 74, 9)
      p.at(0, 0, 1.12, mark)
    },
  },

  portofcall: {
    original: ['#152953', '#fff9ed', '#3962b0', '#e6b569', '#d52044'],
    alternate: ['#12565d', '#d8fff6', '#54e3ca', '#ffc364', '#ff735c'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      ring(p, pop, 0, 0, 26, 7)
      ring(p, light, 0, 0, 26, 2.4)
      for (let i = 0; i < 8; i++) p.at(0, 0, 1, q => {
        q.fill(ink, 'M-3 -32L3 -32L3 -24L-3 -24Z')
      }, i * Math.PI / 4)
      const tower = 'M-6 18L-8 -6L-4 -22L4 -22L8 -6L6 18Z'
      p.fill(light, tower)
      p.stroke(ink, 2, tower)
      p.fill(main, 'M-8 -6L8 -6L7 2L-7 2Z')
      p.fill(trim, 'M-4 -22L4 -22L5 -16L-5 -16Z')
      p.fill(pop, 'M-3 -27Q0 -31 3 -27Q1 -24 0 -26Q-1 -24 -3 -27Z')
      p.fill(ink, 'M-6 -10H6V-8H-6ZM-6 4H6V6H-6Z')
      p.dot(ink, 0, 18, 4)
      p.stroke(ink, 1.8, 'M16 -36Q21 -40 26 -36M26 -36Q31 -40 36 -36')
    },
    print(p, [ink, light, main, trim], mark) {
      p.rect(main, -52, -202, 104, 404)
      p.rect(ink, -52, -202, 104, 18)
      p.rect(light, -52, -180, 104, 10)
      p.rect(light, -52, -166, 104, 10)
      p.at(0, -60, 1.9, mark)
      for (let y = -40; y < 160; y += 26) p.stroke(trim, 3, `M-48 ${y}Q0 ${y + 16} 48 ${y}`)
      for (const [x, y] of [[-30, 130], [0, 150], [30, 130]] as const) p.at(x, y, 0.6, q => {
        q.stroke(ink, 2, 'M-10 0Q-5 -4 0 0M0 0Q5 -4 10 0')
      })
      p.rect(ink, -52, 176, 104, 10)
      p.rect(light, -52, 190, 104, 8)
    },
  },

  rabbithole: {
    original: ['#100f1b', '#fff7ef', '#372b44', '#c2cbdf', '#ff669f'],
    alternate: ['#4a1029', '#ffded8', '#9d1540', '#f8bc71', '#ff3d53'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      for (const side of [-1, 1]) {
        const ear = `M${side * 8} -10Q${side * 20} -30 ${side * 10} -40Q${side * 2} -34 ${side * -2} -16Q${side * 2} -8 ${side * 8} -10Z`
        p.fill(ink, ear)
        p.stroke(light, 1.4, ear)
      }
      const frame = heart(0, -2, 1.7)
      p.fill(main, frame)
      p.stroke(trim, 2.4, frame)
      p.ctx.save()
      p.ctx.clip(new Path2D(frame))
      for (let x = -24; x <= 24; x += 8) p.stroke(trim, 1, `M${x} -26V22`)
      for (let y = -26; y <= 22; y += 8) p.stroke(trim, 1, `M-24 ${y}H24`)
      p.ctx.restore()
      p.fill(pop, 'M-8 0L0 -6L8 0L0 14Z')
      p.stroke(ink, 1.4, 'M-8 0L0 -6L8 0L0 14Z')
      p.fill(ink, 'M-14 26L-2 20L0 26L-2 32ZM14 26L2 20L0 26L2 32Z')
      p.dot(ink, 0, 26, 3)
      p.dot(light, 0, 26, 1.3)
    },
    print(p, [ink, light, main, trim], mark) {
      p.rect(main, -52, -202, 104, 404)
      for (const side of [-1, 1]) {
        const ear = `M${side * 14} -190Q${side * 38} -140 ${side * 18} -70Q${side * 4} -100 ${side * -6} -170Q${side * 2} -198 ${side * 14} -190Z`
        p.fill(ink, ear)
        p.stroke(light, 1.6, ear)
      }
      const frame = heart(0, -10, 3.2)
      p.fill(ink, frame)
      p.stroke(trim, 3, frame)
      p.ctx.save()
      p.ctx.clip(new Path2D(frame))
      for (let x = -46; x <= 46; x += 15) p.stroke(trim, 1.4, `M${x} -48V72`)
      for (let y = -48; y <= 72; y += 15) p.stroke(trim, 1.4, `M-46 ${y}H46`)
      p.ctx.restore()
      p.at(0, 80, 1.8, mark)
      p.rect(light, -52, 110, 104, 14)
      const tail = 'M0 140Q-22 150 -20 172Q-18 194 0 198Q18 194 20 172Q22 150 0 140Z'
      p.fill(light, tail)
      p.stroke(main, 2, tail)
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5
        p.dot(light, Math.cos(a) * 14, 170 + Math.sin(a) * 14, 5)
      }
    },
  },

  jadebloom: {
    original: ['#073638', '#ffcea2', '#0d7772', '#f08d62', '#e7bd67'],
    alternate: ['#6d2042', '#ffefe1', '#e26a7e', '#ffe283', '#79d5ac'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(main, 2, 'M-26 24Q-10 10 0 20Q10 10 26 24')
      p.fill(main, 'M-20 18Q-14 8 -6 12Q-10 2 -2 -4Q2 6 10 4Q6 14 16 18Q4 20 0 28Q-6 20 -20 18Z')
      for (let i = 0; i < 6; i++) p.at(0, -10, 1, q => {
        q.fill(light, 'M0 -2Q-8 -14 0 -24Q8 -14 0 -2Z')
        q.fill(trim, 'M0 -6Q-4 -14 0 -20Q4 -14 0 -6Z')
      }, i * Math.PI / 3)
      p.dot(pop, 0, -10, 6)
      p.dot(ink, 0, -10, 2.4)
    },
    print(p, [ink, , main, , pop], mark) {
      p.rect(main, -52, -202, 104, 404)
      p.stroke(ink, 3, 'M0 -198Q-14 -100 6 0Q18 90 -4 198')
      p.at(0, -120, 1.8, mark)
      const sprays = [[-26, 20, 0.7, 0.3], [24, 70, 0.55, -0.4], [-18, 130, 0.6, 0.5], [16, 176, 0.45, -0.2]] as const
      for (const [x, y, s, r] of sprays) p.at(x, y, s, mark, r)
      for (let i = 0; i < 8; i++) p.dot(pop, -40 + (i * 29) % 80, -170 + (i * 37) % 180, 1.8)
      for (let y = -190; y < 190; y += 40) {
        p.fill(ink, `M-50 ${y}Q-46 ${y + 8} -50 ${y + 16}`)
        p.fill(ink, `M50 ${y}Q46 ${y + 8} 50 ${y + 16}`)
      }
    },
  },

  plumwine: {
    original: ['#260f26', '#60cdbf', '#771831', '#b73251', '#e3bc72'],
    alternate: ['#170e35', '#f3dffc', '#4c287d', '#9362ce', '#6effdc'],
    panel: 'blaze',
    mark(p, [ink, light, main, trim, pop]) {
      for (const side of [-1, 1]) p.at(0, 0, 1, q => {
        q.ctx.scale(side, 1)
        q.stroke(pop, 2, 'M4 -20Q20 -28 18 -12Q28 -8 18 2Q24 14 10 14Q14 26 0 24')
        q.dot(pop, 18, -12, 2.4)
        q.dot(pop, 18, 2, 2.4)
      })
      p.dot(ink, 0, 0, 16)
      p.dot(main, 0, 0, 13)
      for (let i = 0; i < 8; i++) p.at(0, 0, 1, q => {
        q.fill(i % 2 ? trim : main, 'M0 -2L4 -11L0 -13L-4 -11Z')
      }, i * Math.PI / 4)
      p.dot(trim, 0, 0, 5)
      spark(p, light, -4, -3, 1.6)
      spark(p, pop, 0, 0, 1)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(main, -52, -202, 104, 404)
      for (const side of [-1, 1]) for (let y = -190; y < 190; y += 34) {
        p.stroke(pop, 2, `M${side * 48} ${y}Q${side * 36} ${y + 17} ${side * 48} ${y + 34}`)
      }
      p.at(0, -40, 2, mark)
      for (let y = 20; y < 180; y += 22) p.stroke(trim, 2.4, `M-40 ${y}Q0 ${y + 12} 40 ${y}`)
      for (let i = 0; i < 9; i++) spark(p, light, -36 + (i * 29) % 72, 40 + (i * 41) % 150, 1.8)
      p.rect(ink, -52, 188, 104, 14)
      p.rect(trim, -52, 194, 104, 3)
    },
  },

  vespers: {
    original: ['#161421', '#fff9ee', '#40384d', '#aea8be', '#ffad56'],
    alternate: ['#411e43', '#ede4dc', '#d1b69c', '#d58c67', '#6adecc'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      ring(p, trim, 0, -10, 22, 2)
      for (let i = 0; i < 10; i++) p.at(0, -10, 1, q => {
        q.fill(i % 2 ? main : light, 'M0 -2L4 -18L0 -22L-4 -18Z')
      }, i * Math.PI / 5)
      p.dot(ink, 0, -10, 8)
      p.dot(trim, 0, -10, 5)
      p.fill(main, 'M-8 22L8 22L5 38L-5 38Z')
      p.fill(light, 'M-5 38L5 38L3 44L-3 44Z')
      p.fill(pop, 'M0 16Q4 9 0 2Q-4 9 0 16Z')
      spark(p, pop, 0, 4, 1.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const side of [-1, 1]) for (let y = -194; y < 194; y += 38) {
        p.stroke(trim, 1.6, `M${side * 48} ${y}Q${side * 38} ${y + 19} ${side * 48} ${y + 38}`)
      }
      p.at(0, -100, 1.8, mark)
      p.fill(light, 'M-30 -30H30L20 150Q0 180 -20 150Z')
      p.stroke(ink, 2, 'M-30 -30H30L20 150Q0 180 -20 150Z')
      p.fill(main, 'M-22 -24H22L16 20H-16Z')
      for (let y = 30; y < 150; y += 22) p.stroke(trim, 1.2, `M-16 ${y}Q0 ${y + 10} 16 ${y}`)
      for (const y of [70, 120, 170]) {
        p.fill(main, `M-5 ${y}L5 ${y}L3 ${y + 14}L-3 ${y + 14}Z`)
        p.fill(pop, `M0 ${y - 6}Q4 ${y - 13} 0 ${y - 20}Q-4 ${y - 13} 0 ${y - 6}Z`)
      }
    },
  },

  laneeight: {
    original: ['#151c4d', '#fcfdff', '#424889', '#57d9ff', '#ff81ac'],
    alternate: ['#005360', '#fffae0', '#009986', '#b8ff95', '#ffaf3d'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      for (const side of [-1, 1]) p.at(0, 0, 1, q => {
        q.ctx.rotate(side * 0.6)
        q.rect(main, -36, -6, 72, 12)
        q.stroke(ink, 1.4, 'M-36 -6H36M-36 6H36')
        q.rect(pop, -36, -2, 72, 4)
      })
      ring(p, ink, 0, -8, 7, 2.2)
      ring(p, ink, 0, 4, 7, 2.2)
      ring(p, trim, 0, -8, 5, 1.4)
      ring(p, trim, 0, 4, 5, 1.4)
      for (const [x, y, r] of [[-18, -22, 2.2], [16, -26, 1.6], [24, 20, 2], [-24, 18, 1.4]] as const) p.dot(light, x, y, r)
      p.stroke(trim, 1.6, 'M-30 32Q-15 26 0 32Q15 26 30 32')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const side of [-1, 1]) {
        const x = side * 44
        p.stroke(trim, 3, `M${x} -198V198`)
        for (let y = -190; y < 198; y += 20) p.dot(light, x, y, 3.4)
      }
      p.rect(main, -52, -140, 104, 60)
      p.rect(pop, -52, -112, 104, 10)
      p.at(0, -16, 1.9, mark)
      for (let i = 0; i < 14; i++) p.dot(light, -30 + (i * 23) % 60, 20 + (i * 31) % 160, i % 3 ? 2 : 3.4)
      p.rect(main, -52, 170, 104, 28)
      p.stroke(trim, 2, 'M-52 184H52')
    },
  },

  doubletake: {
    original: ['#153964', '#fffbf8', '#9ac6db', '#912643', '#ffda85'],
    alternate: ['#431945', '#fff7ea', '#e6b381', '#147c80', '#9ff1c2'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, 0, 0, 34)
      p.ctx.save()
      p.ctx.beginPath()
      p.ctx.arc(0, 0, 34, 0, Math.PI * 2)
      p.ctx.clip()
      for (let x = -30; x <= 30; x += 12) p.rect(trim, x - 1.4, -34, 2.8, 68)
      for (let y = -30; y <= 30; y += 12) p.rect(trim, -34, y - 1.4, 68, 2.8)
      for (let x = -24; x <= 24; x += 12) p.rect(light, x - 0.6, -34, 1.2, 68)
      p.ctx.restore()
      ring(p, ink, 0, 0, 34, 2.2)
      const tie = 'M-7 -34L7 -34L10 -6L0 6L-10 -6Z'
      p.fill(light, tie)
      p.stroke(ink, 1.8, tie)
      p.fill(pop, 'M-4 -28H4V-10H-4Z')
      const knot = 'M-8 -6L8 -6L5 8L-5 8Z'
      p.fill(ink, knot)
      const tail = 'M-9 8L9 8L6 34L-6 34Z'
      p.fill(pop, tail)
      p.stroke(ink, 1.6, 'M-6 14L6 14M-6 22L6 22M-6 30L6 30')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(main, -52, -202, 104, 404)
      for (let x = -48; x <= 48; x += 16) p.rect(trim, x - 1.8, -202, 3.6, 404)
      for (let y = -196; y <= 196; y += 16) p.rect(trim, -52, y - 1.8, 104, 3.6)
      for (let x = -40; x <= 40; x += 16) p.rect(light, x - 0.8, -202, 1.6, 404)
      p.rect(light, -52, -202, 104, 16)
      p.stroke(ink, 2, 'M-52 -186H52')
      p.at(0, -84, 2, mark)
      p.rect(trim, -52, 20, 104, 14)
      p.rect(ink, -52, 34, 104, 4)
      p.dot(ink, 0, 27, 6)
      p.dot(pop, 0, 27, 3)
      p.rect(light, -52, 186, 104, 16)
      p.stroke(ink, 2, 'M-52 186H52')
    },
  },

  clockworkrose: {
    original: ['#151424', '#fff0ca', '#45304b', '#eaba65', '#c93650'],
    alternate: ['#0a2530', '#f4ffff', '#136368', '#cbedff', '#40d9b3'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = 0; i < 12; i++) p.at(0, 0, 1, q => {
        q.fill(trim, 'M-1.6 -34L1.6 -34L1.6 -28L-1.6 -28Z')
      }, i * Math.PI / 6)
      ring(p, trim, 0, 0, 24, 2.4)
      p.dot(light, 0, 0, 20)
      for (let i = 0; i < 16; i++) p.at(0, 0, 1, q => {
        q.fill(main, 'M0 -14L2 -11L0 -8L-2 -11Z')
      }, i * Math.PI / 8)
      p.stroke(ink, 2.2, 'M0 0L0 -16')
      p.stroke(ink, 1.6, 'M0 0L10 8')
      p.dot(ink, 0, 0, 2.4)
      const rose = 'M14 10Q26 2 22 -10Q30 -6 30 4Q30 16 18 18Q24 22 16 28Q10 22 14 10Z'
      p.fill(pop, rose)
      p.stroke(ink, 1.8, rose)
      p.fill(main, 'M16 16Q20 12 24 14Q20 18 16 16Z')
    },
    print(p, [ink, , main, trim], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const side of [-1, 1]) for (let y = -196; y < 196; y += 14) {
        p.rect(trim, side * 48 - 4, y, 8, 7)
      }
      for (let i = 0; i < 24; i++) {
        const a = i * Math.PI / 12
        p.stroke(main, 2, `M0 -20L${Math.cos(a) * 190} ${-20 + Math.sin(a) * 190}`)
      }
      p.at(0, -20, 2.1, mark)
      for (let y = 150; y < 196; y += 10) p.stroke(trim, 2, `M-40 ${y}Q0 ${y + 6} 40 ${y}`)
    },
  },
} satisfies Partial<Record<BaseId, SkateArt>>
