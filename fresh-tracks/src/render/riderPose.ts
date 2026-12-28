import { Euler, Group, MathUtils, Matrix4, Quaternion, Vector3, type Object3D } from "three";
import { RIDER, riderSpeed, travelHeading, type RiderState } from "../sim/rider.ts";
import type { SlopeGradient } from "../sim/terrain.ts";
import type { Acting } from "./gestures.ts";
import { blendPosture, clonePosture, copyPosture, GRABS, POSTURES, type Grab } from "./postures.ts";
import type { RiderBody, RiderBuild, RiderJoints } from "./riderBody.ts";
import { BOARD_LENGTH } from "./riderParts.ts";
import { aimBone, solveJoint } from "./rig.ts";
import { ArmSwing, Spring } from "./springs.ts";

// Lean space: the board runs along z (nose at +z) and the rider stands sideways facing +x, the toe side,
// which is the rider's left when the board points down the hill.

/** Share of the lean that would balance the turn exactly; edge input adds the rest, so carves start on the press. */
const BALANCE_LEAN = 0.72;
const EDGE_LEAN = 0.26;
const MAX_LEAN = 0.98;
const SLASH_LEAN = 0.42;
/** How far the chest follows the edge, and how far it runs ahead of a turn that is only starting, radians. */
const CHEST_PER_EDGE = 0.2;
const CHEST_LEAD = 0.55;
/** Weight moved back over the tail to keep the nose up in powder, metres. */
const POWDER_SETBACK = 0.2;
/** Half the board's waist: leaning lifts one edge and buries the other this far from the middle. */
const EDGE_REACH = 0.13;

const DECK = 0.03;
/** Feet turned out from straight across the board, front and back, radians. */
const FOOT_ANGLES = [0.3, -0.16] as const;
const HIP_SETBACK = -0.04;
/** How far the neck can turn from the chest, radians. */
const NECK_LIMIT = 1.45;
const HEAD_RESPONSE = 9;

/** The legs are a sprung suspension: landings and bumps compress them, and they rebound once. */
const LEG_STIFFNESS = 150;
const LEG_DAMPING = 17;
const LANDING_KICK = 5.6;
const BUMP_CROUCH = 0.016;
/** Legs shake over hard snow at speed while the chest stays quiet. */
const CHATTER = 0.035;
const CHATTER_FROM = 9;
const CHATTER_FULL = 26;

/** A landing folds the chest and drops the arms, 1/s of full bend and m/s. */
const LANDING_FOLD = 3.4;
const LANDING_ARMS = 2.6;

const FAST_FROM = 13;
const FAST_FULL = 27;
const STOPPED_SPEED = 1.6;

const POP_SECONDS = 0.28;
const GRAB_FROM = 0.32;
/** Turning faster than this in the air counts as a spin, rad/s. */
const SPINNING = 2;
/** Seconds before touchdown at which the hands let go and the legs reach for the snow. */
const SPOT_FROM = 0.42;
const SPOT_FULL = 0.14;
/** In the air the board is pulled up to the body rather than the body sinking onto the board. */
const AIR_LIFT = 0.75;

/** Below this lean the low hand stays clear of the snow. */
const DRAG_FROM = 0.58;
const DRAG_FULL = 0.86;
const HAND_RADIUS = 0.05;
const LIMB_RADIUS = 0.08;
/** How far a forearm can roll the hand, radians. */
const WRIST_LIMIT = 1.9;
const ELBOW_RESPONSE = 12;

/** A fall is a loose roll, a moment sat in the snow, then a hop back up. Shares of the whole. */
const ROLL_SHARE = 0.62;
const SIT_FROM = 0.48;
const SIT_FULL = 0.62;
const RISE_FROM = 0.82;
const RISE_FULL = 0.95;
/** Share of a fall over which the stance the rider had is let go. */
const LET_GO = 0.16;
/** Falls faster than this go over twice, m/s. */
const DOUBLE_ROLL_SPEED = 15;
/** How much faster the roll starts than it ends: 1 would be steady. */
const ROLL_SLOWING = 1.45;
const TUMBLE_CENTRE = 0.62;
/** Loose arms swing this far, metres, this many radians a second. */
const FLAIL_REACH = 0.24;
const FLAIL_RATE = 11;

