import type { WorldEvent } from "../sim/world.ts";
import { POSTURES, type Posture } from "./postures.ts";

export type GestureKind = "cheer" | "hurrah" | "wave" | "glance" | "flinch";

interface Gesture {
  posture: Posture;
  seconds: number;
  /** How fast the body takes the pose up and drops it, 1/s. */
  response: number;
  /** 0..1 how far the eyes leave the run for the camera. */
  lookBack: number;
  /** A gesture only gives way to one that matters more. */
  rank: number;
}

const GESTURES: Record<GestureKind, Gesture> = {
  glance: { posture: POSTURES.glancing, seconds: 1.5, response: 5, lookBack: 1, rank: 0 },
  wave: { posture: POSTURES.waving, seconds: 2.4, response: 5, lookBack: 1, rank: 1 },
  cheer: { posture: POSTURES.cheering, seconds: 1.35, response: 8, lookBack: 1, rank: 2 },
  hurrah: { posture: POSTURES.hurrah, seconds: 1.5, response: 8, lookBack: 0, rank: 3 },
  flinch: { posture: POSTURES.flinching, seconds: 0.34, response: 14, lookBack: 0, rank: 4 },
};

const PROUD_SPIN = 360;
const TIDY_SPIN = 180;
const BIG_AIR_SECONDS = 1.15;
const PROUD_FLOW = 2;
/** With nothing else to do, she turns to the camera this often, seconds. */
const TITLE_PAUSE = 3.6;
const WAITING_PAUSE = 2.8;
/** The first hello comes sooner, seconds. */
const FIRST_PAUSE = 1.3;

/** Short acted moments laid over the ride: joy after a trick, a flinch, a wave from the title screen. */
export class Acting {
  /** 0..1 how much of the body the gesture has. */
  weight = 0;
  /** Seconds since it began, for anything that beats time. */
  elapsed = 0;
  kind: GestureKind = "glance";
  private playing = false;
  private wasIdle = false;
  private idleSeconds = TITLE_PAUSE - FIRST_PAUSE;
  private idleTurn = 0;

  get posture(): Posture {
    return GESTURES[this.kind].posture;
  }

  get lookBack(): number {
    return GESTURES[this.kind].lookBack * this.weight;
  }

  react(event: WorldEvent): void {
    if (event.kind === "land") {
      if (event.spinDegrees >= PROUD_SPIN || event.airTime > BIG_AIR_SECONDS) this.play("cheer");
      else if (event.spinDegrees >= TIDY_SPIN) this.play("glance");
    } else if (event.kind === "flow" && event.level >= PROUD_FLOW) this.play("hurrah");
    else if (event.kind === "close" || (event.kind === "hit" && !event.wipeout)) this.play("flinch");
    else if (event.kind === "wipeout") this.playing = false;
  }

  play(kind: GestureKind): void {
    if (this.playing && GESTURES[kind].rank <= GESTURES[this.kind].rank) return;
    this.kind = kind;
    this.playing = true;
    this.elapsed = 0;
  }

  /** `free` 0..1 is how little the ride needs of the body, and `idle` says there is nothing to ride for. */
  update(free: number, idle: "title" | "waiting" | null, dt: number): void {
    const gesture = GESTURES[this.kind];
    this.elapsed += dt;
    // Waving hello is over once there is a hill to ride.
    if (this.elapsed > gesture.seconds || (this.wasIdle && !idle)) this.playing = false;
    this.wasIdle = idle !== null;
    this.weight += ((this.playing ? free : 0) - this.weight) * (1 - Math.exp(-gesture.response * dt));
    this.idleSeconds = idle && !this.playing ? this.idleSeconds + dt : 0;
    if (idle && this.idleSeconds > (idle === "title" ? TITLE_PAUSE : WAITING_PAUSE)) {
      this.play(this.idleTurn % 2 === 0 ? "wave" : "glance");
      this.idleTurn++;
    }
  }
}
