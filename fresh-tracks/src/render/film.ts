import {
  HalfFloatType,
  LinearFilter,
  ShaderMaterial,
  Vector2,
  Vector3,
  WebGLRenderTarget,
  type IUniform,
  type Object3D,
  type PerspectiveCamera,
  type Scene,
  type Texture,
  type WebGLRenderer,
} from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";
import { atmosphere } from "./atmosphere.ts";
import { fullScreenVertex } from "./bakedNoise.ts";
import { solids } from "./spray.ts";

/** Each level is half the size of the one before; the last spreads light over most of the frame. */
const BLOOM_LEVELS = 6;
const BLOOM_SHARE = 0.085;
/** How much of each wider level survives into the narrower one above it. */
const BLOOM_SPREAD = 0.68;
/** Sun shafts read the scene at this level: cheap, and already soft. */
const SHAFT_LEVEL = 1;
/** Mist is soft and piles up hundreds of layers deep, so it is drawn this much smaller than the frame. */
const MIST_SHRINK = 2;

export interface FilmLook {
  exposure: number;
  /** 0..1 blur on everything far away, for menus. */
  defocus: number;
  /** 0..1 streaking toward the frame's edges at speed. */
  rush: number;
  /** 0..1 darkening behind the title, applied before tone mapping so the sun still burns through it. */
  shade: number;
}

/** What hangs in the air. It is drawn after the solid scene, so it can thin out where it meets it. */
export interface Airborne {
  /** Drawn as thickness, then lit as one cloud. */
  readonly mist: Scene;
  /** Drawn sharp, over the lit mist. */
  readonly grains: Scene;
}

/**
 * Lights the piled-up mist. Walking toward the sun through its thickness is what gives the cloud a form:
 * rims facing the light burn, the heart of it falls into the sky's own colour.
 */
const lightMistFragment = /* glsl */ `
  uniform sampler2D uSolids;
  uniform sampler2D uMist;
  uniform vec3 uSunView;
  uniform vec3 uSunDirection;
  /** Half the width and height of the view, one metre from the camera. */
  uniform vec2 uLens;
  uniform vec3 uSunlight;
  uniform vec3 uSkylight;
  varying vec2 vUv;

  float jitter(vec2 pixel) {
    return fract(52.9829189 * fract(dot(pixel, vec2(0.06711056, 0.00583715))));
  }

  void main() {
    vec4 scene = texture2D(uSolids, vUv);
    vec2 mist = texture2D(uMist, vUv).rg;
    if (mist.r < 0.002) {
      gl_FragColor = scene;
      return;
    }
    const int STEPS = 6;
    vec2 metre = 1.0 / (2.0 * uLens * (mist.g / mist.r));
    vec3 ray = normalize(vec3((vUv * 2.0 - 1.0) * uLens, -1.0));
    float against = dot(ray, uSunView);
    // Only the part of the sun's direction that lies across the picture can be walked in the buffer.
    vec2 stride = (uSunView.xy - ray.xy * against) * metre * 1.5 / float(STEPS);
    vec2 at = vUv + stride * jitter(gl_FragCoord.xy);
    float crossed = 0.0;
    for (int i = 0; i < STEPS; i++) {
      crossed += texture2D(uMist, at).r;
      at += stride;
    }
    float forward = max(against, 0.0);
    float sunlit = exp(-crossed / float(STEPS) * 0.34 - mist.r * forward * 0.14);
    float open = exp(-texture2D(uMist, vUv + vec2(0.0, 0.35) * metre).r * 0.35);
    // A high sun or moon also lights the side facing the camera. Without that, night mist looks like smoke.
    vec3 light = uSkylight * (0.17 + 0.25 * open) + uSunlight * (0.03 + 0.34 * uSunDirection.y + sunlit * (0.15 + 0.6 * pow(forward, 5.0)));
    gl_FragColor = vec4(mix(light, scene.rgb, exp(-mist.r)), scene.a);
  }
`;

