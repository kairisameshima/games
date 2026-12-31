import * as T from 'three'
import { CLIMATES, type Mood } from './moods.ts'
import { courseShader } from './path.ts'
import { VENUES, type Venue } from './route.ts'

// One sky model drives the dome, the fog, the water reflections and the image-based light,
// so distant geometry dissolves into exactly the colour behind it.
const first = CLIMATES.pier.day

/** GLSL that does something else in every place: the statements of the one whose index into VENUES a uniform holds. */
export function perPlace(statements: Readonly<Record<Venue, string>>, uniform = 'uVenue'): string {
  return VENUES.map((venue, i) => `${i < VENUES.length - 1 ? `if (${uniform} < ${i}.5) ` : ''}{ ${statements[venue]} }`).join(' else ')
}

export const atmosphere = {
  uSunDirection: { value: first.sun.clone() },
  uZenith: { value: first.zenith.clone() },
  uUpper: { value: first.upper.clone() },
  uLower: { value: first.lower.clone() },
  uHorizon: { value: first.horizon.clone() },
  uSunward: { value: first.sunward.clone() },
  uGlow: { value: first.glow.clone() },
  uDisc: { value: first.disc.clone() },
  uCloudLight: { value: first.cloudLight.clone() },
  uCloudShade: { value: first.cloudShade.clone() },
  uSea: { value: first.sea.clone() },
  uHaze: { value: first.haze.clone() },
  uDusk: { value: 0 },
  /** Light of the street lamps, light of the houses, and the share of the latter that changes its colour. */
  uLamp: { value: first.lamp.clone() },
  uWash: { value: first.wash.clone() },
  uMotley: { value: first.motley },
  /** Light that moves with the water above. */
  uRipples: { value: first.ripples },
  /** 1 under an open sky with clouds and stars, 0 under water. */
  uOpen: { value: 1 },
  /** Half the width of the water below the track, 0 for an open sea, or below 0 the line to the left of the track where it begins. */
  uPool: { value: 0 },
  /** Which place the track is painted for, as an index into VENUES. */
  uVenue: { value: 0 },
  /** The tunnel ahead or around her: its two ends in metres along the course, and the colour of its lights. */
  uTunnel: { value: new T.Vector2(1e5, 1e5 + 1) },
  uTunnelLight: { value: new T.Color() },
  /** Image-based light at night. The scene environment holds the one of the day. */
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

/** Lamp posts repeat along the promenade, so shaders can find the nearest ones by arithmetic. So do the lights in a tunnel. */
export const LAMP = { spacing: 14, offset: 7, across: 4.86, height: 3.3 }
export const TUNNEL_RINGS = { spacing: 4.6, height: 4.6 }

export const keyDirection = first.shine.clone()
export const keyColor = first.key.clone()

const colors: [T.Color, 'zenith' | 'upper' | 'lower' | 'horizon' | 'sunward' | 'glow' | 'disc' | 'cloudLight' | 'cloudShade' | 'sea' | 'key' | 'lamp' | 'wash'][] = [
  [atmosphere.uZenith.value, 'zenith'], [atmosphere.uUpper.value, 'upper'], [atmosphere.uLower.value, 'lower'],
  [atmosphere.uHorizon.value, 'horizon'], [atmosphere.uSunward.value, 'sunward'], [atmosphere.uGlow.value, 'glow'],
  [atmosphere.uDisc.value, 'disc'], [atmosphere.uCloudLight.value, 'cloudLight'], [atmosphere.uCloudShade.value, 'cloudShade'],
  [atmosphere.uSea.value, 'sea'], [keyColor, 'key'], [atmosphere.uLamp.value, 'lamp'], [atmosphere.uWash.value, 'wash'],
]

/** Sets the light, `dusk` of the way from one mood (0) to a darker one (1). */
export function setTimeOfDay(day: Mood, night: Mood, dusk: number, time: number): void {
  const { lerp } = T.MathUtils
  for (const [target, key] of colors) target.lerpColors(day[key], night[key], dusk)
  atmosphere.uSunDirection.value.lerpVectors(day.sun, night.sun, dusk).normalize()
  keyDirection.lerpVectors(day.shine, night.shine, dusk).normalize()
  atmosphere.uHaze.value.lerpVectors(day.haze, night.haze, dusk)
  atmosphere.uMotley.value = lerp(day.motley, night.motley, dusk)
  atmosphere.uRipples.value = lerp(day.ripples, night.ripples, dusk)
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

// Light with a place of its own: the two nearest lamp posts and the wash of the houses after dark, the rings of a tunnel, and light that falls through moving water.
const lampPars = /* glsl */`
uniform vec3 uLamp;
uniform vec3 uWash;
uniform float uMotley;
uniform float uRipples;
uniform vec2 uTunnel;
uniform vec3 uTunnelLight;
${courseShader}
float lampFalloff(vec3 to) {
  float d = dot(to, to);
  return (1.0 - smoothstep(20.0, 150.0, d)) / (1.0 + d * 0.085);
}
// 1 inside a tunnel, fading over the first metres behind both ends.
float insideTunnel(vec3 at) {
  float s = -at.z;
  return smoothstep(uTunnel.x - 0.5, uTunnel.x + 6.0, s) * (1.0 - smoothstep(uTunnel.y - 6.0, uTunnel.y + 0.5, s));
}
// Bright lines where the surface of the water gathers the sun. Two layers of folded waves that drift apart.
float ripplesAt(vec3 at) {
  vec2 p = at.xz * 0.55 + at.y * vec2(0.2, 0.34);
  vec2 q = p;
  float sum = 0.0;
  for (int i = 0; i < 3; i++) {
    float t = uTime * (0.55 + 0.12 * float(i));
    q = p + vec2(cos(t - q.x) + sin(t + q.y), sin(t - q.y) + cos(t + q.x));
    sum += 1.0 / (0.35 + length(vec2(p.x / (sin(q.x + t) * 6.0 + 6.6), p.y / (cos(q.y + t) * 6.0 + 6.6))));
  }
  return clamp(sum * 0.3 - 0.25, 0.0, 1.6);
}
`
const lampLight = /* glsl */`
#if defined(RE_Direct)
float inside = insideTunnel(vWorld);
// No sun gets in there, and hardly any sky.
reflectedLight.directDiffuse *= 1.0 - inside;
reflectedLight.directSpecular *= 1.0 - inside;
if (uRipples > 0.01) reflectedLight.directDiffuse *= 1.0 + uRipples * (1.0 - inside) * (1.7 * ripplesAt(vWorld) - 0.45);
if (uDusk > 0.01 || inside > 0.0) {
  float lampS = -vWorld.z;
  // Rings above her take the place of the lamp posts in a tunnel.
  float spacing = inside > 0.0 ? ${TUNNEL_RINGS.spacing.toFixed(1)} : ${LAMP.spacing.toFixed(1)};
  float offset = inside > 0.0 ? uTunnel.x : ${LAMP.offset.toFixed(1)};
  float lampK = floor((lampS - offset) / spacing + 0.5);
  float lampSide = lampS > lampK * spacing + offset ? 1.0 : -1.0;
  IncidentLight lamp;
  lamp.visible = true;
  for (int i = 0; i < 3; i++) {
    vec3 toLamp;
    if (i < 2) {
      float at = (lampK + lampSide * float(i)) * spacing + offset;
      if (inside > 0.0) {
        toLamp = vec3(courseCenter(at), ${TUNNEL_RINGS.height.toFixed(1)}, -at) - vWorld;
        lamp.color = uTunnelLight * inside / (1.0 + dot(toLamp, toLamp) * 0.12);
      } else {
        toLamp = vec3(courseCenter(at) + ${LAMP.across.toFixed(2)}, ${LAMP.height.toFixed(2)}, -at) - vWorld;
        lamp.color = uLamp * uDusk * lampFalloff(toLamp);
      }
    } else {
      toLamp = vec3(courseCenter(lampS) + 11.8, 2.3, vWorld.z + 0.4) - vWorld;
      vec3 hue = 0.5 + 0.5 * cos(6.2831853 * (lampS * 0.036 + vec3(0.92, 0.25, 0.55)));
      lamp.color = mix(uWash, hue, uMotley) * uDusk * (1.0 - inside) * 5.5 / (1.0 + dot(toLamp, toLamp) * 0.05);
    }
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

// Every colour of the sky fades linearly from day to night, so mixing two filtered maps equals filtering the sky in between.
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
        // Multisampled edges read these values far outside of the triangle. Below 0 a pixel turns black, and above 1 metal divides by zero.
        #if defined( USE_COLOR_ALPHA )
          diffuseColor.rgb *= clamp(vColor.rgb, 0.0, 1.0);
          occlusion = clamp(vColor.a, 0.0, 1.0);
        #elif defined( USE_COLOR )
          diffuseColor.rgb *= clamp(vColor.rgb, 0.0, 1.0);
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
        float skyShare = 1.0 - 0.88 * insideTunnel(vWorld);
        reflectedLight.indirectDiffuse *= occlusion * skyShare;
        reflectedLight.indirectSpecular *= mix(occlusion, 1.0, 0.25) * skyShare;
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

/** Turns a surface into polished gold that keeps its light and dark parts. A band of light runs over it, so that it is seen from afar. */
export const gilding = /* glsl */`
void gild(inout vec3 color, inout vec3 shine, inout float rough, inout float metal, vec3 world) {
  float light = sqrt(clamp(dot(color, vec3(0.3, 0.59, 0.11)), 0.0, 1.0));
  float band = fract(dot(world, vec3(0.11, 0.19, 0.24)) - uTime * 0.55);
  float sheen = smoothstep(0.72, 0.9, band) * (1.0 - smoothstep(0.9, 1.0, band));
  color = mix(vec3(0.42, 0.17, 0.02), vec3(1.0, 0.62, 0.13), light);
  shine = vec3(1.0, 0.50, 0.05) * (0.10 + 0.22 * light + 0.75 * sheen) * mix(1.0, 1.9, uDusk) + vec3(1.0, 0.62, 0.15) * min(dot(shine, vec3(0.33)), 2.0) * 0.5;
  rough = 0.26;
  metal = 0.7;
}
`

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
    shade = max(shade, (1.0 - smoothstep(0.03, 0.27, length(d.xz * vec2(1.0, 0.7)))) * (1.0 - smoothstep(0.0, 0.42, d.y)) * step(-0.1, d.y));
  }
  vec3 body = uHero - world;
  float under = (1.0 - smoothstep(0.05, 0.85, length(body.xz))) * (1.0 - smoothstep(0.75, 2.2, body.y)) * step(0.0, body.y);
  return 1.0 - (1.0 - 0.66 * shade) * (1.0 - 0.3 * under);
}
`
