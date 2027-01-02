import { SLIDES } from './feet.ts'
import { acted, BUTTERFLY, GAINER, GRAB, LAYOUT, mix, pose, SPIRE, SPLIT, SPREAD, STRADDLE, TUCK, type Style } from './moves.ts'
import type { Stage } from './run.ts'
import { TAKES } from './takes.ts'

// What she shows on foot for a well-timed tap. To add a trick, add it to the list for where she does it.

/** Side on with one leg driven straight out from the hip, the other foot tucked up below her and both fists before her chest. */
export const FLYING_KICK = pose({
  hipX: 0.038, hipY: -0.13, hipZ: 0.061, hipPitch: 2, hipYaw: 52, hipRoll: 41, spinePitch: 22, spineYaw: -8, spineRoll: -32, headPitch: 3, headYaw: -39, headRoll: -19,
  L: { swing: 25, out: 21, twist: 45, elbow: 96, fist: 95, shrug: 2, footX: -0.149, footY: 0.513, footZ: -0.253, footPitch: 39, footYaw: 28, footRoll: 66, knee: 31, kneel: 1.143 },
  R: { swing: 12, out: 39, twist: -34, elbow: 64, fist: 95, shrug: 3, footX: 0.72, footY: 0.875, footZ: -0.596, footPitch: 1, footYaw: -6, footRoll: -38, knee: -28, kneel: 0.392 },
})

/** Around herself in the air with one leg driven out to the side, leaning far away from it, the other foot tucked up under her. */
export const TORNADO = pose({
  hipX: -0.014, hipY: -0.081, hipZ: 0.089, hipPitch: -6, hipYaw: -31, hipRoll: 70, spinePitch: 37, spineYaw: -35, spineRoll: -11, headPitch: 9, headYaw: -28, headRoll: -15,
  L: { swing: 69, out: 1, twist: 68, elbow: 103, fist: 60, footX: -0.538, footY: 0.446, footZ: 0.637, footPitch: 21, footYaw: -66, footRoll: 35, knee: 18, kneel: 1.36 },
  R: { swing: -29, out: 6, twist: -12, elbow: 26, fist: 60, footX: 0.836, footY: 0.787, footZ: -0.201, footPitch: -17, footYaw: 18, footRoll: -26, knee: -13, kneel: 0.198 },
})

/** A split leap as ballet dancers do it: one leg long ahead, the other long behind her, her back upright and both arms round over her head. */
export const SHINOBI = pose({
  hipX: 0.008, hipY: -0.151, hipPitch: 4, hipYaw: 13, hipRoll: -14, spinePitch: -10, spineYaw: -12, spineRoll: 19, headPitch: 5, headRoll: 3,
  L: { swing: 170, out: 17, twist: 63, elbow: 45, shrug: 3, footX: 0.501, footY: 0.526, footZ: 0.718, footPitch: 7, footYaw: 80, footRoll: -13, knee: -5, kneel: 0.515 },
  R: { swing: -6, out: 149, twist: -91, elbow: 67, shrug: 3, footX: 0.46, footY: 0.198, footZ: -0.637, footPitch: -8, footYaw: 31, footRoll: 21, knee: 25 },
})

/** The front thigh level with the knee folded under it, the other leg long behind her, her chest up and both arms in a V. */
export const STAG = pose({
  hipY: 0.05, hipPitch: 34, hipYaw: 30, hipRoll: 2, spinePitch: -38, spineYaw: -14, spineRoll: -3, headPitch: 2, headYaw: -14,
  L: { footX: 0.05, footY: 0.48, footZ: 0.12, footPitch: 82, knee: 12, swing: 6, out: 98, twist: 4, elbow: 8, wrist: -14, fist: 4 },
  R: { footX: 0.06, footY: 0.68, footZ: 1.05, footPitch: 142, footYaw: 4, knee: 14, swing: 150, out: 20, twist: -4, elbow: 6, wrist: -14, fist: 4 },
})