/** Pushing along on the flat: hops a second, in radians. */
const PUSH_RATE = 11;
const WAVE_RATE = 12.5;
const WAVE_REACH = 0.13;
const PUMP_RATE = 15;
const PUMP_REACH = 0.09;

const UP = new Vector3(0, 1, 0);
const SIDES = [1, -1] as const;
/** Grabs that show well without a spin take turns. */
const STRAIGHT_AIRS: readonly Grab[] = [GRABS.method, GRABS.stalefish, GRABS.indy];

/** The ride as the body feels it this frame. */
export interface RideFrame {
  rider: RiderState;
  gradient: SlopeGradient;
  /** Height above the snow. */
  clearance: number;
  falling: boolean;
  /** 0..1 through a fall. */
  progress: number;
  title: boolean;
  /** Where the camera is, for looking back at it. */
  eye: Vector3;
}

function smooth(low: number, high: number, value: number): number {
  return MathUtils.smoothstep(value, low, high);
}

function approach(current: number, target: number, rate: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-rate * dt));
}

/** Sets the helper joint where two limbs meet, turned halfway from one to the other. */
function bendBetween(joint: Object3D, upper: Object3D, lower: Object3D): void {
  joint.position.copy(lower.position);
  joint.quaternion.slerpQuaternions(upper.quaternion, lower.quaternion, 0.5);
}

/** Turns the ride into a pose: blends postures, lets every part arrive in its own time, then places the joints. */
export class RiderPose {
  /** Rolls onto the edge; pivots at the board so the whole rider leans into the turn. */
  readonly lean = new Group();
  /** Where a hand is skimming the snow in the turn, in lean space, and how firmly. */
  readonly skim = { point: new Vector3(), amount: 0 };
  /** 0..1 how settled a hold on the board is. */
  grabbing = 0;

  private readonly build: RiderBuild;
  private readonly joints: RiderJoints;
  private readonly target = clonePosture(POSTURES.riding);
  private readonly leaning = new Spring(10.5, 0.86);
  private readonly fold = new Spring(10, 0.72);
  private readonly bend = new Spring(8, 0.7);
  private readonly open = new Spring(8, 0.78);
  private readonly shift = new Spring(8, 0.9);
  private readonly drive = new Spring(10, 0.9);
  private readonly tilt = new Spring(10, 0.82);
  private readonly arms: readonly ArmSwing[];
  private readonly elbows = [new Vector3(-0.6, -0.8, 0.25), new Vector3(-0.6, -0.8, -0.25)];
  private crouch = 0.3;
  private crouchSpeed = 0;
  private lastClimb = 0;
  private wasAirborne = false;
  private lastAirTime = 0;
  /** Smoothed edge, so the difference from the live one shows a turn that is only just starting. */
  private slowEdge = 0;
  private air = 0;
  private pop = 0;
  private spot = 0;
  private stopped = 0;
  private pushing = 0;
  private rolling = 0;
  private grab: Grab = GRABS.indy;
  private straightAirs = 0;
  private time = 0;

  private readonly tumbleAxis = new Vector3(1, 0, 0);
  /** How the rider was leaning when they fell, which the roll starts from. */
  private readonly fellTurn = new Quaternion();
  private readonly fellAt = new Vector3();
  private rolls = 1;
  private readonly from = new Vector3();
  private readonly to = new Vector3();
  private readonly joint = new Vector3();
  private readonly pole = new Vector3();
  private readonly gaze = new Vector3();
  private readonly toEye = new Vector3();
  private readonly above = new Vector3();
  private readonly beside = new Vector3();
  private readonly aim = new Quaternion();
  private readonly turned = new Quaternion();
  private readonly twist = new Euler(0, 0, 0, "ZYX");
  private readonly basis = new Matrix4();

