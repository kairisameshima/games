import { Scene, type Vector3 } from "three";
import { RIDER, riderSpeed, type RiderState } from "../sim/rider.ts";
import type { Obstacle, SlopeGradient, Terrain } from "../sim/terrain.ts";
import type { Airborne } from "./film.ts";
import { SprayPool, type Particle } from "./spray.ts";

const FULL_SPRAY_SPEED = 13;
/** Particles a second at full effort. */
const CARVE_MIST = 260;
const CARVE_GRAIN = 1150;
const SKID_MIST = 460;
const SKID_GRAIN = 1400;
const PLUME_MIST = 420;
const PLUME_GRAIN = 900;
const TUMBLE_MIST = 200;
const TUMBLE_GRAIN = 420;
const SKIM_GRAIN = 520;
const SKIM_MIST = 70;
const GLINT_SHARE = 0.16;
const HALF_BOARD = 0.75;
const PINE_FLURRY = 46;

/** How hard the board is working the snow, 0..1 each. The sound mix follows the same numbers. */
export interface SnowWork {
  carve: number;
  skid: number;
}

function spread(range: number): number {
  return (Math.random() - 0.5) * range;
}

/** Everything the board, falls and shaken trees throw into the air. */
export class RideEffects implements Airborne {
  readonly mist = new Scene();
  readonly grains = new Scene();
  private readonly terrain: Terrain;
  private readonly puffs = new SprayPool(this.mist, "mist");
  private readonly thrown = new SprayPool(this.grains, "grain");
  private readonly glints = new SprayPool(this.grains, "glint");
  private readonly slope: SlopeGradient = { x: 0, z: 0 };
  private mistDebt = 0;
  private grainDebt = 0;
  private skimDebt = 0;

  constructor(terrain: Terrain) {
    this.terrain = terrain;
  }

  update(rider: RiderState, dt: number): SnowWork {
    const speed = riderSpeed(rider);
    const touching = !rider.airborne;
    const riding = touching && rider.wipeoutSeconds <= 0;
    const pace = Math.min(1, speed / FULL_SPRAY_SPEED);
    const carve = riding ? Math.min(1, rider.carveAccel / RIDER.carveAccelLimit) * pace : 0;
    const skid = riding ? Math.min(1, rider.skidSpeed / 6) : 0;
    const plume = riding ? rider.powder * (0.18 + carve + skid * 0.6 + rider.burial * 0.5) * pace : 0;
    const tumble = touching && !riding ? Math.min(1, speed / 5) : 0;

    this.mistDebt += (carve * CARVE_MIST + skid * SKID_MIST * pace + plume * PLUME_MIST + tumble * TUMBLE_MIST) * dt;
    this.grainDebt += (carve * CARVE_GRAIN + skid * SKID_GRAIN * pace + plume * PLUME_GRAIN + tumble * TUMBLE_GRAIN) * dt;
    if (touching) this.throwSnow(rider, dt, carve, skid, plume);
    return { carve, skid };
  }

  /** A ring of powder thrown outward, for landings, falls and pops. */
  burst(rider: RiderState, strength: number, rise: number): void {
    this.terrain.gradient(rider.x, rider.z, this.slope);
    const count = Math.round(16 + strength * 60);
    for (let index = 0; index < count * 3; index++) {
      const angle = Math.random() * Math.PI * 2;
      const outward = (1.4 + strength * 4.5) * (0.35 + Math.random() * 0.75);
      const reach = 0.25 + Math.random() * 0.45;
      const particle = this.particleAt(rider.x + Math.cos(angle) * reach, rider.z + Math.sin(angle) * reach);
      particle.vx = rider.vx * 0.42 + Math.cos(angle) * outward;
      particle.vy = rise * (0.3 + Math.random() * 0.9);
      particle.vz = rider.vz * 0.42 + Math.sin(angle) * outward;
      if (index < count) this.emitMist(particle, 0.7 + strength * 0.8);
      else this.emitGrain(particle);
    }
  }

  /** Snow shaken loose from a pine when the rider clips it. */
  shakePine(obstacle: Obstacle): void {
    this.terrain.gradient(obstacle.x, obstacle.z, this.slope);
    for (let index = 0; index < PINE_FLURRY * 3; index++) {
      const height = (0.8 + Math.random() * 4.6) * obstacle.scale;
      const reach = (1.7 - height / obstacle.scale / 4.2) * obstacle.scale;
      const particle = this.particleAt(obstacle.x + spread(reach * 1.7), obstacle.z + spread(reach * 1.7));
      particle.y += height;
      particle.drop -= height;
      particle.vx = spread(1.6);
      particle.vy = -0.4 - Math.random();
      particle.vz = spread(1.6);
      particle.life = 1.5 + Math.random() * 1.3;
      if (index < PINE_FLURRY) this.emitMist(particle, 1.3);
      else this.emitGrain(particle);
    }
  }

