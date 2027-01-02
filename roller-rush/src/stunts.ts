import { SLIDES } from './feet.ts'
import { acted, BUTTERFLY, GAINER, GRAB, LAYOUT, mirror, mix, pose, SPIRE, SPLIT, SPREAD, STRADDLE, TUCK, type Style } from './moves.ts'
import type { Stage } from './run.ts'
import { TAKES } from './takes.ts'

// What she shows on foot for a well-timed tap. To add a trick, add it to the list for where she does it.

/** Leaning away from it, one leg driven straight out ahead and to the side. Nothing else reaches out there: that fist is at her chin, the other elbow is drawn back, and the other leg is tucked below her. */
export const FLYING_KICK = pose({
  hipY: 0.03, hipPitch: -14, hipYaw: 14, hipRoll: 30, spinePitch: 2, spineYaw: -6, spineRoll: 4, headPitch: 2, headYaw: -22, headRoll: -14,
  L: { footX: 0, footY: 0.52, footZ: 0.22, footPitch: 58, knee: 30, swing: -58, out: 44, twist: 10, elbow: 84, fist: 100, shrug: 4 },
  R: { footX: 0.782, footY: 1.068, footZ: -0.526, footPitch: -20, footYaw: -4, footRoll: -35, knee: 31, swing: 40, out: 26, twist: 30, elbow: 132, fist: 100, shrug: 6 },
})
/** The knee at her chest and the fist up before her shoulder, clear of the shin, before the leg shoots out and after it is drawn back. */
const CHAMBERED = pose({
  hipY: 0.02, hipPitch: 10, hipYaw: -8, hipRoll: 6, spinePitch: 20, spineYaw: 20, spineRoll: 2, headPitch: -18, headYaw: -8,
  L: { footX: 0.06, footY: 0.24, footZ: 0.4, footPitch: 62, knee: 6, swing: 62, out: 16, elbow: 84, fist: 90 },
  R: { footX: 0.14, footY: 0.64, footZ: -0.2, footPitch: 12, footYaw: 10, knee: 20, swing: -4, out: 70, twist: -20, elbow: 111, fist: 100 },
})
/** The kick still climbs while she sinks back behind it. */
const KICKED_THROUGH = pose({
  hipPitch: -22, hipYaw: 4, hipRoll: 40, spineYaw: 2, spineRoll: -4, headRoll: -18,
  L: { footY: 0.47, footZ: 0.14, footPitch: 50, knee: 36, swing: -66, out: 54 }, R: { footX: 0.934, footY: 1.344, footZ: -0.516, footPitch: -17, footYaw: -14, footRoll: -70, knee: -4 },
}, FLYING_KICK)
const KICKING = acted([0.09, CHAMBERED], [0.26, FLYING_KICK], [0.66, KICKED_THROUGH], [0.96, CHAMBERED])

/** Around herself in the air with one leg driven out to the side, leaning far away from it, the other foot tucked up under her. */
export const TORNADO = pose({
  hipX: -0.014, hipY: -0.081, hipZ: 0.089, hipPitch: -6, hipYaw: -31, hipRoll: 70, spinePitch: 37, spineYaw: -35, spineRoll: -11, headPitch: 9, headYaw: -28, headRoll: -15,
  L: { swing: 69, out: 1, twist: 68, elbow: 103, fist: 60, footX: -0.538, footY: 0.446, footZ: 0.637, footPitch: 21, footYaw: -66, footRoll: 35, knee: 18, kneel: 1.36 },
  R: { swing: -29, out: 6, twist: -12, elbow: 26, fist: 60, footX: 0.836, footY: 0.787, footZ: -0.201, footPitch: -17, footYaw: 18, footRoll: -26, knee: -13, kneel: 0.198 },
})

