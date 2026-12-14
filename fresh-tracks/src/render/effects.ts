import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  DynamicDrawUsage,
  Float32BufferAttribute,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  MeshBasicMaterial,
  NormalBlending,
  ShaderMaterial,
  type Blending,
  type Fog,
  type Scene,
} from "three";
import type { Terrain } from "../sim/terrain.ts";

const TRAIL_SEGMENTS = 7000;
/** Height of the groove above the snow, enough to clear the 2 m terrain triangles' sag. */
const TRAIL_LIFT = 0.06;
/** Shortest stretch of board travel that lays a new trail segment, metres. */
const TRAIL_STEP = 0.35;
const TRAIL_BREAK_DISTANCE = 6;

/**
 * The groove the board cuts, as one ring buffer of quads draped on the slope. Each segment
 * starts where the last ended, so the trail never gaps; the oldest snow is overwritten.
 */
export class CarveTrail {
  readonly material: MeshBasicMaterial;
  private readonly positions = new Float32Array(TRAIL_SEGMENTS * 4 * 3);
  private readonly colors = new Float32Array(TRAIL_SEGMENTS * 4 * 4);
  private readonly geometry = new BufferGeometry();
  private readonly positionAttribute: BufferAttribute;
  private readonly colorAttribute: BufferAttribute;
  private active = false;
  private lastX = 0;
  private lastZ = 0;
  private readonly lastLeft = [0, 0, 0];
  private readonly lastRight = [0, 0, 0];
  private lastAlpha = 0;
  private nextSegment = 0;
  private dirtyFrom = Infinity;
  private dirtyTo = -1;

