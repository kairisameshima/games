import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HERE = dirname(fileURLToPath(import.meta.url))
const OUTFITS = join(HERE, '../outfits')
const DRAFT = join(HERE, 'draft.json')

async function readJson(request) {
  const chunks = []
  for await (const chunk of request) chunks.push(chunk)
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

function answer(response, value, status = 200) {
  response.statusCode = status
  response.setHeader('Content-Type', 'application/json')
  response.end(JSON.stringify(value))
}

/**
 * When each outfit was last exported. The model is the last file that a build writes.
 * An alternate has no model of its own: its time comes from its colour texture, or from the original's model if that is newer.
 */
function builds() {
  const found = {}
  for (const id of readdirSync(OUTFITS)) {
    const model = statSync(join(OUTFITS, id, `skater_${id}.glb`), { throwIfNoEntry: false })
    // The folder of shared parts has no model.
    if (!model) continue
    found[id] = Math.round(model.mtimeMs)
    // A first bake exports the original before painting its colourway.
    const recoloured = statSync(join(OUTFITS, id, 'textures', `skater_${id}-alt_wear_c.webp`), { throwIfNoEntry: false })
    if (recoloured) found[`${id}-alt`] = Math.round(Math.max(recoloured.mtimeMs, model.mtimeMs))
  }
  return found
}

function describe(note, number) {
  const place = note.anchor
    ? `- Points at: ${note.anchor.surface}, nearest bone ${note.anchor.bone}, rest position x ${note.anchor.rest[0]}, y ${note.anchor.rest[1]}, z ${note.anchor.rest[2]} m`
    : note.point ? '- Points at: empty space beside her' : '- No arrow, about the whole view'
  return [`## ${number}. ${note.outfitName}, ${note.poseName}`, '', note.text, '', `- Outfit: ${note.outfit}, pose: ${note.pose} at ${note.playhead.toFixed(2)} s`,
    `- Seen from: ${note.seenFrom}`, place, `- Picture: ${number}.jpg`, ''].join('\n')
}

function save({ message, notes }) {
  // This language writes dates as 2026-12-28 11:49:02.
  const name = new Date().toLocaleString('sv-SE').replace(' ', '_').replaceAll(':', '-')
  const folder = join(HERE, 'feedback', name)
  mkdirSync(folder, { recursive: true })
  for (const [i, { picture }] of notes.entries()) writeFileSync(join(folder, `${i + 1}.jpg`), Buffer.from(picture.split(',')[1], 'base64'))
  writeFileSync(join(folder, 'feedback.json'), JSON.stringify({ message, notes: notes.map(({ picture, ...rest }) => rest) }, null, 2))
  const text = ['# Outfit feedback', '', ...(message ? [message, ''] : []), ...notes.map((note, i) => describe(note, i + 1))].join('\n')
  writeFileSync(join(folder, 'feedback.md'), text)
  return join(folder, 'feedback.md')
}

const feedback = {
  name: 'outfit-feedback',
  configureServer(server) {
    server.middlewares.use('/api', async (request, response) => {
      try {
        if (request.method === 'GET') {
          if (request.url === '/builds') return answer(response, builds())
          if (request.url === '/draft') {
            try {
              return answer(response, JSON.parse(readFileSync(DRAFT, 'utf8')))
            } catch (error) {
              if (error.code !== 'ENOENT') throw error
              return answer(response, { message: '', notes: [] })
            }
          }
        }
        // Only the local viewer may write to disk. Its listening port can change with --port.
        const port = request.socket.localPort
        const { origin } = request.headers
        if (origin !== `http://127.0.0.1:${port}` && origin !== `http://localhost:${port}`) {
          return answer(response, { error: 'Not from the viewer' }, 403)
        }
        if (request.url === '/draft') {
          writeFileSync(DRAFT, JSON.stringify(await readJson(request)))
          return answer(response, {})
        }
        if (request.url === '/feedback') {
          const sent = await readJson(request)
          const file = save(sent)
          console.log(`FEEDBACK ${sent.notes.length} note(s) in ${file}`)
          return answer(response, { file })
        }
        answer(response, { error: 'Unknown address' }, 404)
      } catch (error) {
        console.error(error)
        answer(response, { error: String(error.message ?? error) }, 500)
      }
    })
  },
}

/** Without hot reloading, the lists of models, textures and pictures stay as they were at the start. This reads them again on the next page load. */
const newOutfits = {
  name: 'new-outfits',
  configureServer(server) {
    server.watcher.add(OUTFITS)
    for (const event of ['add', 'unlink']) {
      server.watcher.on(event, file => {
        if (file.startsWith(OUTFITS)) server.moduleGraph.invalidateAll()
      })
    }
  },
}

export default {
  root: HERE,
  cacheDir: join(HERE, '.cache'),
  // Without hot reloading, a rebuild never throws away an arrow that is just being drawn.
  server: { host: '127.0.0.1', port: 5280, strictPort: true, hmr: false, fs: { strict: false }, watch: { ignored: ['**/feedback/**', '**/draft.json'] } },
  plugins: [feedback, newOutfits],
}
