import { BufferAttribute, BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Mesh, Vector3 } from "three";
import { SurfaceMaterial } from "./surfaceMaterial.ts";

const STEP = 1 / 120;
const MAX_STEPS = 8;
const RELAXATIONS = 7;
const GRAVITY = 4.2;
/** Cloth is nearly all sail: moving air wins over its own weight above walking pace. */
const AIR_DRAG = 5.2;
const FLUTTER = 0.46;
/** A steady breeze across the run, or the scarf would stream straight at the camera and hide itself. */
export const BREEZE = new Vector3(-3.6, 1.7, 0.6);
/** Distance between links at no flow and at full flow: the scarf grows as the ride comes together. */
const SHORT_SPACING = 0.062;
const LONG_SPACING = 0.15;
const GROWTH_RESPONSE = 1.6;
/** Share of its width a short scarf has. At full width it would be as broad as it is long. */
const SHORT_WIDTH = 0.62;
/** Further than this in one frame is a respawn, so the cloth is laid out afresh instead of whipping across. */
const TELEPORT = 3;

export interface ScarfStyle {
  links: number;
  width: number;
  /** Phase, so two tails do not move as one. */
  phase: number;
  color: Color;
  stripe: Color;
}

/** What the cloth must stay outside of. */
export interface ScarfBody {
  centre: Vector3;
  radius: number;
  /** Snow height at a point near the rider. */
  floorHeight: number;
  slopeX: number;
  slopeZ: number;
}

/** A ribbon of linked points pulled by gravity and the wind of its own motion. */
export class Scarf {
  readonly mesh: Mesh<BufferGeometry, SurfaceMaterial>;
  private readonly style: ScarfStyle;
  private readonly points: Vector3[];
  private readonly previous: Vector3[];
  private readonly positions: Float32Array;
  private pending = 0;
  private time = 0;
  private spacing = SHORT_SPACING;
  private readonly velocity = new Vector3();
  private readonly offset = new Vector3();
  private readonly tangent = new Vector3();
  private readonly across = new Vector3();
  private readonly lift = new Vector3();

  constructor(style: ScarfStyle) {
    this.style = style;
    this.points = Array.from({ length: style.links }, () => new Vector3());
    this.previous = Array.from({ length: style.links }, () => new Vector3());
    this.positions = new Float32Array(style.links * 2 * 3);
    const colors = new Float32Array(style.links * 2 * 3);
    const indices: number[] = [];
    for (let link = 0; link < style.links; link++) {
      const striped = link === style.links - 2 || link === style.links - 4;
      const color = striped ? style.stripe : style.color;
      color.toArray(colors, link * 6);
      color.toArray(colors, link * 6 + 3);
      if (link > 0) indices.push(link * 2 - 2, link * 2 - 1, link * 2, link * 2 - 1, link * 2 + 1, link * 2);
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(this.positions, 3).setUsage(DynamicDrawUsage));
    geometry.setAttribute("color", new BufferAttribute(colors, 3));
    geometry.setIndex(indices);
    const material = new SurfaceMaterial({ wrap: 0.5, through: 0.7, rim: 0.35, fill: 1 });
    material.side = DoubleSide;
    this.mesh = new Mesh(geometry, material);
    this.mesh.castShadow = true;
    this.mesh.frustumCulled = false;
  }

  /** `flow` 0..1 sets how long the cloth is. */
  update(anchor: Vector3, body: ScarfBody, flow: number, dt: number): void {
    this.spacing += (SHORT_SPACING + (LONG_SPACING - SHORT_SPACING) * flow - this.spacing) * (1 - Math.exp(-GROWTH_RESPONSE * dt));
    if (this.points[0].distanceTo(anchor) > TELEPORT) this.lay(anchor);
    // The anchor moves smoothly through the substeps, or the cloth would jerk once a frame.
    const steps = Math.min(MAX_STEPS, Math.floor((this.pending + dt) / STEP));
    this.pending = Math.min(STEP, this.pending + dt - steps * STEP);
    const from = this.offset.copy(this.points[0]).clone();
    for (let step = 1; step <= steps; step++) {
      this.time += STEP;
      this.points[0].lerpVectors(from, anchor, step / steps);
      this.move();
      this.constrain(body);
    }
    this.points[0].copy(anchor);
    this.writeRibbon(anchor);
  }

