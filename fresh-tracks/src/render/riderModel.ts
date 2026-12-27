import { Euler, Group, MathUtils, Matrix4, Mesh, Quaternion, Vector3, type Object3D } from "three";
import { bodyYaw, normalizeAngle, RIDER, riderSpeed, travelHeading, type RiderState } from "../sim/rider.ts";
import type { SlopeGradient, Terrain } from "../sim/terrain.ts";
import {
  BOARD_LENGTH,
  createBoard,
  createBoot,
  createForearm,
  createHead,
  createHips,
  createShin,
  createThigh,
  createTorso,
  createUpperArm,
  FOREARM,
  MINT,
  SCARF_STRIPE,
  SHIN,
  THIGH,
  UPPER_ARM,
} from "./riderParts.ts";
import { aimBone, solveJoint } from "./rig.ts";
import { Scarf, type ScarfBody } from "./scarf.ts";

// Model space: the board runs along z (nose at +z) and the rider stands sideways facing +x,
// the toe side, which is the rider's left when the board points down the hill.

const TILT_RESPONSE = 10;
/** How fast the board climbs to the surface once it leaves the snow. */
const SURFACE_RESPONSE = 14;
const POSE_RESPONSE = 9;
const LEAN_RESPONSE = 8;
/** Share of the lean that would balance the turn exactly; edge input adds the rest, so carves start on the press. */
const BALANCE_LEAN = 0.72;
const EDGE_LEAN = 0.24;
const MAX_LEAN = 0.95;
/** Share of the lean the spine bends back out of. Much more on the heel side looks like sitting on a chair. */
const TOE_SPINE = 0.42;
const HEEL_SPINE = 0.16;
const SLASH_LEAN = 0.42;
/** Half the board's waist: leaning lifts one edge and buries the other this far from the middle. */
const EDGE_REACH = 0.13;
const TUMBLE_TURNS = 2;
const TUMBLE_CENTER = 0.62;
/** How far the rider curls up while rolling. */
const TUMBLE_CROUCH = 0.95;
const TUMBLE_FOLD = 0.45;
/** Loose arms swing this far, metres, this many radians a second. */
const FLAIL_REACH = 0.24;
const FLAIL_RATE = 11;
const RECOVERY_START = 0.72;
const RECOVERY_SPEED = 1.5;

const DECK = 0.03;
const STANCE = 0.27;
/** Feet turned out from straight across the board, front and back, radians. */
const FRONT_ANGLE = 0.3;
const BACK_ANGLE = -0.16;
const ANKLE = 0.17;
const HIP_HEIGHT = 0.93;
const HIP_WIDTH = 0.1;
const CROUCH_DROP = 0.36;
const SHOULDER_HEIGHT = 0.405;
const SHOULDER_WIDTH = 0.225;
const NECK_HEIGHT = 0.525;
/** How far the neck can turn from the chest, radians. */
const NECK_LIMIT = 1.45;

/** The legs are a sprung suspension: landings and bumps compress them, and they rebound once. */
const LEG_STIFFNESS = 150;
const LEG_DAMPING = 17;
const LANDING_KICK = 5.2;
const BUMP_CROUCH = 0.016;

const UP = new Vector3(0, 1, 0);

interface Limb {
  readonly upper: Object3D;
  readonly lower: Object3D;
}

interface Pose {
  /** Hand positions relative to the hips: x toward the toes, y up, z away from the body's middle. */
  readonly leading: Vector3;
  readonly trailing: Vector3;
}

function hands(leading: [number, number, number], trailing: [number, number, number]): Pose {
  return { leading: new Vector3(...leading), trailing: new Vector3(...trailing) };
}

const RIDING = hands([0.2, 0.16, 0.6], [0.1, 0.2, 0.56]);
const TUCKED = hands([0.4, 0.14, 0.16], [0.38, 0.06, 0.12]);
const TOE_CARVE = hands([0.58, -0.42, 0.42], [0.02, 0.4, 0.58]);
const HEEL_CARVE = hands([0.16, 0.34, 0.62], [-0.42, -0.4, 0.4]);
const LOADED = hands([0.02, -0.02, 0.5], [-0.1, 0.02, 0.5]);
const GRABBING = hands([-0.02, 0.62, 0.56], [0.2, -0.62, 0.02]);
const SLASHING = hands([0.24, 0.4, 0.62], [0.16, 0.3, 0.64]);
const TUMBLING = hands([0.34, 0.5, 0.42], [0.3, 0.2, 0.5]);

