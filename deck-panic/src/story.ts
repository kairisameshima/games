import './story.css'
import { cast } from './bankers'

export type Speaker = keyof typeof cast

interface Card { kind: 'card'; loc: string; time: string; awake: number }
interface Beat { kind: 'beat'; text: string; zoom?: boolean; stamp?: boolean }
interface Line { kind: 'line'; speaker: Speaker; text: string; mood?: string; zoom?: boolean }
export type Panel = Card | Beat | Line

const names: Record<Speaker, string> = { brad: 'Brad · Associate', victoria: 'Victoria · VP', richard: 'Richard · MD', oliver: 'Oliver · Intern', ceo: 'The CEO', you: 'You · Analyst' }

const scenes: Record<string, Panel[]> = {
  intro: [
    { kind: 'card', loc: 'THE BULLPEN', time: 'FRIDAY · 5:59 PM · NEW YORK', awake: 11 },
    { kind: 'beat', text: 'Project Atlas. A $47 billion acquisition nobody understands. You’ve just packed your bag.' },
    { kind: 'line', speaker: 'brad', text: 'Still online?', mood: 'smug', zoom: true },
    { kind: 'line', speaker: 'you', text: 'Just heading out.' },
    { kind: 'line', speaker: 'brad', text: 'Perfect.', mood: 'smug', zoom: true },
    { kind: 'beat', text: 'DECK PANIC!', zoom: true, stamp: true },
    { kind: 'card', loc: 'THE BULLPEN', time: 'FRIDAY · 6:01 PM', awake: 11 },
  ],
  airport: [
    { kind: 'line', speaker: 'richard', text: 'Great work, Brian. London presentation tomorrow.' },
    { kind: 'line', speaker: 'you', text: 'Who’s presenting?' },
    { kind: 'line', speaker: 'richard', text: 'We are. Bring your laptop.', mood: 'urgent', zoom: true },
    { kind: 'card', loc: 'JFK AIRPORT', time: 'SATURDAY · 6:03 AM · NEW YORK', awake: 23 },
    { kind: 'line', speaker: 'victoria', text: 'Left a few comments. Don’t be overwhelmed by the number.', mood: 'annoyed' },
    { kind: 'beat', text: '347 unread comments.', zoom: true, stamp: true },
    { kind: 'beat', text: 'Flight 2207 to London. Final boarding. Four minutes.', zoom: true },
  ],
  gate: [
    { kind: 'beat', text: 'GATE A2 → GATE F87.', zoom: true, stamp: true },
    { kind: 'beat', text: 'Nine terminals. Three minutes. One tray of spilled hummus.' },
  ],
  cabin: [
    { kind: 'card', loc: 'BUSINESS CLASS', time: 'SATURDAY · 7:40 AM · OVER THE ATLANTIC', awake: 25 },
    { kind: 'beat', text: 'Silence. Then the seat in front reclines.' },
    { kind: 'line', speaker: 'richard', text: 'Have you got a minute?', mood: 'smug', zoom: true },
  ],
  dinner: [
    { kind: 'line', speaker: 'richard', text: 'The flight’s seven hours.' },
    { kind: 'line', speaker: 'you', text: 'Finally.' },
    { kind: 'line', speaker: 'richard', text: 'Plenty of time to rebuild the model.' },
    { kind: 'card', loc: 'LONDON', time: 'SATURDAY · 8:30 PM', awake: 33 },
    { kind: 'line', speaker: 'richard', text: 'Lovely restaurant, isn’t it?', mood: 'relaxed' },
    { kind: 'beat', text: 'A table for twelve. And a separate table for you and your laptop.' },
    { kind: 'line', speaker: 'you', text: 'Yep. On it.', mood: 'exhausted', zoom: true },
  ],
  alps: [
    { kind: 'card', loc: 'SWISS ALPS', time: 'SUNDAY · 7:00 AM', awake: 42 },
    { kind: 'line', speaker: 'richard', text: 'The CEO’s skiing, Kevin. Present on the way down.' },
    { kind: 'line', speaker: 'ceo', text: 'Keep up!', mood: 'relaxed', zoom: true },
    { kind: 'beat', text: 'Pitching Project Atlas mid-descent, laptop balanced on a ski pole.' },
    { kind: 'line', speaker: 'you', text: 'Yep. On it.', mood: 'exhausted' },
  ],
  closing: [
    { kind: 'card', loc: 'LONDON HQ', time: 'MONDAY · 8:59 AM', awake: 69 },
    { kind: 'line', speaker: 'richard', text: 'Ladies and gentlemen — Project Atlas.', mood: 'urgent', zoom: true },
    { kind: 'beat', text: 'Four complete rebuilds. One signature left.' },
    { kind: 'line', speaker: 'you', text: 'Yep. On it.', mood: 'delirious', zoom: true },
  ],
  ending: [
    { kind: 'card', loc: 'LONDON HQ', time: 'MONDAY · 9:00 AM', awake: 69 },
    { kind: 'line', speaker: 'ceo', text: 'Interesting.' },
    { kind: 'line', speaker: 'richard', text: 'Thank you.' },
    { kind: 'line', speaker: 'ceo', text: 'We’ve decided to pursue organic growth.', mood: 'flat' },
    { kind: 'beat', text: 'DEAL CANCELLED.', zoom: true, stamp: true },
    { kind: 'line', speaker: 'brad', text: 'Still online?', mood: 'smug', zoom: true },
    { kind: 'beat', text: 'Written by everyone who missed dinner. Directed by exhaustion. Starring you — still online.' },
  ],
}

