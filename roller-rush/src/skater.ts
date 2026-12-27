import * as T from 'three'
import { weather } from './atmosphere.ts'
import { addLightSurface, castLightly, detailReady } from './detail.ts'
import { loadModel, loadTexture } from './library.ts'

// Metres covered by one atlas unit, used to tile fabric detail at its true size.
const WEAR_METRES = 1.78
const WEAVE_TILE = 0.06

/** Soft light from the lens, for the skater only. Keeps her readable against the sun. */
export const heroFill = { uFill: { value: new T.Color(0, 0, 0) } }
const fillPars = 'uniform vec3 uFill;'
const fill = 'outgoingLight += diffuseColor.rgb * uFill * occlusion * (0.35 + 0.65 * saturate(dot(normal, normalize(vViewPosition))));'

const atlas = /* glsl */`
uniform sampler2D uColor;
uniform sampler2D uRelief;
uniform sampler2D uMasks;
varying vec2 vAtlas;
`
const atlasVertex = 'varying vec2 vAtlas;'

// Wrapped, reddened falloff stands in for light scattering under the skin.
const skinLighting = /* glsl */`
void directSkin(const in IncidentLight light, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 c, const in PhysicalMaterial m, inout ReflectedLight r) {
  RE_Direct_Physical(light, p, n, v, c, m, r);
  float facing = dot(n, light.direction);
  vec3 wrap = vec3(0.5, 0.2, 0.12);
  vec3 soft = pow(clamp((vec3(facing) + wrap) / (1.0 + wrap), 0.0, 1.0), vec3(1.4)) - max(facing, 0.0);
  float through = pow(clamp(dot(v, -light.direction), 0.0, 1.0), 4.0) * 0.12;
  r.directDiffuse += light.color * BRDF_Lambert(m.diffuseColor) * (max(soft, 0.0) + vec3(1.0, 0.32, 0.16) * through);
}
#undef RE_Direct
#define RE_Direct directSkin
`

// Two shifted highlights along the strand plus light passing through from behind.
const hairLighting = /* glsl */`
vec3 strand;
float strandShift;
float lobe(vec3 t, vec3 h, float power) {
  float d = dot(t, h);
  return smoothstep(-1.0, 0.0, d) * pow(sqrt(max(1.0 - d * d, 0.0)), power);
}
void directHair(const in IncidentLight light, const in vec3 p, const in vec3 n, const in vec3 v, const in vec3 c, const in PhysicalMaterial m, inout ReflectedLight r) {
  float facing = dot(n, light.direction);
  float diffuse = clamp(facing * 0.7 + 0.3, 0.0, 1.0);
  vec3 h = normalize(light.direction + v);
  vec3 first = normalize(strand + n * (strandShift + 0.06)), second = normalize(strand + n * (strandShift - 0.14));
  float shine = clamp(facing * 1.8 + 0.35, 0.0, 1.0);
  r.directDiffuse += light.color * BRDF_Lambert(m.diffuseColor) * diffuse;
  r.directSpecular += light.color * shine * (0.055 * lobe(first, h, 170.0) + m.diffuseColor * 0.55 * lobe(second, h, 34.0));
  float behind = pow(clamp(dot(v, -light.direction) * 0.5 + 0.5, 0.0, 1.0), 10.0);
  float rim = 1.0 - abs(dot(n, v));
  r.directSpecular += light.color * m.diffuseColor * behind * (0.25 + 1.6 * rim * rim) * 0.55;
}
#undef RE_Direct
#define RE_Direct directHair
`

const eyePattern = /* glsl */`
${fillPars}
varying vec3 vRest;
uniform vec3 uEyeCentre;
uniform float uEyeRadius;
float eyeNoise(float a) { return sin(a * 23.0) * 0.5 + sin(a * 41.0 + 1.7) * 0.3 + sin(a * 67.0 + 0.6) * 0.2; }
`

type Expression = 'blink' | 'smile' | 'shout' | 'focus'

export class Skater {
  readonly root: T.Object3D
  readonly bones = new Map<string, T.Bone>()
  private readonly face: T.SkinnedMesh