function approach(current: number, target: number, rate: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-rate * dt));
}

export class RiderModel {
  readonly root = new Group();
  /** Rolls onto the edge; pivots at the board so the whole rider leans into the turn. */
  private readonly lean = new Group();
  private readonly hips = createHips();
  private readonly torso = createTorso();
  private readonly head = createHead();
  private readonly legs: Limb[] = [];
  private readonly arms: Limb[] = [];
  private readonly boots: Group[] = [];
  private readonly scarves: { scarf: Scarf; anchor: Vector3 }[];
  private readonly parts: Mesh[] = [];

  private readonly gradient: SlopeGradient = { x: 0, z: 0 };
  private pitch = 0;
  private roll = 0;
  /** Height of the board relative to untouched snow. */
  private surface = 0;
  private leaning = 0;
  private crouch = 0;
  private crouchSpeed = 0;
  private lastClimb = 0;
  private wasAirborne = false;
  private lastAirTime = 0;
  private grab = 0;
  /** 0..1, how curled up a falling rider is. */
  private curl = 0;
  private time = 0;
  private readonly handAt = [new Vector3(0.2, 1, 0.6), new Vector3(0.1, 1, -0.56)];

  private readonly tumbleAxis = new Vector3();
  private falling = false;
  private readonly inverseRoot = new Matrix4();
  private readonly local = new Matrix4();
  private readonly from = new Vector3();
  private readonly to = new Vector3();
  private readonly joint = new Vector3();
  private readonly pole = new Vector3();
  private readonly gaze = new Vector3();
  private readonly above = new Vector3();
  private readonly beside = new Vector3();
  private readonly aim = new Quaternion();
  private readonly turned = new Quaternion();
  private readonly twist = new Euler();
  private readonly scarfBody: ScarfBody = { centre: new Vector3(), radius: 0.23, floorHeight: 0, slopeX: 0, slopeZ: 0 };

  constructor() {
    this.root.rotation.order = "YXZ";
    this.torso.rotation.order = "ZYX";
    this.lean.add(createBoard(), this.hips, this.torso, this.head);
    for (const side of [1, -1]) {
      const boot = createBoot();
      boot.position.set(0, DECK, side * STANCE);
      boot.rotation.y = -(side > 0 ? FRONT_ANGLE : BACK_ANGLE);
      const leg = { upper: createThigh(), lower: createShin() };
      const arm = { upper: createUpperArm(), lower: createForearm() };
      this.boots.push(boot);
      this.legs.push(leg);
      this.arms.push(arm);
      this.lean.add(boot, leg.upper, leg.lower, arm.upper, arm.lower);
    }
    this.root.add(this.lean);
    this.lean.traverse((part) => {
      if (part instanceof Mesh) this.parts.push(part);
    });
    this.scarves = [
      { scarf: new Scarf({ links: 12, width: 0.12, phase: 0, color: MINT, stripe: SCARF_STRIPE }), anchor: new Vector3(-0.1, 0.5, 0.05) },
      { scarf: new Scarf({ links: 8, width: 0.11, phase: 2.1, color: MINT, stripe: SCARF_STRIPE }), anchor: new Vector3(-0.1, 0.49, -0.05) },
    ];
  }

  /** Cloth lives in world space, so the scene holds it beside the rider rather than under him. */
  get objects(): Object3D[] {
    return [this.root, ...this.scarves.map(({ scarf }) => scarf.mesh)];
  }

  /** `flow` 0..1 is how well the ride is going, which shows in the length of the scarf. */
  update(rider: RiderState, terrain: Terrain, flow: number, dt: number, title: boolean): void {
    this.time += dt;
    const falling = rider.wipeoutSeconds > 0;
    const progress = 1 - rider.wipeoutSeconds / RIDER.wipeoutSeconds;
    this.placeRoot(rider, terrain, falling, progress, dt);
    this.curl = approach(this.curl, falling && progress < RECOVERY_START ? 1 : 0, POSE_RESPONSE, dt);
    this.poseBody(rider, falling, dt);
    if (falling) this.tumble(progress);
    else this.lean.position.set(0, Math.abs(Math.sin(this.leaning)) * EDGE_REACH * 0.7, 0);
    this.falling = falling;
    this.lookAhead(rider, title, dt);
    this.root.updateMatrixWorld(true);
    this.dressScarves(terrain, flow, dt);
  }

