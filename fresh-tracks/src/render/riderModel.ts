import {
  BoxGeometry,
  CapsuleGeometry,
  CylinderGeometry,
  Group,
  Matrix4,
  Mesh,
  Vector3,
  MeshStandardMaterial,
  SphereGeometry,
  type BufferGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { bodyYaw, normalizeAngle, RIDER, riderSpeed, travelHeading, type RiderState } from "../sim/rider.ts";
import type { SlopeGradient, Terrain } from "../sim/terrain.ts";

// Model space: the board runs along z (nose at +z) and the rider stands sideways facing +x,
// the toe side, which is the rider's left when the board points down the hill.

const MAX_LEAN = 0.6;
const CROUCH_DROP = 0.22;
const TILT_RESPONSE = 10;
const POSE_RESPONSE = 9;
const TUMBLE_TURNS = 2;
const TUMBLE_CENTER = .82;
const RECOVERY_START = .72;
const RECOVERY_SPEED = 1.5;
const BOARD_LENGTH = 1.62;
const BOOT_OFFSET = 0.29;
const INK = "#12233f";
const NAVY = "#283d65";
const JACKET = "#ff9b19";
const CORAL = "#ff4936";
const MINT = "#2bf5de";
const CREAM = "#fff5da";
const HIP_HEIGHT = 0.78;
const BOOT_HEIGHT = 0.19;

interface Leg {
  thigh: Mesh;
  knee: Mesh;
  shin: Mesh;
}

function part(geometry: BufferGeometry, color: string, x: number, y: number, z: number): Mesh<BufferGeometry, MeshStandardMaterial> {
  // Preserve the warm jacket and beanie against the backlight and blue night shadows.
  const warm = color === CORAL || color === JACKET;
  const mesh = new Mesh(geometry, new MeshStandardMaterial({
    color, roughness: .74, flatShading: true, emissive: warm ? color : 0, emissiveIntensity: warm ? .22 : 1,
  }));
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  return mesh;
}

function deck(): Mesh {
  const geometry = new BoxGeometry(.32, .045, BOARD_LENGTH, 1, 1, 28);
  const positions = geometry.getAttribute("position");
  for (let vertex = 0; vertex < positions.count; vertex++) {
    const end = Math.abs(positions.getZ(vertex)) / (BOARD_LENGTH / 2);
    const tip = Math.max(0, (end - .7) / .3);
    positions.setY(vertex, positions.getY(vertex) + .125 * tip * tip);
    positions.setX(vertex, positions.getX(vertex) * (.9 + .22 * end * end - .62 * tip ** 5));
  }
  return part(geometry, MINT, 0, .03, 0);
}

function poseLeg(leg: Leg, crouch: number): void {
  // Both boots stay bound to the board. The knees move forward as the hips come down.
  const rise = (HIP_HEIGHT - BOOT_HEIGHT - crouch * CROUCH_DROP) / 2;
  const bend = .13 + crouch * .11;
  const angle = Math.atan2(bend, rise);
  const length = Math.hypot(bend, rise);
  leg.shin.scale.y = leg.thigh.scale.y = length;
  leg.knee.position.set(bend, BOOT_HEIGHT + rise, leg.knee.position.z);
  leg.shin.position.set(bend / 2, BOOT_HEIGHT + rise / 2, leg.shin.position.z);
  leg.thigh.position.set(bend / 2, BOOT_HEIGHT + rise * 1.5, leg.thigh.position.z);
  leg.shin.rotation.z = -angle;
  leg.thigh.rotation.z = angle;
}

function approach(current: number, target: number, rate: number, dt: number): number {
  return current + (target - current) * (1 - Math.exp(-rate * dt));
}

export class RiderModel {
  readonly root = new Group();
  /** Rolls onto the edge; pivots at the board so the whole rider leans into the turn. */
  private readonly lean = new Group();
  /** The hips and upper body drop together during a crouch. */
  private readonly body = new Group();
  private readonly legs: Leg[] = [];
  private readonly leftArm: Group;
  private readonly rightArm: Group;
  private readonly scarf = new Group();
  private readonly head = new Group();
  private flutter = 0;
  private readonly gradient: SlopeGradient = { x: 0, z: 0 };
  private pitch = 0;
  private roll = 0;
  private crouch = 0;
  private readonly tumbleAxis = new Vector3();
  private readonly inverseRoot = new Matrix4();
  private readonly local = new Matrix4();
  private readonly parts: Mesh[] = [];
  private falling = false;

  constructor() {
    this.lean.add(deck());
    for (const side of [-1, 1]) {
      const z = side * BOOT_OFFSET;
      const binding = part(new BoxGeometry(.285, .065, .205), CORAL, 0, .08, z);
      const boot = part(new RoundedBoxGeometry(.33, .16, .2, 1, .045), INK, .03, .16, z);
      const strap = part(new BoxGeometry(.055, .13, .205), CREAM, .08, .18, z);
      const stripe = part(new BoxGeometry(.32, .052, .085), NAVY, 0, .032, side * .51);
      const shin = part(new CapsuleGeometry(.115, .87, 3, 8), NAVY, 0, 0, z);
      const thigh = part(new CapsuleGeometry(.13, .93, 3, 8), NAVY, 0, 0, z);
      const knee = part(new SphereGeometry(.119, 10, 8), NAVY, 0, 0, z * .94);
      shin.rotation.x = -.13 * side;
      thigh.rotation.x = -.42 * side;
      thigh.position.z *= .73;
      this.legs.push({ shin, knee, thigh });
      this.lean.add(binding, boot, strap, stripe, shin, knee, thigh);
    }

    const jacket = part(new RoundedBoxGeometry(.39, .59, .52, 2, .12), JACKET, 0, 1.05, 0);
    const shoulders = part(new RoundedBoxGeometry(.41, .245, .56, 2, .105), CORAL, .01, 1.235, 0);
    const hem = part(new RoundedBoxGeometry(.38, .115, .50, 1, .045), INK, 0, .8, 0);
    const pack = part(new RoundedBoxGeometry(.19, .42, .34, 2, .07), NAVY, -.22, 1.1, 0);
    const pocket = part(new RoundedBoxGeometry(.08, .18, .28, 1, .035), MINT, -.31, 1.05, 0);
    const collar = part(new CylinderGeometry(.23, .21, .135, 12), MINT, .04, 1.375, 0);

    this.head.position.set(.055, 1.555, 0);
    const mask = part(new SphereGeometry(.196, 14, 10), INK, 0, 0, 0);
    const hat = part(new SphereGeometry(.205, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), CORAL, -.01, .097, 0);
    const brim = part(new CylinderGeometry(.216, .216, .085, 14), JACKET, -.01, .11, 0);
    const pom = part(new SphereGeometry(.083, 10, 8), CREAM, -.06, .295, 0);
    const band = part(new CylinderGeometry(.205, .205, .066, 14), CREAM, 0, .009, 0);
    const frame = part(new RoundedBoxGeometry(.16, .17, .39, 2, .067), INK, .137, .008, 0);
    const lens = part(new RoundedBoxGeometry(.115, .125, .361, 2, .051), "#24acde", .175, .008, 0);
    lens.material.emissive.set("#1073a2");
    lens.material.roughness = .17;
    this.head.add(mask, hat, brim, pom, band, frame, lens);

    this.scarf.position.set(-.1, 1.38, -.115);
    const ribbon = new BoxGeometry(.034, .105, .71, 1, 1, 12).translate(0, 0, -.355);
    const fabric = ribbon.getAttribute("position");
    for (let vertex = 0; vertex < fabric.count; vertex++) {
      const z = fabric.getZ(vertex);
      fabric.setY(vertex, fabric.getY(vertex) + .055 * Math.sin(z * 10));
    }
    this.scarf.add(part(ribbon, MINT, 0, 0, 0));
    this.leftArm = this.createArm(.265);
    this.rightArm = this.createArm(-.265);
    this.body.add(jacket, hem, shoulders, pack, pocket, collar, this.head, this.scarf, this.leftArm, this.rightArm);
    this.lean.add(this.body);
    this.root.add(this.lean);
    this.lean.traverse((part) => {
      if (part instanceof Mesh) this.parts.push(part);
    });
  }

  update(rider: RiderState, terrain: Terrain, dt: number, title: boolean): void {
    const onSnow = !rider.airborne && rider.wipeoutSeconds <= 0;
    const surface = onSnow ? terrain.snow.sample(rider.x, rider.z, "displacement") - rider.sink : 0;
    this.root.position.set(rider.x, rider.y + surface, rider.z);
    const falling = rider.wipeoutSeconds > 0;
    const progress = 1 - rider.wipeoutSeconds / RIDER.wipeoutSeconds;
    const recovery = Math.max(0, (progress - RECOVERY_START) / (1 - RECOVERY_START));
    const gradient = terrain.gradient(rider.x, rider.z, this.gradient);
    let yaw = bodyYaw(rider);
    if (falling) {
      const heading = riderSpeed(rider) > RECOVERY_SPEED ? travelHeading(rider) : Math.atan2(-gradient.x, -gradient.z);
      yaw += normalizeAngle(heading - rider.heading) * recovery;
    }
    this.root.rotation.order = "YXZ";
    this.root.rotation.y = yaw;

    // Lie along the slope under the board; in the air, level out.
    const sinYaw = Math.sin(yaw);
    const cosYaw = Math.cos(yaw);
    const alongBoard = gradient.x * sinYaw + gradient.z * cosYaw;
    const acrossBoard = gradient.x * cosYaw - gradient.z * sinYaw;
    const grounded = !rider.airborne;
    const pitch = grounded ? -Math.atan(alongBoard) : 0;
    const roll = grounded ? Math.atan(acrossBoard * Math.cos(pitch)) : 0;
    this.pitch = falling ? pitch : approach(this.pitch, pitch, TILT_RESPONSE, dt);
    this.roll = falling ? roll : approach(this.roll, roll, TILT_RESPONSE, dt);
    this.root.rotation.x = this.pitch;
    this.root.rotation.z = this.roll;

    // Riding switch puts the edges on the other side of the body.
    const edgeLean = rider.edge * MAX_LEAN * (rider.ridingSwitch ? -1 : 1);
    const slashLean = rider.braking * 0.35 * rider.brakeSide * (rider.ridingSwitch ? 1 : -1);
    const stance = rider.ridingSwitch ? -1 : 1;
    if (falling && !this.falling) {
      // Local +Y crossed with the slide tangent, not necessarily the nose of the board.
      const slide = riderSpeed(rider) > RIDER.switchFlipSpeed ? travelHeading(rider) : rider.heading;
      const relative = slide - yaw;
      const rise = gradient.x * Math.sin(slide) + gradient.z * Math.cos(slide);
      const forward = Math.cos(relative) * Math.cos(pitch) - rise * Math.sin(pitch);
      const lateral = Math.sin(relative) / Math.cos(roll);
      this.tumbleAxis.set(forward, 0, -lateral).normalize();
    }
    this.falling = falling;

    const airTuck = rider.airborne && rider.airTime > 0.25 ? 0.75 : 0;
    const targetCrouch = Math.max(rider.crouch, airTuck, rider.tuck * 0.8, Math.abs(rider.edge) * 0.35, rider.braking * 0.5);
    this.crouch = approach(this.crouch, targetCrouch, POSE_RESPONSE, dt);
    this.body.position.y = -this.crouch * CROUCH_DROP;
    this.body.position.z = onSnow ? -.2 * stance * rider.setback : 0;
    this.body.rotation.y = approach(this.body.rotation.y, -.47 * stance - .15 * rider.edge, POSE_RESPONSE, dt);
    const glance = title ? .25 + .2 * Math.sin(this.flutter * .14) : -.63 + .25 * rider.edge;
    this.head.rotation.y = approach(this.head.rotation.y, stance * glance, POSE_RESPONSE, dt);
    for (const leg of this.legs) poseLeg(leg, this.crouch);

    const balance = .84 - rider.tuck * .65;
    this.leftArm.rotation.x = -balance + rider.edge * .35;
    this.rightArm.rotation.x = balance + rider.edge * .35;
    this.leftArm.rotation.z = airTuck > 0 ? 1.1 : .25;
    this.rightArm.rotation.z = .25 + rider.tuck * .6;
    this.flutter += dt * (5 + Math.hypot(rider.vx, rider.vz) * .35);
    this.scarf.position.z = approach(this.scarf.position.z, -.115 * stance, POSE_RESPONSE, dt);
    const wind = riderSpeed(rider) > RIDER.switchFlipSpeed ? travelHeading(rider) : rider.heading;
    const scarfYaw = wind - yaw - this.body.rotation.y + .48 * stance + .2 * Math.sin(this.flutter);
    this.scarf.rotation.order = "YXZ";
    this.scarf.rotation.y = scarfYaw;
    this.scarf.rotation.x = .1 * Math.sin(this.flutter * 1.4) - .12;

    if (falling) this.tumble(progress);
    else {
      this.lean.position.set(0, 0, 0);
      this.lean.rotation.set(-stance * Math.atan(rider.noseLift / (BOARD_LENGTH / 2)), 0, edgeLean + slashLean);
    }
  }

  private tumble(progress: number): void {
    const phase = progress * (2 - progress);
    this.lean.quaternion.setFromAxisAngle(this.tumbleAxis, phase * TUMBLE_TURNS * Math.PI * 2);
    this.lean.position.set(0, -TUMBLE_CENTER, 0).applyQuaternion(this.lean.quaternion);
    this.lean.position.y = 0;

    // Support the lowest point of the current pose on the snow, even when inverted.
    this.lean.updateWorldMatrix(true, true);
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

  private createArm(z: number): Group {
    const shoulder = new Group();
    shoulder.position.set(0, 1.235, z);
    shoulder.add(
      part(new CapsuleGeometry(.107, .34, 3, 8), JACKET, 0, -.19, 0),
      part(new CapsuleGeometry(.114, .08, 3, 8), CORAL, 0, -.05, 0),
      part(new CylinderGeometry(.11, .102, .075, 8), CREAM, 0, -.34, 0),
      part(new CapsuleGeometry(.089, .09, 3, 8), INK, .02, -.475, 0),
    );
    return shoulder;
  }
}