  constructor(body: RiderBody) {
    this.build = body.build;
    this.joints = body.joints;
    this.lean.add(...body.parts);
    this.joints.boots.forEach((boot, index) => {
      boot.position.set(0, DECK, (index === 0 ? 1 : -1) * this.build.stance);
      boot.rotation.set(0, -FOOT_ANGLES[index], 0);
    });
    // The two arms answer at slightly different speeds, or they would move like one machine.
    const arm = this.build.upperArm + this.build.forearm;
    this.arms = [new ArmSwing(12, 0.7, new Vector3(0.3, -0.7, 0.5), arm), new ArmSwing(11, 0.66, new Vector3(0.1, -0.7, -0.5), arm)];
  }

  /** The way a fall rolls: over the front of the slide, not necessarily over the nose of the board. */
  startTumble(axis: Vector3, speed: number): void {
    this.tumbleAxis.copy(axis);
    this.rolls = speed > DOUBLE_ROLL_SPEED ? 2 : 1;
    this.fellTurn.copy(this.lean.quaternion);
    this.fellAt.copy(this.lean.position);
  }

  update(ride: RideFrame, acting: Acting, dt: number): void {
    this.time += dt;
    const { rider, falling, progress } = ride;
    // Riding switch puts the leading end on the other side of the body.
    const stance = rider.ridingSwitch ? -1 : 1;
    this.rolling = falling ? 1 - smooth(SIT_FROM, SIT_FULL, progress) : 0;
    this.feelAir(ride, dt);
    this.leanIn(rider, falling, stance, dt);
    this.choosePosture(ride, acting, dt);
    this.addRhythm(rider, acting);
    this.flexLegs(rider, falling, dt);
    const { target } = this;
    this.fold.step(target.fold, dt);
    this.bend.step(target.bend * stance, dt);
    // The chest starts into a turn before the board has come round.
    const lead = (rider.edge - this.slowEdge) * CHEST_LEAD;
    this.open.step(target.open * stance + rider.edge * CHEST_PER_EDGE + lead, dt);
    const setback = rider.airborne || falling ? 0 : POWDER_SETBACK * rider.setback;
    this.shift.step((target.shift - setback) * stance, dt);
    this.drive.step(target.drive, dt);
    this.tilt.step(target.tilt, dt);

    this.placeBoard(rider, falling, progress, stance);
    this.placeTrunk();
    this.placeLegs();
    this.placeArms(stance, dt);
    if (acting.kind === "wave") this.showPalm(ride.eye, stance, acting.weight);
    this.lookAround(ride, acting, dt);
    if (falling) {
      this.restOnSnow();
      this.lean.position.lerp(this.fellAt, 1 - smooth(0, LET_GO, progress));
    }
  }

  /** Reads the arc of a jump: the spring off the snow, time for a hold, and when to reach for the landing. */
  private feelAir(ride: RideFrame, dt: number): void {
    const { rider, gradient, clearance, falling } = ride;
    const closing = gradient.x * rider.vx + gradient.z * rider.vz - rider.vy;
    const seconds = (Math.sqrt(closing * closing + 2 * RIDER.gravity * Math.max(0, clearance)) - closing) / RIDER.gravity;
    const flying = rider.airborne && !falling;
    this.air = approach(this.air, flying && (rider.popped || rider.airTime > 0.12) ? 1 : 0, flying ? 12 : 16, dt);
    this.pop = approach(this.pop, flying && rider.popped && rider.airTime < POP_SECONDS ? 1 : 0, 20, dt);
    this.spot = flying && rider.airTime > POP_SECONDS ? 1 - smooth(SPOT_FULL, SPOT_FROM, seconds) : approach(this.spot, 0, 12, dt);
    const holding = flying && rider.popped && rider.airTime > GRAB_FROM && seconds > SPOT_FROM * 0.8;
    if (holding && this.grabbing < 0.02) this.grab = this.chooseGrab(rider);
    this.grabbing = approach(this.grabbing, holding ? 1 : 0, holding ? 9 : 13, dt);
  }

