import * as THREE from 'three'
import { actorGroup, veilUniforms } from './ink'

const triangle = new THREE.BufferGeometry()
triangle.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0, 3,-1,0, -1,3,0],3))
const flatCamera = new THREE.OrthographicCamera(-1,1,1,-1,0,1)

const vertexShader = /* glsl */`
in vec3 position;
out vec2 uv;
void main() { uv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`

/** One full-screen draw. */
export class Pass<Uniforms extends Record<string,THREE.IUniform>> {
  readonly uniforms: Uniforms
  readonly material: THREE.RawShaderMaterial
  private scene = new THREE.Scene()

  constructor(uniforms: Uniforms,fragment: string,defines: Record<string,string | number> = {}) {
    this.uniforms = uniforms
    this.material = new THREE.RawShaderMaterial({
      glslVersion: THREE.GLSL3, uniforms, defines, vertexShader,
      depthTest: false, depthWrite: false,
      fragmentShader: `precision highp float;\nprecision highp int;\nin vec2 uv;\nout vec4 result;\n${fragment}`,
    })
    const mesh = new THREE.Mesh(triangle,this.material)
    mesh.frustumCulled = false
    this.scene.add(mesh)
  }

  draw(renderer: THREE.WebGLRenderer,target: THREE.WebGLRenderTarget | null): void {
    renderer.setRenderTarget(target)
    renderer.render(this.scene,flatCamera)
  }
}

const texture = (): { value: THREE.Texture | null } => ({ value: null })

const depthTools = /* glsl */`
uniform highp sampler2D uSceneDepth;
uniform vec2 uDepthRange;
uniform vec2 uFrustum;
float eyeDepth(vec2 at) {
  float depth = texture(uSceneDepth, at).x;
  return uDepthRange.x * uDepthRange.y / (uDepthRange.y - depth * (uDepthRange.y - uDepthRange.x));
}
vec3 eyePosition(vec2 at) {
  float z = eyeDepth(at);
  return vec3((at * 2. - 1.) * uFrustum * z, -z);
}
vec3 unfold(vec2 packed) {
  packed = packed * 2. - 1.;
  vec3 n = vec3(packed, 1. - abs(packed.x) - abs(packed.y));
  float under = max(-n.z, 0.);
  n.xy += vec2(n.x >= 0. ? -under : under, n.y >= 0. ? -under : under);
  return normalize(n);
}
float dither(vec2 at) { return fract(52.9829189 * fract(dot(at, vec2(.06711056, .00583715)))); }`

export const frustum = { value: new THREE.Vector2(1,1) }

export function occlusionPass() {
  return new Pass({
    uSceneDepth: veilUniforms.uSceneDepth, uDepthRange: veilUniforms.uDepthRange, uFrustum: frustum,
    uLines: texture(),
  },/* glsl */`
${depthTools}
uniform sampler2D uLines;
void main() {
  vec3 here = eyePosition(uv);
  vec3 normal = unfold(texture(uLines, uv).xy);
  float reach = min(.16, .42 / -here.z);
  float turn = dither(gl_FragCoord.xy) * 6.2831853;
  float sum = 0.;
  for (int i = 0; i < 9; i++) {
    float step = (float(i) + .5) / 9.;
    float angle = turn + float(i) * 2.399963;
    vec2 at = uv + vec2(cos(angle), sin(angle)) * reach * step * vec2(uFrustum.y / uFrustum.x, 1.);
    vec3 toward = eyePosition(at) - here;
    float gap = dot(toward, toward);
    sum += max(0., dot(toward, normal) - .015 - .002 * -here.z) / (gap + .02) * max(0., 1. - gap / .36);
  }
  result = vec4(clamp(sum * .2, 0., 1.), 0., 0., 1.);
}`)
}

