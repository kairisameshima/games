import { Vector3 } from "three";

/**
 * A way of holding the body, written for a grown rider in ordinary stance. Distances are metres and angles
 * radians. The pose engine mirrors it for riding switch and scales it to whoever is riding.
 */
export interface Posture {
  /** Legs: 0 is a tall easy stance and 1 a deep crouch. */
  crouch: number;
  /** Bend forward at the waist. */
  fold: number;
  /** Bend sideways, toward the leading end of the board. */
  bend: number;
  /** Chest turned from the toe side toward the leading end. */
  open: number;
  /** Hips along the board, toward the leading end. */
  shift: number;
  /** Hips out over the toes, or behind the heels when negative. */
  drive: number;
  /** Board rolled under the body: toes up when positive. */
  tilt: number;
  /** Hands from the hips: x toward the toes, y up, z out along the board on that hand's own side. */
  leading: Vector3;
  trailing: Vector3;
}

type Reach = [x: number, y: number, z: number];

function posture(body: Partial<Omit<Posture, "leading" | "trailing">>, leading: Reach, trailing: Reach): Posture {
  return {
    crouch: 0,
    fold: 0,
    bend: 0,
    open: 0,
    shift: 0,
    drive: 0,
    tilt: 0,
    ...body,
    leading: new Vector3(...leading),
    trailing: new Vector3(...trailing),
  };
}

export function clonePosture(source: Posture): Posture {
  return { ...source, leading: source.leading.clone(), trailing: source.trailing.clone() };
}

export function copyPosture(out: Posture, source: Posture): void {
  const { leading, trailing } = out;
  Object.assign(out, source);
  out.leading = leading.copy(source.leading);
  out.trailing = trailing.copy(source.trailing);
}

export function blendPosture(out: Posture, to: Posture, amount: number): void {
  if (amount <= 0) return;
  out.crouch += (to.crouch - out.crouch) * amount;
  out.fold += (to.fold - out.fold) * amount;
  out.bend += (to.bend - out.bend) * amount;
  out.open += (to.open - out.open) * amount;
  out.shift += (to.shift - out.shift) * amount;
  out.drive += (to.drive - out.drive) * amount;
  out.tilt += (to.tilt - out.tilt) * amount;
  out.leading.lerp(to.leading, amount);
  out.trailing.lerp(to.trailing, amount);
}

