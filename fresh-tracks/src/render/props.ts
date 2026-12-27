import { Color, IcosahedronGeometry, Vector3, type BufferGeometry } from "three";
import { mergeVertices } from "three/addons/utils/BufferGeometryUtils.js";
import { gradientNoise } from "../sim/noise.ts";
import { createRandom, randomBetween } from "../sim/rng.ts";
import { MeshBuilder, tint } from "./meshBuilder.ts";

interface PineShape {
  seed: number;
  height: number;
  /** Reach of the lowest boughs. */
  radius: number;
  whorls: number;
  boughs: number;
  /** How far each bough hangs below where it leaves the trunk, as a share of its length. */
  droop: number;
  /** Thickness of the snow lying on the boughs. */
  load: number;
}

const PINES: readonly PineShape[] = [
  { seed: 11, height: 7.2, radius: 1.75, whorls: 12, boughs: 8, droop: 0.42, load: 0.11 },
  { seed: 23, height: 8.6, radius: 1.35, whorls: 14, boughs: 7, droop: 0.62, load: 0.12 },
  { seed: 37, height: 6.3, radius: 1.8, whorls: 11, boughs: 8, droop: 0.72, load: 0.22 },
];
export const PINE_SHAPES = PINES.length;

/** How a tree is drawn when each whorl is one star-shaped skirt. */
interface SkirtDetail {
  skirts: number;
  /** Corners round each star, tips and notches together. */
  points: number;
}

export const NEAR_HILLSIDE: SkirtDetail = { skirts: 7, points: 12 };
export const FAR_HILLSIDE: SkirtDetail = { skirts: 6, points: 8 };
const CLOSE_CASTER: SkirtDetail = { skirts: 9, points: 12 };

export interface Pine {
  geometry: BufferGeometry;
  /** Indices at the front of the mesh that only cast shadows: a plainer tree with the same outline. */
  casterIndices: number;
}

const TRUNK_CLEARANCE = 0.75;
const NEEDLES_INNER = new Color("#0d2a2e");
const NEEDLES_TIP = new Color("#2f6a5c");
const SNOW = new Color("#f3f6ff");
const SNOW_EDGE = new Color("#c9d8f7");
const BARK = new Color("#4a342c");
const STONE = new Color("#6d6878");
const STRAW = new Color("#c79a5b");
const STRAW_ROOT = new Color("#7d5a3d");
const UP = new Vector3(0, 1, 0);

interface Bough {
  outward: Vector3;
  across: Vector3;
  /** Height where it leaves the trunk. */
  height: number;
  length: number;
  width: number;
  drop: number;
  load: number;
}

/** A point on a bough: `along` 0..1 from trunk to tip, `side` -1..1 across it, `lift` above its surface. */
function boughPoint(bough: Bough, along: number, side: number, lift: number): Vector3 {
  const spread = bough.width * Math.sin(Math.min(1, along * 1.25 + 0.12) * Math.PI) ** 0.7;
  const sag = bough.drop * along ** 1.7 + Math.abs(side) * bough.width * 0.35;
  return new Vector3()
    .addScaledVector(bough.outward, 0.06 + bough.length * along)
    .addScaledVector(bough.across, side * spread)
    .addScaledVector(UP, bough.height - sag + lift);
}

/** Needles hang as a folded blade; snow lies along its spine as a rounded pad. */
function addBough(builder: MeshBuilder, bough: Bough, random: () => number): void {
  const needle = new Color();
  const normal = new Vector3();
  let previous: number[] | null = null;
  for (const along of [0.05, 0.5, 1]) {
    needle.lerpColors(NEEDLES_INNER, NEEDLES_TIP, along);
    const spine = builder.vertex(boughPoint(bough, along, 0, 0), normal.copy(UP).addScaledVector(bough.outward, 0.5), needle);
    if (along === 1) {
      if (!previous) break;
      builder.triangle(previous[0], previous[1], spine);
      builder.triangle(previous[1], previous[2], spine);
      break;
    }
    const left = builder.vertex(boughPoint(bough, along, -1, 0), normal.copy(bough.across).multiplyScalar(-1).addScaledVector(bough.outward, 0.6), needle);
    const right = builder.vertex(boughPoint(bough, along, 1, 0), normal.copy(bough.across).addScaledVector(bough.outward, 0.6), needle);
    if (previous) {
      builder.quad(previous[0], previous[1], spine, left);
      builder.quad(previous[1], previous[2], right, spine);
    }
    previous = [left, spine, right];
  }
  addSprigs(builder, bough, random);
  if (random() > 0.1) addSnowPad(builder, bough);
}

