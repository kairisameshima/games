import type { Pose } from './rig'

type Move = Partial<Pose>

/** Something to do with their hands between throws. */
export const waiting: readonly Move[] = [
  {leftX:.3,leftY:-.36,leftZ:.12,leftGrip:1,leftElbow:1,rightX:-.3,rightY:-.36,rightZ:.12,rightGrip:1,rightElbow:1,chestPitch:-.06,headPitch:.1},
  {leftX:.06,leftY:-.12,leftZ:.34,leftGrip:.9,chestPitch:.1,headPitch:.3,rightX:-.28,rightY:-.3,rightZ:.26,rightGrip:.7},
  {leftX:.13,leftY:-.17,leftZ:.25,rightX:-.13,rightY:-.13,rightZ:.27,leftGrip:.6,rightGrip:.6,leftElbow:.7,rightElbow:.7,chestPitch:-.04},
  {leftX:.4,leftY:-.02,leftZ:.42,leftGrip:.1,rightX:-.34,rightY:-.2,rightZ:.3,rightGrip:.7,chestYaw:.16,chestPitch:.12,headRoll:.1},
]

export const calling: Move = {
  leftX:.33,leftY:.25,leftZ:.06,leftGrip:.75,leftElbow:.7,rightX:-.3,rightY:-.02,rightZ:.44,rightGrip:.2,chestYaw:-.12,headRoll:-.16,
}

export const windUp: Move = {
  rightX:-.56,rightY:.36,rightZ:.02,rightGrip:.8,rightElbow:.7,rightWrist:-.4,
  leftX:.36,leftY:-.16,leftZ:.46,leftGrip:1,leftPoint:1,
  chestYaw:-.3,chestPitch:-.14,hipYaw:-.1,hipX:-.05,headPitch:.05,
}

export const release: Move = {
  rightX:.1,rightY:-.02,rightZ:.6,rightGrip:.05,rightWrist:.5,leftX:.36,leftY:-.34,leftZ:-.22,leftElbow:.6,
  chestYaw:.52,chestPitch:.34,hipYaw:.2,hipZ:.08,headPitch:-.05,
}

export const heave: Move = {
  rightX:-.2,rightY:.52,rightZ:.02,leftX:.2,leftY:.52,leftZ:.02,rightGrip:.3,leftGrip:.3,rightElbow:.8,leftElbow:.8,
  chestPitch:-.3,hipY:-.08,hipPitch:-.05,headPitch:-.06,
}

export const slamDown: Move = {
  rightX:-.16,rightY:-.02,rightZ:.58,leftX:.16,leftY:-.02,leftZ:.58,rightGrip:.1,leftGrip:.1,chestPitch:.5,hipPitch:.1,hipZ:.06,
}

export const shielding: Move = {
  leftX:.24,leftY:-.06,leftZ:.36,leftGrip:.8,rightX:-.24,rightY:-.12,rightZ:.36,rightGrip:.8,leftElbow:.6,rightElbow:.6,chestPitch:.16,hipY:-.06,headPitch:.12,
}

export const reeling: Move = {
  chestPitch:-.42,hipZ:-.12,hipY:-.05,headPitch:-.3,rightX:-.5,rightY:.12,rightZ:-.1,leftX:.5,leftY:.1,leftZ:-.1,rightGrip:0,leftGrip:0,
}

export const ducking: Move = {
  hipY:-.66,hipZ:-.1,hipPitch:.35,chestPitch:.65,headPitch:.3,
  leftX:.16,leftY:.32,leftZ:.2,rightX:-.16,rightY:.32,rightZ:.2,leftGrip:.2,rightGrip:.2,leftElbow:.8,rightElbow:.8,
}

export const surrender: Move = {
  leftX:.3,leftY:.36,leftZ:.16,rightX:-.3,rightY:.36,rightZ:.16,leftGrip:0,rightGrip:0,chestPitch:-.1,leftElbow:.5,rightElbow:.5,
}

export const gloating: Move = {
  leftX:.52,leftY:-.02,leftZ:.24,rightX:-.52,rightY:-.02,rightZ:.24,leftGrip:0,rightGrip:0,chestPitch:-.18,headRoll:.14,headPitch:-.08,
}

export const roaring: Move = {
  leftX:.46,leftY:.2,leftZ:.2,rightX:-.46,rightY:.2,rightZ:.2,leftGrip:1,rightGrip:1,chestPitch:-.26,hipY:-.08,headPitch:-.14,leftElbow:.9,rightElbow:.9,
}