export const POSTURES = {
  /** Loose and low, front hand pointing the way. */
  riding: posture({ crouch: 0.3, fold: 0.3, bend: 0.05, open: 0.6 }, [0.3, 0.08, 0.5], [0.02, 0.24, 0.5]),
  /** The same stance at speed, closer to the board. */
  fast: posture({ crouch: 0.52, fold: 0.52, bend: 0.08, open: 0.62, shift: 0.02 }, [0.36, 0.02, 0.42], [0.04, 0.16, 0.48]),
  tucked: posture({ crouch: 0.98, fold: 0.98, open: 0.42, shift: 0.03 }, [0.46, 0, 0.18], [0.36, 0.02, 0.06]),
  standing: posture({ crouch: 0.04, fold: 0.05, open: 0.3 }, [0.1, -0.1, 0.33], [0.06, -0.12, 0.32]),
  /** Chest open over the toes, front hand low and back hand high. */
  toeCarve: posture({ crouch: 0.66, fold: 0.04, bend: 0.12, open: 0.34, drive: 0.11 }, [0.6, -0.42, 0.38], [-0.12, 0.46, 0.52]),
  /** Sitting into the turn with the chest folded over the knees. */
  heelCarve: posture({ crouch: 0.78, fold: 0.6, bend: -0.04, open: 0.86, drive: -0.17 }, [0.4, 0.34, 0.5], [-0.42, -0.34, 0.42]),
  /** Board across the slope, chest still facing down it. */
  slashing: posture({ crouch: 0.72, fold: 0.46, bend: 0.1, open: 0.95, drive: -0.08 }, [0.34, 0.36, 0.56], [-0.12, 0.3, 0.6]),
  /** Wound up to jump: arms back, weight low. */
  loaded: posture({ crouch: 1.02, fold: 0.68, open: 0.4, shift: -0.05 }, [-0.18, -0.1, 0.4], [-0.26, -0.02, 0.42]),
  /** The top of the spring, arms thrown up and legs straight. */
  popping: posture({ crouch: -0.14, fold: -0.04, open: 0.42 }, [0.24, 0.66, 0.36], [0.16, 0.6, 0.38]),
  floating: posture({ crouch: 0.55, fold: 0.4, open: 0.42 }, [0.22, 0.3, 0.58], [0.06, 0.36, 0.6]),
  /** Legs reaching for the snow, arms out for balance. */
  spotting: posture({ crouch: 0.14, fold: 0.34, open: 0.5 }, [0.32, 0.26, 0.6], [0.12, 0.34, 0.6]),
  tumbling: posture({ crouch: 0.95, fold: 0.8 }, [0.34, 0.5, 0.42], [0.3, 0.2, 0.5]),
  /** Sat in the snow behind the board after a fall. */
  sitting: posture({ crouch: 2.05, fold: 0.18, open: 0.16, drive: -0.46, tilt: 0.34 }, [-0.12, -0.08, 0.42], [-0.16, -0.08, 0.42]),
  /** Turned back to the camera with one arm punched out to the side, clear of the head. */
  cheering: posture({ crouch: 0.12, fold: -0.06, bend: -0.06, open: -0.5 }, [0.42, 0.04, 0.24], [-0.46, 0.82, 0.18]),
  /** Facing down the run with both arms thrown up in a V. */
  hurrah: posture({ crouch: 0.08, fold: -0.12, open: 1.2 }, [-0.44, 0.92, 0.14], [0.5, 0.92, 0.12]),
  /** Turned to the camera with the hand out to the side of the head. */
  waving: posture({ crouch: 0.16, fold: 0.02, open: -0.3 }, [0.38, 0.02, 0.34], [-0.22, 0.92, 0.5]),
  glancing: posture({ crouch: 0.26, fold: 0.16, open: 0.06 }, [0.28, 0.1, 0.5], [0.04, 0.16, 0.5]),
  /** Ducking past something close. */
  flinching: posture({ crouch: 0.8, fold: 0.62, bend: -0.12, open: 0.4 }, [0.56, 0.42, 0.22], [0.5, 0.36, 0.26]),
} as const satisfies Record<string, Posture>;

/** A hold on the board in the air. */
export interface Grab {
  posture: Posture;
  hand: "leading" | "trailing";
  /** Where the hand meets the board: toe edge positive, heel edge negative, and the distance toward the leading end. */
  edge: number;
  along: number;
}

/** Hands on the board come from `edge` and `along`, so those entries only say where the free hand goes. */
const HOLD: Reach = [0, 0, 0];

export const GRABS = {
  indy: { posture: posture({ crouch: 1.42, fold: 0.96, open: 0.05, bend: -0.12 }, [-0.12, 0.66, 0.5], HOLD), hand: "trailing", edge: 0.15, along: -0.05 },
  mute: { posture: posture({ crouch: 1.42, fold: 0.96, open: 0.12, bend: 0.16 }, HOLD, [-0.16, 0.62, 0.52]), hand: "leading", edge: 0.15, along: 0.1 },
  /** Back arched and the board kicked up behind. */
  method: { posture: posture({ crouch: 1.34, fold: 0.12, open: 0.5, bend: 0.3, tilt: -0.62 }, HOLD, [0.3, 0.62, 0.46]), hand: "leading", edge: -0.15, along: 0.12 },
  stalefish: { posture: posture({ crouch: 1.42, fold: 0.7, open: 0.72, bend: -0.24, tilt: 0.12 }, [0.36, 0.56, 0.5], HOLD), hand: "trailing", edge: -0.15, along: -0.08 },
} as const satisfies Record<string, Grab>;
