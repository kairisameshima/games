import { basename } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

/**
 * Loads models, textures and music from where they lie in the repository, which the site serves as well, instead of copying them.
 * A second copy would bring the site close to the size limit of GitHub Pages.
 */
const borrow: Plugin = {
  name: 'borrow-assets',
  enforce: 'post',
  transformIndexHtml: html => html.replace('<title>Roller Rush</title>', '<title>Roller Rush Beta</title>'),
  generateBundle(_, bundle) {
    const sources = new Map<string, string>()
    for (const [name, file] of Object.entries(bundle)) {
      if (file.type !== 'asset' || !/\.(glb|webp|avif|mp3|bin)$/.test(name)) continue
      sources.set(basename(name), `../../${file.originalFileNames[0]}`)
      delete bundle[name]
    }
    for (const file of Object.values(bundle)) {
      if (file.type === 'chunk') file.code = file.code.replace(/new URL\(`([^`]+)`/g, (whole, name: string) => sources.has(name) ? `new URL(\`${sources.get(name)}\`` : whole)
    }
  },
}

export default defineConfig({
  base: './',
  build: { outDir: 'beta', emptyOutDir: true },
  plugins: [borrow],
})
