import { createRider, riderSpeed, startWipeout, stepRider, type RiderEvent, type RiderInput, type RiderState } from "./rider.ts";
import { StyleScore, type StyleEvent } from "./style.ts";
import { CHUNK_SIZE, Terrain, type Obstacle } from "./terrain.ts";

export const RIDER_RADIUS = 0.35;
/** Hitting an obstacle faster than this, head-on, throws the rider off the board, m/s. */
const WIPEOUT_APPROACH_SPEED = 7;
const BOUNCE = 0.25;
const CLOSE_GAP = 1.1;
const CLOSE_MIN_SPEED = 11;
/** Rocks are low enough to jump over; pines are not. */
const ROCK_HEIGHT = 1;
const START_Z = 20;
const START_SPEED = 6;
const RESPAWN_SPEED = 6;
const PRUNE_BEHIND_CHUNKS = 3;
const PASSED_MEMORY = 256;
const CUT_STEP = .085;
const HALF_BOARD = .78;
const WAKE_OFFSET = .94;
/** The visible track starts under the back foot, where the board still covers its end. */
const MARK_OFFSET = .3;
const HALF_WAIST = .16;
/** On hard snow a carving board only touches down along its edge. */
const EDGE_WAIST = .075;

export interface ObstacleHit {
  kind: "hit";
  obstacle: Obstacle;
  speed: number;
  wipeout: boolean;
}

export type WorldEvent = RiderEvent | StyleEvent | ObstacleHit;

export class World {
  readonly terrain: Terrain;
  readonly rider: RiderState;
  readonly style = new StyleScore();
  /** Furthest distance reached down the mountain, metres. */
  distance = 0;
  private readonly passed = new Set<number>();
  private lastCutX = Infinity;
  private lastCutZ = Infinity;

  constructor(seed: number) {
    this.terrain = new Terrain(seed);
    const x = this.terrain.runCenter(START_Z);
    this.rider = createRider(this.terrain, x, START_Z, 0, START_SPEED);
  }

  step(input: RiderInput, dt: number, events: WorldEvent[]): void {
    const first = events.length;
    stepRider(this.rider, input, this.terrain, dt, events);
    this.cutSnow();
    this.collide(events);
    const end = events.length;
    for (let index = first; index < end; index++) {
      const event = events[index];
      if (event.kind === "land") this.style.land(event.airTime, event.spinDegrees, event.switchLanding, events);
      else if (event.kind === "wipeout") this.style.wipeout(events);
    }
    this.style.update(this.rider, dt, events);
    this.distance = Math.max(this.distance, this.rider.z - START_Z);
    this.terrain.prune(Math.floor(this.rider.z / CHUNK_SIZE) - PRUNE_BEHIND_CHUNKS);
  }

  private cutSnow(): void {
    const rider = this.rider;
    if (rider.airborne || rider.wipeoutSeconds > 0 || riderSpeed(rider) < .5) return;
    if (Math.hypot(rider.x - this.lastCutX, rider.z - this.lastCutZ) < CUT_STEP) return;
    this.lastCutX = rider.x;
    this.lastCutZ = rider.z;
    const travel = Math.atan2(rider.vx, rider.vz);
    const slip = Math.abs(Math.sin(rider.heading - travel));
    const width = HALF_WAIST + HALF_BOARD * slip;
    const depth = .025 + rider.sink + rider.powder * (.06 + .1 * Math.abs(rider.edge));
    const outside = -Math.sign(rider.yawRate) * Math.abs(rider.edge);
    // Stamp behind the bindings so the board doesn't plane on its own compacted wake.
    this.terrain.snow.cut(
      rider.x - Math.sin(travel) * WAKE_OFFSET, rider.z - Math.cos(travel) * WAKE_OFFSET,
      travel, width, depth, outside,
    );
    const onEdge = Math.abs(rider.edge) * Math.max(0, 1 - rider.powder * 4);
    this.terrain.snow.mark({
      x: rider.x - Math.sin(travel) * MARK_OFFSET,
      z: rider.z - Math.cos(travel) * MARK_OFFSET,
      heading: travel,
      width: width - (HALF_WAIST - EDGE_WAIST) * onEdge,
      depth,
      outside,
    });
  }

  /** Puts the rider back on the centre of the run, facing down the hill. */
  respawn(): void {
    const rider = this.rider;
    const x = this.terrain.runCenter(rider.z);
    Object.assign(rider, createRider(this.terrain, x, rider.z, 0, RESPAWN_SPEED));
  }

  private collide(events: WorldEvent[]): void {
    const rider = this.rider;
    const centerCx = Math.floor(rider.x / CHUNK_SIZE);
    const centerCz = Math.floor(rider.z / CHUNK_SIZE);
    const heightAboveSnow = rider.y - this.terrain.height(rider.x, rider.z);
    for (let cz = centerCz - 1; cz <= centerCz + 1; cz++) {
      for (let cx = centerCx - 1; cx <= centerCx + 1; cx++) {
        for (const obstacle of this.terrain.chunkObstacles(cx, cz)) {
          if (obstacle.kind === "rock" && heightAboveSnow > ROCK_HEIGHT * obstacle.scale) continue;
          this.collideWith(obstacle, events);
        }
      }
    }
    if (this.passed.size > PASSED_MEMORY) this.passed.clear();
  }

  private collideWith(obstacle: Obstacle, events: WorldEvent[]): void {
    const rider = this.rider;
    const dx = rider.x - obstacle.x;
    const dz = rider.z - obstacle.z;
    const distance = Math.hypot(dx, dz);
    const gap = distance - obstacle.radius - RIDER_RADIUS;
    const speed = riderSpeed(rider);
    if (gap >= 0) {
      if (gap < CLOSE_GAP && speed > CLOSE_MIN_SPEED && rider.wipeoutSeconds <= 0 && !this.passed.has(obstacle.id)) {
        this.passed.add(obstacle.id);
        this.style.close(events);
      }
      return;
    }

    const normalX = distance > 1e-6 ? dx / distance : 1;
    const normalZ = distance > 1e-6 ? dz / distance : 0;
    const approach = -(rider.vx * normalX + rider.vz * normalZ);
    rider.x -= normalX * gap;
    rider.z -= normalZ * gap;
    // A close pass that ends in contact does not count as close.
    this.passed.add(obstacle.id);
    if (approach <= 0) return;
    const wipeout = approach > WIPEOUT_APPROACH_SPEED;
    rider.vx += normalX * approach * (1 + BOUNCE);
    rider.vz += normalZ * approach * (1 + BOUNCE);
    events.push({ kind: "hit", obstacle, speed: approach, wipeout });
    if (wipeout) startWipeout(rider, "obstacle", events);
  }
}
