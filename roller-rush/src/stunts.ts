import { SLIDES } from './feet.ts'
import { acted, BUTTERFLY, FOLDED_ARMS, GAINER, GRAB, LAYOUT, mirror, mix, pose, SPIRE, SPLIT, SPREAD, STRADDLE, TUCK, type Style } from './moves.ts'
import type { Stage } from './run.ts'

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

/** Around herself with one leg swung out level to the side, both fists in front of her chest. */
export const TORNADO = pose({
  hipX: -0.03, hipY: 0.04, hipPitch: 0, hipRoll: 24, spinePitch: 4, spineRoll: -6, spineYaw: 14, headPitch: -6, headRoll: -10,
  L: { footX: 0.05, footY: 0.34, footZ: 0.22, footPitch: 58, knee: 14, swing: 40, out: 24, elbow: 116, fist: 90 },
  R: { footX: 0.945, footY: 1.084, footZ: -0.157, footPitch: -19, footYaw: 29, footRoll: -58, knee: 40, swing: 34, out: 24, twist: 20, elbow: 122, fist: 90 },
})
const SPINNING_KICK = acted(
  [0.09, pose({ hipYaw: -14, hipRoll: -6, spinePitch: 16, spineYaw: -36, spineRoll: 10, headYaw: 24, L: { swing: 50, out: 66, elbow: 40 }, R: { swing: -20, out: 100, elbow: 36 } }, TORNADO)],
  [0.3, TORNADO],
  [0.64, pose({ hipRoll: 32, spineRoll: -14, R: { footX: 0.94, footY: 1.264, footZ: -0.059, footPitch: -20, footYaw: 31, footRoll: -70, knee: 28 } }, TORNADO)],
)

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

/** A dancer's leap bent into a ring: the rear leg comes up behind her until the foot is level with her head, and both arms reach ahead. Turned aside, or the camera would not see it. */
export const STAG = pose({
  hipY: 0.05, hipPitch: 6, hipYaw: 45, spinePitch: 1, spineYaw: -22, spineRoll: -8, hipRoll: 12, headRoll: 0, headPitch: -14, headYaw: -20,
  L: { footX: 0.479, footY: 0.554, footZ: -0.112, footPitch: 30, footYaw: 60, knee: 51, swing: 125, out: 36, twist: 2, elbow: 4, fist: 4 },
  R: { footX: 0.585, footY: 1.35, footZ: 0.436, footPitch: 120, footYaw: -34, knee: 10, swing: 74, out: -42, twist: -6, elbow: 4, fist: 20 },
})

/** Arms up like wings and the back arched, one foot drawn up. */
export const PHOENIX = pose({
  hipY: 0.05, hipPitch: 4, hipYaw: -6, spinePitch: -28, spineYaw: 6, headPitch: -16,
  L: { footX: 0.08, footY: 0.5, footZ: 0.32, footPitch: 70, knee: 26, swing: -18, out: 128, elbow: 14, fist: 2, wrist: -34, shrug: 14 },
  R: { footX: 0.07, footY: 0.12, footZ: 0.24, footPitch: 66, knee: 4, swing: -18, out: 128, elbow: 14, fist: 2, wrist: -34, shrug: 14 },
})

