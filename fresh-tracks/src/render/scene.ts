import {
  ACESFilmicToneMapping,
  BackSide,
  BufferGeometry,
  Color,
  DirectionalLight,
  DoubleSide,
  Float32BufferAttribute,
  Fog,
  HemisphereLight,
  Mesh,
  PCFShadowMap,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { FXAAPass } from "three/addons/postprocessing/FXAAPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { latticeValue } from "../sim/noise.ts";
import type { Palette } from "./palette.ts";

const SKY_RADIUS = 1800;
/** Low and ahead down the hill, so the rider carves toward the sun and shadows stretch back uphill. */
const SUN_DIRECTION = new Vector3(0.075, 0.18, 1).normalize();
const SUN_DISTANCE = 160;
const SHADOW_HALF_SIZE = 60;
const SHADOW_MAP_SIZE = 2048;
const FOG_NEAR = 45;
const FOG_FAR = 410;
const SUMMITS = 24;
const SPURS = 18;
const RIDGE_ROWS = 5;
/** Ridges sit this far below the camera so their feet hide under the horizon haze. */
const RIDGE_DROP = 70;

const skyVertexShader = /* glsl */ `
  varying vec3 vDirection;
  void main() {
    vDirection = normalize(position);
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_Position = clip.xyww;
  }
`;

const skyFragmentShader = /* glsl */ `
  uniform vec3 topColor;
  uniform vec3 horizonColor;
  uniform vec3 fogColor;
  uniform vec3 sunColor;
  uniform vec3 sunDirection;
  varying vec3 vDirection;

  float hash(vec2 cell) {
    vec3 p = fract(cell.xyx * vec3(.1031, .1030, .0973));
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  float noise(vec2 uv) {
    vec2 cell = floor(uv);
    vec2 t = smoothstep(0.0, 1.0, fract(uv));
    return mix(mix(hash(cell), hash(cell + vec2(1,0)), t.x),
               mix(hash(cell + vec2(0,1)), hash(cell + vec2(1,1)), t.x), t.y);
  }

  void main() {
    vec3 direction = normalize(vDirection);
    float height = direction.y;
    vec3 color = mix(horizonColor, topColor, smoothstep(0.05, 0.36, height));
    color = mix(fogColor, color, smoothstep(-0.12, 0.09, height));

    float night = 1.0 - smoothstep(0.05, 0.32, horizonColor.r);
    if (height > 0.0) {
      vec2 sky = direction.xz / (height + 0.12);
      float clouds = noise(sky * 2.4) * .7 + noise(sky * 6.0) * .3;
      float veil = smoothstep(.53, .76, clouds) * smoothstep(.04, .24, height);
      color = mix(color, mix(sunColor, fogColor, .32), veil * mix(.48, .035, night));
      if (night > 0.0) {
        vec2 stars = 130.0 * direction.xz / (1.0 + height);
        float spark = 1.0 - smoothstep(.015, .115, length(fract(stars) - .5));
        color += sunColor * night * spark * smoothstep(.91, 1.0, hash(floor(stars)));
      }
    }

    float toSun = max(dot(direction, sunDirection), 0.0);
    vec3 halo = mix(vec3(1.0, .45, .15), vec3(.25, .44, 1.0), night);
    color += halo * (pow(toSun, 18.0) * .3 + pow(toSun, 210.0) * .45);
    color = mix(color, sunColor * 3.4, smoothstep(.9976, .9978, toSun));
    gl_FragColor = vec4(color, 1.0);
  }
`;

const ridgeVertexShader = /* glsl */ `
  varying vec3 vFace;
  varying float vHeight;
  void main() {
    vFace = normal;
    vHeight = position.y;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ridgeFragmentShader = /* glsl */ `
  uniform vec3 rock;
  uniform vec3 snow;
  uniform vec3 haze;
  uniform float snowLine;
  varying vec3 vFace;
  varying float vHeight;
  void main() {
    float light = smoothstep(-.6, .8, -vFace.x + .18 * vFace.y);
    float cap = smoothstep(-12.0, 12.0, vHeight - snowLine + 210.0 * (vFace.y - .6));
    vec3 stone = rock * (.55 + light * .75);
    vec3 ice = mix(rock, snow, .23 + .77 * light);
    vec3 face = mix(stone, ice, cap);
    gl_FragColor = vec4(mix(haze, face, smoothstep(-260.0, snowLine, vHeight)), 1.0);
  }
`;

/** Closed skirts of triangular spurs descend toward the valley, fading into the same mist as the run. */
function createRidge(radius: number, minHeight: number, maxHeight: number, seed: number): Mesh<BufferGeometry, ShaderMaterial> {
  const positions: number[] = [];
  const indices: number[] = [];
  for (let summit = 0; summit < SUMMITS; summit++) {
    const angle = (summit + latticeValue(summit, 0, seed) * .65) * Math.PI * 2 / SUMMITS;
    const peak = minHeight + (maxHeight - minHeight) * latticeValue(summit, 1, seed);
    const centerX = Math.cos(angle) * radius;
    const centerZ = Math.sin(angle) * radius;
    const lean = (latticeValue(summit, 2, seed) - .5) * radius * .32;
    const apex = positions.length / 3;
    positions.push(centerX, peak, centerZ);
    for (let row = 1; row <= RIDGE_ROWS; row++) {
      const t = row / RIDGE_ROWS;
      const ring = positions.length / 3;
      for (let spur = 0; spur < SPURS; spur++) {
        const direction = spur * Math.PI * 2 / SPURS + angle;
        const length = .27 + .32 * latticeValue(summit, spur, seed + 1);
        const roughness = latticeValue(spur, row, seed + summit) - .5;
        const depth = radius * t * length + roughness * 70;
        const height = peak * (1 - t) - RIDGE_DROP * 5 * t + roughness * 105;
        // Offset the summit from its apron, breaking up the regular silhouette of a cone.
        positions.push(
          centerX + Math.cos(direction) * depth - Math.sin(angle) * lean * t,
          height,
          centerZ + Math.sin(direction) * depth + Math.cos(angle) * lean * t,
        );
        const vertex = ring + spur;
        const next = ring + (spur + 1) % SPURS;
        if (row === 1) indices.push(apex, next, vertex);
        else indices.push(vertex - SPURS, next, vertex, vertex - SPURS, next - SPURS, next);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  const faces = geometry.toNonIndexed();
  faces.computeVertexNormals();
  return new Mesh(faces, new ShaderMaterial({
    vertexShader: ridgeVertexShader,
    fragmentShader: ridgeFragmentShader,
    side: DoubleSide,
    uniforms: {
      rock: { value: new Color() },
      snow: { value: new Color() },
      haze: { value: new Color() },
      snowLine: { value: minHeight + (maxHeight - minHeight) * .34 },
    },
  }));
}

export class Stage {
  readonly renderer: WebGLRenderer;
  readonly scene = new Scene();
  readonly camera = new PerspectiveCamera(58, 1, 0.1, 2600);
  readonly fog = new Fog(0xffffff, FOG_NEAR, FOG_FAR);
  private readonly composer: EffectComposer;
  private readonly bloom: UnrealBloomPass;
  private readonly sky: Mesh<SphereGeometry, ShaderMaterial>;
  private readonly nearRidge = createRidge(1050, -5, 195, 29);
  private readonly farRidge = createRidge(1500, 100, 375, 17);
  private readonly hemisphere: HemisphereLight;
  private readonly sun: DirectionalLight;

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ canvas, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;
    this.scene.fog = this.fog;

    this.sky = new Mesh(
      new SphereGeometry(SKY_RADIUS, 48, 24),
      new ShaderMaterial({
        vertexShader: skyVertexShader,
        fragmentShader: skyFragmentShader,
        side: BackSide,
        depthWrite: false,
        uniforms: {
          topColor: { value: new Color() },
          horizonColor: { value: new Color() },
          fogColor: { value: new Color() },
          sunColor: { value: new Color() },
          sunDirection: { value: SUN_DIRECTION },
        },
      }),
    );
    this.sky.renderOrder = -2;
    this.scene.add(this.sky);

    this.scene.add(this.farRidge, this.nearRidge);

    this.hemisphere = new HemisphereLight(0xffffff, 0xffffff, 1.3);
    this.scene.add(this.hemisphere);
    this.sun = new DirectionalLight(0xffffff, 2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(SHADOW_MAP_SIZE, SHADOW_MAP_SIZE);
    const shadowCamera = this.sun.shadow.camera;
    shadowCamera.left = -SHADOW_HALF_SIZE;
    shadowCamera.right = SHADOW_HALF_SIZE;
    shadowCamera.top = SHADOW_HALF_SIZE;
    shadowCamera.bottom = -SHADOW_HALF_SIZE;
    shadowCamera.near = 1;
    shadowCamera.far = SUN_DISTANCE * 2.5;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.09;
    this.scene.add(this.sun, this.sun.target);

    this.composer = new EffectComposer(this.renderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bloom = new UnrealBloomPass(new Vector2(256, 256), 0.25, 0.6, 0.94);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    // The composer draws offscreen, where canvas MSAA doesn't apply. FXAA expects sRGB input.
    if (this.renderer.getPixelRatio() < 2) this.composer.addPass(new FXAAPass());
    this.resize();
  }

  resize(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.renderer.setSize(width, height, false);
    this.composer.setPixelRatio(this.renderer.getPixelRatio());
    this.composer.setSize(width, height);
    this.bloom.resolution.set(width / 2, height / 2);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  applyPalette(palette: Palette): void {
    const uniforms = this.sky.material.uniforms;
    (uniforms.topColor.value as Color).copy(palette.skyTop);
    (uniforms.horizonColor.value as Color).copy(palette.skyHorizon);
    (uniforms.fogColor.value as Color).copy(palette.fog);
    (uniforms.sunColor.value as Color).copy(palette.sun);
    this.fog.color.copy(palette.fog);
    const near = this.nearRidge.material.uniforms;
    const far = this.farRidge.material.uniforms;
    near.rock.value = palette.mountainNear;
    far.rock.value = palette.mountainFar;
    near.snow.value = far.snow.value = palette.ambient;
    near.haze.value = far.haze.value = palette.fog;
    this.hemisphere.color.copy(palette.ambient);
    this.hemisphere.groundColor.copy(palette.shade);
    this.hemisphere.intensity = palette.ambientIntensity;
    this.sun.color.copy(palette.sunlight);
    this.sun.intensity = palette.sunIntensity;
  }

  /** Keeps the sky, ridges and the shadow-casting sun centred on the rider so the mountain never ends. */
  follow(x: number, y: number, z: number): void {
    const camera = this.camera.position;
    this.sky.position.copy(camera);
    this.nearRidge.position.set(camera.x, camera.y - RIDGE_DROP, camera.z);
    this.farRidge.position.set(camera.x, camera.y - RIDGE_DROP, camera.z);
    this.sun.target.position.set(x, y, z);
    this.sun.position.set(x + SUN_DIRECTION.x * SUN_DISTANCE, y + SUN_DIRECTION.y * SUN_DISTANCE + 40, z + SUN_DIRECTION.z * SUN_DISTANCE);
  }

  render(): void {
    this.composer.render();
  }
}
