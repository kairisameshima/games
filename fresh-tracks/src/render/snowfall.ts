import { AdditiveBlending, BufferGeometry, Color, Float32BufferAttribute, Points, ShaderMaterial, Vector3, type Scene } from "three";

const FLAKES = 5000;
/** Flakes live in a box that wraps around the camera, so the same few thousand fill the whole sky. */
const BOX = new Vector3(90, 50, 90);
const FALL_SPEED = 1.6;

const vertexShader = /* glsl */ `
  uniform vec3 origin;
  uniform vec3 box;
  uniform float time;
  uniform float pointScale;
  uniform float density;
  attribute vec4 flake;
  varying float vAlpha;
  void main() {
    // flake.xyz is a fixed spot in the box, flake.w a per-flake phase for size, sway and thinning.
    vec3 drift = vec3(sin(time * 0.7 + flake.w * 6.28) * 0.8, -time * FALL_SPEED * (0.7 + flake.w * 0.6), cos(time * 0.5 + flake.w * 4.0) * 0.6);
    vec3 world = mod(flake.xyz + drift - origin + box * 0.5, box) + origin - box * 0.5;
    vec4 viewPosition = modelViewMatrix * vec4(world, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    float depth = -viewPosition.z;
    gl_PointSize = pointScale * (0.6 + flake.w) / max(depth, 0.5);
    // Fade with distance and at the box edges so wrapping never pops.
    vAlpha = step(flake.w, density) * (1.0 - smoothstep(25.0, 45.0, depth)) * smoothstep(0.4, 2.0, depth);
  }
`.replace("FALL_SPEED", FALL_SPEED.toFixed(2));

const fragmentShader = /* glsl */ `
  uniform vec3 color;
  uniform float opacity;
  varying float vAlpha;
  void main() {
    float radius = length(gl_PointCoord - 0.5) * 2.0;
    float shape = 1.0 - smoothstep(0.2, 1.0, radius);
    gl_FragColor = vec4(color, shape * vAlpha * opacity);
  }
`;

export class Snowfall {
  private readonly material: ShaderMaterial;

  constructor(scene: Scene) {
    const flakes = new Float32Array(FLAKES * 4);
    for (let index = 0; index < FLAKES; index++) {
      flakes.set([Math.random() * BOX.x, Math.random() * BOX.y, Math.random() * BOX.z, Math.random()], index * 4);
    }
    const geometry = new BufferGeometry();
    // Points need a position attribute to draw; the shader places every flake from `flake`.
    geometry.setAttribute("position", new Float32BufferAttribute(new Float32Array(FLAKES * 3), 3));
    geometry.setAttribute("flake", new Float32BufferAttribute(flakes, 4));
    this.material = new ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      uniforms: {
        origin: { value: new Vector3() },
        box: { value: BOX },
        time: { value: 0 },
        pointScale: { value: 60 },
        density: { value: 0.5 },
        color: { value: new Color() },
        opacity: { value: 0.7 },
      },
    });
    const points = new Points(geometry, this.material);
    points.frustumCulled = false;
    points.renderOrder = 3;
    scene.add(points);
  }

  /** `density` 0..1 is the share of flakes shown. */
  update(time: number, cameraPosition: Vector3, color: Color, density: number, pixelHeight: number): void {
    const uniforms = this.material.uniforms;
    uniforms.time.value = time;
    (uniforms.origin.value as Vector3).copy(cameraPosition);
    (uniforms.color.value as Color).copy(color);
    uniforms.density.value = density;
    uniforms.pointScale.value = pixelHeight * 0.05;
  }
}