const downsampleFragment = /* glsl */ `
  uniform sampler2D uSource;
  uniform vec2 uTexel;
  /** 1 on the first level only, which reads the scene itself. */
  uniform float uTame;
  varying vec2 vUv;
  /** Tests the bits, because a compiler may assume that a float is always a number. */
  bool broken(vec4 color) {
    return any(equal(floatBitsToUint(color) & 0x7f800000u, uvec4(0x7f800000u)));
  }
  vec4 tap(vec2 offset) {
    vec4 color = texture2D(uSource, vUv + offset * uTexel);
    if (uTame < 0.5) return color;
    // One infinite or undefined pixel would spread through every level and black out the whole frame.
    if (broken(color)) return vec4(0.0);
    // One flickering glint would otherwise pulse across the whole bloom.
    return color / (1.0 + max(color.r, max(color.g, color.b)));
  }
  void main() {
    vec4 sum = tap(vec2(0.0)) * 4.0 + tap(vec2(-1.0)) + tap(vec2(1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0));
    sum /= 8.0;
    gl_FragColor = sum / mix(1.0, max(1.0 - max(sum.r, max(sum.g, sum.b)), 0.04), uTame);
  }
`;

const upsampleFragment = /* glsl */ `
  uniform sampler2D uSource;
  uniform vec2 uTexel;
  varying vec2 vUv;
  void main() {
    vec2 near = uTexel * 0.5;
    vec4 sum = texture2D(uSource, vUv + vec2(-uTexel.x, 0.0)) + texture2D(uSource, vUv + vec2(uTexel.x, 0.0));
    sum += texture2D(uSource, vUv + vec2(0.0, -uTexel.y)) + texture2D(uSource, vUv + vec2(0.0, uTexel.y));
    sum += 2.0 * (texture2D(uSource, vUv + vec2(-near.x, near.y)) + texture2D(uSource, vUv + near));
    sum += 2.0 * (texture2D(uSource, vUv + vec2(near.x, -near.y)) + texture2D(uSource, vUv - near));
    gl_FragColor = vec4(sum.rgb / 12.0, ${BLOOM_SPREAD.toFixed(2)});
  }
`;

/** Smears open sky around the sun away from it. Land has alpha below 1, so ridges and trees cut the shafts. */
const shaftFragment = /* glsl */ `
  uniform sampler2D uSource;
  uniform vec2 uSun;
  uniform float uAspect;
  varying vec2 vUv;
  float jitter(vec2 pixel) {
    return fract(52.9829189 * fract(dot(pixel, vec2(0.06711056, 0.00583715))));
  }
  void main() {
    const int STEPS = 22;
    vec2 stride = (uSun - vUv) * 0.86 / float(STEPS);
    vec2 at = vUv + stride * jitter(gl_FragCoord.xy);
    vec3 sum = vec3(0.0);
    float weight = 1.0;
    for (int i = 0; i < STEPS; i++) {
      vec4 here = texture2D(uSource, clamp(at, 0.0, 1.0));
      float near = 1.0 - smoothstep(0.0, 0.42, length((at - uSun) * vec2(uAspect, 1.0)));
      sum += min(here.rgb, vec3(6.0)) * smoothstep(0.975, 1.0, here.a) * near * near * weight;
      at += stride;
      weight *= 0.955;
    }
    gl_FragColor = vec4(sum / float(STEPS), 1.0);
  }
`;

/** Gathers a disc of samples, ignoring sharp foreground so the rider never smears into the view. */
const defocusFragment = /* glsl */ `
  uniform sampler2D uSource;
  uniform vec2 uTexel;
  uniform float uAmount;
  varying vec2 vUv;
  float blurAt(float depth) {
    return smoothstep(0.16, 0.62, depth);
  }
  void main() {
    vec4 here = texture2D(uSource, vUv);
    float radius = blurAt(here.a) * uAmount * 9.0;
    vec3 sum = here.rgb;
    float total = 1.0;
    for (int i = 1; i < 30; i++) {
      float angle = float(i) * 2.39996323;
      vec2 offset = vec2(cos(angle), sin(angle)) * sqrt(float(i) / 30.0) * radius;
      vec4 tap = texture2D(uSource, vUv + offset * uTexel);
      float weight = blurAt(tap.a) + 0.001;
      sum += min(tap.rgb, vec3(12.0)) * weight;
      total += weight;
    }
    gl_FragColor = vec4(sum / total, blurAt(here.a));
  }
`;