  private chooseGrab(rider: RiderState): Grab {
    if (rider.yawRate > SPINNING) return GRABS.mute;
    if (rider.yawRate < -SPINNING) return GRABS.indy;
    return STRAIGHT_AIRS[this.straightAirs++ % STRAIGHT_AIRS.length];
  }

  private leanIn(rider: RiderState, falling: boolean, stance: number, dt: number): void {
    const riding = !rider.airborne && !falling;
    const balance = Math.atan2(rider.carveAccel, RIDER.gravity) * BALANCE_LEAN * Math.sign(rider.edge) * Math.min(1, Math.abs(rider.edge) * 2.5);
    const turn = riding ? MathUtils.clamp(balance + rider.edge * EDGE_LEAN, -MAX_LEAN, MAX_LEAN) : 0;
    const slash = rider.braking * SLASH_LEAN * rider.brakeSide;
    this.leaning.step((turn - slash) * stance, dt);
    this.slowEdge = approach(this.slowEdge, rider.edge, 5, dt);
  }

  private choosePosture(ride: RideFrame, acting: Acting, dt: number): void {
    const { rider, falling, progress } = ride;
    const target = this.target;
    const speed = riderSpeed(rider);
    if (falling) {
      copyPosture(target, POSTURES.tumbling);
      blendPosture(target, POSTURES.sitting, smooth(SIT_FROM, SIT_FULL, progress));
      blendPosture(target, POSTURES.riding, smooth(RISE_FROM, RISE_FULL, progress));
      return;
    }
    const toe = smooth(0, 1, Math.max(0, -this.leaning.value) / MAX_LEAN);
    const heel = smooth(0, 1, Math.max(0, this.leaning.value) / MAX_LEAN);
    const crawling = 1 - smooth(RIDER.pushMaxSpeed * 0.6, RIDER.pushMaxSpeed * 1.15, speed);
    this.pushing = approach(this.pushing, rider.airborne ? 0 : rider.tuck * crawling, 8, dt);
    this.stopped = approach(this.stopped, !rider.airborne && speed < STOPPED_SPEED ? 1 : 0, 3.5, dt);

    copyPosture(target, POSTURES.riding);
    blendPosture(target, POSTURES.fast, smooth(FAST_FROM, FAST_FULL, speed) * 0.9);
    blendPosture(target, POSTURES.standing, this.stopped * (1 - this.pushing));
    blendPosture(target, POSTURES.toeCarve, toe);
    blendPosture(target, POSTURES.heelCarve, heel);
    blendPosture(target, POSTURES.slashing, rider.braking * 0.85);
    blendPosture(target, POSTURES.tucked, rider.tuck * (1 - 0.6 * Math.max(toe, heel)) * (1 - this.pushing));
    blendPosture(target, acting.posture, acting.weight);
    blendPosture(target, POSTURES.loaded, Math.min(1, rider.crouch * 1.15));
    blendPosture(target, POSTURES.floating, this.air);
    blendPosture(target, POSTURES.popping, this.pop);
    blendPosture(target, this.grab.posture, this.grabbing);
    blendPosture(target, POSTURES.spotting, this.spot);
  }

