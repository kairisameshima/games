import { mix, pose, smooth, type Pose } from './moves.ts'

type Key = readonly [at: number, value: number]

/** Cubic through unevenly spaced keys, with a given slope at both ends. */
function path(keys: readonly Key[], first: number, last: number): (at: number) => number {
  const end = keys.length - 1
  const slopes = keys.map((_, i) => i === 0 ? first : i === end ? last : (keys[i + 1][1] - keys[i - 1][1]) / (keys[i + 1][0] - keys[i - 1][0]))
  return at => {
    let i = end - 1
    while (i > 0 && keys[i][0] > at) i--
    const [t0, v0] = keys[i], [t1, v1] = keys[i + 1], span = t1 - t0, u = (at - t0) / span, u2 = u * u, u3 = u2 * u
    return (2 * u3 - 3 * u2 + 1) * v0 + (u3 - 2 * u2 + u) * slopes[i] * span + (3 * u2 - 2 * u3) * v1 + (u3 - u2) * slopes[i + 1] * span
  }
}

/** Where a foot touches down ahead of her, and where it leaves the ground behind her, in metres. */
const [TOUCHES, LEAVES] = [-0.24, 0.56]
const STANCE = LEAVES - TOUCHES

// One foot on the ground, from 0 where it touches down to 1 where it leaves.
const heel = path([[0, 7], [0.3, 1], [0.55, 6], [1, 54]], -10, 150)
// The same foot through the air, until it touches down again: the heel comes up behind her, the knee drives forward, and the foot reaches out and comes back to meet the ground.
const swing = {
  footZ: path([[0, LEAVES], [0.1, 0.78], [0.22, 0.77], [0.34, 0.585], [0.46, 0.38], [0.57, 0.055], [0.68, -0.33], [0.78, -0.56], [0.88, -0.535], [0.95, -0.38], [1, TOUCHES]], 3, 3),
  footY: path([[0, 0], [0.1, 0.225], [0.22, 0.48], [0.34, 0.515], [0.46, 0.39], [0.57, 0.245], [0.68, 0.285], [0.78, 0.27], [0.88, 0.17], [0.95, 0.07], [1, 0]], 1.8, -1.6),
  footPitch: path([[0, 54], [0.1, 79], [0.22, 105], [0.34, 107], [0.46, 85], [0.57, 44], [0.68, 2], [0.78, -23], [0.88, -22], [0.95, -7], [1, 7]], 260, 280),
  footX: path([[0, 0.05], [0.25, 0.075], [0.5, 0.08], [0.8, 0.065], [1, 0.05]], 0.1, -0.05),
}

/** How much of the turn of her hips her knees do not follow. */
const KNEES_STAY = 0.8

/** Steps per second at a speed in metres per second. Much faster than a sprinter she takes longer bounds, not more steps. */
export function cadence(speed: number): number {
  return 2.9 + 2.3 * (1 - Math.exp(-speed / 9))
}

/** Share of a stride, which is two steps, for which a foot is on the ground. In that time she goes exactly as far as the foot does below her. */
export function contact(speed: number): number {
  return Math.min(0.46, STANCE * cadence(speed) / (2 * Math.max(speed, 0.5)))
}

/** One leg, `at` of its way through a stride that begins where its foot touches down. `low` is the share by which it lifts its foot less than in a sprint. */
function leg(at: number, held: number, low: number): { footX: number; footY: number; footZ: number; footPitch: number } {
  const q = at - Math.floor(at)
  if (q < held) {
    const u = q / held
    return { footX: 0.05, footY: 0, footZ: TOUCHES + STANCE * u, footPitch: heel(u) }
  }
  const w = (q - held) / (1 - held)
  return { footX: swing.footX(w), footY: Math.max(0, swing.footY(w)) * (1 - low * Math.sin(Math.PI * w)), footZ: swing.footZ(w), footPitch: swing.footPitch(w) }
}

/**
 * Running, `phase` strides after her right foot touched down, at a speed in metres per second. Everything about the feet follows from the speed, so that they grip the ground.
 * `effort` is 0 for an easy run and 1 for a sprint.
 */
