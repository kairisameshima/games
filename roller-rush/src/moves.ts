import { clamp } from './course.ts'
import { evenly, through, type Key } from './curve.ts'
import type { Stage } from './run.ts'
import type { Take } from './take.ts'
import { TAKES } from './takes.ts'

// Angles are in degrees and distances in metres. `Out` values point away from the body on both sides.
const BODY = ['hipX', 'hipY', 'hipZ', 'hipPitch', 'hipYaw', 'hipRoll', 'spinePitch', 'spineYaw', 'spineRoll', 'headPitch', 'headYaw', 'headRoll', 'brace', 'hug', 'fold'] as const
const LIMBS = ['swing', 'out', 'twist', 'elbow', 'wrist', 'palm', 'fist', 'shrug', 'footX', 'footY', 'footZ', 'footPitch', 'footYaw', 'footRoll', 'knee', 'hoist', 'kneel'] as const
type Limb = (typeof LIMBS)[number]
export type Channel = (typeof BODY)[number] | `${Limb}${'L' | 'R'}`
export type Pose = Record<Channel, number>
export const CHANNELS = [...BODY, ...LIMBS.flatMap(limb => [`${limb}L`, `${limb}R`] as const)] as readonly Channel[]
const LEGS = CHANNELS.filter(channel => /^(foot|knee|hoist)/.test(channel))
const HIPS = CHANNELS.filter(channel => channel.startsWith('hip'))
/** Untracked controls: a hoist leads a skate behind the head (+1) or ahead (-1), kneeling turns a knee to the ground with the foot behind it (0 to 2), a brace puts weight on the left (-1) or right (+1) palm, and a hug or a fold lets crossed arms rest on her top, however thick that is (1, or -1 if the right one is outside). */
export const TRACKS = CHANNELS.filter(channel => channel !== 'hoistL' && channel !== 'hoistR' && channel !== 'kneelL' && channel !== 'kneelR' && channel !== 'brace' && channel !== 'hug' && channel !== 'fold')

type Values = Partial<Record<(typeof BODY)[number], number>> & { L?: Partial<Record<Limb, number>>; R?: Partial<Record<Limb, number>>; both?: Partial<Record<Limb, number>> }

export const STAND: Pose = Object.fromEntries(CHANNELS.map(channel => [channel, 0])) as Pose

export function pose(values: Values, base: Pose = STAND): Pose {
  const out = { ...base }
  for (const channel of BODY) out[channel] = values[channel] ?? out[channel]
  for (const limb of LIMBS) {
    for (const side of ['L', 'R'] as const) out[`${limb}${side}`] = values[side]?.[limb] ?? values.both?.[limb] ?? out[`${limb}${side}`]
  }
  return out
}

export function mix(a: Pose, b: Pose, t: number): Pose {
  const out = { ...a }
  for (const channel of CHANNELS) out[channel] += (b[channel] - a[channel]) * t
  return out
}

/** Swaps left and right, so every asymmetric pose is authored once. */
export function mirror(source: Pose): Pose {
  const out = { ...source }
  for (const channel of ['hipX', 'hipYaw', 'hipRoll', 'spineYaw', 'spineRoll', 'headYaw', 'headRoll', 'brace', 'hug', 'fold'] as const) out[channel] = -source[channel]
  for (const limb of LIMBS) {
    out[`${limb}L`] = source[`${limb}R`]
    out[`${limb}R`] = source[`${limb}L`]
  }
  return out
}

export function smooth(low: number, high: number, x: number): number {
  const t = clamp((x - low) / (high - low))
  return t * t * (3 - 2 * t)
}

/** Periodic cubic through unevenly spaced keys. Time runs 0..1. */
function loop(keys: readonly Key[]): (time: number) => number {
  const count = keys.length
  const key = (i: number): Key => {
    const turns = Math.floor(i / count)
    const [t, v] = keys[i - turns * count]
    return [t + turns, v]
  }
  const slopes = keys.map((_, i) => {
    const [a, b] = [key(i - 1), key(i + 1)]
    return (b[1] - a[1]) / (b[0] - a[0])
  })
  return time => {
    const t = time - Math.floor(time)
    let i = count - 1
    while (i >= 0 && keys[i][0] > t) i--
    const [t0, v0] = key(i), [t1, v1] = key(i + 1)
    const span = t1 - t0
    const u = (t - t0) / span
    const m0 = slopes[(i + count) % count] * span, m1 = slopes[(i + 1) % count] * span
    const u2 = u * u, u3 = u2 * u
    return (2 * u3 - 3 * u2 + 1) * v0 + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * v1 + (u3 - u2) * m1
  }
}

// One leg through a stride. 0 sets the skate down, the push peaks near 0.55, then the heel swings through behind.
const leg = {
  footX: loop([[0, 0.03], [0.12, 0.05], [0.3, 0.1], [0.42, 0.21], [0.52, 0.39], [0.6, 0.53], [0.68, 0.575], [0.77, 0.4], [0.87, 0.13], [0.95, 0.03]]),
  footY: loop([[0, 0], [0.12, 0], [0.3, 0], [0.42, 0], [0.52, 0], [0.6, 0.004], [0.68, 0.055], [0.77, 0.14], [0.87, 0.135], [0.95, 0.042]]),
  footZ: loop([[0, -0.13], [0.12, -0.1], [0.3, -0.03], [0.42, 0.03], [0.52, 0.12], [0.6, 0.22], [0.68, 0.34], [0.77, 0.43], [0.87, 0.26], [0.95, 0]]),
  footPitch: loop([[0, -3], [0.12, 0], [0.42, 0], [0.52, 0], [0.6, 5], [0.68, 20], [0.77, 40], [0.87, 28], [0.95, 2]]),
  footYaw: loop([[0, 3], [0.15, 4], [0.3, 9], [0.42, 20], [0.52, 31], [0.62, 36], [0.77, 22], [0.9, 7]]),
}
// The arm on the same side as the pushing leg drives forward.
const arm = {
  swing: loop([[0, -36], [0.14, -30], [0.3, -4], [0.46, 32], [0.58, 44], [0.7, 34], [0.86, -12]]),
  out: loop([[0, 27], [0.14, 25], [0.32, 15], [0.5, 7], [0.62, 8], [0.8, 16]]),
  elbow: loop([[0, 26], [0.16, 30], [0.36, 52], [0.54, 84], [0.66, 86], [0.84, 44]]),
  wrist: loop([[0, 12], [0.25, -8], [0.55, 6], [0.8, -10]]),
  // Fingers open on the way back and close as the arm drives through.
  fist: loop([[0, 16], [0.2, 14], [0.45, 34], [0.6, 46], [0.85, 26]]),
}
const body = {
  hipX: loop([[0, -0.016], [0.12, 0.07], [0.27, 0.112], [0.42, 0.072], [0.5, 0.016], [0.62, -0.07], [0.77, -0.112], [0.92, -0.072]]),
  hipRoll: loop([[0, -5], [0.15, -8], [0.32, -2], [0.5, 5], [0.65, 8], [0.82, 2]]),
  hipYaw: loop([[0, 9], [0.1, 12], [0.3, 3], [0.5, -9], [0.6, -12], [0.8, -3]]),
  // From 0, sunk into the knee that takes her weight, to 1, risen in the glide.
  rise: loop([[0, 0.3], [0.1, 0], [0.32, 1], [0.42, 0.78], [0.5, 0.3], [0.6, 0], [0.82, 1], [0.92, 0.78]]),
}

/** Small corrections that never quite repeat, so a held pose stays alive. `amount` 1 is a hard balance. */
export function waver(out: Pose, time: number, amount: number): Pose {
  const wobble = Math.sin(time * 7.1) * 0.6 + Math.sin(time * 11.3 + 1) * 0.4
  const drift = Math.sin(time * 4.3 + 2) * 0.7 + Math.sin(time * 9.7) * 0.3
  out.spineRoll += wobble * 5 * amount
  out.hipX += drift * 0.018 * amount
  out.outL += wobble * 13 * amount
  out.outR -= wobble * 13 * amount
  out.swingL += drift * 9 * amount
  out.swingR -= drift * 9 * amount
  out.headRoll -= wobble * 4 * amount
  return out
}

/** Seconds in which her legs get to where a slide has them, and her hips between them. The legs go first, or a knee would have to swing through under her. */
const SINKS = { legs: 0.09, hips: 0.125 }
/** Seconds from one end of a held slide to the other. */
const ROCKS = 0.62
/** Down into a slide from `base`, `since` seconds after she began. It goes on from `low` to `far` and back for as long as it lasts. */
export function slideInto(base: Pose, low: Pose, far: Pose, crouch: number, since: number): Pose {
  const all = smooth(0.05, 0.9, crouch)
  if (all === 0) return base
  const out = mix(base, mix(low, far, 0.5 - 0.5 * Math.cos(Math.PI * Math.max(0, since - SINKS.hips) / ROCKS)), all)
  // A lunge comes in around the hand that carries it, all at once.
  if (low.brace || since >= SINKS.hips) return out
  const legs = Math.min(1, smooth(0, SINKS.legs, since) / all), hips = Math.min(1, smooth(0, SINKS.hips, since) / all)
  for (const channel of LEGS) out[channel] = base[channel] + (out[channel] - base[channel]) * legs
  for (const channel of HIPS) out[channel] = base[channel] + (out[channel] - base[channel]) * hips
  return out
}

/** Seconds for a push with each leg. A lazy cruise leaves time to glide on every skate. */
export function strideTime(drive: number): number {
  return 1.5 - 0.54 * drive
}

/** `phase` 0.55 is the peak of the right push. `drive` is effort, 0 for a lazy cruise and 1 for a sprint. */
export function stride(phase: number, drive: number): Pose {
  const right = phase, left = phase + 0.5
  const push = 0.92 + 0.08 * drive, lift = 0.6 + 0.4 * drive
  const limb = (q: number, twistPhase: number): Partial<Record<Limb, number>> => ({
    footX: 0.06 + (leg.footX(q) - 0.06) * push, footY: leg.footY(q) * lift, footZ: leg.footZ(q) * push, footPitch: leg.footPitch(q), footYaw: leg.footYaw(q), knee: 6,
    swing: arm.swing(q) * (0.6 + 0.52 * drive), out: arm.out(q) + 5 * (1 - drive), elbow: arm.elbow(q - 0.03) * (0.6 + 0.4 * drive), wrist: arm.wrist(q - 0.08), palm: 12, fist: arm.fist(q - 0.04),
    twist: 10 * Math.sin((twistPhase - 0.2) * Math.PI * 2) - 8,
  })
  const lean = 8 + 12 * drive
  const yaw = body.hipYaw(phase)
  return pose({
    hipX: body.hipX(phase), hipY: -0.135 - 0.11 * drive + (0.06 + 0.035 * drive) * body.rise(phase), hipZ: 0.03, hipPitch: lean, hipYaw: yaw, hipRoll: body.hipRoll(phase),
    // The ribcage answers the pelvis a beat later. In a sprint that keeps the shoulders level, in a cruise they settle over the gliding skate.
    spinePitch: 10 + 10 * drive - 2.5 * Math.cos(phase * Math.PI * 4 - 0.8), spineYaw: -2.25 * body.hipYaw(phase - 0.045), spineRoll: -(0.3 + 0.55 * drive) * body.hipRoll(phase - 0.04),
    headPitch: -14 - 17 * drive, headYaw: 1.2 * body.hipYaw(phase - 0.05), headRoll: -(0.55 - 0.3 * drive) * body.hipRoll(phase - 0.08),
    L: limb(left, left), R: limb(right, right),
  })
}

/** Weight on the right skate, right hand on the hip, left skate loose in front. */
export const IDLE = pose({
  hipX: 0.04, hipY: -0.03, hipPitch: 1, hipYaw: 7, hipRoll: 5.5, spinePitch: -3, spineYaw: -5, spineRoll: -7.5, headPitch: -1, headRoll: 5, headYaw: -3,
  L: { footX: 0.17, footZ: -0.13, footYaw: 22, knee: 12, swing: 3, out: 13, elbow: 20, twist: 10, wrist: 8, palm: 18, fist: 34 },
  R: { footX: 0.055, footZ: 0.03, footYaw: 8, knee: 4, swing: -14, out: 46, elbow: 78, twist: 74, wrist: -30, palm: -30, fist: 22 },
})

/** How far her clothes hold arms ahead that hug her in either way: 0 in a usual top, 1 in a thick one. */
export type Room = { hug: number; fold: number }
/** What brings crossed arms from resting on a usual top to resting on a thick one, in an arc around both shoulders. The left one is outside. */
const REACHED = {
  L: { swing: 16, out: 2, twist: 10, elbow: -28, wrist: 8, palm: -8 },
  R: { swing: 12, out: 1, twist: 4, elbow: -27, wrist: 12, palm: -11 },
}
const REACHES = ['swing', 'out', 'twist', 'elbow', 'wrist', 'palm'] as const
/** Her pose with the arms that hug her as far ahead as her clothes need them. */
export function hugging(shown: Pose, { hug, fold }: Room): Pose {
  const out = { ...shown }, share = Math.abs(shown.hug) * hug + Math.abs(shown.fold) * fold, mirrored = shown.hug + shown.fold < 0
  for (const side of ['L', 'R'] as const) {
    const reached = REACHED[(side === 'L') === mirrored ? 'R' : 'L']
    for (const limb of REACHES) out[`${limb}${side}`] += reached[limb] * share
  }
  return out
}
/** Arms crossed at the wrists, the left one outside, resting on her chest. */
export const CROSSED_ARMS = {
  hug: 1,
  L: { swing: 63, out: 8, twist: 57, elbow: 103, wrist: 28, palm: 1, shrug: -3, fist: 30 },
  R: { swing: 69, out: 14, twist: 66, elbow: 122, wrist: -10, palm: -2, shrug: 1, fist: 30 },
}

/** Arms folded across her chest in the same way, lower and away from her face. */
export const FOLDED_ARMS = {
  fold: 1,
  L: { swing: 54, out: 16, twist: 66, elbow: 92, wrist: 27, palm: 9, shrug: -2, fist: 30 },
  R: { swing: 68, out: 20, twist: 76, elbow: 109, wrist: -4, palm: -28, shrug: -3, fist: 30 },
}

/** Pulled in tight on one skate, for the turn in which she changes clothes. */
export const TWIRL = pose({
  fold: 1, hipY: -0.01, hipPitch: 2, spinePitch: -4, headPitch: -4,
  L: { footX: 0.05, footY: 0.2, footZ: 0.1, footPitch: 38, footYaw: 24, knee: 30, ...FOLDED_ARMS.L },
  R: { footX: 0.03, footZ: -0.01, footYaw: 6, knee: 6, ...FOLDED_ARMS.R },
})

/** Both skates down, weight low, arms open. Used while a hard turn is on. */
export const CARVE_RIGHT = pose({
  hipX: 0.02, hipY: -0.21, hipPitch: 20, hipYaw: -12, spinePitch: 16, spineYaw: -10, spineRoll: 7, headPitch: -24, headYaw: -4, headRoll: 8,
  L: { footX: 0.24, footZ: 0.13, footYaw: -3, swing: 34, out: 46, elbow: 40, twist: -14, fist: 14, palm: 6, wrist: -14, knee: 4 },
  R: { footX: 0.08, footZ: -0.15, footYaw: 5, swing: -26, out: 38, elbow: 32, twist: -10, fist: 14, palm: 4, wrist: -10, knee: 10 },
})

export const LAUNCH = pose({
  hipY: 0.0, hipPitch: 3, spinePitch: -7, headPitch: -6,
  L: { footX: 0.09, footZ: 0.12, footY: 0.02, footPitch: 34, swing: 112, out: 30, elbow: 52, fist: 30 },
  R: { footX: 0.09, footZ: -0.02, footY: 0.05, footPitch: 26, swing: 124, out: 26, elbow: 44, fist: 30 },
})

/** Apex shapes, one per jump, so repeated jumps never look stamped. */
export const APEX: readonly Pose[] = [
  // Stag: one knee high and out to the side with that skate tucked in, the other leg long behind her.
  pose({
    hipY: 0.03, hipPitch: 16, hipYaw: -8, hipRoll: -4, spinePitch: 6, spineYaw: 14, spineRoll: 6, headPitch: -12,
    L: { footX: 0.2, footY: 0.3, footZ: 0.5, footPitch: 62, footYaw: 14, knee: 10, swing: 34, out: 136, elbow: 10, fist: 6, wrist: -12, shrug: 10 },
    R: { footX: 0.22, footY: 0.46, footZ: -0.08, footPitch: 20, footYaw: 26, knee: 55, swing: -16, out: 72, elbow: 12, fist: 6, wrist: -18 },
  }),
  // Tuck jump, after a trainer: both knees up to her chest, arms straight ahead. Turned aside, or her own back would hide it.
  aside(pose({
    hipPitch: -10, hipYaw: 2, hipRoll: -1, spinePitch: 47, spineYaw: -8, spineRoll: 2, headPitch: -19, headYaw: 8, headRoll: 5,
    L: { swing: 98, out: 19, twist: 46, elbow: 24, fist: 10, footX: 0.066, footY: 0.462, footZ: -0.375, footPitch: -2, footYaw: 11, footRoll: 8, knee: 16, kneel: 0.006 },
    R: { swing: 101, out: 8, twist: 53, elbow: 25, fist: 10, footX: 0.036, footY: 0.456, footZ: -0.378, footPitch: 4, footYaw: 11, footRoll: 6, knee: 3, kneel: 0.002 },
  }), 35),
  // Star jump, after a trainer: legs straight and wide apart, arms up and out in the same way.
  pose({
    hipPitch: 7, hipYaw: -2, hipRoll: -3, spinePitch: 1, spineYaw: 3, spineRoll: 5, headPitch: 5, headYaw: -1, headRoll: 1,
    L: { swing: -4, out: 129, twist: -73, elbow: 23, fist: 4, footX: 0.478, footY: 0.09, footZ: 0.113, footPitch: 17, footYaw: 27, footRoll: 7, knee: -15, kneel: 0.179 },
    R: { swing: -7, out: 126, twist: -87, elbow: 20, fist: 4, footX: 0.458, footY: 0.075, footZ: 0.083, footPitch: 14, footYaw: 39, footRoll: 11, knee: -21, kneel: 0.096 },
  }),
]

/** Ways to sail down after the turn of a double jump, one per jump: arms swept back like wings, leaning out over one side, or crouched with her hands ahead like a cat. She is always on her way into one of them or out of it. */
export const SAILING: readonly Pose[] = [
  pose({
    hipY: 0.01, hipPitch: 20, hipYaw: 6, spinePitch: 2, headPitch: 14,
    L: { footX: 0.1, footY: 0.2, footZ: -0.1, footPitch: 12, knee: 6, swing: -40, out: 52, elbow: 6, fist: 4, wrist: -24, shrug: 6 },
    R: { footX: 0.12, footY: 0.42, footZ: 0.3, footPitch: 52, knee: 8, swing: -52, out: 46, elbow: 8, fist: 4, wrist: -24, shrug: 6 },
  }),
  pose({
    hipY: 0.01, hipPitch: 12, hipYaw: -16, hipRoll: -14, spinePitch: 8, spineYaw: 22, spineRoll: -16, headPitch: 10, headRoll: 12,
    L: { footX: 0.16, footY: 0.34, footZ: 0.1, footPitch: 30, knee: 14, swing: 34, out: 12, elbow: 74, fist: 30, wrist: -6 },
    R: { footX: 0.26, footY: 0.16, footZ: -0.06, footPitch: 6, footYaw: 16, knee: 16, swing: 14, out: 126, elbow: 12, fist: 6, wrist: -18, shrug: 12 },
  }),
  pose({
    hipY: 0.03, hipPitch: 34, spinePitch: 20, headPitch: -12,
    L: { footX: 0.3, footY: 0.36, footZ: 0.06, footPitch: 26, footYaw: 24, knee: 36, swing: 58, out: 30, elbow: 40, fist: 4, wrist: -24 },
    R: { footX: 0.3, footY: 0.32, footZ: -0.04, footPitch: 20, footYaw: 24, knee: 36, swing: 46, out: 36, elbow: 34, fist: 4, wrist: -24 },
  }),
]

export const REACH = pose({
  hipY: -0.1, hipPitch: 14, hipYaw: -6, hipRoll: 3, spinePitch: 13, spineYaw: 10, spineRoll: -4, headPitch: 4,
  L: { footX: 0.12, footY: 0.0, footZ: -0.19, footPitch: -6, footYaw: 5, knee: 8, swing: 12, out: 70, elbow: 34, fist: 18, wrist: -16, shrug: 6 },
  R: { footX: 0.14, footY: 0.05, footZ: 0.13, footPitch: 12, footYaw: 14, knee: 14, swing: -30, out: 46, elbow: 40, fist: 20, wrist: -14, shrug: 3 },
})

export const LAND = pose({
  hipY: -0.4, hipZ: 0.09, hipPitch: 38, spinePitch: 20, headPitch: -40,
  L: { footX: 0.15, footZ: -0.14, footYaw: 8, knee: 18, swing: 16, out: 50, elbow: 50, fist: 34, wrist: -12 },
  R: { footX: 0.15, footZ: 0.09, footYaw: 10, knee: 20, swing: -34, out: 44, elbow: 44, fist: 34, wrist: -12 },
})

/** Low on her skates with both arms swung back, on her way up a huge ramp. */
export const WIND_UP = pose({ hipPitch: 44, spinePitch: 26, headPitch: -52, both: { swing: -62, out: 24, elbow: 12, fist: 40 } }, LAND)

/** Tight ball for the somersaults, both shins held from outside. */
export const TUCK = pose({
  hipY: 0.03, hipPitch: 28, spinePitch: 43, headPitch: 18,
  both: { footX: 0.107, footY: 0.518, footZ: 0.011, footPitch: 27, footYaw: 3, knee: 14, swing: 44, out: 84, elbow: 80, twist: 60, shrug: 1, palm: -16, wrist: 46, fist: 50 },
})

/** Curled up in the air with the arms thrown back, which winds her up for a flip. */
const LOAD = pose({
  hipY: -0.03, hipPitch: 24, spinePitch: 26, headPitch: -18,
  both: { footX: 0.11, footY: 0.24, footZ: -0.05, footPitch: 10, footYaw: 6, knee: 12, swing: -52, out: 24, elbow: 22, fist: 40 },
})

/** Arms thrown overhead and the chest open, which starts a backflip, and a flight off a huge ramp. */
export const THROW = pose({
  hipY: 0.04, hipPitch: -18, spinePitch: -24, headPitch: -24,
  L: { footX: 0.08, footY: 0.05, footZ: 0.2, footPitch: 50, swing: 158, out: 16, elbow: 14, fist: 10, shrug: 10 },
  R: { footX: 0.08, footY: 0.1, footZ: 0.12, footPitch: 44, swing: 158, out: 16, elbow: 14, fist: 10, shrug: 10 },
})

/** Knees together and both skates pulled up under her, right hand on the outside of the right boot, left arm thrown high. */
export const GRAB = pose({
  hipY: 0.0, hipZ: -0.015, hipPitch: 20, hipRoll: -16, spinePitch: 39, spineRoll: -31, spineYaw: -8, headPitch: -26, headYaw: 14, headRoll: 14,
  L: { footX: 0.1, footY: 0.51, footZ: 0.09, footPitch: 34, footYaw: 2, knee: 0, swing: 24, out: 128, elbow: 12, fist: 6, wrist: -20, shrug: 14 },
  R: { footX: 0.18, footY: 0.474, footZ: 0.039, footPitch: 31, footYaw: 3, knee: -5, swing: 38, out: 52, elbow: 32, twist: 52, shrug: 2, palm: -5, wrist: 12, fist: 60 },
})