  constructor(scene: Scene) {
    const indices = new Uint32Array(TRAIL_SEGMENTS * 6);
    const edges = new Uint8Array(TRAIL_SEGMENTS * 4);
    for (let segment = 0; segment < TRAIL_SEGMENTS; segment++) {
      const vertex = segment * 4;
      edges[vertex + 1] = edges[vertex + 3] = 1;
      // 0/1 are the previous left/right, 2/3 the new ones; this order faces up.
      indices.set([vertex, vertex + 1, vertex + 2, vertex + 1, vertex + 3, vertex + 2], segment * 6);
    }
    this.positionAttribute = new BufferAttribute(this.positions, 3).setUsage(DynamicDrawUsage);
    this.colorAttribute = new BufferAttribute(this.colors, 4).setUsage(DynamicDrawUsage);
    this.geometry.setAttribute("position", this.positionAttribute);
    this.geometry.setAttribute("color", this.colorAttribute);
    this.geometry.setAttribute("edge", new BufferAttribute(edges, 1));
    this.geometry.setIndex(new BufferAttribute(indices, 1));
    this.material = new MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    // Shade the cut and its raised powder lip across the ribbon, without adding more triangles.
    this.material.onBeforeCompile = (shader) => {
      shader.vertexShader = `attribute float edge; varying float vEdge;\n${shader.vertexShader}`
        .replace("#include <begin_vertex>", "#include <begin_vertex>\nvEdge = edge;");
      shader.fragmentShader = `varying float vEdge;\n${shader.fragmentShader}`
        .replace("#include <color_fragment>", `#include <color_fragment>
          float side = abs(vEdge * 2.0 - 1.0);
          float bank = smoothstep(.60, .80, side);
          diffuseColor.rgb *= mix(.68 + .46 * vEdge, 2.1, bank);
          diffuseColor.a *= (.55 + .4 * side) * (1.0 - smoothstep(.80, 1.0, side));`);
    };
    const mesh = new Mesh(this.geometry, this.material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 1;
    scene.add(mesh);
  }

  /** Lifts the board off the snow: the next `track` starts a fresh groove. */
  lift(): void {
    this.active = false;
  }

  track(x: number, z: number, halfWidth: number, alpha: number, terrain: Terrain): void {
    if (!this.active) {
      this.active = true;
      this.lastX = x;
      this.lastZ = z;
      this.lastAlpha = 0;
      this.edgePoints(x, z, 0, 1, 0, terrain);
      return;
    }
    const dx = x - this.lastX;
    const dz = z - this.lastZ;
    const length = Math.hypot(dx, dz);
    if (length < TRAIL_STEP) return;
    if (length > TRAIL_BREAK_DISTANCE) {
      this.active = false;
      return;
    }
    const segment = this.nextSegment;
    const base = segment * 12;
    this.positions.set(this.lastLeft, base);
    this.positions.set(this.lastRight, base + 3);
    this.edgePoints(x, z, dx / length, dz / length, halfWidth, terrain);
    this.positions.set(this.lastLeft, base + 6);
    this.positions.set(this.lastRight, base + 9);
    const startAlpha = this.lastAlpha;
    this.colors.set([1, 1, 1, startAlpha, 1, 1, 1, startAlpha, 1, 1, 1, alpha, 1, 1, 1, alpha], segment * 16);
    this.dirtyFrom = Math.min(this.dirtyFrom, segment);
    this.dirtyTo = Math.max(this.dirtyTo, segment);
    this.nextSegment = (segment + 1) % TRAIL_SEGMENTS;
    this.lastX = x;
    this.lastZ = z;
    this.lastAlpha = alpha;
  }

  /** Uploads only the segments written since the last flush. */
  flush(): void {
    if (this.dirtyTo < 0) return;
    const count = this.dirtyTo - this.dirtyFrom + 1;
    this.positionAttribute.clearUpdateRanges();
    this.positionAttribute.addUpdateRange(this.dirtyFrom * 12, count * 12);
    this.positionAttribute.needsUpdate = true;
    this.colorAttribute.clearUpdateRanges();
    this.colorAttribute.addUpdateRange(this.dirtyFrom * 16, count * 16);
    this.colorAttribute.needsUpdate = true;
    this.dirtyFrom = Infinity;
    this.dirtyTo = -1;
  }

  private edgePoints(x: number, z: number, directionX: number, directionZ: number, halfWidth: number, terrain: Terrain): void {
    // Left of travel is (dirZ, -dirX) in these axes.
    const leftX = x + directionZ * halfWidth;
    const leftZ = z - directionX * halfWidth;
    const rightX = x - directionZ * halfWidth;
    const rightZ = z + directionX * halfWidth;
    this.lastLeft[0] = leftX;
    this.lastLeft[1] = terrain.height(leftX, leftZ) + TRAIL_LIFT;
    this.lastLeft[2] = leftZ;
    this.lastRight[0] = rightX;
    this.lastRight[1] = terrain.height(rightX, rightZ) + TRAIL_LIFT;
    this.lastRight[2] = rightZ;
  }
}

const particleVertexShader = /* glsl */ `
  attribute vec3 center;
  attribute float size;
  attribute float alpha;
  varying float vAlpha;
  varying float vDepth;
  varying vec2 vCorner;
  void main() {
    // Camera-facing quad: offset the corner in view space so every sprite faces the camera.
    vec4 viewPosition = modelViewMatrix * vec4(center, 1.0);
    viewPosition.xy += position.xy * size;
    vCorner = position.xy * 2.0;
    vAlpha = alpha;
    vDepth = -viewPosition.z;
    gl_Position = projectionMatrix * viewPosition;
  }
`;

const particleFragmentShader = /* glsl */ `
  uniform vec3 color;
  uniform vec3 fogColor;
  uniform float fogNear;
  uniform float fogFar;
  uniform float softness;
  varying float vAlpha;
  varying float vDepth;
  varying vec2 vCorner;
  void main() {
    float radius = length(vCorner);
    float shape = 1.0 - smoothstep(softness, 1.0, radius);
    float fog = smoothstep(fogNear, fogFar, vDepth);
    float nearFade = smoothstep(0.8, 3.5, vDepth);
    gl_FragColor = vec4(mix(color, fogColor, fog), shape * vAlpha * nearFade * (1.0 - fog * 0.6));
  }
`;

export interface ParticleStyle {
  capacity: number;
  blending: Blending;
  /** Edge softness of each sprite, 0 = soft all the way, near 1 = hard dot. */
  softness: number;
  /** Velocity decay per second. */
  drag: number;
  /** Upward acceleration; negative falls. */
  lift: number;
}

/** Billboard sprites that age, drift, grow and fade; dead ones are swapped out to keep the live set packed. */
export class ParticlePool {
  readonly color = new Color();
  private readonly style: ParticleStyle;
  private readonly material: ShaderMaterial;
  private readonly geometry = new InstancedBufferGeometry();
  private readonly center: Float32Array;
  private readonly size: Float32Array;
  private readonly alpha: Float32Array;
  private readonly velocity: Float32Array;
  private readonly age: Float32Array;
  private readonly life: Float32Array;
  private readonly startSize: Float32Array;
  private readonly endSize: Float32Array;
  private readonly startAlpha: Float32Array;
  private alive = 0;

