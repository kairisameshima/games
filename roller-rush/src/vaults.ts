import type { Grip } from './grip.ts'
import { MEETING, SPRING } from './feet.ts'
import { mirror, mix, PENCIL, pose, smooth, SPIRE, SPLIT, TUCK, type Pose } from './moves.ts'
import type { Side } from './rig.ts'

/**
 * A way over something with her hands or a foot on it. To add one, add it to `VAULTS`: how high and how far away she has to pass follows from its poses and from what she
 * vaults. The poses are drawn for the side on which the left hand or the right foot comes first, and she does it to the other side as well. On the way there she reaches for the
 * thing, over it she is as in `over`, and `leave` is how she gets away from it.
 */
export type Vault = {
  name: string
  /** Where each hand goes, in metres to the right of her middle. In one without any she steps onto the thing with her right foot, which is on the ground in `over`. */
  hands: Partial<Record<Side, number>>
  reach: Pose
  over: Pose
  leave: Pose
  /** She turns once on the way, and is halfway around while her hands are on it: over forward, or around herself. The hands of the second one change sides, because she looks back. */
  turn?: 'over' | 'around'
  /** What a perfect tap adds: she turns once more on the way down, in this shape. */
  finish: { name: string; turn: 'front' | 'back' | 'twist'; pose: Pose }
  /** What it takes: seconds before and after the hands touch it, and the width of the thing in metres. */
  needs: { before: number; behind: number; from?: number; to?: number }
}