/** Side-on over the rail, looking down the line. Faces the skater's right. She stands about 69 degrees off the rail, so the feet are staggered to meet it. */
export const GRIND = pose({
  hipX: 0.047, hipY: -0.034, hipZ: -0.024, hipPitch: 1, hipYaw: -117, hipRoll: 6, spinePitch: 19, spineYaw: -9, spineRoll: -1, headPitch: 29, headYaw: 7, headRoll: -5,
  L: { swing: 131, out: 117, twist: 95, elbow: 84, wrist: -32, palm: -14, fist: 8, shrug: 16, footX: 0.045, footY: 0.005, footZ: -0.096, footPitch: 34, footYaw: -95, footRoll: 8, knee: 57, kneel: 1.383 },
  R: { swing: 28, out: 36, twist: -15, elbow: 52, wrist: -33, palm: -9, fist: 8, shrug: 17, footX: 0.546, footZ: 0.209, footYaw: 95, footRoll: 13, knee: -26, kneel: 0.495 },
})

// The rail runs 1.2 rad to her left, so a skate that is `d` metres along it is 0.932 `d` to the left and 0.362 `d` ahead.
/** The back skate lies across the rail, the front one points along it, and she sits deep between them. */
const SOUL = pose({
  hipX: 0, hipY: -0.36, hipZ: 0.04, hipPitch: 20, hipYaw: 26, spinePitch: 16, spineYaw: 16, headYaw: 26, headPitch: -14,
  L: { footX: 0.296, footZ: -0.156, footYaw: 66, knee: 4, swing: 34, out: 76, elbow: 16, fist: 8, wrist: -14 },
  R: { footX: 0.17, footZ: 0.066, footYaw: 16, knee: 30, swing: -34, out: 84, elbow: 14, fist: 8, wrist: -14, shrug: 4 },
})
/** All her weight on one bent leg, sat deep into it, the other skate held low and just clear of the rail. */
const MAKIO = pose({
  hipX: -0.03, hipY: -0.464, hipZ: 0.058, hipPitch: -10, hipYaw: 39, hipRoll: 2, spinePitch: 60, spineYaw: 14, spineRoll: -19, headPitch: -24, headYaw: -22, headRoll: -3,
  L: { swing: 120, out: 23, twist: 60, elbow: 48, wrist: -16, fist: 8, shrug: 5, footX: 0.106, footY: 0.004, footZ: -0.058, footPitch: 18, footYaw: 30, footRoll: 3, knee: -21, kneel: 0.023 },
  R: { swing: 44, out: 5, twist: 24, elbow: 22, wrist: -5, palm: -4, fist: 8, footX: -0.205, footY: 0.123, footZ: -0.511, footPitch: -17, footYaw: -19, footRoll: 16, knee: 22, kneel: 0.013 },
})
/** Ankles crossed, both skates across the rail, one hand high. */
const UNITY = pose({
  hipX: 0, hipY: -0.3, hipZ: 0.07, hipPitch: 20, spinePitch: 12, spineYaw: 20, headYaw: 40, headPitch: -12,
  L: { footX: -0.13, footZ: 0.05, footYaw: 10, knee: 26, swing: 10, out: 134, elbow: 12, fist: 6, shrug: 10 },
  R: { footX: -0.13, footZ: -0.05, footYaw: 10, knee: 26, swing: -14, out: 72, elbow: 24, fist: 8, wrist: -14 },
})
/** Low over the back skate, the front leg stretched out along the rail just above it. */
const BACKSLIDE = pose({
  hipX: -0.021, hipY: -0.154, hipZ: 0.059, hipPitch: 7, hipYaw: 64, hipRoll: 5, spinePitch: 50, spineYaw: 2, spineRoll: -19, headPitch: -11, headYaw: -30, headRoll: -2,
  L: { swing: 65, out: 62, twist: 31, elbow: 12, wrist: 2, palm: 11, fist: 8, footX: 0.105, footY: 0.003, footZ: -0.075, footPitch: 3, footYaw: 67, footRoll: 7, knee: -27, kneel: 0.017 },
  R: { swing: 22, out: -10, twist: 5, elbow: 14, palm: 4, fist: 8, shrug: 9, footX: 0.117, footY: 0.321, footZ: -0.191, footPitch: 32, footYaw: -38, knee: 29, kneel: 0.332 },
})
/** Her back to where the rail leads, and her chest to whoever follows her. */
const REVERSED = pose({
  hipY: -0.24, hipPitch: 8, spinePitch: 4, spineYaw: 30, headYaw: 30, headPitch: -8,
  L: { footX: 0.25, footZ: -0.097, footYaw: 14, knee: 24, swing: 14, out: 110, elbow: 14, fist: 6, wrist: -12, shrug: 4 },
  R: { footX: 0.25, footZ: 0.097, footYaw: 14, knee: 24, swing: -20, out: 76, elbow: 22, fist: 8, wrist: -14 },
})
/** Still poses for a rail, after those that move. */
export const RAIL_POSES: readonly { name: string; pose: Pose; backward?: boolean }[] = [
  { name: 'tightrope', pose: GRIND }, { name: 'soul grind', pose: SOUL }, { name: 'makio', pose: MAKIO }, { name: 'unity', pose: UNITY }, { name: 'backslide', pose: BACKSLIDE },
  { name: 'backward grind', pose: REVERSED, backward: true },
]

/** On a wall to her right: low and wide, the right hand skims the boards behind her, the left arm leads. Her head stays closer to upright than her body. */
export const RIDE_RIGHT = pose({
  hipX: 0.03, hipY: -0.34, hipZ: 0.05, hipPitch: 24, hipYaw: 14, hipRoll: 4, spinePitch: 22, spineYaw: 16, spineRoll: 12, headPitch: -26, headYaw: -18, headRoll: -24,
  L: { footX: 0.17, footZ: -0.27, footYaw: 6, knee: 14, swing: 52, out: 58, elbow: 26, fist: 12, wrist: -14, palm: 8, shrug: 5 },
  R: { footX: 0.14, footZ: 0.25, footYaw: 14, knee: 22, swing: -34, out: 44, elbow: 12, fist: 6, wrist: -34, palm: -16 },
})

/** Going round a loop: pressed into her knees, one arm across in front and the other swept back, as skaters take a bend. */
export const LOOPING = pose({
  hipY: -0.3, hipZ: 0.07, hipPitch: 26, spinePitch: 12, headPitch: -30,
  L: { footX: 0.17, footZ: -0.13, footYaw: 8, knee: 18, swing: 46, out: -4, elbow: 64, fist: 20, wrist: 0, shrug: 2 },
  R: { footX: 0.17, footZ: 0.1, footYaw: 10, knee: 20, swing: -52, out: 46, elbow: 14, fist: 10, wrist: -10, shrug: 2 },
})

/** Shoot the duck: sitting on the left skate, right leg straight ahead and held by the shin. */
export const DUCK = pose({
  hipX: -0.035, hipY: -0.549, hipZ: 0.166, hipPitch: 14, hipYaw: 7, hipRoll: -2, spinePitch: 37, spineYaw: 14, headPitch: -36, headYaw: -12,
  L: { footX: 0.055, footZ: 0.02, footPitch: 0, footYaw: 0, knee: 21, swing: -41, out: -22, twist: 5, elbow: 89, fist: 10, wrist: -20 },
  R: { footX: 0.099, footY: 0.103, footZ: -0.689, footPitch: -21, footYaw: 4, knee: 9, swing: 35, out: 66, elbow: 60, twist: 33, shrug: 2, palm: -1, wrist: 46, fist: 44 },
})

/** Further on in that slide: lower, twisted toward the long leg, that hand still on her back. */
export const DUCK_FAR = pose({
  hipX: -0.045, hipY: -0.575, hipZ: 0.19, hipPitch: 8, hipYaw: 1, hipRoll: 10, spinePitch: 36, spineYaw: 22, spineRoll: -13, headPitch: -32, headYaw: -20, headRoll: -10,
  L: { swing: -53, out: -43, twist: -7, elbow: 98 }, R: { footY: 0.17, footZ: -0.7, swing: 52, out: 68, twist: 21, elbow: 55, wrist: 51 },
}, DUCK)

/** Legs apart and a hand on each shin, for the flip over the shoulder. */
export const STRADDLE = pose({
  hipY: 0.02, hipPitch: -1, spinePitch: 31, headPitch: -8,
  both: { footX: 0.52, footY: 0.632, footZ: -0.166, footPitch: 24, footYaw: 33, knee: 23, swing: 12, out: 79, elbow: 68, twist: 32, palm: -28, wrist: 28, fist: 40 },
})

/** Straight as a pencil with crossed arms, for the twist. */
export const PENCIL = pose({
  fold: 1, hipY: 0.03, hipPitch: -6, spinePitch: -8, headPitch: -10,
  L: { footX: 0.05, footY: 0.05, footZ: 0.04, footPitch: 52, ...FOLDED_ARMS.L },
  R: { footX: 0.05, footY: 0.05, footZ: 0.02, footPitch: 52, ...FOLDED_ARMS.R },
})

/** Stretched out long in the air with both arms wide, after a stuntman. */
export const FLYING = TAKES.superman.shape(0.3, STAND)

/** Folded flat over straight legs, a hand on each shin. */
export const PIKE = pose({
  hipY: 0.03, hipZ: 0.1, hipPitch: 25, spinePitch: 53, headPitch: 14,
  both: { footX: 0.109, footY: 0.564, footZ: -0.74, footPitch: -21, footYaw: 1, knee: 9, swing: 105, out: 16, elbow: 28, twist: 45, shrug: 1, palm: 16, wrist: 11, fist: 30 },
})

/** Stretched from head to toe with the chest open, arms straight out. */
export const LAYOUT = pose({
  hipY: 0.04, hipPitch: -14, spinePitch: -20, headPitch: -18,
  both: { footX: 0.05, footY: 0.05, footZ: 0.18, footPitch: 62, knee: 2, swing: -8, out: 96, elbow: 4, fist: 6, wrist: -8, shrug: 4 },
})

/** A split leap at its widest, after a dancer: one leg long ahead, the other long behind her, both arms round over her head. */
export const SPLIT = TAKES.splitleap.shape(0.42, STAND)

/** Lying on her back in the air with everything spread out. */
export const SPREAD = pose({
  hipY: 0.03, hipPitch: -4, spinePitch: 6, headPitch: 18,
  L: { footX: 0.34, footY: 0.2, footZ: -0.22, footPitch: 20, footYaw: 16, knee: 20, swing: 6, out: 104, elbow: 10, fist: 6, wrist: -10 },
  R: { footX: 0.3, footY: 0.42, footZ: -0.4, footPitch: 6, footYaw: 14, knee: 18, swing: 6, out: 104, elbow: 10, fist: 6, wrist: -10 },
})

/** Upright and narrow, ankles crossed and both arms overhead, as figure skaters do it. */
export const SPIRE = pose({
  hipY: 0.05, hipPitch: -2, spinePitch: -6, headPitch: -4,
  L: { footX: -0.03, footY: 0.06, footZ: -0.09, footPitch: 50, footYaw: 4, knee: 4, swing: 172, out: 10, elbow: 26, fist: 8, shrug: 14 },
  R: { footX: -0.03, footY: 0.08, footZ: 0.08, footPitch: 54, footYaw: 4, knee: 4, swing: 172, out: 10, elbow: 26, fist: 8, shrug: 14 },
})

/** Chest down with wide wings, one leg high behind her. In a butterfly twist the legs change places on the way. */
export const BUTTERFLY = pose({
  hipY: 0.03, hipPitch: -8, spinePitch: -22, headPitch: -26,
  L: { footX: 0.42, footY: 0.42, footZ: 0.5, footPitch: 74, footYaw: 16, knee: 8, swing: 6, out: 100, elbow: 8, fist: 6, wrist: -10, shrug: 6 },
  R: { footX: 0.34, footY: 0.1, footZ: -0.22, footPitch: 44, footYaw: 14, knee: 12, swing: 30, out: 92, elbow: 10, fist: 6, wrist: -10, shrug: 6 },
})

/** One leg kicked straight up ahead, the other long behind, arms thrown over her head. */
export const GAINER = pose({
  hipY: 0.04, hipPitch: -8, spinePitch: -18, headPitch: -22,
  L: { footX: 0.09, footY: 0.93, footZ: -0.81, footPitch: -34, knee: 12, swing: 150, out: 34, elbow: 8, fist: 6, shrug: 10 },
  R: { footX: 0.09, footY: 0.1, footZ: 0.2, footPitch: 60, knee: 4, swing: 150, out: 34, elbow: 8, fist: 6, shrug: 10 },
})

export type Trick = 'front' | 'back' | 'spin' | 'cork' | 'side' | 'twist' | 'superman' | 'misty' | 'pike' | 'layout' | 'webster' | 'flat' | 'spire' | 'butterfly' | 'gainer'
/** In the order she shows them, so that two alike never follow each other. */
export const TRICKS: readonly Trick[] = ['front', 'spin', 'side', 'back', 'webster', 'spire', 'layout', 'superman', 'pike', 'cork', 'twist', 'flat', 'misty', 'butterfly', 'gainer']
export const TRICK_NAMES: Readonly<Record<Trick, string>> = {
  front: 'Front flip!', spin: '360 grab!', side: 'Side flip!', back: 'Backflip!', superman: 'Superman roll!', cork: 'Cork 720!', twist: 'Full twist!', misty: 'Misty flip!',
  pike: 'Pike flip!', layout: 'Layout flip!', webster: 'Webster!', flat: 'Flat spin!', spire: '720 spin!', butterfly: 'Butterfly twist!', gainer: 'Gainer!',
}

/** How the whole body turns in a trick: around itself, over the hands with a stop upside down, sideways like a wheel, or half around on a rail to go on backward. */
export type Turn = 'spin' | 'plant' | 'wheel' | 'switch'
/** How the board turns below her, in whole turns: `roll` around its length, backward in a heelflip, `yaw` upright, half a turn in a shove-it, and `wrap` around her back foot. `act` is her shape at every share of that, and `take` the video in which the board flies like that. */
export type BoardSpin = { roll: number; yaw: number; wrap?: number; act: Act; take?: Take }
/** A board away from her feet. The point `at` on it is in her `hand`, or on the ground below her without one. The angles are its own, in her space. */
export type Carried = { hand?: 'L' | 'R'; at: readonly [x: number, y: number, z: number]; pitch: number; yaw: number; roll: number }
/** How she takes the board along, if it does not lie flat below her: away from her feet, or stuck to both soles wherever they are and however they are turned. By the toe edge her front hand closes around that as well. */
export type Hold = Carried | 'feet' | 'toe edge'
/** What she shows for a well-timed tap. One with a trick turns like that trick of a double jump, only faster. `hop` is how many metres she leaves curved track for it, and `down` is the hand that she puts on the road. `legs` is the share of the trick after which her legs have joined in, if that is later than the rest of her. They have the longest way, and they draw light into the air. `far` is how far she has moved on in the `pose` before she goes back, where there is no act. */
export type Style = { name: string; pose: Pose; turn?: Turn; trick?: Trick; hop?: number; boardSpin?: BoardSpin; hold?: Hold; act?: Act; down?: 'L' | 'R'; legs?: number; far?: Pose; take?: Take }
/** Her shape at every share of a trick, for one in which she winds up for the `pose` and moves on in it. Without it she holds the pose still. */
export type Act = (t: number) => Pose
/** An act that leads through these poses at these shares of the trick. */
export function acted(...keys: readonly (readonly [at: number, pose: Pose])[]): Act {
  const curves = CHANNELS.map(channel => [channel, through(keys.map(([at, pose]) => [at, pose[channel]] as const))] as const)
  return t => {
    const out = { ...STAND }
    for (const [channel, value] of curves) out[channel] = value(t)
    return out
  }
}
/** A pose that she does not stop in: `t` of the way (0..1) through a trick she is on her way from it to `far`. */
export function movedOn(shape: Pose, far: Pose | undefined, t: number): Pose {
  return far ? mix(shape, far, smooth(0.08, 0.86, t)) : shape
}
/** How much of its trick she shows, `t` of the way (0..1) through it. An act has all of her sooner, because it begins with the wind-up, and lets go of her sooner, because she has further to go back. */
export function showing({ act }: Pick<Style, 'act'>, t: number): number {
  return act ? smooth(0, 0.09, t) * (1 - smooth(0.6, 1, t)) : smooth(0, 0.2, t) * (1 - smooth(0.68, 1, t))
}
/** How much of an act her hips, back, arms and head show after a tap that was only good. The legs stop halfway, and the rest is clearly on its way. */
const LEANS_IN = 0.84
/** Her shape `t` of the way through a trick that begins and ends in `base`, with `share` of it on show, and of all of it if the tap was perfect. */
export function acting(base: Pose, shape: Pose, { act, legs = 0 }: Style, t: number, share: number, perfect = true): Pose {
  const out = mix(base, shape, share)
  if (act && !perfect) {
    const more = showing({ act }, t) * LEANS_IN
    for (const channel of CHANNELS) if (!LEGS.includes(channel)) out[channel] = base[channel] + (shape[channel] - base[channel]) * more
  }
  if (t >= legs) return out
  const late = share * smooth(0, legs, t) / smooth(0, act ? 0.09 : 0.2, t)
  for (const channel of LEGS) out[channel] = base[channel] + (shape[channel] - base[channel]) * late
  return out
}

/** Up on one skate, the other at the knee, arms in a ring over her head. */
const PIROUETTING = pose({
  hipY: 0.04, hipPitch: -2, spinePitch: -8, headPitch: -12,
  L: { footX: 0.05, footY: 0.04, footZ: 0.02, footPitch: 44, knee: 4, swing: 147, out: 2, elbow: 37, fist: 8, shrug: 12, twist: 28 },
  R: { footX: 0.12, footY: 0.42, footZ: -0.02, footPitch: 30, footYaw: 40, knee: 52, swing: 148, out: 4, elbow: 38, fist: 8, shrug: 12, twist: 34 },
})
const TWIRLING: Style = { name: 'twirl', turn: 'spin', pose: PIROUETTING, take: TAKES.twirl }
/** Fist to the sky, one knee up. */
const STARRING = pose({
  hipY: 0.03, hipPitch: -4, hipRoll: -6, spinePitch: -10, spineRoll: -8, headPitch: -16, headRoll: -6,
  L: { footX: 0.1, footY: 0.46, footZ: -0.16, footPitch: 20, knee: 12, swing: -24, out: 38, elbow: 88, fist: 80 },
  R: { footX: 0.1, footY: 0.06, footZ: 0.22, footPitch: 48, knee: 4, swing: 172, out: 8, elbow: 6, fist: 100, shrug: 16 },
})
/** The fist pulled down to the other hip, shoulders wound up behind it. */
const STARRING_FROM = pose({ hipRoll: 8, spinePitch: 26, spineYaw: 34, spineRoll: 14, headPitch: -18, L: { swing: -40, out: 50, elbow: 60 }, R: { swing: 40, out: -20, elbow: 76, shrug: 0 } }, STARRING)
const STARRING_FAR = pose({ spinePitch: -16, spineRoll: -14, L: { footY: 0.56, out: 50 } }, STARRING)
const SUPERSTAR: Style = { name: 'superstar', turn: 'spin', legs: 0.3, pose: STARRING, act: acted([0.1, STARRING_FROM], [0.29, STARRING], [0.64, STARRING_FAR]) }

/** A method: back arched into a bow that is open to one side, both skates kicked up and out there, the arm on that side stretched to them like the string, and the other one thrown up. The arm and the skates are solved like those of the grabs on the board. */
const TWEAKED = pose({
  hipY: 0.04, hipPitch: -1, hipYaw: -9, hipRoll: -29, spinePitch: -40, spineYaw: 1, spineRoll: 21, headPitch: -8, headYaw: 24, headRoll: 6,
  L: { footX: -0.279, footY: 0.419, footZ: 0.462, footPitch: 57, footYaw: 15, footRoll: -6, knee: 56, swing: 10, out: 138, elbow: 8, fist: 4, wrist: -14, shrug: 14 },
  R: { footX: 0.558, footY: 0.856, footZ: 0.457, footPitch: 90, footYaw: 8, knee: 7, swing: -30, out: 60, twist: -24, elbow: 4, fist: 62 },
})
/** Leaning over to the side of the grab with both arms swung the other way around. Her skates are already on their way up. */
const SWAYED = pose({
  hipY: 0.02, hipPitch: 10, hipYaw: 10, hipRoll: 16, spinePitch: 8, spineYaw: 10, spineRoll: -30, headPitch: -12, headYaw: -6, headRoll: -6,
  L: { knee: 20, swing: 20, out: 52, elbow: 30, fist: 20 },
  R: { swing: -20, out: 94, twist: -16, elbow: 10, fist: 14, shrug: 8 },
}, TWEAKED)
/** The same hold, a little wider still, with the free arm swept back. */
const TWEAKED_FAR = pose({ L: { swing: -16, out: 150, wrist: -26 } }, TWEAKED)

/** A daffy: a long step through the air, one leg ahead and one behind, turned aside so that the camera sees both. */
const STRIDING = pose({
  hipX: -0.001, hipY: 0.002, hipZ: -0.001, hipPitch: -6, hipYaw: -33, hipRoll: -17, spinePitch: 18, spineYaw: -22, spineRoll: -3, headPitch: 12, headYaw: -1, headRoll: -2,
  L: { swing: 112, out: 37, twist: 52, elbow: 37, wrist: 5, palm: -8, footX: 0.705, footY: 0.404, footZ: 0.392, footPitch: 40, footYaw: 39, footRoll: 5, knee: 1, kneel: 0.472 },
  R: { swing: -28, out: 45, twist: -38, elbow: 52, wrist: -2, palm: -13, footX: 0.521, footY: 0.64, footZ: -0.759, footPitch: -49, footYaw: 71, footRoll: 15, knee: -23, kneel: 0.086 },
})

/** On both knees, bent back until both hands are on her heels. */
const KNEELING = pose({
  hipY: -0.62, hipZ: -0.011, hipPitch: 5, spinePitch: -30, headPitch: -20,
  both: { footX: 0.16, footY: 0.05, footZ: 0.48, footPitch: 76, knee: 4, swing: -61, out: 20, elbow: 8, fist: 20 },
  L: { twist: 34 }, R: { twist: -25 },
})