// Light shafts sample the same shadow map as the surfaces, so they line up
// with the mullions and bankers that cast them.
export function shaftPass(sun: { value: THREE.Matrix4 },shadow: { value: THREE.DepthTexture }) {
  return new Pass({
    uSceneDepth: veilUniforms.uSceneDepth, uDepthRange: veilUniforms.uDepthRange, uFrustum: frustum,
    uSunMatrix: sun, uShadowMap: shadow,
    uViewToWorld: { value: new THREE.Matrix4() }, uShaftReach: { value: 16 }, uShadowCeiling: { value: 1e4 },
  },/* glsl */`
${depthTools}
uniform highp sampler2DShadow uShadowMap;
uniform mat4 uSunMatrix;
uniform mat4 uViewToWorld;
uniform float uShaftReach;
uniform float uShadowCeiling;
void main() {
  vec3 end = eyePosition(uv);
  float span = min(length(end), uShaftReach);
  vec3 ray = normalize(end);
  float sum = 0.;
  for (int i = 0; i < 18; i++) {
    float along = (float(i) + dither(gl_FragCoord.xy)) / 18.;
    vec3 world = (uViewToWorld * vec4(ray * span * along, 1.)).xyz;
    vec3 at = (uSunMatrix * vec4(world, 1.)).xyz;
    if (at.x > .01 && at.x < .99 && at.y > .01 && at.y < .99 && at.z < 1. && world.y < uShadowCeiling) sum += texture(uShadowMap, at);
  }
  result = vec4(sum / 18. * span / uShaftReach, 0., 0., 1.);
}`)
}