  /** Nothing alive holds still: breath, chattering legs, the swing of a wave or a push. */
  private addRhythm(rider: RiderState, acting: Acting): void {
    const { target, time } = this;
    const speed = riderSpeed(rider);
    const breath = Math.sin(time * 2.1) * (0.4 + 0.6 * this.stopped);
    target.fold += breath * 0.018;
    target.leading.y += breath * 0.014 + 0.012 * Math.sin(time * 1.4 + 1.9);
    target.trailing.y += breath * 0.014 + 0.016 * Math.sin(time * 1.7);
    target.trailing.x += 0.016 * Math.sin(time * 1.3 + 0.7);
    // Weight drifts from foot to foot while there is nowhere to go.
    target.shift += this.stopped * 0.035 * Math.sin(time * 0.9);
    target.bend += this.stopped * 0.05 * Math.sin(time * 0.9 + 0.5);
    if (!rider.airborne && this.rolling === 0) {
      const shake = CHATTER * smooth(CHATTER_FROM, CHATTER_FULL, speed) * (1 - rider.powder);
      target.crouch += shake * (Math.sin(time * 47) + 0.6 * Math.sin(time * 71 + 1.3));
    }
    if (this.pushing > 0.01) {
      const beat = Math.sin(time * PUSH_RATE);
      target.crouch += this.pushing * (0.22 + 0.2 * beat);
      target.shift += this.pushing * 0.09 * Math.cos(time * PUSH_RATE);
      target.fold += this.pushing * (0.22 + 0.12 * beat);
      target.leading.x -= this.pushing * 0.26 * beat;
      target.trailing.x += this.pushing * 0.26 * beat;
    }
    if (acting.kind === "wave") target.trailing.x += acting.weight * WAVE_REACH * Math.sin(acting.elapsed * WAVE_RATE);
    if (acting.kind === "cheer" || acting.kind === "hurrah") {
      const pump = acting.weight * PUMP_REACH * Math.sin(acting.elapsed * PUMP_RATE);
      target.trailing.y += pump;
      target.crouch -= pump * 1.4;
      if (acting.kind === "hurrah") target.leading.y += pump;
    }
    const flail = this.rolling * FLAIL_REACH;
    if (flail > 0) {
      target.leading.y += flail * Math.sin(time * FLAIL_RATE);
      target.leading.x += flail * Math.cos(time * FLAIL_RATE * 0.8);
      target.trailing.y += flail * Math.sin(time * FLAIL_RATE + 2.3);
      target.trailing.x += flail * Math.cos(time * FLAIL_RATE * 0.8 + 1.7);
    }
  }

  private flexLegs(rider: RiderState, falling: boolean, dt: number): void {
    const climb = rider.vy;
    if (this.wasAirborne && !rider.airborne && !falling) {
      const weight = Math.min(1, this.lastAirTime * 1.2);
      this.crouchSpeed += weight * LANDING_KICK;
      this.fold.speed += weight * LANDING_FOLD;
      for (const arm of this.arms) arm.push(this.gaze.set(0, -weight * LANDING_ARMS, 0));
    }
    const bump = rider.airborne || this.wasAirborne || dt <= 0 ? 0 : MathUtils.clamp(((climb - this.lastClimb) / dt) * BUMP_CROUCH, -0.22, 0.34);
    this.lastClimb = climb;
    this.wasAirborne = rider.airborne;
    this.lastAirTime = rider.airTime;
    // Two short steps keep the spring stable on slow frames.
    const step = Math.min(dt, 0.05) / 2;
    for (let half = 0; half < 2; half++) {
      this.crouchSpeed += ((this.target.crouch + bump - this.crouch) * LEG_STIFFNESS - this.crouchSpeed * LEG_DAMPING) * step;
      this.crouch += this.crouchSpeed * step;
    }
    this.crouch = MathUtils.clamp(this.crouch, -0.25, 2.2);
  }

  private placeBoard(rider: RiderState, falling: boolean, progress: number, stance: number): void {
    const { lean, build } = this;
    const hipHeight = build.hipHeight - this.crouch * build.crouchDrop;
    if (falling) {
      const rolled = 1 - (1 - Math.min(1, progress / ROLL_SHARE)) ** ROLL_SLOWING;
      lean.quaternion.setFromAxisAngle(this.tumbleAxis, rolled * this.rolls * Math.PI * 2);
      lean.position.set(0, -TUMBLE_CENTRE * build.reach, 0).applyQuaternion(lean.quaternion);
      lean.quaternion.multiply(this.aim.setFromAxisAngle(this.pole.set(0, 0, 1), this.tilt.value));
      lean.quaternion.multiply(this.turned.identity().slerp(this.fellTurn, 1 - smooth(0, LET_GO, progress)));
      return;
    }
    const leaning = this.leaning.value;
    const rise = -stance * Math.atan(rider.noseLift / (BOARD_LENGTH / 2));
    lean.rotation.set(rise, 0, leaning + this.tilt.value);
    lean.position.set(0, Math.abs(Math.sin(leaning)) * EDGE_REACH * 0.7, 0);
    // A board kicked up in the air swings about the hips, not about itself.
    const tilt = this.tilt.value * this.air;
    lean.position.x += Math.sin(tilt) * hipHeight;
    lean.position.y += (1 - Math.cos(tilt)) * hipHeight + this.air * Math.max(0, this.crouch - 0.2) * build.crouchDrop * AIR_LIFT;
  }