/** A makio with a grab: sat down on one skate, the other leg bent out ahead and its skate in her hand. */
const ONE_FOOT = pose({
  hipY: -0.453, hipZ: -0.006, hipPitch: -7, hipYaw: 4, hipRoll: -4, spinePitch: 59, spineYaw: -17, spineRoll: 23, headPitch: -26, headYaw: 23, headRoll: 4,
  L: { swing: 45, out: 9, twist: 25, elbow: 28, wrist: -10, palm: -13, shrug: 5, footX: 0.221, footY: 0.146, footZ: -0.59, footPitch: -24, footYaw: 28, footRoll: 15, knee: -1, kneel: 0.045 },
  R: { swing: 119, out: 29, twist: 56, elbow: 43, footX: -0.019, footY: 0.003, footZ: -0.159, footPitch: 18, footYaw: -5, footRoll: 2, knee: 2, kneel: 0.016 },
})
/** Landing on the rail, already going down. */
const ONE_FOOT_FROM = pose({
  hipY: -0.167, hipPitch: -2, hipRoll: 8, spinePitch: 21, spineYaw: -6, spineRoll: -6, headPitch: -2, headRoll: -2,
  L: { swing: 53, out: 45, twist: 17, elbow: 77, wrist: 5, palm: -9, footX: 0.171, footY: -0.112, footZ: -0.126, footPitch: 24, footYaw: 6, footRoll: 14, knee: 4, kneel: 0.214 },
  R: { swing: 45, out: 75, twist: 10, elbow: 73, wrist: -2, palm: -15, footX: 0.116, footY: -0.002, footZ: 0.026, footPitch: 38, footYaw: 6, knee: -3, kneel: 0.341 },
})
const ONE_FOOT_FAR = pose({
  hipX: 0.001, hipY: -0.463, hipZ: -0.006, hipPitch: -7, hipYaw: 1, hipRoll: -6, spinePitch: 60, spineYaw: -13, spineRoll: 19, headPitch: -27, headYaw: 25, headRoll: 5,
  L: { swing: 45, out: 6, twist: 23, elbow: 24, wrist: -3, palm: -15, shrug: 4, footX: 0.223, footY: 0.141, footZ: -0.575, footPitch: -24, footYaw: 23, footRoll: 12, knee: 1, kneel: 0.138 },
  R: { swing: 118, out: 24, twist: 51, elbow: 42, footX: -0.026, footY: 0.004, footZ: -0.159, footPitch: 15, footYaw: -4, footRoll: 4, knee: 3, kneel: 0.037 },
})
/** Knees to her chest, both arms around them. */
const CANNONBALL = pose({
  hipY: 0.043, hipZ: -0.024, hipPitch: 0, spinePitch: 43, headPitch: 6,
  both: { footX: 0.086, footY: 0.585, footZ: -0.094, footPitch: 19, footYaw: 1, knee: 2, swing: 59, out: 55, elbow: 75, twist: 53, shrug: 5, palm: 19, wrist: 36, fist: 50 },
})
/** Flung wide open first, or the ball would not be seen to close. */
const CANNONBALL_FROM = pose({ hipPitch: -8, spinePitch: -12, spineYaw: -24, headPitch: -6, both: { swing: 4, out: 116, elbow: 8, twist: 0, palm: 0, wrist: -10, fist: 4 } }, CANNONBALL)
const CANNONBALL_FAR = pose({ spinePitch: 50, headPitch: 14, both: { footY: 0.64 } }, CANNONBALL)
/** The same shape turned about her own middle by so many degrees, to her left, so that the camera behind her sees it from the side. */
export function aside(shape: Pose, degrees: number): Pose {
  const turn = degrees * Math.PI / 180, cos = Math.cos(turn), sin = Math.sin(turn), out = { ...shape, hipX: shape.hipX * cos + shape.hipZ * sin, hipZ: shape.hipZ * cos - shape.hipX * sin, hipYaw: shape.hipYaw + degrees }
  out.footXL = shape.footXL * cos - shape.footZL * sin
  out.footZL = shape.footZL * cos + shape.footXL * sin
  out.footYawL += degrees
  out.footXR = shape.footXR * cos + shape.footZR * sin
  out.footZR = shape.footZR * cos - shape.footXR * sin
  out.footYawR -= degrees
  return out
}

/** Ankles crossed, arms straight out. */
const CROSSED = pose({
  hipY: 0.04, hipPitch: -4, spinePitch: -10, headPitch: -8,
  L: { footX: -0.13, footY: 0.1, footZ: -0.13, footPitch: 48, footYaw: 14, knee: 14, swing: 0, out: 94, elbow: 2, fist: 4, shrug: 4 },
  R: { footX: -0.13, footY: 0.12, footZ: 0.09, footPitch: 52, footYaw: 14, knee: 14, swing: 0, out: 94, elbow: 2, fist: 4, shrug: 4 },
})
/** Both arms wrapped around herself. */
const CROSSED_FROM = pose({ hipPitch: 14, spinePitch: 26, headPitch: -6, ...FOLDED_ARMS }, CROSSED)
const CROSSED_FAR = pose({ hipPitch: -10, spinePitch: -18, headPitch: -16, both: { swing: -12, out: 98 } }, CROSSED)
/** Arms and legs as wide as they go, chest to the sky. */
const EAGLE = pose({
  hipY: 0.05, hipPitch: -8, spinePitch: -16, headPitch: -16,
  both: { footX: 0.74, footY: 0.36, footZ: 0.08, footPitch: 38, footYaw: 46, knee: 46, swing: -6, out: 136, elbow: 4, fist: 4, wrist: -10, shrug: 14 },
})
/** Folded down to her skates, before she flies open. */
const EAGLE_FROM = pose({ hipPitch: 34, spinePitch: 44, headPitch: -20, both: { swing: 66, out: 10, elbow: 10, shrug: 0 } }, EAGLE)
const EAGLE_FAR = pose({ hipPitch: -14, spinePitch: -24, both: { footX: 0.78, footY: 0.44, footZ: 0.14, swing: -14, out: 142 } }, EAGLE)
/** Lying low over one skate, one hand on the ground beside her, the free leg long behind. */
const HYDROBLADING = pose({
  hipX: 0.102, hipY: -0.611, hipZ: 0.092, hipRoll: -40, spinePitch: 38, spineRoll: -43, headPitch: -40, headRoll: 34,
  L: { footX: 0.62, footY: 0.05, footZ: 0.5, footPitch: 40, footYaw: 30, knee: 30, swing: -30, out: 86, elbow: 8, fist: 6 },
  R: { footX: 0.04, footZ: -0.02, footYaw: 4, knee: 3, swing: 103, out: 59, elbow: 10, twist: 69, palm: 81, wrist: -81, fist: 6, shrug: 1 },
})
/** Up on the other side, both arms swung away from the hand that goes down. */
const HYDROBLADING_FROM = pose({ hipX: -0.06, hipY: -0.5, hipRoll: 14, spinePitch: 30, spineRoll: 22, headRoll: -10, R: { swing: 30, out: 70, elbow: 24, twist: 20, palm: 20, wrist: -10 }, L: { swing: 10, out: 100 } }, HYDROBLADING)
const HYDROBLADING_FAR = pose({ L: { footX: 0.74, footZ: 0.36, swing: -46, out: 78 } }, HYDROBLADING)
/** A backslide with a grab: bent over one skate, the other tucked up behind that knee with her hand on it, the free arm out ahead. */
const LOW_RIDING = pose({
  hipX: -0.001, hipY: -0.162, hipZ: -0.002, hipPitch: 11, hipYaw: 1, hipRoll: -3, spinePitch: 45, spineYaw: -5, spineRoll: 27, headPitch: -12, headYaw: 42, headRoll: 2,
  L: { swing: 21, out: -6, twist: 6, elbow: 17, wrist: 9, palm: -5, footX: 0.268, footY: 0.294, footZ: -0.017, footPitch: 25, footYaw: 20, footRoll: -3, knee: -7, kneel: 0.208 },
  R: { swing: 77, out: 64, twist: 52, elbow: 44, wrist: -12, palm: 1, shrug: 17, footX: -0.057, footY: 0.003, footZ: -0.155, footPitch: 4, footYaw: 4, footRoll: 6, knee: 1, kneel: 0.085 },
})
/** Coming onto the rail, arms up. */
const LOW_RIDING_FROM = pose({
  hipY: -0.096, hipPitch: 11, hipYaw: 38, hipRoll: -14, spinePitch: 27, spineYaw: -4, spineRoll: -1, headPitch: -11, headYaw: 4, headRoll: -7,
  L: { swing: 33, out: 52, twist: 30, elbow: 91, footX: 0.268, footY: 0.099, footZ: 0.188, footPitch: 17, footYaw: 46, footRoll: 1, knee: -34, kneel: 0.168 },
  R: { swing: -24, out: 56, twist: -3, elbow: 58, footX: -0.015, footY: 0.004, footZ: 0.009, footPitch: 15, footYaw: -40, footRoll: 8, knee: 7, kneel: 0.096 },
})
const LOW_RIDING_FAR = pose({
  hipY: -0.163, hipPitch: 9, hipYaw: 1, hipRoll: -4, spinePitch: 47, spineYaw: -4, spineRoll: 24, headPitch: -7, headYaw: 38, headRoll: 3,
  L: { swing: 22, out: -7, twist: 5, elbow: 15, wrist: 15, palm: 8, footX: 0.294, footY: 0.312, footZ: 0.013, footPitch: 29, footYaw: 23, footRoll: -2, knee: -5, kneel: 0.277 },
  R: { swing: 56, out: 73, twist: 35, elbow: 13, wrist: -11, palm: 1, shrug: 16, footX: -0.054, footY: 0.003, footZ: -0.152, footPitch: 2, footYaw: 4, footRoll: 6, knee: 3, kneel: 0.202 },
})

/** Gliding on one skate, chest forward, the other leg straight out behind her at the height of her hips and both arms open. */
const ARABESQUE = pose({
  hipX: 0.017, hipY: 0.056, hipZ: -0.004, hipPitch: 31, hipYaw: 6, hipRoll: -23, spinePitch: 4, spineYaw: -19, spineRoll: 13, headPitch: -40, headYaw: 4, headRoll: 5,
  L: { swing: 123, out: 58, twist: 55, elbow: 29, wrist: -12, palm: -9, shrug: 10, footX: 0.443, footY: 0.967, footZ: 0.778, footPitch: 30, footYaw: 95, footRoll: -26, knee: 11, hoist: 1, kneel: 0.238 },
  R: { swing: 29, out: 78, twist: -26, elbow: 50, wrist: -11, palm: -5, shrug: 12, footX: -0.009, footY: 0.002, footZ: -0.089, footPitch: 25, footYaw: 14, footRoll: 1, knee: 6, kneel: 0.129 },
})
/** Pushing off over one bent knee, the other leg already long behind her. */
const ARABESQUE_FROM = pose({
  hipY: -0.082, hipPitch: 30, hipYaw: 5, hipRoll: 6, spinePitch: 16, spineYaw: -19, spineRoll: -3, headPitch: -27, headYaw: -10, headRoll: 2,
  L: { swing: 100, out: 25, twist: 63, elbow: 80, wrist: 5, palm: -9, footX: 0.12, footY: 0.191, footZ: 0.701, footPitch: 59, footYaw: 95, footRoll: -7, knee: -16, hoist: 1, kneel: 0.183 },
  R: { swing: 87, out: 29, twist: 46, elbow: 87, wrist: -2, palm: -14, footX: 0.256, footY: -0.002, footZ: -0.074, footPitch: 17, footYaw: 6, knee: 7, kneel: 0.171 },
})
const ARABESQUE_FAR = pose({
  hipX: 0.009, hipY: 0.057, hipZ: 0.002, hipPitch: 32, hipYaw: 2, hipRoll: -28, spinePitch: 6, spineYaw: -24, spineRoll: 10, headPitch: -46, headYaw: 12, headRoll: 8,
  L: { swing: 118, out: 82, twist: 51, elbow: 26, wrist: -14, palm: -9, shrug: 12, footX: 0.588, footY: 1.142, footZ: 0.671, footPitch: 20, footYaw: 95, footRoll: -49, knee: 22, hoist: 1, kneel: 0.252 },
  R: { swing: -22, out: 55, twist: -80, elbow: 43, wrist: -12, palm: -4, shrug: 14, footX: -0.024, footY: 0.002, footZ: -0.113, footPitch: 24, footYaw: 21, footRoll: 1, knee: 3, kneel: 0.111 },
})

/** Deep on one skate, the other leg folded up behind her and its boot in her hand, where the camera sees both. */
const FISHBRAIN = pose({
  hipX: 0.02, hipY: -0.46, hipZ: -0.02, hipPitch: 39, spinePitch: 1, spineYaw: 47, spineRoll: 7, headPitch: -44, headYaw: 20,
  L: { footX: 0.117, footY: 0.624, footZ: 0.593, footPitch: 100, footYaw: 6, knee: 20, hoist: 1, swing: -25, out: 30, elbow: 13, twist: 12, fist: 40 },
  R: { footX: 0, footZ: 0, footYaw: 10, knee: 17, swing: 110, out: 20, elbow: 6, fist: 6, shrug: 6 },
})
const FISHBRAIN_FROM = pose({ hipY: -0.2, hipPitch: 10, spinePitch: 20, spineYaw: -14, headPitch: -16, L: { swing: 20, out: 40, elbow: 30 }, R: { swing: 20, out: 60, elbow: 60 } }, FISHBRAIN)
const FISHBRAIN_FAR = pose({ hipPitch: 42, headPitch: -50, R: { swing: 122 } }, FISHBRAIN)

/** One leg pulled up behind her until both hands hold its skate above her head. */
const BIELLMANN = pose({
  hipY: 0.064, hipZ: -0.007, hipPitch: 23, hipYaw: 37, hipRoll: -44, spinePitch: -27, spineYaw: 1, spineRoll: 37, headPitch: -43, headYaw: 14, headRoll: 17,
  L: { swing: 10, out: 150, twist: -95, elbow: 37, wrist: 52, palm: -42, shrug: 17, footX: -0.049, footY: 1.702, footZ: 0.062, footPitch: 265, footYaw: -19, footRoll: 22, knee: 75, hoist: 1, kneel: 0.018 },
  R: { swing: 184, out: -17, twist: 24, elbow: 35, wrist: 8, palm: -1, shrug: 18, footX: -0.085, footY: -0.002, footZ: -0.099, footPitch: 13, footYaw: -3, footRoll: -3, knee: 10, kneel: 0.012 },
})
/** The free leg caught behind her by one hand, the other arm forward. */
const BIELLMANN_FROM = pose({
  hipX: 0.006, hipY: 0.002, hipZ: -0.013, hipPitch: -3, hipYaw: -7, hipRoll: -35, spinePitch: 14, spineYaw: 8, spineRoll: 13, headPitch: -9, headYaw: 3, headRoll: 24,
  L: { swing: -3, out: 37, twist: -35, elbow: 42, wrist: -6, palm: -6, shrug: 10, footX: 0.297, footY: 1.094, footZ: 0.488, footPitch: -5, footYaw: 95, footRoll: -58, knee: 7, hoist: 1, kneel: 0.219 },
  R: { swing: 25, out: 17, twist: 27, elbow: 56, wrist: -7, palm: -4, shrug: 10, footX: 0.004, footY: 0.003, footZ: 0.027, footPitch: 25, footYaw: 12, footRoll: 14, kneel: 0.191 },
})
const BIELLMANN_FAR = pose({
  hipY: 0.066, hipZ: 0.001, hipPitch: 20, hipYaw: 37, hipRoll: -43, spinePitch: -22, spineYaw: 2, spineRoll: 39, headPitch: -33, headYaw: 14, headRoll: 18,
  L: { swing: 6, out: 148, twist: -95, elbow: 37, wrist: 55, palm: -49, shrug: 18, footY: 1.707, footZ: 0.067, footPitch: 264, footYaw: -23, footRoll: 18, knee: 86, hoist: 1, kneel: 0.038 },
  R: { swing: 183, out: -18, twist: 36, elbow: 31, wrist: 21, palm: -27, shrug: 18, footX: -0.062, footY: -0.002, footZ: -0.075, footPitch: 13, footYaw: -11, footRoll: -2, knee: 13, kneel: 0.026 },
})

/** Sitting on one heel, the other leg long in front of her and one hand reaching for its skate. */
const SHOOTING_DUCK = pose({
  hipX: -0.008, hipY: -0.505, hipZ: 0.024, hipPitch: -5, hipYaw: -8, hipRoll: -5, spinePitch: 48, spineYaw: -12, spineRoll: 3, headPitch: -25, headYaw: -20, headRoll: -6,
  L: { swing: 57, out: 3, twist: 37, elbow: 14, wrist: -13, palm: -12, shrug: 11, footX: 0.092, footY: 0.09, footZ: -0.831, footPitch: -42, footYaw: 6, footRoll: 11, knee: 8, kneel: 0.348 },
  R: { swing: 76, out: 22, twist: 16, elbow: 10, wrist: -14, palm: -8, shrug: 18, footX: 0.036, footY: 0.004, footZ: -0.133, footPitch: 11, footYaw: 4, footRoll: 4, knee: -3, kneel: 0.193 },
})
/** Going down over both skates, arms forward. */
const SHOOTING_DUCK_FROM = pose({
  hipX: 0.008, hipY: -0.172, hipZ: -0.014, hipPitch: 11, hipYaw: -4, hipRoll: -16, spinePitch: 35, spineYaw: -5, spineRoll: -4, headPitch: -19, headYaw: 9, headRoll: 4,
  L: { swing: 70, out: 14, twist: 39, elbow: 18, wrist: -10, palm: -8, shrug: 8, footX: 0.282, footY: 0.088, footZ: -0.007, footPitch: 25, footYaw: 17, footRoll: 1, knee: 3, kneel: 0.271 },
  R: { swing: 31, out: 2, twist: 17, elbow: 9, wrist: -10, palm: -5, shrug: 18, footX: 0.009, footY: 0.004, footZ: -0.139, footPitch: 14, footYaw: 8, footRoll: 10, knee: -1, kneel: 0.144 },
})
const SHOOTING_DUCK_FAR = pose({
  hipX: -0.001, hipY: -0.526, hipZ: 0.007, hipPitch: -8, hipYaw: -10, hipRoll: -4, spinePitch: 52, spineYaw: -11, spineRoll: -1, headPitch: -27, headYaw: -21, headRoll: -3,
  L: { swing: 60, out: 2, twist: 33, elbow: 16, wrist: -15, palm: -13, shrug: 12, footX: 0.064, footY: 0.136, footZ: -0.867, footPitch: -47, footYaw: 1, footRoll: 12, knee: 11, kneel: 0.373 },
  R: { swing: 39, out: -5, twist: 20, elbow: 6, wrist: -15, palm: -8, shrug: 18, footX: 0.047, footY: 0.003, footZ: -0.134, footPitch: 17, footYaw: 2, footRoll: 4, knee: -12, kneel: 0.18 },
})

/** Round once, sunk down over one skate with the other leg long beside her, so that the turn has a hand like a clock. */
const AROUND_WALL = pose({
  hipX: -0.1, hipY: -0.42, hipPitch: 16, hipRoll: 8, spinePitch: 24, spineRoll: 14, headPitch: -24, headRoll: -10,
  L: { footX: 0.18, footZ: -0.16, footYaw: 14, knee: 30, swing: 20, out: 140, elbow: 12, fist: 6, shrug: 12 },
  R: { footX: 0.72, footZ: 0.04, footYaw: 30, knee: 34, swing: 16, out: 36, elbow: 6, fist: 4, wrist: -30 },
})
/** Wound up the other way, standing tall. */
const AROUND_WALL_FROM = pose({ hipY: -0.16, hipRoll: 0, spinePitch: 12, spineYaw: -40, spineRoll: -6, L: { swing: 50, out: 40, elbow: 50 }, R: { swing: -40, out: 70, elbow: 20 } }, AROUND_WALL)
const AROUND_WALL_FAR = pose({ L: { out: 152 }, spineRoll: 20 }, AROUND_WALL)

/** The same deeper: hips turned open, the free leg higher than her back, one arm reaching down and the other up. */
const SPIRAL = pose({
  hipX: 0.003, hipY: 0.064, hipZ: 0.002, hipPitch: 8, hipYaw: 27, hipRoll: -40, spinePitch: 15, spineYaw: 5, spineRoll: 8, headPitch: -46, headYaw: 4, headRoll: 5,
  L: { swing: -28, out: 55, twist: -36, elbow: 16, wrist: 2, palm: -3, footX: 0.364, footY: 1.316, footZ: 0.734, footPitch: -21, footYaw: 95, footRoll: -24, knee: 66, hoist: 1, kneel: 0.06 },
  R: { swing: 52, out: 81, twist: 10, elbow: 26, wrist: -1, palm: -5, footX: -0.112, footY: 0.003, footZ: -0.156, footPitch: 12, footRoll: 5, knee: 9, kneel: 0.107 },
})
/** Going over onto one skate. */
const SPIRAL_FROM = pose({
  hipX: 0.003, hipY: -0.004, hipZ: -0.003, hipPitch: 30, hipYaw: 4, hipRoll: -1, spinePitch: 9, spineYaw: -18, spineRoll: 1, headPitch: -27, headYaw: -5, headRoll: 4,
  L: { swing: 110, out: 35, twist: 63, elbow: 45, wrist: -1, palm: -7, shrug: 3, footX: 0.165, footY: 0.485, footZ: 0.826, footPitch: 59, footYaw: 95, footRoll: -5, knee: -14, hoist: 1, kneel: 0.169 },
  R: { swing: 89, out: 41, twist: 37, elbow: 58, wrist: -5, palm: -9, shrug: 4, footX: 0.153, footY: 0.002, footZ: -0.083, footPitch: 19, footYaw: 5, footRoll: 1, knee: 7, kneel: 0.135 },
})
const SPIRAL_FAR = pose({
  hipX: 0.006, hipY: 0.069, hipZ: 0.002, hipPitch: 13, hipYaw: 28, hipRoll: -37, spinePitch: 15, spineYaw: 7, spineRoll: 6, headPitch: -41, headYaw: 3, headRoll: -1,
  L: { swing: -46, out: 47, twist: -64, elbow: 11, wrist: 4, palm: -7, footX: 0.362, footY: 1.391, footZ: 0.754, footPitch: -17, footYaw: 95, footRoll: -42, knee: 57, hoist: 1, kneel: 0.144 },
  R: { swing: 64, out: 66, twist: 37, elbow: 42, wrist: -2, palm: -11, footX: -0.005, footY: -0.002, footZ: -0.073, footPitch: 16, footYaw: 8, footRoll: 2, knee: 10, kneel: 0.21 },
})

