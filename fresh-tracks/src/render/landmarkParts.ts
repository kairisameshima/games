import { BoxGeometry, BufferGeometry, Color, ConeGeometry, CylinderGeometry, Float32BufferAttribute, SphereGeometry, TorusGeometry } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { assemble, type Piece } from "./meshBuilder.ts";

const STEEL = new Color("#2d5a66");
const STEEL_DARK = new Color("#1f3b47");
const SIGNAL = new Color("#e8432f");
const CREAM = new Color("#f6e6c8");
const RUBBER = new Color("#1b2230");
const LOG = new Color("#7a4a2c");
const LOG_END = new Color("#c08a56");
const PLANK = new Color("#5a3522");
const STONEWORK = new Color("#6a6470");
const SNOW = new Color("#f3f6ff");
const TRIM = new Color("#d9583c");
const LAMP = new Color("#ffb257");
const WINDOW = new Color("#ffc069");
const POLE = new Color("#8a5a38");

/** Height of the cable where it crosses a tower. */
export const CABLE_HEIGHT = 10.4;
/** Distance of each cable from the middle of the tower. */
export const CABLE_SPREAD = 2.5;
const FOOTING = 2.5;
export const LANTERN_HEIGHT = 1.5;

/** Local +z runs down the line. */
export function createTower(): BufferGeometry {
  const pieces: Piece[] = [
    { geometry: new CylinderGeometry(0.2, 0.34, CABLE_HEIGHT + FOOTING, 10).translate(0, (CABLE_HEIGHT - FOOTING) / 2, 0), color: STEEL },
    { geometry: new CylinderGeometry(0.62, 0.72, FOOTING, 10).translate(0, 0.35 - FOOTING / 2, 0), color: STONEWORK },
    { geometry: new CylinderGeometry(0.262, 0.27, 0.5, 10).translate(0, 4.2, 0), color: CREAM },
    { geometry: new CylinderGeometry(0.258, 0.262, 0.5, 10).translate(0, 4.7, 0), color: SIGNAL },
    { geometry: new RoundedBoxGeometry(CABLE_SPREAD * 2 + 0.7, 0.28, 0.34, 2, 0.06).translate(0, CABLE_HEIGHT + 0.55, 0), color: STEEL },
    { geometry: new RoundedBoxGeometry(CABLE_SPREAD * 2 + 0.6, 0.14, 0.4, 2, 0.06).translate(0, CABLE_HEIGHT + 0.75, 0), color: SNOW },
    { geometry: new SphereGeometry(0.13, 10, 8).translate(0, CABLE_HEIGHT + 0.26, 0.3), color: LAMP, glow: 1 },
  ];
  for (const side of [-1, 1]) {
    const x = side * CABLE_SPREAD;
    pieces.push({ geometry: new BoxGeometry(0.1, 0.55, 0.12).translate(x, CABLE_HEIGHT + 0.3, 0), color: STEEL_DARK });
    pieces.push({ geometry: new BoxGeometry(0.08, 0.1, 2.1).translate(x, CABLE_HEIGHT + 0.12, 0), color: STEEL_DARK });
    for (let wheel = 0; wheel < 4; wheel++) {
      pieces.push({ geometry: new CylinderGeometry(0.17, 0.17, 0.09, 10).rotateZ(Math.PI / 2).translate(x, CABLE_HEIGHT - 0.1, (wheel - 1.5) * 0.54), color: wheel % 2 === 0 ? SIGNAL : RUBBER });
    }
  }
  for (let rung = 0; rung < 12; rung++) {
    pieces.push({ geometry: new BoxGeometry(0.42, 0.035, 0.035).translate(0, 1.6 + rung * 0.72, 0.36), color: STEEL_DARK });
  }
  return assemble(pieces);
}

