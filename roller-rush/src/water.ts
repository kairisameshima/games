import * as T from 'three'
import { atmosphere, keyColor, skyModel } from './atmosphere.ts'
import { loadTexture } from './library.ts'
import { courseShader } from './path.ts'

export const SEA_LEVEL = -3.5
const REACH = 1400

/** Slopes of the moving sea at a point in metres. Shared with the reflection pass. */
export const seaSlope = /* glsl */`
uniform sampler2D uWaves;
vec3 seaSample(vec2 p, float t, float range) {
  float near = (1.0 - smoothstep(6.0, 90.0, range));
  vec3 swell = texture2D(uWaves, p * 0.021 + vec2(0.008, -0.013) * t).rgb - 0.5;
  vec3 chop = texture2D(uWaves, p.yx * vec2(0.083, -0.083) + vec2(-0.021, 0.027) * t).rgb - 0.5;
  vec3 ripple = texture2D(uWaves, p * 0.31 + vec2(0.055, 0.041) * t).rgb - 0.5;
  vec2 slope = swell.rg * 0.42 + vec2(chop.g, -chop.r) * 0.4 + ripple.rg * 0.34 * near;
  slope += (texture2D(uWaves, p.yx * 0.93 - vec2(0.09, 0.07) * t).gr - 0.5) * 0.3 * (1.0 - smoothstep(3.0, 26.0, range));
  return vec3(slope, swell.b * 0.6 + chop.b * 0.4);
}
`

const vertexShader = /* glsl */`
varying vec3 vWorld;
uniform float uTime;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  float range = length(world.xz - cameraPosition.xz);
  float calm = (1.0 - smoothstep(20.0, 220.0, range));
  world.y += calm * (0.09 * sin(world.x * 0.23 + world.z * 0.31 + uTime * 0.9) + 0.07 * sin(world.z * 0.52 - world.x * 0.18 - uTime * 1.3));
  vWorld = world.xyz;
  gl_Position = projectionMatrix * viewMatrix * world;
}
`

