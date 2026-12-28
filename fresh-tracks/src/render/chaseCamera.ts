import { Vector3, type PerspectiveCamera } from "three";
import { normalizeAngle, riderSpeed, travelHeading, type RiderState } from "../sim/rider.ts";
import type { Terrain } from "../sim/terrain.ts";

const BASE_DISTANCE = 2.7;
const DISTANCE_PER_SPEED = 0.025;
const TITLE_DISTANCE = 2.85;
const TITLE_ANGLE = 0.55;
/** The title camera drifts slowly round the rider, which is what gives the still valley its depth. */
const TITLE_DRIFT = 0.13;
const TITLE_DRIFT_RATE = 0.16;
/** The horizon tips with the turn: enough to feel, too little to unsettle. */
const TURN_ROLL = 0.055;
const ROLL_RESPONSE = 3.5;
/** Landings push the camera down; it springs back once. */
const DIP_STIFFNESS = 90;
const DIP_DAMPING = 11;
const DIP_PER_SHAKE = 2.6;
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)");
const TITLE_FRAME_OFFSET = 0.21;
const PORTRAIT = window.matchMedia("(max-width: 700px) and (orientation: portrait), (max-aspect-ratio: 4/5)");
const PORTRAIT_DISTANCE = 3.7;
/**
 * A tall screen is narrow, and a hard turn would carry the rider out of it. So there the camera aims close to the
 * rider, at the middle of the leaning body instead of the board, and catches up with them sooner than it moves.
 */
const PORTRAIT_LOOK_AHEAD = 0.3;
const PORTRAIT_LOOK_HEIGHT = 1.5;
const PORTRAIT_LEAN_REACH = 0.6;
const PORTRAIT_AIM_RESPONSE = 16;
/** Height above the snow under the camera, which sits uphill of the rider. */
const BASE_HEIGHT = 1.55;
const HEIGHT_PER_SPEED = 0.03;
const LOOK_AHEAD = 5;
const LOOK_HEIGHT = 0.7;
const BASE_FOV = 58;
const FOV_PER_SPEED = 0.45;
const MAX_FOV = 72;
const YAW_RESPONSE = 2.4;
const POSITION_RESPONSE = 6;
/** In the air the camera rises slower than the rider, so jumps feel tall. */
const AIR_HEIGHT_RESPONSE = 2.5;
const FOV_RESPONSE = 2;
const SHAKE_DECAY = 5;
const scratchPosition = new Vector3();
const scratchTarget = new Vector3();

/** Trails the rider from uphill, turning with the direction of travel rather than the board, so spins read. */
export class ChaseCamera {
  private yaw = 0;
  private readonly position = new Vector3();
  private readonly target = new Vector3();
  private fov = BASE_FOV;
  private shake = 0;
  private dip = 0;
  private dipSpeed = 0;
  private roll = 0;
  private time = 0;

  snap(rider: RiderState, terrain: Terrain): void {
    this.yaw = rider.heading;
    this.placeTarget(rider, terrain, PORTRAIT.matches, this.position, this.target);
  }

  addShake(amount: number): void {
    this.shake = Math.min(1, this.shake + amount);
    this.dipSpeed -= amount * DIP_PER_SHAKE;
  }