  /** Hips, waist, chest: each turns a share further than the one below, so the back bends in a curve. */
  private placeTrunk(): void {
    const { build, joints } = this;
    const { hips, waist, chest } = joints;
    const fold = this.fold.value + this.tilt.value;
    const open = -this.open.value;
    const bend = this.bend.value;
    hips.position.set(
      HIP_SETBACK - this.crouch * 0.1 + this.drive.value * build.reach,
      build.hipHeight - this.crouch * build.crouchDrop,
      this.shift.value * build.reach,
    );
    this.keepFeetIn(hips.position);
    hips.quaternion.setFromEuler(this.twist.set(bend * 0.3, open * 0.34, -fold * 0.42));
    waist.position.set(0, build.spineBase, 0).applyQuaternion(hips.quaternion).add(hips.position);
    waist.quaternion.setFromEuler(this.twist.set(bend * 0.65, open * 0.7, -fold * 0.74));
    chest.position.set(0, build.spine, 0).applyQuaternion(waist.quaternion).add(waist.position);
    chest.quaternion.setFromEuler(this.twist.set(bend, open, -fold));
  }

  /** Straight legs cannot stretch, so a tall pose is only as tall as they allow. */
  private keepFeetIn(hips: Vector3): void {
    const { build } = this;
    const reach = (build.thigh + build.shin) * 0.997;
    for (const side of SIDES) {
      const across = Math.hypot(hips.x + build.heel, side * (build.stance - build.hipWidth) - hips.z);
      hips.y = Math.min(hips.y, DECK + build.ankle + 0.02 + Math.sqrt(Math.max(0.01, reach * reach - across * across)));
    }
  }

  private placeLegs(): void {
    const { build, joints, crouch } = this;
    // Sat down, the knees point at the sky instead of over the toes.
    const sat = Math.max(0, crouch - 1.5) * 2.4;
    joints.thighs.forEach((thigh, index) => {
      const side = index === 0 ? 1 : -1;
      const angle = FOOT_ANGLES[index];
      this.from.set(0, -0.02, side * build.hipWidth).applyQuaternion(joints.hips.quaternion).add(joints.hips.position);
      this.to.set(-build.heel, DECK + build.ankle, side * build.stance);
      // Knees follow the toes, and spread as the rider sinks between them.
      this.pole.set(Math.cos(angle), 0.15 + sat, Math.sin(angle) + side * Math.min(1, Math.max(0, crouch)) * 0.35);
      solveJoint(this.joint, this.from, this.to, build.thigh, build.shin, this.pole);
      const shin = joints.shins[index];
      aimBone(thigh, this.from, this.joint, this.pole);
      aimBone(shin, this.joint, this.to, this.pole);
      bendBetween(joints.knees[index], thigh, shin);
    });
  }

  private placeArms(stance: number, dt: number): void {
    const { build, joints, target } = this;
    this.skim.amount = 0;
    joints.upperArms.forEach((upper, index) => {
      const side = index === 0 ? 1 : -1;
      const role = side === stance ? "leading" : "trailing";
      const goal = this.to.copy(target[role]).multiplyScalar(build.reach);
      goal.z *= side;
      goal.add(joints.hips.position);
      const shoulder = this.from.set(0, build.shoulderHeight - build.spine, side * build.shoulderWidth).applyQuaternion(joints.chest.quaternion).add(joints.chest.position);
      if (role === this.grab.hand && this.grabbing > 0) {
        this.joint.set(this.grab.edge * build.boardScale, DECK + HAND_RADIUS * 0.4, this.grab.along * stance);
        goal.lerp(this.joint, this.grabbing);
      }
      this.reachForSnow(goal, shoulder, role);
      const hand = this.arms[index].step(goal, shoulder, this.above.set(1, 0, 0).applyQuaternion(joints.chest.quaternion), dt);
      this.swingElbow(index, side, hand, shoulder, dt);
      solveJoint(this.joint, shoulder, hand, build.upperArm, build.forearm, this.pole);
      aimBone(upper, shoulder, this.joint, this.pole);
      const forearm = joints.forearms[index];
      aimBone(forearm, this.joint, hand, this.pole);
      bendBetween(joints.elbows[index], upper, forearm);
      const wrist = joints.hands[index];
      wrist.position.copy(hand).sub(this.joint).setLength(build.forearm - HAND_RADIUS).add(this.joint);
      wrist.quaternion.copy(forearm.quaternion);
    });
  }