  private constructor(scene: T.Object3D, materials: Record<string, T.Material>) {
    this.root = scene
    let face: T.SkinnedMesh | null = null
    scene.traverse(node => {
      if (node instanceof T.Bone) this.bones.set(node.name, node)
      if (!(node instanceof T.SkinnedMesh)) return
      const kind = (node.material as T.Material).name
      node.material = materials[kind]
      node.receiveShadow = true
      castLightly(node, addLightSurface(node.geometry))
      node.frustumCulled = false
      if (kind === 'head') face = node
    })
    if (!face) throw new Error('The skater model has no head mesh')
    this.face = face
  }

  express(expression: Expression, amount: number): void {
    this.face.morphTargetInfluences![this.face.morphTargetDictionary![expression]] = amount
  }

  static async load(): Promise<Skater> {
    const [model, wearColor, wearRelief, wearMasks, gearColor, gearRelief, gearMasks, weave] = await Promise.all([
      loadModel('skater'), loadTexture('skater_wear_c', 'color'), loadTexture('skater_wear_n', 'data'), loadTexture('skater_wear_m', 'data'),
      loadTexture('skater_gear_c', 'color'), loadTexture('skater_gear_n', 'data'), loadTexture('skater_gear_m', 'data'), loadTexture('weave_n', 'data', true),
    ])
    const wear = { uColor: { value: wearColor }, uRelief: { value: wearRelief }, uMasks: { value: wearMasks }, uWeave: { value: weave } }
    const gear = { uColor: { value: gearColor }, uRelief: { value: gearRelief }, uMasks: { value: gearMasks } }
    await detailReady
    const eye = model.scene.getObjectByName('eyeL')!
    const ball = new T.Box3().setFromBufferAttribute((model.scene.getObjectByName('eyes') as T.SkinnedMesh).geometry.getAttribute('position') as T.BufferAttribute)
    model.scene.updateMatrixWorld(true)
    const centre = eye.getWorldPosition(new T.Vector3())
    return new Skater(model.scene, {
      cloth: clothMaterial(wear), head: skinMaterial(wear, true), limbs: skinMaterial(wear, false), gear: gearMaterial(gear), shell: shellMaterial(gear),
      hair: hairMaterial(), eyes: eyeMaterial(centre, (ball.max.y - ball.min.y) / 2),
    })
  }
}

type Textures = Record<string, T.IUniform>

function clothMaterial(uniforms: Textures): T.Material {
  const material = new T.MeshStandardMaterial({ side: T.DoubleSide })
  return weather(material, {
    key: 'skater-cloth', uniforms: { ...uniforms, ...heroFill },
    vertexPars: `${atlasVertex}
      attribute vec4 color;`,
    // Loose panels ripple in the airflow. The mask is painted per vertex.
    displace: `vAtlas = uv;
      float ripple = sin(uTime * 31.0 + position.y * 38.0 + color.g * 6.0) * 0.55 + sin(uTime * 47.0 - position.y * 61.0 + position.x * 40.0) * 0.45;
      transformed += objectNormal * color.r * uWind * (0.0022 + 0.0038 * ripple);`,
    fragmentPars: `${atlas} ${fillPars} uniform sampler2D uWeave;`,
    surface: /* glsl */`
      vec3 tint = texture2D(uColor, vAtlas).rgb;
      vec3 packed = texture2D(uRelief, vAtlas).rgb;
      vec3 masks = texture2D(uMasks, vAtlas).rgb;
      vec2 weaveUv = vAtlas * ${(WEAR_METRES / WEAVE_TILE).toFixed(2)};
      vec3 weave = texture2D(uWeave, weaveUv).rgb;
      diffuseColor.rgb = tint * mix(1.0, 0.82 + 0.36 * weave.b, masks.b * 0.6);
      slope = slopeOf(packed.rg) + slopeOf(weave.rg) * masks.b * 0.55;
      slopeUv = vAtlas;
      surfaceRoughness = packed.b;
      surfaceMetal = masks.g;
      occlusion = masks.r;
      float fuzz = masks.b;`,
    // Fibres catch light at grazing angles.
    finish: /* glsl */`
      float graze = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.2);
      outgoingLight += diffuseColor.rgb * (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * 0.35) / max(diffuseColor.rgb, vec3(0.04)) * graze * fuzz * 0.55 * occlusion;
      ${fill}`,
  })
}

