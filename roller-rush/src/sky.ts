import * as T from 'three'
import { atmosphere, setTimeOfDay, skyModel } from './atmosphere.ts'
import { CLIMATES, type Climate } from './moods.ts'

const vertexShader = /* glsl */`
varying vec3 vDirection;
void main() {
  vDirection = position;
  vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.0);
  gl_Position = p.xyww;
}
`

const fragmentShader = /* glsl */`
varying vec3 vDirection;
uniform vec3 uDisc;
uniform vec3 uSea;
uniform float uDusk;
uniform float uTime;
uniform float uLighting;
uniform float uOpen;
uniform sampler2D uClouds;
uniform vec3 uCloudLight;
uniform vec3 uCloudShade;
${skyModel}
float surfaceNet(vec2 at) {
  float sum = 0.0;
  for (int i = 0; i < 2; i++) {
    float t = uTime * (0.4 + 0.2 * float(i));
    vec2 p = at * (0.16 + 0.13 * float(i)), q = p;
    for (int k = 0; k < 3; k++) q = p + vec2(cos(t - q.x) + sin(t + q.y * 1.1), sin(t - q.y) + cos(t + q.x * 1.2));
    // Lines where two folds of the waves meet.
    sum += pow(clamp(1.0 - abs(sin(q.x + q.y)), 0.0, 1.0), 6.0);
  }
  return sum * 0.5;
}
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
void main() {
  vec3 dir = normalize(vDirection);
  vec3 color = skyGradient(dir);
  if (uLighting > 0.5) {
    // The version that lights the scene has a sea below the horizon and no sun disc, which the key light supplies.
    vec3 below = mix(uSea * 2.2 + skyGradient(vec3(dir.x, -dir.y, dir.z)) * 0.42, vec3(0.42, 0.3, 0.27) * dot(skyGradient(vec3(0.0, 1.0, 0.0)) + uSunward * 0.5, vec3(0.33)), (1.0 - smoothstep(-0.7, -0.1, dir.y)));
    color = mix(color, below, (1.0 - smoothstep(-0.03, 0.02, dir.y)));
    // A hall has lamps of its own. Lit by nothing but water, every red and yellow in it would turn to mud.
    color = mix(mix(color, vec3(dot(color, vec3(0.3, 0.55, 0.15))) * vec3(1.05, 1.0, 0.94), 0.62), color, uOpen);
    gl_FragColor = vec4(color, 1.0);
    return;
  }
  float disc = dot(dir, uSunDirection);
  // Limb darkening and a warmer lower edge keep the sun from reading as a paper circle.
  float across = clamp((1.0 - disc) / 0.00042, 0.0, 1.6);
  float lowEdge = (1.0 - smoothstep(-0.02, 0.02, dir.y - uSunDirection.y));
  vec3 orb = uDisc * mix(vec3(1.0), vec3(1.0, 0.62, 0.32), clamp(across * across * 0.7 + lowEdge * 0.45, 0.0, 1.0)) * (1.0 - smoothstep(0.82, 1.18, across));
  orb += uGlow * (0.9 * exp(-across * 0.9) + 0.35 * pow(max(disc, 0.0), 900.0)) * (1.0 - 0.6 * uDusk);
  vec3 cell = floor(dir * 190.0);
  float star = step(0.9975, hash(cell)) * (1.0 - smoothstep(0.1, 0.55, length(fract(dir * 190.0) - 0.5)));
  color += star * uOpen * uDusk * smoothstep(0.08, 0.4, dir.y) * (0.6 + 0.4 * sin(uTime * 3.0 + hash(cell + 3.0) * 40.0)) * vec3(0.8, 0.9, 1.0) * 1.4;
  if (dir.y > 0.0 && uOpen > 0.5) {
    // The panorama covers the half of the sky in front of the skater, and is mirrored beyond that. It breathes sideways instead of wrapping.
    float turn = atan(dir.x, -dir.z);
    vec2 at = vec2(turn / 3.6651914 + 0.5, 1.0 - pow(dir.y / 0.98, 0.625));
    float drift = 0.03 * sin(uTime * 0.006);
    vec2 roll = vec2(sin(at.y * 31.0 + uTime * 0.05), cos(at.x * 37.0 + uTime * 0.04)) * 0.0011;
    vec4 cumulus = texture2D(uClouds, at + vec2(drift, 0.0) + roll);
    float cirrus = texture2D(uClouds, at + vec2(drift * 2.0, 0.0)).b;
    if (abs(turn) > 2.5) {
      // Its two ends do not match behind her, so they fade into each other.
      vec2 end = at - vec2(sign(turn) * 1.7142857, 0.0);
      float share = 0.5 * smoothstep(2.5, 3.1415927, abs(turn));
      cumulus = mix(cumulus, texture2D(uClouds, end + vec2(drift, 0.0) + roll), share);
      cirrus = mix(cirrus, texture2D(uClouds, end + vec2(drift * 2.0, 0.0)).b, share);
    }
    float low = smoothstep(0.0, 0.06, dir.y);
    float warmth = pow(max(disc, 0.0), 6.0);
    vec3 wisp = mix(uCloudLight * 0.3 + uCloudShade * 0.25, uCloudLight * 0.75, warmth);
    color = mix(color + orb, wisp + color * 0.45, cirrus * 0.62);
    vec3 lit = uCloudLight * cumulus.r * cumulus.r * 1.5 + uCloudShade * cumulus.g;
    // Far banks sink into the haze.
    float cover = cumulus.a * mix(0.55, 1.0, low);
    color = color * (1.0 - cover) + mix(skyGradient(dir) * cumulus.a, lit, mix(0.45, 1.0, low)) * (cover / max(cumulus.a, 0.01));
  } else if (uOpen > 0.5) color += orb;
  else if (dir.y > 0.12) {
    // Under water the sky is its surface from below: a net of light that drifts, and the sun as a bright patch in it.
    vec2 at = cameraPosition.xz + dir.xz / dir.y * 13.0;
    float near = smoothstep(0.12, 0.45, dir.y), sunny = pow(max(dot(dir, uSunDirection), 0.0), 5.0);
    color += (uZenith * 0.55 + uGlow * sunny * 0.7) * surfaceNet(at) * near;
  }
  gl_FragColor = vec4(color, 1.0);
}
`

