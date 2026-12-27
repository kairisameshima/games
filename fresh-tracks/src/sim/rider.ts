import type { EventSink } from "./events.ts";
import type { SlopeGradient } from "./terrain.ts";

// Heading uses the terrain's axes: forward = (sin h, cos h) and left = (cos h, -sin h) on x/z,
// so heading 0 points straight down the fall line and positive yaw turns left.

/** The snow surface the rider moves over. */
export interface Snowfield {
  height(x: number, z: number): number;
  gradient(x: number, z: number, out: SlopeGradient): SlopeGradient;
  powderDepth(x: number, z: number): number;
}

export interface RiderInput {
  /** -1 full left .. +1 full right. */
  steer: number;
  tuck: boolean;
  /** 0..1 slash the board sideways to scrub speed. */
  brake: number;
  /** Held to crouch, released to pop. */
  jump: boolean;
}

export interface RiderState {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  /** Direction the leading end of the board points. */
  heading: number;
  /** True when the board's tail leads, so the rider's body faces the other way round. */
  ridingSwitch: boolean;
  /** Smoothed edge angle, -1 full left (toe side) .. +1 full right. */
  edge: number;
  yawRate: number;
  tuck: number;
  braking: number;
  /** Which way the board swings when slashing: +1 to the left, -1 to the right. */
  brakeSide: number;
  /** Jump charge, 0..1. */
  crouch: number;
  jumpHeld: boolean;
  airborne: boolean;
  /** This air came from a pop rather than a roller, so spins are allowed straight away. */
  popped: boolean;
  airTime: number;
  /** Yaw turned since leaving the ground. */
  spin: number;
  wipeoutSeconds: number;
  /** Sideways acceleration the edge supplied this step, m/s². */
  carveAccel: number;
  /** Sideways speed the edge is not holding, m/s: the board is skidding. */
  skidSpeed: number;
  powder: number;
  sink: number;
  setback: number;
  noseLift: number;
  burial: number;
}

export type RiderEvent =
  | { kind: "pop"; strength: number }
  | { kind: "land"; airTime: number; spinDegrees: number; switchLanding: boolean; impact: number }
  | { kind: "wipeout"; cause: "landing" | "obstacle" };

export const RIDER = {
  gravity: 9.81,
  /** Turn radius at full edge, and while tucked. */
  carveRadius: 7,
  tuckCarveRadius: 13,
  /** Sideways grip of a set edge, m/s². */
  edgeGrip: 18,
  /**
   * Full-edge turns are capped below the grip, with room for the slope's own sideways pull
   * (up to about 3 m/s² while traversing), so a held turn carves instead of skidding.
   */
  carveAccelLimit: 14,
  /** Yaw rate available for pivoting the board when too slow to carve, and the speed it fades by. */
  pivotRate: 1.3,
  pivotFadeSpeed: 6,
  edgeResponse: 7,
  tuckResponse: 5,
  brakeResponse: 8,
  /** Board angle to the direction of travel at full slash. */
  brakeSlip: 1.35,
  brakeYawRate: 7,
  brakeSteering: 8,
  /** Deceleration of a board scraping fully sideways, m/s². */
  brakeDecel: 13,
  snowFriction: 0.035,
  powderFriction: 0.05,
  drag: 0.0052,
  tuckDrag: 0.0028,
  /** Skating along when tucking at walking pace. */
  pushAccel: 2.2,
  pushMaxSpeed: 4,
  /** Backward speed that turns the board round to ride switch. */
  switchFlipSpeed: 0.5,
  popSpeedMin: 3.2,
  popSpeedMax: 6.5,
  crouchSeconds: 0.4,
  airSpinRate: 7,
  /** Air off a roller only spins once it lasts this long, so holding a turn over a bump does not. */
  airControlDelay: 0.3,
  /** With no steering in the air the board eases toward the nearest clean landing angle, rad/s. */
  airAlignRate: 3,
  landingTolerance: 0.6,
  /** Share of the landing misalignment taken out at touchdown; the rest skids off. */
  landingSnap: 0.7,
  hardLandingSpeed: 13,
  /** Below this the landing direction is undefined, so any landing counts as clean. */
  landingMinSpeed: 2,
  wipeoutSeconds: 1.6,
  wipeoutFriction: 6,
} as const;