/** A dash through the air, side on: chest low over the front knee, the other leg long behind her and both arms streaming out above it like blades. The long leg is the one that does not lead, on the other side than in the flying kick. */
export const SHINOBI = mirror(pose({
  hipY: 0.04, hipPitch: 30, hipYaw: 46, hipRoll: 18, spinePitch: 26, spineYaw: 14, spineRoll: 20, headPitch: -36, headYaw: -40,
  L: { footX: 0.09, footY: 0.526, footZ: -0.104, footPitch: 40, footYaw: 20, footRoll: 20, knee: 4, swing: -41, out: 14, twist: 11, elbow: 11, wrist: 6, fist: 0, shrug: 4 },
  R: { footX: 0.758, footY: 0.571, footZ: 0.31, footPitch: 41, footYaw: 66, footRoll: -69, knee: 9, swing: -52, out: 2, twist: 7, elbow: 6, wrist: 6, fist: 0, shrug: 4 },
}))
const DASHING = acted(
  [0.09, pose({ hipPitch: 10, hipYaw: 12, hipRoll: 8, spinePitch: 34, spineYaw: 20, spineRoll: 14, headPitch: -20, headYaw: -10, L: { footX: 0.771, footY: 0.566, footZ: 0.28, footPitch: 17, footYaw: 62, footRoll: -22, knee: 5, swing: 44, out: 20, elbow: 90, fist: 60 }, R: { swing: 6, out: 62, elbow: 50, fist: 60 } }, SHINOBI)],
  [0.28, SHINOBI],
  [0.64, pose({ hipRoll: -24, spinePitch: 32, L: { footX: 0.863, footY: 0.714, footZ: 0.307, footPitch: 25, footYaw: 57, footRoll: -59, knee: 0, swing: -66, out: 10 }, R: { swing: -54, out: 22 } }, SHINOBI)],
)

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

/** Along a rail on both soles, folded down until one hand is on it, the other arm straight up. */
const SOUL_SLIDE = pose({
  hipX: -0.02, hipY: -0.565, hipPitch: 32, hipYaw: -58, spinePitch: 38, spineRoll: 18, hipRoll: 14, headPitch: -30, headYaw: 40,
  L: { footX: -0.01, footZ: -0.32, footYaw: -40, knee: 34, swing: 44, out: 8, elbow: 14, wrist: -29, fist: 4, twist: 20 },
  R: { footX: 0.01, footZ: 0.27, footPitch: 22, footYaw: 90, footRoll: -14, knee: -26, swing: -50, out: 96, elbow: 6, fist: 4, wrist: -10, shrug: 10 },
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

/** Up and turned away from the rail before she sinks down to it. */
const SOUL_SLIDE_FROM = pose({ hipY: -0.22, hipRoll: 0, spinePitch: 6, spineYaw: 26, spineRoll: -14, headPitch: -6, L: { swing: -20, out: 60, elbow: 40 }, R: { swing: 30, out: 70, elbow: 30 } }, SOUL_SLIDE)
const SOUL_SLIDE_FAR = pose({ R: { swing: -74, out: 108 } }, SOUL_SLIDE)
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
    { name: 'flying kick', pose: FLYING_KICK, act: KICKING },
    { name: 'webster', trick: 'webster', pose: SPLIT },
    { name: 'shinobi', pose: SHINOBI, legs: 0.32, act: DASHING },
    { name: 'aerial', pose: STRADDLE, take: TAKES.aerial },
    { name: 'tornado kick', pose: TORNADO, take: TAKES.tornado },
    { name: 'gainer', trick: 'gainer', pose: GAINER },
    { name: 'stag leap', pose: STAG, legs: 0.48, act: acted([0.1, STAG_FROM], [0.31, STAG], [0.64, STAG_FAR]) },
    { name: 'butterfly twist', trick: 'butterfly', pose: BUTTERFLY },
    { name: 'phoenix', pose: PHOENIX, legs: 0.34, act: acted([0.08, PHOENIX_FROM], [0.26, PHOENIX], [0.64, PHOENIX_FAR]) },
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
    { name: 'rail handspring', pose: WALKING_OVER, take: TAKES.walkover },
    { name: 'rail webster', trick: 'webster', hop: 0.9, pose: SPLIT },
    { name: 'rail butterfly', trick: 'butterfly', hop: 0.9, pose: BUTTERFLY },
  ],
  wall: [
    { name: 'wall flip', trick: 'back', hop: 1, pose: TUCK },
    { name: 'wall handspring', pose: WALKING_OVER, take: TAKES.walkover },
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
    { name: 'handspring', pose: WALKING_OVER, take: TAKES.walkover },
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
  { name: 'Dragon kick', hop: 1.2, pose: FLYING_KICK, act: KICKING }, { name: 'Phoenix', hop: 1.25, pose: PHOENIX }, { name: 'Shadow dash', hop: 1.1, pose: SHINOBI, legs: 0.32, act: DASHING },
]