/** A layback: bent back over one skate until she looks at the sky behind her, the other leg bent behind her and one arm up. */
const LEANING_BACK = pose({
  hipX: 0.029, hipY: -0.051, hipZ: 0.009, hipPitch: -20, hipRoll: 1, spinePitch: -29, spineYaw: 23, spineRoll: 40, headPitch: -58, headYaw: -14,
  L: { swing: -23, out: 57, twist: -73, elbow: 42, wrist: 5, palm: -6, shrug: 3, footX: 0.482, footY: 0.591, footZ: 0.492, footPitch: 29, footYaw: 95, footRoll: -53, knee: -55, kneel: 1.173 },
  R: { swing: 113, out: 58, twist: 22, elbow: 87, wrist: -1, palm: -10, shrug: 14, footX: -0.106, footY: 0.001, footZ: 0.173, footPitch: 23, footYaw: 39, knee: 3, kneel: 0.346 },
})
/** Going over backwards, one arm over her face. */
const LEANING_BACK_FROM = pose({
  hipX: 0.003, hipY: -0.046, hipZ: -0.006, hipPitch: -19, hipYaw: -1, hipRoll: -1, spinePitch: -32, spineYaw: 17, spineRoll: 40, headPitch: -60, headYaw: -18, headRoll: -11,
  L: { swing: -37, out: 39, twist: 36, elbow: 113, wrist: 5, palm: -8, shrug: 14, footX: 0.456, footY: 0.55, footZ: 0.5, footPitch: 43, footYaw: 95, footRoll: -57, knee: -50, kneel: 1.27 },
  R: { swing: 71, out: 36, twist: 94, elbow: 119, wrist: -2, palm: -13, shrug: 18, footX: -0.096, footZ: 0.185, footPitch: 20, footYaw: 33, footRoll: -1, knee: -6, kneel: 0.354 },
})
const LEANING_BACK_FAR = pose({
  hipX: -0.017, hipY: -0.012, hipZ: -0.014, hipPitch: -19, hipYaw: -4, hipRoll: -9, spinePitch: -48, spineYaw: 7, spineRoll: 6, headPitch: -60, headYaw: 2, headRoll: 10,
  L: { swing: 2, out: 110, twist: -75, elbow: 13, wrist: 5, palm: -7, shrug: 1, footX: 0.23, footY: 0.663, footZ: 0.63, footPitch: 67, footYaw: 95, footRoll: -22, knee: -46, kneel: 1.002 },
  R: { swing: 72, out: 119, twist: -38, elbow: 38, wrist: -1, palm: -11, shrug: 8, footX: -0.011, footY: 0.002, footZ: 0.215, footPitch: 18, footYaw: 15, footRoll: 1, knee: 1, kneel: 0.334 },
})

/** One skate far up the wall and one far down, sunk low between them. */
const WALL_SPLIT = pose({
  hipY: -0.62, hipZ: 0.06, hipPitch: 12, spinePitch: 8, spineRoll: 10, headPitch: -18,
  both: { footX: 0.66, footYaw: 40, knee: 40, swing: 6, out: 116, elbow: 6, fist: 6, wrist: -10 },
})
const WALL_SPLIT_FROM = pose({ hipY: -0.24, spinePitch: 26, spineRoll: -6, both: { swing: 40, out: -14, elbow: 80 } }, WALL_SPLIT)
const WALL_SPLIT_FAR = pose({ hipY: -0.66, both: { out: 128 } }, WALL_SPLIT)

/** Sitting on one heel with the other leg long ahead, one hand reaching for that skate and the other arm straight up, so that the turning reads. */
const SIT_SPIN = pose({
  hipX: -0.03, hipY: -0.567, hipZ: 0.115, hipPitch: 13, hipRoll: 11, spinePitch: 24, spineRoll: -4, spineYaw: 0, headPitch: -18,
  L: { footX: 0.055, footZ: 0.02, knee: 34, swing: 166, out: 12, elbow: 4, fist: 6, shrug: 12 },
  R: { footX: 0.023, footY: 0.267, footZ: -0.593, footPitch: -23, footYaw: 5, knee: 42, hoist: -1, swing: 84, out: 4, elbow: 6, fist: 10 },
})
/** Open and turned the other way. */
const SIT_SPIN_FROM = pose({ hipY: -0.5, hipPitch: 10, spinePitch: 26, spineYaw: -34, both: { swing: 10, out: 90, elbow: 14, twist: 0, palm: 0, wrist: -10, fist: 6 } }, SIT_SPIN)
const SIT_SPIN_FAR = pose({ headPitch: -26, L: { swing: 174 } }, SIT_SPIN)

/** Back arched, one skate pulled up behind her head by the hand on that side, the other arm out ahead. Turned aside, as from behind the leg would hide behind her. */
const SCORPION = pose({
  hipX: -0.001, hipY: 0.031, hipZ: 0.001, hipPitch: 33, hipYaw: 85, hipRoll: -43, spinePitch: -3, spineYaw: 4, spineRoll: 18, headPitch: -40, headYaw: -16, headRoll: 11,
  L: { swing: 200, out: 31, twist: 28, elbow: 75, wrist: -22, palm: 19, shrug: 9, footX: -0.103, footY: 1.546, footZ: -0.227, footPitch: 256, footYaw: 72, footRoll: 36, knee: 14, hoist: 1, kneel: 0.377 },
  R: { swing: 121, out: 24, twist: 74, elbow: 6, wrist: -17, palm: -9, shrug: 1, footX: -0.098, footZ: -0.036, footPitch: 3, footYaw: -54, footRoll: 24, knee: 38, kneel: 0.147 },
})
/** The skate caught behind her, the other arm still down. */
const SCORPION_FROM = pose({
  hipX: 0.01, hipY: 0.002, hipZ: -0.004, hipPitch: 12, hipYaw: 68, hipRoll: -25, spinePitch: -2, spineYaw: 10, spineRoll: 28, headPitch: 6, headYaw: -4, headRoll: 5,
  L: { swing: 170, out: 167, twist: 82, elbow: 107, wrist: 60, palm: -50, shrug: 18, footX: -0.062, footY: 1.408, footZ: 0.089, footPitch: 227, footYaw: -3, footRoll: -21, knee: 56, hoist: 1, kneel: 0.382 },
  R: { swing: -29, out: -5, twist: 41, elbow: 89, wrist: -17, palm: -9, shrug: 1, footX: 0.016, footZ: 0.043, footPitch: -6, footYaw: -58, footRoll: 15, knee: 38, kneel: 0.157 },
})
const SCORPION_FAR = pose({
  hipY: 0.027, hipZ: 0.001, hipPitch: 33, hipYaw: 86, hipRoll: -44, spinePitch: -2, spineYaw: 5, spineRoll: 18, headPitch: -41, headYaw: -18, headRoll: 11,
  L: { swing: 200, out: 33, twist: 28, elbow: 70, wrist: -16, palm: 22, shrug: 7, footX: -0.086, footY: 1.529, footZ: -0.242, footPitch: 258, footYaw: 73, footRoll: 34, knee: 13, hoist: 1, kneel: 0.376 },
  R: { swing: 121, out: 24, twist: 76, elbow: 7, wrist: -17, palm: -9, shrug: 1, footX: -0.103, footY: -0.001, footZ: -0.041, footPitch: 1, footYaw: -53, footRoll: 23, knee: 39, kneel: 0.149 },
})

/** Both legs straight out to the sides at the height of her hips, and her arms wide. */
const RUSSIAN = pose({
  hipY: -0.123, hipZ: 0.151, hipPitch: 17, hipYaw: 7, hipRoll: -5, spinePitch: 27, spineYaw: 1, spineRoll: -4, headPitch: -38, headYaw: -4, headRoll: -6,
  L: { swing: 84, out: 74, twist: 18, elbow: 18, wrist: 14, palm: 1, shrug: 3, footX: 0.937, footY: 0.762, footZ: -0.25, footPitch: -53, footYaw: 13, footRoll: 15, knee: 12 },
  R: { swing: 31, out: 65, twist: -9, elbow: 16, wrist: 8, palm: -6, shrug: 3, footX: 0.912, footY: 0.446, footZ: -0.259, footPitch: -40, footYaw: 31, footRoll: 23, knee: 5 },
})

function onRail(shape: Pose): Pose {
  return pose({ R: { footX: 0.02, footY: 0, footZ: 0, footPitch: 0 } }, shape)
}

/** Laid back to one side until she is almost flat, arms crossed over her chest and both knees up. Straight behind her skates the camera would only see a helmet. */
const LAID_OUT = pose({
  fold: 1, hipX: 0.224, hipY: -0.707, hipZ: 0.11, hipPitch: -56, hipYaw: 1, hipRoll: -32, spinePitch: -12, spineRoll: -37, headPitch: 30,
  L: { footX: 0.301, footZ: -0.181, knee: 58, ...FOLDED_ARMS.L }, R: { footX: -0.017, footZ: -0.222, knee: -38, ...FOLDED_ARMS.R },
})
/** Swaying to the other side with open arms first. */
const LAID_OUT_FROM = pose({ fold: 0, hipX: -0.06, hipY: -0.54, hipPitch: 10, hipRoll: 12, spinePitch: 26, spineRoll: 20, headPitch: -20, both: { swing: 20, out: 84, elbow: 20, twist: 0, fist: 6 } }, LAID_OUT)
const LAID_OUT_FAR = pose({ hipPitch: -60, spineRoll: -44, headPitch: 20, headRoll: -12 }, LAID_OUT)
/** Each list comes round before anything in it repeats, but tricks wait until there is room for them. Those for a slide stay as low as the slide itself, because of the signs. Those for the wall have it to her right, and those for the rail look down it to her left. */
export const STYLES: Readonly<Record<Stage, readonly Style[]>> = {
  air: [
    // Sitting back in the air with her chest up. The straight legs come up to the hands, which hold the ankles.
    { name: 'toe touch', take: TAKES.toetouch, pose: pose({
      hipX: -0.008, hipY: -0.023, hipZ: 0.006, hipPitch: 9, hipYaw: -3, hipRoll: 2, spinePitch: 23, spineYaw: -2, spineRoll: 5, headPitch: -12, headYaw: -1, headRoll: -3,
      L: { swing: 85, out: 51, twist: 32, elbow: 16, wrist: 2, palm: -3, shrug: 8, footX: 0.86, footY: 0.648, footZ: -0.406, footPitch: -31, footYaw: 29, footRoll: 12, knee: -10 },
      R: { swing: 99, out: 69, twist: 45, elbow: 26, wrist: -1, palm: -5, footX: 0.899, footY: 0.78, footZ: 0.084, footPitch: -18, footYaw: 48, footRoll: 14, knee: -12, kneel: 0.295 },
    }) },
    { name: 'backflip', trick: 'back', pose: TUCK },
    TWIRLING,
    // Splits from her front left to her back right, so that the camera behind her sees both legs.
    { name: 'daffy', pose: STRIDING, take: TAKES.daffy },
    { name: 'side flip', trick: 'side', pose: STRADDLE },
    { name: 'cannonball', turn: 'spin', pose: CANNONBALL, act: acted([0.08, CANNONBALL_FROM], [0.27, CANNONBALL], [0.64, CANNONBALL_FAR]), legs: 0.3 },
    { name: 'method', pose: TWEAKED, legs: 0.42, act: acted([0.09, SWAYED], [0.31, TWEAKED], [0.64, TWEAKED_FAR]) },
    { name: 'webster', trick: 'webster', pose: SPLIT },
    SUPERSTAR,
    { name: 'iron cross', pose: CROSSED, act: acted([0.08, CROSSED_FROM], [0.27, CROSSED], [0.64, CROSSED_FAR]), legs: 0.3 },
    { name: 'full twist', trick: 'twist', pose: PENCIL },
    { name: 'eagle', pose: EAGLE, act: acted([0.08, EAGLE_FROM], [0.27, EAGLE], [0.64, EAGLE_FAR]), legs: 0.34 },
    { name: 'misty flip', trick: 'misty', pose: mix(TUCK, GRAB, 0.35) },
    { name: 'scorpion', legs: 0.42, pose: SCORPION, act: acted([0.1, SCORPION_FROM], [0.31, SCORPION], [0.64, SCORPION_FAR]) },
    { name: 'gainer', trick: 'gainer', pose: GAINER },
    { name: 'russian split', pose: RUSSIAN, take: TAKES.russian },
    { name: 'butterfly twist', trick: 'butterfly', pose: BUTTERFLY },
  ],
  rail: [
    { name: 'one foot', legs: 0.38, pose: ONE_FOOT, act: acted([0.1, ONE_FOOT_FROM], [0.3, ONE_FOOT], [0.64, ONE_FOOT_FAR]) },
    TWIRLING,
    { name: 'low rider', pose: LOW_RIDING, act: acted([0.1, LOW_RIDING_FROM], [0.29, LOW_RIDING], [0.64, LOW_RIDING_FAR]) },
    // The skate she stands on stays over the rail while she turns.
    { ...SUPERSTAR, pose: onRail(STARRING), act: acted([0.1, onRail(STARRING_FROM)], [0.29, onRail(STARRING)], [0.64, onRail(STARRING_FAR)]) },
    { name: 'arabesque', legs: 0.4, pose: ARABESQUE, act: acted([0.08, ARABESQUE_FROM], [0.26, ARABESQUE], [0.64, ARABESQUE_FAR]) },
    { name: 'fishbrain', legs: 0.36, pose: FISHBRAIN, act: acted([0.1, FISHBRAIN_FROM], [0.29, FISHBRAIN], [0.64, FISHBRAIN_FAR]) },
    { name: 'switch-up', turn: 'switch', hop: 0.35, pose: pose({
      hipX: -0.013, hipY: -0.082, hipZ: 0.08, spinePitch: 18, spineYaw: 10, spineRoll: 1, headPitch: 21, headRoll: 11,
      L: { swing: -47, out: 50, twist: -71, elbow: 42, footX: -0.048, footY: 0.003, footZ: 0.045, footPitch: 30, footYaw: -33, footRoll: 15, knee: 4, kneel: 0.029 },
      R: { swing: 86, out: 48, twist: 47, elbow: 81, footX: 0.336, footY: 0.047, footZ: 0.03, footPitch: 37, footYaw: 18, footRoll: 8, knee: -18, kneel: 0.051 },
    }) },
    { name: 'biellmann', legs: 0.42, pose: BIELLMANN, act: acted([0.1, BIELLMANN_FROM], [0.31, BIELLMANN], [0.64, BIELLMANN_FAR]) },
    { name: 'shoot the duck', legs: 0.34, pose: SHOOTING_DUCK, act: acted([0.1, SHOOTING_DUCK_FROM], [0.29, SHOOTING_DUCK], [0.64, SHOOTING_DUCK_FAR]) },
    // Over onto both hands on the rail, legs in a wide split.
    { name: 'rail handstand', take: TAKES.handstand, pose: pose({
      hipY: 0.03, hipPitch: -8, hipYaw: -12, spinePitch: -10, spineYaw: -15, headPitch: -30,
      L: { footX: 0.62, footY: 0.36, footZ: -0.1, footPitch: 50, footYaw: 30, knee: 14, swing: 173, out: -1, elbow: 4, wrist: -60, shrug: 14 },
      R: { footX: 0.62, footY: 0.36, footZ: 0.1, footPitch: 50, footYaw: 30, knee: 14, swing: 151, out: -10, elbow: 4, wrist: -60, shrug: 14 },
    }) },
  ],
  wall: [
    { name: 'wall 360', turn: 'spin', legs: 0.3, pose: AROUND_WALL, act: acted([0.09, AROUND_WALL_FROM], [0.28, AROUND_WALL], [0.64, AROUND_WALL_FAR]) },
    // Upside down on both hands, one leg straight and one bent.
    { name: 'handplant', take: TAKES.handplant, pose: pose({
      hipY: 0.03, hipPitch: -8, spinePitch: -12, headPitch: -30,
      L: { footX: 0.1, footY: -0.02, footZ: 0.06, footPitch: 56, knee: 6, swing: 174, out: 10, elbow: 4, wrist: -60, shrug: 14 },
      R: { footX: 0.24, footY: 0.42, footZ: -0.06, footPitch: 40, footYaw: 40, knee: 60, swing: 174, out: 10, elbow: 4, wrist: -60, shrug: 14 },
    }) },
    { name: 'spiral', legs: 0.4, pose: SPIRAL, act: acted([0.1, SPIRAL_FROM], [0.29, SPIRAL], [0.64, SPIRAL_FAR]) },
    { name: 'cartwheel', take: TAKES.cartwheel, pose: pose({
      hipY: 0.03, hipPitch: -4, spinePitch: -6, headPitch: -8,
      both: { footX: 0.6, footY: 0.2, footZ: 0, footPitch: 40, footYaw: 40, knee: 40, swing: 6, out: 148, elbow: 4, fist: 4, shrug: 16 },
    }) },
    { name: 'layback', turn: 'spin', legs: 0.34, pose: LEANING_BACK, act: acted([0.1, LEANING_BACK_FROM], [0.29, LEANING_BACK], [0.64, LEANING_BACK_FAR]) },
    { name: 'wall splits', legs: 0.32, pose: WALL_SPLIT, act: acted([0.1, WALL_SPLIT_FROM], [0.29, WALL_SPLIT], [0.64, WALL_SPLIT_FAR]) },
  ],
  slide: [
    { name: 'hydroblade', down: 'R', pose: HYDROBLADING, act: acted([0.1, HYDROBLADING_FROM], [0.3, HYDROBLADING], [0.64, HYDROBLADING_FAR]), legs: 0.34 },
    { name: 'sit spin', turn: 'spin', legs: 0.36, pose: SIT_SPIN, act: acted([0.09, SIT_SPIN_FROM], [0.29, SIT_SPIN], [0.64, SIT_SPIN_FAR]) },
    { name: 'knee slide', pose: KNEELING, take: TAKES.kneeslide },
    { name: 'coffin', pose: LAID_OUT, legs: 0.3, act: acted([0.1, LAID_OUT_FROM], [0.31, LAID_OUT], [0.64, LAID_OUT_FAR]) },
  ],
  loop: [
    { name: 'backflip', trick: 'back', hop: 1.15, pose: TUCK },
    // Over onto both hands, which carry her along the track, legs apart in the air.
    { name: 'handstand', turn: 'plant', pose: pose({
      hipY: 0.03, hipPitch: -8, spinePitch: -12, headPitch: -30,
      L: { footX: 0.46, footY: 0.2, footZ: -0.3, footPitch: 50, footYaw: 20, knee: 14, swing: 174, out: 12, elbow: 4, wrist: -60, shrug: 14 },
      R: { footX: 0.4, footY: 0.2, footZ: 0.42, footPitch: 60, footYaw: 20, knee: 14, swing: 174, out: 12, elbow: 4, wrist: -60, shrug: 14 },
    }) },
    { name: 'cork 720', trick: 'cork', hop: 1.1, pose: mix(TUCK, GRAB, 0.55) },
    { name: 'superman', trick: 'superman', hop: 0.95, pose: FLYING },
    { name: 'side flip', trick: 'side', hop: 1.1, pose: STRADDLE },
    { name: 'flat spin', trick: 'flat', hop: 1.1, pose: SPREAD },
    { name: 'webster', trick: 'webster', hop: 1, pose: SPLIT },
    { name: '720 spin', trick: 'spire', hop: 0.7, pose: SPIRE },
    { name: 'misty flip', trick: 'misty', hop: 1.15, pose: mix(TUCK, GRAB, 0.35) },
  ],
}

/**
 * On the board, left foot in front, so she faces the right side of the road and looks over her left shoulder. Both feet lie across the deck,
 * over its trucks, with their middles on its middle line. The front foot points half ahead.
 */
export const BOARD_STANCE = pose({
  hipX: -0.045, hipY: -0.20, hipPitch: 12, hipYaw: -58, spinePitch: 9, spineYaw: 17, headPitch: -6, headYaw: 40,
  L: { footX: 0.035, footZ: -0.215, footYaw: -48, knee: 34, swing: 14, out: 38, elbow: 26, twist: 4, wrist: -8, fist: 14, shrug: 2 },
  R: { footX: -0.044, footZ: 0.215, footYaw: 82, knee: -26, swing: -10, out: 40, elbow: 32, wrist: -8, fist: 14, shrug: 2 },
})

/** From the middle of the deck to the middle of a foot in the stance. */
export const FOOT_SPREAD = 0.22
/** Height of the road below the deck, as far as her pushing foot goes down. */
const DROP = 0.1
/** How much lower she stands when the belly of the deck lies on a rail instead of its trucks. */
const RAIL_SINK = 0.085
/** The moments of a push, first measured from a recorded one, see public/Assets-LICENSE. She stands tall while the leg reaches ahead, drops as it drives, and stays low while it hangs out behind her. `pass` takes the foot from there straight into the next push, `home` back onto the deck. The front knee bends to a right angle, and the arm on the side of the pushing leg comes forward. Behind her the knee hangs below the line from hip to foot and the toes hang from the foot. */
const MOMENTS = ['stand', 'lift', 'reach', 'plant', 'under', 'leave', 'behind', 'hang', 'pass', 'home'] as const
type Moment = typeof MOMENTS[number]
const KICK = Object.entries({
  hipX: [-0.045, -0.005, 0.015, 0.02, 0.02, 0.02, 0.01, 0, 0.01, -0.035],
  hipY: [-0.20, -0.17, -0.15, -0.23, -0.32, -0.36, -0.38, -0.36, -0.22, -0.25],
  hipZ: [0, -0.02, -0.02, -0.05, -0.06, -0.02, 0, 0, -0.02, 0],
  hipPitch: [12, 10, 8, 16, 30, 38, 40, 36, 18, 18],
  hipYaw: [-58, -42, -14, -8, -20, -30, -36, -38, -28, -52],
  spinePitch: [9, 8, 7, 12, 17, 18, 17, 16, 11, 11],
  spineYaw: [17, 8, -8, -12, -2, 2, 4, 6, -2, 14],
  headPitch: [-6, -7, -6, -18, -32, -38, -38, -34, -16, -14],
  headYaw: [40, 34, 22, 20, 22, 28, 32, 32, 28, 38],
  footXL: [0.035, 0.018, 0.002, 0, 0, 0, 0, 0, 0, 0.028],
  footYawL: [-48, -26, -8, -6, -6, -6, -6, -6, -6, -38],
  kneeL: [34, 20, 8, 6, 6, 6, 6, 6, 6, 28],
  footXR: [-0.044, 0.12, 0.165, 0.165, 0.16, 0.15, 0.12, 0.10, 0.165, -0.02],
  footYR: [0, 0.07, 0, -DROP, -DROP, -DROP, 0.16, 0.24, 0.05, 0.11],
  footZR: [0.215, 0.08, -0.60, -0.60, 0.10, 0.78, 0.92, 0.84, 0.10, 0.35],
  footYawR: [82, 45, 7, 6, 6, 4, -12, 3, 13, 80],
  footPitchR: [0, 4, -23, -14, 2, 36, 74, 84, 25, 36],
  kneeR: [-26, -7, 8, 17, 6, -16, -47, -35, -1, -18],
  kneelR: [0, 0, 0, 0, 0, 0.55, 0.59, 0.98, 0.19, 0.31],
  footRollR: [0, 0, 0, 0, 0, 0, -2, 3, 2, 3],
  swingL: [14, 26, 42, 38, 6, -22, -30, -26, 10, 6],
  outL: [38, 33, 28, 26, 27, 30, 32, 33, 30, 37],
  elbowL: [26, 34, 40, 46, 44, 44, 42, 40, 40, 28],
  swingR: [-10, -26, -46, -36, 14, 54, 64, 58, 4, 14],
  outR: [40, 32, 30, 24, 22, 26, 28, 28, 26, 36],
  elbowR: [32, 30, 26, 40, 70, 92, 96, 90, 52, 50],
} satisfies Partial<Record<Channel, readonly number[]>>)

/** A kick with these moments at these seconds. */
function kick(keys: readonly (readonly [time: number, moment: Moment])[]): { seconds: number, curves: readonly (readonly [Channel, (time: number) => number])[] } {
  return {
    seconds: keys[keys.length - 1][0],
    curves: KICK.map(([channel, values]) => [channel as Channel, through(keys.map(([time, moment]) => [time, values[MOMENTS.indexOf(moment)]] as const))] as const),
  }
}