  /** The small rooster tail behind a hand dragged along the slope, `amount` 0..1. */
  skim(rider: RiderState, hand: Vector3, amount: number, dt: number): void {
    const speed = riderSpeed(rider);
    this.skimDebt += amount * Math.min(1, speed / FULL_SPRAY_SPEED) * SKIM_GRAIN * dt;
    if (this.skimDebt < 1) return;
    this.terrain.gradient(hand.x, hand.z, this.slope);
    for (; this.skimDebt >= 1; this.skimDebt--) {
      const back = Math.random() * dt;
      const particle = this.particleAt(hand.x - rider.vx * back + spread(0.08), hand.z - rider.vz * back + spread(0.08));
      const carried = 0.35 + Math.random() * 0.3;
      particle.vx = rider.vx * carried + spread(1.2);
      particle.vy = rider.vy * carried + 0.5 + Math.random() * (0.8 + speed * 0.1);
      particle.vz = rider.vz * carried + spread(1.2);
      particle.life = 0.25 + Math.random() * 0.4;
      if (Math.random() < SKIM_MIST / SKIM_GRAIN) this.emitMist(particle, 0.3);
      else this.emitGrain(particle);
    }
  }

  flush(): void {
    this.puffs.flush();
    this.thrown.flush();
    this.glints.flush();
  }

  private throwSnow(rider: RiderState, dt: number, carve: number, skid: number, plume: number): void {
    this.terrain.gradient(rider.x, rider.z, this.slope);
    const effort = Math.min(1, Math.max(carve, skid) + plume);
    while (this.mistDebt >= 1) {
      this.mistDebt--;
      const particle = this.edgeParticle(rider, dt, carve, skid, plume);
      this.emitMist(particle, 0.55 + plume * 1.4 + skid * 0.55);
      if (Math.random() < GLINT_SHARE) this.emitGlint(particle);
    }
    while (this.grainDebt >= 1) {
      this.grainDebt--;
      const particle = this.edgeParticle(rider, dt, carve, skid, plume);
      particle.vx *= 1.08;
      particle.vy *= 1.15 + effort * 0.4;
      particle.vz *= 1.08;
      this.emitGrain(particle);
      if (Math.random() < GLINT_SHARE * 0.5) this.emitGlint(particle);
    }
  }

  /** Leaves the working edge, mostly behind the back foot. Carves throw outward; skids push ahead along the slide. */
  private edgeParticle(rider: RiderState, dt: number, carve: number, skid: number, plume: number): Particle {
    const speed = Math.max(0.1, riderSpeed(rider));
    const sin = Math.sin(rider.heading);
    const cos = Math.cos(rider.heading);
    const outside = rider.yawRate > 0 ? -1 : 1;
    const skidding = skid / Math.max(0.001, skid + carve);
    const outX = cos * outside * (1 - skidding) + (rider.vx / speed) * skidding;
    const outZ = -sin * outside * (1 - skidding) + (rider.vz / speed) * skidding;
    // Spread births over the distance covered this frame, or fast rides would leave separate puffs.
    const back = Math.random() * dt;
    const along = HALF_BOARD * (0.55 - 1.55 * Math.random() ** 0.75);
    const particle = this.particleAt(
      rider.x + sin * along + outX * 0.16 - rider.vx * back,
      rider.z + cos * along + outZ * 0.16 - rider.vz * back,
    );
    const thrown = (1.1 + speed * 0.24 + skid * 2.6) * (0.3 + Math.random() * 0.85);
    const carried = 0.5 + Math.random() * 0.24;
    particle.vx = rider.vx * carried + outX * thrown + spread(1.1);
    particle.vy = rider.vy * carried + 0.6 + Math.random() * (1.4 + carve * 2.1 + skid * 2.7 + plume * 4.6);
    particle.vz = rider.vz * carried + outZ * thrown + spread(1.1);
    return particle;
  }

  private particleAt(x: number, z: number): Particle {
    const y = this.terrain.height(x, z) + 0.05;
    return { x, y, z, vx: 0, vy: 0, vz: 0, life: 0, fromSize: 0, toSize: 0, alpha: 0, slopeX: this.slope.x, slopeZ: this.slope.z, drop: -0.05 };
  }

  private emitMist(particle: Particle, size: number): void {
    particle.life ||= 0.55 + size * 0.45 + Math.random() * 0.6;
    particle.fromSize = 0.14 + Math.random() * 0.16;
    particle.toSize = size * (0.8 + Math.random() * 0.9);
    particle.alpha = 0.8 + Math.random() * 0.7;
    this.puffs.emit(particle);
  }

  private emitGrain(particle: Particle): void {
    particle.life ||= 0.5 + Math.random() * 0.7;
    particle.fromSize = 0.008 + Math.random() ** 3 * 0.04;
    particle.toSize = particle.fromSize;
    particle.alpha = 0.95;
    this.thrown.emit(particle);
  }

  private emitGlint(particle: Particle): void {
    this.glints.emit({ ...particle, life: 0.6 + Math.random() * 0.8, fromSize: 0.016, toSize: 0.012, alpha: 1 });
  }
}