  private placeRoot(rider: RiderState, terrain: Terrain, falling: boolean, progress: number, dt: number): void {
    const grounded = !rider.airborne;
    this.surface = grounded && !falling ? terrain.snow.sample(rider.x, rider.z, "displacement") - rider.sink : approach(this.surface, 0, SURFACE_RESPONSE, dt);
    this.root.position.set(rider.x, rider.y + this.surface, rider.z);
    const gradient = terrain.gradient(rider.x, rider.z, this.gradient);
    const recovery = Math.max(0, (progress - RECOVERY_START) / (1 - RECOVERY_START));
    let yaw = bodyYaw(rider);
    if (falling) {
      const heading = riderSpeed(rider) > RECOVERY_SPEED ? travelHeading(rider) : Math.atan2(-gradient.x, -gradient.z);
      yaw += normalizeAngle(heading - rider.heading) * recovery;
    }

    // Lie along the slope under the board; in the air, level out.
    const sinYaw = Math.sin(yaw);
    const cosYaw = Math.cos(yaw);
    const alongBoard = gradient.x * sinYaw + gradient.z * cosYaw;
    const acrossBoard = gradient.x * cosYaw - gradient.z * sinYaw;
    const pitch = grounded ? -Math.atan(alongBoard) : 0;
    const roll = grounded ? Math.atan(acrossBoard * Math.cos(pitch)) : 0;
    this.pitch = falling ? pitch : approach(this.pitch, pitch, TILT_RESPONSE, dt);
    this.roll = falling ? roll : approach(this.roll, roll, TILT_RESPONSE, dt);
    this.root.rotation.set(this.pitch, yaw, this.roll);

    if (falling && !this.falling) this.chooseTumbleAxis(rider, yaw, pitch, roll);
  }

  /** Local +Y crossed with the slide tangent, not necessarily the nose of the board. */
  private chooseTumbleAxis(rider: RiderState, yaw: number, pitch: number, roll: number): void {
    const slide = riderSpeed(rider) > RIDER.switchFlipSpeed ? travelHeading(rider) : rider.heading;
    const relative = slide - yaw;
    const rise = this.gradient.x * Math.sin(slide) + this.gradient.z * Math.cos(slide);
    const forward = Math.cos(relative) * Math.cos(pitch) - rise * Math.sin(pitch);
    const lateral = Math.sin(relative) / Math.cos(roll);
    this.tumbleAxis.set(forward, 0, -lateral).normalize();
  }

  private poseBody(rider: RiderState, falling: boolean, dt: number): void {
    // Riding switch puts the edges on the other side of the body.
    const stance = rider.ridingSwitch ? -1 : 1;
    const riding = !rider.airborne && !falling;
    const balance = Math.atan2(rider.carveAccel, RIDER.gravity) * BALANCE_LEAN * Math.sign(rider.edge) * Math.min(1, Math.abs(rider.edge) * 2.5);
    const turn = riding ? MathUtils.clamp(balance + rider.edge * EDGE_LEAN, -MAX_LEAN, MAX_LEAN) : 0;
    const slash = rider.braking * SLASH_LEAN * rider.brakeSide;
    this.leaning = approach(this.leaning, (turn - slash) * stance, LEAN_RESPONSE, dt);
    if (!falling) this.lean.rotation.set(-stance * Math.atan(rider.noseLift / (BOARD_LENGTH / 2)), 0, this.leaning);

    this.flexLegs(rider, falling, dt);
    this.grab = approach(this.grab, rider.airborne && rider.popped && rider.airTime > 0.22 ? 1 : 0, 7, dt);
    const crouch = MathUtils.clamp(this.crouch, -0.12, 1.15);
    const toe = Math.max(0, -this.leaning) / MAX_LEAN;
    const heel = Math.max(0, this.leaning) / MAX_LEAN;

    // Toe side drives the hips over the edge; heel side sits back behind it.
    const setback = riding ? -0.2 * stance * rider.setback : 0;
    this.hips.position.set(-0.04 - crouch * 0.1 + toe * 0.1 - heel * 0.13, HIP_HEIGHT - crouch * CROUCH_DROP, setback);
    this.torso.position.copy(this.hips.position);
    this.torso.position.y += 0.06;
    // The spine bends against the lean, so the shoulders stay flatter than the board.
    const straighten = this.leaning * (this.leaning > 0 ? HEEL_SPINE : TOE_SPINE);
    const fold = 0.12 + crouch * 0.42 + rider.tuck * 0.32 + straighten + this.curl * TUMBLE_FOLD;
    const open = -0.5 * stance - 0.22 * rider.edge - this.grab * 0.3 * stance;
    this.torso.rotation.set(0, approach(this.torso.rotation.y, open, POSE_RESPONSE, dt), approach(this.torso.rotation.z, -fold, POSE_RESPONSE + 3, dt));
    this.torso.updateMatrix();

    this.poseLegs(crouch);
    this.poseArms(rider, stance, crouch, toe, heel, dt);
  }

