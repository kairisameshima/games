import { defineConfig } from 'vite'
import { borrowAssets } from './vite.assets.ts'
import { hostedOutfits } from './vite.outfits.ts'

export default defineConfig(({ mode }) => {
  const standalone = mode === 'standalone'
  // Local preview origins aren't allowed to fetch cross-origin game files.
  const preview = mode === 'preview'
  return {
    base: './',
    build: { outDir: standalone ? 'standalone' : preview ? '.preview' : 'play', emptyOutDir: true },
    plugins: standalone ? [] : [!preview && hostedOutfits(), borrowAssets],
  }
})
