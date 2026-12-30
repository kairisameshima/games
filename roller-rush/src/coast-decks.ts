import { star, type SkateArt } from './skate-art.ts'
import type { BaseId } from './outfits.ts'

export const COAST = {
  classic: {
    original: ['#2a1810', '#fff4d6', '#ffb319', '#e8352a', '#ff2f7a'],
    alternate: ['#16233d', '#eaf6ff', '#2e6fe0', '#e8352a', '#ff7a1f'],
    panel: 'track',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(pop, 0, -10, 34)
      p.fill(light, 'M-34 -10A34 34 0 0 1 34 -10L34 0H-34Z')
      p.fill(main, 'M-38 0H38V12H-38Z')
      p.fill(trim, 'M-38 12H38V24H-38Z')
      p.fill(ink, 'M-45 24H45V45H-45Z')
      p.fill(light, 'M-45 33H45V38H-45Z')
      p.fill(ink, 'M-40 24Q-40 8 -30 2L-33 24ZM40 24Q40 8 30 2L33 24Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.fill(ink, 'M-48 -198H48V-170H-48Z')
      p.fill(light, 'M-48 -170H48V-160H-48Z')
      p.at(0, -18, 1.31, mark)
      p.fill(ink, 'M-46 21Q-41 -36 -26 -51Q-38 -32 -40 21ZM-27 -49Q-43 -49 -53 -33Q-50 -47 -42 -51L-35 -52Q-47 -56 -49 -66Q-34 -64 -26 -55Q-26 -70 -13 -77L-22 -56Q-8 -62 3 -51L-17 -51Q-7 -45 -6 -35L-19 -45L-20 -41Z')
      p.stroke(ink, 2.3, 'M9 -42Q15 -45 18 -40Q20 -46 27 -46M22 -57Q26 -60 30 -57Q32 -63 37 -64')
      p.fill(trim, 'M-48 64H48V78H-48ZM-48 90H48V100H-48Z')
      p.fill(pop, 'M-48 198L-18 150H18L48 198Z')
      p.fill(ink, 'M-12 198L0 160L12 198Z')
      p.fill(light, 'M-48 -198H-30V-186H-48ZM30 -198H48V-186H30Z')
    },
  },
  sea: {
    original: ['#0b1f33', '#fef9f0', '#15335e', '#d93a2e', '#ffcf3d'],
    alternate: ['#2a0d10', '#fff0e0', '#8a1b20', '#f2ece0', '#ffcf3d'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(pop, 0, -10, 34, 30)
      p.dot(light, 10, -8, 18, 15)
      p.dot(ink, 16, -14, 4)
      p.fill(trim, 'M22 -10L38 -6L22 -2Z')
      p.fill(main, 'M-40 22H40V32H-40Z')
      p.fill(trim, 'M-40 32H40V42H-40Z')
      p.fill(ink, 'M-40 42H40V45H-40Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(light, -48, -198, 96, 396)
      p.fill(main, 'M-48 -40H48V40H-48Z')
      p.fill(trim, 'M-48 -24H48V-12H-48ZM-48 0H48V12H-48ZM-48 24H48V36H-48Z')
      p.at(0, -18, 1.19, mark)
      p.fill(ink, star(0, 130, 26))
      p.fill(pop, star(0, 130, 16))
      p.fill(main, 'M-14 150H14V180Q14 198 0 198Q-14 198 -14 180Z')
      p.fill(ink, 'M-20 150H20V158H-20Z')
      p.fill(main, 'M-48 -198H48V-184H-48Z')
    },
  },
  disco: {
    original: ['#241933', '#fdf6e3', '#c9c7e0', '#ffce3d', '#ff3fa0'],
    alternate: ['#241933', '#fdf6e3', '#c9c7e0', '#ffce3d', '#2bdf84'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(ink, 0, -4, 38)
      p.dot(main, 0, -4, 35)
      for (let y = -27; y <= 21; y += 12) p.fill(ink, `M-35 ${y}H35V${y + 3}H-35Z`)
      for (let x = -24; x <= 24; x += 12) p.fill(ink, `M${x} -39V31H${x + 3}V-39Z`)
      p.dot(light, -10, -16, 5)
      p.dot(pop, 10, 4, 4)
      p.dot(trim, -6, 14, 4)
      p.fill(trim, 'M0 -45L4 -39L-4 -39Z')
      p.fill(pop, 'M38 -4L44 -8L44 0ZM-38 -4L-44 -8L-44 0Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(light, -48, -198, 96, 396)
      p.fill(main, 'M-48 -198L0 -40L48 -198Z')
      p.fill(trim, 'M-30 -120L0 -40L30 -120Z')
      p.at(0, -6, 1.09, mark)
      for (let y = 30; y <= 150; y += 24) p.fill(pop, `M-48 ${y}L48 ${y + 30}L48 ${y + 36}L-48 ${y + 6}Z`)
      p.fill(main, 'M-48 198L0 140L48 198Z')
      p.fill(ink, 'M-10 198L0 170L10 198Z')
    },
  },
  egirl: {
    original: ['#130f1c', '#ffd3ea', '#2a2440', '#7ad9e0', '#ff5fa8'],
    alternate: ['#211c33', '#eaffef', '#211c33', '#8af0c8', '#5fe0ff'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-45 -45H45V45H-45Z')
      p.fill(main, 'M-38 -38H38V38H-38Z')
      p.fill(pop, 'M0 -3V-8H14V-3H21V10H14V17H7V24H0V30H-7V24H-14V17H-21V10H-27V-3H-21V-8H-7V-3Z')
      p.rect(light, -18, -3, 7, 6)
      p.dot(light, -18, -18, 5)
      p.dot(light, 18, -18, 5)
      p.fill(trim, 'M-24 -30L-14 -38L-10 -30ZM24 -30L14 -38L10 -30Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      for (let y = -190; y < 190; y += 20) p.fill(trim, `M-48 ${y}H48V${y + 1}H-48Z`)
      for (let x = -48; x < 48; x += 20) p.fill(trim, `M${x} -198V198H${x + 1}V-198Z`)
      p.fill(ink, 'M-30 -198H30V-178H18V-168H-18V-178H-30Z')
      p.at(0, -6, 1.8, mark)
      for (const x of [-30, 0, 30]) {
        p.fill(pop, `M${x - 10} 95V84H${x - 3}V88H${x + 3}V84H${x + 10}V95L${x} 105Z`)
        p.rect(light, x - 8, 86, 4, 4)
      }
      p.fill(ink, 'M-24 150H24V198H-24Z')
      p.fill(pop, 'M-18 158H18V190H-18Z')
    },
  },
  punk: {
    original: ['#0c0c0c', '#e8ffb0', '#141414', '#6ad62c', '#ff2f6b'],
    alternate: ['#0c0c0c', '#fff1d6', '#141414', '#e6e6e6', '#e8352a'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-45 -45H45V45H-45Z')
      p.fill(main, 'M-38 -38H38V38H-38Z')
      p.fill(pop, 'M6 -38L-10 2H4L-8 38L26 -6H10Z')
      for (let i = 0; i < 4; i++) {
        const x = -30 + i * 20
        p.dot(light, x, -30, 3.2)
        p.dot(light, x, 30, 3.2)
      }
      p.fill(trim, 'M-38 -38H-30V38H-38ZM30 -38H38V38H30Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.fill(ink, 'M-4 -198H4V198H-4Z')
      for (let y = -186; y <= 186; y += 18) {
        p.dot(trim, -40, y, 3)
        p.dot(trim, 40, y, 3)
      }
      p.fill(pop, 'M0 -198L-16 -160H16Z')
      p.fill(light, 'M0 -198L-6 -170H6Z')
      p.at(0, -10, 1.6, mark)
      p.fill(trim, 'M-48 150H48V160H-48Z')
      p.fill(ink, 'M-48 170H48V178H-48Z')
    },
  },
  stunt: {
    original: ['#142037', '#ffffff', '#f5f2ea', '#d93a2e', '#ffce3d'],
    alternate: ['#0b0e18', '#efe9da', '#171c2c', '#ffce3d', '#8a4fe0'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-45 10L0 -45L45 10L45 45H-45Z')
      p.fill(main, 'M-38 10L0 -36L38 10L38 38H-38Z')
      p.fill(trim, 'M0 -36L30 6H-30Z')
      p.fill(pop, star(0, 2, 20))
      p.dot(light, -22, 24, 4)
      p.dot(light, 22, 24, 4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.fill(light, 'M-48 -160L0 -100L48 -160V-149L0 -89L-48 -149Z')
      p.fill(trim, 'M-48 -198L0 -120L48 -198Z')
      p.fill(pop, 'M-20 -198L0 -150L20 -198Z')
      p.at(0, -8, 1.6, mark)
      p.fill(trim, 'M-48 90L48 70V84L-48 104Z')
      p.fill(pop, star(-32, 130, 10))
      p.fill(pop, star(32, 130, 10))
      p.fill(trim, 'M-48 198L0 160L48 198Z')
      p.fill(ink, 'M-48 170H48V176H-48Z')
    },
  },
  neon: {
    original: ['#0a0a16', '#bff7ff', '#241a4a', '#6df4ff', '#ff4fc0'],
    alternate: ['#150a28', '#d9c8ff', '#3a1a5e', '#d6ff5a', '#ff4fc0'],
    panel: 'blaze',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M0 -45L39 -22V22L0 45L-39 22V-22Z')
      p.fill(main, 'M0 -38L33 -19V19L0 38L-33 19V-19Z')
      p.stroke(trim, 3, 'M-33 -19L-14 -19L-14 -2L14 -2L14 19L33 19')
      p.stroke(trim, 3, 'M33 -19L14 -19L14 -8')
      p.fill(pop, star(0, 0, 18))
      p.dot(light, 0, -30, 3)
      p.dot(light, 0, 30, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.stroke(trim, 4, 'M0 -198V-108')
      p.stroke(trim, 4, 'M0 108V198')
      p.at(0, -8, 1.7, mark)
      p.fill(trim, 'M-48 -40L-20 -40L-28 -24L-48 -24Z')
      p.fill(trim, 'M48 40L20 40L28 24L48 24Z')
      p.dot(pop, -34, -80, 4)
      p.dot(pop, 34, 80, 4)
      p.fill(light, 'M-6 -198H6V-186H-6ZM-6 186H6V198H-6Z')
    },
  },
  matsuri: {
    original: ['#1a0e12', '#fff4e0', '#2a4fb0', '#d93a2e', '#ffce3d'],
    alternate: ['#1a0e12', '#fff4e0', '#4a35b8', '#d93a2e', '#ffce3d'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-30 -40H30V-32H-30Z')
      p.dot(ink, 0, -2, 36, 32)
      p.dot(trim, 0, -2, 33, 29)
      p.dot(main, 0, -2, 15, 29)
      p.stroke(ink, 2, 'M-30 -2H30M-22 -24Q0 -34 22 -24M-22 20Q0 30 22 20')
      p.fill(light, 'M-10 -8L0 -18L10 -8L0 12Z')
      p.fill(pop, 'M-4 32H4L8 45H-8Z')
      p.dot(light, -14, -10, 4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.fill(trim, 'M-48 -198H48V-176H-48ZM-48 176H48V198H-48Z')
      p.fill(pop, 'M-14 -176H14V176H-14Z')
      p.at(0, -16, 1.18, mark)
      for (let a = 0; a < 8; a++) {
        p.at(0, -106, 1, q => q.fill(light, star(0, 33, 5)), a * Math.PI / 4)
        const x = Math.cos(a * Math.PI / 4) * 44, y = 90 + Math.sin(a * Math.PI / 4) * 44
        p.stroke(trim, 3, `M0 90L${x.toFixed(1)} ${y.toFixed(1)}`)
      }
      p.dot(pop, 0, 90, 6)
    },
  },
  parade: {
    original: ['#2a0f10', '#fff6e0', '#c81f2a', '#ffce3d', '#1f3d7a'],
    alternate: ['#101a2c', '#fff6e0', '#1f5fae', '#ffce3d', '#8fe0ff'],
    panel: 'court',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M0 -45Q16 -10 8 20Q0 30 -8 20Q-16 -10 0 -45Z')
      p.fill(pop, 'M0 -38Q10 -10 5 14Q0 20 -5 14Q-10 -10 0 -38Z')
      p.stroke(light, 2, 'M0 -30V12')
      p.fill(trim, 'M-16 24H16V36H-16Z')
      p.fill(main, star(0, 30, 12))
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.fill(ink, 'M-10 -198Q10 -198 10 -180Q10 -160 0 -150Q-10 -160 -10 -180Z')
      p.fill(pop, 'M-6 -195Q6 -195 6 -180Q6 -164 0 -156Q-6 -164 -6 -180Z')
      p.fill(trim, 'M-48 -40H48V-30H-48ZM-48 -20H48V-10H-48Z')
      p.at(0, 10, 1.6, mark)
      p.fill(trim, 'M-48 150H48V160H-48ZM-48 170H48V180H-48Z')
      p.dot(light, -30, -90, 3)
      p.dot(light, 30, -90, 3)
    },
  },
  jelly: {
    original: ['#241a40', '#eaf9ff', '#bcd9ff', '#9a7fe0', '#6df4ff'],
    alternate: ['#3a1408', '#fff1d0', '#ff9a3c', '#e0431f', '#ffe14d'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-38 4Q-38 -40 0 -40Q38 -40 38 4Z')
      p.fill(main, 'M-32 2Q-32 -34 0 -34Q32 -34 32 2Z')
      p.fill(light, 'M-14 -30Q0 -36 14 -30Q8 -18 0 -16Q-8 -18 -14 -30Z')
      p.fill(trim, 'M-24 6Q-24 20 -20 40Q-24 20 -16 6Z')
      p.fill(trim, 'M-2 8Q-2 24 2 44Q-2 24 2 8Z')
      p.fill(trim, 'M24 6Q24 20 20 40Q24 20 16 6Z')
      p.dot(pop, -10, -14, 3)
      p.dot(pop, 10, -14, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.fill(light, 'M-48 -198Q-48 -160 0 -150Q48 -160 48 -198Z')
      p.fill(ink, 'M-52 -10Q0 -64 52 -34V201H-52Z')
      p.at(0, -56, 1.18, mark)
      for (let i = -3; i <= 3; i++) {
        const x = i * 12
        p.stroke(i % 2 ? trim : pop, i % 2 ? 6 : 2, `M${x} -54Q${x - 12} 0 ${x} 46T${x} ${169 + 8 * (i % 2)}`)
      }
      let side = -1
      for (let y = -20; y <= 160; y += 30) {
        p.dot(pop, side * 20, y, 4)
        side = -side
      }
      p.fill(ink, 'M-48 198H48V186H-48Z')
    },
  },
  shark: {
    original: ['#0a1626', '#eaf6ff', '#4a6fb0', '#223049', '#ff4d4d'],
    alternate: ['#241a0e', '#f5ecd9', '#b89a6a', '#4a3420', '#ff4d4d'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-40 30Q-10 -42 20 -40Q6 -20 36 30Z')
      p.fill(main, 'M-34 26Q-8 -34 16 -32Q4 -16 30 26Z')
      p.fill(trim, 'M-34 26Q-8 -8 16 10Q-4 14 -34 26Z')
      p.fill(light, 'M10 -30L16 -18L4 -20Z')
      p.fill(pop, 'M-20 30L-14 20L-8 30L-14 24ZM4 30L10 20L16 30L10 24Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.fill(light, 'M-48 -40H48V-30H-48Z')
      p.fill(trim, 'M-48 -30H48V40H-48Z')
      p.at(0, -8, 1.8, mark)
      for (let y = 60; y <= 170; y += 22) p.fill(ink, `M-48 ${y}L48 ${y + 10}V${y + 16}L-48 ${y + 6}Z`)
      p.fill(pop, 'M-40 198L-28 180L-16 198L-4 180L8 198L20 180L32 198Z')
      p.fill(ink, 'M-48 -198H48V-186H-48Z')
    },
  },
  kitsune: {
    original: ['#5a1414', '#ffffff', '#e8352a', '#ffce3d', '#6df4ff'],
    alternate: ['#0a0a12', '#cfd6ff', '#141820', '#ffce3d', '#b06dff'],
    panel: 'blaze',
    mark(p, [ink, light, main, trim, pop]) {
      const mask = 'M-38 -38Q-18 -34 -11 -22Q0 -27 11 -22Q18 -34 38 -38L32 -4Q32 17 0 41Q-32 17 -32 -4Z'
      p.stroke(ink, 5, mask)
      p.fill(light, mask)
      for (const side of [-1, 1]) {
        p.ctx.save()
        p.ctx.scale(side, 1)
        p.fill(main, 'M13 -17L32 -31L28 -10L23 -17L16 -11ZM5 -4L28 -7L21 8L17 3Z')
        p.fill(ink, 'M5 5L24 -2Q21 11 5 5Z')
        p.fill(pop, 'M11 5L19 2L16 6Z')
        p.fill(trim, 'M12 19L30 8L20 20Z')
        p.ctx.restore()
      }
      p.fill(main, 'M0 -21L6 -12L0 0L-6 -12Z')
      p.fill(ink, 'M-7 19H7L0 25Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.fill(ink, 'M-48 -198L0 -150L48 -198Z')
      p.fill(trim, 'M-48 -198L0 -165L48 -198Z')
      p.stroke(trim, 3, 'M-40 -136V-68L-52 -56M40 -136V-68L52 -56M-52 40L-40 52V132M52 40L40 52V132')
      for (const h of [-104, 70]) p.fill(trim, star(0, h, 13, 3, 4))
      p.at(0, -16, 1.12, mark)
      p.fill(pop, 'M-10 90Q0 60 10 90Q18 120 0 140Q-18 120 -10 90Z')
      p.fill(light, 'M-4 100Q0 86 4 100Q6 116 0 126Q-6 116 -4 100Z')
      p.fill(ink, 'M-16 170Q0 160 16 170Q10 186 0 190Q-10 186 -16 170Z')
      p.fill(pop, 'M-10 174Q0 168 10 174Q6 184 0 186Q-6 184 -10 174Z')
    },
  },
  diver: {
    original: ['#241607', '#fff4e0', '#f2ede0', '#e0a53c', '#2a4fcf'],
    alternate: ['#0a2420', '#d9f5f0', '#1fa0a0', '#e0a53c', '#2a4fcf'],
    panel: 'track',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(ink, 0, 2, 40, 38)
      p.dot(trim, 0, 2, 35, 33)
      p.dot(pop, 0, 0, 24, 22)
      p.dot(light, -7, -8, 6)
      for (let a = 0; a < 6; a++) {
        const x = Math.cos(a * Math.PI / 3) * 30, y = 2 + Math.sin(a * Math.PI / 3) * 28
        p.dot(ink, x, y, 3)
      }
      p.fill(main, 'M-10 36H10V45H-10Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.fill(trim, 'M-48 -198H48V-178H-48Z')
      p.fill(pop, 'M-48 54Q-24 34 0 54T48 54V200H-48Z')
      p.at(0, -12, 1.08, mark)
      let side = -1
      for (let y = 80; y <= 180; y += 24) {
        p.dot(light, side * 16, y, 5)
        side = -side
      }
      p.fill(trim, 'M-48 190H48V198H-48Z')
      p.fill(ink, 'M-48 -198H-38V198H-48Z')
      p.fill(ink, 'M38 -198H48V198H38Z')
    },
  },
  tide: {
    original: ['#5a2a14', '#fff0e0', '#e8352a', '#ffce3d', '#ff6fa8'],
    alternate: ['#0a0a0a', '#f2eadd', '#141414', '#e8e8e8', '#ff6fa8'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-40 20Q-40 -30 0 -38Q40 -30 40 20Q20 10 0 20Q-20 10 -40 20Z')
      p.fill(main, 'M-34 16Q-34 -24 0 -32Q34 -24 34 16Q17 8 0 16Q-17 8 -34 16Z')
      for (let x = -24; x <= 24; x += 12) p.stroke(light, 2, `M${x} 14L${(x * 0.3).toFixed(1)} -28`)
      p.fill(pop, 'M0 24Q10 16 18 24Q10 30 0 38Q-10 30 -18 24Q-10 16 0 24Z')
      p.dot(trim, 0, 24, 5)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -48, -198, 96, 396)
      p.fill(light, 'M-48 -198H48V-140H-48Z')
      p.fill(trim, 'M-48 -140Q-24 -126 0 -140Q24 -126 48 -140V-128Q24 -114 0 -128Q-24 -114 -48 -128Z')
      p.at(0, -16, 1.7, mark)
      p.fill(pop, 'M-10 110Q0 100 10 110Q4 124 0 128Q-4 124 -10 110Z')
      p.fill(pop, 'M-10 150Q0 140 10 150Q4 164 0 168Q-4 164 -10 150Z')
      p.fill(trim, 'M-48 190Q-24 180 0 190Q24 180 48 190V198H-48Z')
    },
  },
} satisfies Partial<Record<BaseId, SkateArt>>