  private flexLegs(rider: RiderState, falling: boolean, dt: number): void {
    const climb = rider.vy;
    if (this.wasAirborne && !rider.airborne && !falling) this.crouchSpeed += Math.min(1, this.lastAirTime * 1.2) * LANDING_KICK;
    const bump = rider.airborne || this.wasAirborne || dt <= 0 ? 0 : MathUtils.clamp(((climb - this.lastClimb) / dt) * BUMP_CROUCH, -0.22, 0.34);
    this.lastClimb = climb;
    this.wasAirborne = rider.airborne;
    this.lastAirTime = rider.airTime;
    const airTuck = rider.airborne ? 0.2 + 0.75 * this.grab : 0;
    const ridden = Math.max(rider.crouch * 0.95, airTuck, rider.tuck * 0.8, 0.12 + Math.abs(this.leaning) * 0.55, rider.braking * 0.55);
    const target = Math.max(ridden, this.curl * TUMBLE_CROUCH) + bump;
    // Two short steps keep the spring stable on slow frames.
    const step = Math.min(dt, 0.05) / 2;
    for (let half = 0; half < 2; half++) {
      this.crouchSpeed += ((target - this.crouch) * LEG_STIFFNESS - this.crouchSpeed * LEG_DAMPING) * step;
      this.crouch += this.crouchSpeed * step;
    }
  }

  private poseLegs(crouch: number): void {
    this.legs.forEach((leg, index) => {
      const side = index === 0 ? 1 : -1;
      const angle = side > 0 ? FRONT_ANGLE : BACK_ANGLE;
      this.from.copy(this.hips.position);
      this.from.z += side * HIP_WIDTH;
      this.from.y -= 0.02;
      this.to.set(-0.045, DECK + ANKLE, side * STANCE);
      // Knees follow the toes, and spread as the rider sinks between them.
      this.pole.set(Math.cos(angle), 0.15, Math.sin(angle) + side * crouch * 0.35);
      solveJoint(this.joint, this.from, this.to, THIGH, SHIN, this.pole);
      aimBone(leg.upper, this.from, this.joint, this.pole);
      aimBone(leg.lower, this.joint, this.to, this.pole);
    });
  }

  private poseArms(rider: RiderState, stance: number, crouch: number, toe: number, heel: number, dt: number): void {
    this.arms.forEach((arm, index) => {
      const side = index === 0 ? 1 : -1;
      const role = side === stance ? "leading" : "trailing";
      const target = this.to.copy(RIDING[role]);
      target.lerp(LOADED[role], Math.min(1, rider.crouch * 1.3));
      target.lerp(TOE_CARVE[role], toe * toe * (3 - 2 * toe));
      target.lerp(HEEL_CARVE[role], heel * heel * (3 - 2 * heel));
      target.lerp(SLASHING[role], rider.braking * 0.8);
      target.lerp(TUCKED[role], rider.tuck * (1 - 0.6 * Math.max(toe, heel)));
      target.lerp(GRABBING[role], this.grab);
      target.lerp(TUMBLING[role], this.curl);
      // Nobody holds their arms perfectly still, least of all in a fall.
      const flail = this.curl * FLAIL_REACH;
      target.y += 0.018 * Math.sin(this.time * 2.1 + index * 1.9) + crouch * 0.05 + flail * Math.sin(this.time * FLAIL_RATE + index * 2.3);
      target.x += 0.014 * Math.sin(this.time * 1.4 + index * 2.7) + flail * Math.cos(this.time * FLAIL_RATE * 0.8 + index * 1.7);
      target.z *= side;
      target.add(this.hips.position);
      const hand = this.handAt[index].lerp(target, 1 - Math.exp(-POSE_RESPONSE * dt));

      this.from.set(0, SHOULDER_HEIGHT, side * SHOULDER_WIDTH).applyMatrix4(this.torso.matrix);
      this.pole.set(-0.75, -0.55, side * 0.55);
      solveJoint(this.joint, this.from, hand, UPPER_ARM, FOREARM + 0.05, this.pole);
      aimBone(arm.upper, this.from, this.joint, this.pole);
      aimBone(arm.lower, this.joint, hand, this.pole);
    });
  }