const compositeFragment = /* glsl */ `
  uniform sampler2D uScene;
  uniform sampler2D uBloom;
  uniform sampler2D uShafts;
  uniform sampler2D uDefocused;
  uniform vec2 uSun;
  uniform vec3 uShadowTint;
  uniform vec3 uShaftTint;
  uniform float uExposure;
  uniform float uDefocus;
  uniform float uRush;
  uniform float uShade;
  uniform float uClock;
  uniform float uAspect;
  varying vec2 vUv;

  float hash(vec2 p) {
    vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }

  // Uchimura's curve: a straight middle keeps snow and sky clean, and only the ends are bent.
  vec3 tone(vec3 x) {
    const float a = 1.08, m = 0.24, l = 0.36, c = 1.28;
    const float l0 = (1.0 - m) * l / a;
    const float s0 = m + l0;
    const float s1 = m + a * l0;
    const float c2 = a / (1.0 - s1);
    vec3 toe = m * pow(x / m, vec3(c));
    vec3 straight = m + a * (x - m);
    vec3 shoulder = 1.0 - (1.0 - s1) * exp(-c2 * (x - s0));
    vec3 w0 = 1.0 - smoothstep(0.0, m, x);
    vec3 w2 = step(m + l0, x);
    return toe * w0 + straight * (1.0 - w0 - w2) + shoulder * w2;
  }

  void main() {
    vec2 centred = vUv - 0.5;
    vec4 scene = texture2D(uScene, vUv);
    vec3 color = scene.rgb;
    if (uDefocus > 0.0) {
      vec4 soft = texture2D(uDefocused, vUv);
      color = mix(color, soft.rgb, smoothstep(0.0, 0.35, soft.a) * smoothstep(0.1, 0.3, scene.a) * step(0.001, uDefocus));
    }
    float edge = smoothstep(0.2, 0.62, length(centred * vec2(min(uAspect, 1.3), 1.0)));
    if (uRush * edge > 0.01) {
      // Starting each pixel at a random point along its streak trades visible steps for fine grain.
      vec2 stride = centred * uRush * edge * 0.0085;
      float start = hash(gl_FragCoord.xy + 17.0);
      color = vec3(0.0);
      for (int i = 0; i < 6; i++) color += min(texture2D(uScene, vUv - stride * (float(i) + start)).rgb, vec3(16.0));
      color /= 6.0;
    }

    color = mix(color, texture2D(uBloom, vUv).rgb, ${BLOOM_SHARE.toFixed(3)});
    color += texture2D(uShafts, vUv).rgb * uShaftTint;
    color *= uExposure * (1.0 - 0.42 * pow(length(centred * vec2(0.92, 1.0)) * 1.25, 2.6));
    // The title sits on the left of a wide frame and across the top of a tall one.
    float behindTitle = uAspect > 0.8 ? 1.0 - smoothstep(0.12, 0.62, vUv.x) : smoothstep(0.52, 0.95, vUv.y);
    float underGuide = 1.0 - smoothstep(0.0, 0.26, vUv.y);
    // The sun has to outshine that shade, or its bare disc looks like a moon.
    behindTitle *= 1.0 - 0.75 * exp(-5.5 * length((vUv - uSun) * vec2(uAspect, 1.0)));
    color *= mix(vec3(1.0), vec3(0.24, 0.29, 0.42), uShade * max(behindTitle * 0.86, underGuide * 0.8));

    color = tone(max(color, 0.0));
    float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
    // Shadows lean toward the sky and the whole frame is a touch richer than life.
    color = mix(color, color * uShadowTint, (1.0 - smoothstep(0.0, 0.5, luma)) * 0.35);
    color = max(mix(vec3(luma), color, 1.1), 0.0);

    color = mix(1.055 * pow(color, vec3(1.0 / 2.4)) - 0.055, color * 12.92, step(color, vec3(0.0031308)));
    float grain = hash(gl_FragCoord.xy + fract(floor(uClock * 24.0) * 0.137) * 911.0) - 0.5;
    gl_FragColor = vec4(color + grain * 0.03 * (1.0 - 0.6 * luma), 1.0);
  }
`;