type PhoneLine = [Speaker,string]
const calls: Record<string, PhoneLine[]> = {
  office: [['brad','Just at the gym. The client loved the deck.'],['you','Seriously?'],['brad','Yeah. They just want everything changed.']],
  chase: [['brad','You sound out of breath.'],['you','I’m running to the gate!'],['brad','Right. While you’re doing that, could you pull some comps?']],
  dinner: [['victoria','These blues aren’t the same blue.'],['oliver','I restored the master. I’ll fix the colours.']],
  alps: [['richard','How’s the model, Trevor?'],['oliver','Already rebuilt it. And got legal to sign off.']],
  closing: [['oliver','I found a billion-dollar error in their math. Fixed it.'],['brad','Great. Anyway, back to my massage.']],
  accurate: [['oliver','You cleared six in a row. Can you teach me that?']],
  miss: [['oliver','Wrong recipient! I’ll recall it.']],
  damage: [['victoria','Please take me off this email chain.']],
  reload: [['oliver','I think I saved over the master.']],
  dodge: [['brad','Great timing. Just getting out of the pool.']],
}

const cardMs = 2200
const ringIcon = `<svg viewBox="0 0 24 24"><path d="M6 3q4 0 4 4t2 5 5 2 4 4q0 3-3 3Q4 21 3 7q0-4 3-4z"/></svg>`

function readMs(text: string): number {
  return Math.min(7000, Math.max(1200, text.length * 48 + 700))
}

function panelHTML(panel: Panel): string {
  if (panel.kind === 'card') {
    const critical = panel.awake >= 48 ? ' critical' : ''
    return `<div class="panel card"><div class="loc">${panel.loc}</div><div class="time">${panel.time}</div><div class="awake${critical}">AWAKE <b>${panel.awake}H</b></div></div>`
  }
  if (panel.kind === 'beat') {
    return `<div class="panel beat${panel.zoom ? ' zoom' : ''}${panel.stamp ? ' stamp' : ''}"><p class="cap">${panel.text}</p></div>`
  }
  return `<div class="panel line speaker-${panel.speaker}${panel.zoom ? ' zoom' : ''}">
    <div class="bubble"><b class="name">${names[panel.speaker]}</b><p class="sub">${panel.text}</p></div>
  </div>`
}

export class Story {
  active = false
  /** What the camera should be framing while a scene plays. */
  panel?: Panel
  private paused = false
  private panels: Panel[] = []
  private index = 0
  private doneFn?: () => void
  private timer = 0
  private deadline = 0
  private pendingFn: (() => void) | null = null
  private remaining = 0

  private modalEl: HTMLDivElement
  private stage: HTMLDivElement
  private dots: HTMLDivElement
  private phoneEl: HTMLDivElement

