import { Object3D, Vector3 } from "three";
import { jointList, type RiderBody, type RiderBuild, type RiderJoints } from "./riderBody.ts";
import {
  CREAM,
  createBoot,
  createForearm,
  createHead,
  createHips,
  createShin,
  createThigh,
  createTorso,
  createUpperArm,
  MINT,
} from "./riderParts.ts";

const BUILD: RiderBuild = {
  thigh: 0.41,
  shin: 0.4,
  upperArm: 0.285,
  forearm: 0.32,
  hipHeight: 0.93,
  hipWidth: 0.1,
  crouchDrop: 0.36,
  stance: 0.27,
  ankle: 0.17,
  heel: 0.045,
  spineBase: 0.06,
  spine: 0,
  shoulderHeight: 0.405,
  shoulderWidth: 0.225,
  neckHeight: 0.525,
  reach: 1,
  headRadius: 0.15,
  chestRadius: 0.2,
  hipRadius: 0.17,
  boardScale: 1,
};

/** Sol, built in code from solid parts: one part per joint. */
export function createSol(): RiderBody {
  const joints: RiderJoints = {
    hips: createHips(),
    waist: new Object3D(),
    chest: createTorso(),
    head: createHead(),
    thighs: [createThigh(), createThigh()],
    shins: [createShin(), createShin()],
    boots: [createBoot(), createBoot()],
    upperArms: [createUpperArm(), createUpperArm()],
    forearms: [createForearm(), createForearm()],
    hands: [new Object3D(), new Object3D()],
    knees: [new Object3D(), new Object3D()],
    elbows: [new Object3D(), new Object3D()],
  };
  return {
    build: BUILD,
    joints,
    parts: jointList(joints),
    board: { deck: "#13213f", base: "#fff0d4", stripes: ["#f23a2b", "#ffc53d", "#35e0c4"], ink: "#13213f", word: "FRESH TRACKS" },
    scarf: {
      tails: [
        { style: { links: 12, width: 0.12, phase: 0, color: MINT, stripe: CREAM }, anchor: new Vector3(-0.1, 0.5, 0.05) },
        { style: { links: 8, width: 0.11, phase: 2.1, color: MINT, stripe: CREAM }, anchor: new Vector3(-0.1, 0.49, -0.05) },
      ],
      centre: new Vector3(-0.03, 0.22, 0),
      radius: 0.23,
    },
    // Goggles hide his face, and nothing on him hangs loose but the scarf.
    follow: () => {},
  };
}
