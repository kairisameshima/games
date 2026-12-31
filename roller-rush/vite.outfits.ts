import { hash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { normalizePath, type Plugin } from 'vite'

const HOST = 'https://files.kabosugames.com'

type Entry = { source: string; object: string }

/** The manifest is indexed by the original glob keys, not the names of the encoded files. */
export function hostedOutfits(): Plugin {
  let root: string
  let files: Record<string, Entry>
  const used = new Set<string>()
  return {
    name: 'hosted-outfits',
    apply: 'build',
    enforce: 'pre',
    configResolved(config) { root = config.root },
    buildStart() {
      const file = join(root, 'outfit-files.json')
      this.addWatchFile(file)
      files = JSON.parse(readFileSync(file, 'utf8'))
      used.clear()
    },
    // Resolve ?url imports before Vite emits assets and computes the hashes of the importing chunks.
    load: {
      filter: { id: /\/outfits\/.*\?url$/ },
      handler(id) {
        const file = id.slice(0, -'?url'.length)
        const path = normalizePath(relative(root, file))
        if (!path.startsWith('outfits/')) return
        const entry = files[path]
        if (!entry) this.error(`Missing ${path} in outfit-files.json`)
        this.addWatchFile(file)
        const digest = hash('sha256', readFileSync(file))
        if (entry.source !== digest) this.error(`Outfit file changed since upload: ${path}`)
        const model = path.endsWith('.glb')
        const texture = path.includes('/textures/')
        const unchanged = entry.object === digest + path.slice(path.lastIndexOf('.'))
        const valid = model ? /^[a-f0-9]{64}\.bin$/.test(entry.object)
          : texture && !path.endsWith('_m.webp') ? unchanged || /^[a-f0-9]{64}\.avif$/.test(entry.object)
          : unchanged
        if (typeof entry.object !== 'string' || !valid) this.error(`Invalid uploaded object for ${path}`)
        used.add(path)
        // The starter (both colors) and portraits must still work during a file-host outage.
        if (path.startsWith('outfits/classic/') || (!model && !texture)) return
        return `export default '${HOST}/roller-rush/outfits/${entry.object}'`
      },
    },
    generateBundle() {
      for (const path of Object.keys(files)) {
        if (!used.has(path)) this.error(`Unused outfit-files.json entry: ${path}`)
      }
    },
    transformIndexHtml() {
      return [{ tag: 'link', attrs: { rel: 'preconnect', href: HOST, crossorigin: true }, injectTo: 'head-prepend' }]
    },
  }
}
