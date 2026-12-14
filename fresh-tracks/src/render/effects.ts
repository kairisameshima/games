import {
  AdditiveBlending,
  BufferAttribute,
  Color,
  DynamicDrawUsage,
  Float32BufferAttribute,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  NormalBlending,
  ShaderMaterial,
  type Blending,
  type Fog,
  type Scene,
} from "three";
import type { Terrain } from "../sim/terrain.ts";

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

  update(dt: number, fog: Fog, terrain: Terrain): void {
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
      const progress = this.age[index] / this.life[index];
      // The crest turns back toward the cut as the plume falls. Ice glints fly ballistically.
      const curl = this.style === POWDER_STYLE ? Math.cos(Math.min(1, progress * 1.6) * Math.PI) : 1;
      this.center[base] += this.velocity[base] * dt * curl;
      this.center[base + 1] += this.velocity[base + 1] * dt;
      this.center[base + 2] += this.velocity[base + 2] * dt * curl;
      if (this.style === POWDER_STYLE && this.velocity[base + 1] < 0) {
        const x = this.center[base];
        const z = this.center[base + 2];
        const snow = terrain.height(x, z) + terrain.snow.sample(x, z, "displacement");
        if (this.center[base + 1] <= snow) {
          this.center[base + 1] = snow;
          this.velocity.fill(0, base, base + 3);
          this.age[index] = Math.max(this.age[index], this.life[index] * .82);
        }
      }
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
export const POWDER_STYLE: ParticleStyle = { capacity: 2600, blending: NormalBlending, softness: 0.1, drag: 1.6, lift: -8 };
/** Tiny glints of ice crystal caught in the light inside the spray. */
export const GLINT_STYLE: ParticleStyle = { capacity: 900, blending: AdditiveBlending, softness: 0.4, drag: 1.6, lift: -3 };
