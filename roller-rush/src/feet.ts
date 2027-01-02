import { aside, mix, pose, smooth, STAND, type Pose } from './moves.ts'
import { sprint } from './sprint.ts'
import { TAKES } from './takes.ts'

// Poses in sneakers. The right foot is the one that pushed off and lands first, and the mirrored ones do the same with the left.
// To add a way to leap, to slide or to get along a rail, add it to its list. She goes through each of them in turn.

/** Weight on the right leg, right hand on the hip, the other foot a little ahead. */
export const STANDING = pose({
  hipX: 0.035, hipY: -0.012, hipPitch: 0, hipYaw: 6, hipRoll: 4.5, spinePitch: -3, spineYaw: -4, spineRoll: -6, headPitch: -1, headRoll: 5, headYaw: -3,
  L: { footX: 0.16, footZ: -0.1, footYaw: 24, knee: 14, swing: 4, out: 13, elbow: 18, twist: 10, wrist: 8, palm: 18, fist: 34 },
  R: { footX: 0.055, footZ: 0.02, footYaw: 8, knee: 4, swing: -14, out: 46, elbow: 78, twist: 74, wrist: -30, palm: -30, fist: 22 },
})

/** On both feet with loose arms, ready to go. */
export const READY = pose({
  hipY: -0.035, hipPitch: 5, spinePitch: 5, headPitch: -7,
  both: { footX: 0.12, footYaw: 8, knee: 10, swing: 12, out: 17, elbow: 40, wrist: 10, fist: 30 },
})

/** Off the left foot, the right knee and both arms driving up. */
export const SPRING = pose({
  hipY: 0.03, hipPitch: 6, hipYaw: 8, spinePitch: -2, spineYaw: -14, headPitch: -8,
  L: { footX: 0.06, footY: 0.02, footZ: 0.42, footPitch: 62, swing: 104, out: 20, elbow: 74, fist: 24, shrug: 8 },
  R: { footX: 0.08, footY: 0.44, footZ: -0.3, footPitch: 14, knee: 4, swing: 24, out: 30, elbow: 84, fist: 24, shrug: 4 },
})

/** One that she is still opening further while she flies. */
function opening(from: Pose, more: Parameters<typeof pose>[0]): (time: number) => Pose {
  const open = pose(more, from)
  return time => mix(from, open, smooth(0.05, 0.5, time))
}

/** Seconds from one foot to the other over a hurdle. */
const HURDLED = 0.56

/** Ways to be in the air, one per leap, by the seconds since it began. */
export const LEAPS: readonly ((time: number) => Pose)[] = [
  // A long stride through the air, one leg far ahead and the other far behind, turned a little aside so that both are seen.
  opening(aside(pose({
    hipY: 0.03, hipPitch: 10, hipYaw: 10, spinePitch: 2, spineYaw: -20, headPitch: -12, headYaw: 6,
    L: { footX: 0.1, footY: 0.42, footZ: 0.62, footPitch: 74, knee: 6, swing: 84, out: 30, elbow: 38, fist: 10, wrist: -12, shrug: 6 },
    R: { footX: 0.09, footY: 0.44, footZ: -0.56, footPitch: 4, knee: 4, swing: -52, out: 44, elbow: 28, fist: 10, wrist: -10 },
  }), 38), { spinePitch: -6, L: { footY: 0.52, swing: 100 }, R: { footY: 0.52, swing: -64, out: 52 } }),
  // She just runs on through the air.
  time => {
    const out = sprint(0.32 + 1.7 * time, 11, 1)
    return { ...out, hipPitch: out.hipPitch - 8, spinePitch: out.spinePitch - 4, headPitch: out.headPitch + 6, footYL: out.footYL + 0.03, footYR: out.footYR + 0.03, outL: out.outL + 16, outR: out.outR + 16 }
  },
  // Knees up to her chest like a cat, arms ahead for the landing.
  opening(pose({
    hipY: 0.05, hipPitch: 26, spinePitch: 20, headPitch: -28,
    L: { footX: 0.12, footY: 0.56, footZ: 0.0, footPitch: 18, knee: 14, swing: 62, out: 34, elbow: 34, fist: 8, wrist: -16 },
    R: { footX: 0.12, footY: 0.5, footZ: -0.14, footPitch: 10, knee: 14, swing: 50, out: 44, elbow: 30, fist: 8, wrist: -16 },
  }), { spinePitch: 26, both: { footY: 0.6 }, L: { swing: 74 }, R: { swing: 64 } }),
  // Over a hurdle: her chest dives after the straight leg, and the other knee comes around the side.
  time => TAKES.hurdle.shape(Math.min(1, time / HURDLED), STAND),
]

