import * as T from 'three'
import { weather } from './atmosphere.ts'
import { armRoom } from './arm-fit.ts'
import { fitBust } from './bust-fit.ts'
import { addLightSurface, castLightly, detailReady } from './detail.ts'
import { handheld } from './device.ts'
import { fabric, piping, printSurface, printVertex, type Fabric } from './fabric.ts'
import { HipFit } from './hip-fit.ts'
import { loadHolds } from './hold-fit.ts'
import { loadHer, loadTexture } from './library.ts'
import type { Dye, Outfit } from './outfits.ts'
import type { Room } from './moves.ts'
import { Rig, SIDES } from './rig.ts'
import { SeatFit, seatCuts } from './seat-fit.ts'
import { oneSeat, softenHem } from './seat.ts'
import type * as SkateShop from './skate-shop.ts'
import type { Ride } from './ride.ts'
import type { RideModel } from './skateboard.ts'
import { drawInBelts } from './belt-fit.ts'
import { easeGarters, fitWaist, hasSkirt, roundSeat, SkirtFit, tailorSkirt } from './skirt-fit.ts'
import type { FittedCut, Inset } from './underlayer.ts'

const WEAVE_TILE = 0.06
const SEQUIN = 0.008
/** Heights between which the shaft of a boot goes over from the foot to the shin, and how much of the shin's bend its top follows. */
const SHAFT = { from: 0.17, to: 0.285, follow: 0.7 }

/** Soft light from the lens, for the skater only. Keeps her readable against the sun. */
export const heroFill = { uFill: { value: new T.Color(0, 0, 0) } }
/** Her own eyes: the iris in the dark, and where light falls on it. */
const IRIS = { deep: new T.Color().setRGB(0.008, 0.06, 0.085), light: new T.Color().setRGB(0.05, 0.36, 0.38) }
/** How dark the shaded part of a coloured iris is. */
const IRIS_SHADE = 0.17
/** Light of the wheels during a combo, and how much of it there is. */
export const wheelLight = { uHeat: { value: new T.Color() }, uHeated: { value: 0 } }
const fillPars = 'uniform vec3 uFill;'
const fill = 'outgoingLight += diffuseColor.rgb * uFill * occlusion * (0.35 + 0.65 * saturate(dot(normal, normalize(vViewPosition))));'

// Lit areas are see-through in the masks and take their colour from the paint.
const atlas = /* glsl */`
uniform sampler2D uColor;
uniform sampler2D uRelief;
uniform sampler2D uMasks;
varying vec2 vAtlas;
varying float vTall;
// A pulse climbs from the skates to the helmet and fades behind its front.
vec3 shine(vec3 tint, float seeThrough) {
  float pulse = exp(-5.0 * fract(uTime * 0.62 - vTall * 0.55));
  return tint * (1.0 - seeThrough) * (1.5 + 3.5 * uDusk) * (0.8 + 1.3 * pulse);
}
`
const atlasVertex = 'varying vec2 vAtlas; varying float vTall;'
const atlasPlace = 'vAtlas = uv; vTall = position.y;'

