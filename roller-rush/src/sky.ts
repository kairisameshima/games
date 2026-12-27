import * as T from 'three'
import { atmosphere, setTimeOfDay, skyModel } from './atmosphere.ts'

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
uniform sampler2D uClouds;
uniform vec3 uCloudLight;
uniform vec3 uCloudShade;
${skyModel}
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
void main() {
  vec3 dir = normalize(vDirection);
  vec3 color = skyGradient(dir);
  if (uLighting > 0.5) {
    // The version that lights the scene has a sea below the horizon and no sun disc, which the key light supplies.
    vec3 below = mix(uSea * 2.2 + skyGradient(vec3(dir.x, -dir.y, dir.z)) * 0.42, vec3(0.42, 0.3, 0.27) * dot(skyGradient(vec3(0.0, 1.0, 0.0)) + uSunward * 0.5, vec3(0.33)), smoothstep(-0.1, -0.7, dir.y));
    gl_FragColor = vec4(mix(color, below, smoothstep(0.02, -0.03, dir.y)), 1.0);
    return;
  }
  float disc = dot(dir, uSunDirection);
  // Limb darkening and a warmer lower edge keep the sun from reading as a paper circle.
  float across = clamp((1.0 - disc) / 0.00042, 0.0, 1.6);
  float lowEdge = smoothstep(0.02, -0.02, dir.y - uSunDirection.y);
  vec3 orb = uDisc * mix(vec3(1.0), vec3(1.0, 0.62, 0.32), clamp(across * across * 0.7 + lowEdge * 0.45, 0.0, 1.0)) * smoothstep(1.18, 0.82, across);
  orb += uGlow * (0.9 * exp(-across * 0.9) + 0.35 * pow(max(disc, 0.0), 900.0)) * (1.0 - 0.6 * uDusk);
  vec3 cell = floor(dir * 190.0);
  float star = step(0.9975, hash(cell)) * smoothstep(0.55, 0.1, length(fract(dir * 190.0) - 0.5));
  color += star * uDusk * smoothstep(0.08, 0.4, dir.y) * (0.6 + 0.4 * sin(uTime * 3.0 + hash(cell + 3.0) * 40.0)) * vec3(0.8, 0.9, 1.0) * 1.4;
  if (dir.y > 0.0) {
    // The panorama covers the half of the sky in front of the skater. It breathes sideways instead of wrapping.
    vec2 at = vec2(atan(dir.x, -dir.z) / 3.6651914 + 0.5, 1.0 - pow(dir.y / 0.98, 0.625));
    float drift = 0.03 * sin(uTime * 0.006);
    vec2 roll = vec2(sin(at.y * 31.0 + uTime * 0.05), cos(at.x * 37.0 + uTime * 0.04)) * 0.0011;
    vec4 cumulus = texture2D(uClouds, at + vec2(drift, 0.0) + roll);
    float cirrus = texture2D(uClouds, at + vec2(drift * 2.0, 0.0)).b;
    float low = smoothstep(0.0, 0.06, dir.y);
    float warmth = pow(max(disc, 0.0), 6.0);
    vec3 wisp = mix(uCloudLight * 0.3 + uCloudShade * 0.25, uCloudLight * 0.75, warmth);
    color = mix(color + orb, wisp + color * 0.45, cirrus * 0.62);
    vec3 lit = uCloudLight * cumulus.r * cumulus.r * 1.5 + uCloudShade * cumulus.g;
    // Far banks sink into the haze.
    float cover = cumulus.a * mix(0.55, 1.0, low);
    color = color * (1.0 - cover) + mix(skyGradient(dir) * cumulus.a, lit, mix(0.45, 1.0, low)) * (cover / max(cumulus.a, 0.01));
  } else color += orb;
  gl_FragColor = vec4(color, 1.0);
}
`

export class Sky {
  readonly dome: T.Mesh
  /** Image-based light at sunset. Shaders mix it with the one for the night. */
  readonly light: T.Texture

  constructor(renderer: T.WebGLRenderer, clouds: T.Texture) {
    const material = (lighting: number): T.ShaderMaterial => new T.ShaderMaterial({
      vertexShader, fragmentShader, side: T.BackSide, depthWrite: false, uniforms: { ...atmosphere, uLighting: { value: lighting }, uClouds: { value: clouds } },
    })
    const shape = new T.SphereGeometry(1, 48, 32)
    this.dome = new T.Mesh(shape, material(0))
    this.dome.frustumCulled = false
    this.dome.renderOrder = 1000
    const surround = new T.Mesh(shape, material(1))
    surround.frustumCulled = false
    const probe = new T.Scene().add(surround)
    const generator = new T.PMREMGenerator(renderer)
    const [sunset, night] = [0, 1].map(dusk => {
      setTimeOfDay(dusk, 0)
      return generator.fromScene(probe, 0, 0.1, 10).texture
    })
    generator.dispose()
    this.light = sunset
    atmosphere.uNightLight.value = night
  }
}