export function inkPass() {
  return new Pass({
    uSceneDepth: veilUniforms.uSceneDepth, uDepthRange: veilUniforms.uDepthRange, uFrustum: frustum,
    uPaint: texture(), uLines: texture(), uOcclusion: texture(), uShafts: texture(),
    uResolution: veilUniforms.uResolution, uScale: { value: 1 },
    uViewToWorld: { value: new THREE.Matrix3() }, uSunView: { value: new THREE.Vector3() },
    uSunColor: { value: new THREE.Color() }, uSkyShade: { value: new THREE.Color() }, uGroundShade: { value: new THREE.Color() },
    uFillDirection: { value: new THREE.Vector3(-.55,.1,.83) },
    uInk: { value: new THREE.Color(0x0c0f28) }, uRim: { value: new THREE.Color() },
    uBackground: { value: new THREE.Color() }, uFogColor: { value: new THREE.Color() }, uFogRange: { value: new THREE.Vector2(10,60) },
    uShaftColor: { value: new THREE.Color() }, uDots: { value: 1 }, uMist: { value: 0 },
  },/* glsl */`
${depthTools}
uniform sampler2D uPaint;
uniform sampler2D uLines;
uniform sampler2D uOcclusion;
uniform sampler2D uShafts;
uniform vec2 uResolution;
uniform float uScale;
uniform mat3 uViewToWorld;
uniform vec3 uSunView;
uniform vec3 uSunColor;
uniform vec3 uSkyShade;
uniform vec3 uGroundShade;
uniform vec3 uFillDirection;
uniform vec3 uInk;
uniform vec3 uRim;
uniform vec3 uBackground;
uniform vec3 uFogColor;
uniform vec2 uFogRange;
uniform vec3 uShaftColor;
uniform float uDots;
uniform float uMist;

vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow(max(c + .055, 0.) / 1.055, vec3(2.4)), step(.04045, c));
}

// Coverage of a rotated dot screen. The tone is read at each dot's centre by
// the caller so dots stay round across a shadow edge.
float screen(vec2 at, float pitch, float tone) {
  vec2 cell = fract(at / pitch) - .5;
  float radius = sqrt(clamp(tone, 0., 1.)) * .74;
  float soft = .9 / pitch;
  return 1. - smoothstep(radius - soft, radius + soft, length(cell));
}

float softOcclusion(vec2 at) {
  vec2 o = 1.5 / uResolution;
  return .25 * (texture(uOcclusion, at + o).x + texture(uOcclusion, at - o).x
    + texture(uOcclusion, at + vec2(o.x, -o.y)).x + texture(uOcclusion, at + vec2(-o.x, o.y)).x);
}

void main() {
  vec4 paint = texture(uPaint, uv);
  vec4 lines = texture(uLines, uv);
  float depth = texture(uSceneDepth, uv).x;
  float z = eyeDepth(uv);
  vec3 albedo = toLinear(paint.rgb);
  vec3 color;

  if (depth >= 1.) color = uBackground;
  // A sky's alpha is how much of the pixel it covers.
  else if (lines.z < .01) color = mix(uBackground, toLinear(paint.rgb / max(paint.a, .01)), paint.a);
  else {
    vec3 normal = unfold(lines.xy);
    vec3 world = uViewToWorld * normal;
    mat2 turn = mat2(.866, .5, -.5, .866);
    float pitch = max(3.2, 6.2 * uScale);
    vec2 rotated = turn * gl_FragCoord.xy;
    vec2 centre = (transpose(turn) * ((floor(rotated / pitch) + .5) * pitch)) / uResolution;
    float occluded = softOcclusion(uv);
    float occludedDot = softOcclusion(centre);

    float shade = 1. - lines.w;
    // Penumbras and glancing light print as dots; full light and full shade stay flat.
    float dotted = mix(shade, screen(rotated, pitch, smoothstep(.2, .84, shade)), uDots);
    float lit = 1. - dotted;
    vec3 ambient = mix(uGroundShade, uSkyShade, world.y * .5 + .5) * (1. + .26 * dot(world, uFillDirection));
    color = albedo * mix(ambient, uSunColor, lit);
    float contact = screen(rotated, pitch, smoothstep(.1, .75, occludedDot) * .82);
    color *= 1. - .34 * contact * uDots - .3 * occluded;

    if (lines.z > ${(actorGroup-.01).toFixed(2)}) {
      float edge = smoothstep(.45, .8, 1. - normal.z) * smoothstep(-.1, .5, dot(normal, uSunView));
      color = mix(color, (albedo * 1.5 + .1) * uRim, edge * .8);
    }
    // Screens and windows light themselves; only lamps are bright enough to bloom.
    color = mix(color, albedo * (1. + .75 * smoothstep(.8, 1., paint.a)), paint.a);
    color = mix(color, uFogColor, smoothstep(uFogRange.x, uFogRange.y, z) * (1. - .55 * paint.a));
  }

  // Plane-aware outlines: on a flat surface device depth is linear across the
  // screen, so its second difference vanishes however steep the view.
  float reach = clamp(5.4 / z, .8, 2.3) * max(uScale, .62);
  vec2 px = reach / uResolution;
  float crease = 0.;
  float jump = 0.;
  float nearest = z;
  for (int i = 0; i < 4; i++) {
    vec2 o = (i == 0 ? vec2(1., 0.) : i == 1 ? vec2(0., 1.) : i == 2 ? vec2(.7, .7) : vec2(.7, -.7)) * px;
    float a = texture(uSceneDepth, uv + o).x;
    float b = texture(uSceneDepth, uv - o).x;
    vec4 la = texture(uLines, uv + o);
    vec4 lb = texture(uLines, uv - o);
    // Where a painted sky ends in front of nothing, or of another one, there is no edge to draw.
    jump = max(jump, abs(a + b - 2. * depth) * z * z / uDepthRange.x * step(.01, max(lines.z, max(la.z, lb.z))));
    nearest = min(nearest, min(eyeDepth(uv + o), eyeDepth(uv - o)));
    vec3 na = unfold(la.xy);
    vec3 nb = unfold(lb.xy);
    float bothInked = step(.01, min(la.z, lb.z));
    crease = max(crease, smoothstep(.42, .8, 1. - dot(na, nb)) * bothInked);
    crease = max(crease, step(.006, abs(la.z - lb.z)) * bothInked * .85);
  }
  float apart = .03 + .014 * z;
  float silhouette = smoothstep(apart, apart * 2.4, jump);
  float far = smoothstep(uFogRange.x * .55, uFogRange.y * .75, nearest);
  float line = max(silhouette, crease * (1. - smoothstep(7., 17., nearest))) * (1. - .88 * far);
  color = mix(color, mix(uInk, uFogColor * .5, far), line);

  // Cloud covers everything ordinary fog lets through: skies, lamps and lines.
  color = mix(color, uFogColor, uMist * smoothstep(uFogRange.x, uFogRange.y, z));

  vec2 o = 2. / uResolution * 2.;
  float shaft = .25 * (texture(uShafts, uv + o).x + texture(uShafts, uv - o).x
    + texture(uShafts, uv + vec2(o.x, -o.y)).x + texture(uShafts, uv + vec2(-o.x, o.y)).x);
  color += uShaftColor * shaft;
  result = vec4(color, 1.);
}`)
}