const scratchGradient: SlopeGradient = { x: 0, z: 0 };

/** A rider on the snow at (x, z), already moving with the surface so it does not hop on the first step. */
export function createRider(field: Snowfield, x: number, z: number, heading: number, speed: number): RiderState {
  const vx = Math.sin(heading) * speed;
  const vz = Math.cos(heading) * speed;
  const gradient = field.gradient(x, z, scratchGradient);
  return {
    x,
    y: field.height(x, z),
    z,
    vx,
    vy: gradient.x * vx + gradient.z * vz,
    vz,
    heading,
    ridingSwitch: false,
    edge: 0,
    yawRate: 0,
    tuck: 0,
    braking: 0,
    brakeSide: 1,
    crouch: 0,
    jumpHeld: false,
    airborne: false,
    popped: false,
    airTime: 0,
    spin: 0,
    wipeoutSeconds: 0,
    carveAccel: 0,
    skidSpeed: 0,
    powder: 0,
    sink: 0,
    setback: 0,
    noseLift: 0,
    burial: 0,
  };
}

export function riderSpeed(rider: RiderState): number {
  return Math.hypot(rider.vx, rider.vz);
}

export function travelHeading(rider: RiderState): number {
  return Math.atan2(rider.vx, rider.vz);
}

/** Yaw of the physical board and body, which stays continuous when riding switch flips the heading. */
export function bodyYaw(rider: RiderState): number {
  return rider.heading + (rider.ridingSwitch ? Math.PI : 0);
}

export function normalizeAngle(angle: number): number {
  return angle - Math.PI * 2 * Math.floor((angle + Math.PI) / (Math.PI * 2));
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function approach(current: number, target: number, rate: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-rate * dt));
}

export function startWipeout(rider: RiderState, cause: "landing" | "obstacle", events: EventSink<RiderEvent>): void {
  if (rider.wipeoutSeconds > 0) return;
  rider.wipeoutSeconds = RIDER.wipeoutSeconds;
  rider.crouch = 0;
  rider.spin = 0;
  rider.edge = 0;
  events.push({ kind: "wipeout", cause });
}

export function stepRider(rider: RiderState, input: RiderInput, terrain: Snowfield, dt: number, events: EventSink<RiderEvent>): void {
  const inControl = rider.wipeoutSeconds <= 0;
  rider.edge = approach(rider.edge, inControl && !rider.airborne ? input.steer : 0, RIDER.edgeResponse, dt);
  rider.tuck = approach(rider.tuck, inControl && input.tuck ? 1 : 0, RIDER.tuckResponse, dt);
  rider.braking = approach(rider.braking, inControl ? input.brake : 0, RIDER.brakeResponse, dt);
  if (Math.abs(input.steer) > 0.2) rider.brakeSide = input.steer < 0 ? 1 : -1;

  if (!inControl) stepWipeout(rider, terrain, dt);
  else if (rider.airborne) stepAir(rider, input, terrain, dt, events);
  else stepGround(rider, input, terrain, dt, events);
}

const CONTACT_OFFSET = .62;
const PLANING_SPEED = 11;
const MAX_SINK = .39;
const WEIGHT_RESPONSE = 4;
const FLOTATION_RESPONSE = 12;

