import { star, type SkateArt } from './skate-art.ts'
import type { BaseId } from './outfits.ts'
import type { Pen } from './thread.ts'

/** Evenly spaced spokes around a full circle, from rIn to rOut. */
function rays(cx: number, cy: number, rIn: number, rOut: number, count: number, rot = 0): string {
  let d = ''
  for (let i = 0; i < count; i++) {
    const a = rot + (i * 2 * Math.PI) / count
    d += `M${(cx + rIn * Math.cos(a)).toFixed(1)} ${(cy + rIn * Math.sin(a)).toFixed(1)}L${(cx + rOut * Math.cos(a)).toFixed(1)} ${(cy + rOut * Math.sin(a)).toFixed(1)}`
  }
  return d
}

/** Evenly spaced spokes across a sector, for ribs that fan rather than wrap a full circle. */
function fan(cx: number, cy: number, rIn: number, rOut: number, count: number, from: number, to: number): string {
  let d = ''
  for (let i = 0; i < count; i++) {
    const a = from + ((to - from) * i) / (count - 1)
    d += `M${(cx + rIn * Math.cos(a)).toFixed(1)} ${(cy + rIn * Math.sin(a)).toFixed(1)}L${(cx + rOut * Math.cos(a)).toFixed(1)} ${(cy + rOut * Math.sin(a)).toFixed(1)}`
  }
  return d
}

function heart(cx: number, cy: number, s: number): string {
  return `M${cx} ${cy + 0.5 * s}C${cx - 1.15 * s} ${cy - 0.4 * s} ${cx - 0.55 * s} ${cy - 1.1 * s} ${cx} ${cy - 0.32 * s}C${cx + 0.55 * s} ${cy - 1.1 * s} ${cx + 1.15 * s} ${cy - 0.4 * s} ${cx} ${cy + 0.5 * s}Z`
}

/** A ring of dots, for pearls, petals, seeds, paw prints and the like. */
function ring(p: Pen, ink: string, cx: number, cy: number, r: number, count: number, dotR: number): void {
  for (let i = 0; i < count; i++) {
    const a = (i * 2 * Math.PI) / count
    p.dot(ink, cx + r * Math.cos(a), cy + r * Math.sin(a), dotR)
  }
}

