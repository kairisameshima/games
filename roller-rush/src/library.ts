import * as T from 'three'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { GLTFLoader, type GLTF } from 'three/addons/loaders/GLTFLoader.js'
import { handheld } from './device.ts'
import type { Outlook } from './stand-in.ts'
import { Supply } from './supply.ts'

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
/** Milliseconds without a byte after which another server is taken for dead. A browser would wait for minutes. */
const SILENCE = 20_000
const HOME = new URL(import.meta.url).origin

/** Whether a file lies on another server than the game, which may be slow or down while the game itself is fine. */
function afar(url: string): boolean {
  return url.startsWith('http') && new URL(url).origin !== HOME
}

/** What comes from the server of the game, and what comes from another one. */
const near = new Supply(), far = new Supply()
/** When anything came from the other server. It may send its files one after the other, so each of them can take long to begin. */
let heard = 0

/** What there is to expect from the other server. */
export function outlook(): Outlook {
  return { again: far.size && far.size / near.pace, left: span => far.left(performance.now() / 1000, span) }
}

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

/** Fetches a file from another server, and gives up when nothing comes from there any more. */
async function haul(url: string, progress: (loaded: number, total: number) => void): Promise<ArrayBuffer> {
  const control = new AbortController(), parts: Uint8Array<ArrayBuffer>[] = []
  let loaded = 0, limit = 0
  const watch = (): void => {
    const rest = heard + SILENCE - performance.now()
    if (rest > 0) limit = window.setTimeout(watch, rest)
    else control.abort(new Error(`Nothing comes from ${url} any more`))
  }
  heard = performance.now()
  watch()
  try {
    const reply = await fetch(url, { signal: control.signal })
    if (!reply.ok) throw new Error(`${url} answered ${reply.status}`)
    const total = Number(reply.headers.get('Content-Length')), reader = reply.body!.getReader()
    for (let part = await reader.read(); !part.done; part = await reader.read()) {
      heard = performance.now()
      parts.push(part.value)
      loaded += part.value.length
      // Without a size at least something should still be missing.
      progress(loaded, total || loaded + USUAL)
    }
    return await new Blob(parts).arrayBuffer()
  } finally {
    clearTimeout(limit)
  }
}

async function download(url: string): Promise<ArrayBuffer> {
  const away = afar(url), supply = away ? far : near
  let size = USUAL
  const note = (here: number): void => {
    receive(url, here, size)
    supply.receive(url, here, size, performance.now() / 1000)
  }
  const progress = (loaded: number, total: number): void => {
    if (!total) return
    // The size is the one on the line, and what is packed there grows when it arrives.
    size = total
    note(Math.min(loaded, size))
  }
  note(0)
  try {
    const file = away ? await haul(url, progress) : await binary.loadAsync(url, ({ loaded, total }) => progress(loaded, total)) as ArrayBuffer
    note(size)
    return file
  } catch (error) {
    arriving.delete(url)
    supply.drop(url)
    throw error
  }
}

async function picture(name: string): Promise<ImageBitmap> {
  const bytes = await download(locate(TEXTURES, name))
  return createImageBitmap(new Blob([bytes]), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })
}

export async function loadModel(name: string): Promise<GLTF> {
  return gltf.parseAsync(await download(locate(MODELS, name)), '')
}

/** Resolves as soon as nobody minds if the picture stops for a moment. */
let calm: () => Promise<void> = () => Promise.resolve()

/** Outfits that arrive are only unpacked once `moment` has resolved. */
export function unpackWhen(moment: () => Promise<void>): void {
  calm = moment
}

/** Her model. Unlike the others it can still be on its way when a run is on, and unpacking it takes a moment. */
export async function loadHer(name: string): Promise<GLTF> {
  const bytes = await download(locate(MODELS, name))
  await calm()
  return gltf.parseAsync(bytes, '')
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

/** Swaps the light versions that were good enough for the start for the full ones. `send` is called with each of them. What does not come is left for the next call. */
export async function refine(send: (texture: T.Texture) => void): Promise<void> {
  hasty = false
  let failure: unknown
  for (const light of lights.splice(0)) {
    const { texture, name } = light, shown = texture.image as ImageBitmap
    // It is closed if the outfit that it belongs to is gone by now.
    if (!shown.width) continue
    if (failure && afar(locate(TEXTURES, name))) {
      // Asking a dead server for every single one would hold up what comes from the living one.
      lights.push(light)
      continue
    }
    let full: ImageBitmap
    try {
      full = await picture(name)
    } catch (error) {
      failure = error
      lights.push(light)
      continue
    }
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
  if (failure) throw failure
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
