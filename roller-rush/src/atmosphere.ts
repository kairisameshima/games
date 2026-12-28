import * as T from 'three'
import { courseShader } from './path.ts'

// One sky model drives the dome, the fog, the water reflections and the image-based light,
// so distant geometry dissolves into exactly the colour behind it.
type Palette = {
  zenith: T.Color
  upper: T.Color
  lower: T.Color
  horizon: T.Color
  sunward: T.Color
  glow: T.Color
  disc: T.Color
  cloudLight: T.Color
  cloudShade: T.Color
  key: T.Color
  sea: T.Color
}

function radiance(hex: number, scale: number): T.Color {
  return new T.Color(hex).multiplyScalar(scale)
}

const sunset: Palette = {
  zenith: radiance(0x2a74d4, 0.5),
  upper: radiance(0x6f93ee, 0.66),
  lower: radiance(0xff9486, 0.84),
  horizon: radiance(0xf59a9c, 0.86),
  sunward: radiance(0xffa94e, 1.35),
  glow: radiance(0xff9440, 1.5),
  disc: radiance(0xffe0a0, 34),
  cloudLight: radiance(0xffc58e, 2.4),
  cloudShade: radiance(0x9a78b4, 0.78),
  key: radiance(0xffc48c, 6.6),
  sea: radiance(0x0c8f9c, 0.34),
}
const evening: Palette = {
  zenith: radiance(0x101b52, 0.4),
  upper: radiance(0x26308c, 0.4),
  lower: radiance(0x5f3a98, 0.38),
  horizon: radiance(0x7a4aa6, 0.34),
  sunward: radiance(0xee6a86, 0.46),
  glow: radiance(0x9a7cff, 0.2),
  disc: radiance(0xdfe8ff, 5.5),
  cloudLight: radiance(0xc57ad0, 0.4),
  cloudShade: radiance(0x332a72, 0.34),
  key: radiance(0x9fb4ff, 1.5),
  sea: radiance(0x0a3f74, 0.2),
}

const SUN_AZIMUTH = Math.atan2(-0.36, -1)
const SUN_DISC_HEIGHT = 0.118
// The visible disc sits near the horizon. Shading uses a higher sun so shadows stay legible.
const KEY_ELEVATION = 0.44

export const atmosphere = {
  uSunDirection: { value: new T.Vector3(Math.sin(SUN_AZIMUTH), SUN_DISC_HEIGHT, Math.cos(SUN_AZIMUTH)).normalize() },
  uZenith: { value: sunset.zenith.clone() },
  uUpper: { value: sunset.upper.clone() },
  uLower: { value: sunset.lower.clone() },
  uHorizon: { value: sunset.horizon.clone() },
  uSunward: { value: sunset.sunward.clone() },
  uGlow: { value: sunset.glow.clone() },
  uDisc: { value: sunset.disc.clone() },
  uCloudLight: { value: sunset.cloudLight.clone() },
  uCloudShade: { value: sunset.cloudShade.clone() },
  uSea: { value: sunset.sea.clone() },
  uHaze: { value: new T.Vector2(0.0034, 0.028) },
  uDusk: { value: 0 },
  /** Image-based light at night. The scene environment holds the sunset. */
  uNightLight: { value: null as T.Texture | null },
  uTime: { value: 0 },
  uWind: { value: 1 },
  /** Middle of the skater. Anything between her and the camera dissolves. */
  uHero: { value: new T.Vector3() },
  /** 1 with the close camera. It slips past everything instead of through it, so less has to dissolve. */
  uClose: { value: 0 },
  /** Light that a landing sends down the road: where it is, how bright, and its colour. */
  uWave: { value: new T.Vector2() },
  uWaveColor: { value: new T.Color() },
  /** Soles of both skates, for the soft shadow that pins her to the ground. */
  uFeet: { value: [new T.Vector3(0, 9, 0), new T.Vector3(0, 9, 0)] },
}

/** Lamp posts repeat along the promenade, so shaders can find the nearest ones by arithmetic. */
export const LAMP = { spacing: 14, offset: 7, across: 4.86, height: 3.3 }

export const keyDirection = new T.Vector3(
  Math.sin(SUN_AZIMUTH) * Math.cos(KEY_ELEVATION), Math.sin(KEY_ELEVATION), Math.cos(SUN_AZIMUTH) * Math.cos(KEY_ELEVATION),
).normalize()
export const keyColor = sunset.key.clone()