function updateFlotation(rider: RiderState, terrain: Snowfield, dt: number): void {
  const dx = Math.sin(rider.heading) * CONTACT_OFFSET;
  const dz = Math.cos(rider.heading) * CONTACT_OFFSET;
  const nose = terrain.powderDepth(rider.x + dx, rider.z + dz);
  const middle = terrain.powderDepth(rider.x, rider.z);
  const tail = terrain.powderDepth(rider.x - dx, rider.z - dz);
  const depth = (nose + 2 * middle + tail) / 4;
  const planing = Math.min(1, riderSpeed(rider) / PLANING_SPEED);
  const load = Math.abs(rider.edge) * .22 + rider.braking * .32;
  // The rider shifts back as the nose meets a drift. A tuck puts weight back over the front foot.
  const rearBias = Math.min(1, nose * 1.35);
  const balance = clamp(rearBias * (1 - rider.tuck) - rider.tuck * .45 - rider.braking * .28, -.65, 1);
  rider.setback = approach(rider.setback, balance, WEIGHT_RESPONSE, dt);
  const support = .91 - .72 * planing * planing + load;
  const sink = Math.min(MAX_SINK, depth * .52 * support);
  const lift = nose * (.16 * planing + .24 * rider.setback - .12) - .33 * (nose - tail);
  rider.powder = depth;
  rider.sink = approach(rider.sink, sink, FLOTATION_RESPONSE, dt);
  rider.noseLift = approach(rider.noseLift, clamp(lift, -.22, .26), FLOTATION_RESPONSE, dt);
  rider.burial = clamp((rider.sink - rider.noseLift - .13) * 3, 0, 1);
}

function stepGround(rider: RiderState, input: RiderInput, terrain: Snowfield, dt: number, events: EventSink<RiderEvent>): void {
  const gradient = terrain.gradient(rider.x, rider.z, scratchGradient);
  const slopeScale = 1 / (1 + gradient.x * gradient.x + gradient.z * gradient.z);
  let vx = rider.vx - RIDER.gravity * gradient.x * slopeScale * dt;
  let vz = rider.vz - RIDER.gravity * gradient.z * slopeScale * dt;

  // A twin-tip board has no back: sliding tail-first is just riding switch.
  if (vx * Math.sin(rider.heading) + vz * Math.cos(rider.heading) < -RIDER.switchFlipSpeed) {
    rider.heading = normalizeAngle(rider.heading + Math.PI);
    rider.ridingSwitch = !rider.ridingSwitch;
  }

  updateFlotation(rider, terrain, dt);
  rider.yawRate = groundYawRate(rider, vx, vz);
  rider.heading = normalizeAngle(rider.heading + rider.yawRate * dt);
  const sinH = Math.sin(rider.heading);
  const cosH = Math.cos(rider.heading);
  let forward = vx * sinH + vz * cosH;
  let sideways = vx * cosH - vz * sinH;

  // The edge holds the board's sideways motion; slashing trades that grip for scraping friction.
  const bite = 1 - rider.powder * (.38 - .29 * Math.abs(rider.edge));
  const grip = RIDER.edgeGrip * bite * (1 - rider.braking);
  const held = clamp(-sideways, -grip * dt, grip * dt);
  sideways += held;
  rider.carveAccel = Math.abs(held) / dt;

  if (input.tuck && Math.abs(forward) < RIDER.pushMaxSpeed) forward += RIDER.pushAccel * dt;

  const speed = Math.hypot(forward, sideways);
  if (speed > 0) {
    const plowing = rider.powder * (.6 + rider.sink * 4 + Math.abs(rider.edge)) + rider.burial * 5;
    const friction = (RIDER.snowFriction + RIDER.powderFriction * plowing) * RIDER.gravity * Math.sqrt(slopeScale);
    const drag = RIDER.drag + (RIDER.tuckDrag - RIDER.drag) * rider.tuck;
    const scrape = RIDER.brakeDecel * rider.braking * (Math.abs(sideways) / speed);
    const slowed = Math.max(0, speed - (friction + scrape + drag * speed * speed) * dt);
    forward *= slowed / speed;
    sideways *= slowed / speed;
  }
  rider.skidSpeed = Math.abs(sideways);

  vx = forward * sinH + sideways * cosH;
  vz = forward * cosH - sideways * sinH;
  rider.vx = vx;
  rider.vz = vz;
  rider.x += vx * dt;
  rider.z += vz * dt;

  let pop = 0;
  if (input.jump) rider.crouch = Math.min(1, rider.crouch + dt / RIDER.crouchSeconds);
  else if (rider.jumpHeld) {
    pop = RIDER.popSpeedMin + (RIDER.popSpeedMax - RIDER.popSpeedMin) * rider.crouch;
    events.push({ kind: "pop", strength: rider.crouch });
    rider.crouch = 0;
  }
  rider.jumpHeld = input.jump;

  // Stay glued to the snow unless the ground falls away faster than gravity can follow. Falling has to be
  // integrated exactly as in `stepAir`, or a gentle roll launches and lands the board on alternate steps.
  const ground = terrain.height(rider.x, rider.z);
  const groundVy = (ground - rider.y) / dt;
  const fallingVy = rider.vy - RIDER.gravity * dt;
  const ballisticY = rider.y + fallingVy * dt;
  if (pop > 0) {
    takeOff(rider);
    rider.popped = true;
    rider.y = ground;
    rider.vy = groundVy + pop;
  } else if (ballisticY > ground) {
    takeOff(rider);
    rider.y = ballisticY;
    rider.vy = fallingVy;
  } else {
    rider.y = ground;
    rider.vy = groundVy;
  }
}

