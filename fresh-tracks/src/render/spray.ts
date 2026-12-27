import {
  AddEquation,
  CustomBlending,
  DynamicDrawUsage,
  Float32BufferAttribute,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  Mesh,
  OneFactor,
  OneMinusSrcAlphaFactor,
  ShaderMaterial,
  SrcAlphaFactor,
  ZeroFactor,
  type Scene,
  type Texture,
} from "three";
import { atmosphere, atmosphereGlsl } from "./atmosphere.ts";
import { motion } from "./motion.ts";

/** How long the pretend shutter stays open: fast grains draw as streaks this many seconds long. */
export const SHUTTER = 0.014;

/** Blends colour but leaves alpha alone, because alpha holds the distance of the solid surface behind. */
export const keepDepthBlending = {
  transparent: true,
  depthWrite: false,
  blending: CustomBlending,
  blendEquation: AddEquation,
  blendSrc: SrcAlphaFactor,
  blendDst: OneMinusSrcAlphaFactor,
  blendSrcAlpha: ZeroFactor,
  blendDstAlpha: OneFactor,
} as const;

/** Mist only adds up how much snow is in the way; it is lit afterwards, as one cloud. */
const pileUp = {
  transparent: true,
  depthTest: false,
  depthWrite: false,
  blending: CustomBlending,
  blendEquation: AddEquation,
  blendSrc: OneFactor,
  blendDst: OneFactor,
} as const;

/** The finished solid scene. Its alpha holds distance, which stands in for a depth buffer here. */
export const solids = { uSolids: { value: null as Texture | null } };

/** Needs `atmosphereGlsl`, and a vertex shader that sets `vScreen` to the position on screen, 0..1. */
export const clearanceGlsl = /* glsl */ `
  uniform sampler2D uSolids;
  varying vec2 vScreen;

  /** Metres from this point to the solid surface behind it; negative when that surface hides it. */
  float clearance(vec3 world) {
    return focusDistance(texture2D(uSolids, vScreen).a) - distance(cameraPosition, world);
  }
`;

/** Mist hangs and curls, grains fly like thrown sand, glints are ice catching the sun. */
export type SprayKind = "mist" | "grain" | "glint";

interface SprayStyle {
  capacity: number;
  drag: number;
  gravity: number;
  /** Metres that eddies push a particle sideways over its life. */
  eddy: number;
  additive: boolean;
}

const STYLES: Record<SprayKind, SprayStyle> = {
  mist: { capacity: 1600, drag: 2.4, gravity: 3.6, eddy: 0.7, additive: true },
  grain: { capacity: 3400, drag: 0.7, gravity: 9.2, eddy: 0.06, additive: false },
  glint: { capacity: 900, drag: 1.5, gravity: 2.4, eddy: 0.5, additive: true },
};

const FIELDS = 4;