export function sprint(phase: number, speed: number, effort: number): Pose {
  const held = contact(speed), low = 0.28 * (1 - effort), right = leg(phase, held, low), left = leg(phase + 0.5, held, low)
  // Everything above follows the push of a foot, which is at its strongest just before it leaves.
  const beat = (phase - held) * Math.PI * 2, twist = Math.cos(beat), over = Math.cos((phase - held / 2) * Math.PI * 2)
  // Down on every foot and up in between, a little late, because the knee gives first.
  const sink = Math.cos((phase - held * 0.62) * Math.PI * 4)
  const arm = (side: 1 | -1): { swing: number; out: number; elbow: number; twist: number; wrist: number; fist: number; shrug: number } => {
    // Her hands pass on the outside of her hips, clear of a skirt, and come in toward the middle only in front of her.
    const forward = side * twist, late = side * Math.cos(beat - 0.35)
    return { swing: -12 + (45 + 12 * effort) * forward, out: 25 - 7 * forward, elbow: 88 + 16 * late, twist: -12 + 18 * forward + 18 * forward ** 2, wrist: -6 * late, fist: 34, shrug: 4 }
  }
  // Her hips turn with the legs, and her knees point ahead all the same.
  const lean = 11 + 13 * effort, hipYaw = -(9 + 3 * effort) * twist, knee = (side: 1 | -1): number => side * KNEES_STAY * hipYaw
  return pose({
    hipX: 0.014 * over, hipY: -0.045 + 0.02 * effort - 0.025 * sink, hipZ: 0.01, hipPitch: lean, hipYaw, hipRoll: 4.2 * over,
    // Shoulders that turn about a spine leaning forward tip over to the side, the more the further it leans. Most of that is taken back, or head and torso would rock with every step.
    spinePitch: 7 + 7 * effort, spineYaw: 22.5 * twist, spineRoll: 0.25 * lean * twist - 3 * over, headPitch: -(lean + 7 + 7 * effort) * 0.8, headYaw: -12 * twist, headRoll: -1.4 * twist - 1.6 * over,
    R: { ...right, footYaw: 5, knee: knee(1), ...arm(1) }, L: { ...left, footYaw: 5, knee: knee(-1), ...arm(-1) },
  })
}

/** Much faster than anybody can run she leaves the arms behind her, as in the old ninja films. */
const TRAILING = { spinePitch: 24, headPitch: -44, swing: -38, out: 11, elbow: 5, twist: -10, wrist: -8, fist: 4, shrug: 4 }
const TRAILS = { from: 22, until: 28 }
const TURNS = 0.6

/** Her arms at a speed: they drive her on, or trail behind her. `flutter` is any time in seconds. */
export function trail(out: Pose, speed: number, flutter: number): Pose {
  const share = smooth(TRAILS.from, TRAILS.until, speed)
  if (share === 0) return out
  const { spinePitch, headPitch, swing, out: spread, elbow, twist, wrist, fist, shrug } = TRAILING, shake = 2.5 * Math.sin(flutter * 19)
  const arm = { swing: swing + shake, out: spread, elbow, twist, wrist: wrist - 2 * shake, fist, shrug }
  // Without the arms her shoulders have nothing to answer, and her hips turn less.
  const { footXL, footYL, footZL, footPitchL, footYawL, kneeL, footXR, footYR, footZR, footPitchR, footYawR, kneeR, hipX, hipY, hipZ, hipPitch, hipYaw, hipRoll } = out
  return mix(out, pose({
    hipX, hipY: hipY - 0.01, hipZ, hipPitch: hipPitch + 4, hipYaw: hipYaw * TURNS, hipRoll, spinePitch, spineYaw: out.spineYaw * 0.3, headPitch,
    L: { footX: footXL, footY: footYL, footZ: footZL, footPitch: footPitchL, footYaw: footYawL, knee: kneeL * TURNS, ...arm }, R: { footX: footXR, footY: footYR, footZ: footZR, footPitch: footPitchR, footYaw: footYawR, knee: kneeR * TURNS, ...arm },
  }), share)
}
