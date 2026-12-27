import { Float32BufferAttribute, InstancedBufferAttribute, InstancedBufferGeometry, Mesh, ShaderMaterial, Vector3, type Scene } from "three";
import { atmosphere, atmosphereGlsl } from "./atmosphere.ts";
import { motion } from "./motion.ts";
import { clearanceGlsl, keepDepthBlending, SHUTTER, solids } from "./spray.ts";

const FLAKES = 3200;
/** Flakes live in a box that wraps around the camera, so the same few thousand fill the whole sky. */
const BOX = new Vector3(46, 26, 46);
const FALL_SPEED = 1.4;
/** The box sits ahead of the camera, where the flakes can be seen. */
const AHEAD = 0.32;

const vertexShader = /* glsl */ `
  uniform vec3 uBox;
  uniform float uDensity;
  uniform float uTime;
  uniform vec3 uCameraVelocity;
  attribute vec4 flake;
  varying vec2 vCorner;
  varying float vAlpha;
  varying vec3 vWorldAt;
  varying vec2 vScreen;
  void main() {
    if (flake.w > uDensity) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      return;
    }
    float own = fract(flake.w * 91.7);
    vec3 velocity = vec3(0.7 * sin(uTime * 0.6 + own * 6.28), -${FALL_SPEED.toFixed(1)} * (0.7 + own * 0.7), 0.5 * cos(uTime * 0.4 + own * 9.0));
    vec3 drift = vec3(-cos(uTime * 0.6 + own * 6.28) * 1.1, velocity.y * uTime, sin(uTime * 0.4 + own * 9.0) * 1.2);
    vec3 ahead = -vec3(viewMatrix[0][2], 0.0, viewMatrix[2][2]) * uBox.x * ${AHEAD.toFixed(2)};
    vec3 corner = cameraPosition + ahead - uBox * 0.5;
    vec3 at = mod(flake.xyz * uBox + drift - corner, uBox) + corner;
    vec4 viewAt = viewMatrix * vec4(at, 1.0);
    float depth = -viewAt.z;
    // Moving past a flake draws it out into a line, which is what makes falling snow feel fast.
    vec2 streak = (viewMatrix * vec4(velocity - uCameraVelocity, 0.0)).xy * ${SHUTTER.toFixed(4)} * 1.6;
    vec2 along = length(streak) > 0.0001 ? normalize(streak) : vec2(1.0, 0.0);
    float size = 0.012 + 0.022 * own * own;
    float width = max(size, depth * 0.0017);
    viewAt.xy += along * position.x * (width + length(streak)) + vec2(-along.y, along.x) * position.y * width;
    vCorner = position.xy * 2.0;
    vWorldAt = at;
    vAlpha = min(1.0, size / width * 1.4) * smoothstep(0.6, 2.2, depth) * (1.0 - smoothstep(uBox.x * 0.55, uBox.x * 0.78, depth));
    gl_Position = projectionMatrix * viewAt;
    vScreen = gl_Position.xy / gl_Position.w * 0.5 + 0.5;
  }
`;

const fragmentShader = /* glsl */ `
  varying vec2 vCorner;
  varying float vAlpha;
  varying vec3 vWorldAt;
  ${atmosphereGlsl}
  ${clearanceGlsl}
  void main() {
    if (clearance(vWorldAt) < 0.0) discard;
    float body = 1.0 - smoothstep(0.2, 1.0, length(vCorner));
    float against = max(dot(normalize(vWorldAt - cameraPosition), uSunDirection), 0.0);
    vec3 color = uSkylight * 0.42 + uSunlight * (0.16 + 0.5 * pow(against, 4.0));
    gl_FragColor = vec4(color, body * vAlpha * 0.9);
  }
`;

export class Snowfall {
  private readonly density = { value: 0 };

  constructor(scene: Scene) {
    const flakes = new Float32Array(FLAKES * 4).map(() => Math.random());
    const geometry = new InstancedBufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.setAttribute("flake", new InstancedBufferAttribute(flakes, 4));
    geometry.instanceCount = FLAKES;
    const material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      ...keepDepthBlending,
      uniforms: { ...atmosphere, ...motion, ...solids, uBox: { value: BOX }, uDensity: this.density },
    });
    const flurry = new Mesh(geometry, material);
    flurry.frustumCulled = false;
    scene.add(flurry);
  }

  /** `density` 0..1 is the share of flakes shown. */
  setDensity(density: number): void {
    this.density.value = density;
  }
}
