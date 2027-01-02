import * as T from 'three'
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js'
import { atmosphere, skyModel } from './atmosphere.ts'
import { handheld } from './device.ts'
import { trueDepth } from './recede.ts'
import { spread } from './spread.ts'
import { SEA_LEVEL, seaSlope } from './water.ts'

const BLOOM_LEVELS = 6
/** Layer on which only the lights and the part that is being rehearsed are seen. */
const REHEARSAL = 1
const SAMPLES = handheld ? 2 : 4

const vertexShader = /* glsl */`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`

// Depth reconstruction shared by every pass that needs geometry.
const geometry = /* glsl */`
uniform highp sampler2D uDepth;
uniform mat4 uProjectionInverse;
uniform mat4 uCameraWorld;
vec3 viewAt(vec2 uv) {
  float d = texture2D(uDepth, uv).r;
  vec4 p = uProjectionInverse * vec4(vec3(uv, d) * 2.0 - 1.0, 1.0);
  return p.xyz / p.w;
}
float dither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`

const occlusionShader = /* glsl */`
varying vec2 vUv;
uniform vec2 uTexel;
uniform float uFocal;
uniform sampler2D uScene;
${geometry}
${trueDepth}
// Skin that is set back behind clothes would look like a fold here. Depth and alpha have to come from the same pixel, or a steep change leaves a line.
vec3 placeAt(vec2 uv) {
  vec2 size = vec2(textureSize(uScene, 0));
  vec2 pixel = clamp(floor(uv * size), vec2(0.0), size - 1.0);
  return trueDepth(viewAt((pixel + 0.5) / size), texelFetch(uScene, ivec2(pixel), 0).a);
}
vec3 normalAt(vec3 p, vec2 uv) {
  vec3 l = placeAt(uv - vec2(uTexel.x, 0.0)), r = placeAt(uv + vec2(uTexel.x, 0.0));
  vec3 b = placeAt(uv - vec2(0.0, uTexel.y)), t = placeAt(uv + vec2(0.0, uTexel.y));
  vec3 dx = abs(l.z - p.z) < abs(r.z - p.z) ? p - l : r - p;
  vec3 dy = abs(b.z - p.z) < abs(t.z - p.z) ? p - b : t - p;
  return normalize(cross(dx, dy));
}
void main() {
  vec3 p = placeAt(vUv);
  if (-p.z > 70.0) { gl_FragColor = vec4(1.0, -p.z, 0.0, 1.0); return; }
  vec3 n = normalAt(p, vUv);
  vec3 v = normalize(-p);
  float radius = clamp(0.55 + 0.02 * -p.z, 0.55, 1.4);
  float reach = min(radius * uFocal / -p.z, 0.16);
  float noise = dither(gl_FragCoord.xy);
  float visibility = 0.0;
  // Horizon-based ambient occlusion: two slices, four steps each way.
  for (int s = 0; s < 2; s++) {
    float phi = (float(s) + noise) * 1.5707963;
    vec2 dir = vec2(cos(phi), sin(phi));
    vec3 axis = normalize(cross(vec3(dir, 0.0), v));
    vec3 plane = n - axis * dot(n, axis);
    float weight = length(plane);
    vec3 tangent = cross(v, axis);
    float gamma = sign(dot(plane, tangent)) * acos(clamp(dot(plane, v) / max(weight, 1e-4), -1.0, 1.0));
    vec2 horizon = vec2(-1.0);
    for (int i = 0; i < 4; i++) {
      float t = (float(i) + 0.35 + 0.65 * fract(noise * 7.31 + float(s) * 0.5)) / 4.0;
      vec2 offset = dir * reach * t * t * vec2(uTexel.x / uTexel.y, 1.0);
      for (int side = 0; side < 2; side++) {
        vec3 d = placeAt(vUv + offset * (side == 0 ? 1.0 : -1.0)) - p;
        float len = length(d);
        float falloff = clamp(1.0 - len / radius, 0.0, 1.0);
        float c = mix(-1.0, dot(d / max(len, 1e-4), v), falloff);
        if (side == 0) horizon.x = max(horizon.x, c); else horizon.y = max(horizon.y, c);
      }
    }
    float h1 = -acos(clamp(horizon.y, -1.0, 1.0)), h2 = acos(clamp(horizon.x, -1.0, 1.0));
    h1 = gamma + max(h1 - gamma, -1.5707963);
    h2 = gamma + min(h2 - gamma, 1.5707963);
    float s1 = sin(gamma), c1 = cos(gamma);
    visibility += weight * 0.25 * ((c1 + 2.0 * h1 * s1 - cos(2.0 * h1 - gamma)) + (c1 + 2.0 * h2 * s1 - cos(2.0 * h2 - gamma)));
  }
  gl_FragColor = vec4(clamp(visibility * 0.5, 0.0, 1.0), -p.z, 0.0, 1.0);
}
`