// Sequins and mirror tiles. Every cell is tilted its own way and flashes when it catches one of the lights around her.
// Cells grow with distance, so a flash always covers about a pixel instead of shimmering.
const glitter = /* glsl */`
uniform float uGlitter;
uniform float uMetres;
vec3 cellTilt(vec2 cell) {
  return fract(sin(vec3(dot(cell, vec2(127.1, 311.7)), dot(cell, vec2(269.5, 183.3)), dot(cell, vec2(419.2, 371.9)))) * 43758.5453) - 0.5;
}
float flash(vec2 at, vec3 n, vec3 halfway) { return pow(max(dot(normalize(n + cellTilt(floor(at)) * 1.25), halfway), 0.0), 220.0); }
vec3 sparkle(vec2 at, vec3 n, vec3 v) {
  vec2 cells = at * uMetres / ${SEQUIN};
  float level = max(log2(max(length(dFdx(cells)), length(dFdy(cells))) * 1.4), 0.0);
  float scale = exp2(-floor(level));
  vec3 total = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    vec3 from = i == 0 ? uSunDirection : i == 1 ? vec3(0.72, 0.5, 0.48) : vec3(-0.52, 0.68, 0.52);
    vec3 tint = i == 0 ? vec3(1.0, 0.78, 0.5) : i == 1 ? vec3(1.0, 0.5, 0.78) : vec3(0.55, 0.9, 1.0);
    vec3 halfway = normalize((viewMatrix * vec4(from, 0.0)).xyz + v);
    total += tint * mix(flash(cells * scale, n, halfway), flash(cells * scale * 0.5, n, halfway), fract(level));
  }
  return total * 7.0;
}
`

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
uniform vec3 uIrisDeep;
uniform vec3 uIrisLight;
float eyeNoise(float a) { return sin(a * 23.0) * 0.5 + sin(a * 41.0 + 1.7) * 0.3 + sin(a * 67.0 + 0.6) * 0.2; }
`

type Expression = 'blink' | 'smile' | 'shout' | 'focus'

/** The boots are modelled in one stiff piece. This lets their shafts give way at the ankle. */
function softenBoots({ geometry, skeleton }: T.SkinnedMesh): void {
  const { position, skinIndex, skinWeight } = geometry.attributes
  for (const side of SIDES) {
    const [foot, shin] = ['foot', 'shin'].map(name => skeleton.bones.findIndex(bone => bone.name === name + side))
    for (let i = 0; i < position.count; i++) {
      if (skinIndex.getX(i) !== foot || skinWeight.getX(i) < 1) continue
      const share = SHAFT.follow * T.MathUtils.smoothstep(position.getY(i), SHAFT.from, SHAFT.to)
      skinIndex.setY(i, shin)
      skinWeight.setXY(i, 1 - share, share)
    }
  }
}

/** What `armRoom` found for each outfit, kept for when it comes out of the closet again. */
const rooms = new Map<string, Room>()

export class Skater {
  readonly outfit: Outfit
  readonly ride: Ride
  readonly gloved: boolean
  readonly root: T.Object3D
  readonly rig: Rig
  readonly fit: HipFit | undefined
  readonly textures: readonly T.Texture[]
  /** From the wheels to the top of whatever is on her helmet. */
  readonly height: number
  /** How far these clothes hold crossed arms ahead. */
  readonly room: Readonly<Room>
  private readonly face: T.SkinnedMesh
  private readonly seat: SeatFit | undefined
  private skirt?: SkirtFit
  private readonly shoes?: T.SkinnedMesh
  readonly board: RideModel | null

  private constructor(outfit: Outfit, ride: Ride, scene: T.Object3D, materials: Record<string, T.Material>, textures: T.Texture[], shop: typeof SkateShop | null,
                      fit: HipFit | undefined, seat: SeatFit | undefined) {
    this.fit = fit
    this.seat = seat
    if (fit) {
      fit.shade(materials.cloth, 'briefs')
      fit.shade(materials.limbs, 'limbs')
    }
    seat?.shade(materials.limbs)
    this.outfit = outfit
    this.ride = ride
    this.root = scene
    this.textures = textures
    const bones = new Map<string, T.Bone>()
    const base = outfit.base ?? outfit.id
    let face: T.SkinnedMesh | null = null
    let gloved = false
    let height = 0
    const skirted = hasSkirt(scene)
    const worn = new Map<string, T.SkinnedMesh>()
    scene.traverse(node => { if (node instanceof T.SkinnedMesh) worn.set((node.material as T.Material).name, node) })
    for (const kind of ['limbs', 'cloth', 'gear', 'shell']) if (worn.has(kind)) roundSeat(worn.get(kind)!.geometry, fit ? 'fitted' : 'bare')
    if (skirted) tailorSkirt(worn.get('cloth')!, ['gear', 'shell'].flatMap(kind => worn.get(kind) ?? []))
    scene.traverse(node => {
      if (node instanceof T.Bone) bones.set(node.name, node)
      if (!(node instanceof T.SkinnedMesh) || node === fit?.underlayer.shorts || node === fit?.underlayer.seatShorts) return
      const kind = (node.material as T.Material).name
      node.material = materials[kind]
      if (ride === 'parkour' && kind === 'cloth') {
        // Cuffs also follow the wrist. Only a glove has cloth faces that follow the fingers.
        const middle = node.skeleton.bones.findIndex(bone => bone.name === 'middleL')
        const { index, attributes }: T.BufferGeometry = node.geometry
        gloved = index!.array.some(i => attributes.skinIndex.getX(i) === middle)
      }
      if (fit && !skirted && (kind === 'cloth' || kind === 'gear' || kind === 'shell')) fitWaist(node.geometry)
      if (fit && !skirted && kind === 'cloth') {
        drawInBelts(node)
        softenHem(node, fit.underlayer.seatShorts)
      }
      if (fit && kind === 'cloth' && outfit.garters) easeGarters(node)
      // The diver's straps and the clear rain covers leave with the skates.
      const covers = kind === 'cloth' && base === 'wetwild'
      if (shop) {
        if (kind === 'gear' || covers || kind === 'cloth' && base === 'diver') shop.removeSkates(node)
      } else if (kind === 'gear' || kind === 'shell' || covers) softenBoots(node)
      node.receiveShadow = true
      // An opaque shadow from the sunglasses would hide the eyes behind them.
      if (kind !== 'lens') {
        const detail = addLightSurface(node.geometry)
        castLightly(node, detail)
        if (kind === 'cloth' || kind === 'limbs') fit?.underlayer.cover(node.geometry, detail, kind === 'cloth')
        if (kind === 'cloth') this.skirt = SkirtFit.attach(node)
      }
      node.frustumCulled = false
      if (kind === 'head') face = node
      node.geometry.computeBoundingBox()
      height = Math.max(height, node.geometry.boundingBox!.max.y)
    })
    this.height = height
    this.gloved = gloved
    if (!face) throw new Error('The skater model has no head mesh')
    this.face = face
    fitBust(scene)
    // Reads the rest pose, so it has to exist before she moves for the first time.
    this.rig = new Rig(scene, bones)
    if (shop) {
      const map = shop.screenprint(outfit, handheld)
      textures.push(map)
      const suede = weather(new T.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.78 }), {
        key: 'skater-shoes', uniforms: heroFill, fragmentPars: fillPars, finish: fill,
      })
      this.shoes = shop.laceUp(this.rig, this.face, suede, handheld)
      this.board = ride === 'board' ? shop.createSkateboard(map, outfit.wheels, handheld) : null
    } else this.board = null
    const key = `${outfit.id} ${ride}`
    this.room = rooms.get(key) ?? armRoom(scene, this.rig)
    rooms.set(key, this.room)
  }

  /** The same final pose drives the clothes in play, falls and recorded frames. */
  applyPose(): void {
    this.rig.apply()
    this.fit?.update(this.rig)
    this.seat?.update(this.rig)
    this.skirt?.update(this.rig)
  }

  /** Frees the graphics memory of an outfit that nobody wears. */
  dispose(): void {
    this.fit?.dispose()
    this.skirt?.dispose()
    this.board?.dispose()
    this.root.traverse(node => {
      if (!(node instanceof T.SkinnedMesh)) return
      if (node !== this.shoes) node.geometry.dispose()
      node.skeleton.dispose()
      ;(node.material as T.Material).dispose()
    })
    for (const texture of this.textures) {
      texture.dispose()
      if (texture.image instanceof ImageBitmap) texture.image.close()
    }
  }

  /** How much there is of each expression right now. */
  get expressions(): number[] {
    return this.face.morphTargetInfluences!
  }

  express(expression: Expression, amount: number): void {
    this.face.morphTargetInfluences![this.face.morphTargetDictionary![expression]] = amount
  }

  static async load(outfit: Outfit, ride: Ride): Promise<Skater> {
    // An alternate colourway has no model, relief or mask files of its own; it wears its original's.
    const base = outfit.base ?? outfit.id, cut = seatCuts[base]
    const name = `skater_${base}`
    const paint = `skater_${outfit.id}`
    const model = loadHer(name), pictures = [
      loadTexture(`${paint}_wear_c`, 'color'), loadTexture(`${name}_wear_n`, 'data'), loadTexture(`${name}_wear_m`, 'data'),
      loadTexture(`${paint}_gear_c`, 'color'), loadTexture(`${name}_gear_n`, 'data'), loadTexture(`${name}_gear_m`, 'data'),
    ]
    const files = Promise.all([model, Promise.all(pictures), sharedWeave(), ride === 'skates' ? null : import('./skate-shop.ts'), cut && loadHolds()])
    // If one file is missing the others are of no use, and pictures take a lot of memory until somebody closes them.
    files.catch(() => { for (const one of pictures) one.then(({ image }) => (image as ImageBitmap).close(), () => {}) })
    const [{ scene }, [wearColor, wearRelief, wearMasks, gearColor, gearRelief, gearMasks], weave, shop, keys] = await files
    const seat = cut && keys ? new SeatFit(scene, cut, keys) : undefined
    // Size of the whole clothing atlas, for tiling fabric detail at its true size.
    const metres = { value: scene.getObjectByName('rig')!.userData.metres as number }
    const sparkles = { uGlitter: { value: outfit.glitters ? 1 : 0 }, uMetres: metres }
    const wear = { uColor: { value: wearColor }, uRelief: { value: wearRelief }, uMasks: { value: wearMasks }, uWeave: { value: weave }, ...sparkles }
    const print = scene.getObjectByName('briefL') ? fabric(outfit, handheld) : undefined
    const fit = print && await HipFit.create(scene, outfit, skin => insetMaterial(skin, weave, print))
    const gear = { uColor: { value: gearColor }, uRelief: { value: gearRelief }, uMasks: { value: gearMasks }, uWheels: { value: new T.Color(outfit.wheels) }, ...sparkles }
    await detailReady
    const eye = scene.getObjectByName('eyeL')!
    const ball = new T.Box3().setFromBufferAttribute((scene.getObjectByName('eyes') as T.SkinnedMesh).geometry.getAttribute('position') as T.BufferAttribute)
    scene.updateMatrixWorld(true)
    const centre = eye.getWorldPosition(new T.Vector3())
    return new Skater(outfit, ride, scene, {
      cloth: clothMaterial(wear, outfit, print), head: skinMaterial(wear, true), limbs: skinMaterial(wear, false, fit), gear: gearMaterial(gear), shell: shellMaterial(gear),
      get lens() { return shellMaterial(gear, true) },
      hair: hairMaterial(outfit.dye, outfit.split ?? outfit.dye), eyes: eyeMaterial(centre, (ball.max.y - ball.min.y) / 2, outfit.eyes),
    }, [wearColor, wearRelief, wearMasks, gearColor, gearRelief, gearMasks], shop, fit, seat)
  }
}

let weave: Promise<T.Texture> | null = null

/** The weave of the fabric is the same for every outfit. */
function sharedWeave(): Promise<T.Texture> {
  return weave ??= loadTexture('weave_n', 'data', true).catch(error => { weave = null; throw error })
}

type Textures = Record<string, T.IUniform>

/** Leaves out every other pixel of sheer cloth, so that what lies behind it shows without any sorting. */
const thin = 'if (vSheer > 0.5 && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) < 0.5) discard;'

function clothMaterial(uniforms: Textures, outfit: Outfit, print?: Fabric): T.Material {
  const material = new T.MeshStandardMaterial({ side: T.DoubleSide })
  const sheer = outfit.sheer === true
  return weather(material, {
    key: `skater-cloth-${sheer}-${!!print}`, uniforms: { ...uniforms, ...heroFill, ...print?.uniforms },
    vertexPars: `${atlasVertex}
      ${print ? printVertex + 'varying vec3 vPrint;' : ''}
      attribute vec4 color;
      ${sheer ? 'varying float vSheer;' : ''}`,
    // Loose panels ripple in the airflow. The mask is painted per vertex.
    displace: `${atlasPlace}
      ${print ? `
      float tile = floor((uv.x + 0.25) / 2.0);
      vAtlas.x -= 2.0 * tile;
      vPrint = vec3(printPoint(position), tile);` : ''}
      ${sheer ? 'vSheer = color.b;' : ''}
      float ripple = sin(uTime * 31.0 + position.y * 38.0 + color.g * 6.0) * 0.55 + sin(uTime * 47.0 - position.y * 61.0 + position.x * 40.0) * 0.45;
      transformed += objectNormal * color.r * uWind * (0.0022 + 0.0038 * ripple);`,
    fragmentPars: `${atlas} ${glitter} ${fillPars} uniform sampler2D uWeave; ${sheer ? 'varying float vSheer;' : ''}
      ${print ? printSurface + 'varying vec3 vPrint;' : ''}`,
    surface: /* glsl */`
      ${sheer ? thin : ''}
      vec4 masks = texture2D(uMasks, vAtlas);
      occlusion = masks.r;
      float fuzz = masks.b;
      ${print ? `
      vec4 footprint = vec4(dFdx(vPrint.xy), dFdy(vPrint.xy));
      if (vPrint.z > 0.5) {
        // The first tagged tile is fabric, the other two are its rolled bindings.
        Textile panel = textile(vPrint.xy, footprint, vec4(0.0, 1.0, 0.0, step(1.5, vPrint.z)));
        diffuseColor.rgb = panel.color;
        slope = panel.slope;
        slopeUv = vPrint.xy;
        surfaceRoughness = panel.rough;
        surfaceMetal = panel.metal;
        fuzz = uFinish.y;
      } else` : ''} {
        vec3 tint = texture2D(uColor, vAtlas).rgb;
        vec3 packed = texture2D(uRelief, vAtlas).rgb;
        vec2 weaveUv = vAtlas * uMetres / ${WEAVE_TILE};
        vec3 weave = texture2D(uWeave, weaveUv).rgb;
        diffuseColor.rgb = tint * mix(1.0, 0.82 + 0.36 * weave.b, masks.b * 0.6);
        slope = slopeOf(packed.rg) + slopeOf(weave.rg) * masks.b * 0.55;
        slopeUv = vAtlas;
        surfaceRoughness = packed.b;
        surfaceMetal = masks.g;
        glow = shine(tint, masks.a);
      }`,
    // Fibres catch light at grazing angles.
    finish: /* glsl */`
      float graze = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 3.2);
      outgoingLight += diffuseColor.rgb * (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse * 0.35) / max(diffuseColor.rgb, vec3(0.04)) * graze * fuzz * 0.55 * occlusion;
      if (uGlitter > 0.0) outgoingLight += sparkle(vAtlas, normal, normalize(vViewPosition)) * max(masks.g - 0.03, 0.0) * occlusion;
      ${fill}`,
  })
}

// art/skater/skin.py: a 12 mm grid in the unposed model, independent of the
// garment UVs. The inset and both overlap bands read exactly the same field.
const skinVolume = /* glsl */`
  uniform highp sampler3D uSkin;
  varying vec3 vSkinPoint;
  vec4 skinAtRest() {
    return texture(uSkin, (vSkinPoint - vec3(-0.180, 0.830, -0.135)) / vec3(0.360, 0.300, 0.240));
  }
