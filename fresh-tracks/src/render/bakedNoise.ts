import { LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, ShaderMaterial, WebGLRenderTarget, type Texture, type WebGLRenderer } from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";

const SIZE = 512;
const ANISOTROPY = 8;

export const fullScreenVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/** Every lattice wraps at its period, so the baked tiles repeat without a seam. */
const tilingNoise = /* glsl */ `
  varying vec2 vUv;

  float hash(vec2 cell) {
    vec3 p = fract(cell.xyx * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }

  vec2 lean(vec2 cell) {
    float angle = 6.2831853 * hash(cell);
    return vec2(cos(angle), sin(angle));
  }

  float gradientNoise(vec2 p, vec2 period, float seed) {
    vec2 cell = floor(p);
    vec2 f = p - cell;
    vec2 t = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    vec2 a = mod(cell, period) + seed;
    vec2 b = mod(cell + 1.0, period) + seed;
    return mix(
      mix(dot(lean(a), f), dot(lean(vec2(b.x, a.y)), f - vec2(1.0, 0.0)), t.x),
      mix(dot(lean(vec2(a.x, b.y)), f - vec2(0.0, 1.0)), dot(lean(b), f - 1.0), t.x),
      t.y
    );
  }

  float fbm(vec2 uv, vec2 period, float seed) {
    float sum = 0.0;
    float amplitude = 1.0;
    for (int octave = 0; octave < 6; octave++) {
      sum += amplitude * gradientNoise(uv * period, period, seed);
      period *= 2.0;
      amplitude *= 0.5;
      seed += 17.0;
    }
    return sum;
  }
`;

/** Red and green: two clouds of soft noise. Blue: creased noise for rock. Alpha: one random value per texel. */
const noiseFragment = /* glsl */ `
  ${tilingNoise}
  void main() {
    float soft = 0.5 + 0.62 * fbm(vUv, vec2(4.0), 3.0);
    float other = 0.5 + 0.62 * fbm(vUv, vec2(6.0), 61.0);
    float creased = 1.0 - 1.5 * abs(fbm(vUv, vec2(5.0), 131.0));
    gl_FragColor = clamp(vec4(soft, other, creased, hash(floor(vUv * ${SIZE.toFixed(1)}))), 0.0, 1.0);
  }
`;

/** Red and green: slope of a wind-packed snow surface, centred on 0.5. Blue: its height. */
const reliefFragment = /* glsl */ `
  ${tilingNoise}
  float crust(vec2 uv) {
    float wander = fbm(uv, vec2(3.0), 7.0);
    float ripple = 0.5 + 0.5 * sin(6.2831853 * (uv.y * 11.0 + uv.x * 2.0 + wander * 2.4));
    float patches = smoothstep(-0.25, 0.35, fbm(uv, vec2(4.0), 23.0));
    return ripple * ripple * (0.25 + 0.75 * patches) * 0.55 + fbm(uv, vec2(9.0), 41.0) * 0.5 + fbm(uv, vec2(40.0), 77.0) * 0.16;
  }
  void main() {
    float texel = 1.0 / ${SIZE.toFixed(1)};
    float here = crust(vUv);
    vec2 slope = vec2(crust(vUv + vec2(texel, 0.0)) - here, crust(vUv + vec2(0.0, texel)) - here);
    gl_FragColor = vec4(clamp(0.5 + slope * 4.0, 0.0, 1.0), clamp(0.5 + here * 0.5, 0.0, 1.0), 1.0);
  }
`;

function bake(renderer: WebGLRenderer, fragmentShader: string): Texture {
  const target = new WebGLRenderTarget(SIZE, SIZE, {
    wrapS: RepeatWrapping,
    wrapT: RepeatWrapping,
    minFilter: LinearMipmapLinearFilter,
    magFilter: LinearFilter,
    generateMipmaps: true,
    // Snow is seen almost edge-on, where plain mipmaps would smear the relief away.
    anisotropy: ANISOTROPY,
    depthBuffer: false,
  });
  const material = new ShaderMaterial({ vertexShader: fullScreenVertex, fragmentShader, depthTest: false, depthWrite: false });
  const quad = new FullScreenQuad(material);
  renderer.setRenderTarget(target);
  quad.render(renderer);
  renderer.setRenderTarget(null);
  quad.dispose();
  material.dispose();
  return target.texture;
}

/** Baked once on the GPU at start-up: far cheaper per pixel than evaluating noise in every shader. */
export function bakeNoise(renderer: WebGLRenderer): { noise: Texture; relief: Texture } {
  return { noise: bake(renderer, noiseFragment), relief: bake(renderer, reliefFragment) };
}
