import { defineConfig } from 'vite'
import { borrowAssets } from './vite.assets.ts'
import { hostedOutfits } from './vite.outfits.ts'

export default defineConfig({
  base: './',
  build: { outDir: 'beta', emptyOutDir: true },
  plugins: [
    hostedOutfits(),
    borrowAssets,
    { name: 'beta-title', transformIndexHtml: html => html.replace('<title>Roller Rush</title>', '<title>Roller Rush Beta</title>') },
  ],
})
