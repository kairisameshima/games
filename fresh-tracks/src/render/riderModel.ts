import { Group, Vector3, type Object3D } from "three";
import { bodyYaw, normalizeAngle, RIDER, riderSpeed, travelHeading, type RiderState } from "../sim/rider.ts";
import type { SlopeGradient, Terrain } from "../sim/terrain.ts";
import type { WorldEvent } from "../sim/world.ts";
import { Acting } from "./gestures.ts";
import type { BodyFrame, Mood, RiderBody } from "./riderBody.ts";
import { createBoard } from "./riderParts.ts";
import { RiderPose, type RideFrame } from "./riderPose.ts";
import { BREEZE, Scarf, type ScarfBody } from "./scarf.ts";

const TILT_RESPONSE = 10;
/** How fast the board climbs to the surface once it leaves the snow. */
const SURFACE_RESPONSE = 14;
/** Share of a fall after which the rider is turned to face the way they will ride off. */
const RECOVERY_START = 0.62;
const RECOVERY_SPEED = 1.5;
/** Steering or crouching this hard takes the body back from a gesture. */
const BUSY_EDGE = 0.75;
const WAITING_SPEED = 0.8;
const FOCUS_SPEED = 21;
const THRILL_SECONDS = 0.3;
/** Share of a fall spent rolling; after it, the rider sits up dizzy. */
const DIZZY_FROM = 0.55;

/** One rider on their board in the world: sets the board on the slope, then hands over to the pose. */
export class RiderModel {
  readonly root = new Group();
  private readonly body: RiderBody;
  private readonly pose: RiderPose;
  private readonly acting = new Acting();
  private readonly scarves: { scarf: Scarf; anchor: Vector3 }[];

  private readonly gradient: SlopeGradient = { x: 0, z: 0 };
  private pitch = 0;
  private roll = 0;
  /** Height of the board relative to untouched snow. */
  private surface = 0;
  private falling = false;
  private readonly tumbleAxis = new Vector3();
  private readonly anchorAt = new Vector3();
  private readonly ride: RideFrame;
  private readonly frame: BodyFrame;
  private readonly scarfBody: ScarfBody;
  /** Where a low hand is brushing the snow, and 0..1 how firmly. */
  readonly skim = { point: new Vector3(), amount: 0 };

  constructor(body: RiderBody, rider: RiderState) {
    this.body = body;
    this.pose = new RiderPose(body);
    const eye = new Vector3();
    this.ride = { rider, gradient: this.gradient, clearance: 0, falling: false, progress: 0, title: false, eye };
    this.frame = { dt: 0, wind: BREEZE, mood: "calm", eye };
    this.root.rotation.order = "YXZ";
    const board = createBoard(body.board);
    board.scale.setScalar(body.build.boardScale);
    this.pose.lean.add(board);
    this.root.add(this.pose.lean);
    this.scarves = body.scarf.tails.map(({ style, anchor }) => ({ scarf: new Scarf(style), anchor }));
    this.scarfBody = { centre: new Vector3(), radius: body.scarf.radius, floorHeight: 0, slopeX: 0, slopeZ: 0 };
  }

  /** Cloth lives in world space, so the scene holds it beside the rider rather than under them. */
  get objects(): Object3D[] {
    return [this.root, ...this.scarves.map(({ scarf }) => scarf.mesh)];
  }

  react(event: WorldEvent): void {
    this.acting.react(event);
  }

  greet(): void {
    this.acting.play("wave");
  }

  /** `flow` 0..1 is how well the ride is going, which shows in the length of the scarf. `eye` is where the camera is. */
  update(terrain: Terrain, flow: number, eye: Vector3, dt: number, title: boolean): void {
    const { ride } = this;
    const { rider } = ride;
    ride.falling = rider.wipeoutSeconds > 0;
    ride.progress = 1 - rider.wipeoutSeconds / RIDER.wipeoutSeconds;
    ride.clearance = rider.y - terrain.height(rider.x, rider.z);
    ride.title = title;
    ride.eye.copy(eye);
    this.placeRoot(terrain, dt);
    this.acting.update(this.freedom(), this.idling(title), dt);
    this.pose.update(ride, this.acting, dt);
    this.falling = ride.falling;
    this.root.updateMatrixWorld(true);
    this.pose.lean.localToWorld(this.skim.point.copy(this.pose.skim.point));
    this.skim.amount = this.pose.skim.amount;
    this.dressScarves(terrain, flow, dt);
    this.frame.dt = dt;
    this.frame.mood = this.mood();
    this.body.follow(this.frame);
  }

