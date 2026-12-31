import { defineConfig } from 'vite'
import { borrowAssets } from './vite.assets.ts'

export default defineConfig(({ mode }) => ({
  base: './',
  build: { outDir: mode === 'standalone' ? 'standalone' : 'play', emptyOutDir: true },
  plugins: [mode !== 'standalone' && borrowAssets],
}))
