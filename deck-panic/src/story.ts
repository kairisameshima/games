import './story.css'
import type { Sound } from './audio'

const clips = import.meta.glob<string>('./voice/*.mp3',{eager:true,import:'default'})

type Speaker = 'brad' | 'victoria' | 'richard' | 'oliver' | 'ceo' | 'you'

interface Card { kind: 'card'; loc: string; time: string; awake: number }
interface Beat { kind: 'beat'; text: string; zoom?: boolean; stamp?: boolean }
interface Line { kind: 'line'; speaker: Speaker; text: string; mood?: string; zoom?: boolean }
type Panel = Card | Beat | Line

// A bust portrait: head, shoulders and an expressive mouth/eyes the stylesheet can wiggle.
function bust(skin: string, hair: string, hairPath: string, body: string, extra = ''): string {
  return `<svg viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<circle cx="80" cy="120" r="58" fill="${body}" stroke="#101430" stroke-width="5"/>
<circle cx="80" cy="60" r="38" fill="${skin}" stroke="#101430" stroke-width="5"/>
<path fill="${hair}" stroke="#101430" stroke-width="4" d="${hairPath}"/>
<g class="st-brow" stroke="#101430" stroke-width="4" fill="none" stroke-linecap="round"><path d="M58 50q8-7 17 0"/><path d="M85 50q9-7 17 0"/></g>
<g class="st-eye" fill="#101430"><circle cx="65" cy="59" r="4.2"/><circle cx="95" cy="59" r="4.2"/></g>
<path class="st-mouth" fill="none" stroke="#101430" stroke-width="4.5" stroke-linecap="round" d="M66 79q14 9 28 0"/>
${extra}</svg>`
}

const portraits: Record<Speaker,string> = {
  you: bust('#faad79','#25223e','M40 51l-8-23 21 4-2-18 21 7L85 8l32 11-6 9 16-3-11 28-13-16-32 6-8-7z','#38539a',
    `<path d="M50 65q14 12 26 0m8 0q12 12 26 0" fill="none" stroke="#b66664" stroke-width="3"/>
    <path d="M52 97l27 13 27-13-11 30-15-11-15 11z" fill="#f2f7ff" stroke="#111831" stroke-width="3"/>
    <path fill="#ffce36" d="M72 111h16l-5 11 7 38H70l7-38z"/>`),
  brad: bust('#e8a06a', '#3a2a1f', 'M44 46q6-30 36-32q32-2 38 28q-7-11-21-10t-18 9q-5-11-18-8t-17 13z', '#2fae9a',
    `<rect x="54" y="54" width="20" height="11" rx="4" fill="#101430"/><rect x="86" y="54" width="20" height="11" rx="4" fill="#101430"/><path d="M74 58h12" stroke="#101430" stroke-width="3"/>
     <path fill="#ffce36" stroke="#101430" stroke-width="3" d="M120 148l9-20 4 4-7 17z"/><path fill="#ff435d" stroke="none" d="M129 128l10 4-7 5z"/>`),
  victoria: bust('#f4c9a9', '#1b1530', 'M40 60q-4-34 40-38q44-4 42 36q2 18-10 30l-4-20q-26-10-54 0l-4 20q-12-12-10-28z', '#1c4fd1',
    `<rect x="54" y="52" width="24" height="15" rx="2" fill="none" stroke="#43f3d3" stroke-width="3"/><rect x="82" y="52" width="24" height="15" rx="2" fill="none" stroke="#43f3d3" stroke-width="3"/><path d="M78 58h4" stroke="#43f3d3" stroke-width="3"/>
     <circle cx="48" cy="86" r="4" fill="#43f3d3"/><circle cx="112" cy="86" r="4" fill="#43f3d3"/>`),
  richard: bust('#eab488', '#c7cad1', 'M42 54q4-18 38-20q34-2 38 20q-18-10-38-10t-38 10z', '#20243f',
    `<path d="M66 70q14 8 28 0" fill="none" stroke="#c7cad1" stroke-width="4" stroke-linecap="round"/><path d="M80 110l-10 24h20z" fill="#ff435d" stroke="#101430" stroke-width="3"/>`),
  oliver: bust('#f6cfa1', '#5b4330', 'M44 48q-2-26 36-28q38-2 36 28q-10-16-36-16t-36 16z', '#d98f3a',
    `<path d="M44 58q-10 4-8 20" fill="none" stroke="#101430" stroke-width="4" stroke-linecap="round"/><circle cx="36" cy="80" r="5" fill="#101430"/>
     <path d="M110 46q6 6 3 14" fill="none" stroke="#43f3d3" stroke-width="4" stroke-linecap="round"/><circle cx="114" cy="62" r="3.5" fill="#43f3d3"/>`),
  ceo: bust('#e3b48a', '#d8dce6', 'M42 52q6-24 38-24q32 0 38 24q-16-12-38-12t-38 12z', '#ff435d',
    `<path d="M48 54q32-14 64 0l-2 14q-30-12-60 0z" fill="#17203f" stroke="#101430" stroke-width="3"/><path d="M48 54q32-14 64 0" fill="none" stroke="#c6ccf0" stroke-width="2"/>`),
}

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
const muteIcon = `<svg viewBox="0 0 28 28"><path d="M2 10h5l7-6v20l-7-6H2z" fill="currentColor" stroke="none"/><path class="loud" d="M18 9q5 5 0 10" /><path class="off" d="M18 10l8 8m-8 0 8-8"/></svg>`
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
  const portrait = portraits[panel.speaker]
  return `<div class="panel line speaker-${panel.speaker} mood-${panel.mood ?? 'flat'}${panel.zoom ? ' zoom' : ''}">
    <div class="portrait">${portrait}</div>
    <div class="bubble"><b class="name">${names[panel.speaker]}</b><p class="sub">${panel.text}</p></div>
  </div>`
}