  /**
   * Leaves in `pole` the way an elbow points: down and back, or out to the side with the hand behind or overhead.
   * Where the arm runs close to that line the answer can flip over, so the elbow swings round the arm at its own pace.
   */
  private swingElbow(index: number, side: number, hand: Vector3, shoulder: Vector3, dt: number): void {
    const { chest } = this.joints;
    const arm = this.gaze.copy(hand).sub(shoulder).applyQuaternion(this.turned.copy(chest.quaternion).invert());
    const behind = 1 - smooth(-0.28, 0.02, arm.x);
    const raised = smooth(0, 0.45, arm.y);
    const wanted = this.above.set(-0.6, -0.8, side * 0.25).lerp(this.beside.set(-0.2, -0.1, side), behind).lerp(this.beside.set(-0.4, -0.1, side * 0.75), raised);
    arm.normalize();
    const clear = wanted.projectOnPlane(arm).length();
    const elbow = this.elbows[index].projectOnPlane(arm).normalize();
    const turn = Math.atan2(this.beside.crossVectors(elbow, wanted).dot(arm), elbow.dot(wanted));
    elbow.applyAxisAngle(arm, turn * (1 - Math.exp(-ELBOW_RESPONSE * Math.min(1, clear * 2.5) * dt)));
    this.pole.copy(elbow).applyQuaternion(chest.quaternion);
  }

  /** Turns the palm of a waving hand toward whoever it is waving at. */
  private showPalm(eye: Vector3, stance: number, amount: number): void {
    if (amount <= 0) return;
    // The trailing hand waves, and palms face down the limb's z axis on one side of the body and up it on the other.
    const wrist = this.joints.hands[stance > 0 ? 1 : 0];
    this.lean.updateWorldMatrix(true, true);
    const toEye = wrist.worldToLocal(this.toEye.copy(eye));
    const roll = Math.atan2(toEye.x * stance, toEye.z * stance);
    wrist.quaternion.multiply(this.turned.setFromAxisAngle(UP, MathUtils.clamp(roll, -WRIST_LIMIT, WRIST_LIMIT) * amount));
  }

  /** Deep in a turn the low hand comes down to brush the slope, which is the plane the root lies on. */
  private reachForSnow(goal: Vector3, shoulder: Vector3, role: "leading" | "trailing"): void {
    const leaning = this.leaning.value;
    const low = leaning < 0 ? "leading" : "trailing";
    const amount = role === low ? smooth(DRAG_FROM, DRAG_FULL, Math.abs(leaning)) * (1 - this.air) * (1 - this.rolling) : 0;
    if (amount <= 0) return;
    const sin = Math.sin(leaning);
    const cos = Math.cos(leaning);
    const out = Math.sign(-leaning) * 0.2 * this.build.reach;
    const across = cos * shoulder.x - sin * shoulder.y + out;
    const down = HAND_RADIUS - this.lean.position.y;
    this.joint.set(cos * across + sin * down, cos * down - sin * across, shoulder.z);
    goal.lerp(this.joint, amount);
    const arm = this.build.upperArm + this.build.forearm;
    this.skim.point.copy(this.joint);
    this.skim.amount = amount * smooth(1.22, 1, this.joint.distanceTo(shoulder) / arm);
  }