const occlusionBlur = /* glsl */`
varying vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uStep;
void main() {
  vec2 centre = texture2D(uSource, vUv).rg;
  float total = centre.r, weight = 1.0;
  for (int i = -3; i <= 3; i++) {
    if (i == 0) continue;
    vec2 s = texture2D(uSource, vUv + uStep * float(i)).rg;
    float w = exp(-float(i * i) * 0.14) * exp(-abs(s.g - centre.g) * 14.0 / max(centre.g * 0.35, 0.5));
    total += s.r * w;
    weight += w;
  }
  gl_FragColor = vec4(total / weight, centre.g, 0.0, 1.0);
}
`

// Reflections for polished ground. Surfaces opt in through the alpha of the scene target.
const mirrorShader = /* glsl */`
varying vec2 vUv;
uniform sampler2D uScene;
uniform mat4 uProjection;
uniform mat4 uView;
uniform float uTime;
${geometry}
${skyModel}
${seaSlope}
void main() {
  float gloss = 1.0 - texture2D(uScene, vUv).a;
  if (gloss < 0.01) { gl_FragColor = vec4(0.0); return; }
  vec3 p = viewAt(vUv);
  vec3 world = (uCameraWorld * vec4(p, 1.0)).xyz;
  vec2 tilt = vec2(0.0);
  bool sea = world.y < ${(SEA_LEVEL + 0.4).toFixed(1)};
  if (sea) tilt = seaSample(world.xz, uTime, -p.z).xy * 0.5 / (1.0 - p.z * 0.03);
  vec3 up = normalize((uView * vec4(-tilt.x, 1.0, -tilt.y, 0.0)).xyz);
  vec3 v = normalize(p);
  float noise = dither(gl_FragCoord.xy);
  vec3 r = normalize(reflect(v, up) + (vec3(noise, fract(noise * 13.7), fract(noise * 31.1)) - 0.5) * 0.035);
  float fresnel = 0.05 + 0.95 * pow(1.0 - clamp(dot(-v, up), 0.0, 1.0), 5.0);
  // Seen from above, water mirrors too little to be worth the smears of a ray that only grazes something.
  if (sea) fresnel *= smoothstep(0.052, 0.09, fresnel);
  if (fresnel < 0.01) { gl_FragColor = vec4(0.0); return; }
  float reach = 0.12 + -p.z * 0.03;
  vec3 q = p + up * 0.02;
  vec3 hit = vec3(0.0);
  float found = 0.0;
  float travelled = 0.0;
  float stride = reach * (0.6 + 0.8 * noise);
  for (int i = 0; i < 26; i++) {
    q += r * stride;
    travelled += stride;
    stride *= 1.2;
    vec4 clip = uProjection * vec4(q, 1.0);
    vec2 uv = clip.xy / clip.w * 0.5 + 0.5;
    if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0 || q.z > -0.1) break;
    float behind = viewAt(uv).z - q.z;
    if (behind > 0.0 && behind < stride * 1.6 + 0.2) {
      vec3 a = q - r * stride / 1.2, b = q;
      for (int k = 0; k < 5; k++) {
        vec3 m = (a + b) * 0.5;
        clip = uProjection * vec4(m, 1.0);
        uv = clip.xy / clip.w * 0.5 + 0.5;
        if (viewAt(uv).z > m.z) b = m; else a = m;
      }
      vec4 s = texture2D(uScene, uv);
      vec2 edge = smoothstep(0.0, 0.08, uv) * smoothstep(0.0, 0.08, 1.0 - uv);
      found = edge.x * edge.y * (1.0 - smoothstep(5.0, 24.0, travelled));
      hit = min(s.rgb, vec3(12.0));
      break;
    }
  }
  vec3 worldRay = (uCameraWorld * vec4(r, 0.0)).xyz;
  // The image-based light already added the sky here, so swap it for what is really in the way.
  gl_FragColor = vec4((hit - skyGradient(worldRay)) * found * fresnel * gloss, 1.0);
}
`

const mirrorBlur = /* glsl */`
varying vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uStep;
void main() {
  vec3 total = vec3(0.0);
  float weight = 0.0;
  for (int i = -4; i <= 4; i++) {
    float w = exp(-float(i * i) * 0.12);
    total += texture2D(uSource, vUv + uStep * float(i)).rgb * w;
    weight += w;
  }
  gl_FragColor = vec4(total / weight, 1.0);
}
`

