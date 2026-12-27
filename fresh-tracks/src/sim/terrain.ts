import { CABIN_CLEARING, CABIN_RADIUS, cabinAt, LIFT_CLEARING, liftX, ROW_LENGTH, TOWER_RADIUS, towerAt, type Spot } from "./landmarks.ts";
import { fractalNoise, latticeValue, valueNoise } from "./noise.ts";
import { createRandom, randomBetween } from "./rng.ts";
import { SnowPack } from "./snow.ts";

// World axes: +z runs down the fall line, +x is to the rider's left when facing downhill, +y is up.

export const CHUNK_SIZE = ROW_LENGTH;
/** Open snow guaranteed either side of the run's centre line, so there is always a way down. */
export const CLEAR_LANE_HALF_WIDTH = 5;

export const BASE_GRADE = 0.3;
/** Slow swells in steepness: the grade wanders by about ±0.07. */
const GRADE_SWELL_HEIGHT = 22;
const GRADE_SWELL_LENGTH = 320;
const MEANDER_WIDE = 70;
const MEANDER_WIDE_LENGTH = 420;
const MEANDER_TIGHT = 26;
const MEANDER_TIGHT_LENGTH = 160;
const RUN_HALF_WIDTH = 46;
const RUN_WIDTH_SWING = 14;
const RUN_WIDTH_LENGTH = 270;
/** The run is a shallow bowl, so drifting wide climbs a little and gravity eases the rider back. */
const BOWL_CURVE = 0.0022;
const WALL_HEIGHT = 30;
const WALL_RAMP = 55;
/** Partway up the ramp the walls start climbing to a wandering ridgeline, then fall away behind it. */
const RIDGE_START = 22;
const RIDGE_HEIGHT = 42;
const RIDGE_HEIGHT_SWING = 24;
const RIDGE_REACH = 92;
const RIDGE_REACH_SWING = 18;
const RIDGE_LENGTH = 130;
const RIDGE_FALLOFF = 0.5;
const CRAG_HEIGHT = 7;
const CRAG_SCALE = 24;
const ROLLER_HEIGHT = 1.4;
const ROLLER_SCALE = 30;
const SWELL_HEIGHT = 4;
const SWELL_SCALE = 150;
const GRADIENT_STEP = 0.3;

const OBSTACLE_CANDIDATES = 70;
/** Extra trees tried only outside the run, so the forest is dense while the run's own layout is unchanged. */
const FOREST_CANDIDATES = 110;
const FOREST_MARGIN = 5;
/** Trees thin out over this stretch below the ridgeline. */
const TREELINE_START = 78;
const TREELINE_LENGTH = 40;
/** Nothing grows where the ridge hides it from the run. */
const LAST_TREE = 140;
const OBSTACLE_ID_SPAN = 256;
const START_CLEAR_LENGTH = 90;
const OPEN_RUN_DENSITY = 0.025;
const RUN_EDGE_DENSITY = 0.08;
const ISLAND_DENSITY = 0.4;
const ISLAND_THRESHOLD = 0.3;
const ISLAND_SCALE = 60;
const FOREST_DENSITY = 0.6;
const ROCK_SHARE_IN_RUN = 0.22;
const ROCK_SHARE_IN_FOREST = 0.08;
/** Collision radius per unit of scale: a pine's lower branches, a rock's body. */
const PINE_RADIUS = 0.7;
const ROCK_RADIUS = 0.9;

export type ObstacleKind = "pine" | "rock" | "tower" | "cabin";

export interface Obstacle {
  readonly id: number;
  readonly kind: ObstacleKind;
  readonly x: number;
  readonly z: number;
  readonly radius: number;
  readonly scale: number;
  readonly yaw: number;
}

export interface SlopeGradient {
  /** Height change per metre along x and z. */
  x: number;
  z: number;
}

interface Chunk {
  readonly cz: number;
  readonly obstacles: Obstacle[];
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function smooth(value: number): number {
  return value * value * (3 - 2 * value);
}

/** An endless mountainside: a meandering groomed run in a valley between forested walls. */
export class Terrain {
  readonly seed: number;
  readonly snow = new SnowPack();
  private readonly meanderPhaseWide: number;
  private readonly meanderPhaseTight: number;
  private readonly gradePhase: number;
  private readonly chunks = new Map<number, Chunk>();