/** Image-based light of a place by day and by night. Shaders mix the two. */
export type SkyLight = { day: T.Texture; night: T.Texture }

export class Sky {
  readonly dome: T.Mesh
  /** Only the dome shows them. The light does without. */
  readonly clouds: T.IUniform<T.Texture | null> = { value: null }
  private readonly lights = new Map<Climate, SkyLight>()
  private readonly probe: T.Scene
  /** Its shaders are the same for all places, so it stays until each of them has been captured. */
  private readonly generator: T.PMREMGenerator

  constructor(renderer: T.WebGLRenderer) {
    const material = (lighting: number): T.ShaderMaterial => new T.ShaderMaterial({
      vertexShader, fragmentShader, side: T.BackSide, depthWrite: false, uniforms: { ...atmosphere, uLighting: { value: lighting }, uClouds: this.clouds },
    })
    const shape = new T.SphereGeometry(1, 48, 32)
    this.dome = new T.Mesh(shape, material(0))
    this.dome.frustumCulled = false
    this.dome.renderOrder = 1000
    const surround = new T.Mesh(shape, material(1))
    surround.frustumCulled = false
    this.probe = new T.Scene().add(surround)
    this.generator = new T.PMREMGenerator(renderer)
  }

  /** Captures the light of a place. Changes the time of day, so it has to be set again after it. */
  capture(climate: Climate): SkyLight {
    const known = this.lights.get(climate)
    if (known) return known
    const { day: noon, night: midnight, open } = climate, before = atmosphere.uOpen.value
    atmosphere.uOpen.value = open ? 1 : 0
    const [day, night] = [0, 1].map(dusk => {
      setTimeOfDay(noon, midnight, dusk, 0)
      return this.generator.fromScene(this.probe, 0, 0.1, 10).texture
    })
    atmosphere.uOpen.value = before
    const light = { day, night }
    this.lights.set(climate, light)
    if (this.lights.size === Object.keys(CLIMATES).length) this.generator.dispose()
    return light
  }
}