const resolveShader = /* glsl */`
varying vec2 vUv;
uniform sampler2D uScene;
uniform sampler2D uOcclusion;
uniform sampler2D uMirror;
uniform vec2 uHalfTexel;
${geometry}
${trueDepth}
void main() {
  vec4 drawn = texture2D(uScene, vUv);
  vec3 color = drawn.rgb;
  float z = -trueDepth(viewAt(vUv), drawn.a).z;
  // Depth-aware upsample keeps half-resolution shading from bleeding over silhouettes.
  float ao = 0.0, weight = 1e-4;
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(float(i & 1), float(i >> 1)) - 0.5;
    vec2 s = texture2D(uOcclusion, vUv + o * uHalfTexel).rg;
    float w = 1.0 / (0.02 + abs(s.g - z));
    ao += s.r * w;
    weight += w;
  }
  ao = mix(1.0, ao / weight, (1.0 - smoothstep(30.0, 60.0, z)));
  float bright = dot(color, vec3(0.2126, 0.7152, 0.0722));
  // Occlusion belongs to ambient light, so strongly lit pixels keep most of their energy.
  vec3 tinted = mix(vec3(ao), vec3(1.0), (1.0 - ao) * color / (bright + 0.4) * 0.35);
  color *= mix(tinted, vec3(1.0), smoothstep(0.7, 3.2, bright) * 0.75);
  color += texture2D(uMirror, vUv).rgb;
  gl_FragColor = vec4(max(color, 0.0), z);
}
`

// Reconstructs camera motion per pixel. The rider moves with the camera and must stay crisp.
const motionShader = /* glsl */`
varying vec2 vUv;
uniform sampler2D uColor;
uniform mat4 uPrevious;
uniform vec3 uRider;
uniform float uReach;
uniform vec4 uWords;
uniform float uFloor;
uniform float uShutter;
uniform float uAspect;
${geometry}
float guard(vec3 world) {
  vec3 d = (world - uRider) * vec3(1.0, 0.72, 1.0);
  float words = uWords.w * (1.0 - smoothstep(1.8, 2.0, distance(world, uWords.xyz)));
  return max(words, (1.0 - smoothstep(uReach, uReach + 0.25, length(d))) * smoothstep(0.015, 0.05, world.y - uFloor));
}
vec3 worldAt(vec2 uv) { return (uCameraWorld * vec4(viewAt(uv), 1.0)).xyz; }
void main() {
  vec4 centre = texture2D(uColor, vUv);
  float noise = dither(gl_FragCoord.xy);
  vec3 world = worldAt(vUv);
  vec4 before = uPrevious * vec4(world, 1.0);
  vec2 velocity = (vUv - (before.xy / before.w * 0.5 + 0.5)) * uShutter;
  float len = length(velocity * vec2(uAspect, 1.0));
  velocity *= min(1.0, 0.045 / max(len, 1e-5)) * (1.0 - guard(world));
  if (length(velocity) < 0.0004) { gl_FragColor = vec4(centre.rgb, 1.0); return; }
  vec3 total = centre.rgb;
  float weight = 1.0;
  for (int i = 0; i < 9; i++) {
    float t = (float(i) + noise) / 9.0 - 0.5;
    vec2 uv = vUv + velocity * t;
    float w = 1.0 - guard(worldAt(uv));
    total += texture2D(uColor, uv).rgb * w;
    weight += w;
  }
  gl_FragColor = vec4(total / weight, 1.0);
}
`

const lens = /* glsl */`
uniform float uFocus;
uniform float uAperture;
// A band around the focus distance stays perfectly sharp, so the whole figure holds.
float disc(float z) { return clamp(abs(z - uFocus) / z * uAperture - 0.14, 0.0, 1.0); }
`

// Lens blur for the title. The first pass scatters wide, the second closes the gaps between its samples.
const lensShader = /* glsl */`
varying vec2 vUv;
uniform sampler2D uColor;
uniform float uAspect;
uniform float uSpread;
${lens}
void main() {
  vec4 centre = texture2D(uColor, vUv);
  float own = disc(centre.a);
  vec3 total = centre.rgb;
  float weight = 1.0;
  const int TAPS = 48;
  for (int i = 0; i < TAPS; i++) {
    float r = sqrt((float(i) + 0.5) / float(TAPS));
    float a = float(i) * 2.399963;
    vec4 s = texture2D(uColor, vUv + vec2(cos(a) / uAspect, sin(a)) * r * uSpread);
    // A sample counts only if its own blur disc reaches this pixel.
    float reach = s.a > centre.a ? min(disc(s.a), own) : disc(s.a);
    float w = smoothstep(r - 0.14, r + 0.14, reach) * (1.0 + 0.3 * min(dot(s.rgb, vec3(0.33)), 6.0));
    total += min(s.rgb, vec3(24.0)) * w;
    weight += w;
  }
  gl_FragColor = vec4(total / weight, centre.a);
}
`

// Half-size source for the lens blur of the short path. Keeping the farthest of four texels stops the skater from bleeding into the backdrop.
const shrinkShader = /* glsl */`
varying vec2 vUv;
uniform sampler2D uScene;
uniform vec2 uTexel;
${geometry}
void main() {
  float z = 0.0;
  vec2 at = vUv;
  for (int i = 0; i < 4; i++) {
    vec2 uv = vUv + (vec2(float(i & 1), float(i >> 1)) - 0.5) * uTexel;
    float d = -viewAt(uv).z;
    if (d > z) { z = d; at = uv; }
  }
  gl_FragColor = vec4(texture2D(uScene, at).rgb, z);
}
`