  private lay(anchor: Vector3): void {
    this.points.forEach((point, link) => {
      point.copy(anchor).y -= link * this.spacing;
      this.previous[link].copy(point);
    });
  }

  private move(): void {
    for (let link = 1; link < this.points.length; link++) {
      const point = this.points[link];
      const last = this.previous[link];
      const velocity = this.velocity.copy(point).sub(last).divideScalar(STEP);
      const speed = velocity.length();
      const share = link / this.points.length;
      const wave = this.time * (7 + speed * 0.75) - link * 0.95 + this.style.phase;
      last.copy(point);
      velocity.lerp(BREEZE, AIR_DRAG * STEP);
      velocity.y -= GRAVITY * STEP;
      // Air sheds off alternate sides of the ribbon, so it snakes harder the faster it is dragged.
      const push = FLUTTER * share * speed * STEP * 5;
      velocity.x += Math.sin(wave) * push;
      velocity.y += Math.sin(wave * 0.8 + 1.7) * push * 0.8;
      velocity.z += Math.cos(wave * 0.9) * push * 0.4;
      point.addScaledVector(velocity, STEP);
    }
  }

  private constrain(body: ScarfBody): void {
    for (let pass = 0; pass < RELAXATIONS; pass++) {
      for (let link = 1; link < this.points.length; link++) {
        const before = this.points[link - 1];
        const point = this.points[link];
        const gap = this.offset.copy(point).sub(before);
        const stretch = 1 - this.spacing / Math.max(1e-5, gap.length());
        // The first point is tied to the neck, so its neighbour makes the whole correction.
        if (link === 1) point.addScaledVector(gap, -stretch);
        else {
          before.addScaledVector(gap, stretch * 0.5);
          point.addScaledVector(gap, -stretch * 0.5);
        }
      }
    }
    for (let link = 2; link < this.points.length; link++) {
      const point = this.points[link];
      const out = this.offset.copy(point).sub(body.centre);
      const distance = out.length();
      if (distance < body.radius) point.addScaledVector(out, body.radius / Math.max(1e-4, distance) - 1);
      const floor = body.floorHeight + (point.x - body.centre.x) * body.slopeX + (point.z - body.centre.z) * body.slopeZ;
      point.y = Math.max(point.y, floor + 0.03);
    }
  }

  /** The ribbon twists from flat at the neck to on edge at the tip, so some of its face shows from any side. */
  private writeRibbon(anchor: Vector3): void {
    this.mesh.position.copy(anchor);
    const last = this.points.length - 1;
    const grown = (this.spacing - SHORT_SPACING) / (LONG_SPACING - SHORT_SPACING);
    const width = this.style.width * (SHORT_WIDTH + (1 - SHORT_WIDTH) * grown);
    for (let link = 0; link <= last; link++) {
      this.tangent.copy(this.points[Math.min(last, link + 1)]).sub(this.points[Math.max(0, link - 1)]).normalize();
      this.across.set(this.tangent.z, 0, -this.tangent.x);
      if (this.across.lengthSq() < 1e-4) this.across.set(1, 0, 0);
      this.across.normalize();
      this.lift.crossVectors(this.tangent, this.across);
      const twist = 0.5 + (link / last) * 0.7 + 0.45 * Math.sin(this.time * 5 - link * 0.6 + this.style.phase);
      const half = (width / 2) * (link === 0 ? 0.6 : 1);
      const reach = this.offset.copy(this.across).multiplyScalar(Math.cos(twist) * half).addScaledVector(this.lift, Math.sin(twist) * half);
      const point = this.points[link];
      const x = point.x - anchor.x;
      const y = point.y - anchor.y;
      const z = point.z - anchor.z;
      this.positions.set([x - reach.x, y - reach.y, z - reach.z, x + reach.x, y + reach.y, z + reach.z], link * 6);
    }
    this.mesh.geometry.getAttribute("position").needsUpdate = true;
    this.mesh.geometry.computeVertexNormals();
  }
}