const ONE_PUSH = kick([[0, 'stand'], [0.09, 'lift'], [0.23, 'reach'], [0.31, 'plant'], [0.40, 'under'], [0.48, 'leave'], [0.60, 'behind'], [0.80, 'hang'], [1.00, 'home'], [1.14, 'stand']])
const TWO_PUSHES = kick([
  [0, 'stand'], [0.09, 'lift'], [0.23, 'reach'], [0.31, 'plant'], [0.40, 'under'], [0.48, 'leave'], [0.60, 'behind'], [0.78, 'hang'],
  [0.96, 'pass'], [1.10, 'reach'], [1.18, 'plant'], [1.27, 'under'], [1.35, 'leave'], [1.47, 'behind'], [1.69, 'hang'], [1.89, 'home'], [2.03, 'stand'],
])
/** Seconds of a balance on two wheels. */
const BALANCE_TIME = 1.06
/** What she does in each round on the board, over and over. Null is a balance on two wheels. */
const ROUNDS = [TWO_PUSHES, null, ONE_PUSH] as const

function kickOf(phase: number): typeof ONE_PUSH | null {
  return ROUNDS[Math.floor(phase) % ROUNDS.length]
}

/** Seconds that this round on the board takes. The faster she goes, the longer she glides. */
export function boardPushTime(phase: number, drive: number): number {
  return (kickOf(phase)?.seconds ?? BALANCE_TIME) + 0.8 + 0.7 * drive
}

/** Seconds since her back foot left the deck. She glides a little first. */
function kicked(phase: number, drive: number): number {
  return (phase - Math.floor(phase)) * boardPushTime(phase, drive) - 0.4 - 0.2 * drive
}

/** How far her back foot is from its place on the deck, from 0 to 1. The board then follows her front foot alone. */
export function pushing(phase: number, drive: number): number {
  const time = kicked(phase, drive), seconds = kickOf(phase)?.seconds
  return seconds === undefined ? 0 : smooth(0, 0.05, time) * (1 - smooth(seconds - 0.05, seconds, time))
}

/** Rolling on the rear wheels alone, the nose up and her weight over the tail. */
export const MANUAL = pose({
  hipX: -0.009, hipY: -0.085, hipZ: 0.068, hipPitch: 2, hipYaw: -37, hipRoll: 6, spinePitch: 16, spineYaw: 4, spineRoll: 11, headPitch: 1, headYaw: 32, headRoll: 5,
  L: { swing: -1, out: 62, twist: -30, elbow: 73, wrist: -3, palm: -8, shrug: 11, footX: 0.057, footY: 0.1, footZ: -0.159, footPitch: -7, footYaw: 6, footRoll: -9, knee: 5, kneel: 0.503 }, R: { swing: -30, out: 66, twist: -71, elbow: 48, wrist: -10, palm: -13, shrug: 10, footX: -0.016, footY: 0, footZ: 0.242, footPitch: -18, footYaw: 92, footRoll: -27, kneel: 0.139 },
}, BOARD_STANCE)
/** The same on the front wheels, her weight over the nose. */
export const NOSE_MANUAL = pose({
  hipX: -0.064, hipY: -0.055, hipZ: 0.101, hipPitch: 10, hipYaw: -59, hipRoll: 16, spinePitch: 30, spineYaw: 7, spineRoll: 14, headPitch: 4, headYaw: 26,
  L: { swing: 53, out: 49, twist: -8, elbow: 52, footX: 0.074, footZ: -0.015, footPitch: -4, footYaw: -54, footRoll: -2, knee: 28, kneel: 0.023 }, R: { swing: 90, out: 60, twist: 57, elbow: 61, footX: -0.062, footY: 0.139, footZ: 0.406, footPitch: 4, footYaw: 79, footRoll: 2, knee: -23, kneel: 0.034 },
}, BOARD_STANCE)
/** How far she is into a balance on two wheels, from 0 to 1. */
export function balancing(phase: number, drive: number): number {
  const time = kicked(phase, drive)
  return kickOf(phase) ? 0 : smooth(0, 0.22, time) * (1 - smooth(BALANCE_TIME - 0.2, BALANCE_TIME, time))
}

/** One round on the board: she glides, and kicks off with her back foot or balances on two wheels. `drive` is effort, 0 for a lazy cruise and 1 for a sprint. */
export function boardPush(phase: number, drive: number): Pose {
  const time = kicked(phase, drive), out = { ...BOARD_STANCE }, kick = kickOf(phase)
  if (!kick) return mix(out, Math.floor(phase) % 2 ? MANUAL : NOSE_MANUAL, balancing(phase, drive))
  if (time <= 0 || time >= kick.seconds) return out
  for (const [channel, value] of kick.curves) out[channel] = value(time)
  return out
}

/** Low and quiet, for speed. */
export const BOARD_CROUCH = pose({
  hipX: -0.079, hipY: -0.295, hipPitch: 24, hipYaw: -60, hipRoll: 1, spinePitch: 20, spineYaw: 18, spineRoll: -1, headPitch: -20,
  L: { swing: 34, out: 30, elbow: 40, knee: 35 }, R: { swing: -28, out: 34, elbow: 30, knee: -27 },
}, BOARD_STANCE)

/** Powerslide: the board lies across the road, she sits low behind it with her chest ahead, and one hand trails over the ground. */
export const BOARD_SLIDE = pose({
  hipX: 0.0, hipY: -0.50, hipZ: 0.17, hipPitch: 26, hipYaw: 14, hipRoll: -4, spinePitch: 26, spineYaw: 8, spineRoll: -10, headPitch: -34, headYaw: -14,
  L: { footX: 0.215, footZ: 0.0, footYaw: 14, knee: 14, swing: 58, out: 52, elbow: 22, wrist: -14, fist: 8 },
  R: { footX: 0.215, footZ: 0.0, footYaw: 8, knee: 16, swing: -46, out: 46, elbow: 6, wrist: -36, fist: 4 },
}, BOARD_STANCE)

/** Leaning harder against it, both arms out. */
export const BOARD_SLIDE_FAR = pose({
  hipY: -0.565, hipZ: 0.24, hipPitch: 33, hipYaw: 2, spinePitch: 20, spineYaw: -14, spineRoll: 8, headPitch: -38, headYaw: 12,
  L: { swing: 10, out: 122, elbow: 12 }, R: { swing: -10, out: 72, elbow: 24, wrist: -18 },
}, BOARD_SLIDE)

/** The pop of an ollie: the tail is down, the nose comes up, and her arms fly. */
export const BOARD_POP = pose({
  hipY: -0.10, hipPitch: 18, spinePitch: 14,
  L: { footY: 0.27, footZ: -0.17, footRoll: 14, swing: -8, out: 52, elbow: 14 }, R: { footY: 0.03, footZ: 0.19, swing: -30, out: 58, elbow: 16 },
}, BOARD_STANCE)

/** Top of an ollie: knees drawn up to her chest, the board level under her feet. */
export const BOARD_TUCK = pose({
  hipX: -0.063, hipY: 0.026, hipZ: -0.004, hipPitch: 26, hipYaw: -65, hipRoll: 1, spinePitch: 32, spineYaw: 21, spineRoll: 2, headPitch: -20,
  L: { swing: 46, out: 84, elbow: 20, footY: 0.34, footZ: -0.2, knee: 40 }, R: { swing: -10, out: 124, elbow: 18, shrug: 6, footY: 0.33, footZ: 0.2, knee: -25 },
}, BOARD_STANCE)

/** Legs reaching for the landing. */
export const BOARD_EXTEND = pose({
  hipY: -0.06, hipPitch: 14,
  L: { footY: 0.03, swing: 20, out: 60 }, R: { footY: 0.03, swing: -14, out: 64 },
}, BOARD_STANCE)

/** Low with both arms swung back, on her way up a huge ramp. */
export const BOARD_WIND_UP = pose({
  hipY: -0.42, hipX: -0.08, hipPitch: 34, spinePitch: 26, headPitch: -28,
  L: { swing: -40, out: 34, elbow: 14 }, R: { swing: -66, out: 30, elbow: 12 },
}, BOARD_STANCE)
/** Long legs and both arms thrown to the sky as she leaves it. */
export const BOARD_THROW = pose({
  hipY: 0.0, hipPitch: 2, spinePitch: -6, headPitch: -12,
  L: { footY: 0.1, footZ: -0.21, swing: 150, out: 22, elbow: 14, shrug: 10 }, R: { footY: 0.08, footZ: 0.21, swing: 140, out: 30, elbow: 16, shrug: 10 },
}, BOARD_STANCE)

/** Knees that swallow the landing. */
export const BOARD_LAND = pose({
  hipX: -0.094, hipY: -0.419, hipZ: -0.015, hipPitch: 23, hipYaw: -64, hipRoll: 1, spinePitch: 32, spineYaw: 22, spineRoll: -1, headPitch: -24,
  L: { swing: 34, out: 60, elbow: 20, knee: 37 }, R: { swing: -20, out: 64, elbow: 20, knee: -12, kneel: -0.184 },
}, BOARD_STANCE)

/** A turn to her right, over her toes. */
export const BOARD_CARVE_RIGHT = pose({
  hipX: 0.03, hipY: -0.24, hipPitch: 26, spinePitch: 18, headPitch: -18,
  L: { swing: 40, out: 36 }, R: { swing: -4, out: 44 },
}, BOARD_STANCE)

/** A turn to her left, over her heels: she sits back into it. */
export const BOARD_CARVE_LEFT = pose({
  hipX: -0.13, hipY: -0.26, hipPitch: 20, spinePitch: 4, headPitch: -4,
  L: { swing: 36, out: 46 }, R: { swing: -26, out: 52 },
}, BOARD_STANCE)

/** 50-50: both trucks on the rail, low and centred, arms out like a tightrope walker. */
export const BOARD_GRIND = pose({
  hipY: -0.27, hipX: -0.06, hipPitch: 20, spinePitch: 14, headPitch: -14,
  L: { swing: 16, out: 84, elbow: 14 }, R: { swing: -12, out: 88, elbow: 14 },
}, BOARD_STANCE)

/** On a wall to her right she faces it: crouched, one hand skimming the boards. */
export const BOARD_RIDE_RIGHT = pose({
  hipX: -0.047, hipY: -0.314, hipZ: -0.012, hipPitch: 28, hipYaw: -64, hipRoll: 1, spinePitch: 33, spineYaw: 21, spineRoll: -1, headPitch: -22, headRoll: -14,
  L: { swing: 62, out: 44, elbow: 16, knee: 38 }, R: { swing: -20, out: 62, elbow: 14, knee: -17, kneel: -0.092 },
}, BOARD_STANCE)

/** On a wall to her left she leans her back toward it, arms wide. */
export const BOARD_RIDE_LEFT = pose({
  hipX: -0.105, hipY: -0.346, hipPitch: 16, hipYaw: -63, hipRoll: 1, spinePitch: 18, spineYaw: 22, spineRoll: -1, headPitch: -12, headRoll: 14,
  L: { swing: 14, out: 86, elbow: 10, knee: 38 }, R: { swing: -30, out: 74, elbow: 12, knee: -25 },
}, BOARD_STANCE)

/** Lowest in the pump with which she keeps her pace along a wall: sunk over the board, and her arms have swung through. */
export const BOARD_RIDE_RIGHT_LOW = pose({ hipX: -0.054, hipY: -0.424, hipPitch: 33, hipYaw: -63, spinePitch: 39, spineYaw: 20, spineRoll: 0, L: { swing: 26, out: 74 }, R: { swing: 18, out: 80, knee: 6, kneel: -0.241 } }, BOARD_RIDE_RIGHT)
export const BOARD_RIDE_LEFT_LOW = pose({ hipX: -0.119, hipY: -0.457, hipZ: -0.007, hipPitch: 18, hipYaw: -67, spinePitch: 31, spineYaw: 23, spineRoll: 0, L: { swing: 48, out: 64, knee: 40 }, R: { swing: 8, out: 96, knee: -16, kneel: -0.041 } }, BOARD_RIDE_LEFT)

/** Pressed into her knees all the way around a loop. */
export const BOARD_LOOPING = pose({
  hipX: -0.082, hipY: -0.292, hipZ: -0.006, hipPitch: 21, hipYaw: -65, hipRoll: 1, spinePitch: 26, spineYaw: 23, headPitch: -26,
  L: { swing: 14, out: 78, elbow: 18, knee: 39 }, R: { swing: -14, out: 78, elbow: 20, knee: -18, kneel: -0.098 },
}, BOARD_STANCE)

/** Both feet high above the board while it turns below them, arms out and eyes on it. */
export const BOARD_FLIP_POSE = pose({
  hipY: 0.04, hipPitch: 26, spinePitch: 24, headPitch: 6, headYaw: 22,
  L: { footY: 0.46, footZ: -0.24, footYaw: -40, knee: 44, swing: 26, out: 92, elbow: 14 }, R: { swing: -10, out: 98, elbow: 12, footX: -0.043, footY: 0.451, footZ: 0.239, footPitch: 9, footYaw: 106, footRoll: 6, knee: -37 },
}, BOARD_STANCE)
/** Start of a kickflip: the front foot has slid up to the nose and flicks off its edge, with the back leg still long below her. The board follows both feet, so it stands steep. */
const BOARD_FLICK = pose({
  hipY: 0.02, hipPitch: 14, spinePitch: 14,
  L: { footX: 0.09, footY: 0.52, footZ: -0.35, footYaw: -30, footPitch: 26, knee: 30, swing: 44, out: 86 }, R: { footY: 0.20, footZ: 0.17, footPitch: 24, swing: -20, out: 92 },
}, BOARD_FLIP_POSE)
/** Start of a heelflip: the front foot kicks out over the other edge, heel first. */
const BOARD_HEEL = pose({
  hipX: -0.08, hipY: 0.02, hipPitch: 8, spinePitch: 14,
  L: { footX: -0.10, footY: 0.50, footZ: -0.34, footYaw: -66, footPitch: -14, knee: 40, swing: 30, out: 96 }, R: { footY: 0.20, footZ: 0.17, footPitch: 24, swing: -4, out: 100 },
}, BOARD_FLIP_POSE)
/** Start of a shove-it: the front foot only rises out of the way, and the back one scoops the tail behind her. */
const BOARD_SCOOP = pose({
  hipY: 0.02, hipPitch: 16, spinePitch: 14,
  L: { footY: 0.48, footZ: -0.27, swing: 40, out: 84 }, R: { footX: 0.05, footY: 0.24, footZ: 0.25, footPitch: 20, swing: -26, out: 92 },
}, BOARD_FLIP_POSE)

/** Start of an impossible: the front foot is already out to the side, because the nose comes up where it was. */
const BOARD_WRAP = pose({ L: { footX: 0.34, footY: 0.5, footZ: -0.34, footYaw: -20, knee: 54 }, R: { footPitch: 6 } }, BOARD_SCOOP)

/**
 * A turn of the board with what she does meanwhile: from the kick or the scoop that sends it off she draws up into `top`, moves on to `far` while it still turns below her, and
 * stamps it down with long legs. She never waits for it, because the slow motion falls into the second half of the turn.
 */
export function turning(spin: Omit<BoardSpin, 'act'>, top: Pose, far: Pose): BoardSpin {
  const { roll, yaw } = spin, kick = roll < 0 ? BOARD_HEEL : BOARD_FLICK
  // In a flip that also turns, one foot flicks while the other scoops.
  const start = spin.wrap ? BOARD_WRAP : roll === 0 ? BOARD_SCOOP : yaw === 0 ? kick : mix(kick, BOARD_SCOOP, 0.4)
  return { ...spin, act: acted([0.16, start], [0.5, top], [0.8, far], [1, BOARD_EXTEND]) }
}

/** The arms and the trunk of the grabs are solved so that the holding hand reaches its place on the deck. */
/** Back hand on the edge at her toes, between her feet. */
export const INDY = pose({
  hipX: -0.05, hipY: -0.166, hipZ: -0.033, hipPitch: 36, hipYaw: -76, hipRoll: -3, spinePitch: 52, spineYaw: 53, spineRoll: -23, headPitch: -26,
  L: { swing: 24, out: 112, elbow: 10, shrug: 8, footX: 0.042, footY: 0.368, footZ: -0.205, footPitch: -1, footYaw: -63, footRoll: -9, knee: 75, kneel: 0.035 },
  R: { swing: 43, out: 28, twist: -2, elbow: 1, wrist: 2, fist: 56, shrug: 19, footX: -0.027, footY: 0.356, footZ: 0.18, footPitch: 8, footYaw: 103, footRoll: 11, knee: 5 },
}, BOARD_STANCE)
/** Front hand on the edge at her heels, the back one thrown high. */
export const MELON = pose({
  hipX: -0.051, hipY: -0.161, hipZ: 0.004, hipPitch: -4, hipYaw: -76, hipRoll: 57, spinePitch: 42, spineYaw: 14, spineRoll: 36, headPitch: -20,
  L: { swing: 5, out: 62, twist: 29, elbow: 42, wrist: 2, fist: 56, shrug: 10, footX: 0.054, footY: 0.358, footZ: -0.219, footPitch: 6, footYaw: -57, footRoll: -3, knee: 36 },
  R: { swing: -30, out: 126, elbow: 10, shrug: 10, footX: -0.044, footY: 0.359, footZ: 0.196, footPitch: 7, footYaw: 87, footRoll: 3, knee: -21, kneel: 0.07 },
}, BOARD_STANCE)
/** Knees bent and below the board, which stands on edge with its underside ahead, her front hand on the edge by her heels and the back arm thrown up: from the video of `TAKES.method`, as she pulls it up. */
export const METHOD = pose({
  hipX: -0.055, hipY: -0.098, hipZ: 0.003, hipPitch: 24, hipYaw: -95, hipRoll: -16, spinePitch: 16, spineYaw: 19, spineRoll: 12, headPitch: -3, headYaw: 14,
  L: { swing: 1, out: 14, twist: 21, elbow: 4, wrist: -1, palm: -10, fist: 14, footX: 0.275, footY: 0.853, footZ: -0.328, footPitch: 20, footYaw: -3, footRoll: -32, knee: -22, kneel: 0.787 },
  R: { swing: 118, out: 32, twist: 32, elbow: 86, wrist: -8, fist: 14, shrug: 8, footX: -0.559, footY: 0.584, footZ: -0.305, footPitch: 51, footYaw: 82, footRoll: -1, knee: -20, kneel: 0.285 },
}, BOARD_STANCE)
/** Front hand on the nose, which she pulls up to her. */
const NOSEGRAB = pose({
  hipX: -0.06, hipY: -0.124, hipZ: 0.069, hipPitch: 15, hipYaw: -92, hipRoll: 21, spinePitch: 26, spineYaw: 20, spineRoll: 16, headPitch: -24,
  L: { swing: 56, out: 37, twist: 4, elbow: 7, wrist: -5, fist: 56, shrug: 2, footX: 0.06, footY: 0.456, footZ: -0.204, footPitch: 11, footYaw: -50, footRoll: 9, knee: 26, kneel: 0.096 },
  R: { swing: -46, out: 96, elbow: 8, shrug: 6, footX: -0.06, footY: 0.279, footZ: 0.188, footPitch: -2, footYaw: 98, footRoll: 9, knee: -29, kneel: 0.066 },
}, BOARD_STANCE)

/** Back hand behind her back leg, on the edge at her heels. */
export const STALEFISH = pose({
  hipX: 0.05, hipY: -0.264, hipZ: -0.014, hipPitch: -17, hipYaw: -69, hipRoll: -28, spinePitch: -10, spineYaw: -43, spineRoll: -31, headPitch: -26,
  L: { swing: 40, out: 104, elbow: 14, shrug: 8, footX: 0.049, footY: 0.335, footZ: -0.208, footPitch: 23, footYaw: -57, footRoll: -16, knee: 56, kneel: 0.03 },
  R: { swing: -52, out: 58, twist: 13, elbow: 30, palm: 9, wrist: 29, fist: 56, shrug: 12, footX: -0.088, footY: 0.303, footZ: 0.232, footPitch: 9, footYaw: 119, footRoll: -28, knee: -14, kneel: 0.101 },
}, BOARD_STANCE)
/** Front hand on the edge at her toes. */
const MUTE = pose({
  hipX: -0.027, hipY: -0.171, hipZ: -0.016, hipPitch: 43, hipYaw: -75, hipRoll: -7, spinePitch: 47, spineYaw: -48, spineRoll: 22, headPitch: -26,
  L: { swing: 67, out: 22, twist: 1, elbow: 0, palm: -2, wrist: -2, fist: 56, shrug: 18, footX: 0.029, footY: 0.373, footZ: -0.198, footPitch: 13, footYaw: -55, footRoll: -7, knee: 85 },
  R: { swing: -34, out: 118, elbow: 12, shrug: 8, footX: -0.031, footY: 0.338, footZ: 0.182, footPitch: 7, footYaw: 106, footRoll: 15, knee: -26, kneel: 0.17 },
}, BOARD_STANCE)
/**
 * The Japan air, after the photos that gave it its name (TransWorld Skateboarding, February and August 1985): a mute that she pulls up behind her back. Both knees point to the
 * ground, the board stands on edge behind her with its grip to her back, the front arm goes around the outside of the front knee to the toe edge, and hips and chest push forward.
 */