`

function skinMaterial(uniforms: Textures, head: boolean, fit?: HipFit): T.Material {
  const material = new T.MeshPhysicalMaterial({ ior: 1.42 })
  const thighEnd = fit?.underlayer.thighEnd
  const overlap = fit && {
    ...(thighEnd !== undefined && { uThighEnd: { value: thighEnd } }),
    uSkin: { value: fit.underlayer.skin },
    uShorts: { get value() { return fit.underlayer.clothing === 'shorts' } },
  }
  return weather(material, {
    key: `skater-skin-${head}-${!!fit}-${thighEnd !== undefined}`, uniforms: { ...uniforms, ...heroFill, ...overlap },
    vertexPars: `${atlasVertex}
      ${fit ? 'varying vec3 vSkinPoint;' : ''}
      varying float vHair;
      attribute vec4 color;`,
    displace: `${atlasPlace} vHair = color.b; ${fit ? 'vSkinPoint = position;' : ''}`,
    fragmentPars: `${atlas} ${fillPars} varying float vHair; ${fit ? skinVolume + 'uniform bool uShorts;' : ''} ${thighEnd === undefined ? '' : 'uniform float uThighEnd;'}`,
    finish: fill,
    surface: /* glsl */`
      ${thighEnd === undefined ? '' : '// Whole triangles would leave teeth along the hem.\n if (uShorts && abs(vSkinPoint.x) < 0.20 && vSkinPoint.y > uThighEnd && vSkinPoint.y < uThighEnd + 0.10) discard;'}
      vec3 packed = texture2D(uRelief, vAtlas).rgb;
      occlusion = texture2D(uMasks, vAtlas).r;
      diffuseColor.rgb = texture2D(uColor, vAtlas).rgb;
      slope = slopeOf(packed.rg);
      slopeUv = vAtlas;
      surfaceRoughness = packed.b;
      ${fit ? `
      if (!uShorts && abs(vSkinPoint.x) < 0.20 && vTall > 0.796 && vTall < 1.165) {
        // The skin of the low cuts ends at 1.122. Until there both have the same colour, or its end would show on a bare belly.
        float lap = smoothstep(0.796, 0.846, vTall) * (1.0 - smoothstep(1.122, 1.165, vTall));
        vec4 skin = skinAtRest();
        diffuseColor.rgb = mix(diffuseColor.rgb, skin.rgb, lap);
        occlusion = mix(occlusion, skin.a, lap);
        slope *= 1.0 - lap;
        surfaceRoughness = mix(surfaceRoughness, 0.50, lap);
      }` : ''}
      if (vHair > 0.25) {
        diffuseColor.rgb = vHair > 0.75 ? vec3(0.012, 0.006, 0.012) : vec3(0.055, 0.02, 0.045);
        slope = vec2(0.0);
        occlusion = 1.0;
        surfaceRoughness = 0.6;
      }`,
    lighting: skinLighting,
  })
}

const inlays = { cheeky: 1, brazilian: 2, thong: 3, 't-back': 4, briefs: 5 }

// Evaluate the openings per fragment too. On the phone mesh a triangle
// can span both edges, leaving no vertex inside the fabric.
const insetCut = /* glsl */`
  uniform int uInlay;
  float roundedJoin(float a, float b, float radius) {
    float overlap = max(0.0, 1.0 - abs(a - b) / radius);
    return max(a, b) + 0.25 * radius * overlap * overlap;
  }
  float waistHeight(vec3 p, float turn) {
    float hip = smoothstep(0.0, 0.150, abs(p.x));
    if (uInlay == ${inlays.cheeky}) return 1.086 + 0.006 * hip - 0.010 * turn;
    return 1.079 + 0.017 * hip - 0.007 * turn;
  }

  // Rise is measured along the pattern, before the legs bend. The scoop
  // widens early on Cheeky, while Brazilian flares just below the hip.
  float panelDistance(vec3 p, float turn) {
    bool scoop = uInlay == ${inlays.cheeky};
    float rise = clamp((p.y - 0.940) / 0.120, 0.0, 1.0);
    float back = scoop ? 0.020 + rise * (0.129 - 0.025 * rise)
                       : 0.016 + rise * (0.048 + 0.056 * rise);
    float front = scoop ? 0.032 + rise * (0.081 + 0.034 * rise)
                        : 0.029 + rise * (0.073 + 0.041 * rise);
    float x = abs(p.x);
    float side = (mix(back, front, turn) - x) / (1.0 + 0.56 * rise);
    float bottom = p.y - 0.933 - 0.39 * x;
    float opening = -roundedJoin(-side, -bottom, 0.023);
    float band = p.y - (scoop ? 1.052 : 1.054) + 0.014 * turn;
    return min(waistHeight(p, turn) - p.y, roundedJoin(opening, band, scoop ? 0.031 : 0.026));
  }

  // High at the sides, full behind, and up to the same waist as the shorts.
  float briefsDistance(vec3 p, float turn) {
    float x = abs(p.x), t = clamp((x - 0.014) / 0.106, 0.0, 1.0);
    float opening = 0.936 + mix(0.132 * t * t * (3.0 - 2.0 * t), max(0.0, x - 0.021), turn);
    float steep = mix(7.47 * t * (1.0 - t), smoothstep(0.019, 0.023, x), turn);
    float waist = mix(1.098, 1.075 + 0.024 * smoothstep(0.0, 0.12, x), turn);
    return min(waist - p.y, (p.y - opening) / sqrt(1.0 + steep * steep));
  }

  float insetDistance(vec3 p) {
    float turn = 1.0 - smoothstep(-0.088, 0.005, p.z);
    if (uInlay == ${inlays.briefs}) return briefsDistance(p, turn);
    if (uInlay == ${inlays.cheeky} || uInlay == ${inlays.brazilian}) return panelDistance(p, turn);
    bool tBack = uInlay == ${inlays['t-back']};
    float waist = (tBack ? 1.078 : 1.075) - 0.021 * (1.0 - smoothstep(-0.110, -0.030, p.z));
    float rise = clamp((p.y - 0.943) / (waist - 0.943), 0.0, 1.0);
    float rise2 = rise * rise;
    float backWidth = tBack ? 0.004 : 0.0105 + 0.032 * rise2 * rise2 * rise;
    float frontWidth = 0.026 + (tBack ? 0.064 * rise2 : 0.077 * rise * sqrt(rise));
    float side = (mix(backWidth, frontWidth, turn) - abs(p.x)) / (1.0 + 0.45 * turn * rise);
    float bottom = p.y - 0.934 - 0.45 * abs(p.x);
    // Round the leg opening and compensate for the longer path of the
    // binding as it wraps under the body, without widening the back.
    float panel = -roundedJoin(-side, -bottom, mix(0.010, 0.024, turn));
    panel *= 1.0 + 0.72 * turn * (1.0 - turn);
    float band = p.y - waist;
    // Stop at the binding, not at the uneven intersection of the skin
    // overlaps. A low-rise waist leaves that intersection in plain view.
    if (!tBack) return min(0.014 - band, roundedJoin(panel, band, mix(0.014, 0.024, turn)));
    return min(0.005 - band, roundedJoin(panel, band + 0.005, mix(0.003, 0.021, turn)));
  }