  constructor(scene: Scene, style: ParticleStyle) {
    this.style = style;
    const capacity = style.capacity;
    this.center = new Float32Array(capacity * 3);
    this.size = new Float32Array(capacity);
    this.alpha = new Float32Array(capacity);
    this.velocity = new Float32Array(capacity * 3);
    this.age = new Float32Array(capacity);
    this.life = new Float32Array(capacity);
    this.startSize = new Float32Array(capacity);
    this.endSize = new Float32Array(capacity);
    this.startAlpha = new Float32Array(capacity);
    this.geometry.setAttribute("position", new Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    this.geometry.setIndex([0, 1, 2, 0, 2, 3]);
    this.geometry.setAttribute("center", new InstancedBufferAttribute(this.center, 3).setUsage(DynamicDrawUsage));
    this.geometry.setAttribute("size", new InstancedBufferAttribute(this.size, 1).setUsage(DynamicDrawUsage));
    this.geometry.setAttribute("alpha", new InstancedBufferAttribute(this.alpha, 1).setUsage(DynamicDrawUsage));
    this.material = new ShaderMaterial({
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: style.blending,
      uniforms: {
        color: { value: this.color },
        fogColor: { value: new Color() },
        fogNear: { value: 0 },
        fogFar: { value: 1 },
        softness: { value: style.softness },
      },
    });
    const sprites = new Mesh(this.geometry, this.material);
    sprites.frustumCulled = false;
    sprites.renderOrder = 2;
    scene.add(sprites);
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, fromSize: number, toSize: number, alpha: number): void {
    const capacity = this.style.capacity;
    // When full, recycle a random live particle rather than dropping the new one.
    const slot = this.alive < capacity ? this.alive++ : Math.floor(Math.random() * capacity);
    this.center[slot * 3] = x;
    this.center[slot * 3 + 1] = y;
    this.center[slot * 3 + 2] = z;
    this.velocity[slot * 3] = vx;
    this.velocity[slot * 3 + 1] = vy;
    this.velocity[slot * 3 + 2] = vz;
    this.age[slot] = 0;
    this.life[slot] = life;
    this.startSize[slot] = fromSize;
    this.endSize[slot] = toSize;
    this.startAlpha[slot] = alpha;
    this.size[slot] = fromSize;
    this.alpha[slot] = 0;
  }

  update(dt: number, fog: Fog): void {
    const decay = Math.exp(-this.style.drag * dt);
    let index = 0;
    while (index < this.alive) {
      this.age[index] += dt;
      if (this.age[index] >= this.life[index]) {
        this.moveParticle(this.alive - 1, index);
        this.alive--;
        continue;
      }
      const base = index * 3;
      this.velocity[base] *= decay;
      this.velocity[base + 1] = this.velocity[base + 1] * decay + this.style.lift * dt;
      this.velocity[base + 2] *= decay;
      this.center[base] += this.velocity[base] * dt;
      this.center[base + 1] += this.velocity[base + 1] * dt;
      this.center[base + 2] += this.velocity[base + 2] * dt;
      const progress = this.age[index] / this.life[index];
      this.size[index] = this.startSize[index] + (this.endSize[index] - this.startSize[index]) * Math.sqrt(progress);
      this.alpha[index] = this.startAlpha[index] * Math.min(1, progress * 12) * (1 - progress) ** 1.4;
      index++;
    }
    this.geometry.instanceCount = this.alive;
    for (const name of ["center", "size", "alpha"]) {
      const attribute = this.geometry.getAttribute(name) as BufferAttribute;
      attribute.clearUpdateRanges();
      attribute.addUpdateRange(0, this.alive * attribute.itemSize);
      attribute.needsUpdate = true;
    }
    const uniforms = this.material.uniforms;
    (uniforms.fogColor.value as Color).copy(fog.color);
    uniforms.fogNear.value = fog.near;
    uniforms.fogFar.value = fog.far;
  }

  private moveParticle(from: number, to: number): void {
    for (let axis = 0; axis < 3; axis++) {
      this.center[to * 3 + axis] = this.center[from * 3 + axis];
      this.velocity[to * 3 + axis] = this.velocity[from * 3 + axis];
    }
    this.age[to] = this.age[from];
    this.life[to] = this.life[from];
    this.startSize[to] = this.startSize[from];
    this.endSize[to] = this.endSize[from];
    this.startAlpha[to] = this.startAlpha[from];
    this.size[to] = this.size[from];
    this.alpha[to] = this.alpha[from];
  }
}

/** Soft clumps of powder that burst up, hang, and fall back. */
export const POWDER_STYLE: ParticleStyle = { capacity: 2600, blending: NormalBlending, softness: 0.1, drag: 2.2, lift: -5 };
/** Tiny glints of ice crystal caught in the light inside the spray. */
export const GLINT_STYLE: ParticleStyle = { capacity: 900, blending: AdditiveBlending, softness: 0.4, drag: 1.6, lift: -3 };