  constructor(seed: number) {
    this.seed = seed;
    this.meanderPhaseWide = latticeValue(1, 2, seed) * Math.PI * 2;
    this.meanderPhaseTight = latticeValue(3, 4, seed) * Math.PI * 2;
    this.gradePhase = latticeValue(5, 6, seed) * Math.PI * 2;
  }

  runCenter(z: number): number {
    return (
      MEANDER_WIDE * Math.sin(z / MEANDER_WIDE_LENGTH + this.meanderPhaseWide) +
      MEANDER_TIGHT * Math.sin(z / MEANDER_TIGHT_LENGTH + this.meanderPhaseTight)
    );
  }

  runHalfWidth(z: number): number {
    return RUN_HALF_WIDTH + RUN_WIDTH_SWING * Math.sin(z / RUN_WIDTH_LENGTH + this.gradePhase * 0.5);
  }

  height(x: number, z: number): number {
    const fromCenter = x - this.runCenter(z);
    const offset = Math.abs(fromCenter);
    const halfWidth = this.runHalfWidth(z);
    const bowl = BOWL_CURVE * Math.min(offset, halfWidth + WALL_RAMP) ** 2;
    const wall = WALL_HEIGHT * smooth(clamp01((offset - halfWidth) / WALL_RAMP)) + this.ridge(x, z, offset - halfWidth - RIDGE_START, Math.sign(fromCenter));
    const rollers = ROLLER_HEIGHT * fractalNoise(x / ROLLER_SCALE, z / ROLLER_SCALE, this.seed, 2);
    const swell = SWELL_HEIGHT * valueNoise(x / SWELL_SCALE, z / SWELL_SCALE, this.seed + 1);
    return this.floorHeight(z) - BASE_GRADE * z + bowl + wall + rollers + swell + this.cover(offset, halfWidth, x, z) * .55;
  }

  /** How far the run's floor swells above or below an even fall line. */
  floorHeight(z: number): number {
    return GRADE_SWELL_HEIGHT * Math.sin(z / GRADE_SWELL_LENGTH + this.gradePhase);
  }

  private ridge(x: number, z: number, beyond: number, side: number): number {
    if (beyond <= 0) return 0;
    const reach = RIDGE_REACH + RIDGE_REACH_SWING * valueNoise(z / RIDGE_LENGTH, side * 7.5, this.seed + 13);
    const crest = RIDGE_HEIGHT + RIDGE_HEIGHT_SWING * fractalNoise(z / RIDGE_LENGTH, side * 3.5, this.seed + 17, 3);
    const climbed = clamp01(beyond / reach);
    const crag = 1 - Math.abs(fractalNoise(x / CRAG_SCALE, z / CRAG_SCALE, this.seed + 19, 2)) * 2;
    return crest * smooth(climbed) + CRAG_HEIGHT * climbed * climbed * crag - RIDGE_FALLOFF * Math.max(0, beyond - reach);
  }

  gradient(x: number, z: number, out: SlopeGradient): SlopeGradient {
    out.x = (this.height(x + GRADIENT_STEP, z) - this.height(x - GRADIENT_STEP, z)) / (2 * GRADIENT_STEP);
    out.z = (this.height(x, z + GRADIENT_STEP) - this.height(x, z - GRADIENT_STEP)) / (2 * GRADIENT_STEP);
    return out;
  }

  /** Fresh cover in metres. Wind deposits diagonal drifts across the groomed lane too. */
  freshDepth(x: number, z: number): number {
    return this.cover(Math.abs(x - this.runCenter(z)), this.runHalfWidth(z), x, z);
  }

  private cover(offset: number, halfWidth: number, x: number, z: number): number {
    const lane = clamp01((offset / halfWidth - .18) / .48);
    const wind = valueNoise((x + z * .48) / 9, z / 34, this.seed + 3);
    const drift = Math.max(0, wind - .22);
    return Math.min(1, .04 + lane * lane * (3 - 2 * lane) * (.62 + wind * .24) + drift * drift * .8);
  }

  powderDepth(x: number, z: number): number {
    const cover = this.freshDepth(x, z) + this.snow.sample(x, z, "displacement");
    return Math.max(0, cover) * (1 - this.snow.sample(x, z, "packed"));
  }