`
function insetMaterial(skin: T.Data3DTexture, weave: T.Texture, print: Fabric): Inset {
  const material = new T.MeshPhysicalMaterial({ ior: 1.42, side: T.DoubleSide })
  let cut: FittedCut | undefined
  const uBriefs = { get value() { return cut === 'briefs' && !oneSeat.value } }, uInlay = { value: 0 }
  material.addEventListener('dispose', print.dispose)
  weather(material, {
    key: 'skater-inset', uniforms: { ...heroFill, uSkin: { value: skin }, uWeave: { value: weave }, ...print.uniforms, uBriefs, uInlay },
    vertexPars: `${printVertex} ${insetCut} varying vec3 vSkinPoint; varying vec2 vPrint;`,
    displace: `
      cutDistance = uBriefs ? 0.0 : insetDistance(position);
      vSkinPoint = position;
      vPrint = printPoint(position);
      if (uInlay == ${inlays.cheeky} || uInlay == ${inlays.brazilian}) {
        float turn = 1.0 - smoothstep(-0.088, 0.005, position.z);
        vPrint.y += (waistHeight(position, turn) - 1.097) * 1000.0;
      }`,
    fragmentPars: `${skinVolume} ${fillPars} ${insetCut} uniform bool uBriefs; uniform sampler2D uWeave;
      varying vec2 vPrint;
      varying float vSeatShade;
      ${printSurface} ${piping}`,
    surface: /* glsl */`
      vec4 skin = skinAtRest();
      diffuseColor.rgb = skin.rgb;
      occlusion = skin.a;
      surfaceRoughness = 0.50;
      if (!uBriefs) {
        float distanceMM = 1000.0 * insetDistance(vSkinPoint);
        vec2 edge = vec2(dFdx(distanceMM), dFdy(distanceMM));
        vec4 footprint = vec4(dFdx(vPrint), dFdy(vPrint));
        // Across the centerline the signed distance can be identical on
        // both sides of a pixel. Use the print footprint there and count
        // only the portion of the pixel covered by the narrow strap.
        float x = abs(vPrint.x);
        float lateral = 0.5 * (abs(footprint.x) + abs(footprint.z));
        float aa = 0.5 * (abs(edge.x) + abs(edge.y));
        aa = clamp(max(aa, min(lateral, 3.0 * lateral - x)), 0.35, 16.0);
        float cloth = clamp(min(0.5 + 0.5 * distanceMM / aa, (x + distanceMM) / aa), 0.0, 1.0);
        float nearEdge = max(0.0, distanceMM - aa);
        float farEdge = distanceMM + min(aa, x);
        vec4 tape = edging(vPrint, 0.5 * (nearEdge + farEdge), max(0.35, 0.5 * (farEdge - nearEdge)));
        slopeUv = vPrint;
        if (cloth > 0.0) {
          Textile panel = textile(vPrint, footprint, tape);
          diffuseColor.rgb = mix(skin.rgb, panel.color, cloth);
          occlusion = mix(skin.a, min(0.89, skin.a), cloth);
          surfaceRoughness = mix(0.50, panel.rough, cloth);
          surfaceMetal = panel.metal * cloth;
          slope = panel.slope * cloth;
        }
        // Fade the rolled edge and its contact shadow once it fits in a pixel.
        float resolve = 1.0 - smoothstep(0.6, 3.5, aa);
        float contact = (1.0 - cloth) * (1.0 - smoothstep(0.0, 3.2, -distanceMM));
        occlusion *= (1.0 - vSeatShade) * (1.0 - 0.22 * contact * resolve);
        vec2 gradient = edge.x * footprint.wz - edge.y * footprint.yx;
        float handedness = sign(footprint.x * footprint.w - footprint.y * footprint.z);
        float outside = 1.0 - smoothstep(0.0, 2.3, abs(distanceMM - 0.9));
        float inside = 1.0 - smoothstep(0.0, 2.1, abs(distanceMM - 3.1));
        float relief = 0.35 * outside - 0.12 * inside;
        slope -= gradient * (handedness * resolve * relief * inversesqrt(max(1e-8, dot(gradient, gradient))));
      }`,
    lighting: skinLighting,
    finish: fill,
  })
  return {
    material,
    select(choice): void {
      print.select(choice)
      cut = choice
      uInlay.value = inlays[choice]
    },
  }
}

function gearMaterial(uniforms: Textures): T.Material {
  const material = new T.MeshStandardMaterial()
  return weather(material, {
    key: 'skater-gear', uniforms: { ...uniforms, ...heroFill, ...wheelLight },
    vertexPars: atlasVertex,
    displace: atlasPlace,
    fragmentPars: `${atlas} ${fillPars} uniform vec3 uWheels; uniform vec3 uHeat; uniform float uHeated;`,
    finish: fill,
    surface: /* glsl */`
      vec3 packed = texture2D(uRelief, vAtlas).rgb;
      vec4 masks = texture2D(uMasks, vAtlas);
      diffuseColor.rgb = texture2D(uColor, vAtlas).rgb;
      slope = slopeOf(packed.rg);
      slopeUv = vAtlas;
      surfaceRoughness = packed.b;
      surfaceMetal = masks.g;
      occlusion = masks.r;
      // Light-up wheels take over once the sun is gone, or once a combo sets them alight.
      glow = mix(uWheels, uHeat, min(uHeated, 1.0)) * masks.b * (0.12 + 3.4 * max(uDusk, uHeated)) + shine(diffuseColor.rgb, masks.a);`,
  })
}

function shellMaterial(uniforms: Textures, lens = false): T.Material {
  const material = new T.MeshPhysicalMaterial({
    clearcoat: lens ? 0.65 : 1, clearcoatRoughness: lens ? 0.10 : 0.05, side: T.DoubleSide,
    transparent: lens, opacity: lens ? 0.88 : 1, depthWrite: !lens, forceSinglePass: lens,
  })
  return weather(material, {
    key: 'skater-shell', uniforms: { ...uniforms, ...heroFill },
    vertexPars: atlasVertex,
    displace: atlasPlace,
    fragmentPars: `${atlas} ${glitter} ${fillPars}`,
    finish: `
      if (uGlitter > 0.0) outgoingLight += sparkle(vAtlas * 0.4, normal, normalize(vViewPosition)) * masks.g * occlusion;
      ${fill}`,
    surface: /* glsl */`
      vec3 packed = texture2D(uRelief, vAtlas).rgb;
      vec4 masks = texture2D(uMasks, vAtlas);
      diffuseColor.rgb = texture2D(uColor, vAtlas).rgb;
      slope = slopeOf(packed.rg);
      slopeUv = vAtlas;
      surfaceRoughness = packed.b + 0.18 * (1.0 - masks.g);
      surfaceMetal = masks.g;
      occlusion = masks.r;
      glow = shine(diffuseColor.rgb, masks.a);`,
  })
}

function dyeColors(dye: Dye): T.IUniform<T.Color[]> {
  return { value: dye.map(hex => new T.Color(hex)) }
}

function hairMaterial(dye: Dye, split: Dye): T.Material {
  const material = new T.MeshStandardMaterial({ roughness: 0.55, side: T.DoubleSide })
  return weather(material, {
    key: 'skater-hair', uniforms: { uDye: dyeColors(dye), uSplit: dyeColors(split), ...heroFill }, finish: fill,
    vertexPars: `varying vec2 vStrand;
      varying vec4 vLock;
      attribute vec4 color;`,
    displace: 'vStrand = uv; vLock = color;',
    fragmentPars: `${fillPars} uniform vec3 uDye[3];
      uniform vec3 uSplit[3];
      varying vec2 vStrand;
      varying vec4 vLock;
      float line(float x) { float i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(fract(sin(i * 91.7) * 4375.5), fract(sin((i + 1.0) * 91.7) * 4375.5), f); }`,
    surface: /* glsl */`
      float fine = line(vStrand.x * 1900.0 + vLock.g * 97.0), broad = line(vStrand.x * 420.0 + vLock.g * 31.0 + vStrand.y * 6.0);
      bool other = vLock.b > 0.5;
      vec3 dye = mix(other ? uSplit[0] : uDye[0], other ? uSplit[1] : uDye[1], smoothstep(0.0, 0.42, vLock.r));
      dye = mix(dye, other ? uSplit[2] : uDye[2], smoothstep(0.5, 1.0, vLock.r + (vLock.g - 0.5) * 0.35));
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

