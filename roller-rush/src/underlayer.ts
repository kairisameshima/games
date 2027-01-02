import * as T from 'three'
import { weather } from './atmosphere.ts'
import { addLightSurface, castLightly, detailReady, type Counts, type Detail } from './detail.ts'
import { handheld } from './device.ts'
import { loadModel } from './library.ts'
import { joinBelly } from './seam.ts'
import { type HemSwitch, layShorts, loadShortsOnSeat, oneSeat, softenHem, type ShortsOnSeat } from './seat.ts'
import { roundSeat } from './skirt-fit.ts'
import type { Outfit } from './outfits.ts'

/** The selector reads these from most to least coverage. Keys are saved preferences. */
export const CLOTHING = {
  shorts: 'Shorts', briefs: 'Briefs', cheeky: 'Cheeky', brazilian: 'Brazilian', thong: 'V-Cut', 't-back': 'T-Back',
}
export type Clothing = keyof typeof CLOTHING
export type FittedCut = Exclude<Clothing, 'shorts'>

type Pattern = { geometry: T.BufferGeometry; joints: string[]; detail: Detail }
type Patterns = { shorts: Pattern; inset: Pattern; laid: ShortsOnSeat }
let patterns: Promise<Patterns> | undefined
const skins = new Map<string, Promise<T.Data3DTexture>>()