const downShader = /* glsl */`
varying vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uFirst;
// Tests the bits, because compilers may assume that a float is always a number.
bool broken(float x) { return (floatBitsToUint(x) & 0x7f800000u) == 0x7f800000u; }
vec3 tap(vec2 o) {
  vec3 c = texture2D(uSource, vUv + o * uTexel).rgb;
  if (uFirst < 0.5) return c;
  // One pixel that is infinite or not a number would spread through the levels and black out the screen.
  if (broken(c.r) || broken(c.g) || broken(c.b)) return vec3(0.0);
  // Karis weight stops single hot pixels from flickering.
  return c / (1.0 + max(c.r, max(c.g, c.b)) * 0.18);
}
void main() {
  vec3 a = tap(vec2(-1.0, -1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0, 1.0));
  vec3 b = tap(vec2(-2.0, -2.0)) + tap(vec2(2.0, -2.0)) + tap(vec2(-2.0, 2.0)) + tap(vec2(2.0, 2.0));
  vec3 c = tap(vec2(0.0, -2.0)) + tap(vec2(0.0, 2.0)) + tap(vec2(-2.0, 0.0)) + tap(vec2(2.0, 0.0));
  gl_FragColor = vec4(a * 0.125 + b * 0.03125 + c * 0.0625 + tap(vec2(0.0)) * 0.125, 1.0);
}
`

const upShader = /* glsl */`
varying vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uSpread;
void main() {
  vec3 total = texture2D(uSource, vUv).rgb * 4.0;
  for (int i = 0; i < 4; i++) {
    vec2 d = vec2(i < 2 ? 1.0 : -1.0, (i & 1) == 0 ? 1.0 : -1.0) * uTexel;
    total += texture2D(uSource, vUv + d).rgb;
    total += texture2D(uSource, vUv + (i < 2 ? vec2(d.x, 0.0) * (i == 0 ? 1.0 : -1.0) : vec2(0.0, d.y))).rgb * 2.0;
  }
  gl_FragColor = vec4(total / 16.0 * uSpread, 1.0);
}
`

// Light shafts: march toward the sun through the sky mask left by the silhouettes.
const shaftShader = /* glsl */`
varying vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uSun;
uniform float uAspect;
${geometry}
void main() {
  vec2 stride = (uSun - vUv) / 28.0;
  vec2 uv = vUv + stride * dither(gl_FragCoord.xy);
  vec3 total = vec3(0.0);
  float decay = 1.0;
  for (int i = 0; i < 28; i++) {
    float open = step(0.99995, texture2D(uDepth, uv).r);
    vec3 c = min(texture2D(uSource, uv).rgb, vec3(9.0));
    float near = exp(-length((uv - uSun) * vec2(uAspect, 1.0)) * 5.0);
    total += c * open * near * decay;
    decay *= 0.965;
    uv += stride;
  }
  gl_FragColor = vec4(total / 28.0, 1.0);
}
`

const gradeShader = /* glsl */`
varying vec2 vUv;
uniform sampler2D uColor;
#ifdef COMPOSE
uniform sampler2D uMirror;
uniform sampler2D uSoft;
${geometry}
${lens}
#endif
uniform sampler2D uBloom;
uniform sampler2D uShafts;
uniform float uExposure;
uniform float uBloomAmount;
uniform float uShaftAmount;
uniform float uSpeed;
uniform float uDusk;
uniform float uTime;
uniform float uAspect;
uniform float uFade;
uniform vec3 uFlash;

// Filmic curve with a long shoulder. Works per channel in a slightly desaturated space
// so bright oranges roll to yellow instead of clipping to flat red.
vec3 curve(vec3 x) {
  const float a = 2.35, b = 0.06, c = 2.25, d = 0.62, e = 0.16;
  return clamp((x * (a * x + b)) / (x * (c * x + d) + e), 0.0, 1.0);
}
vec3 film(vec3 color) {
  const mat3 into = mat3(0.88, 0.055, 0.045, 0.085, 0.885, 0.075, 0.035, 0.06, 0.88);
  const mat3 back = mat3(1.1505, -0.0668, -0.0531, -0.1066, 1.1463, -0.0922, -0.0385, -0.0755, 1.1447);
  return clamp(back * curve(into * color), 0.0, 1.0);
}
vec3 encode(vec3 c) { return mix(c * 12.92, 1.055 * pow(max(c, 0.0031308), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main() {
  vec2 centred = vUv - 0.5;
  float edge = dot(centred, centred);
  vec2 split = centred * edge * (0.0015 + 0.004 * uSpeed);
  vec3 color = vec3(texture2D(uColor, vUv + split).r, texture2D(uColor, vUv).g, texture2D(uColor, vUv - split).b);
  #ifdef COMPOSE
    color += texture2D(uMirror, vUv).rgb;
    if (uAperture > 0.01) color = mix(color, texture2D(uSoft, vUv).rgb, smoothstep(0.0, 0.2, disc(-viewAt(vUv).z)));
  #endif
  vec3 bloom = texture2D(uBloom, vUv).rgb;
  color = mix(color, bloom, uBloomAmount) + bloom * uBloomAmount * 0.25;
  color += texture2D(uShafts, vUv).rgb * uShaftAmount;
  color *= uExposure;
  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = max(mix(vec3(luma), color, 1.12), 0.0);
  // A touch of contrast around middle grey before the shoulder.
  color = pow(color / 0.18, vec3(1.13)) * 0.18;
  color = film(color);
  // Warm highlights against cooler shadows by day, magenta shadows at night.
  float tone = dot(color, vec3(0.2126, 0.7152, 0.0722));
  vec3 shadow = mix(vec3(0.972, 0.99, 1.05), vec3(1.02, 0.97, 1.07), uDusk);
  color *= mix(shadow, vec3(1.018, 1.0, 0.972), smoothstep(0.08, 0.6, tone));
  float vignette = (1.0 - smoothstep(0.24, 0.98, length(centred * vec2(mix(1.0, uAspect, 0.35), 1.0)) * (1.05 + 0.16 * uSpeed)));
  color *= mix(0.62, 1.0, vignette);
  color = mix(color, uFlash, uFade);
  color = encode(color);
  float grain = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 91.7, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  gl_FragColor = vec4(color + grain * (0.012 + 0.012 * (1.0 - tone)), dot(color, vec3(0.299, 0.587, 0.114)));
}
`