export const JAPAN = pose({
  hipX: 0.063, hipY: -0.005, hipZ: 0.148, hipPitch: -10, hipYaw: -91, hipRoll: -8, spinePitch: -30, spineYaw: 33, spineRoll: 13, headPitch: 6, headYaw: 30,
  L: { swing: -59, out: 38, twist: 9, elbow: 5, wrist: 32, palm: 30, fist: 56, shrug: 3, footX: 0.332, footY: 0.85, footZ: 0.018, footPitch: 52, footYaw: 6.7, footRoll: -54, knee: 83, kneel: 1.42 },
  R: { swing: -30, out: 128, elbow: 12, shrug: 8, footX: -0.199, footY: 0.792, footZ: 0.283, footPitch: 96, footYaw: 71.3, footRoll: 2, knee: 23, kneel: 2.01 },
}, BOARD_STANCE)
/** Hips and chest pushed further away from it, and the free arm thrown back. */
const JAPAN_FAR = pose({
  hipX: 0.123, hipY: 0.014, hipZ: 0.139, hipRoll: -6, spinePitch: -38, spineYaw: 37, spineRoll: 12,
  L: { swing: -69, out: 40, elbow: 2, wrist: 30, footY: 0.852, footYaw: 6.5, footRoll: -53, knee: 85, kneel: 1.456 }, R: { swing: -58, out: 120, footX: -0.181, footY: 0.795, footZ: 0.265, footYaw: 86.8, footRoll: -2, knee: 15 },
}, JAPAN)
/** Back hand on the tail, front leg pushed down and away. */
export const TAILGRAB = pose({
  hipX: -0.085, hipY: -0.234, hipZ: -0.067, hipPitch: 4, hipYaw: -61, hipRoll: -17, spinePitch: 38, spineYaw: -20, spineRoll: -16, headPitch: -26,
  L: { swing: 52, out: 100, elbow: 8, shrug: 8, footX: 0.035, footY: 0.254, footZ: -0.215, footPitch: 17, footYaw: -58, footRoll: -5, knee: 37, kneel: 0.08 },
  R: { swing: 33, out: 57, twist: 2, elbow: 0, palm: -3, wrist: 2, fist: 56, shrug: 2, footX: -0.047, footY: 0.453, footZ: 0.215, footPitch: 4, footYaw: 101, footRoll: -1, knee: -9 },
}, BOARD_STANCE)
/** An indy with the front leg stretched, so that the nose points down the road. */
export const NOSEBONE = pose({
  hipX: -0.092, hipY: -0.125, hipZ: 0.039, hipPitch: 39, hipYaw: -49, hipRoll: -8, spinePitch: 47, spineYaw: 64, spineRoll: -23, headPitch: -26,
  L: { swing: 58, out: 80, elbow: 4, shrug: 8, footX: 0.022, footY: 0.299, footZ: -0.249, footPitch: 10, footYaw: -49, footRoll: -2, knee: 85 },
  R: { swing: 56, out: 52, twist: 2, elbow: 1, palm: 3, wrist: 0, fist: 56, shrug: 7, footX: -0.028, footY: 0.421, footZ: 0.185, footPitch: 15, footYaw: 58, footRoll: -10, knee: 14 },
}, BOARD_STANCE)
/** Both hands on the nose. */
export const ROCKET = pose({
  hipX: -0.052, hipY: -0.124, hipZ: 0.063, hipPitch: 21, hipYaw: -88, hipRoll: 23, spinePitch: 49, spineYaw: 62, spineRoll: 15, headPitch: -24,
  L: { swing: 83, out: -1, twist: 2, elbow: 9, wrist: -23, fist: 56, shrug: 7, footX: 0.047, footY: 0.456, footZ: -0.209, footPitch: 6, footYaw: -67, footRoll: 8, knee: 21 },
  R: { swing: 89, out: -13, twist: 0, elbow: 0, palm: 5, wrist: -2, fist: 56, shrug: 1, footX: -0.054, footY: 0.279, footZ: 0.21, footPitch: -1, footYaw: 100, footRoll: -6, knee: -21, kneel: 0.12 },
}, BOARD_STANCE)
/** Back hand across to the nose. */
const CRAIL = pose({
  hipX: -0.055, hipY: -0.14, hipZ: 0.082, hipPitch: 12, hipYaw: -86, hipRoll: 18, spinePitch: 55, spineYaw: 76, spineRoll: 10, headPitch: -24,
  L: { swing: -30, out: 112, elbow: 10, footX: 0.035, footY: 0.455, footZ: -0.21, footPitch: 15, footYaw: -62, footRoll: 16, knee: 24 },
  R: { swing: 89, out: -8, twist: 4, elbow: 2, wrist: -7, fist: 56, shrug: 0, footX: -0.061, footY: 0.286, footZ: 0.192, footPitch: -2, footYaw: 99, footRoll: 3, knee: -23, kneel: 0.037 },
}, BOARD_STANCE)
/** One hand on each edge. */
const TRUCK_DRIVER = pose({
  hipX: -0.026, hipY: -0.237, hipZ: 0.087, hipPitch: 45, hipYaw: -24, hipRoll: -27, spinePitch: 54, spineYaw: -19, spineRoll: 9, headPitch: -26,
  L: { swing: 77, out: 30, twist: -6, elbow: 2, palm: -4, wrist: -45, fist: 56, shrug: 20, footX: 0.056, footY: 0.345, footZ: -0.19, footPitch: 30, footYaw: -39, footRoll: -11, knee: 62 },
  R: { swing: 83, out: -14, twist: 0, elbow: -1, palm: -4, wrist: -37, fist: 56, shrug: 18, footX: -0.025, footY: 0.335, footZ: 0.219, footYaw: 104, footRoll: 1, knee: 33, kneel: -0.04 },
}, BOARD_STANCE)
/** Back hand reaches between her knees to the edge at her heels, with the knees wide. */
const ROASTBEEF = pose({
  hipX: -0.011, hipY: -0.157, hipZ: 0.162, hipPitch: 42, hipYaw: -15, hipRoll: -34, spinePitch: 47, spineYaw: 77, spineRoll: -36, headPitch: -26,
  L: { swing: 10, out: 120, elbow: 10, shrug: 8, footX: 0.091, footY: 0.34, footZ: -0.206, footPitch: 7, footYaw: -37, footRoll: -12, knee: 51, kneel: 0.048 },
  R: { swing: 46, out: 44, twist: 14, elbow: 2, wrist: 19, fist: 56, shrug: 18, footX: -0.035, footY: 0.318, footZ: 0.215, footPitch: 31, footYaw: 102, footRoll: -10, knee: -4, kneel: 0.067 },
}, BOARD_STANCE)

// Three of them squatting with all wheels on the ground or a wall, where the board cannot tilt with her feet.
export const INDY_LOW = pose({
  hipX: -0.048, hipY: -0.515, hipZ: -0.03, hipPitch: 36, hipYaw: -76, hipRoll: -5, spinePitch: 56, spineYaw: 53, spineRoll: -20, headPitch: -26,
  L: { swing: 24, out: 112, elbow: 10, shrug: 8, footZ: -0.2, footYaw: -45, knee: 71, kneel: -0.033 },
  R: { swing: 56, out: 38, twist: -2, elbow: 1, palm: -1, wrist: -3, fist: 56, shrug: 21, footZ: 0.191, footYaw: 95, knee: 10, kneel: 0.086 },
}, BOARD_STANCE)
export const MELON_LOW = pose({
  hipX: -0.065, hipY: -0.532, hipZ: -0.002, hipPitch: -8, hipYaw: -78, hipRoll: 57, spinePitch: 43, spineYaw: 15, spineRoll: 39, headPitch: -20,
  L: { swing: 11, out: 62, twist: 25, elbow: 34, palm: -1, wrist: 8, fist: 56, shrug: 15, footZ: -0.2, footYaw: -49, knee: 32, kneel: -0.216 },
  R: { swing: -30, out: 126, elbow: 10, shrug: 10, footZ: 0.2, knee: -8, kneel: 0.12 },
}, BOARD_STANCE)
export const STALEFISH_LOW = pose({
  hipX: -0.001, hipY: -0.597, hipZ: -0.016, hipPitch: -2, hipYaw: -67, hipRoll: -30, spinePitch: -22, spineYaw: -35, spineRoll: -40, headPitch: -26,
  L: { swing: 40, out: 104, elbow: 14, shrug: 8, footX: 0.015, footZ: -0.191, footYaw: -18, knee: 37, kneel: 0.136 },
  R: { swing: -45, out: 57, twist: 4, elbow: 28, palm: 5, wrist: 20, fist: 56, shrug: 11, footX: -0.033, footZ: 0.187, footYaw: 130, knee: 0, kneel: -0.301 },
}, BOARD_STANCE)

/** A turn of her whole body in a double jump, with the grab that holds the board to her feet. */
export type Grab = { trick: Trick; name: string; pose: Pose; far?: Pose; hold?: Hold; take?: Take }
// How far she moves on in each of them. The hand stays where it holds the board, so her trunk and that arm are solved for it again.
/** The front leg pushes the nose down, and the free arm swings up behind her. */
const INDY_FAR = pose({
  hipX: -0.035, hipY: -0.171, hipZ: -0.024, hipYaw: -69, spinePitch: 61, spineYaw: 55, spineRoll: -19, headPitch: -12,
  L: { swing: -14, out: 138, elbow: 4, footX: 0.046, footY: 0.318, footZ: -0.213, footPitch: 7, footYaw: -56, footRoll: -12, knee: 73 },
  R: { swing: 56, out: 34, twist: -5, elbow: 0, palm: 1, wrist: -2, shrug: 16, footX: -0.016, footY: 0.402, footZ: 0.188, footPitch: 13, footYaw: 96, footRoll: 7, knee: 7 },
}, INDY)
/** The nose comes up with the front knee, and the back arm swings over her head. */
const MELON_FAR = pose({
  hipX: -0.046, hipY: -0.112, hipPitch: -3, hipYaw: -73, hipRoll: 58, spinePitch: 44, spineYaw: 7, headPitch: -6,
  L: { out: 52, twist: 26, elbow: 37, palm: 0, wrist: -3, shrug: 18, footX: 0.056, footY: 0.443, footZ: -0.215, footPitch: 7, footYaw: -56, footRoll: 0, knee: 34 },
  R: { swing: 24, out: 142, elbow: 4, footY: 0.319, footZ: 0.2, footPitch: 13, footYaw: 91, footRoll: 1, knee: -22, kneel: 0.05 },
}, MELON)
/** She opens up, and her arm goes higher. */
const METHOD_FAR = pose({
  hipX: -0.033, hipY: -0.125, hipZ: 0.037, hipPitch: 23, hipYaw: -96, hipRoll: -9, spinePitch: 9, spineYaw: 20, spineRoll: 11, headPitch: -4, headYaw: 11, headRoll: -2,
  L: { swing: -9, out: 29, twist: 20, elbow: 2, wrist: -1, palm: -7, fist: 14, footX: 0.285, footY: 0.796, footZ: -0.28, footPitch: 27, footYaw: -11, footRoll: -41, knee: -22, kneel: 0.751 },
  R: { swing: 120, out: 38, twist: 35, elbow: 86, wrist: -8, fist: 14, shrug: 13, footX: -0.554, footY: 0.519, footZ: -0.274, footPitch: 57, footYaw: 81, footRoll: 12, knee: -22, kneel: 0.025 },
}, METHOD)
/** She pulls the nose up to her, and the back arm rises. */
const NOSEGRAB_FAR = pose({
  hipX: -0.004, hipY: -0.077, hipZ: 0.09, hipPitch: 7, hipYaw: -79, hipRoll: 13, spinePitch: 35, spineYaw: 13, spineRoll: 14, headPitch: -12,
  L: { swing: 42, out: 32, twist: -1, elbow: 13, palm: 5, wrist: -10, shrug: -1, footX: 0.079, footY: 0.537, footZ: -0.228, footPitch: 10, footYaw: -49, footRoll: 3, knee: 20, kneel: 0.129 },
  R: { swing: -10, out: 134, footX: -0.053, footY: 0.257, footZ: 0.174, footPitch: 13, footYaw: 93, footRoll: 1, knee: -18, kneel: 0.072 },
}, NOSEGRAB)
/** The front leg stretches, and the back arm swings up and ahead. */
const MUTE_FAR = pose({
  hipX: -0.012, hipY: -0.176, hipZ: 0.01, hipPitch: 44, hipYaw: -65, hipRoll: -2, spinePitch: 55, spineYaw: -47, spineRoll: 24, headPitch: -14,
  L: { swing: 62, out: 19, twist: -3, elbow: 11, palm: -4, wrist: -11, shrug: 16, footX: 0.032, footY: 0.32, footZ: -0.203, footPitch: 19, footYaw: -53, footRoll: -14, knee: 89 },
  R: { swing: 10, out: 142, elbow: 4, footY: 0.385, footZ: 0.202, footPitch: 10, footYaw: 116, footRoll: 13, knee: -31, kneel: 0.206 },
}, MUTE)
/** The front leg stretches all the way, and the front arm rises against it. */
const TAILGRAB_FAR = pose({
  hipX: -0.063, hipY: -0.149, hipZ: -0.073, hipPitch: 8, hipYaw: -62, hipRoll: -20, spinePitch: 36, spineYaw: -19, spineRoll: -10, headPitch: -14,
  L: { swing: 18, out: 134, footX: 0.043, footY: 0.175, footZ: -0.222, footPitch: 21, footYaw: -59, footRoll: -9, knee: 38, kneel: 0.067 },
  R: { swing: 17, out: 49, twist: 6, elbow: 9, palm: -1, wrist: 3, shrug: -2, footX: -0.05, footY: 0.508, footZ: 0.199, footPitch: 9, footYaw: 96, footRoll: 3, knee: -18, kneel: 0.091 },
}, TAILGRAB)
/** The same with the front leg still longer. */
const NOSEBONE_FAR = pose({
  hipX: -0.058, hipY: -0.127, hipZ: 0.049, hipPitch: 41, hipYaw: -47, hipRoll: -19, spinePitch: 50, spineYaw: 63, spineRoll: -24, headPitch: -14,
  L: { swing: 20, out: 124, footX: 0.018, footY: 0.236, footZ: -0.295, footPitch: 7, footYaw: -53, footRoll: -4, knee: 84 },
  R: { swing: 54, out: 57, twist: 6, elbow: 4, palm: 0, wrist: 5, shrug: 5, footX: -0.023, footY: 0.444, footZ: 0.206, footPitch: 10, footYaw: 60, footRoll: -6, knee: 13 },
}, NOSEBONE)
/** Hardly more than a breath, because this one is right as it is: the free arm rises a little, and her knees ease the nose up. */
const STALEFISH_FAR = pose({
  hipX: 0.046, hipY: -0.273, hipZ: -0.006, hipPitch: -18, hipYaw: -63, spinePitch: -13, spineYaw: -48, spineRoll: -32, headPitch: -20,
  L: { swing: 20, out: 122, footX: 0.061, footY: 0.343, footZ: -0.213, footYaw: -55, footRoll: -13, knee: 50 },
  R: { swing: -47, out: 47, twist: 3, elbow: 37, palm: 2, wrist: 14, shrug: 15, footX: -0.076, footY: 0.281, footZ: 0.217, footPitch: 14, footYaw: 120, footRoll: -19, knee: -15, kneel: 0.026 },
}, STALEFISH)
/** Both hands pull the nose up while the back leg pushes the tail away. */
const ROCKET_FAR = pose({
  hipY: -0.04, hipZ: 0.128, hipPitch: 8, hipYaw: -72, hipRoll: 30, spinePitch: 46, spineYaw: 69, spineRoll: 6, headPitch: -8,
  L: { swing: 82, out: -9, twist: 5, elbow: 15, palm: -5, wrist: -2, shrug: 6, footX: 0.055, footY: 0.541, footZ: -0.232, footPitch: 3, footYaw: -54, footRoll: 11, knee: 16 },
  R: { swing: 83, out: -6, twist: 7, elbow: 1, palm: 3, wrist: 7, shrug: 0, footX: -0.051, footY: 0.258, footZ: 0.193, footPitch: -5, footYaw: 86, footRoll: -5, knee: -16, kneel: 0.104 },
}, ROCKET)
/** The nose comes up to the hand, and the front arm sweeps back. */
const CRAIL_FAR = pose({
  hipX: -0.03, hipY: -0.079, hipZ: 0.112, hipPitch: 6, hipYaw: -88, hipRoll: 20, spinePitch: 54, spineRoll: 12, headPitch: -12,
  L: { swing: -62, out: 128, footX: 0.067, footY: 0.542, footZ: -0.217, footPitch: 7, footYaw: -52, footRoll: 13, knee: 15, kneel: 0.066 },
  R: { swing: 86, out: -16, twist: -8, wrist: -12, shrug: 4, footX: -0.057, footY: 0.262, footPitch: 6, footYaw: 97, footRoll: -2, knee: -24, kneel: 0.055 },
}, CRAIL)
/** Both hands pull the board up, and she turns her knees around it. */
const TRUCK_DRIVER_FAR = pose({
  hipX: -0.007, hipY: -0.18, hipZ: 0.059, hipPitch: 49, hipYaw: -36, hipRoll: -20, spinePitch: 52, spineYaw: -13, spineRoll: 5, headPitch: -12,
  L: { swing: 70, out: 31, twist: -5, elbow: 0, palm: -9, wrist: -46, shrug: 16, footX: 0.062, footY: 0.435, footZ: -0.214, footPitch: 24, footYaw: -42, footRoll: -21, knee: 72 },
  R: { swing: 75, out: -16, twist: 6, elbow: 3, palm: -9, wrist: -42, shrug: 10, footX: -0.037, footY: 0.403, footZ: 0.188, footPitch: 3, footYaw: 114, footRoll: 7, knee: 47 },
}, TRUCK_DRIVER)
/** The front knee opens, and the front arm swings up behind her. */
const ROASTBEEF_FAR = pose({
  hipY: -0.144, hipPitch: 39, hipYaw: -20, hipRoll: -37, spinePitch: 60, spineYaw: 83, spineRoll: -39, headPitch: -12,
  L: { swing: -24, out: 138, footX: 0.119, footY: 0.396, footZ: -0.228, footPitch: 4, footRoll: -9, knee: 61, kneel: 0.032 },
  R: { swing: 37, out: 40, twist: 20, elbow: 11, palm: 3, wrist: 9, footX: -0.018, footY: 0.279, footZ: 0.205, footPitch: 26, footYaw: 95, footRoll: -8, knee: 12, kneel: 0.03 },
}, ROASTBEEF)
export const BOARD_GRABS: readonly Grab[] = [
  { trick: 'spin', name: 'Indy 360!', pose: INDY, far: INDY_FAR, hold: 'feet' },
  { trick: 'back', name: 'Method air!', pose: METHOD, far: METHOD_FAR, hold: 'feet', take: TAKES.method },
  { trick: 'side', name: 'Melon side flip!', pose: MELON, far: MELON_FAR, hold: 'feet' },
  { trick: 'front', name: 'Nosegrab front flip!', pose: NOSEGRAB, far: NOSEGRAB_FAR, hold: 'feet' },
  { trick: 'cork', name: 'Stalefish cork 720!', pose: STALEFISH, far: STALEFISH_FAR, hold: 'feet' },
  { trick: 'pike', name: 'Truck driver flip!', pose: TRUCK_DRIVER, far: TRUCK_DRIVER_FAR, hold: 'feet' },
  { trick: 'twist', name: 'Mute full twist!', pose: MUTE, far: MUTE_FAR, hold: 'feet' },
  { trick: 'spire', name: 'Rocket 720!', pose: ROCKET, far: ROCKET_FAR, hold: 'feet' },
  { trick: 'layout', name: 'Tailgrab backflip!', pose: TAILGRAB, far: TAILGRAB_FAR, hold: 'feet' },
  { trick: 'flat', name: 'Japan flat spin!', pose: JAPAN, far: JAPAN_FAR, hold: 'toe edge' },
  { trick: 'webster', name: 'Roastbeef front flip!', pose: ROASTBEEF, far: ROASTBEEF_FAR, hold: 'feet' },
  { trick: 'misty', name: 'Crail misty flip!', pose: CRAIL, far: CRAIL_FAR, hold: 'feet' },
  { trick: 'superman', name: 'Nosebone roll!', pose: NOSEBONE, far: NOSEBONE_FAR, hold: 'feet' },
  { trick: 'butterfly', name: 'Melon butterfly!', pose: MELON, far: MELON_FAR, hold: 'feet' },
  { trick: 'gainer', name: 'Indy gainer!', pose: INDY, far: INDY_FAR, hold: 'feet' },
]
/** How much of a grab she shows, `t` from 0 to 1. */
export function grabbing(t: number): number {
  return smooth(0, 0.18, t) * (1 - smooth(0.78, 1, t))
}
/** Her shape in one of them, `t` from 0 to 1. One from a video goes back to her own shape from `leaves` on. */
export function boardGrabShape({ pose: grab, far, take }: Grab, t: number, leaves?: number): Pose {
  if (take) return mix(t < 0.5 ? BOARD_TUCK : BOARD_EXTEND, take.shape(t, STAND), take.shown(t, leaves))
  return mix(mix(BOARD_TUCK, movedOn(grab, far, t), smooth(0, 0.18, t)), BOARD_EXTEND, smooth(0.78, 1, t))
}

/** Back truck on the rail, nose in the air, her weight over the tail. */
const FIVE_O = pose({
  hipX: -0.069, hipY: -0.29, hipZ: 0.132, hipPitch: 13, hipYaw: -62, hipRoll: 1, spinePitch: 18, spineYaw: 21, spineRoll: 5, headPitch: -10,
  L: { swing: 34, out: 92, elbow: 10, footY: 0.15, footZ: -0.191, footYaw: -50, knee: 38 }, R: { swing: -26, out: 70, elbow: 22, footZ: 0.203, footYaw: 97, knee: -23 },
}, BOARD_GRIND)
/** Front truck on the rail, tail in the air, chest over the nose. */
const NOSEGRIND = pose({
  hipX: -0.079, hipY: -0.256, hipZ: -0.138, hipPitch: 22, hipYaw: -64, hipRoll: 1, spinePitch: 30, spineYaw: 21, spineRoll: 1, headPitch: -22,
  L: { swing: 20, out: 66, elbow: 24, knee: 39 }, R: { swing: -34, out: 104, elbow: 8, footY: 0.15, footZ: 0.19, knee: -25 },
}, BOARD_GRIND)
/** The board lies across the rail on its belly, with the trucks on both sides, so she stands lower by their height. */
const BOARDSLIDE = pose({
  hipX: 0, hipY: -0.36, hipZ: 0.05, hipPitch: 22, hipYaw: 10, spinePitch: 18, spineYaw: 6, headPitch: -22, headYaw: -10,
  L: { footX: 0.215, footY: -RAIL_SINK, footZ: 0, footYaw: 14, knee: 16, swing: 20, out: 88, elbow: 12 },
  R: { footX: 0.215, footY: -RAIL_SINK, footZ: 0, footYaw: 8, knee: 16, swing: 8, out: 92, elbow: 12 },
}, BOARD_STANCE)
/** Only the tail lies on the rail. The rest of the board hangs out to her left, and she leans back over the rail. */
const TAILSLIDE = pose({
  hipX: -0.19, hipY: -0.38, hipZ: 0.04, hipRoll: 5, spineRoll: 8,
  L: { footX: 0.55, footY: -RAIL_SINK + 0.05, swing: 34, out: 74, elbow: 16 },
  R: { footX: -0.12, footY: -RAIL_SINK, swing: -6, out: 106, elbow: 8 },
}, BOARDSLIDE)

/** The same with the nose on the rail and the tail hanging out to her right. */
const NOSESLIDE = pose({
  hipX: 0.19, hipY: -0.38, hipZ: 0.04, hipRoll: -5, spineRoll: -8,
  L: { footX: -0.12, footY: -RAIL_SINK, swing: 24, out: 106, elbow: 8 },
  R: { footX: 0.55, footY: -RAIL_SINK + 0.05, swing: 10, out: 74, elbow: 16 },
}, BOARDSLIDE)
/** Front truck on the rail with the board across it at an angle, tail in the air. */
const CROOKED = pose({
  hipX: -0.02, hipY: -0.32, hipZ: -0.1, hipPitch: 26, spinePitch: 20, headPitch: -22,
  L: { footX: -0.02, footY: 0.009, footZ: -0.076, swing: 24, out: 74, elbow: 20 }, R: { footX: 0.192, footY: 0.076, footZ: 0.312, swing: -30, out: 104, elbow: 8 },
}, BOARD_GRIND)
/** Back truck on the rail, the nose dipped down beside it. */
const SMITH = pose({
  hipY: -0.321, hipZ: 0.045, hipPitch: 18, hipYaw: -60, hipRoll: -1, spineYaw: 19, spineRoll: 1, headPitch: -14,
  L: { swing: 30, out: 76, elbow: 14, footX: 0.182, footY: -0.088, footZ: -0.352, footYaw: -65, knee: 27, kneel: -0.171 }, R: { swing: -24, out: 96, elbow: 10, footX: -0.026, footY: -0.013, footZ: 0.069, footYaw: 83, knee: -29 },
}, BOARD_GRIND)
/** The board stands steep across the rail on its back truck, and she hangs back from it. */
const BLUNTSLIDE = pose({
  hipX: -0.084, hipY: -0.229, hipZ: 0.077, hipPitch: 17, hipYaw: 17, hipRoll: -1, spinePitch: 27, spineYaw: -1, spineRoll: -2, headPitch: -24,
  L: { swing: 34, out: 80, elbow: 14, footX: 0.342, footY: 0.283, footYaw: -3, footRoll: 34, knee: 6, kneel: 0.159 }, R: { swing: -10, out: 104, elbow: 8, footX: 0.021, footY: 0.018, footYaw: -3, footRoll: -34, knee: 26, kneel: -0.148 },
}, BOARDSLIDE)
/** The board lies upside down across the rail, and she stands on its belly between the trucks. */
const DARKSLIDE = pose({
  hipY: -0.33, hipPitch: 18, spinePitch: 14,
  L: { footX: 0.17, footY: -0.091, swing: 10, out: 98, elbow: 8 }, R: { footX: 0.17, footY: -0.091, swing: -4, out: 100, elbow: 8 },
}, BOARDSLIDE)