export class Story {
  active = false
  private muted = false
  private paused = false
  private panels: Panel[] = []
  private index = 0
  private doneFn?: () => void
  private sound: Sound
  private sceneId = ''
  private timer = 0
  private deadline = 0
  private pendingFn: (() => void) | null = null
  private remaining = 0

  private modalEl: HTMLDivElement
  private stage: HTMLDivElement
  private dots: HTMLDivElement
  private muteBtn: HTMLButtonElement
  private phoneEl: HTMLDivElement

  constructor(sound: Sound) {
    this.sound = sound
    const root = document.createElement('div')
    root.innerHTML = `
      <div class="story-modal" hidden>
        <div class="scrim"></div>
        <div class="stage"></div>
        <div class="dots"></div>
        <div class="controls">
          <button class="mute" aria-label="Mute narration">${muteIcon}</button>
          <button class="skip">Skip ▸▸</button>
        </div>
      </div>
      <div class="story-phone" hidden><div class="card">
        <div class="ring">${ringIcon}</div>
        <div class="portrait"></div>
        <div class="info"><b class="name"></b><p class="sub"></p></div>
        <button class="dismiss" aria-label="Dismiss">×</button>
      </div></div>`
    document.body.append(...root.children)
    this.modalEl = document.querySelector('.story-modal')!
    this.stage = this.modalEl.querySelector('.stage')!
    this.dots = this.modalEl.querySelector('.dots')!
    this.muteBtn = this.modalEl.querySelector('.mute')!
    this.phoneEl = document.querySelector('.story-phone')!

    this.modalEl.addEventListener('pointerdown', event => event.stopPropagation())
    this.modalEl.addEventListener('pointerup', event => event.stopPropagation())
    this.modalEl.addEventListener('click', event => {
      event.stopPropagation()
      if ((event.target as HTMLElement).closest('button')) return
      this.skipCurrent()
    })
    this.muteBtn.onclick = event => { event.stopPropagation(); this.mute(!this.muted) }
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
    this.sceneId = id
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
    this.phoneEl.querySelector('.portrait')!.innerHTML = portraits[speaker]
    this.speak(`call-${id}-${index}`,text,()=> {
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

  mute(muted: boolean): void {
    this.muted = muted
    this.muteBtn.classList.toggle('on', muted)
    if (muted && this.pendingFn) {
      const next = this.pendingFn
      this.stopLine()
      this.schedule(cardMs,next)
    }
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
    this.stage.innerHTML = panelHTML(panel)
    this.updateDots()
    const node = this.stage.firstElementChild as HTMLElement
    requestAnimationFrame(() => node.classList.add('in'))
    if (panel.kind === 'card') {
      this.schedule(cardMs, () => this.advance())
    } else {
      this.speak(`${this.sceneId}-${this.index}`,panel.text,()=>this.advance())
    }
  }

  private speak(key: string, text: string, onDone: () => void): void {
    const clip = clips[`./voice/${key}.mp3`]
    const silent = this.muted || !clip
    this.schedule(readMs(text)+(silent ? 0 : 4000),onDone)
    if (silent) return
    const portrait = (this.active ? this.stage : this.phoneEl).querySelector('.portrait')
    portrait?.classList.add('talking')
    void this.sound.speak(clip,()=> {
      portrait?.classList.remove('talking')
      this.schedule(300,onDone)
    })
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
    this.sound.stopVoice()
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
