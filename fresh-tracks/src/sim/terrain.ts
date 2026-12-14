import { fractalNoise, latticeValue, valueNoise } from "./noise.ts";
import { createRandom, randomBetween } from "./rng.ts";
import { SnowPack } from "./snow.ts";

// World axes: +z runs down the fall line, +x is to the rider's left when facing downhill, +y is up.

export const CHUNK_SIZE = 64;
/** Open snow guaranteed either side of the run's centre line, so there is always a way down. */
export const CLEAR_LANE_HALF_WIDTH = 5;

const BASE_GRADE = 0.3;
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
const WALL_CLIMB = 0.55;
const ROLLER_HEIGHT = 1.4;
const ROLLER_SCALE = 30;
const SWELL_HEIGHT = 4;
const SWELL_SCALE = 150;
const GRADIENT_STEP = 0.3;

const OBSTACLE_CANDIDATES = 70;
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

export type ObstacleKind = "pine" | "rock";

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
    const offset = Math.abs(x - this.runCenter(z));
    const halfWidth = this.runHalfWidth(z);
    const fall = -BASE_GRADE * z + GRADE_SWELL_HEIGHT * Math.sin(z / GRADE_SWELL_LENGTH + this.gradePhase);
    const bowl = BOWL_CURVE * offset * offset;
    const wallProgress = clamp01((offset - halfWidth) / WALL_RAMP);
    const wall =
      WALL_HEIGHT * wallProgress * wallProgress * (3 - 2 * wallProgress) +
      WALL_CLIMB * Math.max(0, offset - halfWidth - WALL_RAMP);
    const rollers = ROLLER_HEIGHT * fractalNoise(x / ROLLER_SCALE, z / ROLLER_SCALE, this.seed, 2);
    const swell = SWELL_HEIGHT * valueNoise(x / SWELL_SCALE, z / SWELL_SCALE, this.seed + 1);
    return fall + bowl + wall + rollers + swell + this.cover(offset, halfWidth, x, z) * .55;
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
    for (let candidate = 0; candidate < OBSTACLE_CANDIDATES; candidate++) {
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
      if (keepRoll >= this.obstacleDensity(x, z, offset, halfWidth)) continue;

      const kind: ObstacleKind = kindRoll < (inRun ? ROCK_SHARE_IN_RUN : ROCK_SHARE_IN_FOREST) ? "rock" : "pine";
      obstacles.push({
        id: (cz * 65536 + cx + 32768) * 128 + candidate,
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

  private obstacleDensity(x: number, z: number, offset: number, halfWidth: number): number {
    if (offset > halfWidth) return Math.min(FOREST_DENSITY, RUN_EDGE_DENSITY + ((offset - halfWidth) / 40) * FOREST_DENSITY);
    if (fractalNoise(x / ISLAND_SCALE, z / ISLAND_SCALE, this.seed + 7, 2) > ISLAND_THRESHOLD) return ISLAND_DENSITY;
    return offset > halfWidth * 0.75 ? RUN_EDGE_DENSITY : OPEN_RUN_DENSITY;
  }
}
