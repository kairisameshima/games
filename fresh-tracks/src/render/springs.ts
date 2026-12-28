import { Object3D, Quaternion, Vector3 } from "three";

/** Longest step a spring takes at once: stiffer or slower and it would ring instead of settling. */
const SPRING_STEP = 1 / 120;

/** A value that is pulled toward its target and carries a little past it, the way a body does. */
export class Spring {
  value = 0;
  speed = 0;
  private readonly rate: number;
  private readonly damping: number;

  /** `rate` is how fast it answers, radians a second. `damping` of 1 settles without overshoot. */
  constructor(rate: number, damping: number) {
    this.rate = rate;
    this.damping = damping;
  }

  step(target: number, dt: number): number {
    const steps = Math.ceil(dt / SPRING_STEP);
    const step = dt / Math.max(1, steps);
    for (let count = 0; count < steps; count++) {
      this.speed += ((target - this.value) * this.rate - this.speed * 2 * this.damping) * this.rate * step;
      this.value += this.speed * step;
    }
    return this.value;
  }
}

/** From here on, radians, the short way round is no better than any other, so an arm goes round the front. */
const NEARLY_OPPOSITE = 2.2;

const wanted = new Vector3();
const axis = new Vector3();
const forward = new Vector3();

/**
 * An arm swinging from its shoulder. Hands travel in arcs, and direction and reach settle separately, so a hand on its
 * way from one side of the body to the other passes round the shoulder and never through it.
 */
export class ArmSwing {
  /** Where the hand is. */
  readonly hand = new Vector3();
  private readonly direction: Vector3;
  private readonly turning = new Vector3();
  private readonly length: Spring;
  private readonly shortest: number;
  private readonly rate: number;
  private readonly damping: number;

  constructor(rate: number, damping: number, start: Vector3, arm: number) {
    this.rate = rate;
    this.damping = damping;
    this.direction = start.clone().normalize();
    this.length = new Spring(rate, 0.9);
    this.length.value = arm * 0.7;
    this.shortest = arm * 0.4;
  }

  /** Throws the hand, m/s. */
  push(velocity: Vector3): void {
    this.turning.addScaledVector(axis.crossVectors(this.direction, velocity), 1 / this.length.value);
  }

  /** `front` is the way the chest faces. */
  step(goal: Vector3, shoulder: Vector3, front: Vector3, dt: number): Vector3 {
    wanted.copy(goal).sub(shoulder);
    const reach = Math.max(this.shortest, this.length.step(wanted.length(), dt));
    wanted.normalize();
    const { direction, turning } = this;
    const steps = Math.ceil(dt / SPRING_STEP);
    const step = dt / Math.max(1, steps);
    for (let count = 0; count < steps; count++) {
      axis.crossVectors(direction, wanted);
      const angle = Math.atan2(axis.length(), direction.dot(wanted));
      const lost = Math.min(1, Math.max(0, (angle - NEARLY_OPPOSITE) / (Math.PI - NEARLY_OPPOSITE)));
      axis.addScaledVector(forward.crossVectors(direction, front), lost).normalize();
      turning.multiplyScalar(Math.max(0, 1 - 2 * this.damping * this.rate * step)).addScaledVector(axis, angle * this.rate * this.rate * step);
      const turned = turning.length() * step;
      if (turned > 1e-6) direction.applyAxisAngle(axis.copy(turning).normalize(), turned);
    }
    return this.hand.copy(direction.normalize()).multiplyScalar(reach).add(shoulder);
  }
}

/** Something a chain may not pass through, fixed to a joint. */
export interface Bumper {
  joint: Object3D;
  offset: Vector3;
  radius: number;
  /** Where it is now, in the world. */
  centre: Vector3;
}

export interface ChainStyle {
  /** Pull back toward the modelled shape, 1/s². */
  stiffness: number;
  /** How many times stiffer the root is than the tip, as where a band holds hair to the head. */
  rootHold: number;
  /** How quickly its own swinging dies away, 1/s. */
  damping: number;
  /** How strongly moving air carries it, 1/s. */
  air: number;
  gravity: number;
  /** Half the thickness, so its surface rather than its middle stays outside the body. */
  radius: number;
}

const CHAIN_STEP = 1 / 120;
const MAX_CHAIN_STEPS = 6;
/** Further than this in one frame is a respawn, so the chain starts again from rest. */
const CHAIN_TELEPORT = 2;
/** Sideways push from the air shed off a chain, 1/s of the air's speed over it. */
const FLUTTER = 0.2;
const ALONG = new Vector3(0, 1, 0);

interface Link {
  bone: Object3D;
  length: number;
  stiffness: number;
  /** How the bone sat on its parent when it was modelled. */
  rest: Quaternion;
  point: Vector3;
  previous: Vector3;
}

const rested = new Quaternion();
const parentTurn = new Quaternion();
const swing = new Quaternion();
const heading = new Vector3();
const velocity = new Vector3();
const anchor = new Vector3();
const start = new Vector3();
const from = new Vector3();
const straight = new Vector3();