const fragmentShader = /* glsl */`
varying vec3 vWorld;
uniform vec3 uSea;
uniform vec3 uKeyColor;
uniform float uTime;
uniform float uDusk;
uniform float uPool;
${skyModel}
${courseShader}
${seaSlope}
void main() {
  float o = vWorld.x - courseCenter(-vWorld.z);
  // In a hall there is only the water below the track, and in the city only the river beside it.
  if (uPool > 0.0 ? abs(o) > uPool : uPool < 0.0 && o > uPool) discard;
  vec3 ray = vWorld - cameraPosition;
  float range = length(ray);
  ray /= range;
  vec3 sea = seaSample(vWorld.xz, uTime, range);
  // Distant slopes fold into roughness instead of shimmering.
  float settle = 1.0 / (1.0 + range * 0.02);
  vec2 slope = sea.xy * mix(0.42, 1.0, settle);
  vec3 n = normalize(vec3(-slope.x, 1.0, -slope.y));
  float facing = clamp(dot(-ray, n), 0.0, 1.0);
  float fresnel = 0.02 + 0.98 * pow(1.0 - facing, 5.0) * mix(0.72, 1.0, settle);
  vec3 mirror = reflect(ray, n);
  mirror.y = abs(mirror.y) + 0.015;
  mirror = normalize(mirror);
  vec3 sky = skyGradient(mirror);

  float crest = smoothstep(0.02, 0.34, sea.z);
  float towardSun = pow(max(dot(ray, normalize(vec3(uSunDirection.x, 0.0, uSunDirection.z))), 0.0), 3.0);
  // Low light passes through the tops of the waves.
  float veins = texture2D(uWaves, vWorld.xz * 0.46 + slope * 0.5 - uTime * 0.02).b;
  vec3 body = uSea * (0.7 + 0.5 * crest + 0.5 * veins) + vec3(0.02, 0.36, 0.31) * uKeyColor * 0.016 * crest * veins * (0.35 + towardSun) * (1.0 - uDusk * 0.8);
  vec3 color = mix(body, sky, fresnel);

  // Sun road: the disc smeared by slope variance, with sharp glints on top.
  vec3 halfway = normalize(uSunDirection - ray);
  float spread = mix(0.0055, 0.03, 1.0 - settle);
  float d = max(dot(n, halfway), 0.0);
  float road = exp((d * d - 1.0) / (d * d * spread)) / (spread * d * d * d * d + 1e-4);
  // Levels off softly. A hard limit turns the reflection of a high moon into a white block.
  vec3 glitter = uKeyColor * road * fresnel * 0.4;
  color += glitter / (1.0 + glitter / (uKeyColor * mix(1.1, 0.42, uDusk) + 1e-3));
  vec2 cell = floor(vWorld.xz * mix(9.0, 2.2, smoothstep(4.0, 60.0, range)));
  float twinkle = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
  float glint = smoothstep(0.985, 1.0, sin(twinkle * 6.2831 + uTime * (2.0 + 3.0 * twinkle))) * step(0.55, twinkle);
  color += uKeyColor * glint * pow(max(d, 0.0), 90.0) * 3.2;

  // Foam laps along the piles of the boardwalk and breaks on the steepest chop.
  float bank = smoothstep(2.6, 5.4, o + sea.z * 5.0) + 0.55 * (1.0 - smoothstep(0.2, 1.2, abs(abs(o) - 3.4) - sea.z * 2.0));
  float lace = texture2D(uWaves, vWorld.xz * 0.15 + slope * 0.1 + uTime * 0.012).b;
  float fine = texture2D(uWaves, vWorld.zx * 0.41 - slope * 0.08 - uTime * 0.016).b;
  // Foam hangs together as a thin web. The middle level of the noise draws one, until mipmaps flatten it with distance.
  float web = max((1.0 - smoothstep(0.015, 0.075, abs(lace - 0.5))), 0.8 * (1.0 - smoothstep(0.01, 0.07, abs(fine - 0.5))));
  web = mix(0.22, web, (1.0 - smoothstep(14.0, 40.0, range)));
  float patches = smoothstep(0.4, 0.62, texture2D(uWaves, vWorld.xz * 0.043 + uTime * 0.004).b + 0.12 * bank);
  float foam = web * (patches * clamp(bank, 0.0, 1.0) + 0.7 * smoothstep(0.3, 0.42, sea.z) * settle);
  vec3 foamLight = uKeyColor * 0.09 + skyGradient(vec3(0.0, 1.0, 0.0)) * 0.55;
  color = mix(color, foamLight, clamp(foam, 0.0, 1.0) * 0.6);
  // Under the track and the boardwalk the water loses the sky.
  color *= mix(1.0, 0.42, (1.0 - smoothstep(3.2, 4.4, abs(o))) * 0.6 + smoothstep(4.2, 6.5, o));
  // From high above, looking down, there is nothing in the picture that it could mirror.
  float steep = smoothstep(9.0, 13.0, cameraPosition.y - vWorld.y) * smoothstep(0.35, 0.65, -ray.y);
  gl_FragColor = vec4(applyHaze(color, vWorld), 1.0 - 0.9 * (1.0 - smoothstep(60.0, 120.0, range)) * (1.0 - steep));
}
`

export class Water {
  readonly mesh: T.Mesh
  readonly waves: T.Texture

  private constructor(waves: T.Texture) {
    this.waves = waves
    const shape = new T.RingGeometry(0.1, 1, 96, 56)
    const position = shape.getAttribute('position')
    // Rings bunch up near the viewer, where the swell is visible.
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i), y = position.getY(i)
      const r = Math.hypot(x, y)
      // Rounding can leave the inner ring a hair below its radius, and a negative base has no power.
      const reach = REACH * Math.max(0, (r - 0.1) / 0.9) ** 3.2 + 0.001
      position.setXY(i, x / r * reach, y / r * reach)
    }
    shape.rotateX(-Math.PI / 2)
    this.mesh = new T.Mesh(shape, new T.ShaderMaterial({
      vertexShader, fragmentShader,
      uniforms: { ...atmosphere, uWaves: { value: waves }, uKeyColor: { value: keyColor } },
    }))
    this.mesh.position.y = SEA_LEVEL
    this.mesh.frustumCulled = false
  }

  static async load(): Promise<Water> {
    return new Water(await loadTexture('waves', 'data', true))
  }

  follow(camera: T.Camera): void {
    this.mesh.position.x = Math.round(camera.position.x / 4) * 4
    this.mesh.position.z = Math.round(camera.position.z / 4) * 4
  }
}
