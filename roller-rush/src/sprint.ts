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
const [TOUCHES, LEAVES] = [-0.23, 0.51]
const STANCE = LEAVES - TOUCHES

// One foot on the ground, from 0 where it touches down to 1 where it leaves.
const heel = path([[0, 7], [0.3, 1], [0.55, 6], [1, 54]], -10, 150)
// The same foot through the air, until it touches down again: the heel comes up behind her, the knee drives forward, and the foot reaches out and comes back to meet the ground.
const swing = {
  footZ: path([[0, LEAVES], [0.13, 0.63], [0.3, 0.44], [0.46, 0.1], [0.62, -0.28], [0.78, -0.52], [0.91, -0.44], [1, TOUCHES]], 1.6, 2.6),
  footY: path([[0, 0], [0.13, 0.17], [0.3, 0.43], [0.44, 0.5], [0.6, 0.4], [0.78, 0.23], [0.92, 0.07], [1, 0]], 1.1, -0.7),
  footPitch: path([[0, 54], [0.13, 82], [0.3, 100], [0.46, 78], [0.62, 32], [0.78, -2], [0.91, 0], [1, 7]], 240, 40),
  footX: path([[0, 0.05], [0.25, 0.1], [0.5, 0.1], [0.8, 0.07], [1, 0.05]], 0.1, -0.05),
}

/** Steps per second at a speed in metres per second. Much faster than a sprinter she takes longer bounds, not more steps. */
export function cadence(speed: number): number {
  return 2.9 + 2.3 * (1 - Math.exp(-speed / 9))
}

/** Share of a stride, which is two steps, for which a foot is on the ground. In that time she goes exactly as far as the foot does below her. */
export function contact(speed: number): number {
  return Math.min(0.46, STANCE * cadence(speed) / (2 * Math.max(speed, 0.5)))
}

/** One leg, `at` of its way through a stride that begins where its foot touches down. */
function leg(at: number, held: number, high: number): { footX: number; footY: number; footZ: number; footPitch: number } {
  const q = at - Math.floor(at)
  if (q < held) {
    const u = q / held
    return { footX: 0.05, footY: 0, footZ: TOUCHES + STANCE * u, footPitch: heel(u) }
  }
  const w = (q - held) / (1 - held)
  return { footX: swing.footX(w), footY: Math.max(0, swing.footY(w)) * high, footZ: swing.footZ(w), footPitch: swing.footPitch(w) }
}

/**
 * Running, `phase` strides after her right foot touched down, at a speed in metres per second. Everything about the feet follows from the speed, so that they grip the ground.
 * `effort` is 0 for an easy run and 1 for a sprint.
 */
export function sprint(phase: number, speed: number, effort: number): Pose {
  const held = contact(speed), high = 0.72 + 0.28 * effort, right = leg(phase, held, high), left = leg(phase + 0.5, held, high)
  // Everything above follows the push of a foot, which is at its strongest just before it leaves.
  const beat = (phase - held) * Math.PI * 2, twist = Math.cos(beat), over = Math.cos((phase - held / 2) * Math.PI * 2)
  // Down on every foot and up in between, a little late, because the knee gives first.
  const sink = Math.cos((phase - held * 0.62) * Math.PI * 4)
  const arm = (side: 1 | -1): { swing: number; out: number; elbow: number; twist: number; wrist: number; fist: number; shrug: number } => {
    const forward = side * twist, late = side * Math.cos(beat - 0.35)
    return { swing: -12 + (45 + 12 * effort) * forward, out: 25 - 7 * forward, elbow: 88 + 16 * late, twist: 8 + 16 * forward, wrist: -6 * late, fist: 34, shrug: 4 }
  }
  const lean = 11 + 13 * effort
  return pose({
    hipX: 0.014 * over, hipY: -0.05 - 0.03 * sink, hipZ: 0.01, hipPitch: lean, hipYaw: -(9 + 3 * effort) * twist, hipRoll: 4.5 * over,
    spinePitch: 7 + 7 * effort, spineYaw: (22 + 6 * effort) * twist, spineRoll: -5 * over, headPitch: -(lean + 7 + 7 * effort) * 0.8, headYaw: -9 * twist,
    R: { ...right, footYaw: 5, knee: 4, ...arm(1) }, L: { ...left, footYaw: 5, knee: 4, ...arm(-1) },
  })
}

/** Much faster than anybody can run she leaves the arms behind her, as in the old ninja films. */
const TRAILING = { spinePitch: 26, headPitch: -40, swing: -74, out: 26, elbow: 12, twist: -10, wrist: -24, fist: 6, shrug: 6 }
const TRAILS = { from: 22, until: 28 }

/** Her arms at a speed: they drive her on, or trail behind her. `flutter` is any time in seconds. */
export function trail(out: Pose, speed: number, flutter: number): Pose {
  const share = smooth(TRAILS.from, TRAILS.until, speed)
  if (share === 0) return out
  const { spinePitch, headPitch, swing, out: spread, elbow, twist, wrist, fist, shrug } = TRAILING, shake = 2.5 * Math.sin(flutter * 19)
  const arm = { swing: swing + shake, out: spread, elbow, twist, wrist: wrist - 2 * shake, fist, shrug }
  // Without the arms her shoulders have nothing to answer.
  const { footXL, footYL, footZL, footPitchL, footYawL, kneeL, footXR, footYR, footZR, footPitchR, footYawR, kneeR, hipX, hipY, hipZ, hipPitch, hipYaw, hipRoll } = out
  return mix(out, pose({
    hipX, hipY: hipY - 0.03, hipZ, hipPitch: hipPitch + 4, hipYaw: hipYaw * 0.6, hipRoll, spinePitch, spineYaw: out.spineYaw * 0.3, headPitch,
    L: { footX: footXL, footY: footYL, footZ: footZL, footPitch: footPitchL, footYaw: footYawL, knee: kneeL, ...arm }, R: { footX: footXR, footY: footYR, footZ: footZR, footPitch: footPitchR, footYaw: footYawR, knee: kneeR, ...arm },
  }), share)
}
