import type { Mesh } from "three";
import type { Mood } from "./riderBody.ts";

/** Names of the face shapes in the model. */
const SHAPES = ["blink", "happyEyes", "wink", "squeeze", "wide", "focus", "smile", "grin", "gasp", "wobble"] as const;
type Shape = (typeof SHAPES)[number];

const MOODS: Record<Mood, Partial<Record<Shape, number>>> = {
  calm: { smile: 0.55 },
  focused: { focus: 0.7, smile: 0.35 },
  thrilled: { grin: 0.85, wide: 0.25 },
  delighted: { happyEyes: 1, grin: 1 },
  cheeky: { wink: 1, grin: 0.75 },
  startled: { wide: 1, gasp: 0.9 },
  hurt: { squeeze: 1, wobble: 0.8 },
  dizzy: { squeeze: 1, gasp: 0.5 },
};

const RESPONSE = 16;
const BLINK_SECONDS = 0.13;
const BLINK_GAP = 1.6;
const BLINK_SPREAD = 3.4;
/** Eyes already shut by an expression cannot blink as well. */
const SHUT_EYES: readonly Shape[] = ["happyEyes", "squeeze", "wink"];

/** Moves her face between moods, and blinks. */
export class YukiFace {
  private readonly meshes: readonly Mesh[];
  private readonly slots: Record<Shape, number>;
  private readonly weights: Record<Shape, number> = { blink: 0, happyEyes: 0, wink: 0, squeeze: 0, wide: 0, focus: 0, smile: 0, grin: 0, gasp: 0, wobble: 0 };
  private untilBlink = BLINK_GAP;

  constructor(meshes: readonly Mesh[]) {
    this.meshes = meshes;
    const known = meshes[0].morphTargetDictionary ?? {};
    const missing = SHAPES.filter((shape) => known[shape] === undefined);
    if (missing.length > 0) throw new Error(`Yuki's face has no shape called ${missing.join(", ")}`);
    this.slots = known as Record<Shape, number>;
  }

  update(mood: Mood, dt: number): void {
    const wanted = MOODS[mood];
    const blend = 1 - Math.exp(-RESPONSE * dt);
    for (const shape of SHAPES) this.weights[shape] += ((wanted[shape] ?? 0) - this.weights[shape]) * blend;
    this.untilBlink -= dt;
    if (this.untilBlink < -BLINK_SECONDS) this.untilBlink = BLINK_GAP + Math.random() * BLINK_SPREAD;
    const lid = this.untilBlink < 0 ? Math.sin((-this.untilBlink / BLINK_SECONDS) * Math.PI) : 0;
    const shut = SHUT_EYES.reduce((most, shape) => Math.max(most, this.weights[shape]), 0);
    this.weights.blink = Math.min(1, lid * 1.4) * (1 - shut);
    for (const mesh of this.meshes) for (const shape of SHAPES) mesh.morphTargetInfluences![this.slots[shape]] = this.weights[shape];
  }
}