export function brightPass() {
  return new Pass({ uSource: texture(), uTexel: { value: new THREE.Vector2() } },/* glsl */`
uniform sampler2D uSource;
uniform vec2 uTexel;
void main() {
  vec3 sum = vec3(0.);
  for (int i = 0; i < 4; i++) {
    vec2 o = vec2(i < 2 ? -1. : 1., i % 2 == 0 ? -1. : 1.) * uTexel;
    // The clamp also keeps one bad pixel from spreading across the whole frame.
    vec3 c = clamp(texture(uSource, uv + o).rgb, 0., 6.);
    float peak = max(c.r, max(c.g, c.b));
    sum += c * smoothstep(1.12, 1.8, peak);
  }
  result = vec4(sum * .25, 1.);
}`)
}

export function shrinkPass() {
  return new Pass({ uSource: texture(), uTexel: { value: new THREE.Vector2() } },/* glsl */`
uniform sampler2D uSource;
uniform vec2 uTexel;
void main() {
  vec3 sum = texture(uSource, uv).rgb * 4.;
  sum += texture(uSource, uv + uTexel).rgb + texture(uSource, uv - uTexel).rgb;
  sum += texture(uSource, uv + vec2(uTexel.x, -uTexel.y)).rgb + texture(uSource, uv + vec2(-uTexel.x, uTexel.y)).rgb;
  result = vec4(sum / 8., 1.);
}`)
}

export function growPass() {
  const pass = new Pass({ uSource: texture(), uTexel: { value: new THREE.Vector2() } },/* glsl */`
uniform sampler2D uSource;
uniform vec2 uTexel;
void main() {
  vec3 sum = vec3(0.);
  sum += texture(uSource, uv + vec2(-2., 0.) * uTexel).rgb + texture(uSource, uv + vec2(2., 0.) * uTexel).rgb;
  sum += texture(uSource, uv + vec2(0., -2.) * uTexel).rgb + texture(uSource, uv + vec2(0., 2.) * uTexel).rgb;
  sum += 2. * (texture(uSource, uv + vec2(-1., 1.) * uTexel).rgb + texture(uSource, uv + uTexel).rgb);
  sum += 2. * (texture(uSource, uv + vec2(1., -1.) * uTexel).rgb + texture(uSource, uv - uTexel).rgb);
  result = vec4(sum / 12., 1.);
}`)
  pass.material.blending = THREE.AdditiveBlending
  pass.material.transparent = true
  return pass
}