const slots: [T.Color, keyof Palette][] = [
  [atmosphere.uZenith.value, 'zenith'], [atmosphere.uUpper.value, 'upper'], [atmosphere.uLower.value, 'lower'],
  [atmosphere.uHorizon.value, 'horizon'], [atmosphere.uSunward.value, 'sunward'], [atmosphere.uGlow.value, 'glow'],
  [atmosphere.uDisc.value, 'disc'], [atmosphere.uCloudLight.value, 'cloudLight'], [atmosphere.uCloudShade.value, 'cloudShade'],
  [atmosphere.uSea.value, 'sea'], [keyColor, 'key'],
]

export function setTimeOfDay(dusk: number, time: number): void {
  for (const [target, key] of slots) target.lerpColors(sunset[key], evening[key], dusk)
  atmosphere.uDusk.value = dusk
  atmosphere.uTime.value = time
}

export const skyModel = /* glsl */`
uniform vec3 uSunDirection;
uniform vec3 uZenith;
uniform vec3 uUpper;
uniform vec3 uLower;
uniform vec3 uHorizon;
uniform vec3 uSunward;
uniform vec3 uGlow;
uniform vec2 uHaze;

// The glow around the sun can belong to a different direction than the colours below it.
vec3 skyToward(vec3 dir, vec3 glowDir) {
  float h = max(dir.y, 0.0);
  vec2 flatDir = dir.xz / max(length(dir.xz), 1e-4);
  // Rounding can land just below zero here. Phones raise to a power through a logarithm, which has no value there.
  float facing = max(dot(flatDir, normalize(uSunDirection.xz)) * 0.5 + 0.5, 0.0);
  vec3 low = mix(uHorizon, uSunward, pow(facing, 7.0));
  vec3 color = mix(low, uLower, smoothstep(0.0, 0.17, h));
  color = mix(color, uUpper, smoothstep(0.07, 0.4, h));
  color = mix(color, uZenith, smoothstep(0.26, 0.92, h));
  float mu = max(dot(glowDir, uSunDirection), 0.0);
  color += uGlow * (0.16 * pow(mu, 5.0) * exp(-3.5 * h) + 0.34 * pow(mu, 34.0) + 0.85 * pow(mu, 320.0));
  return color;
}

vec3 skyGradient(vec3 dir) { return skyToward(dir, dir); }

vec3 applyHaze(vec3 color, vec3 worldPosition) {
  vec3 ray = worldPosition - cameraPosition;
  float range = length(ray);
  vec3 dir = ray / range;
  // Closed-form optical depth through a layer that thins with height.
  float slope = max(abs(dir.y), 1e-3) * sign(dir.y + 1e-5);
  float base = exp(-uHaze.y * max(cameraPosition.y + 3.5, 0.0));
  float depth = uHaze.x * base * (1.0 - exp(-uHaze.y * slope * range)) / (uHaze.y * slope);
  float veil = 1.0 - exp(-max(depth, 0.0));
  vec3 level = normalize(vec3(dir.x, max(dir.y, 0.012), dir.z));
  // Straight down there is a horizon in every direction, but no sun.
  return mix(color, skyToward(level, normalize(mix(level, dir, smoothstep(0.15, 0.5, -dir.y)))), veil);
}
`

type Hooks = {
  uniforms?: Record<string, T.IUniform>
  vertexPars?: string
  /** Runs after `transformed` exists, before skinning and projection. */
  displace?: string
  fragmentPars?: string
  /** Runs after the tint is applied. May write diffuseColor, `slope` with `slopeUv`, `surfaceRoughness`, `surfaceMetal`, `occlusion`, `glow`. */
  surface?: string
  /** Replaces the direct lighting function. Declared after the physical lighting chunk. */
  lighting?: string
  /** Runs once the shading normal is final, before any light is evaluated. */
  prepare?: string
  /** Runs on the lit colour before haze. */
  finish?: string
  /** 0 keeps the pixel out of screen-space reflections, 1 makes it a mirror. */
  mirror?: string
  /** Dissolves the surface where it would hide the skater. */
  parts?: boolean
  key: string
}

