import * as THREE from 'three'

// Every opaque surface writes the same two targets, and the renderer inks them
// afterwards. That keeps outlines, halftone and shadow edges identical on a
// desk, a skinned banker and a flying slide.
//   paint: sRGB albedo, self-illumination
//   lines: view normal, line group, sunlight

export const lampCount = 10

const emptyShadow = new THREE.DepthTexture(1,1)
emptyShadow.compareFunction = THREE.LessEqualCompare
emptyShadow.needsUpdate = true

export const shared = {
  uShadowMap: { value: emptyShadow as THREE.DepthTexture },
  uSunMatrix: { value: new THREE.Matrix4() },
  uSunDirection: { value: new THREE.Vector3(0,1,0) },
  uShadowTexel: { value: 1/2048 },
  uShadowCeiling: { value: 1e4 },
  uLamps: { value: Array.from({length:lampCount},()=>new THREE.Vector4(0,-1e4,0,1)) },
  uTime: { value: 0 },
  uEye: { value: new THREE.Vector3() },
}

/** Line groups below this belong to scenery; the renderer rim-lights the rest. */
export const actorGroup = .5

const vertexShader = /* glsl */`
#include <common>
#include <skinning_pars_vertex>
attribute float glow;
attribute float part;
uniform float uGroup;
uniform vec4 uMapWindow;
varying vec3 vColor;
varying vec3 vWorld;
varying vec3 vNormalWorld;
varying vec2 vUv;
varying float vGlow;
varying float vGroup;
DEFORM_PARS
void main() {
  vec3 transformed = position;
  vec3 objectNormal = normal;
  vColor = color;
  vGlow = glow;
  vUv = uv * uMapWindow.zw + uMapWindow.xy;
  mat4 toWorld = modelMatrix;
  #ifdef USE_INSTANCING
    toWorld = modelMatrix * instanceMatrix;
  #endif
  #ifdef USE_INSTANCING_COLOR
    vColor *= instanceColor;
  #endif
  DEFORM
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  vec4 world = toWorld * vec4(transformed, 1.);
  vWorld = world.xyz;
  vNormalWorld = mat3(toWorld) * objectNormal;
  vGroup = uGroup + part * (uGroup < ${actorGroup.toFixed(2)} ? .46 : .2);
  gl_Position = projectionMatrix * viewMatrix * world;
}`

const fragmentShader = /* glsl */`
layout(location = 0) out vec4 outPaint;
layout(location = 1) out vec4 outLines;
#include <common>
uniform highp sampler2DShadow uShadowMap;
uniform mat4 uSunMatrix;
uniform vec3 uSunDirection;
uniform float uShadowTexel;
uniform vec3 uEye;
uniform vec4 uLamps[${lampCount}];
uniform vec3 uTint;
uniform float uGlow;
uniform float uFlash;
DISSOLVE_PARS
#ifdef INK_MAP
uniform sampler2D map;
#endif
varying vec3 vColor;
varying vec3 vWorld;
varying vec3 vNormalWorld;
varying vec2 vUv;
varying float vGlow;
varying float vGroup;

vec2 octahedral(vec3 n) {
  n /= abs(n.x) + abs(n.y) + abs(n.z);
  vec2 folded = (1. - abs(n.yx)) * vec2(n.x >= 0. ? 1. : -1., n.y >= 0. ? 1. : -1.);
  return (n.z >= 0. ? n.xy : folded) * .5 + .5;
}

float sunShadow(vec3 normal) {
  vec3 at = (uSunMatrix * vec4(vWorld + normal * .035, 1.)).xyz;
  if (at.x < 0. || at.x > 1. || at.y < 0. || at.y > 1. || at.z > 1.) return 1.;
  // Nine filtered taps weighted as a 5x5 tent, then sharpened: the edge stays
  // smooth under magnification without a wide penumbra breaking into dots.
  vec2 texel = at.xy / uShadowTexel;
  vec2 base = floor(texel + .5);
  vec2 s = texel + .5 - base;
  base = (base - .5) * uShadowTexel;
  vec3 uw = vec3(4. - 3. * s.x, 7., 1. + 3. * s.x);
  vec3 vw = vec3(4. - 3. * s.y, 7., 1. + 3. * s.y);
  vec3 u = vec3((3. - 2. * s.x) / uw.x - 2., (3. + s.x) / 7., s.x / uw.z + 2.) * uShadowTexel;
  vec3 v = vec3((3. - 2. * s.y) / vw.x - 2., (3. + s.y) / 7., s.y / vw.z + 2.) * uShadowTexel;
  float sum = 0.;
  for (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++)
    sum += uw[i] * vw[j] * texture(uShadowMap, vec3(base + vec2(u[i], v[j]), at.z));
  return smoothstep(.3, .7, sum / 144.);
}

float lampLight(vec3 normal) {
  float sum = 0.;
  for (int i = 0; i < ${lampCount}; i++) {
    vec3 toLamp = uLamps[i].xyz - vWorld;
    float far = max(dot(toLamp, toLamp), 1e-4);
    float range = 1. - min(1., far / (uLamps[i].w * uLamps[i].w));
    sum += range * range * (.25 + .75 * max(0., dot(normal, toLamp) * inversesqrt(far)));
  }
  return sum;
}

void main() {
  vec3 paint = vColor * uTint;
  #ifdef INK_MAP
    paint *= texture(map, vUv).rgb;
  #endif
  DISSOLVE
  vec3 normal = normalize(gl_FrontFacing ? vNormalWorld : -vNormalWorld);
  float facing = smoothstep(0., .32, dot(normal, uSunDirection));
  float light = facing > 0. ? facing * sunShadow(normal) : 0.;
  light = max(light, lampLight(normal));
  // People carry the timing cues, so a soft light from the camera keeps them readable in shade.
  if (vGroup > .495) light = max(light, .92 * smoothstep(.2, .85, dot(normal, normalize(uEye - vWorld + vec3(0., 1.2, 0.)))));
  light = clamp(light, 0., 1.);
  paint = mix(paint, vec3(1., .93, .82), uFlash);
  outPaint = vec4(sRGBTransferOETF(vec4(paint, 1.)).rgb, clamp(max(max(vGlow, uGlow), uFlash * .8), 0., 1.));
  outLines = vec4(octahedral(normalize((viewMatrix * vec4(normal, 0.)).xyz)), vGroup, light);
}`