// Edge antialiasing after tone mapping catches highlights that multisampling cannot resolve in HDR.
const finishShader = /* glsl */`
varying vec2 vUv;
uniform sampler2D uSource;
uniform vec2 uTexel;
uniform float uSharpen;
void main() {
  vec4 m = texture2D(uSource, vUv);
  float nw = texture2D(uSource, vUv + vec2(-1.0, 1.0) * uTexel).a, ne = texture2D(uSource, vUv + uTexel).a;
  float sw = texture2D(uSource, vUv - uTexel).a, se = texture2D(uSource, vUv + vec2(1.0, -1.0) * uTexel).a;
  float low = min(m.a, min(min(nw, ne), min(sw, se))), high = max(m.a, max(max(nw, ne), max(sw, se)));
  if (high - low > max(0.05, high * 0.14)) {
    vec2 dir = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se));
    float reduce = max((nw + ne + sw + se) * 0.03, 0.0078);
    dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + reduce), -8.0, 8.0) * uTexel;
    vec3 a = 0.5 * (texture2D(uSource, vUv - dir / 6.0).rgb + texture2D(uSource, vUv + dir / 6.0).rgb);
    vec4 b1 = texture2D(uSource, vUv - dir * 0.5), b2 = texture2D(uSource, vUv + dir * 0.5);
    vec3 b = a * 0.5 + 0.25 * (b1.rgb + b2.rgb);
    float luma = dot(b, vec3(0.299, 0.587, 0.114));
    gl_FragColor = vec4(luma < low || luma > high ? a : b, 1.0);
    return;
  }
  vec3 cross = texture2D(uSource, vUv + vec2(uTexel.x, 0.0)).rgb + texture2D(uSource, vUv - vec2(uTexel.x, 0.0)).rgb
             + texture2D(uSource, vUv + vec2(0.0, uTexel.y)).rgb + texture2D(uSource, vUv - vec2(0.0, uTexel.y)).rgb;
  gl_FragColor = vec4(clamp(m.rgb + (m.rgb * 4.0 - cross) * uSharpen, 0.0, 1.0), 1.0);
}
`

type Uniforms = Record<string, T.IUniform>

function pass(fragmentShader: string, uniforms: Uniforms, options: T.ShaderMaterialParameters = {}): FullScreenQuad {
  return new FullScreenQuad(new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms, blending: T.NoBlending, depthTest: false, depthWrite: false, ...options }))
}

function buffer(type: T.TextureDataType, format: T.PixelFormat = T.RGBAFormat): T.WebGLRenderTarget {
  return new T.WebGLRenderTarget(1, 1, { type, format, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter })
}

export type Look = {
  exposure: number
  bloom: number
  speed: number
  shutter: number
  aperture: number
  focus: number
  rider: T.Vector3
  /** Metres around the rider in which everything moves along and stays crisp. */
  reach: number
  /** Where words float in the world, and the share of the speed of the rider at which they move along. */
  words: T.Vector4
  floor: number
  fade: number
  flash: T.Color
}

/** What the frame can afford on top of the scene itself. */
export type Extras = {
  /** Ambient occlusion and motion blur. Without them the frame takes a shorter path with a single full-size pass. */
  depth: boolean
  /** Reflections on the sea and on wet ground. */
  mirror: boolean
}