/** Loose twigs break up the outline, which is most of what a tree is against a bright sky. */
function addSprigs(builder: MeshBuilder, bough: Bough, random: () => number): void {
  for (const side of [-1, 1]) {
    for (const along of [0.42, 0.72]) {
      const reach = 0.16 + random() * 0.16;
      const base = boughPoint(bough, along - 0.12, side * 0.8, 0);
      const forward = boughPoint(bough, along + 0.1, side * 0.8, 0);
      const tip = boughPoint(bough, along + reach, side * (1.25 + random() * 0.4), -0.05 - random() * 0.08);
      const normal = new Vector3().copy(bough.across).multiplyScalar(side).addScaledVector(UP, 0.6);
      builder.triangle(builder.vertex(base, normal, NEEDLES_INNER), builder.vertex(forward, normal, NEEDLES_TIP), builder.vertex(tip, normal, NEEDLES_TIP));
    }
  }
}

function addSnowPad(builder: MeshBuilder, bough: Bough): void {
  const normal = new Vector3();
  let previous: number[] | null = null;
  for (const along of [0.14, 0.58, 0.97]) {
    const end = along !== 0.58;
    const thickness = bough.load * (end ? 0.35 : 1);
    const reach = end ? 0.35 : 0.8;
    const left = builder.vertex(boughPoint(bough, along, -reach, 0.02), normal.copy(bough.across).multiplyScalar(-1).addScaledVector(UP, 0.7), SNOW_EDGE);
    const spine = builder.vertex(boughPoint(bough, along, 0, thickness), normal.copy(UP).addScaledVector(bough.outward, 0.25), SNOW);
    const right = builder.vertex(boughPoint(bough, along, reach, 0.02), normal.copy(bough.across).addScaledVector(UP, 0.7), SNOW_EDGE);
    if (previous) {
      builder.quad(previous[0], previous[1], spine, left);
      builder.quad(previous[1], previous[2], right, spine);
    }
    previous = [left, spine, right];
  }
}

/** A cone on the trunk's axis: the trunk itself, or the dark heart of the tree seen between its boughs. */
function addCone(builder: MeshBuilder, bottom: number, top: number, radius: number, sides: number, foot: Color, tip: Color): void {
  const apex = builder.vertex(new Vector3(0, top, 0), UP, tip);
  const ring: number[] = [];
  for (let side = 0; side < sides; side++) {
    const angle = (side / sides) * Math.PI * 2;
    const outward = new Vector3(Math.cos(angle), 0, Math.sin(angle));
    ring.push(builder.vertex(outward.clone().multiplyScalar(radius).setY(bottom), outward, foot));
  }
  ring.forEach((corner, side) => builder.triangle(corner, apex, ring[(side + 1) % sides]));
}

/** How far boughs reach from the trunk at a share of the way up. */
function reachAt(shape: PineShape, up: number): number {
  return shape.radius * (1 - up) ** 0.82 + 0.2;
}

function heightAt(shape: PineShape, up: number): number {
  return TRUNK_CLEARANCE + (shape.height - TRUNK_CLEARANCE - 0.1) * up;
}

