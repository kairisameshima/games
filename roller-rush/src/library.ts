import * as T from 'three'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js'
import { handheld } from './device.ts'

const TEXTURES = import.meta.glob<string>(['./assets/tex/*', '../outfits/*/textures/*'], { eager: true, query: '?url', import: 'default' })
const MODELS = import.meta.glob<string>(['./assets/*.glb', '../outfits/*/*.glb'], { eager: true, query: '?url', import: 'default' })

const ANISOTROPY = handheld ? 4 : 8

const gltf = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)
const binary = new T.FileLoader().setResponseType('arraybuffer')

/** Models, and textures above 1024 pixels, have a lighter copy for phones. */
function locate(files: Record<string, string>, name: string): string {
  const named = (wanted: string): string | undefined => Object.keys(files).find(path => path.includes(`/${wanted}.`))
  const match = (handheld && named(`${name}_lite`)) || named(name)
  if (!match) throw new Error(`Missing asset ${name}`)
  return files[match]
}

/** About as many files as a start takes. Some are only asked for when others are here, and the bar would run back then. */
const FIRST_FILES = 40

const arrived = new Map<string, number>()
let shown = 0
let report: (share: number) => void = () => {}

/** Calls back with the share of the files for a start that has arrived. It never gets smaller. */
export function watchLoading(listener: (share: number) => void): void {
  report = listener
}

function receive(url: string, share: number): void {
  arrived.set(url, share)
  let total = 0
  for (const part of arrived.values()) total += part
  shown = Math.max(shown, total / Math.max(FIRST_FILES, arrived.size))
  report(shown)
}

async function download<File>(url: string, loader: { loadAsync(url: string, onProgress: (event: ProgressEvent) => void): Promise<File> }): Promise<File> {
  receive(url, 0)
  const file = await loader.loadAsync(url, ({ loaded, total }) => {
    if (total > 0) receive(url, Math.min(1, loaded / total))
  })
  receive(url, 1)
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

export async function loadTexture(name: string, use: TextureUse, repeat = false): Promise<T.Texture> {
  const texture = new T.Texture(await picture(name))
  texture.colorSpace = use === 'color' ? T.SRGBColorSpace : T.NoColorSpace
  // glTF puts the first texel row at v = 0, and image bitmaps cannot be flipped on upload.
  texture.flipY = false
  texture.anisotropy = ANISOTROPY
  if (repeat) texture.wrapS = texture.wrapT = T.RepeatWrapping
  texture.needsUpdate = true
  return texture
}

/** Packs same-purpose tiling images into one array so a single draw call can use all of them. */
export async function loadLayers(names: readonly (string | null)[], use: TextureUse, size: number, blank: readonly [number, number, number]): Promise<T.DataArrayTexture> {
  const pixels = new Uint8Array(size * size * 4 * names.length)
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const context = canvas.getContext('2d', { willReadFrequently: true })!
  const images = await Promise.all(names.map(name => name ? picture(name) : null))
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