function eyeMaterial(centre: T.Vector3, radius: number, color?: number): T.Material {
  const light = color === undefined ? IRIS.light : new T.Color(color)
  const deep = color === undefined ? IRIS.deep : light.clone().multiplyScalar(IRIS_SHADE)
  const material = new T.MeshPhysicalMaterial({ clearcoat: 0.32, clearcoatRoughness: 0.03, roughness: 0.5, specularIntensity: 0.25 })
  return weather(material, {
    key: 'skater-eyes', uniforms: { uEyeCentre: { value: centre }, uEyeRadius: { value: radius }, uIrisDeep: { value: deep }, uIrisLight: { value: light }, ...heroFill }, finish: fill,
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
      vec3 hue = mix(uIrisDeep, uIrisLight, smoothstep(0.2, 0.95, t) * (0.55 + 0.45 * fibre));
      hue = mix(hue, vec3(0.5, 0.36, 0.1), (1.0 - smoothstep(0.32, 0.62, t)) * 0.75 * (0.5 + 0.5 * fibre));
      hue *= mix(1.0, 0.16, smoothstep(0.78, 1.0, t));
      hue *= 0.75 + 0.7 * (1.0 - smoothstep(-0.8, 0.5, q.y / iris));
      hue = mix(hue, vec3(0.002), (1.0 - smoothstep(0.38, 0.43, t)));
      vec3 white = mix(vec3(0.72, 0.68, 0.66), vec3(0.6, 0.3, 0.27), smoothstep(0.6, 1.0, r) * 0.6);
      diffuseColor.rgb = mix(hue, white, smoothstep(0.96, 1.06, t));
      // Upper lid shades the ball.
      occlusion = mix(0.42, 1.0, (1.0 - smoothstep(0.05, 0.62, q.y)));
      diffuseColor.rgb *= occlusion;
      glow = hue * (1.0 - smoothstep(0.8, 1.0, t)) * 0.22 * smoothstep(0.35, 0.45, t);
      // A fixed catch light keeps the eyes alive when nothing bright is in front of her.
      vec2 spark = q.xy - vec2(-0.17, 0.2);
      glow += vec3(1.0, 0.95, 0.88) * ((1.0 - smoothstep(0.085, 0.115, length(spark))) + 0.4 * (1.0 - smoothstep(0.04, 0.06, length(q.xy - vec2(0.16, -0.17))))) * 0.85;`,
  })
}