/** A two-seat chair. Origin at the grip on the cable, so it swings from there. */
export function createChair(): BufferGeometry {
  const pieces: Piece[] = [
    { geometry: new BoxGeometry(0.12, 0.2, 0.34).translate(0, -0.05, 0), color: STEEL_DARK },
    { geometry: new CylinderGeometry(0.035, 0.035, 1.75, 6).translate(0, -0.95, 0), color: STEEL },
    { geometry: new TorusGeometry(0.5, 0.035, 6, 10, Math.PI / 2).rotateY(Math.PI / 2).translate(0, -1.82, -0.5), color: STEEL },
    { geometry: new CylinderGeometry(0.035, 0.035, 0.75, 6).translate(0, -2.2, -0.5), color: STEEL },
    { geometry: new RoundedBoxGeometry(1.25, 0.08, 0.5, 2, 0.03).translate(0, -2.62, -0.22), color: SIGNAL },
    { geometry: new RoundedBoxGeometry(1.25, 0.5, 0.07, 2, 0.03).rotateX(-0.16).translate(0, -2.32, -0.47), color: SIGNAL },
    { geometry: new RoundedBoxGeometry(1.2, 0.07, 0.44, 2, 0.03).translate(0, -2.555, -0.22), color: SNOW },
    { geometry: new BoxGeometry(1.25, 0.03, 0.05).translate(0, -2.98, 0.2), color: STEEL_DARK },
    { geometry: new SphereGeometry(0.075, 8, 6).translate(0, -2.02, -0.44), color: LAMP, glow: 1 },
  ];
  for (const side of [-1, 1]) {
    pieces.push({ geometry: new CylinderGeometry(0.022, 0.022, 0.62, 5).rotateX(-0.5).translate(side * 0.6, -2.75, 0.08), color: STEEL });
    pieces.push({ geometry: new BoxGeometry(0.05, 0.05, 0.5).translate(side * 0.62, -2.3, -0.24), color: STEEL });
  }
  return assemble(pieces);
}

/** The same chair from far enough away that only its seat, back and hanger show. */
export function createDistantChair(): BufferGeometry {
  return assemble([
    { geometry: new BoxGeometry(0.09, 2.6, 0.09).translate(0, -1.3, -0.25), color: STEEL },
    { geometry: new BoxGeometry(1.25, 0.12, 0.5).translate(0, -2.6, -0.22), color: SIGNAL },
    { geometry: new BoxGeometry(1.25, 0.5, 0.08).rotateX(-0.16).translate(0, -2.32, -0.47), color: SIGNAL },
    { geometry: new BoxGeometry(0.12, 0.12, 0.12).translate(0, -2.02, -0.42), color: LAMP, glow: 1 },
  ]);
}

/** A marker by day, a lantern by night. */
export function createLantern(): BufferGeometry {
  return assemble([
    { geometry: new CylinderGeometry(0.028, 0.036, LANTERN_HEIGHT + 0.6, 6).translate(0, LANTERN_HEIGHT / 2 - 0.3, 0), color: POLE },
    { geometry: new BoxGeometry(0.34, 0.03, 0.03).translate(0.13, LANTERN_HEIGHT - 0.02, 0), color: POLE },
    { geometry: new CylinderGeometry(0.075, 0.09, 0.2, 6).translate(0.26, LANTERN_HEIGHT - 0.24, 0), color: LAMP, glow: 1 },
    { geometry: new ConeGeometry(0.13, 0.1, 6).translate(0.26, LANTERN_HEIGHT - 0.09, 0), color: STEEL_DARK },
    { geometry: new CylinderGeometry(0.09, 0.09, 0.03, 6).translate(0.26, LANTERN_HEIGHT - 0.35, 0), color: STEEL_DARK },
    { geometry: new CylinderGeometry(0.047, 0.047, 0.16, 6).translate(0, LANTERN_HEIGHT - 0.5, 0), color: SIGNAL },
    { geometry: new SphereGeometry(0.075, 8, 6).scale(1, 0.7, 1).translate(0, LANTERN_HEIGHT + 0.02, 0), color: SNOW },
  ]);
}

const CABIN_LENGTH = 5.6;
const CABIN_DEPTH = 4.2;
const WALL_HEIGHT = 2.6;
const LOG_RADIUS = 0.17;
const ROOF_RISE = 2.1;
const EAVES = 0.75;

