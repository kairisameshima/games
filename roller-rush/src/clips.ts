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
  if (time >= ENTER_TIME) return held
  return mix(play(grinds.enter, time / ENTER_TIME * grinds.enter.seconds), held, smooth(0.6 * ENTER_TIME, ENTER_TIME, time))
}

/** Ways to ride a rail, by the seconds since she landed on it. Each comes round before any repeats. All have the end of the rail to her left, and the `backward` one, which is the last, behind her. */
export const GRINDS: readonly { name: string; shape: (time: number) => Pose; backward?: boolean }[] = [
  { name: 'low grind', shape: low },
  // Down on her heels, the arm behind her thrown high.
  { name: 'hand-high grind', shape: time => play(grinds.raised, time % grinds.raised.seconds) },
  ...RAIL_POSES.map(({ name, pose, backward }) => ({ name, shape: () => ({ ...pose }), backward })),
]