const dissolve = /* glsl */`
uniform vec3 uHero;
uniform float uClose;
bool hidesHero() {
  vec3 axis = uHero - cameraPosition;
  float reach = length(axis);
  axis /= reach;
  vec3 at = vWorld - cameraPosition;
  float along = dot(at, axis);
  float radius = mix(0.3, 1.35, clamp(along / reach, 0.0, 1.0)) * mix(1.0, 0.6, uClose);
  float keep = smoothstep(radius * 0.7, radius * 1.35, length(at - axis * along));
  keep = max(keep, smoothstep(reach - 1.0, reach - 0.3, along));
  // Whatever the lens is about to pass through goes first.
  keep = min(keep, smoothstep(0.7, 2.6, length(at) + 2.6 * uClose));
  return keep < 0.999 && keep <= fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
}
`

// Street light after dark: the two nearest lamp posts, and the coloured wash of the shop signs.
const lampPars = /* glsl */`
${courseShader}
float lampFalloff(vec3 to) {
  float d = dot(to, to);
  return smoothstep(150.0, 20.0, d) / (1.0 + d * 0.085);
}
`
const lampLight = /* glsl */`
#if defined(RE_Direct)
if (uDusk > 0.01) {
  float lampS = -vWorld.z;
  float lampK = floor((lampS - ${LAMP.offset.toFixed(1)}) / ${LAMP.spacing.toFixed(1)} + 0.5);
  float lampSide = lampS > lampK * ${LAMP.spacing.toFixed(1)} + ${LAMP.offset.toFixed(1)} ? 1.0 : -1.0;
  IncidentLight lamp;
  lamp.visible = true;
  for (int i = 0; i < 3; i++) {
    vec3 toLamp;
    if (i < 2) {
      float at = (lampK + lampSide * float(i)) * ${LAMP.spacing.toFixed(1)} + ${LAMP.offset.toFixed(1)};
      toLamp = vec3(courseCenter(at) + ${LAMP.across.toFixed(2)}, ${LAMP.height.toFixed(2)}, -at) - vWorld;
      lamp.color = vec3(1.0, 0.62, 0.3) * 13.0 * lampFalloff(toLamp);
    } else {
      toLamp = vec3(courseCenter(lampS) + 11.8, 2.3, vWorld.z + 0.4) - vWorld;
      vec3 hue = 0.5 + 0.5 * cos(6.2831853 * (lampS * 0.036 + vec3(0.92, 0.25, 0.55)));
      lamp.color = mix(hue, vec3(1.0, 0.2, 0.62), 0.35) * 5.5 / (1.0 + dot(toLamp, toLamp) * 0.05);
    }
    lamp.color *= uDusk;
    lamp.direction = normalize((viewMatrix * vec4(toLamp, 0.0)).xyz);
    ReflectedLight street = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
    RE_Direct_Physical(lamp, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, street);
    reflectedLight.directDiffuse += street.directDiffuse;
    reflectedLight.directSpecular += min(street.directSpecular * 0.6, vec3(1.4));
  }
}
#endif
`

// Tangent-space relief without stored tangents. Texture rows run downward, so the green axis is flipped.
const relief = /* glsl */`
vec3 bendNormal(vec3 n, vec2 slope, vec2 uv) {
  vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
  vec2 ux = dFdx(uv), uy = dFdy(uv);
  vec3 a = cross(dy, n), b = cross(n, dx);
  vec3 t = a * ux.x + b * uy.x;
  vec3 s = a * ux.y + b * uy.y;
  float size = max(dot(t, t), dot(s, s));
  float invert = size == 0.0 ? 0.0 : inversesqrt(size);
  return normalize(n + (t * slope.x - s * slope.y) * invert * (gl_FrontFacing ? 1.0 : -1.0));
}
vec2 slopeOf(vec2 packed) {
  vec2 n = packed * 2.0 - 1.0;
  return n / sqrt(max(1.0 - dot(n, n), 0.04));
}
`

// Every colour of the sky fades linearly from sunset to night, so mixing two filtered maps equals filtering the sky in between.
const skyLight = /* glsl */`
uniform samplerCube uNightLight;
vec4 skyLight(vec3 dir, float lod) {
  if (uDusk <= 0.0) return textureLod(envMap, dir, lod);
  if (uDusk >= 1.0) return textureLod(uNightLight, dir, lod);
  return mix(textureLod(envMap, dir, lod), textureLod(uNightLight, dir, lod), uDusk);
}
${T.ShaderChunk.envmap_physical_pars_fragment.replaceAll('textureLod( envMap,', 'skyLight(')}
`