// A discard anywhere in a shader stops phone and laptop chips from skipping
// hidden surfaces, so only the materials that need one are compiled with it.
const casterShader = /* glsl */`
layout(location = 0) out vec4 outPaint;
uniform float uShadowCeiling;
DISSOLVE_PARS
varying vec3 vWorld;
void main() {
  if (vWorld.y > uShadowCeiling) discard;
  DISSOLVE
  outPaint = vec4(1.);
}`

/** Knocked-out bankers leave as shrinking print dots rather than fading. */
const dissolve = {
  declare:'uniform float uDissolve;',
  apply:'if (length(fract(mat2(.8,-.6,.6,.8) * gl_FragCoord.xy / 11.) - .5) < uDissolve * .78) discard;',
}

function fragment(shader: string,dissolves: boolean): string {
  return shader.replace('DISSOLVE_PARS',dissolves ? dissolve.declare : '').replace('DISSOLVE',dissolves ? dissolve.apply : '')
}

export interface InkOptions {
  color?: THREE.ColorRepresentation
  map?: THREE.Texture
  /** 0 is fully shaded, 1 ignores the sun and feeds bloom. */
  glow?: number
  dissolves?: boolean
  doubleSided?: boolean
  group?: number
  /** GLSL that may rewrite transformed, objectNormal, toWorld, vColor and vGlow. */
  deform?: { declare: string; apply: string }
  uniforms?: Record<string,THREE.IUniform>
}

export class InkMaterial extends THREE.ShaderMaterial {
  readonly tint: { value: THREE.Color }
  readonly glow: { value: number }
  readonly flash: { value: number }
  readonly dissolve: { value: number }
  /** Offset and scale of the texture region in use, for expression sheets. */
  readonly window: { value: THREE.Vector4 }
  readonly map?: THREE.Texture
  /** Stands in for this material while the sun's view is drawn. */
  readonly caster: THREE.ShaderMaterial

  constructor({color = 0xffffff,map,glow = 0,dissolves = false,doubleSided = false,group = .02,deform,uniforms = {}}: InkOptions = {}) {
    const own = {
      uTint: { value: new THREE.Color(color) },
      uGlow: { value: glow },
      uFlash: { value: 0 },
      uDissolve: { value: 0 },
      uGroup: { value: group },
      uMapWindow: { value: new THREE.Vector4(0,0,1,1) },
    }
    super({
      glslVersion: THREE.GLSL3,
      vertexColors: true,
      side: doubleSided ? THREE.DoubleSide : THREE.FrontSide,
      defines: map ? {INK_MAP:''} : {},
      vertexShader: vertexShader.replace('DEFORM_PARS',deform?.declare ?? '').replace('DEFORM',deform?.apply ?? ''),
      fragmentShader: fragment(fragmentShader,dissolves),
      uniforms: { ...shared, ...own, ...(map && {map:{value:map}}), ...uniforms },
    })
    this.map = map
    this.tint = own.uTint
    this.glow = own.uGlow
    this.flash = own.uFlash
    this.dissolve = own.uDissolve
    this.window = own.uMapWindow
    if (map) this.window.value.set(map.offset.x,map.offset.y,map.repeat.x,map.repeat.y)
    const {glslVersion,vertexColors,side,uniforms: linked} = this
    this.caster = new THREE.ShaderMaterial({glslVersion,vertexColors,side,vertexShader:this.vertexShader,fragmentShader:fragment(casterShader,dissolves),uniforms:linked,colorWrite:false})
  }