export const CLUB = {
  flamenco: {
    original: ['#120a0f', '#ffd98a', '#c21838', '#1a1016', '#f2a71b'],
    alternate: ['#0c1410', '#d8ffe0', '#0f7a48', '#102018', '#f2a71b'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M0 22L-42 -4A44 44 0 0 1 42 -4Z')
      p.fill(trim, 'M0 22L-28 4A30 30 0 0 1 28 4Z')
      p.stroke(ink, 2.5, fan(0, 22, 8, 40, 9, Math.PI * 1.15, Math.PI * 1.85))
      ring(p, pop, 0, -26, 7, 6, 4)
      p.dot(light, 0, -26, 4)
      p.dot(ink, 0, 22, 6)
      p.dot(pop, 0, 22, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-48 -30Q0 -175 48 -30L44 70Q0 110 -44 70Z')
      for (let i = 0; i < 3; i++) {
        const y = 70 + i * 32
        p.fill(i % 2 ? pop : trim, `M-44 ${y}Q0 ${y + 18} 44 ${y}L40 ${y + 26}Q0 ${y + 42} -40 ${y + 26}Z`)
      }
      p.at(0, -8, 1.1, mark)
      ring(p, pop, 0, -168, 10, 7, 4)
      p.dot(light, 0, -168, 5)
      p.dot(ink, -8, -176, 3)
      p.dot(ink, 8, -176, 3)
    },
  },

  bride: {
    original: ['#2a160e', '#fff6ea', '#efe6d6', '#d8a468', '#ff8fae'],
    alternate: ['#0a0608', '#e8d8d8', '#1c1218', '#6a0f22', '#d81736'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      ring(p, pop, -14, -8, 10, 6, 7)
      ring(p, trim, 10, -14, 10, 6, 7)
      ring(p, pop, 2, 10, 10, 6, 7)
      p.dot(light, -14, -8, 4)
      p.dot(light, 10, -14, 4)
      p.dot(light, 2, 10, 4)
      p.fill(ink, 'M-6 18L-2 40L2 40L6 18Z')
      p.fill(trim, 'M-10 34L10 34L6 44L-6 44Z')
      p.stroke(ink, 2, 'M-8 36L8 38M-8 40L8 42')
      p.fill(main, 'M-14 24Q-20 16 -14 10Q-8 16 -14 24Z')
      p.fill(main, 'M14 24Q20 16 14 10Q8 16 14 24Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-50 -60Q0 -200 50 -60L50 110Q0 150 -50 110Z')
      p.stroke(trim, 3, 'M-40 -150Q0 -190 40 -150')
      ring(p, light, 0, -165, 36, 10, 3)
      p.at(0, -10, 1.05, mark)
      p.stroke(pop, 3, 'M0 70Q-20 110 0 140Q20 170 0 185')
      p.fill(pop, heart(-16, 120, 7))
      p.fill(pop, heart(16, 155, 7))
    },
  },

  goth: {
    original: ['#0a0810', '#e4e0e6', '#1c1824', '#8a90a8', '#b81d3a'],
    alternate: ['#160b22', '#e8d4ff', '#5a3a78', '#a89ad0', '#c23af0'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M0 10C-20 -6 -44 -2 -40 -20C-30 -14 -18 -10 -8 -4C-10 -18 -6 -30 0 -34C6 -30 10 -18 8 -4C18 -10 30 -14 40 -20C44 -2 20 -6 0 10Z')
      p.fill(trim, 'M-6 -2C-10 2 -10 8 -4 10C-2 6 0 2 -6 -2ZM6 -2C10 2 10 8 4 10C2 6 0 2 6 -2Z')
      p.dot(pop, -5, -12, 2.4)
      p.dot(pop, 5, -12, 2.4)
      p.dot(light, 0, -30, 2)
      p.stroke(ink, 1.5, 'M-40 -20L-44 -26M40 -20L44 -26')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-46 60Q-46 -40 0 -70Q46 -40 46 60Z')
      p.stroke(trim, 3, 'M-46 60Q-46 -40 0 -70Q46 -40 46 60')
      p.at(0, -6, 1.15, mark)
      p.fill(pop, 'M14 -150A14 14 0 1 0 14 -122Q4 -136 14 -150Z')
      p.stroke(light, 1.5, 'M-30 30Q-10 -20 10 -60')
      p.stroke(trim, 2.5, 'M0 70Q-14 100 0 130Q14 160 0 185')
      for (let y = 85; y < 180; y += 30) p.fill(pop, `M0 ${y}L6 ${y + 8}L0 ${y + 16}L-6 ${y + 8}Z`)
    },
  },

  strawberry: {
    original: ['#5a0f1e', '#ffd8de', '#e0304f', '#ffb8c4', '#2e8a3c'],
    alternate: ['#1c1840', '#dce4ff', '#3a4ab8', '#8aa0ff', '#2e8a3c'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M0 40C-30 40 -38 4 -24 -14Q0 -30 24 -14Q38 4 30 40Q16 44 0 40Z')
      p.fill(light, 'M-12 0Q0 -10 12 0Q0 6 -12 0Z')
      ring(p, trim, 0, 14, 20, 10, 2)
      p.fill(pop, 'M0 -14L-16 -30L-4 -24L0 -34L4 -24L16 -30Z')
      p.stroke(ink, 2, 'M0 40C-30 40 -38 4 -24 -14Q0 -30 24 -14Q38 4 30 40')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-48 -20Q0 -190 48 -20L40 90Q0 130 -40 90Z')
      p.at(0, -4, 1.3, mark)
      ring(p, trim, 0, 95, 30, 8, 3)
      p.fill(pop, 'M-10 -150L0 -170L10 -150L4 -140L-4 -140Z')
      p.dot(light, -6, 10, 5)
      p.fill(trim, heart(-24, 160, 7))
      p.fill(trim, heart(24, 160, 7))
    },
  },

  diner: {
    original: ['#0a1e1c', '#c8fff0', '#1e9684', '#fff0d8', '#ff6a3a'],
    alternate: ['#1a0a0c', '#ffe8d8', '#9c2a1e', '#f2b33c', '#ff4d6a'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-20 -30L20 -30L14 36Q0 44 -14 36Z')
      p.fill(light, 'M-20 -30L20 -30L18 -20L-18 -20Z')
      p.stroke(trim, 3, 'M8 -34L8 -8')
      p.dot(pop, -6, -38, 7)
      p.stroke(ink, 2, 'M-6 -44L-4 -36M-8 -44L-6 -36')
      p.stroke(ink, 2.5, 'M-20 -30L20 -30L14 36Q0 44 -14 36Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let i = 0; i < 6; i++) p.rect(i % 2 ? main : light, -48 + i * 16, -60, 16, 150)
      p.at(0, -10, 1.2, mark)
      p.stroke(pop, 3, rays(0, -160, 10, 34, 8))
      p.dot(trim, 0, -160, 8)
      for (let y = 100; y < 190; y += 24) {
        p.dot(ink, -30, y, 7)
        p.dot(light, 30, y, 7)
      }
    },
  },

  ice: {
    original: ['#0c2840', '#ffffff', '#5ab4e8', '#c8e4f8', '#ff4fa6'],
    alternate: ['#0a2422', '#e4fff6', '#1e9e78', '#8adfc2', '#b84dff'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(main, 4, rays(0, 0, 4, 40, 6))
      p.stroke(trim, 2, rays(0, 0, 18, 32, 6))
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3
        p.dot(light, 40 * Math.cos(a), 40 * Math.sin(a), 3)
      }
      p.dot(pop, 0, 0, 7)
      p.dot(ink, 0, 0, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let x = -40; x <= 40; x += 16) {
        const tip = -150 + Math.abs(x) * 0.6
        p.fill(main, `M${x - 7} -202L${x + 7} -202L${x + 3} ${tip}L${x - 3} ${tip}Z`)
      }
      p.at(0, 0, 1.3, mark)
      p.stroke(pop, 3, rays(0, 160, 8, 36, 10))
      ring(p, trim, 0, 160, 20, 10, 2)
      ring(p, light, 0, 0, 56, 10, 2)
    },
  },

  jazz: {
    original: ['#0c0a08', '#ffd88a', '#241812', '#8a6a2c', '#c81c38'],
    alternate: ['#140a1c', '#e8d4ff', '#4a1e6a', '#9a7ad0', '#2ea85a'],
    panel: 'track',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, 0, 0, 40)
      p.stroke(trim, 1.5, rays(0, 0, 14, 38, 24))
      for (let r = 16; r <= 34; r += 6) p.stroke(ink, 1, `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0`)
      p.dot(light, 0, 0, 12)
      p.fill(pop, 'M4 -8L4 10Q-4 10 -4 4Q-4 -2 4 -2Z')
      p.dot(pop, 7, -10, 4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -52, -202, 5, 404)
      p.rect(main, 47, -202, 5, 404)
      p.stroke(trim, 2, rays(0, -6, 46, 90, 16, Math.PI / 16))
      p.at(0, -6, 1.1, mark)
      p.fill(pop, 'M-12 120Q-30 150 -12 180Q0 160 12 180Q30 150 12 120Q0 140 -12 120Z')
      p.dot(light, -20, -170, 5)
      p.dot(light, 0, -178, 5)
      p.dot(light, 20, -170, 5)
    },
  },

  tennis: {
    original: ['#1a3a14', '#ffffff', '#dcff5a', '#d8a040', '#2e7a3a'],
    alternate: ['#0a1018', '#e8eaff', '#18244a', '#4a5aa0', '#dcff5a'],
    panel: 'court',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(trim, 5, 'M-36 -36L36 36M-30 34Q-10 10 -34 -10')
      p.stroke(trim, 5, 'M36 -36L-36 36M30 34Q10 10 34 -10')
      p.dot(main, 0, 0, 26)
      p.stroke(ink, 3, 'M-20 -18Q0 -2 20 -18M-20 18Q0 2 20 18')
      p.stroke(light, 1.5, 'M-20 -18Q0 -2 20 -18M-20 18Q0 2 20 18')
      p.dot(pop, 0, 0, 4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(light, 'M-52 -202L52 -202L52 -40L-52 -40Z')
      p.fill(main, 'M-52 -40L52 -40L52 40L-52 40Z')
      p.stroke(trim, 2, 'M-52 -90L52 -90M0 -202L0 -40')
      p.stroke(trim, 2, 'M-52 -40Q0 -20 52 -40')
      p.at(0, -6, 1.1, mark)
      for (let y = 60; y < 150; y += 22) p.stroke(pop, 3, `M-44 ${y}Q0 ${y + 12} 44 ${y}`)
    },
  },

  player: {
    original: ['#0c0a0e', '#f5f0f2', '#d8203c', '#ffffff', '#ff94a4'],
    alternate: ['#0c0a0e', '#eafffa', '#1ab8a0', '#ffffff', '#ff2ee0'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-38 -6Q-38 -24 -18 -24L18 -24Q38 -24 38 -6Q40 20 24 20Q16 20 12 8L-12 8Q-16 20 -24 20Q-40 20 -38 -6Z')
      p.fill(trim, 'M-28 -14L-20 -14L-20 -6L-28 -6ZM-24 -18L-24 -2')
      p.dot(pop, 18, -16, 4)
      p.dot(light, 26, -8, 4)
      p.fill(ink, heart(4, 2, 7))
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      for (let y = -190; y < 190; y += 18) {
        const band = Math.round(y / 18) % 3
        p.rect(band === 0 ? main : band === 1 ? trim : light, -52, y, 104, 9)
      }
      p.at(0, -6, 1.2, mark)
      p.stroke(pop, 3, 'M-40 -150L-20 -140L-40 -130M40 130L20 140L40 150')
      p.fill(pop, heart(-30, 160, 6))
      p.fill(pop, heart(30, -160, 6))
    },
  },

  panda: {
    original: ['#1a0f0a', '#f5e4c8', '#6a3a22', '#d8a468', '#5a8a3a'],
    alternate: ['#0a0a0c', '#f0f0f0', '#6a6a72', '#b8b8c0', '#e8c84a'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(main, 0, 4, 36, 32)
      p.dot(ink, -26, -24, 13)
      p.dot(ink, 26, -24, 13)
      if (p.alt) {
        p.stroke(ink, 6, 'M-30 -4Q-38 10 -26 22')
        p.stroke(ink, 6, 'M30 -4Q38 10 26 22')
      } else {
        p.dot(ink, -16, 2, 10, 13)
        p.dot(ink, 16, 2, 10, 13)
      }
      p.dot(light, -16, -1, 3)
      p.dot(light, 16, -1, 3)
      p.fill(pop, 'M-3 16L3 16L5 24L0 28L-5 24Z')
      p.stroke(trim, 3, 'M-10 30Q0 36 10 30')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.at(0, -8, 1.25, mark)
      for (let y = 70; y < 190; y += 26) p.rect(trim, -6, y, 12, 18)
      ring(p, pop, 0, 150, 26, 6, 4)
      p.dot(light, -14, -172, 5)
      p.dot(main, 14, -172, 5)
      p.dot(light, 0, -182, 5)
    },
  },

  ballet: {
    original: ['#2a1410', '#ffe4ee', '#d8608a', '#e8c080', '#7a1430'],
    alternate: ['#0a0608', '#e8e0e4', '#1c1418', '#5a1020', '#c81830'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-20 20Q-30 0 -14 -16Q0 -26 14 -18Q26 -8 20 10Q14 26 -4 28Q-16 28 -20 20Z')
      p.fill(trim, 'M-14 -16Q0 -26 14 -18Q10 -10 0 -8Q-8 -10 -14 -16Z')
      p.stroke(pop, 3, 'M-16 24Q0 36 16 24')
      p.stroke(pop, 3, 'M-18 32Q0 44 18 32')
      p.stroke(light, 1.5, 'M-12 4Q-4 -8 6 -14')
      p.dot(ink, -2, -10, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-24 -202L24 -202L8 -155L-8 -155Z')
      p.stroke(trim, 2, star(0, -150, 40, 16, 5))
      p.fill(light, star(0, -150, 38, 15, 5))
      p.at(0, -4, 1.15, mark)
      p.stroke(pop, 3, 'M-6 50Q-20 100 -6 150Q6 175 0 190')
      p.stroke(pop, 3, 'M6 50Q20 100 6 150Q-6 175 0 190')
    },
  },

  boba: {
    original: ['#241a10', '#ffe8c8', '#c89050', '#3a2414', '#ff6a9e'],
    alternate: ['#14200f', '#eafbe0', '#5a8a3a', '#e8dcc0', '#ff6a9e'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M-22 -20L22 -20L16 34Q0 40 -16 34Z')
      p.fill(light, 'M-22 -20L22 -20L20 -10L-20 -10Z')
      ring(p, trim, 0, 20, 14, 7, 4)
      p.stroke(pop, 4, 'M6 -34L2 -16')
      p.stroke(ink, 2.5, 'M-22 -20L22 -20L16 34Q0 40 -16 34Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -52, 182, 104, 18)
      p.at(0, -4, 1.3, mark)
      for (let i = 0; i < 9; i++) {
        const x = -30 + (i % 3) * 30
        const y = -150 - Math.floor(i / 3) * 18
        p.dot(i % 2 ? pop : light, x, y, 4)
      }
      ring(p, trim, 0, 170, 32, 9, 3)
    },
  },

  rocka: {
    original: ['#0c080a', '#ffe8d0', '#c81830', '#ffffff', '#ff5a2a'],
    alternate: ['#0c080a', '#d8e4ff', '#1a3a8a', '#ffffff', '#ff5a2a'],
    panel: 'blaze',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(main, 'M0 -40Q-18 -10 -10 10Q-20 14 -18 30Q-8 44 0 40Q8 44 18 30Q20 14 10 10Q18 -10 0 -40Z')
      p.fill(pop, 'M0 -24Q-9 -4 -4 10Q-10 14 -8 24Q-2 32 0 30Q2 32 8 24Q10 14 4 10Q9 -4 0 -24Z')
      p.dot(trim, -18, 20, 3)
      p.dot(trim, 18, 16, 3)
      p.dot(trim, 0, 34, 3)
      p.stroke(light, 2, 'M0 -36Q-5 -12 -2 6')
      p.stroke(ink, 2, 'M0 -40Q-18 -10 -10 10Q-20 14 -18 30Q-8 44 0 40Q8 44 18 30Q20 14 10 10Q18 -10 0 -40Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-44 -198Q0 -210 44 -198L36 194Q0 206 -36 194Z')
      for (let y = -190; y < -40; y += 26) for (let x = -36; x <= 36; x += 24) p.dot(trim, x, y, 3)
      for (let y = 60; y < 190; y += 26) for (let x = -36; x <= 36; x += 24) p.dot(trim, x, y, 3)
      p.at(0, -6, 1.3, mark)
      p.stroke(light, 3, 'M-30 90Q-16 130 -30 170')
      p.stroke(pop, 5, 'M-40 90Q-10 130 -40 170')
      p.stroke(pop, 5, 'M40 90Q10 130 40 170')
    },
  },

  poodle: {
    original: ['#3a2410', '#ffe4a0', '#fff6e8', '#ff9cc8', '#1a1410'],
    alternate: ['#2a0a16', '#ffd8ea', '#ff5a9e', '#ffffff', '#1a1410'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      ring(p, main, 0, 0, 30, 10, 9)
      p.dot(main, 0, 0, 22)
      p.stroke(ink, 2, 'M-22 0A22 22 0 1 0 22 0A22 22 0 1 0 -22 0')
      p.dot(pop, -10, -2, 3)
      p.dot(pop, 10, -2, 3)
      p.dot(light, -9, -3, 1.2)
      p.dot(light, 11, -3, 1.2)
      p.fill(pop, 'M0 6L-5 14L5 14Z')
      p.fill(trim, 'M-4 -26Q-14 -34 -8 -20Q-4 -24 0 -20Q4 -24 8 -20Q14 -34 4 -26Q0 -22 -4 -26Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      ring(p, main, 0, -4, 44, 14, 11)
      p.at(0, -4, 1.1, mark)
      p.stroke(trim, 4, 'M-10 110Q0 100 10 110Q0 140 -10 160Q0 180 10 190')
      ring(p, light, 0, 150, 20, 8, 3)
      p.fill(pop, heart(0, 182, 7))
    },
  },
} satisfies Partial<Record<BaseId, SkateArt>>