/** Carving turns the board along its sidecut; slashing swings it across the direction of travel. */
function groundYawRate(rider: RiderState, vx: number, vz: number): number {
  const forward = Math.abs(vx * Math.sin(rider.heading) + vz * Math.cos(rider.heading));
  const sidecut = RIDER.carveRadius + (RIDER.tuckCarveRadius - RIDER.carveRadius) * rider.tuck;
  const depthFactor = 1 + rider.powder * (.65 - .5 * Math.abs(rider.edge)) + .6 * rider.burial;
  const carveRate = Math.min(forward / sidecut, RIDER.carveAccelLimit / Math.max(forward, 1)) / depthFactor;
  const pivotRate = RIDER.pivotRate * (1 - Math.min(1, forward / RIDER.pivotFadeSpeed));
  const yawRate = -rider.edge * Math.max(carveRate, pivotRate);
  if (rider.braking < 0.02 || Math.hypot(vx, vz) < 1) return yawRate;

  const target = Math.atan2(vx, vz) + rider.brakeSide * RIDER.brakeSlip * rider.braking;
  const slashRate = clamp(normalizeAngle(target - rider.heading) * RIDER.brakeSteering, -RIDER.brakeYawRate, RIDER.brakeYawRate);
  return yawRate + (slashRate - yawRate) * rider.braking;
}

function takeOff(rider: RiderState): void {
  rider.airborne = true;
  rider.popped = false;
  rider.airTime = 0;
  rider.spin = 0;
  rider.carveAccel = 0;
  rider.skidSpeed = 0;
}

function stepAir(rider: RiderState, input: RiderInput, terrain: Snowfield, dt: number, events: EventSink<RiderEvent>): void {
  rider.airTime += dt;
  // The board climbs out of the snow over a few steps, so skimming a crest does not end its trench.
  rider.sink = approach(rider.sink, 0, FLOTATION_RESPONSE, dt);
  rider.noseLift = approach(rider.noseLift, 0, FLOTATION_RESPONSE, dt);
  rider.burial = approach(rider.burial, 0, FLOTATION_RESPONSE, dt);
  rider.setback = approach(rider.setback, 0, WEIGHT_RESPONSE, dt);
  const canSpin = rider.popped || rider.airTime > RIDER.airControlDelay;
  const spinRate = canSpin ? -input.steer * RIDER.airSpinRate : 0;
  rider.spin += spinRate * dt;
  rider.yawRate = spinRate;
  if (spinRate === 0 && riderSpeed(rider) > RIDER.landingMinSpeed) {
    // Settle toward riding forward or switch, whichever is nearer.
    const offset = normalizeAngle(rider.heading - travelHeading(rider));
    const residual = normalizeAngle(offset - Math.PI * Math.round(offset / Math.PI));
    rider.yawRate = -Math.sign(residual) * Math.min(Math.abs(residual) / dt, RIDER.airAlignRate);
  }
  rider.heading = normalizeAngle(rider.heading + rider.yawRate * dt);

  const drag = RIDER.drag + (RIDER.tuckDrag - RIDER.drag) * rider.tuck;
  const keep = Math.max(0, 1 - drag * riderSpeed(rider) * dt);
  rider.vx *= keep;
  rider.vz *= keep;
  rider.vy -= RIDER.gravity * dt;
  rider.x += rider.vx * dt;
  rider.z += rider.vz * dt;
  rider.y += rider.vy * dt;
  rider.crouch = 0;
  rider.jumpHeld = input.jump;

  const ground = terrain.height(rider.x, rider.z);
  if (rider.y <= ground) land(rider, terrain, ground, events);
}