export function finishPass() {
  return new Pass({
    uSource: texture(), uBloom: texture(), uResolution: veilUniforms.uResolution, uScale: { value: 1 }, uTime: { value: 0 },
    uBloomStrength: { value: .8 }, uSaturation: { value: 1 }, uGrade: { value: new THREE.Color(1,1,1) },
    uSplit: { value: 0 }, uHurt: { value: 0 }, uStreaks: { value: 0 }, uFocus: { value: new THREE.Vector2(.5,.5) },
    uImpact: { value: 0 }, uImpactPaper: { value: new THREE.Color(0xfff3cf) }, uImpactInk: { value: new THREE.Color(0x140b2c) },
    uCrouch: { value: 0 }, uFade: { value: 0 },
  },/* glsl */`
uniform sampler2D uSource;
uniform sampler2D uBloom;
uniform vec2 uResolution;
uniform float uScale;
uniform float uTime;
uniform float uBloomStrength;
uniform float uSaturation;
uniform vec3 uGrade;
uniform float uSplit;
uniform float uHurt;
uniform float uStreaks;
uniform vec2 uFocus;
uniform float uImpact;
uniform vec3 uImpactPaper;
uniform vec3 uImpactInk;
uniform float uCrouch;
uniform float uFade;

float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }

vec3 encode(vec3 c) {
  c = max(c, 0.);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
}

void main() {
  vec2 fromFocus = (uv - uFocus) * vec2(uResolution.x / uResolution.y, 1.);
  vec3 color = texture(uSource, uv).rgb;
  if (uSplit > .001) {
    // Misregistered colour plates, like a badly aligned comic print.
    vec2 slip = vec2(uSplit, uSplit * -.45) * uScale / uResolution;
    color.r = texture(uSource, uv + slip).r;
    color.b = texture(uSource, uv - slip).b;
  }
  color += texture(uBloom, uv).rgb * uBloomStrength;
  float luma = dot(color, vec3(.2126, .7152, .0722));
  color = mix(vec3(luma), color, uSaturation) * uGrade;
  // Roll off highlights only, so the flat comic colours keep their exact hue.
  color = min(color, .82) + (1. - exp(-max(color - .82, 0.) * 5.5)) * .18;

  if (uStreaks > .001) {
    // atan is undefined at the exact centre, which a pixel can land on.
    float angle = atan(fromFocus.y, fromFocus.x + 1e-5);
    float sector = floor((angle + 3.14159) * 21.);
    float beat = floor(uTime * 20.);
    float pick = hash(sector + beat * 13.7);
    float inside = abs(fract((angle + 3.14159) * 21.) - .5) * 2.;
    float start = mix(.42, .95, hash(sector * 3.1 + beat)) + (1. - uStreaks) * .5;
    float radius = length(fromFocus);
    float streak = step(.52, pick) * smoothstep(start, start + .34, radius) * step(inside, .2 + .6 * smoothstep(start, start + .8, radius));
    color = mix(color, vec3(1., .965, .8), streak * uStreaks * .8);
  }

  float edge = dot(uv - .5, uv - .5);
  color *= 1. - smoothstep(.2, .62, edge) * .42;
  color = mix(color, vec3(.86, .02, .09), uHurt * smoothstep(.05, .42, edge) * .85);
  color *= 1. - uCrouch * .22;

  color = encode(color);
  if (uImpact > .001) {
    float tone = dot(color, vec3(.3, .59, .11));
    float ink = smoothstep(.40, .46, tone);
    color = mix(color, mix(uImpactInk, uImpactPaper, ink), uImpact);
  }
  color = mix(color, vec3(.04, .05, .13), uFade);
  result = vec4(color, 1.);
}`)
}

// Lottes-style edge blend. Only used when the canvas has roughly one sample
// per CSS pixel; denser displays hide the steps already.
export function smoothPass() {
  return new Pass({ uSource: texture(), uTexel: { value: new THREE.Vector2() } },/* glsl */`
uniform sampler2D uSource;
uniform vec2 uTexel;
float luma(vec3 c) { return dot(c, vec3(.299, .587, .114)); }
void main() {
  vec3 centre = texture(uSource, uv).rgb;
  float nw = luma(texture(uSource, uv + vec2(-1., 1.) * uTexel).rgb);
  float ne = luma(texture(uSource, uv + uTexel).rgb);
  float sw = luma(texture(uSource, uv - uTexel).rgb);
  float se = luma(texture(uSource, uv + vec2(1., -1.) * uTexel).rgb);
  float here = luma(centre);
  float low = min(here, min(min(nw, ne), min(sw, se)));
  float high = max(here, max(max(nw, ne), max(sw, se)));
  if (high - low < max(.05, high * .125)) { result = vec4(centre, 1.); return; }
  vec2 along = vec2(-((nw + ne) - (sw + se)), (nw + sw) - (ne + se));
  float ease = max((nw + ne + sw + se) * .03125, .0078125);
  along = clamp(along / (min(abs(along.x), abs(along.y)) + ease), -8., 8.) * uTexel;
  vec3 a = .5 * (texture(uSource, uv - along * .16667).rgb + texture(uSource, uv + along * .16667).rgb);
  vec3 b = a * .5 + .25 * (texture(uSource, uv - along * .5).rgb + texture(uSource, uv + along * .5).rgb);
  float lb = luma(b);
  result = vec4(lb < low || lb > high ? a : b, 1.);
}`)
}
