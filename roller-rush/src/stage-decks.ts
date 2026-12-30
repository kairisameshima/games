import { star, type SkateArt } from './skate-art.ts'
import type { BaseId } from './outfits.ts'

export const STAGE = {
  ninja: {
    original: ['#120f1a', '#e8e0ff', '#3d1f6b', '#d4a94a', '#8a4fd1'],
    alternate: ['#141820', '#d9f0f5', '#eef2f3', '#c81e2c', '#5a7a8a'],
    panel: 'blaze',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M0 -42L11 -11L42 0L11 11L0 42L-11 11L-42 0L-11 -11Z')
      p.fill(main, 'M0 -34L8 -8L34 0L8 8L0 34L-8 8L-34 0L-8 -8Z')
      p.stroke(trim, 2.5, 'M0 -34L8 -8L34 0L8 8L0 34L-8 8L-34 0L-8 -8Z')
      p.dot(pop, 0, 0, 7)
      p.dot(light, -2, -2, 2.4)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-52 -202L-8 -202L52 -40L52 40L-20 202L-52 202Z')
      p.stroke(trim, 3, 'M-40 -190L40 -20M40 190L-20 10')
      p.fill(light, 'M-30 -170Q-10 -180 8 -168Q-4 -160 -20 -162Z')
      p.at(0, -6, 1.12, mark)
      p.dot(pop, 0, -150, 10, 14)
      p.at(0, 96, 0.55, mark)
      p.at(-14, 150, 0.4, mark)
      p.at(14, 150, 0.4, mark)
    }
  },
  cowgirl: {
    original: ['#2a1608', '#fdf6e8', '#c23b3b', '#3a5a8a', '#e0b050'],
    alternate: ['#16181e', '#f0f6fa', '#4fc8d8', '#22365a', '#c8ccd4'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, star(0, 0, 42, 15))
      p.fill(main, star(0, 0, 34, 12))
      p.dot(trim, 0, 0, 9)
      p.dot(pop, 0, 0, 5)
      p.stroke(trim, 3, 'M-40 34Q0 44 40 34')
      p.dot(light, -3, -30, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(light, -46, -196, 92, 392)
      p.stroke(main, 10, 'M0 -160Q46 -90 0 -6Q-46 80 0 160')
      p.at(0, -6, 1.12, mark)
      p.fill(trim, 'M-14 100Q0 60 14 100Q14 140 0 150Q-14 140 -14 100Z')
      p.fill(pop, 'M-30 170Q-10 150 0 170Q10 150 30 170Q10 190 0 178Q-10 190 -30 170Z')
      for (const s of [-36, 36]) p.fill(main, `M${s} -188L${s + 8} -180L${s} -172L${s - 8} -180Z`)
    }
  },
  showgirl: {
    original: ['#1a0810', '#ffd9ea', '#c0143c', '#e8b84a', '#ff5aa8'],
    alternate: ['#0a0e1e', '#c9d4ff', '#273a8a', '#cfd6e0', '#5aa8ff'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M0 -44Q16 -10 10 30Q4 44 0 44Q-4 44 -10 30Q-16 -10 0 -44Z')
      p.fill(main, 'M0 -38Q11 -8 7 26Q3 38 0 38Q-3 38 -7 26Q-11 -8 0 -38Z')
      p.stroke(trim, 1.6, 'M0 -34L0 36M0 -20L-7 -6M0 -20L7 -6M0 2L-8 18M0 2L8 18')
      p.dot(pop, 0, -26, 10, 13)
      p.dot(trim, 0, -26, 6, 8)
      p.dot(light, -2, -29, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(trim, 'M-52 -202Q-26 -184 0 -202Q26 -184 52 -202L52 -170Q26 -188 0 -170Q-26 -188 -52 -170Z')
      for (const a of [-24, -12, 12, 24]) p.stroke(main, 2, `M0 -170L${a} -40`)
      p.stroke(light, 2, 'M-36 -99L-30 -92L-24 -99M36 -99L30 -92L24 -99')
      p.at(0, -6, 1.9, mark)
      p.at(-30, 110, 0.9, mark, -0.3)
      p.at(30, 110, 0.9, mark, 0.3)
      p.fill(pop, 'M-40 186Q0 198 40 186L40 202L-40 202Z')
    }
  },
  spy: {
    original: ['#0a0a0c', '#8a9098', '#1c1e24', '#3a3e46', '#e0303a'],
    alternate: ['#202228', '#f5f7fa', '#e8ebee', '#6a7078', '#4ab8e0'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(ink, 0, 0, 40)
      p.dot(main, 0, 0, 32)
      p.stroke(trim, 3, 'M0 -40V-18M0 18V40M-40 0H-18M18 0H40')
      p.dot(ink, 0, 0, 14)
      p.dot(pop, 0, 0, 8)
      p.dot(light, -3, -3, 2.5)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-52 -202L10 -202L52 -120L52 120L-10 202L-52 202Z')
      p.stroke(pop, 2.5, 'M-44 -180L44 180')
      for (let y = -150; y <= 150; y += 30) {
        p.stroke(trim, 1.2, `M-20 ${y}L-12 ${y}`)
        p.stroke(trim, 1.2, `M12 ${y}L20 ${y}`)
      }
      p.at(0, -6, 1.12, mark)
      p.dot(light, 0, 166, 5)
    }
  },
  bond: {
    original: ['#0c0c0e', '#fdfdf8', '#1a1a1e', '#f0eee6', '#d9ad4a'],
    alternate: ['#26241e', '#fbf6e4', '#f0e8d4', '#201e1a', '#e0b850'],
    panel: 'court',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-42 -18L-6 0L-42 18Z M42 -18L6 0L42 18Z')
      p.fill(main, 'M-34 -13L-6 0L-34 13Z M34 -13L6 0L34 13Z')
      p.rect(trim, -8, -10, 16, 20)
      p.dot(pop, 0, 0, 6)
      p.dot(light, -2, -3, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(trim, -6, -202, 12, 404)
      p.stroke(main, 14, 'M-30 -190Q-40 -40 -30 110')
      p.stroke(main, 14, 'M30 -190Q40 -40 30 110')
      p.at(0, -6, 1.07, mark)
      p.dot(pop, 0, 150, 9)
      p.dot(light, -3, 147, 2.5)
      p.dot(pop, 0, 180, 5)
    }
  },
  belly: {
    original: ['#0a1a18', '#f5e3a0', '#2a9a94', '#e0b84a', '#c0383a'],
    alternate: ['#1a0a0c', '#f5e3a0', '#a83850', '#e0b84a', '#6a2040'],
    panel: 'orbit',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M8 -40A28 28 0 1 0 8 40Q-18 20 -18 0Q-18 -20 8 -40Z')
      p.fill(main, 'M6 -32A22 22 0 1 0 6 32Q-12 16 -12 0Q-12 -16 6 -32Z')
      p.dot(trim, 2, 26, 10)
      p.dot(pop, 2, 26, 6)
      p.stroke(trim, 2, 'M2 34L2 40')
      p.dot(light, -4, -10, 2.5)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-52 -202L-52 -140Q0 -190 52 -140L52 -202Z')
      for (let x = -36; x <= 36; x += 18) {
        p.dot(trim, x, -128, 5)
        p.dot(light, x - 1, -129, 2)
      }
      p.at(0, -6, 1.8, mark)
      p.stroke(trim, 2.5, 'M-30 110L0 90L30 110L0 130Z M-30 150L0 130L30 150L0 170Z')
      p.dot(pop, 0, 90, 4)
      p.dot(pop, 0, 170, 4)
    }
  },
  pinup: {
    original: ['#0c1424', '#fdfaf2', '#22366a', '#f0ece0', '#d83a44'],
    alternate: ['#1a0a0e', '#fdf4ee', '#6a1e2a', '#f0e8e0', '#e8465a'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(trim, 3, 'M-10 -18Q-2 -36 10 -40M10 -18Q18 -36 10 -40')
      p.fill(ink, 'M-10 -16Q6 -16 6 2Q6 16 -10 16Q-26 16 -26 2Q-26 -16 -10 -16Z')
      p.dot(main, -10, 0, 14)
      p.dot(pop, -10, 0, 12)
      p.fill(ink, 'M10 -16Q26 -16 26 2Q26 16 10 16Q-6 16 -6 2Q-6 -16 10 -16Z')
      p.dot(main, 10, 0, 14)
      p.dot(pop, 10, 0, 12)
      p.dot(light, -14, -4, 3.5)
      p.dot(light, 8, -4, 3.5)
      p.fill(trim, 'M0 34Q-14 26 -14 36Q-14 44 0 40Q14 44 14 36Q14 26 0 34Z')
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-52 -202Q-26 -192 0 -202Q26 -192 52 -202L52 -170Q26 -180 0 -170Q-26 -180 -52 -170Z')
      for (let y = -150; y <= -20; y += 24) {
        p.dot(trim, -24, y, 3.5)
        p.dot(trim, 24, y, 3.5)
      }
      p.at(0, -6, 1.8, mark)
      p.fill(main, 'M-52 170Q-26 160 0 170Q26 160 52 170L52 202L-52 202Z')
      p.dot(pop, 0, 150, 5)
      p.stroke(light, 4, 'M-50 106L50 86M-50 119L50 99')
    }
  },
  cyber: {
    original: ['#0a1418', '#8affee', '#1f8f94', '#141a1c', '#c8ff3a'],
    alternate: ['#121608', '#e8ff9a', '#d4e23a', '#16180c', '#5aff6a'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-34 -26Q-34 -40 -18 -40L18 -40Q34 -40 34 -26L34 24Q34 38 18 38L-18 38Q-34 38 -34 24Z')
      p.fill(main, 'M-26 -20Q-26 -30 -16 -30L16 -30Q26 -30 26 -20L26 18Q26 28 16 28L-16 28Q-26 28 -26 18Z')
      p.rect(trim, -22, -6, 44, 8)
      p.dot(pop, -11, -2, 4)
      p.dot(pop, 11, -2, 4)
      p.rect(ink, -3, -45, 6, 5)
      p.dot(trim, 0, -45, 3.5)
      p.dot(light, -18, -16, 1.8)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.stroke(trim, 1.5, 'M-40 -180V180M40 -180V180M-40 -100H40M-40 40H40')
      p.stroke(light, 2.5, 'M-28 -200V-92L-52 -68M28 -200V-92L52 -68M-28 200V109L-52 85M28 200V109L52 85')
      p.at(0, -6, 1.32, mark)
      p.fill(pop, 'M-10 90L6 90L-4 130L14 130L-16 180L-2 136L-18 136Z')
      for (const y of [-160, -20, 100, 160]) {
        p.dot(main, -40, y, 3)
        p.dot(main, 40, y, 3)
      }
    }
  },
  magic: {
    original: ['#1a0e22', '#fbf4ff', '#6a3a9a', '#d9b04a', '#e85ad0'],
    alternate: ['#220e1a', '#fff4fa', '#c23a8a', '#d9b04a', '#8a4ad8'],
    panel: 'swell',
    mark(p, [ink, light, main, trim, pop]) {
      p.stroke(ink, 9, 'M-32 34L24 -22')
      p.stroke(main, 5, 'M-32 34L24 -22')
      p.fill(ink, star(24, -26, 18, 7))
      p.fill(pop, star(24, -26, 13, 5))
      p.fill(trim, star(-8, 4, 7, 3))
      p.fill(trim, star(6, 18, 5, 2))
      p.dot(light, -30, 34, 2.5)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M0 -202Q40 -160 20 -100Q0 -60 20 -20Q40 20 0 60Q-40 20 -20 -20Q0 -60 -20 -100Q-40 -160 0 -202Z')
      p.stroke(light, 2, 'M-34 -126Q-10 -95 26 -110M-28 -92Q0 -68 30 -88')
      p.at(0, -6, 1.15, mark)
      for (const [x, y, r] of [[-30, -150, 7], [28, -170, 5], [-34, 130, 6], [30, 160, 5], [0, 188, 4]] as const) {
        p.fill(pop, star(x, y, r, r * 0.4))
      }
      p.stroke(trim, 3, 'M-20 90Q0 120 20 90Q30 140 0 160Q-30 140 -20 90')
    }
  },
  santa: {
    original: ['#2a0a0e', '#fdfaf4', '#b8222e', '#f4ede0', '#e0b84a'],
    alternate: ['#0e2214', '#fdfaf4', '#246a3a', '#f4ede0', '#e0b84a'],
    panel: 'petal',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M0 -40Q-16 -30 -14 -10Q-20 -6 -14 2Q-20 6 -10 12Q-14 20 0 16Q14 20 10 12Q20 6 14 2Q20 -6 14 -10Q16 -30 0 -40Z')
      p.fill(main, 'M0 -34Q-11 -26 -10 -8Q-14 -5 -10 1Q-14 4 -7 9Q-10 15 0 12Q10 15 7 9Q14 4 10 1Q14 -5 10 -8Q11 -26 0 -34Z')
      p.stroke(trim, 2, 'M0 -34V12')
      p.dot(pop, -8, 24, 7)
      p.dot(pop, 6, 30, 7)
      p.dot(pop, 18, 20, 7)
      p.dot(light, -10, 20, 1.8)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.stroke(main, 16, 'M-44 -180Q0 -150 44 -180')
      p.stroke(trim, 3, 'M-44 -174Q0 -144 44 -174M-44 167Q0 144 44 167')
      p.dot(pop, -30, -186, 5)
      p.dot(pop, 30, -186, 5)
      p.at(0, -6, 1.8, mark)
      p.stroke(pop, 10, 'M-20 70L20 130M20 70L-20 130')
      p.stroke(light, 3, 'M-20 70L20 130M20 70L-20 130')
      for (const [x, y] of [[-20, 160], [12, 180], [-6, 194]] as const) p.dot(light, x, y, 3)
    }
  },
  idol: {
    original: ['#10122a', '#fbf7ff', '#8a9af0', '#f0edff', '#ff4aa0'],
    alternate: ['#220a1a', '#fff4fa', '#e0508a', '#f5e8ee', '#4ae0ff'],
    panel: 'bolt',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(ink, 0, -22, 17, 20)
      p.dot(main, 0, -22, 13, 16)
      p.stroke(trim, 2, 'M-9 -30Q0 -26 9 -30M-9 -22Q0 -18 9 -22M-9 -14Q0 -10 9 -14')
      p.rect(ink, -6, -2, 12, 34)
      p.rect(trim, -4, 0, 8, 30)
      p.stroke(pop, 3, 'M-16 -8Q-16 10 0 10Q16 10 16 -8')
      p.dot(light, -5, -28, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-52 -202L-14 -202L0 -60L14 -202L52 -202L18 -40L18 180L-18 180L-18 -40Z')
      p.stroke(light, 1.8, 'M-48 -188L-24 -55M48 -188L24 -55')
      p.at(0, -6, 1.7, mark)
      for (const [x, y, r] of [[-30, -160, 5], [32, -140, 4], [-26, 150, 5], [28, 170, 4]] as const) {
        p.fill(pop, star(x, y, r, r * 0.4))
      }
      p.stroke(trim, 3, 'M-30 110Q0 130 30 110M-30 150Q0 170 30 150')
    }
  },
  cow: {
    original: ['#0c0c0c', '#fdfdfa', '#f2efe8', '#1c1a18', '#ff8ab0'],
    alternate: ['#2a0e18', '#fdf4f6', '#f5a8c0', '#fdf4f0', '#e84a5a'],
    panel: 'check',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(ink, 0, 0, 40, 36)
      p.dot(main, 0, 0, 34, 30)
      p.fill(trim, 'M-22 -20Q-6 -28 -2 -12Q8 -18 12 -4Q24 0 18 12Q10 22 -4 16Q-20 20 -24 4Q-30 -10 -22 -20Z')
      p.fill(trim, 'M12 -22Q24 -24 22 -12Q30 -8 24 2Q30 10 20 10Q22 20 10 16Q4 6 10 -6Q4 -16 12 -22Z')
      p.dot(pop, 0, 30, 6)
      p.dot(light, -14, -14, 3)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.rect(main, -52, -202, 104, 404)
      p.stroke(trim, 6, 'M-52 -150H52M-52 -130H52')
      p.stroke(light, 2.8, 'M-50 -142H50M-50 85H50')
      p.at(0, -6, 1.16, mark)
      for (const [x, y, r] of [[-26, 100, 10], [24, 130, 8], [-18, 160, 7]] as const) {
        p.fill(trim, `M${x - r} ${y}Q${x} ${y - r * 1.3} ${x + r} ${y}Q${x} ${y + r * 1.3} ${x - r} ${y}Z`)
      }
      p.dot(pop, 0, 188, 10)
      p.stroke(ink, 2, 'M0 182V178')
    }
  },
  valkyrie: {
    original: ['#16181c', '#f5f7fa', '#c0c6ce', '#d9b84a', '#3a6ad8'],
    alternate: ['#0a0a0c', '#ffd9a0', '#2a2a30', '#a86a2a', '#ff6a2a'],
    panel: 'wing',
    mark(p, [ink, light, main, trim, pop]) {
      p.fill(ink, 'M-36 10Q-44 -18 -20 -14Q-24 -30 -4 -34Q0 -40 4 -34Q24 -30 20 -14Q44 -18 36 10Q20 2 0 6Q-20 2 -36 10Z')
      p.fill(main, 'M-28 6Q-34 -12 -16 -9Q-18 -22 -2 -27Q0 -30 2 -27Q18 -22 16 -9Q34 -12 28 6Q16 0 0 3Q-16 0 -28 6Z')
      p.stroke(trim, 2.5, 'M-20 -14Q0 -6 20 -14')
      p.dot(pop, 0, -8, 5)
      p.fill(trim, 'M-20 -14Q-40 -22 -42 -40Q-28 -30 -16 -22Z')
      p.fill(trim, 'M20 -14Q40 -22 42 -40Q28 -30 16 -22Z')
      p.dot(light, -4, -18, 1.8)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-52 -202L0 -160L52 -202L52 -170L0 -128L-52 -170Z')
      p.fill(main, 'M-52 -140L0 -98L52 -140L52 -108L0 -66L-52 -108Z')
      p.stroke(light, 3, 'M-52 -152L0 -110L52 -152')
      p.at(0, -6, 1.1, mark)
      p.stroke(trim, 5, 'M-30 70L30 170M30 70L-30 170')
      p.dot(pop, 0, 120, 5)
      for (const y of [40, 190]) p.fill(trim, star(0, y, 7, 3))
    }
  },
  pirate: {
    original: ['#0c0a0a', '#f5efe0', '#8a1a22', '#d9ae4a', '#f0ebe0'],
    alternate: ['#0a0c0a', '#eef2ea', '#1e4a36', '#d9ae4a', '#8adcc8'],
    panel: 'claw',
    mark(p, [ink, light, main, trim, pop]) {
      p.dot(ink, 0, -8, 30, 27)
      p.dot(main, 0, -8, 25, 22)
      p.dot(ink, -11, -10, 7)
      p.dot(ink, 11, -10, 7)
      p.dot(pop, -11, -10, 3.5)
      p.dot(pop, 11, -10, 3.5)
      p.fill(trim, 'M-9 6L-3 6L-6 16Z M3 6L9 6L6 16Z')
      p.fill(ink, 'M-9 10L9 10L9 14L-9 14Z')
      p.stroke(trim, 7, 'M-34 32L34 16M-34 16L34 32')
      p.dot(light, -16, -16, 2)
    },
    print(p, [ink, light, main, trim, pop], mark) {
      p.rect(ink, -52, -202, 104, 404)
      p.fill(main, 'M-52 -202L52 -202L52 -140Q26 -126 0 -140Q-26 -126 -52 -140Z')
      p.stroke(light, 3, 'M-46 -130Q-22 -117 0 -130Q22 -117 46 -130')
      p.at(0, -6, 1.9, mark)
      p.stroke(trim, 3, 'M-46 60H46M-46 110H46M-46 160H46')
      p.dot(pop, -40, 60, 3)
      p.dot(pop, 40, 110, 3)
      p.dot(pop, -40, 160, 3)
    }
  }
} satisfies Partial<Record<BaseId, SkateArt>>
