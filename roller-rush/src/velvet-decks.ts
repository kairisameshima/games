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
} satisfies Partial<Record<BaseId, SkateArt>>