function filter(fragmentShader: string, uniforms: Record<string, IUniform>): ShaderMaterial {
  return new ShaderMaterial({ vertexShader: fullScreenVertex, fragmentShader, uniforms, depthTest: false, depthWrite: false });
}

function buffer(): WebGLRenderTarget {
  return new WebGLRenderTarget(1, 1, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false });
}

/** Renders the scene in high dynamic range, then develops it: mist, bloom, sun shafts, defocus, tone and grain. */
export class Film {
  private readonly renderer: WebGLRenderer;
  private readonly solid: WebGLRenderTarget;
  private readonly mist = buffer();
  /** The solid scene with everything airborne in front of it. Every later pass reads this one. */
  private readonly scene = buffer();
  private readonly levels = Array.from({ length: BLOOM_LEVELS }, buffer);
  private readonly shafts = buffer();
  private readonly defocused = buffer();
  private readonly quad = new FullScreenQuad();
  private readonly source: IUniform<Texture | null> = { value: null };
  private readonly texel = { value: new Vector2() };
  private readonly tame = { value: 0 };
  private readonly sun = { value: new Vector2() };
  private readonly sunView = { value: new Vector3() };
  private readonly lens = { value: new Vector2() };
  private readonly aspect = { value: 1 };
  private readonly defocus = { value: 0 };
  private readonly look = {
    uShadowTint: { value: new Vector3(1, 1, 1) },
    uShaftTint: { value: new Vector3() },
    uExposure: { value: 1 },
    uRush: { value: 0 },
    uShade: { value: 0 },
    uClock: { value: 0 },
  };
  private readonly lightMist = filter(lightMistFragment, {
    ...solids,
    uMist: { value: this.mist.texture },
    uSunView: this.sunView,
    uSunDirection: atmosphere.uSunDirection,
    uLens: this.lens,
    uSunlight: atmosphere.uSunlight,
    uSkylight: atmosphere.uSkylight,
  });
  private readonly downsample = filter(downsampleFragment, { uSource: this.source, uTexel: this.texel, uTame: this.tame });
  private readonly upsample = filter(upsampleFragment, { uSource: this.source, uTexel: this.texel });
  private readonly shaft = filter(shaftFragment, { uSource: this.source, uSun: this.sun, uAspect: this.aspect });
  private readonly gather = filter(defocusFragment, { uSource: this.source, uTexel: this.texel, uAmount: this.defocus });
  private readonly composite: ShaderMaterial;
  private readonly projected = new Vector3();
  private readonly forward = new Vector3();