/** Arms up like wings and the back arched, one foot drawn up. */
export const PHOENIX = pose({
  hipY: 0.05, hipPitch: 4, hipYaw: -6, spinePitch: -28, spineYaw: 6, headPitch: -16,
  L: { footX: 0.08, footY: 0.5, footZ: 0.32, footPitch: 70, knee: 26, swing: -18, out: 128, elbow: 14, fist: 2, wrist: -34, shrug: 14 },
  R: { footX: 0.07, footY: 0.12, footZ: 0.24, footPitch: 66, knee: 4, swing: -18, out: 128, elbow: 14, fist: 2, wrist: -34, shrug: 14 },
})

/** Flying behind one long fist, the leg on that side kicked out far behind her and the other fist at her chin. */
export const PUNCHING = pose({
  hipX: -0.016, hipY: -0.072, hipZ: 0.083, hipPitch: 13, hipYaw: 31, hipRoll: -21, spinePitch: 18, spineYaw: -14, spineRoll: -11, headPitch: -2, headYaw: -5, headRoll: 10,
  L: { footX: -0.17, footY: 0.825, footZ: 0.986, footPitch: 154, footYaw: 9, footRoll: 35, knee: 44, swing: 110, out: 55, twist: 53, elbow: 56, fist: 105 },
  R: { footX: -0.154, footY: 0.003, footZ: -0.154, footPitch: 1, footYaw: -14, footRoll: 14, knee: 19, swing: 11, out: 29, twist: 26, elbow: 114, fist: 105 },
})

/** Straight up over her hands, which are on the ground halfway through a turn. */
export const HANDS_DOWN = pose({
  hipY: 0.03, hipPitch: -6, spinePitch: -14, headPitch: -30,
  both: { footX: 0.07, footY: 0.14, footZ: 0.16, footPitch: 60, knee: 8, swing: 174, out: 6, elbow: 4, wrist: -56, fist: 0, shrug: 14 },
})
/** The same with one leg after the other, and with her legs wide like the spokes of a wheel. */
export const WALKING_OVER = pose({
  L: { footX: 0.1, footY: 0.5, footZ: -0.52, footPitch: 30, knee: 6 }, R: { footX: 0.1, footY: 0.56, footZ: 0.62, footPitch: 80, knee: 4 },
}, HANDS_DOWN)
export const WHEELING = pose({ hipPitch: -2, spinePitch: -4, headPitch: -16, both: { footX: 0.62, footY: 0.3, footZ: 0, footPitch: 44, footYaw: 40, knee: 40, out: 20 } }, HANDS_DOWN)

/** Down on one foot in the middle of a turn, the other leg and both arms swinging around her. */
export const STEPPING = pose({
  hipX: -0.03, hipY: -0.1, hipPitch: 10, hipRoll: 10, spinePitch: 10, spineYaw: 26, headPitch: -8, headYaw: 14,
  L: { footX: 0.03, footY: 0, footZ: -0.02, footPitch: 12, knee: 14, swing: 34, out: 56, elbow: 60, fist: 60 },
  R: { footX: 0.44, footY: 0.36, footZ: 0.18, footPitch: 44, footYaw: 40, knee: 40, swing: -36, out: 70, elbow: 34, fist: 60 },
})