/** Adds shared haze, vertex occlusion and surface hooks to a standard material. */
export function weather<M extends T.MeshStandardMaterial>(material: M, hooks: Hooks): M {
  material.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, atmosphere, hooks.uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWorld;
        uniform float uTime;
        uniform float uWind;
        ${hooks.vertexPars ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        ${hooks.displace ?? ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 weatherPosition = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          weatherPosition = instanceMatrix * weatherPosition;
        #endif
        vWorld = (modelMatrix * weatherPosition).xyz;`)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vWorld;
        uniform float uTime;
        uniform float uDusk;
        ${skyModel}
        ${lampPars}
        ${relief}
        ${hooks.parts ? dissolve : ''}
        ${hooks.fragmentPars ?? ''}`)
      .replace('#include <color_fragment>', `
        ${hooks.parts ? 'if (hidesHero()) discard;' : ''}
        float occlusion = 1.0;
        vec3 glow = vec3(0.0);
        #if defined( USE_COLOR_ALPHA )
          diffuseColor.rgb *= vColor.rgb;
          occlusion = vColor.a;
        #elif defined( USE_COLOR )
          diffuseColor.rgb *= vColor;
        #endif
        vec2 slope = vec2(0.0);
        vec2 slopeUv = vec2(0.0);
        float surfaceRoughness = roughness;
        float surfaceMetal = metalness;
        ${hooks.surface ?? ''}`)
      .replace('#include <envmap_physical_pars_fragment>', skyLight)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = surfaceRoughness;')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = surfaceMetal;')
      .replace('#include <normal_fragment_maps>', 'normal = bendNormal(normal, slope, slopeUv);')
      .replace('#include <emissivemap_fragment>', `totalEmissiveRadiance += glow;
        ${hooks.prepare ?? ''}`)
      .replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
        ${hooks.lighting ?? ''}`)
      .replace('#include <lights_fragment_maps>', `${lampLight}
        #include <lights_fragment_maps>`)
      .replace('#include <aomap_fragment>', `
        reflectedLight.indirectDiffuse *= occlusion;
        reflectedLight.indirectSpecular *= mix(occlusion, 1.0, 0.25);
        reflectedLight.directDiffuse *= mix(1.0, occlusion, 0.35);`)
      .replace('#include <opaque_fragment>', `
        ${hooks.finish ?? ''}
        #include <opaque_fragment>
        gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vWorld);
        ${hooks.mirror ? `gl_FragColor.a = 1.0 - clamp(${hooks.mirror}, 0.0, 1.0);` : ''}`)
      .replace('#include <tonemapping_fragment>', '')
      .replace('#include <colorspace_fragment>', '')
  }
  material.customProgramCacheKey = () => hooks.key
  return material
}

/**
 * Lighting for flat ground. Shadows and colour come from the raised key light, but the glare is placed
 * under the disc the player can actually see, low on the horizon.
 */
export const groundLighting = /* glsl */`
void directGround(const in IncidentLight light, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 c, const in PhysicalMaterial m, inout ReflectedLight r) {
  vec3 kept = r.directSpecular;
  RE_Direct_Physical(light, p, n, v, c, m, r);
  r.directSpecular = kept;
  IncidentLight disc = light;
  disc.direction = normalize((viewMatrix * vec4(uSunDirection, 0.0)).xyz);
  ReflectedLight glare = ReflectedLight(vec3(0.0), vec3(0.0), vec3(0.0), vec3(0.0));
  RE_Direct_Physical(disc, p, n, v, c, m, glare);
  // Capped so the paint and the hazards on it stay readable while skating straight into the sun.
  r.directSpecular += light.color * min(glare.directSpecular / max(light.color, vec3(1e-3)) * 0.55, vec3(0.3));
}
#undef RE_Direct
#define RE_Direct directGround
`

/** Darkening where the skates and the body sit close to a surface. Expects the ground shading hooks. */
export const contactShadow = /* glsl */`
uniform vec3 uFeet[2];
uniform vec3 uHero;
float contactAt(vec3 world) {
  float shade = 0.0;
  for (int i = 0; i < 2; i++) {
    vec3 d = uFeet[i] - world;
    shade = max(shade, smoothstep(0.27, 0.03, length(d.xz * vec2(1.0, 0.7))) * smoothstep(0.42, 0.0, d.y) * step(-0.1, d.y));
  }
  vec3 body = uHero - world;
  float under = smoothstep(0.85, 0.05, length(body.xz)) * smoothstep(2.2, 0.75, body.y) * step(0.0, body.y);
  return 1.0 - (1.0 - 0.66 * shade) * (1.0 - 0.3 * under);
}
`