  override dispose(): void {
    super.dispose()
    this.caster.dispose()
    this.map?.dispose()
  }
}

/** Painted skies sit outside the lighting: no shading, fog or outlines. */
export const skyGroup = 0

export function sky(map: THREE.Texture): InkMaterial {
  return new InkMaterial({map,glow:1,group:skyGroup})
}

// Transparent surfaces draw after inking. They cannot share the opaque depth
// attachment while it is being sampled, so they test and soften against it here.
export const veilUniforms = {
  uSceneDepth: { value: null as THREE.Texture | null },
  uResolution: { value: new THREE.Vector2(1,1) },
  uDepthRange: { value: new THREE.Vector2(.1,100) },
}

export const veilDepth = /* glsl */`
uniform highp sampler2D uSceneDepth;
uniform vec2 uResolution;
uniform vec2 uDepthRange;
float eyeDepth(float depth) {
  return uDepthRange.x * uDepthRange.y / (uDepthRange.y - depth * (uDepthRange.y - uDepthRange.x));
}
float behindScene(float softness) {
  float scene = eyeDepth(texture(uSceneDepth, gl_FragCoord.xy / uResolution).x);
  return clamp((scene - eyeDepth(gl_FragCoord.z)) / softness, 0., 1.);
}`

export const veilLayer = 1
/** Drawn for the player but left out of the sun's view, such as window glass. */
export const unshadowedLayer = 2
/** Seen only by the sun, to cut window shapes out of walls that are too simple to have holes. */
export const shadowOnlyLayer = 3

export interface VeilOptions {
  color?: THREE.ColorRepresentation
  map?: THREE.Texture
  opacity?: number
  additive?: boolean
  softness?: number
}

export class VeilMaterial extends THREE.ShaderMaterial {
  readonly tint: { value: THREE.Color }
  readonly strength: { value: number }
  readonly map?: THREE.Texture

  constructor({color = 0xffffff,map,opacity = 1,additive = false,softness = .06}: VeilOptions = {}) {
    const own = { uTint: { value: new THREE.Color(color) }, uOpacity: { value: opacity } }
    super({
      glslVersion: THREE.GLSL3,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      vertexColors: true,
      side: THREE.DoubleSide,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      defines: map ? {VEIL_MAP:''} : {},
      uniforms: { ...veilUniforms, ...own, uTime:shared.uTime, ...(map && {map:{value:map}}) },
      vertexShader: /* glsl */`
        varying vec2 vUv;
        varying vec3 vColor;
        void main() {
          vUv = uv;
          vColor = color;
          mat4 toView = modelViewMatrix;
          #ifdef USE_INSTANCING
            toView = modelViewMatrix * instanceMatrix;
          #endif
          gl_Position = projectionMatrix * toView * vec4(position, 1.);
        }`,
      fragmentShader: /* glsl */`
        layout(location = 0) out vec4 outColor;
        ${veilDepth}
        uniform vec3 uTint;
        uniform float uOpacity;
        #ifdef VEIL_MAP
        uniform sampler2D map;
        #endif
        varying vec2 vUv;
        varying vec3 vColor;
        void main() {
          vec4 veil = vec4(uTint * vColor, uOpacity * behindScene(${softness.toFixed(3)}));
          #ifdef VEIL_MAP
            veil *= texture(map, vUv);
          #endif
          outColor = veil;
        }`,
    })
    this.map = map
    this.tint = own.uTint
    this.strength = own.uOpacity
  }

  override dispose(): void {
    super.dispose()
    this.map?.dispose()
  }
}

export function veil(geometry: THREE.BufferGeometry,options: VeilOptions): THREE.Mesh<THREE.BufferGeometry,VeilMaterial> {
  const mesh = new THREE.Mesh(geometry,new VeilMaterial(options))
  mesh.layers.set(veilLayer)
  return mesh
}
