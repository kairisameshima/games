import { clamp } from './course.ts'
import { mix, pose, smooth, type Channel, type Pose } from './moves.ts'

/** How she takes a run, once it is over: a new best, or anything else. */
export type Mood = 'proud' | 'sore'

/** Down into the knees before she jumps for joy. */
const GATHER = pose({
  hipY: -0.17, hipPitch: 20, spinePitch: 16, headPitch: -20,
  both: { footX: 0.12, footYaw: 10, knee: 8, swing: -44, out: 20, elbow: 48, fist: 80 },
})
/** Both fists to the sky. */
const CHEER = pose({
  hipY: -0.01, hipPitch: -3, spinePitch: -11, headPitch: -9, headRoll: 5,
  both: { footX: 0.13, footYaw: 14, knee: 8, swing: 160, out: 26, elbow: 16, fist: 92, shrug: 14 },
})
/** One fist pulled down in front of her, the other hand on the hip. */
const PUMP = pose({
  hipX: 0.035, hipY: -0.03, hipYaw: 6, hipRoll: 5, spinePitch: 2, spineRoll: -5, headPitch: -2, headRoll: 4,
  L: { footX: 0.16, footZ: -0.1, footYaw: 20, knee: 12, swing: 36, out: 58, elbow: 112, twist: -6, fist: 96, shrug: 6 },
  R: { footX: 0.07, footZ: 0.03, footYaw: 8, knee: 6, swing: -14, out: 46, elbow: 78, twist: 74, wrist: -30, palm: -30, fist: 22 },
})
/** The same with a board under her feet, where she stands side on and bent: the fist goes up beside her head instead of in front of her face, and the other arm down behind her. */
const PUMP_ON_BOARD = pose({
  spinePitch: -4, spineRoll: -6, headPitch: -8, headRoll: 6,
  L: { swing: 30, out: 108, elbow: 96, twist: -30, fist: 100, shrug: 8 },
  R: { swing: -22, out: 42, elbow: 12, wrist: -8, fist: 40 },
}, PUMP)
/** A hand on the helmet, shoulders up, knees together. */
const SORE = pose({
  hipX: 0.03, hipY: -0.05, hipPitch: 6, hipYaw: -5, hipRoll: 3, spinePitch: 11, spineRoll: -7, headPitch: -5, headRoll: 13,
  L: { footX: 0.1, footZ: -0.05, footYaw: 4, knee: 0, swing: 104, out: 40, elbow: 140, twist: -14, fist: 6, shrug: 20 },
  R: { footX: 0.08, footZ: 0.05, footYaw: 4, knee: 0, swing: 6, out: 14, elbow: 28, twist: 12, fist: 30, shrug: 10 },
})
/** Palms up: these things happen. */
const SHRUG = pose({
  hipX: 0.02, hipY: -0.03, hipRoll: 2, spinePitch: -4, headPitch: -2, headRoll: 13, headYaw: 6,
  both: { footX: 0.12, footYaw: 14, knee: 6, swing: 16, out: 40, elbow: 84, twist: -52, palm: 72, fist: 8, shrug: 26 },
})
/** Metres and seconds of the two hops of joy. */
const HOPS = [{ from: 0.2, until: 0.62, height: 0.3 }, { from: 0.7, until: 1.02, height: 0.15 }] as const
/** Seconds after which she is back to standing about. */
export const REACTED: Readonly<Record<Mood, number>> = { proud: 3.5, sore: 3.2 }

/** What she can still do with a board under her feet. */
const ABOVE: readonly Channel[] = (['spinePitch', 'spineYaw', 'spineRoll', 'headPitch', 'headYaw', 'headRoll'] as Channel[])
  .concat((['swing', 'out', 'twist', 'elbow', 'wrist', 'palm', 'fist', 'shrug'] as const).flatMap(limb => [`${limb}L`, `${limb}R`] as const))

/** Rises between two times and falls between two others. */
function held(time: number, [from, on, off, until]: readonly [number, number, number, number]): number {
  return smooth(from, on, time) * (1 - smooth(off, until, time))
}

/** Her pose `time` seconds after the run was judged, on top of how she stands about. */
export function reaction(mood: Mood, time: number, idle: Pose, boarding: boolean): Pose {
  if (time >= REACTED[mood]) return idle
  let out = idle
  if (mood === 'proud') {
    out = mix(out, GATHER, held(time, [0, 0.12, 0.17, 0.27]))
    const cheer = { ...CHEER }, sway = Math.sin(time * 9)
    cheer.spineRoll += 5 * sway
    cheer.swingL += 7 * sway
    cheer.swingR -= 7 * sway
    out = mix(out, cheer, held(time, [0.16, 0.3, 1.5, 1.75]))
    const pump = { ...(boarding ? PUMP_ON_BOARD : PUMP) }, pull = Math.max(0, Math.sin((time - 1.75) * 10.5))
    if (boarding) pump.outL += 44 * (1 - pull)
    else pump.swingL += 52 * (1 - pull)
    pump.elbowL -= 40 * (1 - pull)
    pump.hipY -= 0.03 * pull
    out = mix(out, pump, held(time, [1.5, 1.8, 3, 3.5]))
    for (const { from, until, height } of HOPS) {
      const t = clamp((time - from) / (until - from)), up = 4 * height * t * (1 - t)
      out.hipY += up
      out.footYL += up * 1.25
      out.footYR += up * 1.05
      out.footPitchL += up * 110
      out.footPitchR += up * 70
    }
  } else {
    const sore = { ...SORE }, rub = Math.sin(time * 15)
    sore.swingL += 5 * rub
    sore.elbowL += 6 * rub
    sore.headRoll -= 1.5 * rub
    out = mix(out, sore, held(time, [0, 0.3, 1.45, 1.8]))
    out = mix(out, SHRUG, held(time, [1.65, 1.95, 2.45, 3.1]))
  }
  if (!boarding) return out
  const above = { ...idle }
  for (const channel of ABOVE) above[channel] = out[channel]
  // Bent over the board she has to come up first, and raise the far fist higher, or her arms would be in front of her face.
  const up = mood === 'proud' ? held(time, [0.1, 0.3, 1.5, 1.75]) : 0
  above.spinePitch -= 20 * up
  above.outL += 26 * up
  above.outR += 26 * up
  above.swingL += 12 * up
  above.swingR += 34 * up
  return above
}
