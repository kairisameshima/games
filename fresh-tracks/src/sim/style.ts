import type { EventSink } from "./events.ts";
import type { RiderState } from "./rider.ts";

export type StyleEvent =
  | { kind: "carve"; degrees: number; points: number; link: number }
  | { kind: "trick"; label: string; points: number }
  | { kind: "close"; points: number }
  | { kind: "flow"; level: number };

export const STYLE = {
  /** Flow levels run 0..maxLevel; each level adds one to the multiplier and one music layer. */
  maxLevel: 4,
  flowDecayPerSecond: 0.02,
  /** A carve scores once it has turned this far on one edge, radians. */
  carveMinTurn: 1,
  /** Sideways acceleration that counts as a carve rather than drifting straight, m/s². */
  carveMinAccel: 4,
  carveMaxSkid: 1,
  carveMinSpeed: 6,
  carvePointsPerRadianMetre: 3,
  /** Carves on alternate edges within this many seconds link into a chain. */
  linkWindow: 1.6,
  carveFlow: 0.07,
  linkFlowBonus: 0.02,
  linkFlowCap: 5,
  /** Hops shorter than this with no spin are just rollers, not tricks. */
  minTrickAirTime: 0.35,
  airPointsPerSecond: 80,
  spinPointsPerDegree: 0.9,
  bigAirSeconds: 1.2,
  airFlow: 0.05,
  spinFlowPer180: 0.06,
  closePoints: 40,
  closeFlow: 0.05,
  /** Share of flow kept through a wipeout. */
  wipeoutFlowKeep: 0.35,
} as const;

/** Turns the ride into style points and a flow level that drives the multiplier and the music. */
export class StyleScore {
  total = 0;
  flow = 0;
  level = 0;
  private time = 0;
  private carveTurn = 0;
  private carveSide = 0;
  private carveSpeedSum = 0;
  private carveSeconds = 0;
  private lastCarveEnd = -Infinity;
  private lastCarveSide = 0;
  private link = 0;

  get multiplier(): number {
    return 1 + this.level;
  }

  reset(): void {
    this.total = 0;
    this.flow = 0;
    this.level = 0;
    this.carveSide = 0;
    this.carveTurn = 0;
    this.link = 0;
    this.lastCarveEnd = -Infinity;
  }

  update(rider: RiderState, dt: number, events: EventSink<StyleEvent>): void {
    this.time += dt;
    this.flow = Math.max(0, this.flow - STYLE.flowDecayPerSecond * dt);

    const speed = Math.hypot(rider.vx, rider.vz);
    const carving =
      !rider.airborne &&
      rider.wipeoutSeconds <= 0 &&
      rider.carveAccel > STYLE.carveMinAccel &&
      rider.skidSpeed < STYLE.carveMaxSkid &&
      speed > STYLE.carveMinSpeed;
    const side = Math.sign(rider.yawRate);
    if (carving && side === this.carveSide) {
      this.carveTurn += Math.abs(rider.yawRate) * dt;
      this.carveSpeedSum += speed * dt;
      this.carveSeconds += dt;
    } else {
      this.finishCarve(events);
      this.carveSide = carving ? side : 0;
      this.carveTurn = carving ? Math.abs(rider.yawRate) * dt : 0;
      this.carveSpeedSum = carving ? speed * dt : 0;
      this.carveSeconds = carving ? dt : 0;
    }
    this.updateLevel(events);
  }

  land(airTime: number, spinDegrees: number, switchLanding: boolean, events: EventSink<StyleEvent>): void {
    if (airTime < STYLE.minTrickAirTime && spinDegrees === 0) return;
    const airName = airTime >= STYLE.bigAirSeconds ? "big air" : "air";
    const label = spinDegrees > 0 ? `${switchLanding ? "switch " : ""}${spinDegrees}` : airName;
    const points = Math.round((airTime * STYLE.airPointsPerSecond + spinDegrees * STYLE.spinPointsPerDegree) * this.multiplier);
    this.total += points;
    this.flow = Math.min(1, this.flow + STYLE.airFlow + (spinDegrees / 180) * STYLE.spinFlowPer180);
    events.push({ kind: "trick", label, points });
    this.updateLevel(events);
  }

  close(events: EventSink<StyleEvent>): void {
    const points = STYLE.closePoints * this.multiplier;
    this.total += points;
    this.flow = Math.min(1, this.flow + STYLE.closeFlow);
    events.push({ kind: "close", points });
    this.updateLevel(events);
  }

  wipeout(events: EventSink<StyleEvent>): void {
    this.flow *= STYLE.wipeoutFlowKeep;
    this.carveSide = 0;
    this.carveTurn = 0;
    this.link = 0;
    this.lastCarveEnd = -Infinity;
    this.updateLevel(events);
  }

  private finishCarve(events: EventSink<StyleEvent>): void {
    if (this.carveTurn < STYLE.carveMinTurn) return;
    const linked = this.time - this.carveSeconds - this.lastCarveEnd < STYLE.linkWindow && this.carveSide !== this.lastCarveSide;
    this.link = linked ? this.link + 1 : 1;
    const averageSpeed = this.carveSpeedSum / this.carveSeconds;
    const points = Math.round(this.carveTurn * averageSpeed * STYLE.carvePointsPerRadianMetre * this.multiplier);
    this.total += points;
    this.flow = Math.min(1, this.flow + STYLE.carveFlow + STYLE.linkFlowBonus * Math.min(this.link - 1, STYLE.linkFlowCap));
    events.push({ kind: "carve", degrees: Math.round((this.carveTurn * 180) / Math.PI), points, link: this.link });
    this.lastCarveEnd = this.time;
    this.lastCarveSide = this.carveSide;
  }

  private updateLevel(events: EventSink<StyleEvent>): void {
    const level = Math.min(STYLE.maxLevel, Math.floor(this.flow * (STYLE.maxLevel + 1)));
    if (level === this.level) return;
    this.level = level;
    events.push({ kind: "flow", level });
  }
}