export const VAULTS: readonly Vault[] = [
  {
    // One hand down, both legs past the other side of it.
    name: 'speed vault', hands: { L: -0.3 }, needs: { before: 0.1, behind: 0.15, from: 0.5 },
    finish: { name: 'speed vault 360', turn: 'twist', pose: SPIRE },
    reach: pose({
      hipY: 0, hipPitch: 26, hipYaw: -8, hipRoll: 16, spinePitch: 14, spineRoll: 12, spineYaw: -12, headPitch: -22, headRoll: -14,
      L: { footX: -0.02, footY: 0.32, footZ: 0.42, footPitch: 54, footYaw: -28, footRoll: 19, knee: 6, swing: 84, out: 22, elbow: 16, wrist: 34, fist: 4 },
      R: { footX: 0.32, footY: 0.42, footZ: -0.1, footPitch: 20, knee: 10, swing: 26, out: 70, elbow: 40, fist: 12, wrist: -12 },
    }),
    over: pose({
      hipX: 0.1, hipY: 0.03, hipPitch: 12, hipYaw: -12, hipRoll: 58, spinePitch: 4, spineRoll: 14, spineYaw: -8, headPitch: -10, headRoll: -44,
      L: { footX: -0.674, footY: 0.871, footZ: 0.17, footPitch: -18, footYaw: -38, footRoll: 47, knee: -21, swing: 4, out: 12, elbow: 10, wrist: 50, fist: 0, shrug: 10 },
      R: { footX: 0.864, footY: 1.08, footZ: -0.242, footPitch: -6, footYaw: -12, footRoll: -44, knee: 20, swing: 14, out: 116, elbow: 18, fist: 8, wrist: -14, shrug: 8 },
    }),
    leave: pose({
      hipX: 0.04, hipY: 0.02, hipPitch: 6, hipRoll: 20, spinePitch: 6, spineRoll: 6, headPitch: -8, headRoll: -16,
      L: { footX: -0.02, footY: 0.34, footZ: 0.26, footPitch: 50, footYaw: -36, footRoll: 6, knee: 0, swing: -40, out: 34, elbow: 20, wrist: 20, fist: 6 },
      R: { footX: 0.26, footY: 0.3, footZ: -0.4, footPitch: 0, knee: 8, swing: 30, out: 84, elbow: 34, fist: 10, wrist: -12 },
    }),
  },
  {
    // A dive with both hands down, and the legs come through between the arms.
    name: 'kong vault', hands: { L: -0.17, R: 0.17 }, needs: { before: 0.18, behind: 0.2, from: 0.5 },
    finish: { name: 'kong front flip', turn: 'front', pose: TUCK },
    reach: pose({
      hipY: 0.06, hipPitch: 66, spinePitch: 16, headPitch: -58,
      both: { footX: 0.1, footY: 0.66, footZ: 1.09, footPitch: 116, knee: 6, swing: 128, out: 10, elbow: 12, wrist: 30, fist: 4, shrug: 8 },
    }),
    over: pose({
      hipY: 0.06, hipPitch: 76, spinePitch: 12, headPitch: -54,
      both: { footX: 0.1, footY: 0.93, footZ: 1.13, footPitch: 134, knee: 10, swing: 84, out: 6, elbow: 12, wrist: 60, fist: 0, shrug: 12 },
    }),
    leave: pose({
      hipY: 0.03, hipPitch: 26, spinePitch: 20, headPitch: -30,
      both: { footX: 0.1, footY: 0.5, footZ: -0.24, footPitch: 16, knee: 12, swing: -34, out: 30, elbow: 16, wrist: 30, fist: 6 },
    }),
  },
  {
    // Feet first, and the hands push off behind her. One knee falls to the side, or the camera would not see that she has legs.
    name: 'dash vault', hands: { L: -0.2, R: 0.2 }, needs: { before: 0.18, behind: 0.18, from: 0.5 },
    finish: { name: 'dash gainer', turn: 'back', pose: TUCK },
    reach: pose({
      hipY: 0.03, hipPitch: -8, hipYaw: 8, spinePitch: 6, headPitch: -4,
      L: { footX: 0.08, footY: 0.8, footZ: -0.42, footPitch: -4, knee: 4, swing: 20, out: 40, elbow: 36, fist: 6, wrist: 10 },
      R: { footX: 0.09, footY: 0.92, footZ: -0.62, footPitch: -14, knee: 2, swing: 34, out: 46, elbow: 30, fist: 6, wrist: 10 },
    }),
    over: pose({
      hipY: 0.0, hipPitch: -54, hipYaw: 20, spinePitch: 6, headPitch: 38,
      L: { footX: 0.05, footY: 0.944, footZ: -0.605, footPitch: -14, footYaw: 3, footRoll: 25, knee: -2, swing: -34, out: 16, elbow: 4, wrist: 60, fist: 0, shrug: 12 },
      R: { footX: 0.621, footY: 0.819, footZ: -0.287, footPitch: -4, footYaw: 62, footRoll: -22, knee: 64, swing: -34, out: 16, elbow: 4, wrist: 60, fist: 0, shrug: 12 },
    }),
    leave: pose({
      hipY: 0.03, hipPitch: 4, hipYaw: 20, spinePitch: 8, headPitch: -8,
      L: { footX: 0.1, footY: 0.36, footZ: -0.24, footPitch: 4, knee: 6, swing: -46, out: 40, elbow: 16, wrist: 14, fist: 6 },
      R: { footX: 0.56, footY: 0.5, footZ: -0.14, footPitch: 6, footYaw: 40, knee: 56, swing: -40, out: 44, elbow: 18, wrist: 14, fist: 6 },
    }),
  },
  {
    // Over it on both hands with straight legs.
    name: 'front walkover', hands: { L: -0.18, R: 0.18 }, turn: 'over', needs: { before: 0.24, behind: 0.26, from: 0.5 },
    finish: { name: 'walkover full twist', turn: 'twist', pose: PENCIL },
    reach: pose({
      hipY: 0.03, hipPitch: 30, hipYaw: 6, spinePitch: 10, headPitch: -30,
      L: { footX: 0.08, footY: 0.36, footZ: 0.56, footPitch: 64, swing: 150, out: 8, elbow: 8, wrist: 30, fist: 4, shrug: 12 },
      R: { footX: 0.08, footY: 0.12, footZ: 0.06, footPitch: 40, swing: 150, out: 8, elbow: 8, wrist: 30, fist: 4, shrug: 12 },
    }),
    over: pose({
      hipY: 0.03, hipPitch: -4, spinePitch: -12, headPitch: -26,
      L: { footX: 0.1, footY: 0.12, footZ: 0.3, footPitch: 58, swing: 178, out: 2, elbow: 4, wrist: 0, fist: 0, shrug: 18 },
      R: { footX: 0.1, footY: 0.16, footZ: -0.26, footPitch: 46, swing: 178, out: 2, elbow: 4, wrist: 0, fist: 0, shrug: 18 },
    }),
    leave: pose({
      hipY: 0.02, hipPitch: -12, spinePitch: -18, headPitch: -14,
      both: { footX: 0.1, footY: 0.14, footZ: 0.12, footPitch: 40, knee: 8, swing: 150, out: 20, elbow: 12, wrist: 0, fist: 6, shrug: 10 },
    }),
  },
  {
    // Side on over one hand, both legs swinging across in front of her.
    name: 'lazy vault', hands: { L: -0.26 }, needs: { before: 0.14, behind: 0.16, from: 0.5 },
    finish: { name: 'lazy vault 360', turn: 'twist', pose: SPIRE },
    reach: pose({
      hipY: 0.02, hipPitch: -4, hipYaw: 26, hipRoll: 8, spinePitch: 8, spineRoll: 8, headPitch: -8, headYaw: -14,
      L: { footX: 0.04, footY: 0.3, footZ: -0.1, footPitch: 20, knee: 10, swing: 12, out: 30, elbow: 20, wrist: 34, fist: 0 },
      R: { footX: 0.24, footY: 0.62, footZ: -0.5, footPitch: 4, knee: 6, swing: 30, out: 76, elbow: 26, fist: 8, wrist: -12 },
    }),
    over: pose({
      hipX: 0.12, hipY: 0.02, hipPitch: -36, hipYaw: 34, hipRoll: 24, spinePitch: 10, spineRoll: 12, headPitch: 22, headYaw: -20, headRoll: -10,
      L: { footX: -0.267, footY: 0.931, footZ: -0.632, footPitch: -13, footYaw: -9, footRoll: 30, knee: 2, swing: -18, out: 14, elbow: 6, wrist: 56, fist: 0, shrug: 12 },
      R: { footX: 0.489, footY: 1.104, footZ: -0.595, footPitch: -25, footYaw: 20, footRoll: -46, knee: 7, swing: 46, out: 96, elbow: 16, fist: 6, wrist: -14, shrug: 8 },
    }),
    leave: pose({
      hipX: 0.03, hipY: 0.02, hipPitch: 0, hipYaw: 12, hipRoll: 8, spinePitch: 8, headPitch: -8,
      L: { footX: 0.05, footY: 0.34, footZ: -0.2, footPitch: 8, knee: 6, swing: -42, out: 40, elbow: 18, wrist: 14, fist: 6 },
      R: { footX: 0.2, footY: 0.36, footZ: -0.46, footPitch: 0, knee: 10, swing: 16, out: 84, elbow: 26, fist: 8, wrist: -12 },
    }),
  },
  {
    // Around herself on both hands, so that she looks back in the middle of it.
    name: 'reverse vault', hands: { L: 0.2, R: -0.2 }, turn: 'around', needs: { before: 0.2, behind: 0.22, from: 0.5 },
    finish: { name: 'reverse vault 720', turn: 'twist', pose: SPIRE },
    reach: pose({
      hipY: 0.03, hipPitch: 12, spinePitch: 14, spineYaw: 20, headPitch: -18, headYaw: 30,
      L: { footX: 0.1, footY: 0.34, footZ: 0.8, footPitch: 98, knee: 14, swing: 40, out: 40, elbow: 34, wrist: 30, fist: 0 },
      R: { footX: 0.1, footY: 0.29, footZ: 0.68, footPitch: 92, knee: 14, swing: 30, out: 44, elbow: 34, wrist: 30, fist: 0 },
    }),
    over: pose({
      hipY: 0.04, hipPitch: 72, spinePitch: 10, headPitch: -52,
      both: { footX: 0.12, footY: 1.16, footZ: 1.02, footPitch: 158, knee: 24, swing: 84, out: 8, elbow: 10, wrist: 60, fist: 0, shrug: 12 },
    }),
    leave: pose({
      hipY: 0.03, hipPitch: 8, spinePitch: 8, spineYaw: 16, headPitch: -10, headYaw: 20,
      L: { footX: 0.1, footY: 0.42, footZ: 0.16, footPitch: 56, knee: 14, swing: -10, out: 70, elbow: 24, fist: 6, wrist: -12 },
      R: { footX: 0.1, footY: 0.4, footZ: -0.22, footPitch: 40, knee: 12, swing: 10, out: 70, elbow: 24, fist: 6, wrist: -12 },
    }),
  },
  {
    // One foot on top of it in full stride, and on without losing any pace.
    name: 'step vault', hands: {}, needs: { before: 0.14, behind: 0.16, from: 0.3 },
    finish: { name: 'step vault webster', turn: 'front', pose: SPLIT },
    reach: pose({
      hipY: 0.02, hipPitch: 12, hipYaw: 10, spinePitch: 8, spineYaw: -18, headPitch: -14,
      L: { footX: 0.09, footY: 0.36, footZ: 0.52, footPitch: 70, knee: 6, swing: 62, out: 26, elbow: 62, fist: 24 },
      R: { footX: 0.07, footY: 0.36, footZ: -0.44, footPitch: -4, knee: 6, swing: -40, out: 36, elbow: 56, fist: 24 },
    }),
    over: pose({
      hipY: -0.17, hipPitch: 18, hipYaw: 2, spinePitch: 12, spineYaw: -4, headPitch: -22,
      L: { footX: 0.1, footY: 0.371, footZ: 0.22, footPitch: 53, knee: 8, swing: 6, out: 44, elbow: 64, fist: 24 },
      R: { footX: 0.04, footY: 0, footZ: -0.04, footPitch: 4, knee: 8, swing: 10, out: 44, elbow: 64, fist: 24 },
    }),
    leave: pose({
      hipY: 0.04, hipPitch: 6, hipYaw: -10, spinePitch: 2, spineYaw: 16, headPitch: -12,
      L: { footX: 0.09, footY: 0.52, footZ: -0.32, footPitch: 10, knee: 6, swing: -36, out: 34, elbow: 70, fist: 24 },
      R: { footX: 0.07, footY: 0.06, footZ: 0.5, footPitch: 68, knee: 4, swing: 84, out: 24, elbow: 66, fist: 24, shrug: 6 },
    }),
  },
  {
    // Whoever is small and round gets both hands on the head and the legs to either side.
    name: 'straddle vault', hands: { L: -0.08, R: 0.08 }, needs: { before: 0.14, behind: 0.16, to: 0.7 },
    finish: { name: 'straddle vault flip', turn: 'front', pose: TUCK },
    reach: pose({
      hipY: 0.05, hipPitch: 44, spinePitch: 16, headPitch: -44,
      both: { footX: 0.3, footY: 0.42, footZ: 0.42, footPitch: 54, footYaw: 58, footRoll: -4, knee: 24, swing: 104, out: 4, elbow: 14, wrist: 30, fist: 4, shrug: 6 },
    }),
    over: pose({
      hipY: 0.06, hipPitch: 46, spinePitch: 26, headPitch: -50,
      both: { footX: 0.705, footY: 0.837, footZ: -0.01, footPitch: 6, footYaw: 48, footRoll: -15, knee: 38, swing: 66, out: 0, elbow: 14, wrist: 60, fist: 0, shrug: 10 },
    }),
    leave: pose({
      hipY: 0.03, hipPitch: 12, spinePitch: 6, headPitch: -16,
      both: { footX: 0.42, footY: 0.4, footZ: -0.16, footPitch: 10, footYaw: 24, knee: 26, swing: 10, out: 96, elbow: 14, fist: 6, wrist: -12, shrug: 8 },
    }),
  },
]

/** The highest thing that she gets over on her hands. Above that she leaps over it freely. */
export const HIGHEST = 1.18
const LOWEST = 0.35

/** Those of the vaults that work on a thing, with so many seconds before and after her hands touch it. */
export function fitting({ crest, width, step, holds }: Grip, before: number, behind: number): Vault[] {
  if (crest > HIGHEST || Math.max(...holds.map(hold => hold.y)) < LOWEST) return []
  return VAULTS.filter(({ hands, needs }) => before >= needs.before && behind >= needs.behind && width >= (needs.from ?? 0) && width <= (needs.to ?? Infinity) && (step || Object.keys(hands).length))
}

/** Her shape in a vault: `before` runs from 0 where she takes off to 1 where her hands are on the thing, and `behind` from there to 1 where she lands. */
export function vaultShape({ reach, over, leave }: Vault, before: number, behind: number, side: 1 | -1): Pose {
  const shape = behind > 0
    ? mix(mix(over, leave, smooth(0, 0.5, behind)), MEETING, smooth(0.5, 0.95, behind))
    : mix(mix(SPRING, reach, smooth(0.08, 0.6, before)), over, smooth(0.6, 1, before))
  return side > 0 ? shape : mirror(shape)
}