/** One whorl as a drooping star. Laid over the needles, a smaller snowy star leaves a dark fringe showing. */
function addSkirt(builder: MeshBuilder, shape: PineShape, skirt: number, { skirts, points }: SkirtDetail, snowy: boolean): void {
  const up = skirt / skirts;
  // The needles and the snow on them are drawn separately, so both repeat the same random outline.
  const random = createRandom(shape.seed * 97 + skirt);
  const reach = reachAt(shape, up) * (snowy ? 0.9 : 1);
  const lift = snowy ? shape.load : 0;
  const height = heightAt(shape, up + randomBetween(random, -0.03, 0.03)) + lift;
  const apex = builder.vertex(new Vector3(0, height + reach * 0.42, 0), UP, snowy ? SNOW : NEEDLES_INNER);
  const ring: number[] = [];
  for (let point = 0; point < points; point++) {
    const tip = point % 2 === 0;
    const angle = skirt * 2.4 + ((point + randomBetween(random, -0.3, 0.3)) / points) * Math.PI * 2;
    // Shallow notches: deep ones line up into chevrons once the whorls are stacked.
    const extent = reach * (tip ? randomBetween(random, 0.95, 1.16) : randomBetween(random, 0.76, 0.92));
    const outward = new Vector3(Math.cos(angle), 0, Math.sin(angle));
    const position = outward.clone().multiplyScalar(extent).setY(height - extent * shape.droop * (tip ? 1 : randomBetween(random, 0.62, 0.86)));
    const color = snowy ? SNOW_EDGE : tip ? NEEDLES_TIP : NEEDLES_INNER;
    ring.push(builder.vertex(position, outward.addScaledVector(UP, snowy ? 0.8 : 0.35), color));
  }
  ring.forEach((corner, point) => builder.triangle(corner, apex, ring[(point + 1) % points]));
}

/** For trees on the hillside, where the outline still reads but single boughs do not. */
export function createHillsidePine(index: number, detail: SkirtDetail): Pine {
  const shape = PINES[index];
  const builder = new MeshBuilder();
  for (let skirt = 0; skirt < detail.skirts; skirt++) addSkirt(builder, shape, skirt, detail, false);
  const casterIndices = builder.indexCount;
  // The same skirts again, so the snow can sit on them without casting its own shadow.
  for (let skirt = 0; skirt < detail.skirts; skirt++) {
    addSkirt(builder, shape, skirt, detail, false);
    addSkirt(builder, shape, skirt, detail, true);
  }
  return { geometry: builder.build(), casterIndices };
}

/** For trees beside the rider: whorls of separate drooping boughs, shorter and steeper toward the top. */
export function createClosePine(index: number): Pine {
  const shape = PINES[index];
  const random = createRandom(shape.seed);
  const builder = new MeshBuilder();
  for (let skirt = 0; skirt < CLOSE_CASTER.skirts; skirt++) addSkirt(builder, shape, skirt, CLOSE_CASTER, false);
  const casterIndices = builder.indexCount;
  addCone(builder, 0, shape.height * 0.5, 0.19, 6, BARK, BARK);
  addCone(builder, TRUNK_CLEARANCE - 0.1, shape.height - 0.15, shape.radius * 0.5, 8, NEEDLES_INNER, NEEDLES_TIP);
  addCone(builder, shape.height - 0.42, shape.height + 0.02, 0.13, 5, SNOW_EDGE, SNOW);
  for (let whorl = 0; whorl < shape.whorls; whorl++) {
    // Whorls crowd together toward the top, where short boughs would leave the core bare.
    const up = 1 - (1 - whorl / shape.whorls) ** 1.3;
    const reach = reachAt(shape, up);
    const twist = whorl * 2.4 + random();
    // Fewer boughs are needed to close the circle near the top.
    const boughs = Math.max(4, Math.round(shape.boughs * (1 - up * 0.5)));
    for (let bough = 0; bough < boughs; bough++) {
      const angle = twist + (bough / boughs) * Math.PI * 2 + randomBetween(random, -0.22, 0.22);
      const length = reach * randomBetween(random, 0.78, 1.14);
      addBough(builder, {
        outward: new Vector3(Math.cos(angle), 0, Math.sin(angle)),
        across: new Vector3(-Math.sin(angle), 0, Math.cos(angle)),
        height: heightAt(shape, up) + randomBetween(random, -0.1, 0.12),
        length,
        width: length * 0.36,
        drop: length * shape.droop * randomBetween(random, 0.8, 1.2),
        load: shape.load * (0.5 + 0.7 * (1 - up)),
      }, random);
    }
  }
  return { geometry: builder.build(), casterIndices };
}

