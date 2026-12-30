import type { Mark, Pen } from './thread.ts'
import type { SkateArt } from './skate-art.ts'
import type { BaseId } from './outfits.ts'

const SPARK = 'M0 -9L2.1 -2.1L9 0L2.1 2.1L0 9L-2.1 2.1L-9 0L-2.1 -2.1Z'
const sparkle = (color: string): Mark => p => p.fill(color, SPARK)

/** The opaque base every deck starts from: a thin keyline border around the outfit's main colour. */
function deck(p: Pen, ink: string, main: string): void {
  p.rect(ink, -52, -202, 104, 404)
  p.rect(main, -50, -200, 100, 400)
}

export const CITY = {
  harajuku: {
    original: ['#3a1f4a', '#fff0f8', '#d9a8ec', '#fff6ea', '#ffd34d'],
    alternate: ['#190c22', '#c8ff3d', '#5a1b7a', '#ff2fb0', '#b6ff1f'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-30 8Q-38 -30 -12 -18L-15 -34L0 -16L15 -34L12 -18Q38 -30 30 8Q30 40 0 42Q-30 40 -30 8Z')
      p.fill(trim, 'M-30 8Q-22 26 0 26Q22 26 30 8Q30 40 0 42Q-30 40 -30 8Z')
      p.dot(light, -12, 1, 8)
      p.dot(light, 12, 1, 8)
      p.dot(ink, -12, p.alt ? -1 : 2, 2.6)
      p.dot(ink, 12, p.alt ? -1 : 2, 2.6)
      p.dot(pop, 0, 13, 2.4)
      p.stroke(ink, 2.4, p.alt ? 'M-9 17L9 17' : 'M-9 16Q0 23 9 16')
      for (const s of [-1, 1]) { p.stroke(ink, 1.5, `M${s * 9} 15H${s * 25}`); p.stroke(ink, 1.5, `M${s * 9} 19H${s * 25}`) }
      for (const [x, y] of [[-26, -28], [-34, -20], [-20, -34], [26, -28], [34, -20], [20, -34]]) p.dot(p.alt ? trim : pop, x, y, 3.2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      p.dot(trim, 0, -168, 42, 26)
      p.dot(trim, 0, 168, 42, 26)
      p.at(0, -170, 0.4, sparkle(pop))
      p.at(-22, -150, 0.3, sparkle(light))
      p.at(22, -150, 0.3, sparkle(light))
      p.at(0, 4, 1.15, mark)
      p.stroke(light, 3, 'M-32 -48Q0 -66 32 -48')
      p.stroke(light, 3, 'M-32 48Q0 66 32 48')
      p.at(0, 170, 0.4, sparkle(pop))
      p.at(-22, 150, 0.3, sparkle(light))
      p.at(22, 150, 0.3, sparkle(light))
      for (const s of [-1, 1]) p.dot(pop, s * 38, 0, 3.4)
    }
  },
  army: {
    original: ['#241a10', '#e8dcb8', '#5a6b2e', '#4a3018', '#f0c84a'],
    alternate: ['#1e2128', '#eef2f8', '#5d6577', '#aebbd0', '#f4f6fa'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(trim, 'M-28 -34H28V14Q28 36 0 42Q-28 36 -28 14Z')
      p.fill(main, 'M-22 -28H22V12Q22 30 0 35Q-22 30 -22 12Z')
      p.fill(ink, 'M-22 -4L0 -16L22 -4L22 4L0 -8L-22 4Z')
      p.fill(ink, 'M-22 10L0 -2L22 10L22 18L0 6L-22 18Z')
      p.at(0, -16, 0.55, sparkle(pop))
      p.dot(light, -14, -24, 1.6)
      p.dot(light, 14, -24, 1.6)
      p.dot(light, 0, -24, 1.6)
      p.stroke(ink, 2, p.alt ? 'M-22 -28H22' : 'M-22 28Q0 36 22 28')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      p.rect(trim, -50, -200, 100, 44)
      p.rect(trim, -50, 156, 100, 44)
      for (const y of [-182, -164, 160, 178]) for (const s of [-1, 1]) p.fill(ink, `M${s * 50} ${y}L${s * 20} ${y + 9}L${s * 50} ${y + 18}Z`)
      p.at(0, 0, 1.1, mark)
      p.stroke(trim, 4, 'M-50 -40L50 -56')
      p.stroke(trim, 4, 'M-50 40L50 56')
      p.stroke(light, 1.6, 'M-50 -48L50 -64M-50 48L50 64')
      p.dot(pop, -36, -90, 3)
      p.dot(pop, 36, 90, 3)
    }
  },
  fire: {
    original: ['#1c1012', '#ffd34a', '#c81e2a', '#201418', '#ff8a2e'],
    alternate: ['#201212', '#ffe066', '#8a1414', '#241818', '#d4a017'],
    panel: 'blaze',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-26 -10Q-30 -34 0 -42Q30 -34 26 -10V14Q26 36 0 42Q-26 36 -26 14Z')
      p.fill(trim, 'M-20 -6Q-22 -26 0 -32Q22 -26 20 -6V12Q20 28 0 34Q-20 28 -20 12Z')
      p.fill(pop, 'M0 -2C-9 -5 -6 -15 -3 -20Q-3 -14 1 -13C-3 -24 5 -23 1 -34C10 -27 3 -19 7 -16Q9 -18 8 -22C14 -11 7 -2 0 -2')
      p.stroke(ink, 2.6, 'M-10 18L10 -2')
      p.stroke(ink, 2.6, p.alt ? 'M-10 -2L10 18' : 'M10 2L-10 22')
      p.dot(light, 0, 28, 2.4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = 0; i < 6; i++) p.rect(i % 2 ? pop : trim, -50 + i * (100 / 6), -200, 100 / 6, 18)
      for (let i = 0; i < 6; i++) p.rect(i % 2 ? trim : pop, -50 + i * (100 / 6), 182, 100 / 6, 18)
      p.at(0, 0, 1.2, mark)
      p.fill(pop, 'M-6 -60C-26 -70 -20 -100 -12 -115Q-12 -100 -4 -96C-14 -120 10 -118 -2 -142C18 -128 2 -112 10 -106Q16 -112 14 -120C28 -96 12 -60 -6 -60')
      p.fill(light, 'M0 -72Q-10 -82 0 -98Q10 -82 0 -72')
    }
  },
  aerobics: {
    original: ['#2c0f28', '#ffffff', '#ff2f8f', '#2fe0e8', '#ffd400'],
    alternate: ['#1c1030', '#ffffff', '#5a5ce0', '#ff2f8f', '#2fe0c8'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, 0, 0, 40)
      p.fill(trim, 'M-40 -8L8 -40L40 -24L-8 8Z')
      p.fill(pop, 'M-40 10L-8 -24L8 -8L-24 26Z')
      p.dot(light, 0, 0, 10)
      p.dot(ink, 0, 0, 10, 10)
      p.stroke(ink, 2, 'M-10 0A10 10 0 0 1 10 0')
      for (const a of p.alt ? [0, 72, 144, 216, 288] : [36, 108, 180, 252, 324]) p.at(0, 0, 0.3, sparkle(light), (a * Math.PI) / 180)
      p.stroke(ink, 3.5, 'M-40 -40A40 40 0 0 1 40 40')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = -3; i <= 3; i++) p.stroke(i % 2 ? trim : pop, 10, `M${-60 + i * 22} -210L${-20 + i * 22} 210`)
      p.rect(ink, -52, -70, 104, 10)
      p.rect(ink, -52, 60, 104, 10)
      p.at(0, 0, 1.1, mark)
      p.dot(light, 0, -150, 10)
      p.dot(light, 0, 150, 10)
    }
  },
  sailor: {
    original: ['#101a30', '#ffffff', '#27437a', '#f4f6fa', '#ffd24a'],
    alternate: ['#101a30', '#ffffff', '#f2ece0', '#27437a', '#d4283a'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(trim, 0, 0, 40)
      p.dot(main, 0, 0, 33)
      p.stroke(p.alt ? ink : light, 6, 'M0 -24V20M-16 20Q0 32 16 20')
      p.stroke(pop, 3, 'M0 -24V20M-16 20Q0 32 16 20')
      p.stroke(pop, 3, 'M-14 -10H14')
      p.dot(pop, 0, -24, 5)
      p.fill(pop, 'M-20 -4Q-24 4 -14 8L-16 2Q-20 0 -20 -4')
      p.fill(pop, 'M20 -4Q24 4 14 8L16 2Q20 0 20 -4')
      for (const a of [0, 60, 120, 180, 240, 300]) p.at(0, 0, 1, q => q.dot(trim, 0, -38, 2.6), (a * Math.PI) / 180)
      p.stroke(ink, 3.5, 'M-33 0A33 33 0 1 1 33 0A33 33 0 1 1 -33 0')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      p.rect(trim, -50, -200, 100, 14)
      p.rect(pop, -50, -186, 100, 7)
      p.rect(trim, -50, 186, 100, 14)
      p.rect(pop, -50, 179, 100, 7)
      p.at(0, 0, 1.15, mark)
      p.stroke(trim, 5, 'M-45 -120Q0 -140 45 -120')
      p.stroke(trim, 5, 'M-45 120Q0 140 45 120')
      for (const y of [-75, 75]) p.stroke(p.alt ? ink : light, 3, `M-50 ${y}q12 -16 25 0t25 0t25 0t25 0`)
      p.at(0, -170, 0.5, sparkle(pop))
      p.at(0, 170, 0.5, sparkle(pop))
    }
  },
  alice: {
    original: ['#141018', '#fff8ec', '#a8d4ec', '#fdf7ea', '#e6b94a'],
    alternate: ['#1c1428', '#fff3e0', '#6a2f9e', '#f7eee0', '#2fb8a8'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-36 -10Q-40 -34 -14 -30Q-30 -18 -6 -10Q-30 -2 -14 10Q-40 14 -36 -10Z')
      p.stroke(light, 2.5, 'M-31 -13Q-28 -22 -23 -23M23 -23Q29 -22 31 -13')
      p.fill(main, 'M36 -10Q40 -34 14 -30Q30 -18 6 -10Q30 -2 14 10Q40 14 36 -10Z')
      p.dot(ink, 0, -10, 6)
      p.dot(pop, 0, -10, 2.6)
      p.stroke(trim, 2.2, 'M-30 16L-14 30M-14 16L-30 30M14 16L30 30M30 16L14 30M-30 30L-14 44M-14 30L-30 44M14 30L30 44M30 30L14 44')
      p.dot(pop, 0, 36, 3.4)
      p.stroke(ink, 2, 'M-36 16H36M-36 44H36')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      p.rect(trim, -40, -200, 80, 400)
      p.stroke(light, 3, 'M-31 -190V190M31 -190V190')
      for (let y = -150; y <= 150; y += 24) p.stroke(ink, 2, `M-20 ${y}L0 ${y + 12}L20 ${y}M-20 ${y + 12}L0 ${y}L20 ${y + 12}`)
      for (let y = -150; y <= 150; y += 24) p.dot(pop, 0, y + 6, 2.2)
      p.at(0, -4, 1.1, mark)
      p.dot(main, -40, -176, 10)
      p.dot(main, 40, 176, 10)
    }
  },
  wonder: {
    original: ['#141218', '#fff8f0', '#f5efe2', '#4aa8e0', '#e02030'],
    alternate: ['#1c1012', '#fff4ec', '#f2e8dc', '#c01828', '#d4a425'],
    panel: 'court',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(light, 'M-26 -40H26Q30 -40 30 -36V36Q30 40 26 40H-26Q-30 40 -30 36V-36Q-30 -40 -26 -40Z')
      p.stroke(main, 2, 'M-23 -34H23V34H-23Z')
      p.stroke(ink, 2, 'M-26 -36H26V36H-26Z')
      p.fill(pop, 'M0 10C-16 0 -10 -16 0 -8C10 -16 16 0 0 10')
      p.fill(trim, 'M-10 -26L-6 -18L0 -28L6 -18L10 -26L8 -16H-8Z')
      p.dot(pop, 0, -26, 2)
      p.stroke(pop, 2, p.alt ? 'M-22 -30L-18 -22' : 'M-22 26L-18 18')
      p.stroke(pop, 2, p.alt ? 'M22 -30L18 -22' : 'M22 26L18 18')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let i = 0; i < 10; i++) p.rect(i % 2 ? trim : light, -50, -200 + i * 40, 100, 20)
      p.rect(ink, -42, -192, 84, 384)
      p.rect(main, -38, -188, 76, 376)
      p.at(0, -4, 1.05, mark)
      for (const [x, y] of [[-30, -150], [30, -150], [-30, 150], [30, 150]]) p.fill(pop, `M${x} ${y - 6}C${x - 8} ${y - 10} ${x - 6} ${y} ${x} ${y + 5}C${x + 6} ${y} ${x + 8} ${y - 10} ${x} ${y - 6}`)
    }
  },
  dirndl: {
    original: ['#1a140e', '#fdf6e8', '#2e7d4a', '#201812', '#e0433a'],
    alternate: ['#1a0e14', '#fdf3ec', '#d6246e', '#3a1a44', '#e8c15a'],
    panel: 'track',
    mark(p, [ink, light, main, trim, pop]) {
      const petal = 'M0 0Q-5 -14 0 -22Q5 -14 0 0'
      for (let i = 0; i < 7; i++) p.at(0, -14, 1, q => q.fill(light, petal), (i * 2 * Math.PI) / 7)
      p.dot(pop, 0, -14, 5)
      p.fill(trim, 'M-6 6H6V40H-6Z')
      p.stroke(ink, 2, 'M-6 14H6M-6 22H6M-6 30H6')
      p.fill(main, 'M-20 40Q-10 34 0 40Q10 34 20 40L14 46Q0 42 -14 46Z')
      p.stroke(ink, 1.6, 'M0 -22V0')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      p.fill(trim, 'M-50 -200H50V-150Q0 -140 -50 -150Z')
      p.fill(trim, 'M-50 200H50V150Q0 140 -50 150Z')
      p.stroke(light, 4, 'M-50 -149Q0 -139 50 -149M-50 149Q0 139 50 149')
      for (let y = -130; y <= 130; y += 20) p.stroke(ink, 2.2, `M-16 ${y}L0 ${y + 10}L16 ${y}M-16 ${y + 10}L0 ${y}L16 ${y + 10}`)
      p.at(0, -2, 1.1, mark)
      for (const s of [-1, 1]) p.stroke(pop, 4, `M${s * 44} -200V200`)
    }
  },
  campus: {
    original: ['#141a30', '#fdf6ea', '#22305c', '#c22030', '#e8b840'],
    alternate: ['#142015', '#faf4e0', '#f2ecd8', '#2a7a4a', '#e2b840'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-24 -36H24V10Q24 32 0 42Q-24 32 -24 10Z')
      p.stroke(light, 2.4, 'M-24 -36H24V10Q24 32 0 42Q-24 32 -24 10Z')
      p.fill(trim, 'M-24 -10H24V2H-24Z')
      p.at(0, -16, 0.5, sparkle(light))
      p.fill(pop, 'M-16 10L0 2L16 10L16 18L0 10L-16 18Z')
      p.fill(pop, 'M-16 20L0 12L16 20L16 28L0 20L-16 28Z')
      p.fill(ink, p.alt ? 'M-40 -2L-26 -8L-30 4Z' : 'M40 -2L26 -8L30 4Z')
      p.fill(ink, p.alt ? 'M40 -2L26 4L30 -8Z' : 'M-40 -2L-26 4L-30 -8Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      p.rect(trim, -50, -200, 100, 30)
      p.rect(light, -50, -170, 100, 10)
      p.rect(trim, -50, 170, 100, 30)
      p.rect(light, -50, 160, 100, 10)
      p.at(0, 0, 1.15, mark)
      for (const s of [-1, 1]) p.fill(pop, `M${s * 50} -40L${s * 30} -30L${s * 50} -20Z`)
      for (const s of [-1, 1]) p.fill(pop, `M${s * 50} 40L${s * 30} 30L${s * 50} 20Z`)
    }
  },
  serafuku: {
    original: ['#121a30', '#fbf7ee', '#f3eee0', '#233a68', '#d82436'],
    alternate: ['#14102a', '#e8d6f0', '#2a1f42', '#b48ad0', '#ff6fa8'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      const petal = 'M0 -4Q19 -21 6 -36L0 -30L-6 -36Q-19 -21 0 -4Z'
      p.dot(main, 0, 0, 24)
      for (let i = 0; i < 5; i++) p.at(0, 0, 1, q => q.fill(p.alt ? trim : light, petal), (i * 2 * Math.PI) / 5)
      for (let i = 0; i < 5; i++) p.at(0, 0, 1, q => q.stroke(ink, 1.6, petal), (i * 2 * Math.PI) / 5)
      p.dot(pop, 0, 0, 7)
      for (const a of [20, 92, 164, 236, 308]) p.at(0, 0, 0.25, sparkle(trim), (a * Math.PI) / 180)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      p.stroke(trim, 10, 'M-20 -200Q10 -120 -14 -40Q-30 20 0 80Q24 130 -4 200')
      p.stroke(trim, 3, 'M-8 -66Q10 -85 32 -91M2 91Q-22 84 -37 62')
      for (const [x, y] of [[-10, -170], [14, -110], [-18, -60], [8, 10], [-14, 60], [12, 120], [-6, 175]]) {
        p.dot(pop, x, y, 4.5)
        p.at(x, y, 0.35, sparkle(light))
      }
      p.at(-29, 64, 0.42, mark, 0.3)
      p.at(28, -94, 0.5, mark, -0.2)
      p.at(0, -2, 1.1, mark)
      p.rect(trim, -50, -200, 100, 16)
      p.rect(light, -50, -182, 100, 5)
      p.rect(trim, -50, 184, 100, 16)
      p.rect(light, -50, 179, 100, 5)
    }
  },
  bloom: {
    original: ['#140a10', '#d4ff3a', '#ff2f8f', '#1a1418', '#c8f02a'],
    alternate: ['#0e141a', '#e8fbff', '#2ad8e0', '#16181e', '#8a4af0'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      const petal = 'M0 -10Q16 -22 10 -40Q0 -32 0 -30Q0 -32 -10 -40Q-16 -22 0 -10Z'
      for (let i = 0; i < 6; i++) p.at(0, 0, 1, q => q.fill(i % 2 ? pop : trim, petal), (i * Math.PI) / 3)
      p.dot(ink, 0, 0, 16)
      p.dot(main, 0, 0, 12)
      p.dot(ink, 0, 0, 7)
      p.dot(light, 0, 0, 3)
      p.stroke(light, 1.6, 'M-16 0A16 16 0 0 1 16 0')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (let r = 20; r <= 190; r += 28) p.stroke(Math.round((r - 20) / 28) % 2 ? trim : pop, 3, `M${-r} 0A${r} ${r} 0 0 1 ${r} 0`)
      for (let r = 20; r <= 190; r += 28) p.stroke(Math.round((r - 20) / 28) % 2 ? trim : pop, 3, `M${-r} 0A${r} ${r} 0 0 0 ${r} 0`)
      p.at(0, 0, 1.25, mark)
      p.rect(ink, -16, -200, 32, 14)
      p.rect(ink, -16, 186, 32, 14)
      for (const y of [-85, 85]) for (const x of [-32, 32]) p.at(x, y, 0.85, sparkle(light))
    }
  },
  mainstage: {
    original: ['#0e0a12', '#e8e4ff', '#221430', '#7a3ad0', '#c8a4ff'],
    alternate: ['#1a2230', '#f0f6ff', '#d8e8f2', '#4ab0e0', '#ff6fa8'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      const heights = [14, 26, 38, 30, 18, 38, 26, 14]
      p.dot(main, 0, 0, 25)
      heights.forEach((h, i) => {
        const a = (i / heights.length) * 2 * Math.PI
        p.at(0, 0, 1, q => q.rect(i % 2 ? pop : trim, -3, -h - 6, 6, h), a)
      })
      p.dot(ink, 0, 0, 9)
      p.dot(light, 0, 0, 4)
      p.stroke(light, 1.4, p.alt ? 'M-6 -6L6 6M-6 6L6 -6' : 'M0 -6V6M-6 0H6')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      deck(p, ink, main)
      for (const s of [-1, 1]) p.fill(trim, `M${s * 50} -200L${s * 10} 0L${s * 50} 200Z`)
      for (const s of [-1, 1]) p.fill(pop, `M${s * 50} -160L${s * 22} 0L${s * 50} 160Z`)
      p.at(0, 0, 1.2, mark)
      p.dot(light, 0, -180, 4)
      p.dot(light, 0, 180, 4)
    }
  }
} satisfies Partial<Record<BaseId, SkateArt>>