export class Pipeline {
  extras: Extras
  /** What the sea is made of. */
  readonly waves: T.IUniform<T.Texture | null> = { value: null }
  readonly scene = new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, samples: SAMPLES, depthTexture: new T.DepthTexture(1, 1, T.UnsignedIntType) })
  private readonly renderer: T.WebGLRenderer
  private readonly occlusion = [buffer(T.HalfFloatType, T.RGFormat), buffer(T.HalfFloatType, T.RGFormat)]
  private readonly mirror = [buffer(T.HalfFloatType), buffer(T.HalfFloatType)]
  private readonly lit = buffer(T.HalfFloatType)
  private readonly moved = buffer(T.HalfFloatType)
  private readonly shafts = buffer(T.HalfFloatType)
  private readonly graded = buffer(T.UnsignedByteType)
  private readonly soft = [buffer(T.HalfFloatType), buffer(T.HalfFloatType)]
  private readonly black = new T.DataTexture(new Uint8Array(4), 1, 1)
  private readonly bloom = Array.from({ length: BLOOM_LEVELS }, () => buffer(T.HalfFloatType))
  private readonly common = {
    uDepth: { value: this.scene.depthTexture },
    uProjection: { value: new T.Matrix4() },
    uProjectionInverse: { value: new T.Matrix4() },
    uCameraWorld: { value: new T.Matrix4() },
    uView: { value: new T.Matrix4() },
    uAspect: { value: 1 },
  }
  private readonly previous = new T.Matrix4()
  private readonly current = new T.Matrix4()
  private readonly sun = new T.Vector3()
  private hasHistory = false
  /** Size of one pixel at full and at half resolution, in texture coordinates. */
  private readonly texel = new T.Vector2()
  private readonly half = new T.Vector2()
  private readonly occlusionPass = pass(occlusionShader, { ...this.common, uScene: { value: this.scene.texture }, uTexel: { value: this.half }, uFocal: { value: 1 } })
  private readonly occlusionBlurPass = pass(occlusionBlur, { uSource: { value: null }, uStep: { value: new T.Vector2() } })
  private readonly mirrorPass = pass(mirrorShader, { ...atmosphere, ...this.common, uScene: { value: this.scene.texture }, uWaves: this.waves })
  private readonly mirrorBlurPass = pass(mirrorBlur, { uSource: { value: null }, uStep: { value: new T.Vector2() } })
  private readonly resolvePass = pass(resolveShader, {
    ...this.common, uScene: { value: this.scene.texture }, uOcclusion: { value: this.occlusion[0].texture }, uMirror: { value: this.mirror[0].texture }, uHalfTexel: { value: this.half },
  })
  private readonly motionPass = pass(motionShader, {
    ...this.common, uColor: { value: this.lit.texture }, uPrevious: { value: this.previous }, uRider: { value: new T.Vector3() }, uReach: { value: 1 }, uWords: { value: new T.Vector4() }, uFloor: { value: 0 },
    uShutter: { value: 0 },
  })
  /** Parts that the graphics chip knows already. */
  private readonly rehearsed = new WeakSet<T.Object3D>()
  private readonly focus = { uFocus: { value: 5 }, uAperture: { value: 0 } }
  private readonly shrinkPass = pass(shrinkShader, { ...this.common, uScene: { value: this.scene.texture }, uTexel: { value: this.texel } })
  private readonly lensPass = pass(lensShader, { ...this.focus, uColor: { value: null }, uSpread: { value: 0 }, uAspect: this.common.uAspect })
  private readonly downPass = pass(downShader, { uSource: { value: null }, uTexel: { value: new T.Vector2() }, uFirst: { value: 0 } })
  private readonly upPass = pass(upShader, { uSource: { value: null }, uTexel: { value: new T.Vector2() }, uSpread: { value: 1 } }, { blending: T.AdditiveBlending, transparent: true })
  private readonly shaftPass = pass(shaftShader, { ...this.common, uSource: { value: null }, uSun: { value: new T.Vector2() } })
  private readonly grade = {
    uBloom: { value: this.bloom[0].texture }, uShafts: { value: this.shafts.texture }, uAspect: this.common.uAspect,
    uExposure: { value: 1 }, uBloomAmount: { value: 0.1 }, uShaftAmount: { value: 0 }, uSpeed: { value: 0 }, uDusk: atmosphere.uDusk, uTime: atmosphere.uTime,
    uFade: { value: 0 }, uFlash: { value: new T.Color(0, 0, 0) },
  }
  private readonly gradePass = pass(gradeShader, { ...this.grade, uColor: { value: this.moved.texture } })
  private readonly composePass = pass(gradeShader, {
    ...this.common, ...this.focus, ...this.grade, uColor: { value: this.scene.texture }, uMirror: { value: this.black }, uSoft: { value: this.soft[0].texture },
  }, { defines: { COMPOSE: '' } })
  private readonly finishPass = pass(finishShader, { uSource: { value: this.graded.texture }, uTexel: { value: this.texel }, uSharpen: { value: 0.1 } })

  constructor(renderer: T.WebGLRenderer, extras: Extras) {
    this.renderer = renderer
    this.extras = extras
  }

  /** Draws nothing once, so that the graphics chip knows all passes before there is something to see. */
  warmUp(): void {
    this.render(new T.Scene(), new T.PerspectiveCamera(), {
      exposure: 1, bloom: 0, speed: 0, shutter: 0, aperture: 1, focus: 1, rider: new T.Vector3(), reach: 1, words: new T.Vector4(), floor: 0, fade: 0, flash: new T.Color(0, 0, 0),
    })
    this.cut()
  }

  setSize(width: number, height: number): void {
    const halfWidth = Math.max(1, Math.round(width / 2)), halfHeight = Math.max(1, Math.round(height / 2))
    for (const target of [this.scene, this.graded]) target.setSize(width, height)
    // Only one of the two paths runs, so the other one's targets shrink to nothing.
    const { depth } = this.extras
    for (const target of [this.lit, this.moved]) target.setSize(depth ? width : 1, depth ? height : 1)
    for (const target of this.occlusion) target.setSize(depth ? halfWidth : 1, depth ? halfHeight : 1)
    for (const target of this.soft) target.setSize(depth ? 1 : halfWidth, depth ? 1 : halfHeight)
    for (const target of this.mirror) target.setSize(halfWidth, halfHeight)
    this.shafts.setSize(Math.max(1, width >> 2), Math.max(1, height >> 2))
    for (let i = 0; i < BLOOM_LEVELS; i++) this.bloom[i].setSize(Math.max(1, width >> (i + 1)), Math.max(1, height >> (i + 1)))
    this.half.set(1 / halfWidth, 1 / halfHeight)
    this.texel.set(1 / width, 1 / height)
    this.common.uAspect.value = width / height
    this.hasHistory = false
  }

  /** Forgets the last camera, so a cut does not smear across the frame. */
  cut(): void {
    this.hasHistory = false
  }

  private uniforms(quad: FullScreenQuad): Uniforms {
    return (quad.material as T.ShaderMaterial).uniforms
  }

  private draw(quad: FullScreenQuad, target: T.WebGLRenderTarget | null): void {
    this.renderer.setRenderTarget(target)
    // Phone GPUs copy the old contents of a target back into fast memory unless it is cleared first.
    this.renderer.autoClear = quad !== this.upPass
    quad.render(this.renderer)
  }

  /** Compiles the shaders of something that is about to join the scene, without holding up the picture. */
  async prepare(root: T.Object3D, camera: T.PerspectiveCamera, scene: T.Scene): Promise<void> {
    const { renderer } = this
    // Programs depend on what they draw into.
    renderer.setRenderTarget(this.scene)
    const compiled = renderer.compileAsync(root, camera, scene)
    renderer.setRenderTarget(null)
    await compiled
  }

  /**
   * Draws each part of something new once, into a picture that nobody sees. Shapes and textures travel to the graphics chip
   * when they are first drawn, and all of them at once would hold up the game. `root` has to be in the scene, and may be hidden.
   */
  async rehearse(root: T.Object3D, camera: T.PerspectiveCamera, scene: T.Scene): Promise<void> {
    const parts: T.Object3D[] = [], stage = new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: this.scene.samples })
    root.traverse(part => { if ((part instanceof T.Mesh || part instanceof T.Points) && !this.rehearsed.has(part)) parts.push(part) })
    scene.traverse(light => { if (light instanceof T.Light) light.layers.enable(REHEARSAL) })
    await spread(parts, part => this.introduce(part, root, camera, scene, stage))
    stage.dispose()
  }

  private introduce(part: T.Object3D, root: T.Object3D, camera: T.PerspectiveCamera, scene: T.Scene, stage: T.WebGLRenderTarget): void {
    const { renderer } = this, { visible, frustumCulled } = part, shown = root.visible, shadows = renderer.shadowMap.autoUpdate
    const lens = camera.clone()
    lens.layers.set(REHEARSAL)
    part.layers.enable(REHEARSAL)
    part.visible = root.visible = true
    part.frustumCulled = renderer.shadowMap.autoUpdate = false
    renderer.setRenderTarget(stage)
    renderer.render(scene, lens)
    renderer.setRenderTarget(null)
    Object.assign(part, { visible, frustumCulled })
    root.visible = shown
    renderer.shadowMap.autoUpdate = shadows
    part.layers.disable(REHEARSAL)
    this.rehearsed.add(part)
  }

  render(scene: T.Scene, camera: T.PerspectiveCamera, look: Look): void {
    const { renderer, common } = this
    renderer.autoClear = true
    renderer.setRenderTarget(this.scene)
    renderer.render(scene, camera)

    common.uProjection.value.copy(camera.projectionMatrix)
    common.uProjectionInverse.value.copy(camera.projectionMatrixInverse)
    common.uCameraWorld.value.copy(camera.matrixWorld)
    common.uView.value.copy(camera.matrixWorldInverse)
    this.current.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)
    if (!this.hasHistory) this.previous.copy(this.current)

    const { depth } = this.extras
    this.focus.uAperture.value = look.aperture
    this.focus.uFocus.value = look.focus
    const mirrored = this.reflect()
    if (depth) {
      const [ao, aoSwap] = this.occlusion
      this.uniforms(this.occlusionPass).uFocal.value = camera.projectionMatrix.elements[5] * 0.5
      this.draw(this.occlusionPass, ao)
      this.blur(this.occlusionBlurPass, ao, aoSwap, 1)
      this.uniforms(this.resolvePass).uMirror.value = mirrored
      this.draw(this.resolvePass, this.lit)
      if (look.aperture > 0.01) this.defocus(this.lit, this.moved)
      const motion = this.uniforms(this.motionPass)
      motion.uRider.value.copy(look.rider)
      motion.uReach.value = look.reach
      motion.uWords.value.copy(look.words)
      motion.uFloor.value = look.floor
      motion.uShutter.value = look.shutter
      this.draw(this.motionPass, this.moved)
    } else {
      this.uniforms(this.composePass).uMirror.value = mirrored
      if (look.aperture > 0.01) {
        this.draw(this.shrinkPass, this.soft[0])
        this.defocus(this.soft[0], this.soft[1])
      }
    }

    const down = this.uniforms(this.downPass)
    for (let i = 0; i < BLOOM_LEVELS; i++) {
      const source = i ? this.bloom[i - 1] : depth ? this.moved : this.scene
      down.uSource.value = source.texture
      down.uTexel.value.set(1 / source.width, 1 / source.height)
      down.uFirst.value = i ? 0 : 1
      this.draw(this.downPass, this.bloom[i])
    }

    this.sun.copy(atmosphere.uSunDirection.value).multiplyScalar(500).add(camera.position).project(camera)
    const { grade } = this
    const visible = this.sun.z < 1 ? T.MathUtils.smoothstep(1.7 - Math.abs(this.sun.x), 0, 0.5) * T.MathUtils.smoothstep(1.7 - Math.abs(this.sun.y), 0, 0.5) : 0
    // The sun may first come into view in the middle of a run, and this pass must not be new by then.
    if (visible > 0 || !this.hasHistory) {
      const shaft = this.uniforms(this.shaftPass)
      shaft.uSource.value = this.bloom[1].texture
      shaft.uSun.value.set(this.sun.x * 0.5 + 0.5, this.sun.y * 0.5 + 0.5)
      this.draw(this.shaftPass, this.shafts)
    }
    grade.uShaftAmount.value = visible * (0.17 - 0.12 * atmosphere.uDusk.value)

    const up = this.uniforms(this.upPass)
    for (let i = BLOOM_LEVELS - 1; i > 0; i--) {
      up.uSource.value = this.bloom[i].texture
      up.uTexel.value.set(1 / this.bloom[i].width, 1 / this.bloom[i].height)
      up.uSpread.value = 0.86
      this.draw(this.upPass, this.bloom[i - 1])
    }

    grade.uExposure.value = look.exposure
    grade.uBloomAmount.value = look.bloom
    grade.uSpeed.value = look.speed
    grade.uFade.value = look.fade
    grade.uFlash.value.copy(look.flash)
    this.draw(depth ? this.gradePass : this.composePass, this.graded)
    this.draw(this.finishPass, null)
    this.previous.copy(this.current)
    this.hasHistory = true
  }

  /** Returns the reflections to add to the frame, or black. */
  private reflect(): T.Texture {
    if (!this.extras.mirror) return this.black
    const [mirror, swap] = this.mirror
    this.draw(this.mirrorPass, mirror)
    this.blur(this.mirrorBlurPass, mirror, swap, 1.3)
    return mirror.texture
  }

  /** Blurs whatever is out of focus. The alpha of the target holds distance. */
  private defocus(target: T.WebGLRenderTarget, swap: T.WebGLRenderTarget): void {
    const { uColor, uSpread } = this.uniforms(this.lensPass)
    uColor.value = target.texture
    uSpread.value = 0.022
    this.draw(this.lensPass, swap)
    uColor.value = swap.texture
    uSpread.value = 0.0042
    this.draw(this.lensPass, target)
  }

  private blur(quad: FullScreenQuad, target: T.WebGLRenderTarget, swap: T.WebGLRenderTarget, spread: number): void {
    const uniforms = this.uniforms(quad)
    uniforms.uSource.value = target.texture
    uniforms.uStep.value.set(spread / target.width, 0)
    this.draw(quad, swap)
    uniforms.uSource.value = swap.texture
    uniforms.uStep.value.set(0, spread / target.height)
    this.draw(quad, target)
  }
}