/** For forest near the horizon, where only the outline and the ratio of snow to needles matter. */
export function createDistantPine(index: number): Pine {
  const shape = PINES[index];
  const builder = new MeshBuilder();
  const tiers = 3;
  const sides = 4;
  const blend = new Color();
  for (let tier = 0; tier < tiers; tier++) {
    const up = tier / tiers;
    const bottom = TRUNK_CLEARANCE + (shape.height - TRUNK_CLEARANCE) * up;
    const radius = shape.radius * 1.02 * (1 - up) ** 0.85 + 0.1;
    const top = builder.vertex(new Vector3(0, bottom + (shape.height / tiers) * 1.35, 0), UP, SNOW);
    const ring: number[] = [];
    for (let side = 0; side < sides; side++) {
      const angle = (side / sides) * Math.PI * 2 + tier;
      const outward = new Vector3(Math.cos(angle), 0, Math.sin(angle));
      blend.lerpColors(NEEDLES_INNER, SNOW_EDGE, side % 2 === 0 ? 0.05 : 0.32);
      ring.push(builder.vertex(outward.clone().multiplyScalar(radius).setY(bottom - radius * shape.droop * 0.5), outward.addScaledVector(UP, 0.5), blend));
    }
    ring.forEach((corner, side) => builder.triangle(corner, top, ring[(side + 1) % sides]));
  }
  return { geometry: builder.build(), casterIndices: 0 };
}

/** A weathered boulder; the surface shader settles snow on whatever faces up. */
export function createRockGeometry(subdivisions: number): BufferGeometry {
  const shell = new IcosahedronGeometry(1, subdivisions);
  shell.deleteAttribute("uv");
  shell.deleteAttribute("normal");
  const rock = mergeVertices(shell);
  const positions = rock.getAttribute("position");
  const point = new Vector3();
  for (let vertex = 0; vertex < positions.count; vertex++) {
    point.fromBufferAttribute(positions, vertex);
    const bulge = gradientNoise(point.x * 1.3 + point.y * 0.7 + 4, point.z * 1.3 - point.y * 0.4, 5);
    const chips = Math.abs(gradientNoise(point.x * 3.1 + 9, point.z * 3.1 + point.y * 2.3, 8));
    point.multiplyScalar(1 + bulge * 0.45 - chips * 0.32);
    positions.setXYZ(vertex, point.x * 1.05, point.y * 0.72 + 0.22, point.z * 1.2);
  }
  rock.computeVertexNormals();
  return tint(rock, STONE);
}

/** Dry grass standing out of the snow: the only thing close enough to the ground to show speed. */
export function createGrassGeometry(): BufferGeometry {
  const random = createRandom(71);
  const builder = new MeshBuilder();
  for (let blade = 0; blade < 11; blade++) {
    const angle = random() * Math.PI * 2;
    const lean = randomBetween(random, 0.08, 0.34);
    const height = randomBetween(random, 0.26, 0.62);
    const outward = new Vector3(Math.cos(angle), 0, Math.sin(angle));
    const across = new Vector3(-outward.z, 0, outward.x);
    const root = outward.clone().multiplyScalar(random() * 0.12);
    const bend = root.clone().addScaledVector(outward, lean * 0.35).addScaledVector(UP, height * 0.62);
    const tip = root.clone().addScaledVector(outward, lean).addScaledVector(UP, height);
    const normal = outward.clone().addScaledVector(UP, 0.8);
    const left = builder.vertex(root.clone().addScaledVector(across, -0.012), normal, STRAW_ROOT);
    const right = builder.vertex(root.clone().addScaledVector(across, 0.012), normal, STRAW_ROOT);
    const upperLeft = builder.vertex(bend.clone().addScaledVector(across, -0.009), normal, STRAW);
    const upperRight = builder.vertex(bend.clone().addScaledVector(across, 0.009), normal, STRAW);
    builder.quad(left, right, upperRight, upperLeft);
    builder.triangle(upperLeft, upperRight, builder.vertex(tip, normal, STRAW));
  }
  return builder.build();
}