  private freedom(): number {
    const { rider, falling } = this.ride;
    if (falling || rider.airborne) return 0;
    const busy = Math.max(Math.abs(rider.edge) / BUSY_EDGE, rider.crouch * 2, rider.braking * 1.5);
    return Math.max(0, 1 - busy * busy);
  }

  private idling(title: boolean): "title" | "waiting" | null {
    const { rider, falling } = this.ride;
    if (title) return "title";
    return riderSpeed(rider) < WAITING_SPEED && !falling && !rider.airborne ? "waiting" : null;
  }

  private mood(): Mood {
    const { rider, falling, progress } = this.ride;
    if (falling) return progress < DIZZY_FROM ? "hurt" : "dizzy";
    const { kind, weight, elapsed } = this.acting;
    if (kind === "flinch" && weight > 0.2) return "startled";
    if (weight > 0.35) return kind === "wave" && elapsed > 0.7 && elapsed < 1.7 ? "cheeky" : "delighted";
    if (rider.airborne && rider.airTime > THRILL_SECONDS) return "thrilled";
    return rider.tuck > 0.5 || riderSpeed(rider) > FOCUS_SPEED ? "focused" : "calm";
  }

  private placeRoot(terrain: Terrain, dt: number): void {
    const { rider, falling, progress } = this.ride;
    const grounded = !rider.airborne;
    this.surface = grounded && !falling ? terrain.snow.sample(rider.x, rider.z, "displacement") - rider.sink : this.surface * Math.exp(-SURFACE_RESPONSE * dt);
    this.root.position.set(rider.x, rider.y + this.surface, rider.z);
    const gradient = terrain.gradient(rider.x, rider.z, this.gradient);
    let yaw = bodyYaw(rider);
    if (falling) {
      const heading = riderSpeed(rider) > RECOVERY_SPEED ? travelHeading(rider) : Math.atan2(-gradient.x, -gradient.z);
      yaw += normalizeAngle(heading - rider.heading) * Math.max(0, (progress - RECOVERY_START) / (1 - RECOVERY_START));
    }

    // Lie along the slope under the board; in the air, level out.
    const sinYaw = Math.sin(yaw);
    const cosYaw = Math.cos(yaw);
    const alongBoard = gradient.x * sinYaw + gradient.z * cosYaw;
    const acrossBoard = gradient.x * cosYaw - gradient.z * sinYaw;
    const pitch = grounded ? -Math.atan(alongBoard) : 0;
    const roll = grounded ? Math.atan(acrossBoard * Math.cos(pitch)) : 0;
    const blend = falling ? 1 : 1 - Math.exp(-TILT_RESPONSE * dt);
    this.pitch += (pitch - this.pitch) * blend;
    this.roll += (roll - this.roll) * blend;
    this.root.rotation.set(this.pitch, yaw, this.roll);

    if (falling && !this.falling) this.pose.startTumble(this.chooseTumbleAxis(yaw, pitch, roll), riderSpeed(rider));
  }

  /** Local +Y crossed with the slide tangent, not necessarily the nose of the board. */
  private chooseTumbleAxis(yaw: number, pitch: number, roll: number): Vector3 {
    const { rider } = this.ride;
    const slide = riderSpeed(rider) > RIDER.switchFlipSpeed ? travelHeading(rider) : rider.heading;
    const relative = slide - yaw;
    const rise = this.gradient.x * Math.sin(slide) + this.gradient.z * Math.cos(slide);
    const forward = Math.cos(relative) * Math.cos(pitch) - rise * Math.sin(pitch);
    const lateral = Math.sin(relative) / Math.cos(roll);
    return this.tumbleAxis.set(forward, 0, -lateral).normalize();
  }

  private dressScarves(terrain: Terrain, flow: number, dt: number): void {
    const { chest } = this.body.joints;
    const cloth = this.scarfBody;
    chest.localToWorld(cloth.centre.copy(this.body.scarf.centre));
    cloth.floorHeight = terrain.height(cloth.centre.x, cloth.centre.z);
    cloth.slopeX = this.gradient.x;
    cloth.slopeZ = this.gradient.z;
    for (const { scarf, anchor } of this.scarves) scarf.update(chest.localToWorld(this.anchorAt.copy(anchor)), cloth, flow, dt);
  }
}