/** Along a rail on both soles, her back to where she came from, one arm out behind her and the other bent before her chest. */
const SOUL_SLIDE = pose({
  hipX: -0.003, hipY: -0.1, hipZ: 0.02, hipYaw: -70, hipRoll: 3, spinePitch: 21, spineYaw: 28, spineRoll: 5, headPitch: 13, headYaw: 22, headRoll: -1,
  L: { swing: -72, out: 74, twist: -95, elbow: 11, fist: 8, footX: 0.035, footY: -0.005, footZ: -0.466, footPitch: 3, footYaw: -66, footRoll: -3, knee: 26, kneel: 0.029 },
  R: { swing: 106, out: -7, twist: 70, elbow: 56, fist: 8, footX: -0.001, footY: -0.014, footZ: 0.108, footPitch: 25, footYaw: 95, footRoll: 1, knee: -19, kneel: 1.306 },
})
/** On one leg like a crane, the other knee high in front of her and both arms out like wings, as in the karate film. */
const CRANE = pose({
  hipX: 0.01, hipY: 0.002, hipZ: -0.002, hipPitch: -14, hipYaw: -2, hipRoll: -10, spinePitch: 15, spineYaw: 18, spineRoll: 9, headPitch: 1, headYaw: 44, headRoll: 8,
  L: { out: 97, twist: -49, elbow: 21, footX: 0.1, footY: 0.459, footZ: -0.298, footYaw: 14, footRoll: 1, knee: 2, kneel: 0.001 },
  R: { swing: 66, out: 83, twist: 27, elbow: 11, footX: -0.001, footY: -0.003, footZ: -0.009, footYaw: 2, footRoll: 14, knee: 14, kneel: 0.03 },
})
/** Under the bar: deep in both knees with her feet apart, everything above them leaned back flat, both hands held out ahead for balance. */
const LIMBO = pose({
  hipY: -0.497, hipZ: 0.002, hipPitch: -63, hipYaw: -1, hipRoll: -2, spinePitch: -8, spineRoll: -1, headPitch: 17, headYaw: -1, headRoll: 3,
  L: { swing: 24, out: 24, twist: 7, elbow: 20, footX: 0.325, footY: -0.024, footZ: 0.042, footPitch: 32, footYaw: 64, footRoll: -8, knee: -12, kneel: 0.3 },
  R: { swing: 30, out: 14, twist: 11, elbow: 14, footX: 0.371, footY: -0.031, footZ: 0.042, footPitch: 37, footYaw: 87, footRoll: 2, knee: -17, kneel: 0.134 },
})
/** Sitting on one heel with a hand on the ground, the other leg swung out long and low. */
const SWEEP = pose({
  hipX: 0.002, hipY: -0.62, hipZ: -0.001, hipPitch: 1, hipYaw: 52, hipRoll: -39, spinePitch: 50, spineYaw: -30, spineRoll: 5, headPitch: -2, headYaw: -21, headRoll: -6,
  L: { swing: 55, out: -22, twist: 67, elbow: 30, footX: 0.077, footY: -0.029, footZ: 0.201, footPitch: 34, footYaw: 95, footRoll: -6, knee: 46, kneel: 0.124 },
  R: { swing: 37, out: 33, twist: -10, elbow: 18, wrist: 9, palm: 7, footX: -0.802, footY: -0.004, footZ: -0.114, footPitch: -12, footYaw: -42, footRoll: 43, knee: 37, kneel: 0.305 },
})