  /** Keeps the eyes on where the ride is going, or on the camera, as far as a neck allows. */
  private lookAround(ride: RideFrame, acting: Acting, dt: number): void {
    const { rider, falling, title, eye, progress } = ride;
    const { chest, head } = this.joints;
    head.position.set(0.012, this.build.neckHeight - this.build.spine, 0).applyQuaternion(chest.quaternion).add(chest.position);
    this.lean.updateWorldMatrix(true, true);
    chest.getWorldQuaternion(this.aim);
    this.turned.copy(this.aim).invert();
    const heading = riderSpeed(rider) > RIDER.switchFlipSpeed ? travelHeading(rider) : rider.heading;
    const wander = title ? 0.3 * Math.sin(this.time * 0.45) : this.stopped * 0.7 * Math.sin(this.time * 0.8) - rider.edge * 0.34;
    const dip = -0.1 - 0.5 * this.spot - 0.1 * this.stopped;
    this.gaze.set(Math.sin(heading + wander), dip, Math.cos(heading + wander)).applyQuaternion(this.turned);
    let turn = MathUtils.clamp(Math.atan2(-this.gaze.z, this.gaze.x), -NECK_LIMIT, NECK_LIMIT);
    let rise = this.gaze.y;
    if (acting.lookBack > 0) {
      // Turning the head through the chest's own frame keeps it from swinging up over the shoulder.
      head.getWorldPosition(this.toEye);
      this.toEye.sub(eye).negate().normalize().applyQuaternion(this.turned);
      const back = MathUtils.clamp(Math.atan2(-this.toEye.z, this.toEye.x), -NECK_LIMIT, NECK_LIMIT);
      turn += (back - turn) * acting.lookBack;
      rise += (this.toEye.y - rise) * acting.lookBack;
    }
    if (falling) {
      // Tucked in while rolling, then shaking the snow off.
      const dazed = smooth(SIT_FULL, SIT_FULL + 0.05, progress) * (1 - smooth(RISE_FROM, RISE_FULL, progress));
      turn = turn * (1 - this.rolling) * (1 - dazed) + dazed * 0.45 * Math.sin(this.time * 24);
      rise = rise * (1 - this.rolling) - 0.35 * this.rolling;
    }
    this.above.copy(UP).applyQuaternion(this.turned).lerp(UP, 0.35 + 0.65 * this.rolling).normalize();
    this.gaze.set(Math.cos(turn), MathUtils.clamp(rise, -0.55, 0.4), -Math.sin(turn)).normalize();
    this.beside.crossVectors(this.gaze, this.above).normalize();
    this.above.crossVectors(this.beside, this.gaze);
    this.turned.setFromRotationMatrix(this.basis.makeBasis(this.gaze, this.above, this.beside));
    this.aim.copy(chest.quaternion).multiply(this.turned);
    head.quaternion.slerp(this.aim, 1 - Math.exp(-(this.rolling > 0 ? HEAD_RESPONSE * 3 : HEAD_RESPONSE) * dt));
  }

  /** Lies on whatever part is lowest, even upside down. */
  private restOnSnow(): void {
    const { build, joints } = this;
    this.above.set(0, build.headRadius * 0.9, 0).applyQuaternion(joints.head.quaternion).add(joints.head.position);
    let lowest = Math.min(
      this.underside(this.above, build.headRadius),
      this.underside(joints.chest.position, build.chestRadius),
      this.underside(joints.hips.position, build.hipRadius),
    );
    for (const joint of joints.shins) lowest = Math.min(lowest, this.underside(joint.position, LIMB_RADIUS));
    for (const joint of joints.hands) lowest = Math.min(lowest, this.underside(joint.position, LIMB_RADIUS));
    for (const end of SIDES) lowest = Math.min(lowest, this.underside(this.above.set(0, 0.05, (end * BOARD_LENGTH * build.boardScale) / 2), 0.02));
    this.lean.position.y = -lowest;
  }

  /** How low a round part of the body hangs once the whole rider has been rolled over. */
  private underside(point: Vector3, radius: number): number {
    return this.gaze.copy(point).applyQuaternion(this.lean.quaternion).y - radius;
  }
}