  constructor(renderer: WebGLRenderer, samples: number) {
    this.renderer = renderer;
    this.solid = new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples });
    solids.uSolids.value = this.solid.texture;
    this.upsample.transparent = true;
    this.composite = filter(compositeFragment, {
      uScene: { value: this.scene.texture },
      uBloom: { value: this.levels[0].texture },
      uShafts: { value: this.shafts.texture },
      uDefocused: { value: this.defocused.texture },
      uDefocus: this.defocus,
      uSun: this.sun,
      uAspect: this.aspect,
      ...this.look,
    });
  }

  setSize(width: number, height: number): void {
    this.solid.setSize(width, height);
    this.scene.setSize(width, height);
    this.mist.setSize(Math.ceil(width / MIST_SHRINK), Math.ceil(height / MIST_SHRINK));
    this.aspect.value = width / height;
    this.levels.forEach((level, index) => {
      const shrink = 2 ** (index + 1);
      level.setSize(Math.max(2, Math.round(width / shrink)), Math.max(2, Math.round(height / shrink)));
    });
    this.shafts.setSize(this.levels[SHAFT_LEVEL].width, this.levels[SHAFT_LEVEL].height);
    this.defocused.setSize(this.levels[0].width, this.levels[0].height);
  }

  /** Shaders differ by what they are drawn into, so they are built with the scene's own target in place. */
  async prepare(object: Object3D, camera: PerspectiveCamera, scene: Scene): Promise<void> {
    this.renderer.setRenderTarget(this.solid);
    const built = this.renderer.compileAsync(object, camera, scene);
    this.renderer.setRenderTarget(null);
    await built;
  }

  render(scene: Scene, airborne: Airborne, camera: PerspectiveCamera, look: FilmLook): void {
    const renderer = this.renderer;
    renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(this.solid);
    renderer.render(scene, camera);
    this.addAirborne(airborne, camera);

    this.tame.value = 1;
    for (let index = 0; index < BLOOM_LEVELS; index++) {
      const from = index === 0 ? this.scene : this.levels[index - 1];
      this.source.value = from.texture;
      this.texel.value.set(1 / from.width, 1 / from.height);
      this.pass(this.downsample, this.levels[index]);
      this.tame.value = 0;
    }

    this.placeSun(camera);
    this.source.value = this.levels[SHAFT_LEVEL].texture;
    this.pass(this.shaft, this.shafts);

    this.defocus.value = look.defocus;
    if (look.defocus > 0) {
      this.source.value = this.levels[0].texture;
      this.texel.value.set(1 / this.levels[0].width, 1 / this.levels[0].height);
      this.pass(this.gather, this.defocused);
    }

    // Blend from the widest level inward, so every level carries the glow of all the wider ones.
    const autoClear = renderer.autoClear;
    renderer.autoClear = false;
    for (let index = BLOOM_LEVELS - 1; index > 0; index--) {
      this.source.value = this.levels[index].texture;
      this.texel.value.set(1 / this.levels[index].width, 1 / this.levels[index].height);
      this.pass(this.upsample, this.levels[index - 1]);
    }
    renderer.autoClear = autoClear;

    this.look.uExposure.value = look.exposure;
    this.look.uRush.value = look.rush;
    this.look.uShade.value = look.shade;
    this.look.uClock.value = atmosphere.uTime.value;
    const shade = atmosphere.uSkylight.value;
    const strongest = Math.max(shade.r, shade.g, shade.b, 0.001);
    this.look.uShadowTint.value.set(shade.r, shade.g, shade.b).divideScalar(strongest).addScalar(0.45).multiplyScalar(0.8);
    this.pass(this.composite, null);
  }

  private addAirborne(airborne: Airborne, camera: PerspectiveCamera): void {
    const renderer = this.renderer;
    renderer.setRenderTarget(this.mist);
    renderer.render(airborne.mist, camera);
    this.sunView.value.copy(atmosphere.uSunDirection.value).transformDirection(camera.matrixWorldInverse);
    this.lens.value.set(camera.projectionMatrixInverse.elements[0], camera.projectionMatrixInverse.elements[5]);
    this.pass(this.lightMist, this.scene);
    const autoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.render(airborne.grains, camera);
    renderer.autoClear = autoClear;
  }

  /** Where the sun falls on screen, and how strongly its shafts show: none once it is behind the camera. */
  private placeSun(camera: PerspectiveCamera): void {
    const direction = atmosphere.uDiscDirection.value;
    this.projected.copy(direction).multiplyScalar(camera.far * 0.5).add(camera.position).project(camera);
    this.sun.value.set(this.projected.x * 0.5 + 0.5, this.projected.y * 0.5 + 0.5);
    const ahead = camera.getWorldDirection(this.forward).dot(direction);
    const strength = Math.max(0, Math.min(1, (ahead - 0.45) / 0.3)) * (1 - 0.65 * atmosphere.uNight.value);
    const light = atmosphere.uSunlight.value;
    const strongest = Math.max(light.r, light.g, light.b, 0.001);
    this.look.uShaftTint.value.set(light.r, light.g, light.b).multiplyScalar((strength * 0.62) / strongest);
  }

  private pass(material: ShaderMaterial, target: WebGLRenderTarget | null): void {
    this.quad.material = material;
    this.renderer.setRenderTarget(target);
    this.quad.render(this.renderer);
  }
}
