import type { Object3D, Vector3 } from "three";
import type { BoardStyle } from "./riderParts.ts";
import type { ScarfStyle } from "./scarf.ts";

/** Lengths of one rider, metres. The spine's base sits just above the hips. */
export interface RiderBuild {
  thigh: number;
  shin: number;
  upperArm: number;
  /** Elbow to the middle of the palm. */
  forearm: number;
  hipHeight: number;
  hipWidth: number;
  /** How far the hips sink in a full crouch. */
  crouchDrop: number;
  /** Middle of the board to each foot. */
  stance: number;
  /** Ankle above the deck, and behind the middle of the foot. */
  ankle: number;
  heel: number;
  /** From the hips up to the base of the spine, then to the joint that turns the chest. */
  spineBase: number;
  spine: number;
  shoulderHeight: number;
  shoulderWidth: number;
  neckHeight: number;
  /** Arm length against the grown rider the postures are written for. */
  reach: number;
  /** Sizes that touch the snow in a fall. */
  headRadius: number;
  chestRadius: number;
  hipRadius: number;
  boardScale: number;
}

/** The side toward the board's nose first. */
export type Pair = readonly [Object3D, Object3D];

/** What the pose moves. Limbs run down their own +y, and everything else faces +x. */
export interface RiderJoints {
  hips: Object3D;
  waist: Object3D;
  chest: Object3D;
  head: Object3D;
  thighs: Pair;
  shins: Pair;
  boots: Pair;
  upperArms: Pair;
  forearms: Pair;
  hands: Pair;
  /** Turned halfway between the limbs that meet there, so cloth bends round them in two gentle steps. */
  knees: Pair;
  elbows: Pair;
}

export type Mood = "calm" | "focused" | "thrilled" | "delighted" | "cheeky" | "startled" | "hurt" | "dizzy";

export interface BodyFrame {
  dt: number;
  /** The air's own motion, since the rider moves through it. */
  wind: Vector3;
  mood: Mood;
  /** Where the camera is. */
  eye: Vector3;
}

export interface ScarfFit {
  tails: readonly { style: ScarfStyle; anchor: Vector3 }[];
  /** Middle and radius of what the cloth must stay outside of, from the chest. */
  centre: Vector3;
  radius: number;
}

/** One playable rider: a set of joints with something to look at hanging on them. */
export interface RiderBody {
  readonly build: RiderBuild;
  readonly joints: RiderJoints;
  /** Everything that rides on the board. */
  readonly parts: readonly Object3D[];
  readonly board: BoardStyle;
  readonly scarf: ScarfFit;
  /** Lets hair and straps trail and the face react, once the pose is in the world. */
  follow(frame: BodyFrame): void;
}

export function jointList(joints: RiderJoints): Object3D[] {
  return Object.values(joints).flat() as Object3D[];
}