function skinMaterial(uniforms: Textures, head: boolean): T.Material {
  const material = new T.MeshPhysicalMaterial({ ior: 1.42 })
  return weather(material, {
    key: `skater-skin-${head}`, uniforms: { ...uniforms, ...heroFill },
    vertexPars: `${atlasVertex}
      varying float vHair;
      attribute vec4 color;`,
    displace: 'vAtlas = uv; vHair = color.b;',
    fragmentPars: `${atlas} ${fillPars} varying float vHair;`,
    finish: fill,
    surface: /* glsl */`
      vec3 packed = texture2D(uRelief, vAtlas).rgb;
      occlusion = texture2D(uMasks, vAtlas).r;
      diffuseColor.rgb = texture2D(uColor, vAtlas).rgb;
      slope = slopeOf(packed.rg);
      slopeUv = vAtlas;
      surfaceRoughness = packed.b;
      if (vHair > 0.25) {
        diffuseColor.rgb = vHair > 0.75 ? vec3(0.012, 0.006, 0.012) : vec3(0.055, 0.02, 0.045);
        slope = vec2(0.0);
        occlusion = 1.0;
        surfaceRoughness = 0.6;
      }`,
    lighting: skinLighting,
  })
}

function gearMaterial(uniforms: Textures): T.Material {
  const material = new T.MeshStandardMaterial()
  return weather(material, {
    key: 'skater-gear', uniforms: { ...uniforms, ...heroFill },
    vertexPars: atlasVertex,
    displace: 'vAtlas = uv;',
    fragmentPars: `${atlas} ${fillPars}`,
    finish: fill,
    surface: /* glsl */`
      vec3 packed = texture2D(uRelief, vAtlas).rgb;
      vec3 masks = texture2D(uMasks, vAtlas).rgb;
      diffuseColor.rgb = texture2D(uColor, vAtlas).rgb;
      slope = slopeOf(packed.rg);
      slopeUv = vAtlas;
      surfaceRoughness = packed.b;
      surfaceMetal = masks.g;
      occlusion = masks.r;
      // Light-up wheels take over once the sun is gone.
      glow = vec3(0.25, 0.95, 1.0) * masks.b * (0.12 + 3.4 * uDusk);`,
  })
}

function shellMaterial(uniforms: Textures): T.Material {
  const material = new T.MeshPhysicalMaterial({ clearcoat: 1, clearcoatRoughness: 0.05, side: T.DoubleSide })
  return weather(material, {
    key: 'skater-shell', uniforms: { ...uniforms, ...heroFill },
    vertexPars: atlasVertex,
    displace: 'vAtlas = uv;',
    fragmentPars: `${atlas} ${fillPars}`,
    finish: fill,
    surface: /* glsl */`
      vec3 packed = texture2D(uRelief, vAtlas).rgb;
      diffuseColor.rgb = texture2D(uColor, vAtlas).rgb;
      slope = slopeOf(packed.rg);
      slopeUv = vAtlas;
      surfaceRoughness = packed.b + 0.18;
      occlusion = texture2D(uMasks, vAtlas).r;`,
  })
}

