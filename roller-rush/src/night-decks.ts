import type { BaseId } from './outfits.ts'
import type { SkateArt } from './skate-art.ts'
import type { Pen } from './thread.ts'

/** A stroked outline circle: the standard two-arc trick for a full ring in a single path. */
function ring(p: Pen, ink: string, cx: number, cy: number, r: number, width = 1.4): void {
  p.stroke(ink, width, `M${cx - r} ${cy}A${r} ${r} 0 1 0 ${cx + r} ${cy}A${r} ${r} 0 1 0 ${cx - r} ${cy}`)
}

/** A tiny four-point glint, for stage light, jewel and ember sparkle. */
function spark(p: Pen, ink: string, x: number, y: number, s = 1): void {
  p.fill(ink, `M${x} ${y - 4 * s}L${x + s} ${y - s}L${x + 4 * s} ${y}L${x + s} ${y + s}L${x} ${y + 4 * s}L${x - s} ${y + s}L${x - 4 * s} ${y}L${x - s} ${y - s}Z`)
}

export const NIGHT = {
  disconight: {
    original: ['#2b0b26', '#fff0fa', '#ec1b7a', '#b2175f', '#d8d8e8'],
    alternate: ['#3a2200', '#fff3c4', '#f5a623', '#c77d00', '#ffd84d'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M0 -42L9 -13L40 -9L15 8L22 39L0 20L-22 39L-15 8L-40 -9L-9 -13Z')
      p.stroke(ink, 2, 'M0 -42L0 20M-40 -9L22 39M40 -9L-22 39M-9 -13L15 8M9 -13L-15 8')
      p.fill(pop, 'M0 -42L9 -13L0 -5L-9 -13Z')
      p.fill(light, 'M-40 -9L-9 -13L-15 8L-22 39Z')
      p.fill(trim, 'M40 -9L9 -13L15 8L22 39Z')
      spark(p, light, -30, -28, 1.4)
      spark(p, light, 32, -24, 1.1)
      spark(p, light, 0, 36, 1)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(trim, 'M0 -200Q26 -160 14 -108Q8 -84 0 -72Q-8 -84 -14 -108Q-26 -160 0 -200Z')
      p.stroke(main, 2, 'M0 -190L0 -75M-10 -150L10 -130M10 -150L-10 -130')
      p.at(0, -6, 1, mark)
      spark(p, light, -34, -70, 1.2)
      spark(p, light, 34, -62, 1)
      p.fill(main, 'M0 96Q22 130 10 170Q4 190 0 198Q-4 190 -10 170Q-22 130 0 96Z')
      p.stroke(pop, 2, 'M0 110L0 190M-10 150L10 170M10 150L-10 170')
      spark(p, light, -30, 150, 1)
      spark(p, light, 28, 160, 1.2)
    },
  },

  bloomnight: {
    original: ['#3d0030', '#d6ff6b', '#ff1f8f', '#ff6fae', '#eaff3d'],
    alternate: ['#3d0008', '#ffd34d', '#e81224', '#ff4d6a', '#ffcc00'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4
        p.at(0, 0, 1, pp => {
          pp.fill(main, 'M0 -8Q14 -20 8 -36Q0 -42 -8 -36Q-14 -20 0 -8Z')
          pp.fill(trim, 'M0 -8Q-10 -22 -8 -36Q-2 -30 0 -8Z')
        }, a)
      }
      p.dot(light, 0, 0, 13)
      p.dot(pop, 0, 0, 9)
      p.dot(ink, 0, 0, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.stroke(trim, 3, 'M0 -200Q6 -140 0 -60')
      p.at(0, -6, 1, mark)
      p.stroke(trim, 3, 'M0 48Q-6 110 0 200')
      for (const [x, y, s] of [[-28, -150, 0.55], [30, -170, 0.4], [-32, 150, 0.5], [30, 175, 0.4]] as const) {
        p.at(x, y, s, pp => {
          pp.dot(main, 0, 0, 10)
          pp.dot(pop, 0, 0, 6)
        })
      }
      spark(p, light, -20, -100, 1)
      spark(p, light, 22, 110, 1.1)
    },
  },

  midnight: {
    original: ['#1a0a2e', '#e0c6ff', '#8b3dd1', '#4a1a66', '#c9a0ff'],
    alternate: ['#2e0a0a', '#ffd1c9', '#e4232f', '#8a1a1a', '#ffb400'],
    panel: 'track',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, -15, 2, 23)
      p.dot(main, 15, 2, 23)
      ring(p, ink, -15, 2, 15)
      ring(p, ink, 15, 2, 9)
      ring(p, ink, -15, 2, 7)
      p.dot(pop, -15, 2, 4)
      p.dot(pop, 15, 2, 4)
      p.dot(light, -15, 2, 1.3)
      p.dot(light, 15, 2, 1.3)
      p.fill(trim, 'M-15 2L5 -32L9 -30L-11 4Z')
      p.fill(trim, 'M15 2L-5 -32L-9 -30L11 4Z')
      p.rect(ink, -5, -38, 10, 8)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let i = -5; i <= 5; i++) {
        const x = i * 8 - 3, h = 28 + 43 * Math.abs(Math.cos(i * 1.1))
        p.rect(main, x, -200, 6, h)
        p.rect(trim, x, -200 + h, 6, 29)
        p.rect(pop, x, 200 - h, 6, h)
        p.rect(main, x, 162 - h, 6, 32)
      }
      for (const y of [-55, 55]) p.stroke(light, 2.5, `M-52 ${y}h21l6 -8l7 17l9 -25l10 21l10 -8l8 3h36`)
      p.at(0, -6, 1.22, mark)
      spark(p, light, -30, -90, 1)
      spark(p, light, 30, 100, 1)
    },
  },

  cowgirlnight: {
    original: ['#231709', '#9fd8d4', '#3a5fa0', '#c81e3a', '#2ec4c4'],
    alternate: ['#5a4632', '#ffffff', '#e9dcc4', '#ff8fb3', '#ffb6c1'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(main, 7, 'M0 36Q-34 36 -34 6Q-34 -20 -8 -20Q14 -20 14 0Q14 16 -4 16Q-16 16 -16 4')
      p.stroke(trim, 2, 'M0 36Q-34 36 -34 6Q-34 -20 -8 -20Q14 -20 14 0Q14 16 -4 16Q-16 16 -16 4')
      p.fill(main, 'M-16 4Q-24 -8 -16 -22Q-6 -34 8 -28L2 -22Q-8 -26 -14 -18Q-20 -8 -14 2Z')
      p.dot(pop, -14, -22, 3)
      p.fill(ink, 'M8 -28L20 -34L16 -24Z')
      p.stroke(light, 1.2, 'M20 -34L26 -38M20 -34L26 -32')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const y of [-114, 94]) {
        p.fill(main, `M-52 ${y - 14}l52 35l52 -35v31l-52 35l-52 -35Z`)
        p.stroke(light, 2.5, `M-52 ${y - 5}l52 35l52 -35`)
      }
      p.stroke(main, 6, 'M0 -200Q20 -170 0 -140Q-20 -110 0 -80')
      p.stroke(trim, 2, 'M0 -200Q20 -170 0 -140Q-20 -110 0 -80')
      p.at(0, -6, 1, mark)
      p.stroke(main, 6, 'M0 48Q-20 90 10 130Q30 160 0 200')
      p.stroke(trim, 2, 'M0 48Q-20 90 10 130Q30 160 0 200')
      p.fill(pop, 'M-16 -170L-10 -164L-16 -158L-22 -164Z')
      p.fill(pop, 'M14 150L20 156L14 162L8 156Z')
    },
  },

  cybernight: {
    original: ['#05050a', '#aef9ff', '#12121c', '#ff2fd6', '#00e0ff'],
    alternate: ['#05050a', '#e8ff9e', '#12121c', '#e8ff2f', '#39ff6a'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      for (const side of [-1, 1]) {
        const wing = 'M4 0Q18 -34 40 -22Q44 -4 26 6Q40 16 36 34Q16 38 4 10Z'
        p.ctx.save()
        p.ctx.scale(side, 1)
        p.stroke(light, 3, wing)
        p.fill(side > 0 ? pop : trim, wing)
        p.fill(main, 'M7 4L36 -16L19 4L29 21L9 10Z')
        p.stroke(light, 2, 'M32 -18L14 -6M28 24L10 10')
        p.ctx.restore()
      }
      p.dot(pop, -32, -14, 1.6)
      p.dot(trim, 30, 18, 1.6)
      p.fill(ink, 'M0 -14L3 0L0 20L-3 0Z')
      p.stroke(light, 1, 'M-20 -24L-28 -30M20 -24L28 -30')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const s of [-1, 1]) {
        p.rect(main, -46, s * 95 - 53, 92, 106)
        p.stroke(s > 0 ? pop : trim, 4, `M-50 ${s * 178}h16v${-105 * s}l20 ${-22 * s}`)
        p.stroke(s > 0 ? trim : pop, 4, `M50 ${s * 178}h-16v${-105 * s}l-20 ${-22 * s}`)
        for (let j = 0; j < 5; j++) p.rect(light, -22 + 10 * j, s * 91, 5, 5)
      }
      p.stroke(trim, 2, 'M-14 -200L-14 -110L0 -96')
      p.stroke(pop, 2, 'M14 -200L14 -108L0 -96')
      p.dot(pop, -14, -150, 2)
      p.dot(trim, 14, -170, 2)
      p.at(0, -6, 1, mark)
      p.stroke(pop, 2, 'M-14 48L-14 150L0 170')
      p.stroke(trim, 2, 'M14 48L14 160L0 180')
      p.dot(trim, -14, 110, 2)
      p.dot(pop, 14, 140, 2)
    },
  },

  bridenight: {
    original: ['#15101c', '#cfc9e8', '#322a4a', '#0d0b12', '#b0203a'],
    alternate: ['#6b5a46', '#fff8ec', '#f2e4ce', '#ffffff', '#c98a4b'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M0 -34Q22 -30 20 -10Q30 0 20 14Q24 30 0 36Q-24 30 -20 14Q-30 0 -20 -10Q-22 -30 0 -34Z')
      p.fill(trim, 'M0 -20Q12 -16 10 -2Q16 6 8 14Q10 22 0 24Q-10 22 -8 14Q-16 6 -10 -2Q-12 -16 0 -20Z')
      p.fill(main, 'M0 -8Q6 -6 4 2Q0 8 0 8Q0 8 -4 2Q-6 -6 0 -8Z')
      p.stroke(light, 3, 'M0 -34Q22 -30 20 -10M0 36Q-24 30 -20 14M-19 -12Q-6 -36 12 -8Q25 20 0 24Q-20 24 -12 0Q4 -16 8 4Q0 16 -5 6')
      p.fill(pop, 'M-30 -30Q-2 -48 18 -30Q-10 -24 -17 1Z')
      p.dot(pop, -14, -22, 1.6)
      p.dot(pop, 16, 18, 1.6)
      p.fill(ink, 'M-2 36L-6 44L2 44Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-50 -190Q-42 -96 0 -63Q42 -96 50 -190V-32L0 -56L-50 -32Z')
      p.stroke(light, 2.5, 'M-48 -155Q-36 -88 0 -63Q36 -88 48 -155')
      p.at(0, -6, 1.42, mark)
      p.stroke(pop, 5, 'M0 48Q6 110 -4 160Q-8 182 0 200')
      for (const s of [-1, 1]) {
        p.at(s * 3, 98 + s * 26, 1, q => {
          q.fill(trim, 'M0 0Q-36 -5 -32 -32Q-10 -32 0 0Z')
          q.stroke(light, 2, 'M0 0Q-36 -5 -32 -32Q-10 -32 0 0ZM0 0L-19 -20')
        }, s < 0 ? 1.6 : 0)
      }
      p.dot(light, -18, -130, 1.6)
      p.dot(light, 20, -150, 1.4)
      p.dot(light, -20, 150, 1.4)
    },
  },

  kitsunenight: {
    original: ['#1a0d05', '#ffd24d', '#19120d', '#d4321f', '#ff7a1a'],
    alternate: ['#0a2230', '#bfe9ff', '#ffffff', '#1f8fc4', '#6fd8ff'],
    panel: 'blaze',
    mark(p, [ink, light, main, trim, pop]) {
      const fox = 'M-32 -39L-10 -19L0 -23L10 -19L32 -39L28 -4L36 11L0 38L-36 11L-28 -4Z'
      p.stroke(pop, 5, fox)
      p.fill(main, fox)
      p.fill(trim, 'M-28 -30L-16 -18L-24 -11ZM28 -30L16 -18L24 -11ZM-32 10L-10 8L0 27L10 8L32 10L0 34Z')
      p.fill(light, 'M-5 1L-25 -8Q-18 7 -5 1ZM5 1L25 -8Q18 7 5 1ZM0 -19L5 -12L0 -6L-5 -12Z')
      p.fill(ink, 'M-6 16L0 22L6 16L0 14Z')
      p.fill(pop, 'M0 38Q10 28 6 16Q14 20 14 32Q10 42 0 38Z')
      p.fill(trim, 'M0 38Q-10 28 -6 16Q-14 20 -14 32Q-10 42 0 38Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(trim, 'M-50 -146Q-18 -70 -28 -94Q14 -38 50 -94V23L0 73L-50 46Z')
      p.dot(main, 0, -6, 47)
      ring(p, light, 0, -6, 45, 2.3)
      p.fill(trim, 'M0 -200Q14 -176 6 -156Q16 -150 10 -128Q4 -138 0 -130Q-4 -138 -10 -128Q-16 -150 -6 -156Q-14 -176 0 -200Z')
      p.at(0, -6, 1, mark)
      p.fill(pop, 'M0 48Q16 70 6 96Q18 104 8 132Q2 118 0 128Q-2 118 -8 132Q-18 104 -6 96Q-16 70 0 48Z')
      p.dot(light, -22, -150, 1)
      p.dot(light, 24, -170, 1.2)
      p.dot(light, -20, 160, 1)
      p.dot(light, 22, 140, 1.2)
    },
  },

  idolnight: {
    original: ['#120a1f', '#ffffff', '#7b3fd4', '#1c1428', '#c9a4ff'],
    alternate: ['#3d0022', '#ffffff', '#ff4fa3', '#38e0d8', '#ff8fd0'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(main, 7, 'M-30 2Q-30 -34 0 -34Q30 -34 30 2')
      p.dot(main, -30, 10, 9, 12)
      p.dot(main, 30, 10, 9, 12)
      p.dot(trim, -30, 10, 5, 7)
      p.dot(trim, 30, 10, 5, 7)
      p.fill(ink, 'M0 26C-38 2 -15 -15 0 -4C15 -15 38 2 0 26')
      p.fill(pop, 'M0 21C-33 1 -12 -11 0 0C12 -11 33 1 0 21')
      p.dot(light, -30, 6, 1.6)
      p.dot(light, 30, 6, 1.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let i = 0; i < 5; i++) ring(p, i % 2 ? trim : main, 0, -140 + i * 2, 18 + i * 14, i % 2 ? 2 : 5)
      for (let i = 0; i < 4; i++) ring(p, main, 0, 148, 24 + i * 14, 3)
      p.at(0, -6, 1, mark)
      p.stroke(pop, 3, 'M-10 50Q-16 90 -6 110Q-14 130 -4 150Q-12 170 0 196')
      p.stroke(trim, 3, 'M10 50Q16 86 6 108Q16 126 6 148Q16 168 2 196')
      spark(p, light, -26, 90, 1)
      spark(p, light, 24, 130, 1.1)
    },
  },

  gothnight: {
    original: ['#0d0d12', '#e8e8f0', '#1c1c22', '#8a1620', '#c9c9d8'],
    alternate: ['#0d0d12', '#e8e8f0', '#1c1622', '#6a1f8f', '#b35ce0'],
    panel: 'court',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-14 -40L14 -40L24 -20L24 20L14 40L-14 40L-24 20L-24 -20Z')
      p.stroke(trim, 6, 'M-14 -40L14 -40L24 -20L24 20L14 40L-14 40L-24 20L-24 -20Z')
      p.stroke(light, 1.4, 'M-14 -40L14 -40L24 -20L24 20L14 40L-14 40L-24 20L-24 -20Z')
      for (let y = -34; y <= 34; y += 10) {
        p.fill(light, `M-24 ${y}L-28 ${y + 3}L-24 ${y + 6}Z`)
        p.fill(light, `M24 ${y}L28 ${y + 3}L24 ${y + 6}Z`)
      }
      p.stroke(pop, 2.4, 'M0 -18L0 10M-10 -4L10 -4')
      p.dot(ink, 0, 22, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -29, -202, 58, 404)
      p.stroke(trim, 5, 'M-40 -193V-74L0 -38L40 -74V-193M-40 193V74L0 38L40 74V193')
      p.stroke(light, 1.5, 'M-40 -193V-74L0 -38L40 -74V-193M-40 193V74L0 38L40 74V193')
      for (let y = -196; y < -106; y += 11) {
        p.fill(trim, `M-30 ${y}L-34 ${y + 4}L-30 ${y + 8}Z`)
        p.fill(trim, `M30 ${y}L34 ${y + 4}L30 ${y + 8}Z`)
      }
      p.at(0, -6, 1, mark)
      for (let y = 106; y < 196; y += 11) {
        p.fill(trim, `M-30 ${y}L-34 ${y + 4}L-30 ${y + 8}Z`)
        p.fill(trim, `M30 ${y}L34 ${y + 4}L30 ${y + 8}Z`)
      }
      p.fill(pop, 'M-14 150Q0 140 14 150L10 176Q0 184 -10 176Z')
    },
  },

  racenight: {
    original: ['#1a0505', '#ffffff', '#e0202f', '#0d0d0f', '#ff6b6b'],
    alternate: ['#05101a', '#ffffff', '#1f5fd6', '#0d0d0f', '#6ba6ff'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      for (const s of [-1, 1]) p.at(s * 10, 0, 1, q => {
        q.stroke(pop, 4, 'M0 -36V38')
        q.rect(s < 0 ? main : light, s < 0 ? -24 : 0, -36, 24, 24)
        for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
          if ((i + j) % 2) q.rect(s < 0 ? light : trim, (s < 0 ? -24 : 0) + 8 * i, -36 + 8 * j, 8, 8)
        }
      }, s * 0.42)
      p.fill(ink, 'M0 0L14 12L0 24L-14 12Z')
      p.dot(light, 0, 12, 5)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(trim, 'M-36 -202H25L-28 -66L35 80L4 202H-27L-5 80L-52 -74Z')
      p.stroke(main, 5, 'M42 -160L-45 -46M-42 160L45 46')
      for (let y = -200; y < -106; y += 14) {
        const even = Math.floor((y + 200) / 14) % 2 === 0
        p.rect(even ? light : main, -50, y, 16, 14)
        p.rect(even ? main : light, 34, y, 16, 14)
      }
      p.at(0, -6, 1, mark)
      p.stroke(pop, 4, 'M0 48L0 200')
      for (let y = 106; y < 200; y += 14) {
        const even = Math.floor((y - 106) / 14) % 2 === 0
        p.rect(even ? light : main, -50, y, 16, 14)
        p.rect(even ? main : light, 34, y, 16, 14)
      }
    },
  },

  flamenconight: {
    original: ['#0d0d0f', '#ffd94d', '#1c1416', '#8a1f2a', '#d4321f'],
    alternate: ['#0d0d0f', '#a9c6ff', '#1c1416', '#2a4a8a', '#3d6fd4'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, -14, 0, 18, 20)
      p.dot(main, 14, 0, 18, 20)
      ring(p, pop, -14, 0, 18, 4.5)
      ring(p, light, 14, 0, 18, 3)
      p.dot(ink, 0, 1, 4)
      p.dot(pop, -14, -4, 5)
      p.dot(pop, 14, -4, 5)
      p.stroke(trim, 2.5, 'M-14 18Q0 30 14 18')
      p.stroke(trim, 2.5, 'M-14 -18Q0 -28 14 -18')
      p.dot(light, -20, 6, 1.3)
      p.dot(light, 20, 6, 1.3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let i = 0; i < 6; i++) {
        const y = -200 + i * 16
        p.fill(i % 2 ? trim : main, `M${-36 + i * 2} ${y}Q0 ${y - 14} ${36 - i * 2} ${y}L${30 - i * 2} ${y + 14}Q0 ${y + 2} ${-30 + i * 2} ${y + 14}Z`)
      }
      p.at(0, -6, 1, mark)
      p.stroke(pop, 3, 'M-20 50Q0 60 20 50')
      p.stroke(pop, 3, 'M-24 160Q0 174 24 160')
      spark(p, light, -24, 130, 1)
      spark(p, light, 24, 180, 1)
    },
  },

  angelnight: {
    original: ['#1a140a', '#ffffff', '#d4af37', '#ffe28a', '#6a2aa8'],
    alternate: ['#1a0a0a', '#ffffff', '#d8d8e0', '#e8c9cf', '#8a1a2a'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      ring(p, main, 0, 0, 30, 7)
      p.dot(ink, 8, -4, 27)
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4
        p.stroke(trim, 2, `M${Math.cos(a) * 34} ${Math.sin(a) * 34}L${Math.cos(a) * 42} ${Math.sin(a) * 42}`)
      }
      p.dot(pop, -14, 8, 2)
      p.dot(light, -20, -14, 1.3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(trim, 'M-30 -200L-24 -200L-2 -100L-8 -100ZM30 -200L24 -200L2 -100L8 -100Z')
      p.at(0, -6, 1, mark)
      p.fill(pop, 'M-30 48Q-46 110 -30 170Q-20 196 -10 200L-16 150Q-20 110 -8 60Z')
      p.fill(pop, 'M30 48Q46 110 30 170Q20 196 10 200L16 150Q20 110 8 60Z')
      p.stroke(main, 1.6, 'M-30 48Q-46 110 -30 170')
      p.stroke(main, 1.6, 'M30 48Q46 110 30 170')
      spark(p, light, -18, -150, 1)
      spark(p, light, 20, -170, 1.1)
    },
  },

  balletnight: {
    original: ['#0d0d12', '#f0f0f5', '#16161c', '#1a7a6e', '#2ec4b6'],
    alternate: ['#5a4a3a', '#ffffff', '#f3ecf5', '#e8d2a0', '#d4a5d8'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      const swan = 'M-1 33Q-38 20 -33 -6L-14 0L-20 -21Q-6 -14 2 7Q22 4 11 -12Q-7 -34 14 -38Q28 -41 30 -26L40 -21L24 -20Q14 -28 13 -22Q11 -20 23 -9Q40 14 15 28Z'
      p.stroke(pop, 4, swan)
      p.fill(main, swan)
      p.stroke(light, 2.2, 'M-30 0Q-9 24 3 11M-19 -14Q-8 6 0 6M7 -31Q12 -42 25 -33')
      p.fill(pop, 'M4 -36L10 -42L8 -34Z')
      p.dot(ink, 2, -30, 1.6)
      p.stroke(trim, 1.3, 'M-20 10Q-10 6 0 10M-18 20Q-8 16 2 20M-14 28Q-4 24 6 28')
      p.dot(light, -14, -4, 1.4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let y = -180; y < -50; y += 18) p.stroke(y % 36 ? pop : trim, 3, `M-50 ${y}Q0 ${y + 29} 50 ${y}`)
      p.fill(trim, 'M-50 140Q0 176 50 100V205H-50Z')
      p.at(0, -6, 1, mark)
      for (let i = 0; i < 4; i++) {
        const y = 60 + i * 34, s = 0.9 - i * 0.16
        p.at(i % 2 ? -8 : 8, y, s, pp => {
          pp.fill(main, 'M0 10Q-14 2 -10 -10Q-4 -18 6 -12Q14 -6 8 4Z')
          pp.stroke(pop, 2.5, 'M-6 -2Q0 -6 4 0')
        })
      }
      spark(p, light, -24, 110, 1)
    },
  },

  dragonnight: {
    original: ['#0a1a10', '#ffe9a8', '#1f4a2e', '#d4af37', '#2a6b3f'],
    alternate: ['#2a0a0a', '#ffe9a8', '#8a1f2a', '#d4af37', '#b23347'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(main, 9, 'M0 30Q-32 30 -32 0Q-32 -30 0 -30Q26 -30 26 -8Q26 10 6 10')
      p.stroke(trim, 2, 'M0 30Q-32 30 -32 0Q-32 -30 0 -30Q26 -30 26 -8Q26 10 6 10')
      p.stroke(light, 2.6, 'M-13 25Q-42 10 -23 -20M-12 -28Q22 -38 27 -9M20 1L33 -14M17 1L20 -16')
      for (let i = 0; i < 5; i++) p.stroke(ink, 1.2, `M${-26 + i * 12} 24Q${-20 + i * 12} 30 ${-14 + i * 12} 24`)
      p.fill(main, 'M6 10Q18 8 24 -2Q30 6 24 16Q16 22 6 16Z')
      p.fill(ink, 'M20 10L28 6L24 14Z')
      p.dot(pop, 18, 4, 1.6)
      p.fill(pop, 'M26 -8Q34 -10 36 -4Q32 -2 26 -2Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.stroke(main, 8, 'M0 -200Q20 -170 0 -150Q-20 -130 0 -110')
      p.stroke(trim, 2, 'M0 -200Q20 -170 0 -150Q-20 -130 0 -110')
      p.at(0, -6, 1, mark)
      p.stroke(main, 8, 'M8 48Q30 80 6 110Q-16 136 8 166Q20 184 0 200')
      p.stroke(trim, 2, 'M8 48Q30 80 6 110Q-16 136 8 166Q20 184 0 200')
      p.fill(pop, 'M0 190Q10 198 6 206M0 190Q-8 198 -4 206')
      for (const [x, y] of [[-20, -160], [22, -180], [-18, 130], [24, 170]] as const) {
        p.fill(light, `M${x} ${y}Q${x + 8} ${y - 6} ${x + 4} ${y + 6}Q${x - 4} ${y + 4} ${x} ${y}Z`)
      }
    },
  },

  piratenight: {
    original: ['#1a0d05', '#ffffff', '#991c2b', '#dd754e', '#d4af37'],
    alternate: ['#06201c', '#ffffff', '#1f7a78', '#d8cdb0', '#d4af37'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      for (const s of [-1, 1]) {
        p.at(0, 0, 1, q => {
          q.ctx.scale(s, 1)
          q.stroke(trim, 6, 'M6 -8C38 -9 12 33 39 20Q42 8 34 12M5 2C-5 21 29 38 34 29M10 6C20 26 3 26 7 39')
          q.stroke(main, 4, 'M7 -3Q39 9 32 -9T43 -15')
        })
      }
      p.dot(pop, 0, -12, 24, 26)
      p.dot(main, 0, -12, 21, 24)
      p.dot(ink, 0, -9, 13)
      p.dot(light, 0, -9, 10)
      p.dot(ink, 0, -9, 5)
      p.dot(pop, 3, -12, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let y = -176; y < 190; y += 22) {
        p.stroke(main, 6, `M-50 ${y}q13 -14 25 0t25 0t25 0t25 0`)
      }
      ring(p, pop, 0, -6, 48, 2.5)
      p.dot(ink, 0, -6, 46)
      p.stroke(trim, 7, 'M-20 -200Q-36 -170 -14 -150M20 -200Q36 -170 14 -150')
      p.at(0, -6, 1, mark)
      p.stroke(trim, 7, 'M-16 50Q-40 90 -10 120Q-30 150 -4 180')
      p.stroke(trim, 7, 'M16 50Q40 90 10 120Q30 150 4 180')
      for (let i = 0; i < 5; i++) p.dot(light, -30 + i * 15, 190 - (i % 2) * 10, 1.6)
    },
  },

  witchnight: {
    original: ['#0d0d12', '#e8c9ff', '#18141f', '#d4af37', '#6a2a8f'],
    alternate: ['#0d120d', '#b8f0c9', '#18141f', '#c97a2e', '#2f8f5a'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, 0, 0, 30)
      ring(p, pop, 0, 0, 30, 5)
      ring(p, light, 0, 0, 27, 1.5)
      p.stroke(trim, 3, 'M-18 29H18L9 36H-9Z')
      p.fill(pop, 'M-26 7Q-16 -8 -4 5T26 3Q22 25 0 27Q-20 27 -26 7Z')
      p.fill(pop, 'M-14 -14Q-4 -24 8 -18Q0 -14 -6 -6Q-12 -8 -14 -14Z')
      p.stroke(light, 2, 'M-16 -18Q-10 -24 0 -24')
      p.dot(trim, 0, 2, 2)
      p.fill(ink, 'M-16 30L16 30L10 38L-10 38Z')
      spark(p, light, 20, -22, 1.2)
      spark(p, light, -22, 16, 1)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const s of [-1, 1]) {
        p.stroke(pop, 6, `M-47 ${s * 56}Q-7 ${s * 116} 32 ${s * 74}T45 ${s * 153}`)
        p.dot(light, 0, s * 67, 10)
        p.dot(ink, s * 5, s * 64, 9)
        spark(p, light, -31, s * 58, 1.5)
        spark(p, light, 24, s * 110, 1.6)
      }
      p.stroke(trim, 2, 'M-10 -200Q-20 -170 -4 -150Q10 -168 2 -196')
      p.stroke(trim, 2, 'M10 -190Q22 -160 6 -144')
      p.at(0, -6, 1, mark)
      for (const [x, y, r] of [[-24, 70, 2], [20, 90, 1.4], [-14, 120, 1.6], [26, 150, 2], [0, 180, 1.4]] as const) ring(p, pop, x, y, r, 1)
      p.fill(main, 'M-6 190Q0 184 6 190L10 200L-10 200Z')
    },
  },

  spynight: {
    original: ['#05050a', '#e1f4ff', '#212748', '#4254ad', '#29adff'],
    alternate: ['#140505', '#ffd700', '#43131a', '#a51d36', '#ff5028'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-40 -4L-24 -20L-6 -16L-6 16L-24 20L-40 4Z')
      p.fill(main, 'M40 -4L24 -20L6 -16L6 16L24 20L40 4Z')
      p.fill(pop, 'M-32 -2L-20 -10L-12 -6L-12 6L-20 10L-32 2Z')
      p.fill(pop, 'M32 -2L20 -10L12 -6L12 6L20 10L32 2Z')
      p.rect(ink, -6, -5, 12, 10)
      p.stroke(light, 2.7, 'M-40 -4L-24 -20L-6 -16H6L24 -20L40 -4M-29 -4L-18 5M16 -4L25 3')
      p.stroke(trim, 3, 'M-40 -8L-48 -14M40 -8L48 -14')
      p.dot(light, -34, -16, 1.2)
      p.dot(light, 34, -16, 1.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-50 -190L50 -126V-72L-50 -136ZM-50 60L50 124V178L-50 114Z')
      for (let y = -80; y <= 80; y += 6) p.stroke(trim, 1.1, `M-52 ${y}H52`)
      p.stroke(light, 3, 'M-44 -78V-98H-25M44 -78V-98H25M-44 42V62H-25M44 42V62H25')
      ring(p, pop, 0, -150, 10, 2.4)
      ring(p, pop, 0, -150, 24, 2)
      p.stroke(pop, 1.2, 'M-26 -150L-14 -150M14 -150L26 -150M0 -176L0 -164M0 -136L0 -124')
      p.at(0, -6, 1, mark)
      p.stroke(trim, 3, 'M-20 54L-20 90L0 100L20 90L20 54')
      for (let y = 110; y < 196; y += 18) p.stroke(trim, 3, `M-24 ${y}L-12 ${y}M12 ${y}L24 ${y}`)
    },
  },

  galnight: {
    original: ['#1a1208', '#ffe9b0', '#3a5fa0', '#d4a017', '#ff5fa8'],
    alternate: ['#2a2a30', '#f5f5f8', '#3a5fa0', '#8a8a94', '#2ec4c4'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(light, 'M0 -34Q-26 -30 -32 -4Q-36 20 -16 34Q0 40 16 34Q36 20 32 -4Q26 -30 0 -34Z')
      p.stroke(ink, 2, 'M0 -34Q-26 -30 -32 -4Q-36 20 -16 34Q0 40 16 34Q36 20 32 -4Q26 -30 0 -34Z')
      p.fill(main, 'M-26 -30L-34 -42L-18 -32ZM26 -30L34 -42L18 -32Z')
      p.fill(pop, 'M-10 22L0 30L10 22L0 14Z')
      for (const [x, y] of [[-14, -10], [12, -14], [-4, 6], [16, 10], [-20, 10]] as const) {
        ring(p, trim, x, y, 4.5, 1.6)
        p.dot(ink, x + 1, y - 1, 1.4)
      }
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(light, 'M-26 -200Q-36 -182 -22 -164Q-8 -176 -18 -196Z')
      p.fill(pop, 'M-52 -84L51 -118V-97L-52 -63ZM-52 116L51 82V103L-52 137Z')
      for (const [x, y, r] of [[-20, -180, 5], [16, -160, 4], [-8, -140, 5.5], [22, -190, 4], [-28, -160, 4]] as const) {
        ring(p, trim, x, y, r, 1.6)
        p.dot(ink, x, y, 1.4)
      }
      p.at(0, -6, 1, mark)
      p.fill(light, 'M0 48Q-14 90 0 130Q14 170 0 200Q-10 170 -16 130Q-10 90 0 48Z')
      for (const [x, y, r] of [[-10, 80, 4], [14, 100, 5], [-16, 130, 4.5], [10, 150, 5], [-6, 180, 4]] as const) {
        ring(p, trim, x, y, r, 1.6)
        p.dot(ink, x, y, 1.4)
      }
      p.fill(main, 'M-14 190L-18 198L-10 198ZM14 190L10 198L18 198Z')
    },
  },

  campusnight: {
    original: ['#1b1427', '#fff2cf', '#9f183d', '#ed4155', '#ffc456'],
    alternate: ['#11293a', '#fff8df', '#075c53', '#28bf95', '#ffcf73'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(pop, 'M-44 -29L-18 -18Q0 -25 18 -18L44 -29L32 -3Q29 22 0 39Q-29 22 -32 -3Z')
      p.fill(ink, 'M-36 -21L-16 -14Q0 -20 16 -14L36 -21L28 -2Q27 19 0 33Q-27 19 -28 -2Z')
      for (const s of [-1, 1]) {
        p.dot(main, 14 * s, 0, 14)
        p.dot(light, 14 * s, 0, 11)
        p.dot(ink, 12 * s, 0, 7)
        p.dot(pop, 10 * s, -2, 2.5)
        p.fill(trim, `M0 -7L${34 * s} -17L${6 * s} -1Z`)
      }
      p.fill(pop, 'M-6 9L0 5L6 9L0 20Z')
      p.stroke(pop, 2, 'M-12 18L0 27L12 18')
      spark(p, light, 0, -28, 2.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(main, -52, -202, 104, 404)
      for (let i = -4; i <= 4; i++) {
        p.rect(ink, -52, i * 52 - 10, 104, 20)
        p.rect(trim, -52, i * 52 - 16, 104, 3)
        p.rect(pop, -52, i * 52 + 4, 104, 1.5)
      }
      for (const x of [-34, 18]) {
        p.rect(ink, x, -202, 16, 404)
        p.rect(pop, x + 7, -202, 2, 404)
      }
      p.fill(ink, 'M-52 -95L0 -68L52 -95V50L0 92L-52 50Z')
      p.stroke(pop, 3, 'M-52 -86L0 -59L52 -86M-52 41L0 82L52 41')
      p.stroke(trim, 5, 'M-52 -77L0 -50L52 -77M-52 32L0 72L52 32')
      p.at(0, -5, 1, mark)
      for (const y of [-151, 148]) {
        p.dot(ink, 0, y, 19)
        ring(p, pop, 0, y, 17)
        spark(p, light, 0, y, 3)
      }
    },
  },

  serafukunight: {
    original: ['#100e36', '#eaffff', '#4143bd', '#4de9ff', '#ffd77d'],
    alternate: ['#2e1032', '#fff1cb', '#b81948', '#ff8055', '#ffe269'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(pop, 'M13 -39A40 40 0 1 0 36 19A34 34 0 0 1 13 -39Z')
      spark(p, light, 14, -10, 5.6)
      spark(p, pop, 33, -23, 1.4)
      p.fill(main, 'M-46 11Q-23 35 0 12T46 11Q20 11 16 25Q-8 47 -46 11')
      p.stroke(trim, 4, 'M-43 14Q-25 29 -2 10T43 9')
      p.stroke(light, 2, 'M-28 29Q-13 35 2 23T30 14')
      p.dot(ink, -24, 4, 2.6)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const sign of [-1, 1]) {
        p.at(0, 0, 1, q => {
          q.fill(main, 'M-52 -201H52V-72Q20 -48 0 -80T-52 -84Z')
          for (let y = -194; y < -80; y += 26) {
            q.stroke(trim, 2, `M-52 ${y}q25 -22 52 2t52 2`)
            q.stroke(light, 1, `M-52 ${y + 6}q25 -22 52 2t52 2`)
          }
          q.stroke(pop, 2, 'M-52 -75Q-24 -104 0 -73T52 -65')
          spark(q, light, -31, -55, 2)
          spark(q, pop, 21, -44, 1.1)
        }, sign < 0 ? Math.PI : 0)
      }
      p.at(0, 0, 1, mark)
    },
  },

  velvetthorn: {
    original: ['#210e24', '#ffe5cf', '#991338', '#ff4562', '#ffc578'],
    alternate: ['#281534', '#fff1ff', '#843987', '#ed97eb', '#d7eaff'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(pop, 'M0 25Q-18 39 -43 24L-33 22L-45 12Q-17 8 0 25Q20 8 45 12L33 22L43 24Q18 39 0 25')
      p.stroke(ink, 2, 'M-37 17L0 29L37 17')
      const petals = 'M-31 -17Q-33 -32 -15 -31Q-1 -47 14 -32Q35 -34 31 -15C47 4 20 30 0 32C-26 27 -46 -2 -31 -17Z'
      p.fill(main, petals)
      p.stroke(pop, 2.4, petals)
      p.fill(trim, 'M-30 -16Q-11 -10 -6 4L5 21Q-23 17 -30 -16M-20 -26Q14 -38 20 -16Q-1 -25 -12 -10ZM-1 0Q8 -15 32 -15Q22 -9 10 15Z')
      p.stroke(ink, 3, 'M-31 -17Q-9 -13 -3 8Q1 -9 31 -15M-19 -9Q-14 -30 12 -19Q19 -16 10 -10Q-5 -7 -5 -14L2 -14')
      p.stroke(light, 2, 'M-27 -26Q-24 -30 -16 -29M-1 -35Q7 -35 13 -29M12 0L23 -8')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const angle of [0, Math.PI]) p.at(0, 0, 1, q => {
        q.fill(main, 'M-52 -202H52V-59L0 -97L-52 -59Z')
        q.stroke(pop, 2, 'M-52 -62L0 -100L52 -62M-52 -51L0 -89L52 -51')
        q.stroke(ink, 6, 'M-26 -198V-84M26 -198V-84')
        for (let y = -188; y < -98; y += 24) {
          q.stroke(trim, 4, `M-24 ${y}l48 24m0 -24l-48 24`)
          for (const x of [-26, 26]) ring(q, pop, x, y, 3.4, 2)
        }
        q.stroke(pop, 2, 'M30 -8C42 -39 -34 -39 -12 -63Q0 -73 5 -57')
        q.fill(trim, 'M14 -34Q29 -57 41 -37Q24 -40 14 -34M-15 -50L-33 -55L-14 -43Z')
        spark(q, light, -29, -28, 1.6)
      }, angle)
      p.at(0, 0, 0.97, mark)
    },
  },

  pearldiver: {
    original: ['#0a4054', '#ffffef', '#15949c', '#74e4cc', '#ffd884'],
    alternate: ['#531337', '#fff4dd', '#c54370', '#ffafbd', '#ffdb9a'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      const shell = 'M0 34Q-46 19 -42 -5Q-43 -16 -33 -17Q-30 -29 -19 -28Q-12 -38 0 -34Q12 -38 19 -28Q30 -29 33 -17Q43 -16 42 -5Q46 19 0 34Z'
      p.fill(trim, shell)
      p.stroke(light, 3, shell)
      for (const x of [-36, -21, 0, 21, 36]) p.stroke(main, 4, `M0 26L${x} ${-31 + 0.46 * Math.abs(x)}`)
      p.fill(ink, 'M-31 11Q0 -7 31 11L13 32H-13Z')
      p.dot(pop, 0, 9, 15)
      p.dot(light, -1, 7, 12)
      p.dot(trim, -4, 3, 4)
      p.stroke(pop, 3, 'M-33 13Q0 36 33 13')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(main, -52, -202, 104, 404)
      for (let i = -8; i <= 8; i++) {
        for (let j = -1; j <= 1; j++) p.at(j * 52 + (i % 2) * 26, i * 28, 1, q => {
          q.fill(main, 'M-26 0A26 26 0 0 1 26 0Z')
          for (const r of [24, 18, 12, 6]) q.stroke(trim, 2, `M${-r} 0A${r} ${r} 0 0 1 ${r} 0`)
        })
      }
      p.fill(ink, 'M0 -117Q-8 -86 -52 -61V61Q-8 86 0 117Q8 86 52 61V-61Q8 -86 0 -117')
      for (const s of [-1, 1]) {
        for (let i = -6; i <= 6; i++) p.dot(light, i * 8, s * (86 - 0.8 * i * i), 3.3 - Math.abs(i) * 0.18)
        spark(p, pop, 0, s * 56, 2.9)
        ring(p, pop, 0, s * 155, 15, 2)
        p.dot(light, 0, s * 155, 9)
      }
      p.at(0, 0, 1, mark)
    },
  },

  deconoir: {
    original: ['#0e0e1b', '#fff0c3', '#202139', '#bc7933', '#ffcb59'],
    alternate: ['#051e26', '#e4fff9', '#086150', '#b4dcd8', '#50ffc8'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      for (let i = -3; i <= 3; i++) p.at(0, 15, 1, q => {
        q.fill(i % 2 ? trim : pop, 'M0 0L-7 -37L0 -52L7 -37Z')
        q.fill(main, 'M0 -9L-3 -36L0 -43L3 -36Z')
      }, i * 0.31)
      p.fill(ink, 'M-30 -4L0 35L30 -4L0 8Z')
      p.stroke(light, 3, 'M-33 -5L0 37L33 -5M-15 -2L0 18L15 -2')
      p.fill(pop, 'M0 -16L7 -6L0 5L-7 -6Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const angle of [0, Math.PI]) p.at(0, 0, 1, q => {
        q.fill(main, 'M0 -198L52 -104V-38L0 -77L-52 -38V-104Z')
        for (let i = -2; i <= 2; i++) {
          const x = i * 14, y = -173 + Math.abs(i) * 27
          q.stroke(trim, 2, `M${x} -202V${y}L0 -72`)
          q.fill(pop, `M${x} ${y - 12}l4 12l-4 12l-4 -12Z`)
        }
        q.stroke(pop, 3, 'M-52 -58L0 -95L52 -58M-52 -29L0 -66L52 -29')
        q.stroke(light, 1.5, 'M-52 -34L0 -71L52 -34')
        spark(q, pop, 0, -59, 1.5)
      }, angle)
      p.at(0, 0, 1, mark)
    },
  },

  silkmoth: {
    original: ['#1c1546', '#f4f0ff', '#6144b3', '#ab92ff', '#87ffe4'],
    alternate: ['#64223d', '#fff4de', '#e95167', '#ffaf83', '#fff3aa'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      for (const side of [-1, 1]) p.at(0, 0, 1, q => {
        q.ctx.scale(side, 1)
        q.fill(trim, 'M1 -6Q21 -29 45 -25Q44 1 22 4Q31 13 34 39Q20 26 11 25Q3 23 1 -6')
        q.fill(main, 'M4 -5Q24 -22 39 -21Q32 -3 18 1L5 -1ZM5 4Q21 3 26 26Q10 19 5 4')
        q.stroke(pop, 2, 'M2 -6Q18 -30 45 -25M5 -3Q33 7 35 37M2 -8Q0 -26 14 -33')
        q.dot(ink, 21, -10, 8)
        q.dot(pop, 21, -10, 5)
        q.dot(light, 18, -12, 2)
        q.dot(pop, 14, 12, 3.2)
      })
      p.dot(light, 0, 0, 3.6, 15)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (const angle of [0, Math.PI]) p.at(0, 0, 1, q => {
        q.fill(main, 'M-52 -201H52V-34Q24 -63 41 -142Q10 -94 -6 -123Q-34 -158 -52 -59Z')
        q.stroke(trim, 2.5, 'M-53 -24Q-31 -112 -15 -101T31 -106L52 -161')
        q.fill(pop, 'M-17 -146A32 32 0 1 1 22 -166A26 26 0 1 0 -17 -146')
        for (const [x, y, size] of [[-19, -135, 1.3], [13, -94, 2], [-24, -69, 1], [31, -47, 1.8]]) spark(q, light, x, y, size)
        for (let i = 0; i < 7; i++) q.dot(trim, -17 + i * 5, -53 - 8 * Math.sin(i / 2), 1.8)
      }, angle)
      p.at(0, -2, 1, mark)
    },
  },
} satisfies Partial<Record<BaseId, SkateArt>>