/** Her feet still close together, both arms before her, as she comes down on the rail. */
const SOUL_SLIDE_FROM = pose({
  hipX: -0.033, hipY: -0.161, hipZ: 0.006, hipPitch: -1, hipYaw: -15, hipRoll: 4, spinePitch: 22, spineYaw: -1, spineRoll: -8, headPitch: 9, headYaw: 10, headRoll: 3,
  L: { swing: 103, out: 54, twist: 53, elbow: 20, fist: 8, footX: 0.007, footY: 0, footZ: -0.098, footPitch: 38, footYaw: 8, footRoll: 17, knee: 26, kneel: 0.073 },
  R: { swing: 79, out: 24, twist: 60, elbow: 70, fist: 8, footX: -0.005, footY: -0.003, footZ: 0.025, footYaw: 12, footRoll: 4, knee: -6, kneel: 0.018 },
})
const SOUL_SLIDE_FAR = pose({
  hipX: -0.067, hipY: -0.115, hipZ: 0.002, hipPitch: -1, hipYaw: -79, spinePitch: 25, spineYaw: 21, spineRoll: -1, headPitch: 25, headYaw: 19, headRoll: 5,
  L: { swing: -41, out: 72, twist: -67, elbow: 15, fist: 8, footX: 0.042, footY: -0.002, footZ: -0.477, footYaw: -74, footRoll: 1, knee: 34, kneel: 0.021 },
  R: { swing: 84, out: 6, twist: 66, elbow: 46, fist: 8, footX: -0.025, footY: -0.006, footZ: 0.245, footPitch: 12, footYaw: 95, footRoll: -8, knee: -15, kneel: 1.255 },
})
const CRANE_FAR = pose({
  hipX: 0.013, hipY: 0.002, hipPitch: -15, hipRoll: -10, spinePitch: 16, spineYaw: 18, spineRoll: 9, headPitch: 2, headYaw: 45, headRoll: 9,
  L: { swing: 2, out: 92, twist: -42, elbow: 25, footX: 0.091, footY: 0.458, footZ: -0.311, footPitch: -2, footYaw: 14, footRoll: 2, knee: 1 },
  R: { swing: 107, out: 73, twist: 61, elbow: 25, footX: -0.001, footY: -0.003, footZ: -0.011, footYaw: 2, footRoll: 14, knee: 15, kneel: 0.032 },
})
/** Curled up over her knees. */
const STAG_FROM = pose({ hipPitch: 36, hipYaw: 16, spinePitch: 14, spineYaw: -4, spineRoll: 0, headPitch: -20, L: { swing: 30, out: 20, elbow: 50 }, R: { swing: 20, out: 24, elbow: 60 } }, STAG)
const STAG_FAR = pose({ spinePitch: -44, L: { out: 106 }, R: { footY: 0.74, swing: 158 } }, STAG)
/** Leaning back before she sinks. */
const LIMBO_FROM = pose({
  hipX: -0.009, hipY: -0.178, hipZ: -0.001, hipPitch: -40, hipYaw: -4, hipRoll: -3, spinePitch: -21, spineYaw: -4, spineRoll: -1, headPitch: 18, headRoll: 8,
  L: { swing: 9, out: 28, twist: -10, elbow: 19, footX: 0.341, footY: -0.007, footZ: 0.106, footPitch: 7, footYaw: 48, footRoll: -7, knee: -5, kneel: 0.134 },
  R: { swing: 34, out: 32, elbow: 17, footX: 0.52, footY: -0.009, footZ: 0.026, footPitch: 12, footYaw: 47, footRoll: 4, knee: -20, kneel: 0.231 },
})
const LIMBO_FAR = pose({
  hipX: 0.003, hipY: -0.532, hipZ: 0.01, hipPitch: -66, hipYaw: 3, spinePitch: 8, spineYaw: -3, spineRoll: 7, headPitch: 26, headYaw: -13, headRoll: 6,
  L: { swing: 16, out: 32, twist: 10, elbow: 24, footX: 0.674, footY: -0.007, footZ: -0.213, footPitch: -20, footYaw: 61, footRoll: -11, knee: 54 },
  R: { swing: 25, out: 27, twist: -5, elbow: 13, footX: 0.313, footY: -0.014, footZ: -0.111, footPitch: 18, footYaw: 48, footRoll: 2, knee: 10 },
})
const PHOENIX_FROM = pose({ hipPitch: 20, spinePitch: 30, headPitch: -14, both: { swing: 34, out: 8, elbow: 50, wrist: 0, shrug: 0 } }, PHOENIX)
const PHOENIX_FAR = pose({ spinePitch: -35, L: { footY: 0.58, out: 142 }, R: { out: 142 } }, PHOENIX)
const SPIRE_FROM = pose({ hipPitch: 10, spinePitch: 22, spineYaw: -36, L: { swing: 30, out: 80, elbow: 30 }, R: { swing: -40, out: 70, elbow: 30 } }, SPIRE)
const SPIRE_FAR = pose({ spinePitch: -12, L: { swing: 178 }, R: { swing: 178 } }, SPIRE)
export const STUNTS: Readonly<Record<Stage, readonly Style[]>> = {
  air: [
    { name: 'flying kick', pose: FLYING_KICK, take: TAKES.flyingkick },
    { name: 'webster', trick: 'webster', pose: SPLIT },
    { name: 'split leap', pose: SHINOBI, take: TAKES.splitleap },
    { name: 'aerial', pose: STRADDLE, take: TAKES.aerial },
    { name: 'tornado kick', pose: TORNADO, take: TAKES.tornado },
    { name: 'gainer', trick: 'gainer', pose: GAINER },
    { name: 'stag leap', pose: STAG, legs: 0.48, act: acted([0.1, STAG_FROM], [0.31, STAG], [0.64, STAG_FAR]) },
    { name: 'butterfly twist', trick: 'butterfly', pose: BUTTERFLY },
    { name: 'scorpion', pose: PHOENIX, legs: 0.34, act: acted([0.08, PHOENIX_FROM], [0.26, PHOENIX], [0.64, PHOENIX_FAR]) },
    { name: 'cork', trick: 'cork', pose: mix(TUCK, GRAB, 0.55) },
    { name: 'flying punch', pose: PUNCHING, take: TAKES.punch },
    { name: 'front tuck', trick: 'front', pose: TUCK },
    { name: '360 leap', turn: 'spin', pose: SPIRE, legs: 0.3, act: acted([0.08, SPIRE_FROM], [0.26, SPIRE], [0.64, SPIRE_FAR]) },
    { name: 'layout', trick: 'layout', pose: LAYOUT },
  ],
  rail: [
    { name: 'soul slide', pose: SOUL_SLIDE, act: acted([0.1, SOUL_SLIDE_FROM], [0.3, SOUL_SLIDE], [0.64, SOUL_SLIDE_FAR]) },
    { name: 'rail aerial', hop: 0.9, pose: STRADDLE, take: TAKES.aerial },
    { name: 'crane', pose: CRANE, legs: 0.32, far: CRANE_FAR },
    { name: 'front walkover', pose: WALKING_OVER, take: TAKES.walkover },
    { name: 'rail webster', trick: 'webster', hop: 0.9, pose: SPLIT },
    { name: 'rail butterfly', trick: 'butterfly', hop: 0.9, pose: BUTTERFLY },
  ],
  wall: [
    { name: 'wall flip', trick: 'back', hop: 1, pose: TUCK },
    { name: 'front walkover', pose: WALKING_OVER, take: TAKES.walkover },
    { name: 'wall kick', hop: 0.5, pose: TORNADO, take: TAKES.tornado },
    { name: 'wall cork', trick: 'cork', hop: 1, pose: mix(TUCK, GRAB, 0.55) },
    { name: 'wall spin', turn: 'wheel', pose: WHEELING },
  ],
  slide: [
    { name: 'knee spin', pose: SLIDES[1].pose, take: TAKES.kneespin },
    { name: 'limbo', pose: LIMBO, legs: 0.3, act: acted([0.11, LIMBO_FROM], [0.3, LIMBO], [0.64, LIMBO_FAR]) },
    { name: 'leg sweep', pose: SWEEP, take: TAKES.sweep },
  ],
  loop: [
    { name: 'backflip', trick: 'back', hop: 1.15, pose: TUCK },
    { name: 'front walkover', pose: WALKING_OVER, take: TAKES.walkover },
    { name: 'cork 720', trick: 'cork', hop: 1.1, pose: mix(TUCK, GRAB, 0.55) },
    { name: 'webster', trick: 'webster', hop: 1, pose: SPLIT },
    { name: 'butterfly twist', trick: 'butterfly', hop: 1.1, pose: BUTTERFLY },
    { name: 'aerial', hop: 1.1, pose: STRADDLE, take: TAKES.aerial },
    { name: 'flat spin', trick: 'flat', hop: 1.1, pose: SPREAD },
    { name: 'gainer', trick: 'gainer', hop: 1.15, pose: GAINER },
  ],
}

/** What time stops for on foot. None is upside down, because she stays in them for seconds. */
export const MARVELS: readonly Style[] = [
  { name: 'Dragon kick', hop: 1.2, pose: FLYING_KICK, take: TAKES.flyingkick }, { name: 'Phoenix', hop: 1.25, pose: PHOENIX }, { name: 'Shadow dash', hop: 1.1, pose: SHINOBI, take: TAKES.splitleap },
]
