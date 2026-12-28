import { DurableObject } from 'cloudflare:workers'
import { boardSize, validEntry, type Entry } from '../src/score'

/** Changing the scoring rules starts a new board, so old and new totals never mix. */
const season = 'season-2'

interface Env {
  BOARD: DurableObjectNamespace<Leaderboard>
}

export class Leaderboard extends DurableObject<Env> {
  async scores(submission: Entry | null): Promise<Entry[]> {
    const storage = this.ctx.storage
    const scores = await storage.get<Entry[]>('top') ?? []
    if (!submission || scores.some(entry => entry.id === submission.id)) return scores
    const index = scores.findIndex(entry => entry.score < submission.score)
    if (index === -1 && scores.length === boardSize) return scores
    scores.splice(index === -1 ? scores.length : index, 0, submission)
    if (scores.length > boardSize) scores.pop()
    await storage.put('top', scores)
    return scores
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    if (url.pathname !== '/scores') return new Response(null, { status: 404 })
    const origin = request.headers.get('Origin')
    const local = url.hostname === '127.0.0.1' || url.hostname === 'localhost'
    if (!origin || !(origin === 'https://kairisameshima.github.io' || (local && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)))) {
      return new Response(null, { status: 403 })
    }
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'GET, POST',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
      Vary: 'Origin',
    }
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    let submission: Entry | null = null
    if (request.method === 'POST') {
      if (request.headers.get('Content-Type') !== 'application/json' || Number(request.headers.get('Content-Length') ?? Infinity) > 256) {
        return new Response(null, { status: 400, headers })
      }
      const entry: unknown = await request.json().catch(() => null)
      if (!validEntry(entry)) return new Response(null, { status: 400, headers })
      submission = { id: entry.id, initials: entry.initials, score: entry.score }
    } else if (request.method !== 'GET') return new Response(null, { status: 405, headers })
    const board = env.BOARD.getByName(season)
    return Response.json(await board.scores(submission), { headers })
  },
} satisfies ExportedHandler<Env>
