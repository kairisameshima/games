import { boardSize, formatTime, insertionRank, validEntry, type Entry } from './score.ts'

const endpoint = import.meta.env.VITE_SCORES_URL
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
  const qualifies = run && rank < 0 && insertionRank(entries,run.score) < boardSize
  form.hidden = !qualifies
  if (qualifies && run) form.querySelector('label')!.textContent = `Post ${formatTime(run.score)} · 3 initials`
  status.textContent = rank >= 0 ? `Your rank: #${rank+1}` : run && !qualifies ? 'Outside the top 10' : !run && !entries.length ? 'No times yet. Finish all 16 rings to set the first time.' : ''
  for (const [index, entry] of entries.entries()) {
    const row = document.createElement('li')
    row.classList.toggle('mine',index === rank)
    row.textContent = `${String(index+1).padStart(2,'0')}    ${entry.initials}`
    const value = row.appendChild(document.createElement('b'))
    value.textContent = formatTime(entry.score)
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
  status.textContent = entry ? 'Posting time…' : 'Loading times…'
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
    status.textContent = entry ? 'Time not confirmed. Try again.' : 'Leaderboard unavailable.'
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