/** Head first behind one long fist that leads the way down, and both legs folded up behind her. */
export const METEOR = pose({
  hipY: 0.06, hipPitch: 104, hipYaw: 1, hipRoll: 67, spinePitch: 4, spineYaw: 38, spineRoll: 34, headRoll: 41, headPitch: -68,
  L: { footX: -0.489, footY: 0.507, footZ: 0.288, footPitch: 53, footYaw: 8, footRoll: 13, knee: -49, swing: -21, out: 17, elbow: 58, fist: 110, twist: -49 },
  R: { footX: 0.588, footY: 1.504, footZ: 0.775, footPitch: 141, footYaw: -27, footRoll: -4, knee: 50, swing: 129, out: 59, twist: -34, elbow: 4, fist: 110, shrug: 4 },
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
/** On one leg like a crane, both arms high with drooping hands. */
const CRANE = pose({
  hipX: 0.03, hipY: -0.02, hipPitch: 2, spinePitch: -4, headPitch: -4,
  L: { footX: 0.082, footY: 0.561, footZ: -0.153, footPitch: 46, footYaw: 10, footRoll: 11, knee: 9, swing: 14, out: 118, elbow: 26, fist: 30, wrist: 70, shrug: 12 },
  R: { footX: 0.01, footZ: 0, footYaw: 4, knee: 10, swing: 14, out: 118, elbow: 26, fist: 30, wrist: 70, shrug: 12 },
})
/** Under the bar: feet far apart, hips pushed up and all the rest leaned back flat, hands trailing just above the road. */
const LIMBO = pose({
  hipY: -0.46, hipZ: 0.02, hipPitch: -58, spinePitch: -26, headPitch: 10,
  both: { footX: 0.5, footZ: -0.16, footYaw: 34, knee: 40, swing: -58, out: 44, elbow: 6, fist: 4, wrist: -20 },
})
/** Low over one foot and one hand, the other leg sweeping around her. */
const SWEEP = pose({
  hipX: -0.035, hipY: -0.695, hipZ: 0.022, hipPitch: 39, hipRoll: -8, spinePitch: 23, spineRoll: 21, headPitch: -34,
  L: { footX: 0.106, footZ: -0.191, footPitch: 30, footYaw: -2, knee: 47, swing: 23, out: -6, elbow: 14, wrist: -83, fist: 0, palm: 48, shrug: -6 },
  R: { footX: 0.93, footY: 0.086, footZ: -0.158, footPitch: -22, footYaw: 24, footRoll: -40, knee: 29, swing: -30, out: 96, elbow: 10, fist: 6 },
})

/** On her knees: shoulders wound up the other way, arms pulled in through the turn, and thrown open at its end. */
const KNEE_SPINNING = acted(
  [0.09, pose({ spineYaw: -26, spineRoll: -8, headYaw: 16, L: { swing: 34, out: 88 }, R: { swing: -52, out: 74 } }, SLIDES[1].pose)],
  [0.36, pose({ hipPitch: -22, spinePitch: -8, headPitch: 6, ...FOLDED_ARMS, both: { fist: 60 } }, SLIDES[1].pose)],
  [0.76, pose({ both: { swing: 6, out: 128, elbow: 6, fist: 0, wrist: -26, shrug: 12 } }, SLIDES[1].far)],
)

/** Crouched over both feet and wound up against the turn. */
const SWEEP_FROM = pose({
  hipY: -0.49, hipZ: 0, hipPitch: 37, spinePitch: 22, spineYaw: -38, headYaw: 16,
  L: { footY: 0.05, footZ: -0.14, swing: 34, out: 20, elbow: 30, wrist: -30 }, R: { footX: 0.26, footY: 0, footZ: -0.08, footPitch: -22, footYaw: 40, footRoll: 0, knee: 24, swing: 20, out: 60, elbow: 40 },
}, SWEEP)
/** The leg still swings on, ahead of her shoulders. */
const SWEEP_FAR = pose({ spineYaw: 12, R: { footX: 0.975, footY: 0.077, footZ: -0.374, footPitch: -27, footYaw: 15, footRoll: -39, swing: -44, out: 112 } }, SWEEP)

/** Up and turned away from the rail before she sinks down to it. */
const SOUL_SLIDE_FROM = pose({ hipY: -0.22, hipRoll: 0, spinePitch: 6, spineYaw: 26, spineRoll: -14, headPitch: -6, L: { swing: -20, out: 60, elbow: 40 }, R: { swing: 30, out: 70, elbow: 30 } }, SOUL_SLIDE)
const SOUL_SLIDE_FAR = pose({ R: { swing: -74, out: 108 } }, SOUL_SLIDE)
/** Sunk down with both wings folded. */
const CRANE_FROM = pose({ hipY: -0.24, hipPitch: 20, hipRoll: 8, spinePitch: 22, spineRoll: -14, headPitch: -18, both: { swing: 30, out: 16, elbow: 70, wrist: 30, shrug: 0 }, L: { footY: 0.46, footPitch: 24 } }, CRANE)
const CRANE_FAR = pose({ spinePitch: -12, L: { footY: 0.697, footZ: -0.219, footPitch: 24, out: 130, wrist: 84 }, R: { out: 130, wrist: 84 } }, CRANE)
/** The same two for a tap, which brings the rear leg up around her side: straight up from a stride it would turn over. In a row of tricks she comes to them folded up, and there the straight way is the calm one. */
const METEOR_TAP = pose({ R: { hoist: 1 } }, METEOR)
const STAG_TAP = pose({ R: { hoist: 1 } }, STAG)
/** The fist drawn up behind her head. */
const METEOR_FROM = pose({ hipPitch: 6, hipRoll: -10, spinePitch: -14, spineYaw: 30, headPitch: -6, L: { footX: -0.512, footY: 0.579, footZ: 0.212, footPitch: 9, footYaw: -80, footRoll: 10, knee: -30, swing: 50, out: 40, elbow: 30 }, R: { swing: 150, out: 30, elbow: 90 } }, METEOR_TAP)
const METEOR_FAR = pose({ hipPitch: 109, L: { footY: 0.578, footZ: 0.303 }, R: { footY: 1.603, footPitch: 149, footYaw: -34 } }, METEOR_TAP)
/** Curled up over her knees. */
const STAG_FROM = pose({ hipPitch: 30, hipYaw: 20, spinePitch: 30, spineYaw: -6, spineRoll: 0, headPitch: -20, L: { swing: 30, out: 20, elbow: 50 }, R: { swing: -20, out: 40, elbow: 40 } }, STAG_TAP)
const STAG_FAR = pose({ spinePitch: -8, headPitch: -22, L: { footY: 0.64, swing: 135, out: 42 }, R: { footY: 1.42, swing: 64 } }, STAG_TAP)
/** Hunched forward over her knees, before she throws herself back. */
const LIMBO_FROM = pose({ hipY: -0.5, hipPitch: 14, spinePitch: 34, headPitch: -20, both: { swing: 50, out: 20, elbow: 30 } }, LIMBO)
const LIMBO_FAR = pose({ hipRoll: 6, spineRoll: 14, L: { swing: -74, out: 60 }, R: { swing: -44, out: 34 } }, LIMBO)
const PHOENIX_FROM = pose({ hipPitch: 20, spinePitch: 30, headPitch: -14, both: { swing: 34, out: 8, elbow: 50, wrist: 0, shrug: 0 } }, PHOENIX)
const PHOENIX_FAR = pose({ spinePitch: -35, L: { footY: 0.58, out: 142 }, R: { out: 142 } }, PHOENIX)
const SPIRE_FROM = pose({ hipPitch: 10, spinePitch: 22, spineYaw: -36, L: { swing: 30, out: 80, elbow: 30 }, R: { swing: -40, out: 70, elbow: 30 } }, SPIRE)
const SPIRE_FAR = pose({ spinePitch: -12, L: { swing: 178 }, R: { swing: 178 } }, SPIRE)
export const STUNTS: Readonly<Record<Stage, readonly Style[]>> = {
  air: [
    { name: 'flying kick', pose: FLYING_KICK, act: KICKING },
    { name: 'webster', trick: 'webster', pose: SPLIT },
    { name: 'shinobi', pose: SHINOBI, legs: 0.32, act: DASHING },
    { name: 'aerial', trick: 'side', pose: STRADDLE },
    { name: 'tornado kick', turn: 'spin', pose: TORNADO, legs: 0.32, act: SPINNING_KICK },
    { name: 'gainer', trick: 'gainer', pose: GAINER },
    { name: 'stag leap', pose: STAG_TAP, legs: 0.48, act: acted([0.1, STAG_FROM], [0.31, STAG_TAP], [0.64, STAG_FAR]) },
    { name: 'butterfly twist', trick: 'butterfly', pose: BUTTERFLY },
    { name: 'phoenix', pose: PHOENIX, legs: 0.34, act: acted([0.08, PHOENIX_FROM], [0.26, PHOENIX], [0.64, PHOENIX_FAR]) },
    { name: 'cork', trick: 'misty', pose: mix(TUCK, GRAB, 0.35) },
    { name: 'meteor', pose: METEOR_TAP, legs: 0.48, act: acted([0.1, METEOR_FROM], [0.31, METEOR_TAP], [0.64, METEOR_FAR]) },
    { name: 'front tuck', trick: 'front', pose: TUCK },
    { name: '360 leap', turn: 'spin', pose: SPIRE, legs: 0.3, act: acted([0.08, SPIRE_FROM], [0.26, SPIRE], [0.64, SPIRE_FAR]) },
    { name: 'layout', trick: 'layout', pose: LAYOUT },
  ],
  rail: [
    { name: 'soul slide', pose: SOUL_SLIDE, act: acted([0.1, SOUL_SLIDE_FROM], [0.3, SOUL_SLIDE], [0.64, SOUL_SLIDE_FAR]) },
    { name: 'rail aerial', trick: 'side', hop: 0.9, pose: STRADDLE },
    { name: 'crane', pose: CRANE, legs: 0.32, act: acted([0.08, CRANE_FROM], [0.27, CRANE], [0.64, CRANE_FAR]) },
    { name: 'rail handspring', turn: 'plant', pose: WALKING_OVER },
    { name: 'rail webster', trick: 'webster', hop: 0.9, pose: SPLIT },
    { name: 'rail butterfly', trick: 'butterfly', hop: 0.9, pose: BUTTERFLY },
  ],
  wall: [
    { name: 'wall flip', trick: 'back', hop: 1, pose: TUCK },
    { name: 'wall handspring', turn: 'plant', pose: WALKING_OVER },
    { name: 'wall kick', turn: 'spin', hop: 0.5, legs: 0.36, pose: TORNADO, act: SPINNING_KICK },
    { name: 'wall cork', trick: 'cork', hop: 1, pose: mix(TUCK, GRAB, 0.55) },
    { name: 'wall spin', turn: 'wheel', pose: WHEELING },
  ],
  slide: [
    { name: 'knee spin', turn: 'spin', pose: SLIDES[1].pose, act: KNEE_SPINNING },
    { name: 'limbo', pose: LIMBO, legs: 0.3, act: acted([0.11, LIMBO_FROM], [0.3, LIMBO], [0.64, LIMBO_FAR]) },
    { name: 'leg sweep', turn: 'spin', pose: SWEEP, down: 'L', legs: 0.3, act: acted([0.12, SWEEP_FROM], [0.33, SWEEP], [0.62, SWEEP_FAR], [0.83, SWEEP_FROM]) },
  ],
  loop: [
    { name: 'backflip', trick: 'back', hop: 1.15, pose: TUCK },
    { name: 'handspring', turn: 'plant', pose: WALKING_OVER },
    { name: 'cork 720', trick: 'cork', hop: 1.1, pose: mix(TUCK, GRAB, 0.55) },
    { name: 'webster', trick: 'webster', hop: 1, pose: SPLIT },
    { name: 'butterfly twist', trick: 'butterfly', hop: 1.1, pose: BUTTERFLY },
    { name: 'aerial', trick: 'side', hop: 1.1, pose: STRADDLE },
    { name: 'flat spin', trick: 'flat', hop: 1.1, pose: SPREAD },
    { name: 'gainer', trick: 'gainer', hop: 1.15, pose: GAINER },
  ],
}

/** What time stops for on foot. None is upside down, because she stays in them for seconds. */
export const MARVELS: readonly Style[] = [
  { name: 'Dragon kick', hop: 1.2, pose: FLYING_KICK, act: KICKING }, { name: 'Phoenix', hop: 1.25, pose: PHOENIX }, { name: 'Shadow dash', hop: 1.1, pose: SHINOBI, legs: 0.32, act: DASHING },
]