  /** Keeps the eyes on where the rider is going while the body twists underneath, as far as a neck allows. */
  private lookAhead(rider: RiderState, title: boolean, dt: number): void {
    this.head.position.set(0.012, NECK_HEIGHT, 0).applyMatrix4(this.torso.matrix);
    this.root.updateMatrixWorld(true);
    const heading = riderSpeed(rider) > RIDER.switchFlipSpeed ? travelHeading(rider) : rider.heading;
    const glance = title ? 0.55 + 0.35 * Math.sin(this.time * 0.45) : -rider.edge * 0.3;
    // Bring the travel direction into the chest's frame, limit the turn there, then hold the head level.
    this.torso.getWorldQuaternion(this.aim);
    this.gaze.set(Math.sin(heading + glance), -0.12, Math.cos(heading + glance)).applyQuaternion(this.turned.copy(this.aim).invert());
    const turn = MathUtils.clamp(Math.atan2(-this.gaze.z, this.gaze.x), -NECK_LIMIT, NECK_LIMIT);
    this.above.copy(UP).applyQuaternion(this.turned).lerp(UP, 0.35).normalize();
    this.gaze.set(Math.cos(turn), MathUtils.clamp(this.gaze.y, -0.5, 0.35), -Math.sin(turn)).normalize();
    this.beside.crossVectors(this.gaze, this.above).normalize();
    this.above.crossVectors(this.beside, this.gaze);
    this.turned.setFromRotationMatrix(this.local.makeBasis(this.gaze, this.above, this.beside));
    this.twist.set(0, this.torso.rotation.y, this.torso.rotation.z, "ZYX");
    this.aim.setFromEuler(this.twist).multiply(this.turned);
    this.head.quaternion.slerp(this.aim, this.falling ? 1 : 1 - Math.exp(-POSE_RESPONSE * dt));
  }

  private dressScarves(terrain: Terrain, flow: number, dt: number): void {
    const body = this.scarfBody;
    this.torso.localToWorld(body.centre.set(-0.03, 0.22, 0));
    body.floorHeight = terrain.height(body.centre.x, body.centre.z);
    body.slopeX = this.gradient.x;
    body.slopeZ = this.gradient.z;
    for (const { scarf, anchor } of this.scarves) scarf.update(this.torso.localToWorld(this.from.copy(anchor)), body, flow, dt);
  }

  private tumble(progress: number): void {
    const phase = progress * (2 - progress);
    this.lean.quaternion.setFromAxisAngle(this.tumbleAxis, phase * TUMBLE_TURNS * Math.PI * 2);
    this.lean.position.set(0, -TUMBLE_CENTER, 0).applyQuaternion(this.lean.quaternion);
    this.lean.position.y = 0;

    // Support the lowest point of the current pose on the snow, even when inverted.
    this.root.updateMatrixWorld(true);
    this.inverseRoot.copy(this.root.matrixWorld).invert();
    let lowest = Infinity;
    for (const part of this.parts) {
      const m = this.local.multiplyMatrices(this.inverseRoot, part.matrixWorld).elements;
      const vertices = part.geometry.getAttribute("position");
      for (let i = 0; i < vertices.count; i++) {
        const height = m[1] * vertices.getX(i) + m[5] * vertices.getY(i) + m[9] * vertices.getZ(i) + m[13];
        lowest = Math.min(lowest, height);
      }
    }
    this.lean.position.y = -lowest;
  }
}