/** A way to ride a rail on the board, and what a tap adds to it, with the board as it is. In `over` ones it lies upside down. */
type RailRide = { name: string; pose: Pose; tap: Style; over?: boolean }
/** `lead` is how she winds up for the tap, and `far` how far she has moved on in it before she goes back, both as changes to its shape. */
function railRide(name: string, shape: Pose, tap: Values, { lead, far, over }: { lead?: Values; far?: Values; over?: boolean } = {}): RailRide {
  const peak = pose(tap, shape)
  return { name, pose: shape, tap: { name, pose: peak, ...(lead ? { act: acted([0.08, pose(lead, peak)], [0.26, peak], [0.64, pose(far ?? {}, peak)]) } : { far: far && pose(far, peak) }) }, over }
}
/** They take turns, one for each rail. Hands that hold something are solved like those of the grabs. */
export const BOARD_GRINDS: readonly RailRide[] = [
  // Sit back over the trucks to counter the reach to the toe edge. She only keeps her balance in it, with the front arm and her shoulders.
  railRide('50-50', BOARD_GRIND, {
    hipX: -0.129, hipY: -0.555, hipZ: 0.188, hipPitch: 35, hipYaw: -43, hipRoll: -13, spinePitch: 50, spineYaw: 53, spineRoll: 10, headPitch: -26,
    L: { swing: -10, out: 112, elbow: 8, shrug: 8, footZ: -0.2, footYaw: -47, knee: 77, kneel: -0.082 }, R: { swing: 43, out: 34, twist: 6, elbow: 0, palm: 1, wrist: 8, fist: 56, footZ: 0.2, footYaw: 81, knee: 15, kneel: -0.143 },
  }, {
    far: { hipX: -0.134, hipY: -0.535, hipZ: 0.168, hipPitch: 37, hipRoll: -12, spinePitch: 53, spineYaw: 60, spineRoll: 4, headPitch: -19, L: { swing: 8, out: 126, elbow: 4, knee: 78 }, R: { swing: 36, out: 38, twist: 0, elbow: 5, palm: 2, wrist: -5, shrug: 1, footYaw: 82, knee: 10, kneel: -0.003 } },
  }),
  // Leaning back with both arms thrown high.
  railRide('boardslide', BOARDSLIDE, { hipY: -0.3, hipZ: 0.12, hipPitch: 0, spinePitch: -16, headPitch: -6, both: { swing: 10, out: 146, elbow: 6, shrug: 12 } }, {
    lead: { hipY: -0.46, hipPitch: 20, spinePitch: 34, headPitch: -20, both: { swing: 40, out: 24, elbow: 40, shrug: 0 } }, far: { spinePitch: -22, both: { out: 156 } },
  }),
  // Front hand on the nose that is up in the air.
  railRide('5-0', FIVE_O, {
    hipX: -0.062, hipY: -0.477, hipZ: 0.083, hipPitch: 11, hipYaw: -93, hipRoll: -2, spinePitch: 42, spineYaw: 4, spineRoll: 38, headPitch: -26,
    L: { swing: 47, out: 52, twist: 75, elbow: 29, palm: -4, wrist: -13, fist: 56, shrug: 11, footX: 0.033, footYaw: -44, knee: 45 }, R: { swing: -50, out: 118, elbow: 8, shrug: 8, footZ: 0.208, knee: -24, kneel: 0.251 },
  }, {
    lead: { hipX: -0.054, hipY: -0.491, hipZ: 0.086, hipPitch: 9, hipYaw: -92, hipRoll: -1, spinePitch: 17, spineYaw: 7, spineRoll: -5, L: { swing: 20, out: 96, twist: 0, elbow: 20, footX: 0.029, footZ: -0.193, footYaw: -38, knee: 41, kneel: 0.048 }, R: { swing: 10, out: 90, footYaw: 100, kneel: 0.202 } }, far: { hipX: -0.059, hipY: -0.484, hipZ: 0.091, hipPitch: 9, hipYaw: -92, spinePitch: 43, spineYaw: 5, spineRoll: 36, headPitch: -32, L: { swing: 53, out: 62, twist: 68, elbow: 28, palm: 9, wrist: -2, shrug: 6, footZ: -0.193, footYaw: -45, knee: 46 }, R: { swing: -58, out: 132, knee: -25, kneel: 0.128 } },
  }),
  // Bent low over the nose, both arms swept back like wings.
  railRide('crooked grind', CROOKED, {
    hipY: -0.44, hipZ: -0.06, hipPitch: 40, spinePitch: 18, headPitch: -36, L: { swing: -58, out: 34, elbow: 4 }, R: { swing: -58, out: 34, elbow: 4 },
  }, {
    lead: { hipY: -0.3, hipPitch: 16, spinePitch: -4, headPitch: -10, both: { swing: 50, out: 60, elbow: 20 } }, far: { hipPitch: 48, both: { swing: -70, out: 40 } },
  }),
  // Sitting back from it as if it were nothing, both hands behind her head.
  railRide('tailslide', TAILSLIDE, { hipY: -0.42, hipPitch: 6, spinePitch: -14, spineRoll: 12, headPitch: -4, both: { swing: 150, out: 66, elbow: 118, twist: 30, fist: 20, shrug: 8 } }, {
    lead: { hipPitch: 24, spinePitch: 30, headPitch: -20, both: { swing: 20, out: 60, elbow: 20, twist: 0, shrug: 0 } }, far: { spinePitch: -20, spineRoll: 18, both: { out: 74 } },
  }),
  // Back hand on the tail that is up in the air, the front arm straight out before her.
  railRide('nosegrind', NOSEGRIND, {
    hipX: -0.135, hipY: -0.537, hipZ: -0.05, hipPitch: 5, hipYaw: -67, hipRoll: -7, spinePitch: 33, spineYaw: 11, spineRoll: -30, headPitch: -26,
    L: { swing: 118, out: -14, elbow: 4, knee: 34, kneel: 0.107 }, R: { swing: -19, out: 68, twist: 24, elbow: 26, palm: 13, wrist: -4, fist: 56, shrug: 7, footYaw: 84, knee: -14, kneel: -0.206 },
  }, {
    lead: { hipX: -0.129, hipZ: -0.037, hipPitch: 6, hipYaw: -71, hipRoll: -1, spinePitch: 17, spineRoll: 2, L: { swing: -20, out: 90, twist: 0, elbow: 10, knee: 40 }, R: { swing: -30, out: 90, twist: 0, footYaw: 83, knee: -27, kneel: -0.005 } }, far: { hipX: -0.142, hipY: -0.532, hipZ: -0.043, hipPitch: 4, hipYaw: -64, hipRoll: -9, spinePitch: 36, spineYaw: 6, spineRoll: -28, headPitch: -32, L: { swing: 126, knee: 31 }, R: { swing: -9, out: 70, twist: 39, elbow: 28, palm: 7, wrist: -7, knee: -10 } },
  }),
  // Chest out and one arm high, the other trailing.
  railRide('smith grind', SMITH, { hipX: -0.079, hipY: -0.411, hipZ: 0.051, hipPitch: 0, hipYaw: -72, hipRoll: 1, spinePitch: -7, spineYaw: 32, spineRoll: -3, headPitch: -4, L: { swing: 20, out: 150, elbow: 6, shrug: 12, footX: 0.185, footZ: -0.36, footYaw: -68, knee: 29, kneel: -0.301 }, R: { swing: -50, out: 60, elbow: 6, footX: -0.023, footYaw: 89, knee: -51, kneel: 0.083 } }, {
    lead: { hipX: -0.084, hipY: -0.462, hipZ: 0.039, hipPitch: 15, spinePitch: 42, spineYaw: 30, spineRoll: 1, headPitch: -18, L: { swing: 40, out: 20, elbow: 40, shrug: 0, footZ: -0.363, knee: 26 }, R: { swing: 30, out: 40, footYaw: 93 } }, far: { spinePitch: -14, spineRoll: -4, L: { out: 160, knee: 28 } },
  }),
  // Front hand on the nose beside her.
  railRide('bluntslide', BLUNTSLIDE, {
    hipX: -0.116, hipY: -0.351, hipZ: 0.133, hipPitch: 1, hipYaw: -15, hipRoll: 15, spineYaw: 5, spineRoll: 18,
    L: { swing: -12, out: 54, twist: 0, elbow: 51, palm: 15, wrist: -21, fist: 56, footX: 0.325, footYaw: 16, knee: 7, kneel: 0.049 }, R: { swing: -10, out: 138, elbow: 8, shrug: 8, footX: 0.01, footYaw: 10, knee: 14, kneel: -0.004 },
  }, {
    lead: { hipX: -0.114, spinePitch: 3, spineRoll: -6, L: { swing: 20, out: 90, elbow: 20 }, R: { swing: 30, out: 40, elbow: 30, footYaw: 9, knee: 15 } }, far: { hipPitch: 2, hipYaw: -14, spinePitch: 26, spineYaw: 4, headPitch: -30, L: { wrist: -20, shrug: 0, knee: 5 }, R: { out: 150, footYaw: 9, knee: 16 } },
  }),
  // Tall and calm, arms crossed.
  railRide('darkslide', DARKSLIDE, { hipY: -0.17, hipPitch: 2, spinePitch: 0, headPitch: -8, ...CROSSED_ARMS }, {
    lead: { hug: 0, hipY: -0.34, spinePitch: 22, both: { swing: -10, out: 96, elbow: 14, twist: 0 } }, far: { spineYaw: 14, headYaw: 18 }, over: true,
  }),
  // Deep, leaning away with both arms to the other side.
  railRide('noseslide', NOSESLIDE, { hipY: -0.46, spineRoll: 20, headRoll: -10, L: { swing: 120, out: -56, elbow: 10 }, R: { swing: -40, out: 104, elbow: 5 } }, {
    lead: { hipY: -0.34, spinePitch: 26, spineRoll: -10, L: { swing: 10, out: 70, elbow: 10 }, R: { swing: 60, out: -10, elbow: 30 } }, far: { hipY: -0.5, spineRoll: 26, R: { out: 112 } },
  }),
]

/** An ollie with the front leg stretched out ahead and the back one folded, after Chris Haslam, as far as ankles go with both soles flat on the board. */
const BONED = pose({
  hipX: -0.112, hipY: -0.086, hipZ: 0.057, hipPitch: 0, hipYaw: -73, hipRoll: -12, spinePitch: 43, spineYaw: 5, spineRoll: 18, headPitch: -8, headYaw: 12, headRoll: 7,
  L: { swing: 32, out: 28, twist: -2, elbow: 28, wrist: -13, palm: 2, shrug: 14, footX: -0.097, footY: 0.386, footZ: -0.593, footPitch: 13, footYaw: -20, footRoll: -2, knee: 88, kneel: 0.442 },
  R: { swing: 39, out: 58, twist: 15, elbow: 45, wrist: -10, palm: 5, shrug: 3, footX: -0.079, footY: 0.441, footZ: -0.182, footPitch: -9, footYaw: 64, footRoll: 9, knee: -55, kneel: 0.135 },
}, BOARD_TUCK)
/** An ollie in which she twists the board across and back, against her shoulders. */
const SHIFTY = pose({ hipX: -0.065, hipY: 0.028, hipZ: 0.009, hipPitch: 27, hipYaw: -35, spinePitch: 30, spineYaw: -11, headYaw: 38, L: { footX: 0.14, footZ: -0.13, footYaw: -18, knee: 39 }, R: { footX: 0.1, footZ: 0.14, footYaw: 46, knee: -30 } }, BOARD_TUCK)
/** Tops of her ollies, in turn. */
export const BOARD_APEX: readonly Pose[] = [BOARD_TUCK, BONED, SHIFTY]
/** And where each has got to when her legs begin to reach for the road: the front foot has pushed the nose down level and the back knee has followed, or the twist has come back, and her arms have sunk. */
export const BOARD_APEX_FAR: readonly Pose[] = [
  pose({ hipX: -0.071, hipY: 0.064, hipPitch: 25, hipYaw: -64, spinePitch: 35, spineYaw: 9, spineRoll: 1, L: { swing: 8, out: 104, footY: 0.38, footZ: -0.24, knee: 37 }, R: { swing: 26, out: 92, footY: 0.4, knee: -20 } }, BOARD_TUCK),
  pose({
    hipX: -0.11, hipY: -0.062, hipZ: 0.036, hipPitch: 3, hipYaw: -84, hipRoll: -11, spinePitch: 44, spineYaw: 7, spineRoll: 19, headPitch: -9, headYaw: 19, headRoll: 12,
    L: { swing: 28, out: 31, twist: -14, elbow: 30, wrist: -13, palm: 2, shrug: 12, footX: 0.011, footY: 0.341, footZ: -0.557, footPitch: 4, footYaw: -22, footRoll: -17, knee: 88, kneel: 0.535 },
    R: { swing: 7, out: 61, twist: 6, elbow: 46, wrist: -9, palm: 5, shrug: 3, footX: -0.032, footY: 0.345, footZ: -0.108, footPitch: 1, footYaw: 50, footRoll: 6, knee: -50, kneel: 0.152 },
  }, BOARD_TUCK),
  pose({ hipX: -0.075, hipY: 0.073, hipPitch: 24, hipYaw: -61, spinePitch: 39, spineYaw: 22, spineRoll: 4, headYaw: 36, L: { swing: 18, out: 104, footX: 0.08, footY: 0.38, footZ: -0.19, footYaw: -38, knee: 43 }, R: { swing: 20, out: 98, footX: 0.001, footY: 0.4, footZ: 0.19, footYaw: 68 } }, SHIFTY),
]

/** Upside down on one hand, with the other on the board. */
export const INVERT = pose({
  hipX: 0.062, hipY: 0.224, hipZ: 0.097, hipPitch: 2, hipYaw: -61, hipRoll: 33, spinePitch: 2, spineYaw: -9, spineRoll: 26, headPitch: 14,
  L: { swing: -39, out: 45, twist: -13, elbow: 27, shrug: 16, wrist: 4, fist: 56, footY: 0.718, footZ: -0.214, knee: 47, footX: 0.054, footPitch: 24, footYaw: -49, footRoll: 1, kneel: 0.165 },
  R: { swing: 169, out: 8, elbow: 2, wrist: -46, fist: 0, shrug: 9, footY: 0.747, footZ: 0.169, knee: 3, footX: -0.094, footPitch: 20, footYaw: 55, footRoll: 11, kneel: 0.058, twist: -12, palm: 6 },
}, BOARD_STANCE)
/** One hand down on the track, her body stretched out low beside the board. */
export const BERT = pose({
  hipX: -0.175, hipY: -0.623, hipZ: 0.011, hipPitch: -23, hipYaw: -61, hipRoll: 33, spinePitch: 4, spineYaw: 3, spineRoll: 33, headPitch: -26,
  L: { swing: -28, out: 57, twist: 3, elbow: 0, wrist: -40, fist: 0 },
  R: { knee: -20, swing: 40, out: 104, elbow: 12 },
}, BOARD_STANCE)
/** Laid out to one side of the sliding board, her weight on the back hand, the other arm thrown up. */
export const LAYBACK = pose({
  hipX: 0.297, hipY: -0.701, hipZ: 0.334, hipPitch: -26, hipYaw: -18, hipRoll: -52, spinePitch: 3, spineYaw: -10, spineRoll: -4, headPitch: 16, headYaw: 21, headRoll: 22,
  L: { swing: 11, out: 144, twist: 0, elbow: 8, wrist: -14, fist: 8, shrug: 12, footX: 0.193, footZ: -0.017, footYaw: 54, knee: 7 },
  R: { swing: -40, out: 55, twist: 1, elbow: 18, palm: 7, wrist: -92, fist: 0, shrug: -4, footX: 0.233, footZ: -0.001, footYaw: -11, knee: -6, kneel: 0.114 },
}, BOARD_STANCE)
/** Over her toes first, with the hand lifted that she is about to put down. */
const LAYBACK_FROM = pose({
  hipX: -0.07, hipY: -0.434, hipZ: 0.11, hipPitch: 31, hipYaw: 16, hipRoll: 11, spinePitch: 19, spineYaw: 25, spineRoll: 13, headPitch: -26, headYaw: -20,
  L: { swing: 20, out: 40, elbow: 40, footX: 0.199, footZ: -0.01, footYaw: 41, knee: 11 }, R: { swing: 40, out: 84, elbow: 24, wrist: -20, fist: 10, shrug: 8, footX: 0.22, footYaw: 5, knee: 9 },
}, BOARD_SLIDE)
/** Around the hand on the road, the free arm sweeping over her. */
const LAYBACK_FAR = pose({ hipX: 0.303, hipY: -0.728, hipZ: 0.386, hipPitch: -24, hipYaw: -16, hipRoll: -43, spinePitch: 2, spineYaw: -7, spineRoll: -11, headYaw: 6, headRoll: 16, L: { swing: 56, out: 126, elbow: 12, footX: 0.212, footYaw: 52, knee: 13, kneel: 0.092 }, R: { out: 52, twist: 6, elbow: 19, palm: -7, wrist: -91, shrug: 0, footX: 0.262, footZ: -0.004, footYaw: -26, knee: -4, kneel: 0.326 } }, LAYBACK)
/** A powerslide with the back hand planted behind the board and the other one stretched out the other way, as low as the rest of her. */
const COLEMAN = pose({
  hipX: 0.008, hipY: -0.664, hipZ: 0.171, hipPitch: -14, hipYaw: 14, hipRoll: -35, spinePitch: -6, spineYaw: -11, spineRoll: -36, headPitch: -34, headYaw: -14,
  L: { swing: 29, out: 23, twist: -49, elbow: 4, wrist: -14, fist: 8, footX: 0.202, footZ: 0, footYaw: 13, knee: 14 },
  R: { swing: -68, out: 59, twist: -11, elbow: 5, palm: -26, wrist: -61, fist: 0, shrug: 1, footX: 0.203, footZ: 0, footYaw: 4, knee: 15, kneel: -0.311 },
}, BOARD_STANCE)
/** Reaching over the nose, before she throws herself back onto the hand. */
const COLEMAN_FROM = pose({
  hipY: -0.463, hipZ: -0.002, hipPitch: 48, hipYaw: -2, hipRoll: 2, spinePitch: 23, spineYaw: -33, spineRoll: -13, headPitch: -34, headYaw: 10,
  L: { swing: 66, out: 58, elbow: 12, footX: 0.203, footZ: -0.009, footYaw: 38, knee: 11, kneel: 0.111 }, R: { swing: 40, out: 46, elbow: 34, wrist: -20, footX: 0.221, footYaw: 4, knee: 26, kneel: -0.301 },
}, BOARD_SLIDE)
/** Pushing the board further out ahead of the hand. */
const COLEMAN_FAR = pose({ hipX: 0.011, hipY: -0.648, hipZ: 0.144, hipPitch: -12, hipYaw: 21, hipRoll: -37, spinePitch: -10, spineYaw: -18, headYaw: 4, L: { swing: 14, out: 40, footZ: -0.02, footYaw: 18, knee: 17, kneel: 0.052 }, R: { swing: -73, out: 64, twist: -12, elbow: 8, palm: -28, wrist: -66, footYaw: 9 } }, COLEMAN)
/** The free arm goes on up, and her shoulders turn open around the hand on the wall. */
const BERT_FAR = pose({ hipX: -0.177, hipY: -0.665, hipZ: 0.019, hipPitch: -25, hipYaw: -54, hipRoll: 28, spinePitch: 8, spineYaw: -7, headPitch: -12, L: { swing: -29, out: 50, twist: 6, elbow: 3, palm: -4, wrist: -46, shrug: 3, footYaw: -49, knee: 39 }, R: { swing: -14, out: 136, elbow: 4, footZ: 0.204, footYaw: 94, kneel: 0.032 } }, BERT)
/** The legs change places above her while she stands on the hand. */
const INVERT_FAR = pose({
  hipX: 0.086, hipY: 0.23, hipZ: 0.077, hipPitch: 5, hipYaw: -60, hipRoll: 32, spinePitch: -7, spineYaw: -13, spineRoll: 27, headPitch: 0,
  L: { out: 32, twist: 23, elbow: 34, wrist: 10, shrug: 15, footY: 0.808, knee: 43, footX: 0.08, footZ: -0.201, footPitch: 26, footYaw: -42, footRoll: -8, kneel: 0.091, palm: 9 },
  R: { swing: 164, twist: -11, footY: 0.66, footX: -0.044, footZ: 0.207, footPitch: 28, footYaw: 77, footRoll: -1, knee: -9, kneel: 0.157, out: 7, elbow: 1, shrug: 4, palm: -7 },
}, INVERT)
/** She sits back from the wall on her grip, and the front arm rises. */
const WALL_STALEFISH_FAR = pose({ hipX: 0.006, hipY: -0.587, hipPitch: -5, hipYaw: -60, hipRoll: -35, spineYaw: -43, headPitch: -12, L: { swing: 0, out: 138, footX: 0.007, footZ: -0.183, footYaw: -7, kneel: 0.01 }, R: { swing: -42, out: 64, twist: 13, elbow: 33, palm: 3, wrist: 6, shrug: 12, footZ: 0.18, footYaw: 132, knee: 11, kneel: -0.373 } }, STALEFISH_LOW)
const SLIDE_360 = pose({ hipY: -0.54, hipPitch: 15, hipRoll: -6, spinePitch: 29, L: { swing: 30, out: 104, elbow: 6 }, R: { swing: -20, out: 104, elbow: 6 } }, BOARD_SLIDE)
/** Standing up tall on the wall before she drops onto the board. */
const WALL_GRAB_FROM = pose({ hipY: -0.286, hipZ: -0.035, hipYaw: -78, hipRoll: -3, spinePitch: 4, spineYaw: -20, L: { swing: 20, out: 60, elbow: 30, footYaw: -46, knee: 72 }, R: { swing: -30, out: 88, elbow: 14, footZ: 0.194, footYaw: 90 } }, INDY_LOW)
const WALL_GRAB_FAR = pose({ hipX: -0.05, hipY: -0.526, hipZ: -0.034, hipYaw: -78, hipRoll: -3, spinePitch: 52, headPitch: INDY_LOW.headPitch - 8, L: { swing: INDY_LOW.swingL - 18, out: INDY_LOW.outL + 14, footYaw: -46, knee: 72 }, R: { swing: 54, out: 36, elbow: 0, palm: 0, wrist: -2, shrug: 19, footYaw: 97, knee: 8 } }, INDY_LOW)

