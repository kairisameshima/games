import { Figure, OUTFITS, WHOLE_BODY, type Aim, type Anchor } from './figure.ts'
import { alternateOf, ORIGINALS, originalOf, type OutfitId } from '../src/outfits.ts'
import { MOVES, type Move } from './poses.ts'
import { DEFAULT_BUST_MM, MAX_BUST_MM } from '../src/bust-fit.ts'

type Spot = { x: number; y: number }
type Note = {
  id: number
  outfit: OutfitId
  /** The export that the note was made on. In a newer one the corners of an anchor belong to other places. */
  build: number
  pose: string
  playhead: number
  bust?: number
  aim: Aim
  point: [number, number, number] | null
  anchor: Anchor | null
  /** From the tip of the arrow to its label, in shares of the picture's height. */
  tail: Spot
  text: string
  picture: string
}
type Draft = { message: string; notes: Note[] }

const PICTURES = import.meta.glob<string>('../outfits/*/*.webp', { eager: true, query: '?url', import: 'default' })
const SLOW = 0.2
const TURN_SPEED = 0.0065
const ZOOM_SPEED = 0.0014
/** Pinching on a trackpad arrives as a wheel with much smaller steps. */
const PINCH_SPEED = 0.01
/** Below this many pixels a drag counts as a click, and the label finds its own place. */
const CLICK = 14
const CLICK_TAIL = { x: 0.16, y: -0.12 }
const PICTURE_WIDTH = 1400
const POLL = 4000
const MARK = '#ffd83d'
const INK = '#16181d'
const TORSO: Omit<Aim, 'yaw'> = { pitch: 0.025, distance: 2.25, target: [0, 1.315, 0] }
const THREE_QUARTER = Math.PI / 3

function element<Kind extends Element = HTMLElement>(selector: string): Kind {
  return document.querySelector<Kind>(selector)!
}

const stage = element('#stage'), canvas = element<HTMLCanvasElement>('canvas'), arrows = element<SVGSVGElement>('#arrows'), labels = element('#labels')
const editor = element<HTMLFormElement>('#editor'), wording = element<HTMLTextAreaElement>('#editor textarea')
const loading = element('#loading'), news = element('#news'), list = element('#notes'), message = element<HTMLTextAreaElement>('#message')
const sendButton = element<HTMLButtonElement>('#send button'), status = element('#send p')
const playButton = element<HTMLButtonElement>('#play'), slider = element<HTMLInputElement>('#playhead'), slow = element<HTMLInputElement>('#slow')
const arrowButton = element('#arrow')
const bust = element<HTMLInputElement>('#bust'), bustValue = element<HTMLOutputElement>('#bust-value')
const resetBust = element<HTMLButtonElement>('#reset-bust'), torso = element<HTMLInputElement>('#torso')
const gear = document.querySelectorAll<HTMLButtonElement>('#gear button')

const outfitButtons = new Map<OutfitId, HTMLButtonElement>()
const swatchButtons: HTMLButtonElement[] = []
const moveButtons = new Map<string, HTMLButtonElement>()
let builds: Partial<Record<OutfitId, number>> = await ask('builds')
/** The export of each outfit that is on screen or was. */
const worn: Partial<Record<OutfitId, number>> = {}
const draft: Draft = await ask('draft')
let nextId = Math.max(0, ...draft.notes.map(note => note.id)) + 1
/** The note that is being written, and whether it is in the list already. */
let open: { note: Note; fresh: boolean } | null = null
let playing = true
/** Something other than time has changed what the picture shows. */
let stale = true
let busy = false