/** Linear colour and ambient occlusion, shared across cuts and colourways. */
async function loadSkin(url: URL): Promise<T.Data3DTexture> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Cannot load ${url.pathname}: ${response.status}`)
  const texture = new T.Data3DTexture(new Uint8Array(await response.arrayBuffer()), 30, 25, 20)
  texture.magFilter = texture.minFilter = T.LinearFilter
  texture.needsUpdate = true
  return texture
}

function sharedSkin(outfit: Outfit): Promise<T.Data3DTexture> {
  const url = (outfit.base ?? outfit.id) === 'darkelf'
    ? new URL('./assets/skin-dusk.bin', import.meta.url)
    : new URL('./assets/skin.bin', import.meta.url)
  let skin = skins.get(url.href)
  if (!skin) {
    skin = loadSkin(url).catch(error => { skins.delete(url.href); throw error })
    skins.set(url.href, skin)
  }
  return skin
}

async function load(): Promise<Patterns> {
  const [{ scene }, laid] = await Promise.all([loadModel('spats'), loadShortsOnSeat(handheld), detailReady])
  function pattern(name: string): Pattern {
    const { geometry, skeleton } = scene.getObjectByName(name) as T.SkinnedMesh
    geometry.computeBoundingBox()
    return { geometry, joints: skeleton.bones.map(bone => bone.name), detail: addLightSurface(geometry) }
  }
  return { shorts: pattern('spats'), inset: pattern('inset'), laid }
}

// On one-pieces the shorts continue the fabric above the waist. Other outfits set the cloth to match.
type Suit = {
  color: number
  roughness: number
  metalness?: number
  split?: number
  /** Share of warm light that it gives back in the shade, as all other clothes do. White would look lavender under the open sky without it. */
  fill?: number
  /** Metres that the legs are shorter than usual. */
  shorter?: number
}
const SUITS: Partial<Record<Outfit['id'], Suit>> = {
  badhabit: { color: 0xa1b2cf, roughness: 0.28, metalness: 0.55 },
  'badhabit-alt': { color: 0xdd9286, roughness: 0.28, metalness: 0.55 },
  splithare: { color: 0x211832, split: 0x963bba, roughness: 0.56 },
  'splithare-alt': { color: 0x18a8b9, split: 0xf35394, roughness: 0.56 },
  fullmoon: { color: 0x777f95, roughness: 0.76 },
  'fullmoon-alt': { color: 0xca6b42, roughness: 0.76 },
  rabbithole: { color: 0x100f1b, roughness: 0.19 },
  'rabbithole-alt': { color: 0x4a1029, roughness: 0.19 },
  plumwine: { color: 0x771831, roughness: 0.62 },
  'plumwine-alt': { color: 0x4c287d, roughness: 0.62 },
  laneeight: { color: 0x151c4d, roughness: 0.34 },
  'laneeight-alt': { color: 0x005360, roughness: 0.34 },
  blackbox: { color: 0xfbf3e3, roughness: 0.8, fill: 0.13, shorter: 0.036 },
  'blackbox-alt': { color: 0xfbf3e3, roughness: 0.8, fill: 0.13, shorter: 0.036 },
  // Both slits show her thigh instead of the shorts.
  medusanight: { color: 0x0b2b24, roughness: 0.5, shorter: 0.060 },
  'medusanight-alt': { color: 0x2a0f26, roughness: 0.5, shorter: 0.060 },
}

/** Her thigh in the shade of a hem. */
const SHADED_SKIN = new T.Color(0x8c5638)
/** The tint of the fill light on the rest of her. */
const SHADE_FILL = new T.Color(1, 0.84, 0.60)

/** `cut` for a surface that goes on past both ends of the shorts. */
function knit(outfit: Outfit, bounds: T.Box3, cut = false): T.MeshStandardMaterial {
  const trim = new T.Color(outfit.wheels)
  const suit = SUITS[outfit.id]
  const ink = suit?.color ?? new T.Color(0x181827).lerp(trim, 0.018)
  const lowRise = (outfit.base ?? outfit.id) === 'whaletail'
  const split = suit?.split !== undefined
  const shorter = suit?.shorter ?? 0
  const material = new T.MeshStandardMaterial({ color: ink, side: T.DoubleSide, roughness: suit?.roughness ?? 0.87, metalness: suit?.metalness ?? 0 })
  if (suit?.fill) material.emissive.copy(SHADE_FILL).multiply(material.color).multiplyScalar(suit.fill)
  return weather(material, {
    key: `skater-spats-${lowRise}-${split}-${shorter > 0}-${cut}`,
    uniforms: {
      uTrim: { value: trim }, uHem: { value: bounds.min.y + shorter }, uRise: { value: bounds.max.y - bounds.min.y - shorter },
      ...(split && { uSplit: { value: new T.Color(suit.split) } }),
      ...(shorter && { uInside: { value: SHADED_SKIN } }),
    },
    vertexPars: 'uniform float uHem; varying vec3 vCut;',
    displace: 'vCut = vec3(position.x, position.y - uHem, position.z);',
    fragmentPars: `uniform vec3 uTrim; uniform float uRise; varying vec3 vCut; ${split ? 'uniform vec3 uSplit;' : ''} ${shorter ? 'uniform vec3 uInside;' : ''}`,
    surface: /* glsl */`
      ${shorter || cut ? 'if (vCut.y < 0.0) discard;' : ''}
      ${cut ? 'if (vCut.y > uRise) discard;' : ''}
      ${split ? 'diffuseColor.rgb = mix(diffuseColor.rgb, uSplit, smoothstep(-0.0007, 0.0007, vCut.x));' : ''}
      float sidePanel = smoothstep(0.11, 0.14, abs(vCut.x)) * (1.0 - smoothstep(0.024, 0.027, abs(vCut.z)));
      float aa = max(0.0005, 0.5 * fwidth(vCut.y));
      float tape = 1.0 - smoothstep(0.002 - aa, 0.002 + aa, abs(vCut.y - 0.009));
      diffuseColor.rgb *= 1.0 + 0.52 * sidePanel;
      diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, tape * 0.55 * min(1.0, 0.003 / aa));
      ${lowRise ? `
      float welt = uRise - vCut.y;
      float elastic = 1.0 - smoothstep(0.014 - aa, 0.014 + aa, welt);
      float stitch = 1.0 - smoothstep(0.001 - aa, 0.001 + aa, abs(welt - 0.019));
      diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, 0.88 * elastic + 0.60 * stitch);` : ''}
      ${shorter ? '// A short leg stands open in a split. What shows past the end of the thigh must look like more of it.\n if (!gl_FrontFacing) diffuseColor.rgb = uInside;' : ''}
    `,
  })
}

/** Move hidden triangles to the end, once, before uploading the index. */
function partition(index: T.TypedArray, start: number, length: number, covered: (a: number, b: number, c: number) => boolean): number {
  let end = start + length, i = start
  while (i < end) {
    const a = index[i], b = index[i + 1], c = index[i + 2]
    if (covered(a, b, c)) {
      end -= 3
      index[i] = index[end]
      index[i + 1] = index[end + 1]
      index[i + 2] = index[end + 2]
      index[end] = a
      index[end + 1] = b
      index[end + 2] = c
    } else i += 3
  }
  return end - start
}

export type Inset = { material: T.Material; select: (cut: FittedCut) => void }
/** How far the thigh goes on under a shorter leg, in metres. Less would show a gap in a split, more would push through the cloth. */
const SHORT_OVERLAP = 0.02
/** No triangle on the thigh is taller, in metres. The skin shader does the exact cut, so none that crosses it may be missing. */
const TRIANGLE = 0.03

type FittedMesh = T.SkinnedMesh<T.BufferGeometry, T.Material>
type BoundInset = { mesh: FittedMesh; select: Inset['select'] }

/** Accessories change bone order, so bind the shared cut to this skater's skeleton. */
function bind(source: Pattern, cloth: T.SkinnedMesh, name: string, material: T.Material, hem = -Infinity): FittedMesh {
  const geometry = source.geometry.clone(), detail = { ...source.detail }
  if (hem > -Infinity) {
    // What the shader cuts off must not cast a shadow on the thigh. The points stay, because the fit counts them.
    const { position } = geometry.attributes, index = geometry.index!.array
    detail.light = partition(index, detail.from, detail.light, (a, b, c) => Math.min(position.getY(a), position.getY(b), position.getY(c)) < hem)
    detail.full = partition(index, 0, detail.full, (a, b, c) => Math.max(position.getY(a), position.getY(b), position.getY(c)) < hem)
    geometry.setDrawRange(0, detail.full)
  }
  const { skinIndex, skinWeight } = geometry.attributes
  const joints = source.joints.map(joint => cloth.skeleton.bones.findIndex(bone => bone.name === joint))
  for (let i = 0; i < skinIndex.count; i++) for (let k = 0; k < 4; k++) {
    const bone = skinIndex.getComponent(i, k), mapped = joints[bone]
    if (mapped < 0 && skinWeight.getComponent(i, k)) throw new Error(`Missing ${name} joint ${source.joints[bone]}`)
    skinIndex.setComponent(i, k, Math.max(0, mapped))
  }
  const mesh = new T.SkinnedMesh(geometry, material)
  mesh.name = name
  mesh.receiveShadow = true
  mesh.frustumCulled = false
  mesh.bind(cloth.skeleton, cloth.bindMatrix)
  castLightly(mesh, detail)
  cloth.parent!.add(mesh)
  return mesh
}

export class Underlayer {
  readonly shorts: FittedMesh
  /** The same shorts on the points of the seat. */
  readonly seatShorts: FittedMesh
  readonly skin: T.Data3DTexture
  /** The skin of the low cuts, as it was modelled. */
  readonly bare: T.BufferGeometry
  /** Where stockings cover that skin, by point, 255 for all of it. */
  stockings?: Uint8Array
  private readonly bindInset: () => BoundInset
  private inset?: BoundInset
  private panel!: { geometry: T.BufferGeometry; active: Detail; original: Counts; hidden: Counts }
  private choice: Clothing = 'shorts'
  private onSeat = oneSeat.value
  private hemmed?: T.SkinnedMesh
  private hem?: HemSwitch
  private readonly detachable: boolean
  private skirt?: Counts
  private readonly shorter: number
  /** Height in the rest pose at which the thigh ends below shorter legs. */
  readonly thighEnd: number | undefined
  /** Thighs that only show below shorter legs. */
  private thighs?: { geometry: T.BufferGeometry; active: Detail; bare: Counts; usual: Counts }

  static async create(scene: T.Object3D, outfit: Outfit, inset: (skin: T.Data3DTexture) => Inset): Promise<Underlayer> {
    patterns ??= load().catch(error => { patterns = undefined; throw error })
    const [source, skin] = await Promise.all([patterns, sharedSkin(outfit)])
    return new Underlayer(source, scene.getObjectByName('cloth') as T.SkinnedMesh, outfit, skin, inset)
  }

  private constructor(source: Patterns, cloth: T.SkinnedMesh, outfit: Outfit, skin: T.Data3DTexture, inset: (skin: T.Data3DTexture) => Inset) {
    this.skin = skin
    this.bare = source.inset.geometry
    this.detachable = !!outfit.detachable
    const bounds = source.shorts.geometry.boundingBox!
    this.shorter = SUITS[outfit.id]?.shorter ?? 0
    this.thighEnd = this.shorter ? bounds.min.y + this.shorter + SHORT_OVERLAP : undefined
    this.shorts = bind(source.shorts, cloth, 'spats', knit(outfit, bounds), this.shorter ? bounds.min.y + this.shorter : undefined)
    this.seatShorts = bind(source.inset, cloth, 'spats', knit(outfit, bounds, true), bounds.min.y + this.shorter)
    layShorts(source.laid, this.seatShorts.geometry)
    this.seatShorts.visible = this.onSeat
    this.shorts.visible = !this.onSeat
    this.bindInset = () => {
      const { material, select } = inset(skin)
      const mesh = bind(source.inset, cloth, 'inset', material)
      roundSeat(mesh.geometry, 'fitted')
      joinBelly(mesh, cloth.parent!.getObjectByName('limbs') as T.SkinnedMesh)
      mesh.geometry.setAttribute('stocking', new T.BufferAttribute(this.stockings!, 1, true))
      return { mesh, select }
    }
  }

  /** Shows the shorts and the briefs that are a part of the seat, or the ones with points of their own. */
  show(onSeat: boolean): void {
    if (onSeat === this.onSeat) return
    this.onSeat = onSeat
    this.bendHem()
    this.dress()
  }

  /** Lets the hem of a corset or a top bend with the seat, whenever that is shown. */
  soften(cloth: T.SkinnedMesh): void {
    this.hemmed = cloth
    this.bendHem()
  }

  private bendHem(): void {
    // It takes a while to work out, so only those wait for it who have the new hips on.
    if (this.onSeat && this.hemmed) this.hem ??= softenHem(this.hemmed, this.seatShorts)
    this.hem?.(this.onSeat)
  }

  get clothing(): Clothing {
    return this.choice
  }

  /** Outfits can have skin trimmed for an older, wider cut. Always replace
   * that region, keeping the thigh and waist overlaps for both new surfaces.
   * Only the fabric panel switches in and out of the two draw ranges. */
  cover(geometry: T.BufferGeometry, active: Detail, cloth: boolean): void {
    const { position, fitIndex } = geometry.attributes
    const { min, max } = this.shorts.geometry.boundingBox!
    const hem = min.y + 0.024, waist = max.y - 0.006
    const above = (edge: number) => (a: number, b: number, c: number) => {
      // The waist overlap is narrower than a phone triangle. Cutting by
      // centroid can leave a notch above the waistband on low rises.
      const ya = position.getY(a), yb = position.getY(b), yc = position.getY(c)
      return Math.max(ya, yb, yc) < waist && (ya + yb + yc) / 3 > edge && Math.abs(position.getX(a)) < 0.20
    }
    const covered = cloth ? (a: number, b: number, c: number) => !!(fitIndex.getX(a) || fitIndex.getX(b) || fitIndex.getX(c)) : above(hem)
    const index = geometry.index!.array
    if (!cloth && this.shorter) {
      // [usual skin | thighs below shorter legs | covered] in both ranges.
      const split = (start: number, length: number) => {
        const bare = partition(index, start, length, above(this.thighEnd! + TRIANGLE))
        return [bare, partition(index, start, bare, covered)]
      }
      const [fullBare, full] = split(0, active.full), [lightBare, light] = split(active.full, active.light)
      this.thighs = { geometry, active, bare: { full: fullBare, light: lightBare }, usual: { full, light } }
      this.bareThighs()
      return
    }
    const hidden = { full: partition(index, 0, active.full, covered), light: partition(index, active.full, active.light, covered) }
    if (cloth) {
      this.panel = { geometry, active, original: { ...active }, hidden }
      if (this.detachable) {
        // [sheer skirt | fixed cloth | briefs] lets the two ends change
        // independently, including their shadows, without another draw.
        const { color } = geometry.attributes
        const fixed = (a: number) => color.getZ(a) < 0.5
        this.skirt = { full: partition(index, 0, hidden.full, fixed), light: partition(index, active.full, hidden.light, fixed) }
      }
    }
    Object.assign(active, hidden)
    geometry.setDrawRange(0, active.full)
  }

  private bareThighs(): void {
    if (!this.thighs) return
    const { geometry, active, bare, usual } = this.thighs
    Object.assign(active, this.choice === 'shorts' ? bare : usual)
    geometry.setDrawRange(0, active.full)
  }

  setClothing(choice: Clothing, wrap: boolean): void {
    const { active } = this.panel
    const skip = wrap ? undefined : this.skirt
    if (choice === this.choice && active.skip === skip) return
    if (choice !== 'shorts' && choice !== this.choice) {
      this.inset ??= this.bindInset()
      this.inset.select(choice)
    }
    this.choice = choice
    active.skip = skip
    this.dress()
  }

  private dress(): void {
    const { choice, onSeat } = this, { geometry, active, original, hidden } = this.panel
    this.seatShorts.visible = choice === 'shorts' && onSeat
    this.shorts.visible = choice === 'shorts' && !onSeat
    if (this.inset) this.inset.mesh.visible = choice !== 'shorts'
    this.bareThighs()
    Object.assign(active, choice === 'briefs' && !onSeat ? original : hidden)
    const start = active.skip?.full ?? 0
    geometry.setDrawRange(start, active.full - start)
  }
}
