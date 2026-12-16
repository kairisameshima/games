import { boardSize, insertionRank, validEntry, type Entry } from './score'

const local = location.hostname === 'localhost' || location.hostname === '127.0.0.1'
const endpoint = local ? 'http://127.0.0.1:8789/scores' : import.meta.env.VITE_SCORES_URL
const board = document.querySelector<HTMLDialogElement>('#leaderboard')!
const form = board.querySelector('form')!
const initials = form.querySelector('input')!
const submit = form.querySelector('button')!
const scores = board.querySelector('ol')!
const status = board.querySelector('output')!
const retry = board.querySelector<HTMLButtonElement>('#retry')!
let run: Entry | null = null
let controller: AbortController | undefined

function render(entries: Entry[]): void {
  const rank = entries.findIndex(entry => entry.id === run?.id)
  const qualifies = run && rank < 0 && insertionRank(entries, run.score) < boardSize
  form.hidden = !qualifies
  if (run && qualifies) {
    const unit = run.score === 1 ? 'pancake' : 'pancakes'
    form.querySelector('label')!.textContent = `${run.score} ${unit} · Enter your initials`
  }
  if (rank >= 0) status.textContent = `Your rank: #${rank + 1}`
  else if (run && !qualifies) status.textContent = 'Your streak is outside the top 10.'
  else status.textContent = entries.length || qualifies ? '' : 'No streaks yet. Be the first!'
  for (const [index, entry] of entries.entries()) {
    const row = document.createElement('li')
    row.classList.toggle('mine', index === rank)
    row.appendChild(document.createElement('span')).textContent = `#${index + 1}`
    row.append(entry.initials)
    row.appendChild(document.createElement('strong')).textContent = String(entry.score)
    scores.append(row)
  }
}

async function refresh(entry?: Entry): Promise<void> {
  controller?.abort()
  const request = new AbortController()
  controller = request
  const { signal } = request
  const timeout = window.setTimeout(() => request.abort('timeout'), 8000)
  retry.hidden = true
  scores.replaceChildren()
  submit.disabled = initials.disabled = true
  status.textContent = entry ? 'Posting streak…' : 'Loading streaks…'
  try {
    const response = await fetch(endpoint, entry ? {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry), signal,
    } : { signal })
    if (!response.ok) throw new Error(`Leaderboard returned ${response.status}`)
    const entries: unknown = await response.json()
    if (!Array.isArray(entries) || entries.length > boardSize || !entries.every(validEntry)) throw new Error('Invalid leaderboard')
    if (!signal.aborted) render(entries)
  } catch (error) {
    if (controller !== request || (signal.aborted && signal.reason !== 'timeout')) return
    console.warn('Leaderboard unavailable', error)
    status.textContent = entry ? 'Streak not confirmed. Try posting again.' : 'Leaderboard unavailable.'
    retry.hidden = !!entry
  } finally {
    clearTimeout(timeout)
    if (controller === request) submit.disabled = initials.disabled = false
  }
}

export function openBoard(score = 0): void {
  // Keep the same ID when a submission reaches the server but the response is lost.
  if (score > 0) run ??= { id: crypto.randomUUID(), initials: '', score }
  initials.value = run?.initials ?? ''
  form.hidden = true
  board.showModal()
  void refresh()
}

export function resetRun(): void {
  run = null
}

initials.oninput = () => {
  initials.value = initials.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3)
}
form.onsubmit = event => {
  event.preventDefault()
  if (!run || submit.disabled) return
  run.initials = initials.value
  void refresh(run)
}
retry.onclick = () => void refresh()
board.querySelector<HTMLButtonElement>('#close-board')!.onclick = () => board.close()
board.onclose = () => {
  if (!board.open) controller?.abort()
}
