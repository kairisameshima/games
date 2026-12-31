import assert from 'node:assert/strict'
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import test, { type TestContext } from 'node:test'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { hostedOutfits } from '../vite.outfits.ts'

const uploads: Record<string, { source: string; object: string }> = JSON.parse(readFileSync(new URL('../outfit-files.json', import.meta.url), 'utf8'))
const model = 'outfits/gym/skater_gym_lite.glb'
const color = 'outfits/gym/textures/skater_gym-alt_wear_c_lite.webp'
const mask = 'outfits/ice/textures/skater_ice_gear_m.webp'
const retained = 'outfits/bond/textures/skater_bond_wear_c.webp'
const local = ['outfits/classic/skater_classic.glb', 'outfits/classic/textures/skater_classic-alt_wear_c.webp', 'outfits/gym/gym.webp']

function fixture(t: TestContext, files: string[]) {
  const root = mkdtempSync(join(tmpdir(), 'outfit-delivery-'))
  t.after(() => rmSync(root, { recursive: true }))
  for (const file of files) {
    mkdirSync(dirname(join(root, file)), { recursive: true })
    copyFileSync(new URL('../' + file, import.meta.url), join(root, file))
  }
  const input = join(root, 'entry.js')
  writeFileSync(input, `export default import.meta.glob('./outfits/**/*', { eager: true, query: '?url', import: 'default' })`)
  const manifest = Object.fromEntries(files.map(path => [path, uploads[path]]))
  async function compile(): Promise<Record<string, string>> {
    writeFileSync(join(root, 'outfit-files.json'), JSON.stringify(manifest))
    await build({
      root, configFile: false, logLevel: 'silent', plugins: [hostedOutfits()],
      build: { assetsInlineLimit: 0, rolldownOptions: { input, preserveEntrySignatures: 'strict', output: { entryFileNames: 'entry.mjs' } } },
    })
    // Run the module Vite just emitted into this test's unique directory.
    return (await import(pathToFileURL(join(root, 'dist/entry.mjs')).href)).default
  }
  return { manifest, compile }
}

test('the original outfit keys resolve to the uploaded files, except the starter and portraits', async t => {
  const remote = [model, color, mask, retained]
  const urls = await fixture(t, [...local, ...remote]).compile()
  for (const path of remote) assert.equal(urls['./' + path], 'https://files.kabosugames.com/roller-rush/outfits/' + uploads[path].object)
  for (const path of local) assert.match(urls['./' + path], /^\/assets\//)
  assert.match(urls['./' + model], /\.bin$/)
  assert.match(urls['./' + color], /\.avif$/)
  for (const path of [mask, retained]) assert.ok(urls['./' + path].endsWith(uploads[path].source + '.webp'))
})

test('a build cannot ship missing, stale, redirected or unreferenced outfit entries', async t => {
  const { manifest, compile } = fixture(t, [model])
  delete manifest[model]
  await assert.rejects(compile(), /Missing outfits\/gym/)
  manifest[model] = uploads[color]
  await assert.rejects(compile(), /changed since upload/)
  for (const object of ['../' + uploads[model].object, uploads[color].object]) {
    manifest[model] = { ...uploads[model], object }
    await assert.rejects(compile(), /Invalid uploaded object/)
  }
  manifest[model] = uploads[model]
  manifest[color] = uploads[color]
  await assert.rejects(compile(), /Unused outfit-files.json entry/)
})