const vertexShader = /* glsl */ `
  attribute vec4 birth;
  attribute vec4 launch;
  attribute vec4 shape;
  attribute vec4 ground;
  uniform float uDrag;
  uniform float uGravity;
  uniform float uEddy;
  uniform vec3 uCameraVelocity;
  varying vec2 vCorner;
  varying float vAge;
  varying float vAlpha;
  varying float vSeed;
  varying float vLift;
  varying vec3 vWorldAt;
  varying vec2 vTurn;
  varying vec2 vScreen;
  uniform float uTime;

  void main() {
    float seconds = uTime - birth.w;
    vAge = seconds / launch.w;
    if (vAge < 0.0 || vAge >= 1.0) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    // Closed-form flight under drag and gravity, so nothing has to be stepped on the CPU.
    float slowing = exp(-uDrag * seconds);
    float carried = (1.0 - slowing) / uDrag;
    float sinking = uGravity / uDrag;
    vec3 at = birth.xyz + launch.xyz * carried;
    at.y -= sinking * (seconds - carried);
    vec3 velocity = launch.xyz * slowing - vec3(0.0, sinking * (1.0 - slowing), 0.0);
    vSeed = shape.w;
    float swirl = vSeed * 40.0 + seconds * 2.6;
    at += vec3(sin(swirl), 0.45 * sin(swirl * 0.7 + 1.0), cos(swirl * 1.2)) * uEddy * vAge;

    float size = mix(shape.x, shape.y, sqrt(vAge));
    float floorHeight = birth.y + ground.x + dot(ground.yz, at.xz - birth.xz);
    at.y = max(at.y, floorHeight + size * 0.15);

    vec4 viewAt = viewMatrix * vec4(at, 1.0);
    vec3 streak = (viewMatrix * vec4(velocity - uCameraVelocity, 0.0)).xyz * ${SHUTTER.toFixed(4)};
    vec2 along = length(streak.xy) > 0.0001 ? normalize(streak.xy) : vec2(1.0, 0.0);
    #ifdef STREAKS
      // Distant grains would fall between pixels, so they widen and fade instead.
      float pixel = -viewAt.z * 0.0016;
      float width = max(size, pixel);
      vec2 offset = along * position.x * (width + length(streak.xy)) + vec2(-along.y, along.x) * position.y * width;
      vAlpha = shape.z * size / width;
      vTurn = vec2(1.0, 0.0);
    #else
      float turn = vSeed * 6.28 + (vSeed - 0.5) * seconds * 1.4;
      vTurn = vec2(cos(turn), sin(turn));
      vec2 offset = position.xy * size;
      // The same handful of snow gets thinner as it spreads: dense at the board, wisps further out.
      vAlpha = shape.z * pow(shape.x / size, 0.85);
    #endif
    viewAt.xy += offset;
    vCorner = position.xy * 2.0;
    vWorldAt = at + (vec4(offset, 0.0, 0.0) * viewMatrix).xyz;
    vLift = (vWorldAt.y - birth.y - ground.x - dot(ground.yz, vWorldAt.xz - birth.xz)) / size;
    vAlpha *= smoothstep(0.5, 2.4, -viewAt.z);
    gl_Position = projectionMatrix * viewAt;
    vScreen = gl_Position.xy / gl_Position.w * 0.5 + 0.5;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec2 vCorner;
  varying float vAge;
  varying float vAlpha;
  varying float vSeed;
  varying float vLift;
  varying vec3 vWorldAt;
  varying vec2 vTurn;
  ${atmosphereGlsl}
  ${clearanceGlsl}

  void main() {
    float radius = length(vCorner);
    float gap = clearance(vWorldAt);
    if (radius > 1.0 || gap < 0.0) discard;
    float against = max(dot(normalize(vWorldAt - cameraPosition), uSunDirection), 0.0);
    #ifdef GLINT
      // Phones round sin a little past -1, and have no value for a power of a negative number.
      float twinkle = pow(max(0.5 + 0.5 * sin(uTime * 31.0 + vSeed * 90.0), 0.0), 6.0);
      gl_FragColor = vec4(uSunlight * (0.5 + 2.5 * against) + uSkylight * 0.6, (1.0 - radius) * twinkle * vAlpha * (1.0 - vAge));
    #elif defined(STREAKS)
      float body = 1.0 - smoothstep(0.35, 1.0, radius);
      vec3 color = uSkylight * 0.36 + uSunlight * (0.2 + 0.5 * against * against);
      gl_FragColor = vec4(color, body * vAlpha * (1.0 - vAge * vAge));
    #else
      vec2 spun = vec2(vCorner.x * vTurn.x - vCorner.y * vTurn.y, vCorner.x * vTurn.y + vCorner.y * vTurn.x);
      vec2 cloud = spun * 0.19 + vec2(vSeed * 7.3, vSeed * 3.1);
      float lumps = texture2D(uNoise, cloud).r * 0.6 + texture2D(uNoise, cloud * 2.6 + 0.4).g * 0.4;
      // Edges erode as the puff ages, so it breaks into wisps rather than fading as a ball.
      float body = smoothstep(0.05, 0.95, 1.0 - radius * radius + (lumps - 0.5) * 2.2 - vAge * 0.6);
      body *= smoothstep(0.0, 0.55, vLift + 0.12) * smoothstep(0.0, 0.5, gap);
      float thickness = body * vAlpha * smoothstep(0.0, 0.06, vAge) * (1.0 - vAge);
      // Green carries distance, weighted by thickness, so the light pass can average it.
      gl_FragColor = vec4(thickness, thickness * distance(cameraPosition, vWorldAt), 0.0, 0.0);
    #endif
  }
`;

export interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  fromSize: number;
  toSize: number;
  alpha: number;
  /** Slope of the snow underneath, so the particle lands on the hill rather than sinking through it. */
  slopeX: number;
  slopeZ: number;
  /** Height of the snow relative to where the particle starts. */
  drop: number;
}

/** A ring of particles that only costs the CPU a write when one is born. */
export class SprayPool {
  private readonly capacity: number;
  private readonly data: Float32Array[] = [];
  private readonly attributes: InstancedBufferAttribute[] = [];
  private cursor = 0;
  private pending = 0;

  constructor(scene: Scene, kind: SprayKind) {
    const style = STYLES[kind];
    this.capacity = style.capacity;
    const geometry = new InstancedBufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.instanceCount = style.capacity;
    for (const name of ["birth", "launch", "shape", "ground"]) {
      const values = new Float32Array(style.capacity * FIELDS);
      const attribute = new InstancedBufferAttribute(values, FIELDS);
      attribute.setUsage(DynamicDrawUsage);
      this.data.push(values);
      this.attributes.push(attribute);
      geometry.setAttribute(name, attribute);
    }
    // A life of 1 and a birth in the far past marks every slot as already dead.
    for (let slot = 0; slot < style.capacity; slot++) {
      this.data[0][slot * FIELDS + 3] = -1e6;
      this.data[1][slot * FIELDS + 3] = 1;
    }
    const defines: Record<string, string> = {};
    if (kind !== "mist") defines.STREAKS = "";
    if (kind === "glint") defines.GLINT = "";
    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      defines,
      ...(kind === "mist" ? pileUp : keepDepthBlending),
      blendDst: style.additive ? OneFactor : OneMinusSrcAlphaFactor,
      uniforms: { ...atmosphere, ...motion, ...solids, uDrag: { value: style.drag }, uGravity: { value: style.gravity }, uEddy: { value: style.eddy } },
    });
    const sprites = new Mesh(geometry, material);
    sprites.frustumCulled = false;
    scene.add(sprites);
  }

  emit(particle: Particle): void {
    const at = this.cursor * FIELDS;
    const { x, y, z, vx, vy, vz, life, fromSize, toSize, alpha, slopeX, slopeZ, drop } = particle;
    this.data[0].set([x, y, z, atmosphere.uTime.value], at);
    this.data[1].set([vx, vy, vz, life], at);
    this.data[2].set([fromSize, toSize, alpha, Math.random()], at);
    this.data[3].set([drop, slopeX, slopeZ, 0], at);
    this.cursor = (this.cursor + 1) % this.capacity;
    this.pending = Math.min(this.capacity, this.pending + 1);
  }

  /** Uploads the particles born since the last call. */
  flush(): void {
    if (this.pending === 0) return;
    const first = this.cursor - this.pending;
    for (const attribute of this.attributes) {
      attribute.clearUpdateRanges();
      attribute.addUpdateRange(Math.max(0, first) * FIELDS, (this.cursor - Math.max(0, first)) * FIELDS);
      if (first < 0) attribute.addUpdateRange((first + this.capacity) * FIELDS, -first * FIELDS);
      attribute.needsUpdate = true;
    }
    this.pending = 0;
  }
}
