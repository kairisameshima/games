import * as T from 'three'
import { weather } from './atmosphere.ts'
import { addLightSurface, castLightly, detailReady, type Detail } from './detail.ts'
import { loadModel } from './library.ts'
import type { Outfit } from './outfits.ts'

type Pattern = { geometry: T.BufferGeometry; joints: string[]; detail: Detail }
let pattern: Promise<Pattern> | undefined

async function load(): Promise<Pattern> {
  const [{ scene }] = await Promise.all([loadModel('spats'), detailReady])
  const { geometry, skeleton } = scene.getObjectByName('spats') as T.SkinnedMesh
  geometry.computeBoundingBox()
  return { geometry, joints: skeleton.bones.map(bone => bone.name), detail: addLightSurface(geometry) }
}

function knit(outfit: Outfit, hem: number): T.MeshStandardMaterial {
  const trim = new T.Color(outfit.wheels)
  const ink = new T.Color(0x181827).lerp(trim, 0.018)
  return weather(new T.MeshStandardMaterial({ color: ink, side: T.DoubleSide, roughness: 0.87 }), {
    key: 'skater-spats', uniforms: { uTrim: { value: trim }, uHem: { value: hem } },
    vertexPars: 'uniform float uHem; varying vec3 vCut;',
    displace: 'vCut = vec3(abs(position.x), position.y - uHem, position.z);',
    fragmentPars: 'uniform vec3 uTrim; varying vec3 vCut;',
    surface: /* glsl */`
      float sidePanel = smoothstep(0.11, 0.14, vCut.x) * (1.0 - smoothstep(0.024, 0.027, abs(vCut.z)));
      float aa = max(0.0005, 0.5 * fwidth(vCut.y));
      float tape = 1.0 - smoothstep(0.002 - aa, 0.002 + aa, abs(vCut.y - 0.009));
      diffuseColor.rgb *= 1.0 + 0.52 * sidePanel;
      diffuseColor.rgb = mix(diffuseColor.rgb, uTrim, tape * 0.55 * min(1.0, 0.003 / aa));
    `,
  })
}

/** Move hidden triangles to the end, once, before uploading the index. The two
 * settings then use different lengths of the same buffer on screen and in shadows. */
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

export class Spats {
  readonly mesh: T.SkinnedMesh<T.BufferGeometry, T.MeshStandardMaterial>
  private readonly layers: { geometry: T.BufferGeometry; active: Detail; original: Detail; exposed: Detail }[] = []

  static async create(scene: T.Object3D, outfit: Outfit): Promise<Spats> {
    pattern ??= load().catch(error => { pattern = undefined; throw error })
    return new Spats(await pattern, scene.getObjectByName('cloth') as T.SkinnedMesh, outfit)
  }

  private constructor(source: Pattern, cloth: T.SkinnedMesh, outfit: Outfit) {
    // Accessories change the order of the bones. Keep the existing skeleton and
    // map the shorts to it, rather than animating a second copy of the skater.
    const geometry = source.geometry.clone()
    const { skinIndex, skinWeight } = geometry.attributes
    const joints = source.joints.map(name => cloth.skeleton.bones.findIndex(bone => bone.name === name))
    for (let i = 0; i < skinIndex.count; i++) for (let k = 0; k < 4; k++) {
      const bone = skinIndex.getComponent(i, k), mapped = joints[bone]
      if (mapped < 0 && skinWeight.getComponent(i, k)) throw new Error(`Missing shorts joint ${source.joints[bone]}`)
      skinIndex.setComponent(i, k, Math.max(0, mapped))
    }
    this.mesh = new T.SkinnedMesh(geometry, knit(outfit, geometry.boundingBox!.min.y))
    this.mesh.name = 'spats'
    this.mesh.receiveShadow = true
    this.mesh.frustumCulled = false
    this.mesh.bind(cloth.skeleton, cloth.bindMatrix)
    castLightly(this.mesh, source.detail)
    cloth.parent!.add(this.mesh)
  }

  /** The hems need room to slide along the thighs. The waist follows the hips;
   * a longer overlap there pokes through the shorts in high kicks and splits. */
  cover(geometry: T.BufferGeometry, active: Detail, cloth: boolean): void {
    const { position, fitIndex } = geometry.attributes
    const { min, max } = this.mesh.geometry.boundingBox!
    const hem = min.y + 0.024, waist = max.y - 0.006
    const covered = cloth
      ? (a: number, b: number, c: number) => !!(fitIndex.getX(a) || fitIndex.getX(b) || fitIndex.getX(c))
      : (a: number, b: number, c: number) => {
          const y = (position.getY(a) + position.getY(b) + position.getY(c)) / 3
          return y > hem && y < waist && Math.abs(position.getX(a)) < 0.20
        }
    const index = geometry.index!.array
    const original = { ...active }
    const exposed = { full: partition(index, 0, active.full, covered), light: partition(index, active.full, active.light, covered) }
    this.layers.push({ geometry, active, original, exposed })
    Object.assign(active, exposed)
    geometry.setDrawRange(0, active.full)
  }

  setBriefs(enabled: boolean): void {
    if (this.mesh.visible === !enabled) return
    this.mesh.visible = !enabled
    for (const { geometry, active, original, exposed } of this.layers) {
      Object.assign(active, enabled ? original : exposed)
      geometry.setDrawRange(0, active.full)
    }
  }
}