/** Hair, ears and straps: a string of bones that trails behind whatever carries it. */
export class Chain {
  private readonly links: Link[];
  private readonly style: ChainStyle;
  private readonly root = new Vector3();
  private readonly phase: number;
  private started = false;
  private time = 0;

  /** Each bone points down its +y, and `tip` is the length of the last one. */
  constructor(bones: readonly Object3D[], tip: number, style: ChainStyle, phase = 0) {
    this.style = style;
    this.phase = phase;
    this.links = bones.map((bone, index) => {
      const fromTip = bones.length > 1 ? 1 - index / (bones.length - 1) : 0;
      return {
        bone,
        length: index + 1 < bones.length ? bones[index + 1].position.length() : tip,
        stiffness: style.stiffness * (1 + (style.rootHold - 1) * fromTip * fromTip),
        rest: bone.quaternion.clone(),
        point: new Vector3(),
        previous: new Vector3(),
      };
    });
  }

  /** Turns the shape it returns to, for a part that is posed as well as loose. */
  poseRest(turn: Quaternion): void {
    this.links[0].rest.copy(turn);
  }

  /** `wind` is the air's own motion. The bones' parents must already be in place. */
  update(wind: Vector3, bumpers: readonly Bumper[], dt: number): void {
    const first = this.links[0].bone;
    first.parent!.updateWorldMatrix(true, false);
    anchor.copy(first.position).applyMatrix4(first.parent!.matrixWorld);
    if (!this.started || anchor.distanceTo(this.root) > CHAIN_TELEPORT) this.lay(anchor);
    const steps = Math.min(MAX_CHAIN_STEPS, Math.max(1, Math.round(dt / CHAIN_STEP)));
    const step = dt / steps;
    start.copy(this.root);
    if (step > 0) for (let count = 1; count <= steps; count++) this.swing(from.lerpVectors(start, anchor, count / steps), wind, bumpers, step);
    this.root.copy(anchor);
    this.pose();
  }

  private lay(at: Vector3): void {
    this.started = true;
    this.root.copy(at);
    from.copy(at);
    this.links[0].bone.parent!.getWorldQuaternion(rested);
    for (const link of this.links) {
      rested.multiply(link.rest);
      link.point.copy(ALONG).applyQuaternion(rested).multiplyScalar(link.length).add(from);
      link.previous.copy(link.point);
      from.copy(link.point);
    }
  }

  private swing(root: Vector3, wind: Vector3, bumpers: readonly Bumper[], step: number): void {
    const { damping, air, gravity, radius } = this.style;
    this.time += step;
    this.links[0].bone.parent!.getWorldQuaternion(rested);
    let before = root;
    this.links.forEach((link, index) => {
      rested.multiply(link.rest);
      const point = link.point;
      velocity.copy(point).sub(link.previous).divideScalar(step);
      const rush = velocity.distanceTo(wind);
      velocity.addScaledVector(heading.copy(wind).sub(velocity), air * step);
      // The rider's own motion is not swinging, so only movement against the joint before is damped.
      velocity.addScaledVector(heading.copy(velocity).sub(straight.copy(root).sub(this.root).divideScalar(step)), -Math.min(1, damping * step));
      velocity.y -= gravity * step;
      velocity.addScaledVector(straight.copy(ALONG).applyQuaternion(rested).multiplyScalar(link.length).add(before).sub(point), link.stiffness * step);
      const shed = rush * FLUTTER * step;
      velocity.x += Math.sin(this.time * 9 + this.phase - index * 0.9) * shed;
      velocity.y += Math.cos(this.time * 7.3 + this.phase * 1.7 - index * 0.8) * shed * 0.6;
      link.previous.copy(point);
      point.addScaledVector(velocity, step);
      for (const bumper of bumpers) {
        const away = heading.copy(point).sub(bumper.centre);
        const gap = away.length();
        const reach = bumper.radius + radius;
        if (gap < reach) point.addScaledVector(away, reach / Math.max(1e-4, gap) - 1);
      }
      point.sub(before).setLength(link.length).add(before);
      // The next bone's rest shape follows the way this one is really pointing.
      swing.setFromUnitVectors(heading.copy(ALONG).applyQuaternion(rested), straight.copy(point).sub(before).normalize());
      rested.premultiply(swing);
      before = point;
    });
    this.root.copy(root);
  }

  private pose(): void {
    let before = this.root;
    this.links[0].bone.parent!.getWorldQuaternion(parentTurn);
    for (const link of this.links) {
      rested.copy(parentTurn).multiply(link.rest);
      swing.setFromUnitVectors(heading.copy(ALONG).applyQuaternion(rested), straight.copy(link.point).sub(before).normalize());
      rested.premultiply(swing);
      link.bone.quaternion.copy(parentTurn.invert().multiply(rested));
      parentTurn.copy(rested);
      before = link.point;
    }
  }
}
