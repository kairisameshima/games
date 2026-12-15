import { boardSize, validEntry, type Entry } from './score'

const local = location.hostname === 'localhost' || location.hostname === '127.0.0.1'
const endpoint = local ? 'http://127.0.0.1:8787/scores' : import.meta.env.VITE_SCORES_URL
const dialog = document.querySelector<HTMLDialogElement>('#leaderboard')!
const form = dialog.querySelector('form')!
const initials = form.querySelector('input')!
const submit = form.querySelector('button')!
const list = dialog.querySelector('ol')!
const status = dialog.querySelector('output')!
const retry = dialog.querySelector<HTMLButtonElement>('#retry')!
let run: Entry | null = null
let controller: AbortController | undefined

function render(entries: Entry[]): void {
  const rank = entries.findIndex(entry => entry.id === run?.id)
  const qualifies = run && rank < 0 && (entries.length < boardSize || entries[entries.length-1].score < run.score)
  form.hidden = !qualifies
  if (qualifies) form.querySelector('label')!.textContent = `Post ${run!.score.toLocaleString()} points · 3 initials`
  status.textContent = rank >= 0 ? `Your rank: #${rank+1}` : !entries.length ? 'No scores yet' : run && !qualifies ? 'Outside the top 10' : ''
  for (const [index, entry] of entries.entries()) {
    const row = document.createElement('li')
    row.classList.toggle('mine',index === rank)
    row.textContent = `${String(index+1).padStart(2,'0')}    ${entry.initials}`
    const value = row.appendChild(document.createElement('b'))
    value.textContent = String(entry.score).padStart(6,'0')
    list.append(row)
  }
}

async function refresh(entry?: Entry): Promise<void> {
  controller?.abort()
  controller = new AbortController()
  const signal = controller.signal
  const requestSignal = AbortSignal.any([signal, AbortSignal.timeout(8000)])
  retry.hidden = true
  list.replaceChildren()
  submit.disabled = true
  initials.disabled = true
  status.textContent = entry ? 'Posting score…' : 'Loading scores…'
  try {
    if (!endpoint) throw new Error('Missing VITE_SCORES_URL')
    const response = await fetch(endpoint, entry ? {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(entry), signal:requestSignal,
    } : { signal:requestSignal })
    if (!response.ok) throw new Error(`Leaderboard returned ${response.status}`)
    const entries: unknown = await response.json()
    if (!Array.isArray(entries) || entries.length > boardSize || !entries.every(validEntry)) throw new Error('Invalid leaderboard')
    if (!signal.aborted) render(entries)
  } catch (error) {
    if (signal.aborted) return
    console.warn('Leaderboard unavailable',error)
    status.textContent = entry ? 'Score not confirmed. Try again.' : 'Leaderboard unavailable.'
    retry.hidden = !!entry
  } finally {
    if (signal === controller.signal) {
      submit.disabled = false
      initials.disabled = false
    }
  }
}

export function openBoard(score = 0): void {
  if (score === 0) run = null
  else if (!run) run = { id:crypto.randomUUID(), initials:'', score }
  initials.value = run?.initials ?? ''
  form.hidden = true
  dialog.showModal()
  void refresh()
}

export function resetRun(): void {
  run = null
}

initials.oninput = () => {
  initials.value = initials.value.toUpperCase().replace(/[^A-Z]/g,'').slice(0,3)
}
form.onsubmit = event => {
  event.preventDefault()
  if (!run || submit.disabled) return
  run.initials = initials.value
  void refresh(run)
}
retry.onclick = () => void refresh()
dialog.querySelector<HTMLButtonElement>('#close-board')!.onclick = () => dialog.close()
dialog.onclose = () => controller?.abort()