/** Ready to meet the ground with the right foot. */
export const MEETING = pose({
  hipY: -0.05, hipPitch: 14, hipYaw: -4, spinePitch: 8, spineYaw: 8, headPitch: -8,
  L: { footX: 0.09, footY: 0.24, footZ: 0.3, footPitch: 56, knee: 8, swing: 18, out: 62, elbow: 36, fist: 14, wrist: -14, shrug: 6 },
  R: { footX: 0.06, footY: 0, footZ: -0.27, footPitch: -4, footYaw: 5, knee: 6, swing: -26, out: 54, elbow: 40, fist: 14, wrist: -14, shrug: 4 },
})

/** From one lane to the next on the right: she leaps sideways, so that no foot has to slide. */
export const SIDE_LEAP = pose({
  hipX: 0.03, hipY: 0.0, hipPitch: 16, hipYaw: -14, spinePitch: 10, spineYaw: -8, spineRoll: 5, headPitch: -20, headRoll: 6,
  L: { footX: 0.3, footY: 0.16, footZ: 0.34, footPitch: 52, footYaw: 14, knee: 10, swing: 30, out: 84, elbow: 30, fist: 12, wrist: -12, shrug: 6 },
  R: { footX: 0.32, footY: 0.2, footZ: -0.24, footPitch: 8, footYaw: 6, knee: 18, swing: -34, out: 50, elbow: 50, fist: 16, wrist: -10 },
})

/** A pose and what it turns into. */
function both(values: Parameters<typeof pose>[0], further: Parameters<typeof pose>[0]): { pose: Pose; far: Pose } {
  const near = pose(values)
  return { pose: near, far: pose(further, near) }
}

/** Ways to get under something. In those with `handed` the hand on the side of the bent leg is on the ground, and those with `kicks` go into boxes feet first. One with `rolls` begins with a roll over her shoulder, and she comes out of it in the pose. For as long as it lasts she goes from the pose to what `far` makes of it, and back. */
export const SLIDES: readonly { pose: Pose; far: Pose; handed?: true; kicks?: true; rolls?: true }[] = [
  // On one hip and turned aside, a leg long ahead and the other knee up, leaning back onto the hand behind her.
  { handed: true, kicks: true, ...both({
    hipX: 0.034, hipY: -0.72, hipZ: 0.16, hipPitch: -38, hipYaw: -36, hipRoll: 9, spinePitch: 5, spineYaw: 31, spineRoll: 10, headPitch: 24, headYaw: 30,
    L: { footX: -0.227, footY: 0, footZ: 0.039, footPitch: 0, footYaw: 14, knee: -31, swing: -82, out: 64, twist: 4, elbow: 11, wrist: 40, fist: 0, shrug: 6 },
    R: { footX: 0.622, footY: 0.03, footZ: -0.588, footPitch: -24, footYaw: 4, knee: -60, swing: 72, out: 30, twist: 27, elbow: 8, fist: 10, wrist: -16 },
  }, {
    hipPitch: -44, hipRoll: 4, spinePitch: -6, spineYaw: 24, headPitch: 32, headYaw: 14,
    L: { footX: -0.25, footZ: -0.04, knee: -24 }, R: { footY: 0.12, footPitch: -34, swing: 50, out: 52, twist: 10 },
  }) },
  // On both knees like a footballer after a goal, leaning back with her arms wide open.
  { ...both({
    hipY: -0.586, hipPitch: -20, hipYaw: 4, hipRoll: 9, spinePitch: 7, spineYaw: 3, spineRoll: 9, headPitch: 16, headYaw: -17, headRoll: 7,
    L: { footX: 0.067, footY: -0.048, footZ: 0.201, footPitch: 83, footYaw: -79, footRoll: 40, knee: 48, kneel: 0.232, swing: 12, out: 54, twist: -32, elbow: 42, wrist: -10, palm: 4, shrug: 17 },
    R: { footX: 0.11, footY: -0.056, footZ: 0.17, footPitch: 72, footYaw: 95, footRoll: -15, knee: -36, kneel: 0.417, swing: 24, out: 41, twist: -18, elbow: 29, wrist: -3, palm: 11, shrug: 13 },
  }, {
    hipY: -0.572, hipPitch: -11, hipYaw: 22, hipRoll: 13, spinePitch: 11, spineYaw: 1, spineRoll: 12, headPitch: 15, headYaw: -28, headRoll: 5,
    L: { footX: -0.074, footY: -0.044, footZ: 0.275, footPitch: 72, footYaw: -3, footRoll: 31, knee: 13, kneel: 0.395, swing: 10, out: 63, twist: -35, elbow: 54 },
    R: { footX: 0.212, footY: -0.049, footZ: 0.204, footPitch: 62, footYaw: 87, footRoll: -21, knee: -27, kneel: 0.437, swing: 29, out: 52, twist: -23, elbow: 27 },
  }) },
  // A dive roll, and up from it onto one foot.
  { rolls: true, ...both({
    hipX: 0, hipY: -0.47, hipZ: 0.04, hipPitch: 38, hipYaw: 8, spinePitch: 22, spineYaw: -12, headPitch: -46,
    L: { footX: 0.09, footY: 0, footZ: 0.42, footPitch: 62, knee: 8, swing: 34, out: 40, elbow: 34, wrist: -10, fist: 10 },
    R: { footX: 0.1, footY: 0, footZ: -0.24, footPitch: 0, footYaw: 6, knee: 16, swing: -30, out: 46, elbow: 40, fist: 14, wrist: -10 },
  }, {
    hipY: -0.5, hipPitch: 46, spinePitch: 16, spineYaw: 8, headPitch: -50,
    L: { swing: -6, out: 58, elbow: 24 }, R: { swing: 16, out: 62, elbow: 30 },
  }) },
  // Turn the bent knee out behind the supporting arm so the shoulder can come down over the palm.
  { kicks: true, ...both({
    brace: -1, hipY: -0.565, hipZ: 0.1, hipPitch: 50, hipYaw: 42, hipRoll: 10, spinePitch: 40, spineYaw: -42, spineRoll: 27, headPitch: -28, headYaw: -31, headRoll: -6,
    L: { footX: 0.08, footY: 0.0025, footZ: 0.7, footPitch: 32, footYaw: 22, knee: 35, swing: 12, out: 51, twist: -20, elbow: 27, wrist: 9, shrug: -6 },
    R: { footX: 0.02, footY: 0.0015, footZ: -0.73, footPitch: -12, footYaw: -30, knee: -10, swing: -34, out: 56, elbow: 20, fist: 6, wrist: -6, shrug: 8 },
  }, { hipY: -0.59, hipZ: 0.065, hipRoll: 5, headPitch: -36, headYaw: -18, headRoll: 2, R: { swing: -72, out: 74, elbow: 8, wrist: -20 } }) },
]

