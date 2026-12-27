/** What a landmark needs to know about the run to stand beside it. */
export interface RunShape {
  runCenter(z: number): number;
  runHalfWidth(z: number): number;
}

export interface Spot {
  readonly x: number;
  readonly z: number;
}

/** One lift tower per row of terrain, all the way down the mountain. */
export const ROW_LENGTH = 64;
/** The lift hangs over the rider's right, close enough to ride beneath. */
const LIFT_SIDE = -1;
const LIFT_SHARE = 0.6;
/** Half-width of the strip cut through the trees under the cable. */
export const LIFT_CLEARING = 4.5;
export const TOWER_RADIUS = 0.5;

const CABIN_SIDE = 1;
const CABIN_ROWS = 9;
const FIRST_CABIN_ROW = 3;
/** Metres between the edge of the run and the middle of a cabin. */
const CABIN_SETBACK = 5;
export const CABIN_CLEARING = 9;
export const CABIN_RADIUS = 3.7;

export const LANTERN_SPACING = 32;
/** Share of the run's half-width at which the lanterns stand. */
export const LANTERN_SHARE = 0.94;

export function towerAt(run: RunShape, row: number): Spot {
  const z = (row + 0.5) * ROW_LENGTH;
  return { x: run.runCenter(z) + LIFT_SIDE * run.runHalfWidth(z) * LIFT_SHARE, z };
}

/** Where the cable passes at a distance down the hill: straight between towers, bending a little at each. */
export function liftX(run: RunShape, z: number): number {
  const along = z / ROW_LENGTH - 0.5;
  const row = Math.floor(along);
  const above = towerAt(run, row).x;
  return above + (towerAt(run, row + 1).x - above) * (along - row);
}

export function cabinAt(run: RunShape, row: number): Spot | null {
  if (row < FIRST_CABIN_ROW || (row - FIRST_CABIN_ROW) % CABIN_ROWS !== 0) return null;
  const z = (row + 0.5) * ROW_LENGTH;
  return { x: run.runCenter(z) + CABIN_SIDE * (run.runHalfWidth(z) + CABIN_SETBACK), z };
}

/** `side` is 1 for the rider's left edge of the run, -1 for the right. */
export function lanternAt(run: RunShape, index: number, side: number): Spot {
  const z = (index + 0.5) * LANTERN_SPACING;
  return { x: run.runCenter(z) + side * run.runHalfWidth(z) * LANTERN_SHARE, z };
}