  chunkObstacles(cx: number, cz: number): readonly Obstacle[] {
    const key = cz * 65536 + cx + 32768;
    let chunk = this.chunks.get(key);
    if (!chunk) {
      chunk = { cz, obstacles: this.generateObstacles(cx, cz) };
      this.chunks.set(key, chunk);
    }
    return chunk.obstacles;
  }

  /** Forgets obstacle chunks uphill of `minCz`; they regenerate identically if needed again. */
  prune(minCz: number): void {
    this.snow.prune(minCz * CHUNK_SIZE);
    for (const [key, chunk] of this.chunks) {
      if (chunk.cz < minCz) this.chunks.delete(key);
    }
  }

  private generateObstacles(cx: number, cz: number): Obstacle[] {
    const random = createRandom(Math.floor(latticeValue(cx, cz, this.seed ^ 0x51ed) * 4294967296));
    const obstacles: Obstacle[] = [];
    const cabin = cabinAt(this, cz);
    this.placeLandmark(obstacles, cx, cz, towerAt(this, cz), "tower", TOWER_RADIUS);
    if (cabin) this.placeLandmark(obstacles, cx, cz, cabin, "cabin", CABIN_RADIUS);
    for (let candidate = 0; candidate < OBSTACLE_CANDIDATES + FOREST_CANDIDATES; candidate++) {
      // Draw every value up front so a skipped candidate never shifts the ones after it.
      const x = (cx + random()) * CHUNK_SIZE;
      const z = (cz + random()) * CHUNK_SIZE;
      const keepRoll = random();
      const kindRoll = random();
      const scale = randomBetween(random, 0.75, 1.5);
      const yaw = random() * Math.PI * 2;

      const offset = Math.abs(x - this.runCenter(z));
      const halfWidth = this.runHalfWidth(z);
      const inRun = offset < halfWidth;
      if (offset < CLEAR_LANE_HALF_WIDTH + PINE_RADIUS * 1.5) continue;
      if (inRun && z < START_CLEAR_LENGTH) continue;
      if (candidate >= OBSTACLE_CANDIDATES && offset < halfWidth + FOREST_MARGIN) continue;
      if (keepRoll >= this.obstacleDensity(x, z, offset, halfWidth)) continue;
      if (Math.abs(x - liftX(this, z)) < LIFT_CLEARING) continue;
      if (cabin && Math.hypot(x - cabin.x, z - cabin.z) < CABIN_CLEARING) continue;

      const kind: ObstacleKind = kindRoll < (inRun ? ROCK_SHARE_IN_RUN : ROCK_SHARE_IN_FOREST) ? "rock" : "pine";
      obstacles.push({
        id: (cz * 65536 + cx + 32768) * OBSTACLE_ID_SPAN + candidate,
        kind,
        x,
        z,
        radius: (kind === "rock" ? ROCK_RADIUS : PINE_RADIUS) * scale,
        scale,
        yaw,
      });
    }
    return obstacles;
  }

  private placeLandmark(obstacles: Obstacle[], cx: number, cz: number, spot: Spot, kind: "tower" | "cabin", radius: number): void {
    if (Math.floor(spot.x / CHUNK_SIZE) !== cx) return;
    const id = (cz * 65536 + cx + 32768) * OBSTACLE_ID_SPAN + OBSTACLE_CANDIDATES + FOREST_CANDIDATES + obstacles.length;
    obstacles.push({ id, kind, x: spot.x, z: spot.z, radius, scale: 1, yaw: 0 });
  }

  private obstacleDensity(x: number, z: number, offset: number, halfWidth: number): number {
    const outside = offset - halfWidth;
    if (outside > LAST_TREE) return 0;
    if (outside > 0) {
      const thinning = 1 - 0.7 * clamp01((outside - TREELINE_START) / TREELINE_LENGTH);
      return Math.min(FOREST_DENSITY, RUN_EDGE_DENSITY + (outside / 40) * FOREST_DENSITY) * thinning;
    }
    if (fractalNoise(x / ISLAND_SCALE, z / ISLAND_SCALE, this.seed + 7, 2) > ISLAND_THRESHOLD) return ISLAND_DENSITY;
    return offset > halfWidth * 0.75 ? RUN_EDGE_DENSITY : OPEN_RUN_DENSITY;
  }
}