function logWalls(): Piece[] {
  const pieces: Piece[] = [];
  const courses = Math.floor(WALL_HEIGHT / (LOG_RADIUS * 1.8));
  for (let course = 0; course < courses; course++) {
    const y = LOG_RADIUS + course * LOG_RADIUS * 1.8;
    for (const side of [-1, 1]) {
      pieces.push({ geometry: new CylinderGeometry(LOG_RADIUS, LOG_RADIUS, CABIN_LENGTH + 0.6, 7).rotateZ(Math.PI / 2).translate(0, y, (side * CABIN_DEPTH) / 2), color: LOG });
      pieces.push({ geometry: new CylinderGeometry(LOG_RADIUS, LOG_RADIUS, CABIN_DEPTH + 0.6, 7).rotateX(Math.PI / 2).translate((side * CABIN_LENGTH) / 2, y + LOG_RADIUS * 0.9, 0), color: LOG });
    }
    if (course % 2 === 0) {
      for (const x of [-1, 1]) {
        for (const z of [-1, 1]) {
          pieces.push({ geometry: new CylinderGeometry(LOG_RADIUS * 0.9, LOG_RADIUS * 0.9, 0.02, 7).rotateZ(Math.PI / 2).translate(x * (CABIN_LENGTH / 2 + 0.31), y, (z * CABIN_DEPTH) / 2), color: LOG_END });
        }
      }
    }
  }
  return pieces;
}

/** The triangle of planks between the top log and the roof, with a round window. */
function gable(side: number): Piece[] {
  const half = CABIN_DEPTH / 2 + 0.1;
  const x = (side * CABIN_LENGTH) / 2;
  const corners = side > 0 ? [x, WALL_HEIGHT, half, x, WALL_HEIGHT, -half, x, WALL_HEIGHT + ROOF_RISE, 0] : [x, WALL_HEIGHT, -half, x, WALL_HEIGHT, half, x, WALL_HEIGHT + ROOF_RISE, 0];
  const wall = new BufferGeometry();
  wall.setAttribute("position", new Float32BufferAttribute(corners, 3));
  wall.computeVertexNormals();
  return [
    { geometry: wall, color: PLANK },
    { geometry: new CylinderGeometry(0.34, 0.34, 0.06, 14).rotateZ(Math.PI / 2).translate(x + side * 0.04, WALL_HEIGHT + 0.75, 0), color: WINDOW, glow: 0.8 },
    { geometry: new TorusGeometry(0.35, 0.05, 6, 16).rotateY(Math.PI / 2).translate(x + side * 0.06, WALL_HEIGHT + 0.75, 0), color: TRIM },
  ];
}

function windowAt(x: number, y: number, z: number, width: number, facing: number): Piece[] {
  const out = facing * 0.2;
  const pieces: Piece[] = [
    { geometry: new BoxGeometry(width, 0.95, 0.06).translate(x, y, z + out), color: WINDOW, glow: 1 },
    { geometry: new BoxGeometry(width + 0.2, 0.09, 0.14).translate(x, y + 0.52, z + out), color: TRIM },
    { geometry: new BoxGeometry(width + 0.28, 0.1, 0.2).translate(x, y - 0.52, z + out), color: TRIM },
    { geometry: new RoundedBoxGeometry(width + 0.24, 0.09, 0.2, 2, 0.04).translate(x, y - 0.44, z + out * 1.1), color: SNOW },
    { geometry: new BoxGeometry(0.06, 0.95, 0.09).translate(x, y, z + out), color: TRIM },
    { geometry: new BoxGeometry(width, 0.06, 0.09).translate(x, y, z + out), color: TRIM },
  ];
  for (const side of [-1, 1]) pieces.push({ geometry: new BoxGeometry(0.1, 1.05, 0.12).translate(x + side * (width / 2 + 0.05), y, z + out), color: TRIM });
  return pieces;
}

