import { createReadStream, statSync } from 'node:fs'
import { basename, extname, join } from 'node:path'
import type { Plugin } from 'vite'

const types: Record<string, string> = {
  '.glb': 'model/gltf-binary', '.webp': 'image/webp', '.avif': 'image/avif', '.mp3': 'audio/mpeg', '.bin': 'application/octet-stream',
}

function shared(path: string): boolean {
  return /^(outfits|src\/assets)\/([\w-]+\/)*[\w-]+\.\w+$/.test(path) && Object.hasOwn(types, extname(path))
}

/** Pages serves the repository too. Keep one copy of every model, texture and soundtrack across both builds. */
export const borrowAssets: Plugin = {
  name: 'borrow-assets',
  enforce: 'post',
  generateBundle(_, bundle) {
    const sources = new Map<string, { name: string; url: string }>()
    for (const [name, file] of Object.entries(bundle)) {
      if (file.type !== 'asset') continue
      const source = file.originalFileNames.find(shared)
      if (!source) continue
      // Source paths are stable. Keep Vite's content hash for cache invalidation.
      const version = basename(name, extname(name)).slice(-8)
      sources.set(basename(name), { name, url: `../../${source}?v=${version}` })
    }
    for (const file of Object.values(bundle)) {
      if (file.type !== 'chunk') continue
      file.code = file.code.replace(/new URL\(`([^`]+)`/g, (whole, name: string) => {
        const source = sources.get(name)
        if (!source) return whole
        delete bundle[source.name]
        return `new URL(\`${source.url}\``
      })
    }
    for (const { name } of sources.values()) {
      if (bundle[name]) this.error(`Could not link ${name} to its source on Pages`)
    }
  },
  // vite preview serves play/ at the root, without the neighbouring asset folders.
  configurePreviewServer({ config, middlewares }) {
    middlewares.use((req, res, next) => {
      const path = req.url?.slice(1).split('?', 1)[0]
      if (!path || !shared(path)) return next()
      const file = join(config.root, path)
      const stat = statSync(file, { throwIfNoEntry: false })
      if (!stat?.isFile()) return res.writeHead(404).end()
      res.writeHead(200, { 'Content-Type': types[extname(path)], 'Content-Length': stat.size })
      if (req.method === 'HEAD') return res.end()
      createReadStream(file).on('error', error => res.destroy(error)).pipe(res)
    })
  },
}