  constructor() {
    const root = document.createElement('div')
    root.innerHTML = `
      <div class="story-modal" hidden>
        <div class="bars"></div>
        <div class="stage"></div>
        <div class="dots"></div>
        <div class="controls">
          <button class="skip">Skip ▸▸</button>
        </div>
      </div>
      <div class="story-phone" hidden><div class="card">
        <div class="ring">${ringIcon}</div>
        <img class="portrait" alt="">
        <div class="info"><b class="name"></b><p class="sub"></p></div>
        <button class="dismiss" aria-label="Dismiss">×</button>
      </div></div>`
    document.body.append(...root.children)
    this.modalEl = document.querySelector('.story-modal')!
    this.stage = this.modalEl.querySelector('.stage')!
    this.dots = this.modalEl.querySelector('.dots')!
    this.phoneEl = document.querySelector('.story-phone')!

    this.modalEl.addEventListener('pointerdown', event => event.stopPropagation())
    this.modalEl.addEventListener('pointerup', event => event.stopPropagation())
    this.modalEl.addEventListener('click', event => {
      event.stopPropagation()
      if ((event.target as HTMLElement).closest('button')) return
      this.skipCurrent()
    })
    this.modalEl.querySelector<HTMLButtonElement>('.skip')!.onclick = event => { event.stopPropagation(); this.skipAll() }
    window.addEventListener('keydown', event => {
      if (!this.active) return
      if (!['Escape','Space','Enter'].includes(event.code)) return
      if (event.code==='Enter' && this.modalEl.contains(event.target as Node)) return
      event.preventDefault()
      event.stopImmediatePropagation()
      if (event.repeat) return
      if (event.code === 'Escape') this.skipAll()
      else this.skipCurrent()
    }, true)

    this.phoneEl.querySelector<HTMLButtonElement>('.dismiss')!.onclick = event => { event.stopPropagation(); this.dismissCall() }
  }

  scene(id: string, done: () => void): void {
    this.dismissCall()
    this.panels = scenes[id]
    this.index = 0
    this.doneFn = done
    this.active = true
    this.modalEl.hidden = false
    this.updateDots()
    if (!this.panels.length) { this.finish(); return }
    this.renderPanel()
  }

  call(id: string): void {
    if (this.active) return
    this.dismissCall()
    this.phoneEl.hidden = false
    this.phoneLine(id,0)
  }

  private phoneLine(id: string, index: number): void {
    const lines = calls[id]
    const [speaker,text] = lines[index]
    this.phoneEl.querySelector('.name')!.textContent = names[speaker]
    this.phoneEl.querySelector('.sub')!.textContent = text
    this.phoneEl.querySelector<HTMLImageElement>('.portrait')!.src = cast[speaker]
    this.schedule(readMs(text),()=> {
      if (index+1<lines.length) this.phoneLine(id,index+1)
      else this.schedule(900,()=>this.dismissCall())
    })
  }

  reset(): void {
    this.dismissCall()
    this.pause(false)
    this.modalEl.hidden = true
    this.active = false
    this.panels = []
    this.index = 0
    this.doneFn = undefined
  }

  pause(paused: boolean): void {
    if (paused === this.paused) return
    this.paused = paused
    this.modalEl.classList.toggle('paused', paused)
    if (paused) {
      this.remaining = Math.max(0,this.deadline-Date.now())
      this.clearTimer()
    } else {
      if (this.pendingFn) {
        this.schedule(this.remaining,this.pendingFn)
      }
    }
  }

  private renderPanel(): void {
    const panel = this.panels[this.index]
    this.panel = panel
    this.stage.innerHTML = panelHTML(panel)
    this.modalEl.dataset.panel = panel.kind
    this.updateDots()
    const node = this.stage.firstElementChild as HTMLElement
    requestAnimationFrame(() => node.classList.add('in'))
    this.schedule(panel.kind==='card' ? cardMs : readMs(panel.text),()=>this.advance())
  }

  private schedule(ms: number, fn: () => void): void {
    this.clearTimer()
    this.pendingFn = fn
    this.deadline = Date.now() + ms
    this.remaining = ms
    if (!this.paused) this.timer = window.setTimeout(() => {
      this.stopLine()
      fn()
    },ms)
  }

  private clearTimer(): void {
    if (this.timer) { clearTimeout(this.timer); this.timer = 0 }
  }

  private stopLine(): void {
    this.clearTimer()
    this.pendingFn = null
  }

  private skipCurrent(): void {
    this.stopLine()
    this.advance()
  }

  private skipAll(): void {
    this.finish()
  }

  private advance(): void {
    this.index++
    if (this.index >= this.panels.length) { this.finish(); return }
    this.renderPanel()
  }

  private finish(): void {
    this.stopLine()
    this.modalEl.hidden = true
    this.active = false
    const done = this.doneFn
    this.doneFn = undefined
    done?.()
  }

  private updateDots(): void {
    this.dots.innerHTML = this.panels.map((_, index) => `<i class="${index === this.index ? 'on' : ''}"></i>`).join('')
  }

  private dismissCall(): void {
    this.stopLine()
    this.phoneEl.hidden = true
  }
}