function roof(): Piece[] {
  const span = CABIN_DEPTH / 2 + EAVES;
  const drop = (ROOF_RISE * EAVES) / (CABIN_DEPTH / 2);
  const pitch = Math.atan2(ROOF_RISE + drop, span);
  const length = Math.hypot(ROOF_RISE + drop, span) + 0.15;
  const pieces: Piece[] = [];
  for (const side of [-1, 1]) {
    const middle = [0, WALL_HEIGHT + ROOF_RISE - (ROOF_RISE + drop) / 2 + 0.08, (side * span) / 2] as const;
    pieces.push({ geometry: new BoxGeometry(CABIN_LENGTH + EAVES * 2, 0.12, length).rotateX(side * pitch).translate(...middle), color: PLANK });
    // A winter's worth of snow, overhanging the boards.
    pieces.push({ geometry: new RoundedBoxGeometry(CABIN_LENGTH + EAVES * 2 + 0.24, 0.5, length + 0.22, 4, 0.22).rotateX(side * pitch).translate(middle[0], middle[1] + 0.3, middle[2]), color: SNOW });
  }
  return pieces;
}

function stringLights(): Piece[] {
  const pieces: Piece[] = [];
  const z = CABIN_DEPTH / 2 + EAVES + 0.02;
  const lights = 15;
  for (let light = 0; light < lights; light++) {
    const along = light / (lights - 1);
    const sag = 0.16 * Math.sin(along * Math.PI * 3) ** 2;
    pieces.push({ geometry: new SphereGeometry(0.06, 6, 5).translate((along - 0.5) * (CABIN_LENGTH + 1.2), WALL_HEIGHT - 0.86 - sag, z), color: LAMP, glow: 1 });
  }
  return pieces;
}

/** Local +z faces the run. The stone base reaches well down, so it stands level on any slope. */
export function createCabin(): BufferGeometry {
  const front = CABIN_DEPTH / 2;
  const deck = front + 1;
  return assemble([
    { geometry: new BoxGeometry(CABIN_LENGTH + 0.5, 5, CABIN_DEPTH + 0.5).translate(0, -2.5, 0), color: STONEWORK },
    { geometry: new BoxGeometry(CABIN_LENGTH + 0.8, 0.16, 2.1).translate(0, -0.05, deck), color: PLANK },
    { geometry: new BoxGeometry(CABIN_LENGTH + 0.6, 4, 0.2).translate(0, -2.1, deck + 0.9), color: PLANK },
    ...logWalls(),
    ...gable(1),
    ...gable(-1),
    ...windowAt(-1.6, 1.35, front, 1.3, 1),
    ...windowAt(1.75, 1.35, front, 1.1, 1),
    { geometry: new BoxGeometry(0.98, 2, 0.1).translate(0.18, 1, front + 0.17), color: TRIM },
    { geometry: new SphereGeometry(0.05, 6, 5).translate(0.52, 1, front + 0.26), color: LAMP },
    { geometry: new SphereGeometry(0.11, 8, 6).translate(0.18, 2.28, front + 0.34), color: LAMP, glow: 1 },
    ...roof(),
    { geometry: new BoxGeometry(0.75, 2.4, 0.75).translate(-1.5, WALL_HEIGHT + ROOF_RISE + 0.1, -0.7), color: STONEWORK },
    { geometry: new RoundedBoxGeometry(0.95, 0.24, 0.95, 3, 0.1).translate(-1.5, WALL_HEIGHT + ROOF_RISE + 1.38, -0.7), color: SNOW },
    ...stringLights(),
    // Someone's skis, left against the wall.
    { geometry: new RoundedBoxGeometry(0.09, 1.75, 0.03, 2, 0.012).rotateX(-0.12).rotateZ(0.06).translate(-0.62, 0.9, front + 0.34), color: SIGNAL },
    { geometry: new RoundedBoxGeometry(0.09, 1.75, 0.03, 2, 0.012).rotateX(-0.12).rotateZ(-0.05).translate(-0.48, 0.9, front + 0.34), color: SIGNAL },
  ]);
}

/** Top of the chimney, where smoke starts, in the cabin's own space. */
export const CHIMNEY = { x: -1.5, y: WALL_HEIGHT + ROOF_RISE + 1.5, z: -0.7 };
export const PORCH_LAMP = { x: 0.3, y: 1.5, z: CABIN_DEPTH / 2 + 2.7 };