  update(camera: PerspectiveCamera, rider: RiderState, terrain: Terrain, dt: number, title: boolean): void {
    this.time += dt;
    const portrait = PORTRAIT.matches;
    const speed = riderSpeed(rider);
    const desiredYaw = speed > 2 ? travelHeading(rider) : this.yaw;
    this.yaw += normalizeAngle(desiredYaw - this.yaw) * (1 - Math.exp(-YAW_RESPONSE * dt));

    const wantedPosition = scratchPosition;
    const wantedTarget = scratchTarget;
    this.placeTarget(rider, terrain, portrait, wantedPosition, wantedTarget);
    const follow = 1 - Math.exp(-POSITION_RESPONSE * dt);
    const followHeight = rider.airborne ? 1 - Math.exp(-AIR_HEIGHT_RESPONSE * dt) : follow;
    this.position.x += (wantedPosition.x - this.position.x) * follow;
    this.position.z += (wantedPosition.z - this.position.z) * follow;
    this.position.y += (wantedPosition.y - this.position.y) * followHeight;
    // Never dip into the snow uphill of the rider.
    this.position.y = Math.max(this.position.y, terrain.height(this.position.x, this.position.z) + 1.2);
    const aim = portrait ? 1 - Math.exp(-PORTRAIT_AIM_RESPONSE * dt) : follow;
    this.target.x += (wantedTarget.x - this.target.x) * aim;
    this.target.z += (wantedTarget.z - this.target.z) * aim;
    this.target.y += (wantedTarget.y - this.target.y) * follow;

    const step = Math.min(dt, 0.05);
    this.dipSpeed += (-this.dip * DIP_STIFFNESS - this.dipSpeed * DIP_DAMPING) * step;
    this.dip += this.dipSpeed * step;
    const lean = rider.airborne || title || REDUCED_MOTION.matches ? 0 : rider.edge * Math.min(1, speed / 14) * TURN_ROLL;
    this.roll += (lean - this.roll) * (1 - Math.exp(-ROLL_RESPONSE * dt));

    this.shake *= Math.exp(-SHAKE_DECAY * dt);
    const rumble = this.shake * this.shake * 0.5 + Math.min(1, speed / 30) * 0.015;
    camera.position.set(
      this.position.x + Math.sin(this.time * 41) * rumble,
      this.position.y + this.dip + Math.sin(this.time * 53 + 1.1) * rumble * 0.7,
      this.position.z,
    );
    // Keep tracking the chase pose behind the title so the cut to gameplay starts at riding speed.
    if (title) {
      const drift = REDUCED_MOTION.matches ? 0 : TITLE_DRIFT * Math.sin(this.time * TITLE_DRIFT_RATE);
      const angle = this.yaw - (portrait ? TITLE_ANGLE * .75 : TITLE_ANGLE) + drift;
      const distance = portrait ? PORTRAIT_DISTANCE : TITLE_DISTANCE;
      const x = rider.x - Math.sin(angle) * distance;
      const z = rider.z - Math.cos(angle) * distance;
      camera.position.set(x, Math.max(rider.y + 1.55, terrain.height(x, z) + 0.8), z);
      const beside = rider.edge * .4;
      camera.lookAt(rider.x - Math.cos(this.yaw) * beside, rider.y + (portrait ? 1.1 : 0.86), rider.z + Math.sin(this.yaw) * beside);
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.setViewOffset(width, height, portrait ? 0 : -width * TITLE_FRAME_OFFSET, 0, width, height);
    } else {
      if (camera.view?.enabled) camera.clearViewOffset();
      camera.lookAt(this.target);
      camera.rotateZ(-this.roll);
    }

    const targetFov = Math.min(MAX_FOV, BASE_FOV + speed * FOV_PER_SPEED);
    this.fov += (targetFov - this.fov) * (1 - Math.exp(-FOV_RESPONSE * dt));
    if (Math.abs(camera.fov - this.fov) > 0.01) {
      camera.fov = this.fov;
      camera.updateProjectionMatrix();
    }
  }

  private placeTarget(rider: RiderState, terrain: Terrain, portrait: boolean, position: Vector3, target: Vector3): void {
    const speed = riderSpeed(rider);
    const distance = BASE_DISTANCE + speed * DISTANCE_PER_SPEED;
    const sinYaw = Math.sin(this.yaw);
    const cosYaw = Math.cos(this.yaw);
    const x = rider.x - sinYaw * distance;
    const z = rider.z - cosYaw * distance;
    const snowHeight = Math.max(terrain.height(x, z), rider.y);
    position.set(x, snowHeight + BASE_HEIGHT + speed * HEIGHT_PER_SPEED, z);
    if (portrait) {
      const beside = rider.edge * PORTRAIT_LEAN_REACH;
      target.set(rider.x + sinYaw * PORTRAIT_LOOK_AHEAD - cosYaw * beside, rider.y + PORTRAIT_LOOK_HEIGHT, rider.z + cosYaw * PORTRAIT_LOOK_AHEAD + sinYaw * beside);
    } else {
      target.set(rider.x + sinYaw * LOOK_AHEAD, rider.y + LOOK_HEIGHT, rider.z + cosYaw * LOOK_AHEAD);
    }
  }
}