const start = new URLSearchParams(location.hash.slice(1))
const first = OUTFITS.find(({ id }) => id === start.get('outfit'))?.id ?? 'classic'
worn[first] = builds[first]
const figure = await Figure.load(canvas, first)
bust.max = String(MAX_BUST_MM)
setBust(Number(start.get('bust') ?? DEFAULT_BUST_MM))
figure.strike(moveNamed(start.get('pose') ?? 't'))
if (figure.misplaced) await figure.wear(first)
torso.checked = start.get('view') === 'torso' && !closeUp(figure.move)
const firstYaw = Number(start.get('yaw') ?? defaultYaw())
frameAt(Number.isFinite(firstYaw) ? firstYaw : defaultYaw())

async function ask<Answer>(address: string, body?: unknown): Promise<Answer> {
  const reply = await fetch(`/api/${address}`, body === undefined ? {} : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
  const answer = await reply.json()
  if (!reply.ok) throw new Error(answer.error)
  return answer as Answer
}

function moveNamed(id: string): Move {
  return MOVES.find(move => move.id === id) ?? MOVES[0]
}

function outfitName(id: OutfitId): string {
  return OUTFITS.find(outfit => outfit.id === id)!.name
}

function button(label: string, act: () => void): HTMLButtonElement {
  const out = document.createElement('button')
  out.type = 'button'
  out.textContent = label
  out.addEventListener('click', act)
  return out
}

/** Keeps the notes when the page is closed. */
function keep(): void {
  ask('draft', draft).catch(error => tell(`Notes are not saved: ${error.message}`, true))
}

function tell(text: string, wrong = false): void {
  status.textContent = text
  status.classList.toggle('wrong', wrong)
}

// --- Outfit, pose and time. ---

function setBust(mm: number): void {
  // Range inputs clamp and snap a shared link's value to the available steps.
  bust.valueAsNumber = Number.isFinite(mm) ? mm : DEFAULT_BUST_MM
  const depth = bust.valueAsNumber
  const label = depth ? `+${(depth / 10).toFixed(1)} cm` : 'Original'
  bustValue.value = label
  bust.setAttribute('aria-valuetext', label)
  resetBust.textContent = depth ? 'Original' : 'Game fit'
  resetBust.disabled = false
  figure.setBust(depth)
  stale = true
}

function closeUp(move: Move): boolean {
  return move.id === 'board-shoes' || move.id === 'board-deck'
}

function defaultYaw(): number {
  if (figure.move.id === 'board-shoes') return 0.7
  if (figure.move.id === 'board-deck') return Math.PI
  return torso.checked ? THREE_QUARTER : 0
}

function frameAt(yaw = defaultYaw()): void {
  const aspect = stage.clientWidth / stage.clientHeight
  if (figure.move.id === 'board-shoes') {
    figure.aim = { yaw, pitch: 0.31, distance: Math.max(1.4, 1.55 / aspect), target: [0, 0.16, -0.025] }
  } else if (figure.move.id === 'board-deck') {
    const width = 0.59 + 1.34 * Math.abs(Math.sin(yaw))
    figure.aim = { yaw, pitch: 1.32, distance: Math.max(1.94, width / aspect), target: [0, 0.045, -0.025] }
  } else figure.aim = { yaw, ...structuredClone(torso.checked ? TORSO : WHOLE_BODY) }
  stale = true
}

function updateLink(): void {
  const hash = new URLSearchParams({ outfit: figure.outfit.id, pose: figure.move.id })
  hash.set('bust', bust.value)
  if (torso.checked) hash.set('view', 'torso')
  if (figure.aim.yaw !== defaultYaw()) hash.set('yaw', String(figure.aim.yaw))
  history.replaceState(null, '', `#${hash}`)
}

async function wear(id: OutfitId, fresh = false): Promise<void> {
  if (busy) return
  busy = true
  loading.hidden = false
  let changed = false
  try {
    const build = builds[id]
    await figure.wear(id, fresh || (worn[id] !== undefined && worn[id] !== build))
    worn[id] = build
    changed = true
  } catch (error) {
    tell(`${outfitName(id)} did not load: ${(error as Error).message}`, true)
  } finally {
    busy = false
    loading.hidden = true
    refresh()
  }
  // Another pose may have been picked meanwhile.
  if (changed && figure.misplaced) await wear(figure.outfit.id)
}

function strike(move: Move, playhead = 0): void {
  const reframe = closeUp(figure.move) || closeUp(move)
  if (closeUp(move)) torso.checked = false
  figure.strike(move, playhead)
  if (reframe) frameAt()
  if (figure.misplaced) void wear(figure.outfit.id)
  refresh()
}

function play(on: boolean): void {
  playing = on
  playButton.textContent = on ? 'Pause' : 'Play'
  playButton.setAttribute('aria-label', on ? 'Pause' : 'Play')
}

function step<Item>(items: readonly Item[], current: Item, by: number): Item {
  return items[(items.indexOf(current) + by + items.length) % items.length]
}

/** Shows in all lists where we are. */
function refresh(): void {
  const original = originalOf(figure.outfit)
  for (const [id, item] of outfitButtons) {
    item.setAttribute('aria-current', String(id === original.id))
    const count = draft.notes.filter(note => note.outfit === id || note.outfit === alternateOf(original).id).length
    const badge = item.querySelector('i')!
    badge.textContent = String(count)
    badge.hidden = count === 0
  }
  for (const button of gear) button.setAttribute('aria-pressed', String(figure.move.id === button.dataset.gear))
  const pair = [original, alternateOf(original)]
  swatchButtons.forEach((button, i) => {
    const outfit = pair[i]
    button.querySelector('img')!.src = PICTURES[`../outfits/${outfit.base ?? outfit.id}/${outfit.id}.webp`] ?? ''
    button.title = outfit.name
    button.setAttribute('aria-current', String(outfit.id === figure.outfit.id))
  })
  for (const [id, item] of moveButtons) {
    const here = id === figure.move.id
    if (here && item.getAttribute('aria-current') !== 'true') item.scrollIntoView({ block: 'nearest', inline: 'center' })
    item.setAttribute('aria-current', String(here))
  }
  updateLink()
  const { id } = figure.outfit
  news.hidden = worn[id] === builds[id]
  news.querySelector('span')!.textContent = `${outfitName(id)} was rebuilt.`
  listNotes()
  stale = true
}

// --- Notes. ---

function shown(note: Note): boolean {
  return note.outfit === figure.outfit.id && note.pose === figure.move.id
}

function listNotes(): void {
  element('#empty').hidden = draft.notes.length > 0
  list.replaceChildren(...draft.notes.map((note, i) => {
    const item = document.createElement('li')
    item.classList.toggle('shown', shown(note))
    const go = button('', () => visit(note))
    go.className = 'go'
    const picture = document.createElement('img'), words = document.createElement('span'), place = document.createElement('small'), text = document.createElement('b')
    picture.src = note.picture
    picture.alt = ''
    place.textContent = `${i + 1}. ${outfitName(note.outfit)}, ${moveNamed(note.pose).name}`
    text.textContent = note.text
    words.append(place, text)
    go.append(picture, words)
    const change = document.createElement('div')
    change.className = 'change'
    change.append(button('Edit', () => void visit(note).then(() => write(note, false))), button('Delete', () => {
      draft.notes = draft.notes.filter(other => other !== note)
      keep()
      refresh()
    }))
    item.append(go, change)
    return item
  }))
  sendButton.disabled = draft.notes.length === 0
  sendButton.textContent = draft.notes.length > 1 ? `Send ${draft.notes.length} notes` : draft.notes.length ? 'Send 1 note' : 'Send feedback'
}

/** Goes back to exactly what a note was made on. */
async function visit(note: Note): Promise<void> {
  close()
  if (figure.outfit.id !== note.outfit) await wear(note.outfit)
  play(false)
  setBust(note.bust ?? 0)
  strike(moveNamed(note.pose), note.playhead)
  figure.aim = structuredClone(note.aim)
  updateLink()
}

function makeNote(point: Note['point'], anchor: Anchor | null, tail: Spot): Note {
  const { outfit, move, playhead, aim } = figure
  return { id: nextId++, outfit: outfit.id, build: worn[outfit.id] ?? 0, pose: move.id, playhead, aim: structuredClone(aim), point, anchor, tail, text: '', picture: '' }
}

function write(note: Note, fresh: boolean): void {
  close()
  open = { note, fresh }
  play(false)
  wording.value = note.text
  editor.hidden = false
  stale = true
  drawNow()
  wording.focus()
}

function close(): void {
  open = null
  editor.hidden = true
  stale = true
}

function saveNote(): void {
  const text = wording.value.trim()
  if (!open || !text) return wording.focus()
  const { note, fresh } = open
  note.text = text
  // The view may have been turned while writing. The picture and the way back show what was seen last.
  note.aim = structuredClone(figure.aim)
  note.playhead = figure.playhead
  note.bust = bust.valueAsNumber
  if (fresh) draft.notes.push(note)
  note.picture = photograph(note)
  close()
  keep()
  tell('')
  refresh()
}

function tipOf(note: Note, width: number, height: number): Spot {
  // On a newer build the corners belong to other places, so the arrow stays where it was put.
  return figure.project(note.point!, note.build === worn[note.outfit] ? note.anchor : null, width, height)
}

function photograph(note: Note): string {
  figure.draw(0)
  const width = Math.min(PICTURE_WIDTH, canvas.width), height = Math.round(width * canvas.height / canvas.width)
  const paper = document.createElement('canvas')
  paper.width = width
  paper.height = height
  const pen = paper.getContext('2d')!
  pen.drawImage(canvas, 0, 0, width, height)
  if (note.point) {
    const tip = tipOf(note, width, height), end = tailOf(note, tip, width, height)
    const scale = height / stage.clientHeight
    for (const [color, thick] of [[INK, 7], [MARK, 3.5]] as const) {
      pen.strokeStyle = pen.fillStyle = color
      pen.lineWidth = thick * scale
      pen.lineCap = pen.lineJoin = 'round'
      pen.stroke(new Path2D(arrowPath(end, tip, scale)))
    }
    pen.fillStyle = MARK
    pen.strokeStyle = INK
    pen.lineWidth = 2 * scale
    pen.beginPath()
    pen.arc(end.x, end.y, 13 * scale, 0, Math.PI * 2)
    pen.fill()
    pen.stroke()
    pen.fillStyle = INK
    pen.font = `700 ${15 * scale}px system-ui, sans-serif`
    pen.textAlign = 'center'
    pen.textBaseline = 'middle'
    pen.fillText(String(draft.notes.indexOf(note) + 1), end.x, end.y + scale)
  }
  return paper.toDataURL('image/jpeg', 0.88)
}

// --- Arrows. ---

/** The label stays inside the picture, whatever the arrow does. */
function tailOf(note: Note, tip: Spot, width: number, height: number): Spot {
  const edge = height * 0.04
  return { x: Math.min(width - edge, Math.max(edge, tip.x + note.tail.x * height)), y: Math.min(height - edge, Math.max(edge, tip.y + note.tail.y * height)) }
}

function arrowPath(from: Spot, tip: Spot, scale: number): string {
  const angle = Math.atan2(tip.y - from.y, tip.x - from.x), size = 13 * scale
  const wing = (turn: number): string => `${tip.x - Math.cos(angle + turn) * size} ${tip.y - Math.sin(angle + turn) * size}`
  return `M${from.x} ${from.y}L${tip.x} ${tip.y}M${wing(0.5)}L${tip.x} ${tip.y}L${wing(-0.5)}`
}

function drawArrows(): void {
  const { clientWidth: width, clientHeight: height } = stage
  arrows.setAttribute('viewBox', `0 0 ${width} ${height}`)
  const visible = draft.notes.filter(note => shown(note) && note.point && note !== open?.note)
  if (open?.note.point) visible.push(open.note)
  let drawing = ''
  const words: HTMLElement[] = []
  for (const note of visible) {
    const tip = tipOf(note, width, height), end = tailOf(note, tip, width, height), path = arrowPath(end, tip, 1)
    const place = draft.notes.indexOf(note)
    drawing += `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${path}" stroke="${INK}" stroke-width="7"/><path d="${path}" stroke="${MARK}" stroke-width="3.5"/>
      <circle cx="${end.x}" cy="${end.y}" r="13" fill="${MARK}" stroke="${INK}" stroke-width="2"/></g>
      <text x="${end.x}" y="${end.y + 5}" text-anchor="middle" font-size="15" font-weight="700" fill="${INK}">${(place < 0 ? draft.notes.length : place) + 1}</text>`
    if (note === open?.note) continue
    const label = document.createElement('p')
    label.textContent = note.text
    // On the side that faces away from the arrow.
    if (end.x >= tip.x) label.style.left = `${end.x + 18}px`
    else label.style.right = `${width - end.x + 18}px`
    label.style.top = `${end.y - 14}px`
    words.push(label)
  }
  arrows.innerHTML = drawing
  labels.replaceChildren(...words)
  if (!open) return
  const at = open.note.point ? tailOf(open.note, tipOf(open.note, width, height), width, height) : { x: 0, y: 40 }
  editor.style.left = `${Math.min(width - editor.offsetWidth - 12, Math.max(12, at.x + 20))}px`
  editor.style.top = `${Math.min(height - editor.offsetHeight - 12, Math.max(56, at.y - 20))}px`
}

function choose(tool: 'look' | 'arrow'): void {
  document.body.dataset.tool = tool
  arrowButton.setAttribute('aria-pressed', String(tool === 'arrow'))
}

// --- Pointer: turn, move, zoom, and drawing an arrow. ---

type Drag = { kind: 'turn' | 'pan'; last: Spot } | { kind: 'arrow'; from: Spot; note: Note }
let drag: Drag | null = null

function at(event: PointerEvent | WheelEvent): Spot {
  const box = stage.getBoundingClientRect()
  return { x: event.clientX - box.left, y: event.clientY - box.top }
}

canvas.addEventListener('pointerdown', event => {
  if (busy) return
  canvas.setPointerCapture(event.pointerId)
  const spot = at(event)
  if (document.body.dataset.tool === 'arrow' && event.button === 0) {
    close()
    play(false)
    figure.draw(0)
    const { point, anchor } = figure.pick(spot.x / stage.clientWidth * 2 - 1, 1 - spot.y / stage.clientHeight * 2)
    const note = makeNote(point, anchor, { ...CLICK_TAIL })
    open = { note, fresh: true }
    drag = { kind: 'arrow', from: spot, note }
    stale = true
    return
  }
  drag = { kind: event.button === 0 && !event.shiftKey ? 'turn' : 'pan', last: spot }
})

canvas.addEventListener('pointermove', event => {
  if (!drag) return
  const spot = at(event), height = stage.clientHeight
  if (drag.kind === 'arrow') {
    const across = spot.x - drag.from.x, down = spot.y - drag.from.y
    drag.note.tail = Math.hypot(across, down) < CLICK ? { ...CLICK_TAIL } : { x: across / height, y: down / height }
  } else {
    const across = spot.x - drag.last.x, down = spot.y - drag.last.y
    if (drag.kind === 'turn') {
      figure.aim.yaw -= across * TURN_SPEED
      figure.aim.pitch += down * TURN_SPEED
    } else figure.pan(-across / height, down / height)
    drag.last = spot
  }
  stale = true
})

canvas.addEventListener('pointerup', () => {
  if (drag?.kind === 'turn') updateLink()
  if (drag?.kind === 'arrow') {
    choose('look')
    write(drag.note, true)
  }
  drag = null
})
canvas.addEventListener('pointercancel', () => {
  if (drag?.kind === 'arrow') close()
  drag = null
})
canvas.addEventListener('contextmenu', event => event.preventDefault())
stage.addEventListener('wheel', event => {
  if (event.target !== canvas) return
  event.preventDefault()
  const spot = at(event), height = stage.clientHeight
  figure.zoom(Math.exp(event.deltaY * (event.ctrlKey ? PINCH_SPEED : ZOOM_SPEED)), (spot.x - stage.clientWidth / 2) / height, (height / 2 - spot.y) / height)
  stale = true
}, { passive: false })

// --- Buttons and keys. ---

for (const outfit of ORIGINALS) {
  const item = button('', () => {
    close()
    void wear(outfit.id)
  })
  const picture = document.createElement('img'), name = document.createElement('span'), badge = document.createElement('i')
  // A new outfit has no portrait until it is finished.
  const portrait = Object.entries(PICTURES).find(([path]) => path.endsWith(`/${outfit.id}.webp`))
  if (portrait) picture.src = portrait[1]
  picture.alt = ''
  name.textContent = outfit.name
  item.title = outfit.name
  item.append(picture, name, badge)
  outfitButtons.set(outfit.id, item)
  element('#outfits').append(item)
}
for (let i = 0; i < 2; i++) {
  const item = document.createElement('button')
  item.type = 'button'
  const index = i
  item.addEventListener('click', () => {
    close()
    const original = originalOf(figure.outfit)
    void wear(index === 0 ? original.id : alternateOf(original).id)
  })
  item.append(document.createElement('img'))
  swatchButtons.push(item)
  element('#swatches').append(item)
}
let group = ''
for (const move of MOVES) {
  if (move.group !== group) {
    const title = document.createElement('span')
    title.textContent = group = move.group
    element('#moves').append(title)
  }
  const item = button(move.name, () => {
    close()
    strike(move)
  })
  moveButtons.set(move.id, item)
  element('#moves').append(item)
}

function stepPose(by: number): void {
  close()
  strike(step(MOVES, figure.move, by))
}

function noteOnView(): void {
  write(makeNote(null, null, { x: 0, y: 0 }), true)
}

element('#previous').addEventListener('click', () => stepPose(-1))
element('#next').addEventListener('click', () => stepPose(1))
playButton.addEventListener('click', () => play(!playing))
arrowButton.addEventListener('click', () => choose(document.body.dataset.tool === 'arrow' ? 'look' : 'arrow'))
element('#note').addEventListener('click', noteOnView)
element('#cancel').addEventListener('click', close)
editor.addEventListener('submit', event => {
  event.preventDefault()
  saveNote()
})
slider.addEventListener('input', () => {
  play(false)
  figure.strike(figure.move, Number(slider.value) * figure.move.seconds)
  stale = true
})
element<HTMLInputElement>('#scenery').addEventListener('change', event => {
  figure.scenery((event.target as HTMLInputElement).checked)
  stale = true
})
bust.addEventListener('input', () => setBust(bust.valueAsNumber))
bust.addEventListener('change', updateLink)
resetBust.addEventListener('click', () => {
  setBust(bust.valueAsNumber ? 0 : DEFAULT_BUST_MM)
  updateLink()
})
for (const button of gear) {
  button.addEventListener('click', () => {
    close()
    const id = button.dataset.gear!
    strike(moveNamed(figure.move.id === id ? 'board-stance' : id))
  })
}
torso.addEventListener('change', () => {
  if (closeUp(figure.move)) strike(moveNamed('board-stance'))
  else frameAt()
  updateLink()
})
for (const item of document.querySelectorAll<HTMLButtonElement>('#angles button')) {
  item.addEventListener('click', () => {
    frameAt(Number(item.dataset.yaw))
    updateLink()
  })
}
news.querySelector('button')!.addEventListener('click', () => {
  close()
  void wear(figure.outfit.id, true)
})
message.value = draft.message
message.addEventListener('change', () => {
  draft.message = message.value
  keep()
})

addEventListener('keydown', event => {
  if (event.target instanceof HTMLTextAreaElement) {
    if (event.key === 'Escape') close()
    if (event.key === 'Enter' && !event.shiftKey && event.target === wording) {
      event.preventDefault()
      saveNote()
    }
    return
  }
  if (event.metaKey || event.ctrlKey || event.altKey) return
  if (event.target instanceof HTMLInputElement && event.target.type === 'range' && event.key.startsWith('Arrow')) return
  if (event.key === ' ' && (event.target === torso || event.target === resetBust || event.target instanceof HTMLButtonElement && event.target.dataset.gear)) return
  const acts: Record<string, () => void> = {
    ArrowLeft: () => stepPose(-1), ArrowRight: () => stepPose(1),
    ArrowUp: () => void wear(step(ORIGINALS, originalOf(figure.outfit), -1).id), ArrowDown: () => void wear(step(ORIGINALS, originalOf(figure.outfit), 1).id),
    ' ': () => play(!playing), a: () => choose('arrow'), n: noteOnView, Escape: () => choose('look'),
  }
  const act = acts[event.key]
  if (!act) return
  event.preventDefault()
  act()
})

// --- Sending. ---

/** Where the camera stands, in words. */
function seenFrom({ yaw, pitch, distance }: Aim): string {
  const turn = Math.round((yaw * 180 / Math.PI % 360 + 540) % 360 - 180)
  const side = Math.abs(turn) < 23 ? 'the front' : Math.abs(turn) > 157 ? 'the back' : `${Math.abs(turn) < 68 ? 'front, ' : Math.abs(turn) > 112 ? 'back, ' : ''}her ${turn > 0 ? 'left' : 'right'}`
  return `${side} (${turn}° round, ${Math.round(pitch * 180 / Math.PI)}° up, ${distance.toFixed(2)} m away)`
}

sendButton.addEventListener('click', async () => {
  sendButton.disabled = true
  tell('Sending')
  try {
    draft.message = message.value.trim()
    const notes = draft.notes.map(note => ({ ...note, outfitName: outfitName(note.outfit), poseName: moveNamed(note.pose).name, seenFrom: seenFrom(note.aim) }))
    await ask('feedback', { message: draft.message, notes })
    draft.notes = []
    draft.message = message.value = ''
    keep()
    tell(`Sent ${notes.length === 1 ? '1 note' : `${notes.length} notes`}. The answer comes in the chat.`)
  } catch (error) {
    tell(`Not sent: ${(error as Error).message}. Your notes are still here.`, true)
  }
  refresh()
})

// --- Every frame. ---

function drawNow(seconds = 0): void {
  figure.draw(seconds)
  drawArrows()
  if (document.activeElement !== slider) slider.value = String(figure.playhead / figure.move.seconds)
  stale = false
}

// The first frame can carry an earlier time than this script, and she must not move backwards.
let last = 0
function frame(now: number): void {
  const elapsed = Math.min(0.05, (now - last) / 1000)
  last = now
  if (!busy && (playing || stale)) drawNow(playing ? elapsed * (slow.checked ? SLOW : 1) : 0)
  requestAnimationFrame(frame)
}

new ResizeObserver(() => {
  figure.resize()
  if (closeUp(figure.move)) frameAt(figure.aim.yaw)
  stale = true
}).observe(stage)

setInterval(() => {
  ask<typeof builds>('builds').then(found => {
    const changed = found[figure.outfit.id] !== builds[figure.outfit.id]
    builds = found
    if (changed) refresh()
  }, () => tell('The viewer has stopped. Ask in the chat to start it again.', true))
}, POLL)

play(true)
loading.hidden = true
refresh()
requestAnimationFrame(frame)
// So that checks can go to the exact view of a note.
Object.assign(window, { figure, moves: MOVES })