// Shapes above a turning board. Both feet stay at least as high as in the first one, or it would hit them.
/** Knees apart like a frog, hands low between them. */
export const FROG = pose({ hipPitch: 34, spinePitch: 30, L: { footX: 0.12, knee: 58, swing: 38, out: 44, elbow: 30 }, R: { swing: 20, out: 52, elbow: 34, footX: 0.043, footY: 0.44, footZ: 0.23, footPitch: 4, footYaw: 86, footRoll: 5, knee: -49 } }, BOARD_FLIP_POSE)
/** Leaning back over her heels, front leg kicked out. */
const KICKED = pose({ hipX: -0.10, hipPitch: 4, spinePitch: 8, headPitch: 14, L: { footX: -0.10, footY: 0.52, footZ: -0.30, footPitch: -10, swing: 58, out: 80 }, R: { swing: 14, out: 116, elbow: 24, footY: 0.446, footZ: 0.233, footPitch: 7, footYaw: 100, knee: -33 } }, BOARD_FLIP_POSE)
/** Front knee at her chest, back leg trailing, so that the board passes between her legs. */
const SCISSORED = pose({ hipZ: 0.06, hipPitch: 7, hipRoll: -9, L: { footY: 0.62, footZ: -0.30, swing: -18, out: 88 }, R: { footY: 0.44, footZ: 0.32, footPitch: 24, swing: 42, out: 96 } }, BOARD_FLIP_POSE)
/** Both knees up to her chest and both arms thrown high, for the big ones. */
export const HIGH = pose({ hipY: 0.02, hipPitch: 18, hipRoll: -10, spinePitch: 21, headPitch: 14, L: { footY: 0.58, knee: 48, swing: 20, out: 132, elbow: 20, shrug: 8 }, R: { swing: -6, out: 138, elbow: 18, shrug: 8, footX: -0.034, footY: 0.594, footZ: 0.244, footPitch: 20 } }, BOARD_FLIP_POSE)
/** Shoulders turned against the board. */
const WOUND = pose({ hipYaw: -40, spineYaw: 34, headYaw: 14, L: { swing: -30, out: 74, elbow: 24 }, R: { swing: 56, out: 66, elbow: 28, footX: -0.046, footY: 0.45, footZ: 0.24, footPitch: 10, footYaw: 98, footRoll: 5, knee: -34 } }, BOARD_FLIP_POSE)

/** Legs together and straight, arms spread, the board held out to the side in the back hand. */
const CHRIST = pose({
  hipY: 0.05, hipPitch: -4, spinePitch: -8, spineYaw: 10, headPitch: -8,
  L: { footX: 0.005, footY: 0.127, footZ: -0.048, footPitch: 56, footYaw: -28, knee: 23, swing: 0, out: 98, elbow: 2, fist: 4, shrug: 4 },
  R: { footX: 0.05, footY: 0.127, footZ: 0.028, footPitch: 56, footYaw: 40, knee: -11, swing: 0, out: 96, elbow: 2, fist: 60, shrug: 4 },
}, BOARD_STANCE)
/** The board on its nose in the front hand, while she takes a long step through the air. */
const AIRWALK = pose({
  hipY: 0.03, hipPitch: 14, hipYaw: -50, spinePitch: 14, spineYaw: 6, headPitch: -14,
  L: { footX: -0.046, footY: 0.421, footZ: -0.52, footPitch: -4, footYaw: -21, knee: 16, swing: 72, out: 40, elbow: 18, fist: 60 },
  R: { footX: 0.035, footY: 0.4, footZ: 0.579, footPitch: 36, footYaw: 102, footRoll: -5, knee: -30, swing: -30, out: 130, elbow: 8, fist: 6, shrug: 10 },
}, BOARD_STANCE)
/** The back hand pulls the tail up while the back leg kicks away behind it. Only the front foot stays on the board. */
const BENIHANA = pose({
  hipX: -0.088, hipY: 0.033, hipZ: -0.146, hipPitch: -4, hipYaw: -69, hipRoll: -20, spinePitch: 29, spineYaw: 23, spineRoll: -1, headPitch: -10,
  L: { footX: 0.001, footY: 0.444, footZ: -0.208, footYaw: -30, footPitch: 20, knee: 27, swing: 115, out: -31, elbow: 4 },
  R: { footX: 0.254, footY: 0.666, footZ: 0.484, footPitch: 12, footYaw: 89, knee: -27, swing: -23, out: 34, elbow: 12, twist: 36, shrug: 5, wrist: 1, fist: 56 },
}, BOARD_STANCE)
/** The front leg out of the way, over the heel side, while the board goes around the back foot. */
const WRAPPING = pose({
  hipY: 0.03, hipPitch: 18, spinePitch: 18, headPitch: 10,
  L: { footX: 0.34, footY: 0.66, footZ: -0.36, footYaw: -20, footPitch: 10, knee: 60, swing: 10, out: 118, elbow: 14, shrug: 6 }, R: { swing: 20, out: 108, elbow: 12, footY: 0.432, footZ: 0.209, footPitch: 10 },
}, BOARD_FLIP_POSE)
/** On her back along the board while that slides sideways, so that all of her is seen: one arm behind her head, one knee up. */
const COFFIN = pose({
  hipY: -0.83, hipPitch: -78, hipYaw: 78, spinePitch: -6, headPitch: 24,
  L: { swing: 150, out: 34, twist: 30, elbow: 120, fist: 20, footX: 0.762, footY: 0.085, footZ: -0.126, footPitch: -40, footYaw: 94, footRoll: 13, knee: -5 },
  R: { footX: -0.377, footY: 0.04, footZ: -0.152, footPitch: -20, footYaw: -78, knee: -78, swing: 10, out: 20, elbow: 60, twist: 50, fist: 10 },
})
/** Sitting down onto it. */
const COFFIN_FROM = pose({ hipX: 0.04, hipY: -0.58, hipZ: 0.1, hipPitch: 6, hipYaw: 40, spinePitch: 34, headPitch: -16, L: { swing: 40, out: 50, elbow: 40, footX: 0.26, footY: 0.03, footZ: -0.02, footPitch: 0, footYaw: 78, footRoll: 0 }, R: { swing: -40, out: 40, elbow: 20, footX: 0.16, footY: 0.03, footZ: -0.1, footPitch: 0, footYaw: -34, knee: -20 } }, COFFIN)
const COFFIN_FAR = pose({ headPitch: 12, L: { footY: 0.165 }, R: { footX: -0.33, swing: 24, out: 30 } }, COFFIN)

/** The knees come up below her while she stays at the height she has, and the front arm is already back beside the knee that it has to go around. */
const JAPAN_FROM = pose({
  hipX: 0.02, hipY: 0, hipZ: 0.05, hipPitch: 8, hipYaw: -82, hipRoll: -6, spinePitch: 14, spineYaw: 10, spineRoll: 14, headPitch: -6,
  L: { swing: -38, out: 36, twist: 8, elbow: 4, wrist: 20, palm: 20, shrug: 6, footY: 0.5, footZ: -0.2, knee: 80 }, R: { swing: 20, out: 88, elbow: 24, footY: 0.49, footZ: 0.2, knee: -10 },
}, MUTE)
const BENIHANA_FROM = pose({ hipRoll: 0, spinePitch: 10, spineYaw: -10, L: { swing: -10, out: 50, elbow: 20 }, R: { swing: -30, out: 70, elbow: 20, twist: 0 } }, BENIHANA)
const BENIHANA_FAR = pose({ L: { swing: 126 }, R: { footX: 0.353, footY: 0.754, footZ: 0.577, footPitch: 28, footYaw: 66, footRoll: -13, knee: -4 } }, BENIHANA)
/** A trick in which the board turns below her. `far` is how far she has moved on from the `top` before she reaches for the board, as changes to it. */
function flipping(name: string, spin: Omit<BoardSpin, 'act'>, top: Pose, far: Values): Style {
  return { name, pose: top, boardSpin: turning(spin, top, pose(far, top)) }
}
/** One that was read from a video, with the flight of the board. */
function filmed(name: string, pose: Pose, { roll, yaw }: { roll: number; yaw: number }, take: Take): Style {
  return { name, pose, boardSpin: { roll, yaw, take, act: t => take.shape(t, STAND) } }
}
/** The front foot that has flicked comes back in over its truck, and the shoulders open. */
const KICKFLIP_FAR: Values = {
  hipY: 0.06, hipYaw: -46, spinePitch: 32, spineYaw: 2, headYaw: 28,
  L: { footX: 0.06, footY: 0.56, footZ: -0.2, footPitch: -6, swing: 2, out: 66, elbow: 30 }, R: { swing: 18, out: 122, footX: -0.057, footY: 0.533, footZ: 0.272, footPitch: 14, footRoll: 3, knee: -36 },
}
/** What a tap shows on the board. They take turns, the easy ones first. */
export const BOARD_STYLES: Readonly<Record<Exclude<Stage, 'rail'>, readonly Style[]>> = {
  // She rides with her left foot ahead, so the tail that she scoops behind her makes the board turn clockwise, seen from above.
  air: [
    filmed('kickflip', BOARD_FLIP_POSE, { roll: 1, yaw: 0 }, TAKES.kickflip),
    filmed('pop shove-it', FROG, { roll: 0, yaw: -0.5 }, TAKES.popShoveIt),
    filmed('heelflip', KICKED, { roll: -1, yaw: 0 }, TAKES.heelflip),
    filmed('varial kickflip', WOUND, { roll: 1, yaw: -0.5 }, TAKES.varialKickflip),
    // The shoulders that were wound up against the board unwind: the back arm swings behind her and the front one ahead, while the foot that scooped comes up behind.
    flipping('frontside shove-it', { roll: 0, yaw: 0.5 }, WOUND, {
      hipY: 0.07, hipYaw: -70, spineYaw: -4, headYaw: 44, L: { footY: 0.52, footZ: -0.2, knee: 52, swing: 38, out: 72, elbow: 14 }, R: { swing: -16, out: 96, elbow: 12, footX: -0.018, footY: 0.561, footZ: 0.31, footPitch: 17, footYaw: 94, footRoll: 0, knee: -31 },
    }),
    // The scissors close behind the board: front foot down, back knee up, and her arms change places.
    flipping('hardflip', { roll: 1, yaw: 0.5 }, SCISSORED, {
      hipY: 0.07, hipPitch: 24, hipRoll: 4, spinePitch: 30, L: { footY: 0.52, footZ: -0.21, swing: 38, out: 76 }, R: { swing: -16, out: 110, footX: -0.02, footY: 0.603, footZ: 0.217, footPitch: 32, footYaw: 81, footRoll: 9, knee: -28 },
    }),
    { name: 'japan air', pose: JAPAN, hold: 'toe edge', act: acted([0.08, JAPAN_FROM], [0.26, JAPAN], [0.64, JAPAN_FAR]) },
    filmed('360 flip', HIGH, { roll: 1, yaw: -1 }, TAKES.flip360),
    // The front heel goes on kicking out over the nose, and she leans away from it.
    flipping('inward heelflip', { roll: -1, yaw: -0.5 }, SCISSORED, {
      hipX: -0.09, hipPitch: -4, hipYaw: -72, spinePitch: 10, headPitch: 16, L: { footX: -0.06, footY: 0.6, footZ: -0.38, footPitch: -16, swing: 34, out: 104 }, R: { swing: -14, out: 116, elbow: 20, footX: -0.034, footY: 0.55, footZ: 0.236, footPitch: 17, footYaw: 91, footRoll: 4, knee: -29 },
    }),
    // Feet together over the middle of the board, and her raised arms swing around against it.
    flipping('360 shove-it', { roll: 0, yaw: -1 }, HIGH, {
      hipY: 0.08, hipYaw: -72, hipRoll: 0, spineYaw: 40, headYaw: 24, L: { swing: -24, out: 104, elbow: 12, footX: 0.019, footY: 0.649, footZ: -0.166, footPitch: 4, footYaw: -40, footRoll: 5, knee: 47 }, R: { swing: 16, out: 110, elbow: 8, footX: -0.022, footY: 0.659, footZ: 0.165, footYaw: 103, footRoll: 11, knee: -35 },
    }),
    // Front arm across her, back arm high, and the front knee swings over to the heel side.
    flipping('varial heelflip', { roll: -1, yaw: 0.5 }, KICKED, {
      hipX: -0.06, hipY: 0.07, hipYaw: -40, spinePitch: 18, spineYaw: -8, headYaw: 34, L: { footX: 0.08, footY: 0.58, footZ: -0.24, footPitch: 4, knee: 58, swing: 62, out: 40, elbow: 48 }, R: { swing: 4, out: 142, elbow: 8, footX: -0.054, footY: 0.536, footZ: 0.244, footPitch: 9, footYaw: 103, footRoll: 2, knee: -36 },
    }),
    // A second flick for the second turn, and her hands fly up with it.
    flipping('double kickflip', { roll: 2, yaw: 0 }, FROG, {
      hipY: 0.08, hipPitch: 24, spinePitch: 20, L: { footX: 0.03, footY: 0.56, footZ: -0.33, footPitch: 20, knee: 40, swing: 54, out: 104, elbow: 10 }, R: { swing: 4, out: 112, elbow: 10, footX: 0.036, footY: 0.584, footZ: 0.205, footYaw: 93, knee: -52 },
    }),
    // She opens her chest and leans back behind the front heel.
    flipping('laser flip', { roll: -1, yaw: 1 }, HIGH, {
      hipX: -0.1, hipY: 0.08, hipPitch: 2, hipYaw: -40, hipRoll: 2, spinePitch: 4, spineYaw: 24, headPitch: 20, headYaw: 14, L: { footX: -0.05, footY: 0.64, footZ: -0.34, footPitch: -14, swing: -6, out: 92, elbow: 10 }, R: { swing: 30, out: 100, elbow: 10, footX: -0.064, footY: 0.598, footZ: 0.246, footPitch: 4, footYaw: 105, footRoll: 1, knee: -35 },
    }),
    { name: 'christ air', pose: CHRIST, hold: { hand: 'R', at: [0.1, 0, 0], pitch: 0, yaw: 0, roll: 90 }, take: TAKES.christ },
    // The back leg stays nearly straight until the board has gone up past its shin, and only then pulls up with the other.
    { name: 'impossible', pose: WRAPPING, boardSpin: { roll: 0, yaw: 0, wrap: 1, act: t => TAKES.impossible.shape(t, STAND) } },
    { name: 'airwalk', pose: AIRWALK, hold: { hand: 'L', at: [0, 0, -0.37], pitch: 14, yaw: 55, roll: 0 }, take: TAKES.airwalk },
    { name: 'benihana', pose: BENIHANA, act: acted([0.1, BENIHANA_FROM], [0.3, BENIHANA], [0.64, BENIHANA_FAR]), hold: { hand: 'R', at: [0, 0, 0.38], pitch: -40, yaw: 0, roll: 0 } },
  ],
  wall: [
    { name: 'wall grab', pose: INDY_LOW, act: acted([0.1, WALL_GRAB_FROM], [0.3, INDY_LOW], [0.64, WALL_GRAB_FAR]) }, { name: 'wall 360', turn: 'spin', pose: INDY, far: INDY_FAR, hold: 'feet' }, { name: 'bert slide', pose: BERT, far: BERT_FAR },
    { name: 'invert', turn: 'plant', pose: INVERT, far: INVERT_FAR, hold: 'feet' },
    flipping('wall kickflip', { roll: 1, yaw: 0 }, BOARD_FLIP_POSE, KICKFLIP_FAR),
    { name: 'wall stalefish', pose: STALEFISH_LOW, far: WALL_STALEFISH_FAR },
  ],
  slide: [
    { name: 'layback', pose: LAYBACK, down: 'R', act: acted([0.09, LAYBACK_FROM], [0.28, LAYBACK], [0.62, LAYBACK_FAR]) },
    { name: 'coleman slide', pose: COLEMAN, down: 'R', act: acted([0.09, COLEMAN_FROM], [0.28, COLEMAN], [0.62, COLEMAN_FAR]) },
    { name: 'slide 360', turn: 'spin', pose: SLIDE_360, far: pose({ hipY: -0.44, hipPitch: 24, hipRoll: 2, spineYaw: 8, L: { swing: 8, out: 122 }, R: { swing: 4, out: 84 } }, SLIDE_360) },
    { name: 'coffin', pose: COFFIN, hold: { at: [0, -0.103, 0], pitch: 0, yaw: 78, roll: 0 }, act: acted([0.1, COFFIN_FROM], [0.31, COFFIN], [0.64, COFFIN_FAR]) },
  ],
  loop: [
    { name: 'indy backflip', trick: 'back', hop: 1, pose: INDY, far: INDY_FAR, hold: 'feet' }, { name: 'invert', turn: 'plant', hop: 0.7, pose: INVERT, far: INVERT_FAR, hold: 'feet' }, { name: 'stalefish 720', trick: 'cork', hop: 1.1, pose: STALEFISH, far: STALEFISH_FAR, hold: 'feet' },
    { name: 'nosebone roll', trick: 'superman', hop: 1.1, pose: NOSEBONE, far: NOSEBONE_FAR, hold: 'feet' }, { name: 'melon side flip', trick: 'side', hop: 1.1, pose: MELON, far: MELON_FAR, hold: 'feet' }, { name: 'japan flat spin', trick: 'flat', hop: 1.1, pose: JAPAN, far: JAPAN_FAR, hold: 'toe edge' },
    { name: 'nosegrab front flip', trick: 'webster', hop: 1, pose: NOSEGRAB, far: NOSEGRAB_FAR, hold: 'feet' }, { name: 'rocket 720', trick: 'spire', hop: 0.7, pose: ROCKET, far: ROCKET_FAR, hold: 'feet' }, { name: 'mute misty', trick: 'misty', hop: 1.15, pose: MUTE, far: MUTE_FAR, hold: 'feet' },
  ],
}

/** A kickflip below a whole turn of her own, which folds her up small and then opens her arms to slow it down. */
export const BIG_SPIN = turning({ roll: 1, yaw: 0 }, FROG, pose({ hipY: 0.07, spinePitch: 18, spineYaw: 2, L: { footY: 0.56, swing: 20, out: 88, elbow: 12 }, R: { swing: 6, out: 96, elbow: 12, footY: 0.553, footZ: 0.233, footPitch: 7, footYaw: 93, footRoll: 7, knee: -42 } }, FROG))

/** What time stops for on the board. */
export const BOARD_ULTIMATES: readonly Style[] = [
  { name: 'Method', hop: 1.25, pose: METHOD, far: METHOD_FAR, hold: 'feet' }, { name: 'Japan air', hop: 1.1, pose: JAPAN, far: JAPAN_FAR, hold: 'toe edge' }, { name: 'Rocket air', trick: 'superman', hop: 1.15, pose: ROCKET, far: ROCKET_FAR, hold: 'feet' },
]

/** The rare ones for which time stops. Big shapes that look good from every side, high above whatever she skates on, and none upside down, because she stays in them for seconds. */
export const ULTIMATES: readonly Style[] = [
  { name: 'Supernova', hop: 1.25, pose: SUPERSTAR.pose },
  { name: 'Falling star', hop: 1.1, pose: SPLIT },
  { name: 'Comet', trick: 'superman', hop: 1.15, pose: FLYING },
]
/** Those that need neither a turn nor a hop, for jumps that end too soon for one. */
export function quick(styles: readonly Style[]): readonly Style[] {
  return styles.filter(({ trick }) => !trick).map(({ name, pose, act, take, legs }) => ({ name, pose, act, take, legs }))
}

/** When she turns in the flips that start with a wind-up: as shares of the trick, and how far she first leans the other way, as a share of the turn. */
const WHIPS: Partial<Record<Trick, { from: number; to: number; windUp: number }>> = {
  back: { from: 0.17, to: 0.93, windUp: 0.03 },
  // Stretched out she turns more slowly, so it takes her longer.
  layout: { from: 0.1, to: 0.97, windUp: 0.02 },
  side: { from: 0.15, to: 0.93, windUp: 0.035 },
  gainer: { from: 0.1, to: 0.96, windUp: 0.02 },
}

/** Spins in which she holds on to her board and keeps her shape, and the share in which they get going. */
const HELD_SPINS: readonly Trick[] = ['spin', 'cork', 'spire']
const GETS_GOING = 0.2

/** How much of its turn a trick has done, `t` of the way (0..1) through it. */
export function trickTurn(trick: Trick, t: number): number {
  if (HELD_SPINS.includes(trick)) return evenly(t, GETS_GOING)
  const whip = WHIPS[trick]
  if (!whip) return 0.5 - 0.5 * Math.cos(Math.PI * clamp(t * 1.03) ** 0.92)
  const { from, to, windUp } = whip, wound = clamp(t / (from * 1.6)), turned = clamp((t - from) / (to - from))
  // Slow, then very fast around the middle, then slow again for the landing.
  return turned ** 3 * (10 - 15 * turned + 6 * turned ** 2) - windUp * Math.sin(Math.PI * wound) ** 2
}

/** Those that were taken from a video. Each also turns her the way that it was done there. */
export const TRICK_TAKES: Partial<Record<Trick, Take>> = { front: TAKES.front, back: TAKES.back, side: TAKES.side, twist: TAKES.twist, misty: TAKES.misty, cork: TAKES.cork, flat: TAKES.flat, butterfly: TAKES.butterfly, spire: TAKES.spire, pike: TAKES.pike, spin: TAKES.spin, superman: TAKES.superman, gainer: TAKES.gainer, layout: TAKES.layout, webster: TAKES.webster }

/** Shape of the body `t` of the way (0..1) through a trick. One from a video goes back to her own shape from `leaves` on. */
export function trickShape(trick: Trick, t: number, leaves?: number): Pose {
  const take = TRICK_TAKES[trick]
  if (take) return mix(REACH, take.shape(t, STAND), take.shown(t, leaves))
  const held = smooth(0.02, 0.2, t) * (1 - smooth(0.72, 0.96, t))
  if (trick === 'spin') return mix(REACH, GRAB, held)
  if (trick === 'back') {
    const thrown = mix(mix(REACH, LOAD, smooth(0, 0.13, t)), THROW, smooth(0.15, 0.31, t))
    return mix(mix(thrown, TUCK, smooth(0.33, 0.46, t)), REACH, smooth(0.7, 0.93, t))
  }
  if (trick === 'layout') {
    const thrown = mix(mix(REACH, LOAD, smooth(0, 0.1, t)), THROW, smooth(0.09, 0.22, t))
    return mix(mix(thrown, LAYOUT, smooth(0.2, 0.36, t)), REACH, smooth(0.74, 0.96, t))
  }
  if (trick === 'pike') return mix(REACH, PIKE, held)
  if (trick === 'butterfly') return mix(REACH, mix(BUTTERFLY, mirror(BUTTERFLY), smooth(0.34, 0.62, t)), held)
  if (trick === 'gainer') return mix(REACH, GAINER, held)
  if (trick === 'webster') return mix(REACH, SPLIT, held)
  if (trick === 'flat') return mix(REACH, SPREAD, held)
  if (trick === 'spire') return mix(REACH, SPIRE, held)
  if (trick === 'cork') return mix(REACH, mix(TUCK, GRAB, 0.55), held)
  if (trick === 'misty') return mix(REACH, mix(TUCK, GRAB, 0.35), held)
  if (trick === 'side') return mix(mix(mix(REACH, LOAD, smooth(0, 0.14, t)), STRADDLE, smooth(0.2, 0.42, t)), REACH, smooth(0.7, 0.95, t))
  if (trick === 'twist') return mix(REACH, PENCIL, held)
  if (trick === 'superman') return mix(REACH, FLYING, held)
  return mix(REACH, TUCK, held)
}