function land(rider: RiderState, terrain: Snowfield, ground: number, events: EventSink<RiderEvent>): void {
  const gradient = terrain.gradient(rider.x, rider.z, scratchGradient);
  const surfaceVy = gradient.x * rider.vx + gradient.z * rider.vz;
  const impact = Math.max(0, surfaceVy - rider.vy);
  const airTime = rider.airTime;
  const spin = rider.spin;
  rider.y = ground;
  rider.vy = surfaceVy;
  rider.airborne = false;
  rider.airTime = 0;
  rider.spin = 0;

  let misalignment = riderSpeed(rider) < RIDER.landingMinSpeed ? 0 : normalizeAngle(rider.heading - travelHeading(rider));
  let switchLanding = false;
  if (Math.abs(misalignment) >= Math.PI - RIDER.landingTolerance) {
    rider.heading = normalizeAngle(rider.heading + Math.PI);
    rider.ridingSwitch = !rider.ridingSwitch;
    misalignment = normalizeAngle(misalignment + Math.PI);
    switchLanding = true;
  }
  if (Math.abs(misalignment) > RIDER.landingTolerance || impact > RIDER.hardLandingSpeed) {
    startWipeout(rider, "landing", events);
    return;
  }
  rider.heading = normalizeAngle(rider.heading - misalignment * RIDER.landingSnap);
  // Soaking up the landing costs a little speed.
  const keep = 1 - Math.min(0.3, impact * 0.02);
  rider.vx *= keep;
  rider.vz *= keep;
  events.push({ kind: "land", airTime, spinDegrees: Math.round(Math.abs(spin) / Math.PI) * 180, switchLanding, impact });
}

/** Tumbling: no control, heavy friction, then back on the board facing the way the body slid. */
function stepWipeout(rider: RiderState, terrain: Snowfield, dt: number): void {
  rider.wipeoutSeconds -= dt;
  rider.yawRate = 0;
  rider.carveAccel = 0;
  const gradient = terrain.gradient(rider.x, rider.z, scratchGradient);
  const slopeScale = 1 / (1 + gradient.x * gradient.x + gradient.z * gradient.z);
  if (!rider.airborne) {
    rider.vx -= RIDER.gravity * gradient.x * slopeScale * dt;
    rider.vz -= RIDER.gravity * gradient.z * slopeScale * dt;
    const speed = riderSpeed(rider);
    if (speed > 0) {
      const slowed = Math.max(0, speed - RIDER.wipeoutFriction * dt);
      rider.vx *= slowed / speed;
      rider.vz *= slowed / speed;
    }
  }
  rider.skidSpeed = riderSpeed(rider) * 0.5;
  rider.x += rider.vx * dt;
  rider.z += rider.vz * dt;

  const ground = terrain.height(rider.x, rider.z);
  if (rider.airborne) {
    rider.vy -= RIDER.gravity * dt;
    rider.y += rider.vy * dt;
    if (rider.y <= ground) {
      rider.airborne = false;
      rider.airTime = 0;
    }
  }
  if (!rider.airborne) {
    rider.vy = (ground - rider.y) / dt;
    rider.y = ground;
  }

  if (rider.wipeoutSeconds > 0) return;
  rider.wipeoutSeconds = 0;
  rider.heading = riderSpeed(rider) > 1.5 ? travelHeading(rider) : Math.atan2(-gradient.x, -gradient.z);
  rider.edge = 0;
  rider.skidSpeed = 0;
}
