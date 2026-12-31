import * as T from 'three'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js'
import { handheld } from './device.ts'

const TEXTURES = byName(import.meta.glob<string>(['./assets/tex/*', '../outfits/*/textures/*'], { eager: true, query: '?url', import: 'default' }))
const MODELS = byName(import.meta.glob<string>(['./assets/*.glb', '../outfits/*/*.glb'], { eager: true, query: '?url', import: 'default' }))

const ANISOTROPY = handheld ? 4 : 8

const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const binary = new T.FileLoader().setResponseType('arraybuffer')

/** Addresses by the names of files, without their folder and ending. */
function byName(files: Record<string, string>): ReadonlyMap<string, string> {
  return new Map(Object.entries(files).map(([path, url]) => [path.slice(path.lastIndexOf('/') + 1, path.lastIndexOf('.')), url]))
}

/** Models, and textures above 1024 pixels, have a lighter copy for phones. */
function locate(files: ReadonlyMap<string, string>, name: string): string {
  const url = (handheld && files.get(`${name}_lite`)) || files.get(name)
  if (!url) throw new Error(`Missing asset ${name}`)
  return url
}

/** Something smaller to show at first: a version made for that, or on larger devices the one for phones. */
function light(name: string): string {
  return [`${name}_first`, ...handheld ? [] : [`${name}_lite`]].find(version => TEXTURES.has(version)) ?? name
}

/** Bytes that a file counts for until it says how large it is. */
const USUAL = 100_000

/** The files of a start: bytes that are here, and bytes that they have. */
const arriving = new Map<string, { here: number; all: number }>()
let shown = 0
let report: (share: number) => void = () => {}

/** Calls back with the share of the files for a start that has arrived. It never gets smaller, even if some are only asked for when others are here. */
export function watchLoading(listener: (share: number) => void): void {
  report = listener
}

function receive(url: string, here: number, all: number): void {
  arriving.set(url, { here, all })
  let arrived = 0, wanted = 0
  for (const file of arriving.values()) {
    arrived += file.here
    wanted += file.all
  }
  shown = Math.max(shown, arrived / wanted)
  report(shown)
}

async function download<File>(url: string, loader: { loadAsync(url: string, onProgress: (event: ProgressEvent) => void): Promise<File> }): Promise<File> {
  let size = USUAL
  receive(url, 0, size)
  const file = await loader.loadAsync(url, ({ loaded, total }) => {
    if (!total) return
    // The size is the one on the line, and what is packed there grows when it arrives.
    size = total
    receive(url, Math.min(loaded, size), size)
  })
  receive(url, size, size)
  return file
}

async function picture(name: string): Promise<ImageBitmap> {
  const bytes = await download(locate(TEXTURES, name), binary) as ArrayBuffer
  return createImageBitmap(new Blob([bytes]), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })
}

export function loadModel(name: string): Promise<GLTF> {
  return download(locate(MODELS, name), gltf)
}

type TextureUse = 'color' | 'data'

/** Textures that show their light version until `refine` is called, and what they are called. */
const lights: { texture: T.Texture; name: string }[] = []
let hasty = false

/** From now on textures come in a light version first, so that the game can start sooner. Call `refine` as soon as it has. */
export function hasten(): void {
  hasty = true
}

export async function loadTexture(name: string, use: TextureUse, repeat = false): Promise<T.Texture> {
  const shown = hasty ? light(name) : name
  const texture = new T.Texture(await picture(shown))
  if (shown !== name) lights.push({ texture, name })
  texture.colorSpace = use === 'color' ? T.SRGBColorSpace : T.NoColorSpace
  // glTF puts the first texel row at v = 0, and image bitmaps cannot be flipped on upload.
  texture.flipY = false
  texture.anisotropy = ANISOTROPY
  if (repeat) texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.needsUpdate = true
  return texture
}

/** Swaps the light versions that were good enough for the start for the full ones. `send` is called with each of them. */
export async function refine(send: (texture: T.Texture) => void): Promise<void> {
  hasty = false
  for (const { texture, name } of lights.splice(0)) {
    const full = await picture(name), shown = texture.image as ImageBitmap
    // It is closed if the outfit that it belongs to is gone by now.
    if (!shown.width) {
      full.close()
      continue
    }
    // Only a new texture on the graphics chip can have another size.
    texture.dispose()
    shown.close()
    texture.image = full
    texture.needsUpdate = true
    send(texture)
  }
}

/** Packs same-purpose tiling images into one array so a single draw call can use all of them. */
export async function loadLayers(names: readonly (string | null)[], use: TextureUse, size: number, blank: readonly [number, number, number]): Promise<T.DataArrayTexture> {
  const pixels = new Uint8Array(size * size * 4 * names.length)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  // The layers are no larger than the light versions.
  const images = await Promise.all(names.map(name => name ? picture(light(name)) : null))
  for (const [layer, image] of images.entries()) {
    if (image) {
      context.drawImage(image, 0, 0, size, size)
      image.close()
    } else {
      context.fillStyle = `rgb(${blank.join(' ')})`
      context.fillRect(0, 0, size, size)
    }
    pixels.set(context.getImageData(0, 0, size, size).data, size * size * 4 * layer)
  }
  const layers = new T.DataArrayTexture(pixels, size, size, names.length)
  layers.colorSpace = use === 'color' ? T.SRGBColorSpace : T.NoColorSpace
  layers.format = T.RGBAFormat
  layers.minFilter = T.LinearMipmapLinearFilter
  layers.magFilter = T.LinearFilter
  layers.wrapS = layers.wrapT = T.RepeatWrapping
  layers.generateMipmaps = true
  layers.anisotropy = ANISOTROPY
  layers.needsUpdate = true
  return layers
}