function hairMaterial(): T.Material {
  const material = new T.MeshStandardMaterial({ roughness: 0.55, side: T.DoubleSide })
  return weather(material, {
    key: 'skater-hair', uniforms: heroFill, finish: fill,
    vertexPars: `varying vec2 vStrand;
      varying vec4 vLock;
      attribute vec4 color;`,
    displace: 'vStrand = uv; vLock = color;',
    fragmentPars: `${fillPars} varying vec2 vStrand;
      varying vec4 vLock;
      float line(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(fract(sin(i * 91.7) * 4375.5), fract(sin((i + 1.0) * 91.7) * 4375.5), f); }`,
    surface: /* glsl */`
      float fine = line(vStrand.x * 1900.0 + vLock.g * 97.0), broad = line(vStrand.x * 420.0 + vLock.g * 31.0 + vStrand.y * 6.0);
      vec3 root = vec3(0.052, 0.012, 0.085), middle = vec3(0.17, 0.035, 0.29), tip = vec3(0.52, 0.11, 0.44);
      vec3 dye = mix(root, middle, smoothstep(0.0, 0.42, vLock.r));
      dye = mix(dye, tip, smoothstep(0.5, 1.0, vLock.r + (vLock.g - 0.5) * 0.35));
      diffuseColor.rgb = dye * (0.62 + 0.5 * fine + 0.32 * broad);
      occlusion = mix(0.55, 1.0, fine) * mix(0.62, 1.0, smoothstep(0.0, 0.25, vLock.r));
      slopeUv = vStrand;
      slope = vec2((fine - 0.5) * 0.7 + (broad - 0.5) * 0.6, 0.0);`,
    lighting: hairLighting,
    // The strand direction is the texture's length axis, recovered from screen derivatives.
    prepare: /* glsl */`
      vec2 along = vec2(dFdx(vStrand.y), dFdy(vStrand.y)), across = vec2(dFdx(vStrand.x), dFdy(vStrand.x));
      vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition);
      vec3 raw = px * across.y - py * across.x;
      strand = normalize(raw * sign(along.x * across.y - along.y * across.x) + vec3(0.0, -1e-5, 0.0));
      strandShift = (fine - 0.5) * 0.34 + (broad - 0.5) * 0.2;`,
  })
}

function eyeMaterial(centre: T.Vector3, radius: number): T.Material {
  const material = new T.MeshPhysicalMaterial({ clearcoat: 0.32, clearcoatRoughness: 0.03, roughness: 0.5, specularIntensity: 0.25 })
  return weather(material, {
    key: 'skater-eyes', uniforms: { uEyeCentre: { value: centre }, uEyeRadius: { value: radius }, ...heroFill }, finish: fill,
    vertexPars: 'varying vec3 vRest;',
    displace: 'vRest = position;',
    fragmentPars: eyePattern,
    surface: /* glsl */`
      vec3 q = (vRest - vec3(sign(vRest.x) * abs(uEyeCentre.x), uEyeCentre.yz)) / uEyeRadius;
      float r = length(q.xy);
      float a = atan(q.y, q.x);
      const float iris = 0.46;
      float t = r / iris;
      float fibre = eyeNoise(a) * 0.5 + 0.5;
      vec3 teal = mix(vec3(0.008, 0.06, 0.085), vec3(0.05, 0.36, 0.38), smoothstep(0.2, 0.95, t) * (0.55 + 0.45 * fibre));
      teal = mix(teal, vec3(0.5, 0.36, 0.1), smoothstep(0.62, 0.32, t) * 0.75 * (0.5 + 0.5 * fibre));
      teal *= mix(1.0, 0.16, smoothstep(0.78, 1.0, t));
      teal *= 0.75 + 0.7 * smoothstep(0.5, -0.8, q.y / iris);
      teal = mix(teal, vec3(0.002), smoothstep(0.43, 0.38, t));
      vec3 white = mix(vec3(0.72, 0.68, 0.66), vec3(0.6, 0.3, 0.27), smoothstep(0.6, 1.0, r) * 0.6);
      diffuseColor.rgb = mix(teal, white, smoothstep(0.96, 1.06, t));
      // Upper lid shades the ball.
      occlusion = mix(0.42, 1.0, smoothstep(0.62, 0.05, q.y));
      diffuseColor.rgb *= occlusion;
      glow = teal * smoothstep(1.0, 0.8, t) * 0.22 * smoothstep(0.35, 0.45, t);
      // A fixed catch light keeps the eyes alive when nothing bright is in front of her.
      vec2 spark = q.xy - vec2(-0.17, 0.2);
      glow += vec3(1.0, 0.95, 0.88) * (smoothstep(0.115, 0.085, length(spark)) + 0.4 * smoothstep(0.06, 0.04, length(q.xy - vec2(0.16, -0.17)))) * 0.85;`,
  })
}
