import grinds from './assets/grinds.json' with { type: 'json' }
import { mix, RAIL_POSES, smooth, STAND, TRACKS, type Pose } from './moves.ts'

/** Recorded motion, as evenly spaced keys for every captured channel. */
export type Clip = { seconds: number; tracks: Record<(typeof TRACKS)[number], number[]> }

/** Seconds in which she drops into the low grind. She was recorded taking her time, and a rail lasts about one second. */
const ENTER_TIME = 0.36

function play({ seconds, tracks }: Clip, time: number): Pose {
  const out = { ...STAND }, last = tracks.hipX.length - 1
  const at = time / seconds * last, key = Math.min(Math.floor(at), last - 1), share = at - key
  for (const channel of TRACKS) out[channel] = tracks[channel][key] + (tracks[channel][key + 1] - tracks[channel][key]) * share
  return out
}

function low(time: number): Pose {
  const held = play(grinds.low, time % grinds.low.seconds)
  const p = time >= ENTER_TIME ? held : mix(play(grinds.enter, time / ENTER_TIME * grinds.enter.seconds), held, smooth(0.6 * ENTER_TIME, ENTER_TIME, time))
  // On flat skates the pelvis has to roll back as the rider sits down.
  // Keep the recorded weight shifts and both wheel tracks.
  const sit = smooth(0.24, 0.54, -p.hipY)
  p.hipY += 0.03 * sit
  p.hipZ -= 0.02 * sit
  p.hipPitch -= 22 * sit
  p.hipRoll += 4 * sit
  p.spinePitch += 9 * sit
  p.kneeL += 9 * sit
  return p
}

function raised(time: number): Pose {
  const p = play(grinds.raised, time % grinds.raised.seconds)
  // Lean over the leading skate from the ribs, not through the front knee.
  p.hipX -= 0.05
  p.hipY += 0.021
  p.hipZ += 0.044
  p.hipPitch -= 39
  p.hipYaw += 6
  p.hipRoll -= 17
  p.spinePitch += 12
  p.spineRoll += 21
  p.swingL -= 8
  p.elbowL -= 7
  return p
}

/** Ways to ride a rail, by the seconds since she landed on it. Each comes round before any repeats. All have the end of the rail to her left, and the `backward` one, which is the last, behind her. */
export const GRINDS: readonly { name: string; shape: (time: number) => Pose; backward?: boolean }[] = [
  { name: 'low grind', shape: low },
  // Down on her heels, the arm behind her thrown high.
  { name: 'hand-high grind', shape: raised },
  ...RAIL_POSES.map(({ name, pose, backward }) => ({ name, shape: () => ({ ...pose }), backward })),
]