/** Ways along a rail on both soles. She takes them in turn with running along it. */
export const RAIL_SLIDES: readonly Pose[] = [
  // Side on like a surfer, her feet wide apart, one arm out ahead and the other bent before her chest.
  pose({
    hipX: 0.062, hipY: -0.132, hipZ: -0.002, hipPitch: 3, hipYaw: 86, hipRoll: 1, spinePitch: 21, spineYaw: -12, spineRoll: 4, headPitch: 28, headYaw: -13, headRoll: -1,
    L: { swing: 77, out: 29, twist: 59, elbow: 71, wrist: 5, palm: -9, footX: -0.016, footY: -0.007, footZ: 0.191, footPitch: 15, footYaw: 94, footRoll: -1, knee: -34, kneel: 0.789 },
    R: { swing: -27, out: 83, twist: -56, elbow: 55, wrist: -2, palm: -14, footX: 0.048, footY: -0.001, footZ: -0.327, footPitch: -4, footYaw: -66, footRoll: -7, knee: 33 },
  }),
  // The same way round with her feet close together, the arm ahead of her raised.
  pose({
    hipX: 0.059, hipY: -0.138, hipZ: 0.002, hipPitch: 5, hipYaw: 75, hipRoll: 2, spinePitch: 21, spineYaw: -15, spineRoll: 5, headPitch: 28, headYaw: -15, headRoll: -3,
    L: { swing: 82, out: 19, twist: 78, elbow: 63, wrist: -16, palm: -14, shrug: 11, footX: -0.014, footY: -0.005, footZ: 0.043, footPitch: 15, footYaw: 79, footRoll: 9, knee: -31, kneel: 0.026 },
    R: { swing: 95, out: 108, twist: 72, elbow: 6, wrist: -17, palm: -9, shrug: 15, footX: 0.044, footY: -0.001, footZ: -0.168, footPitch: -2, footYaw: -60, footRoll: -2, knee: 32, kneel: 0.164 },
  }),
]

/** Rolled up small, chin on her chest and both arms around her knees. */
export const BALL = pose({
  hipY: -0.1, hipPitch: 56, spinePitch: 42, headPitch: 34,
  both: { footX: 0.12, footY: 0.27, footZ: -0.02, footPitch: 24, knee: -10, swing: 70, out: 51, elbow: 82, twist: 52, shrug: -4, wrist: 8, fist: 44 },
})
