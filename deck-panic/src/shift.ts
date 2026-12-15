import type { AimPoint } from './office'

export const magazine = 6
export const reputation = 5
const secondsPerSlide = .3
export const documents = ['Slide', 'Memo', 'Deck']
const roles = ['Banker', 'Banker', 'VP', 'MD']
const requests = [
  'Fix the margins!', 'Blue, but bluer!', 'Update the comps!', 'Make it pop!',
  'One more slide!', 'Lose the logo!', 'Add a footnote!', 'Align the decimals!',
  'New cover page!', 'Cut ten pages!', 'Run the model!', 'Send a clean PDF!',
  'Move it left!', 'Try a pie chart!', 'Make it premium!', 'Less whitespace!',
  'More whitespace!', 'Rebuild the deck!', 'Where’s my memo?', 'Bold the upside!',
  'Change the font!', 'Undo my edits!', 'Hide the downside!', 'Find synergies!',
  'Check page 92!', 'Can we go bigger?', 'Send the appendix!', 'Back to v1!',
]
const revisions = ['One quick edit!', 'Swap the colors!', 'Now change it back!', 'Use the old deck!', 'Send FINAL_v7!', 'Actually, v6!', 'Print all 600!', 'Email it too!']
const railSeconds = 2.15
const fireDelay = .12
const popTime = .28

// Each pair is a desk position and a portrait. The last request spans several revisions.
const stops: [number, number][][] = [
  [[0,0],[2,1],[1,0],[2,2]],
  [[1,1],[2,0],[0,2],[1,3],[2,1]],
  [[2,2],[0,1],[1,2],[2,0],[0,3],[1,0]],
  [[0,2],[2,3],[1,1],[0,0],[1,3],[2,2],[0,1]],
  [[1,3],[0,2],[2,1],[1,2],[2,3],[0,3],[1,3]],
]

export type Mode = 'title' | 'play' | 'pause' | 'won' | 'lost'
export type Cue = 'shot' | 'hit' | 'sent' | 'damage' | 'dodged' | 'reload' | 'request' | 'travel' | 'won' | 'lost' | 'empty' | 'slam'
export type Feedback = (cue: Cue, target?: Target, points?: number) => void

export class Target {
  slot: number
  face = 0
  rise = 0
  flash = 0
  hits = 0
  text = ''
  revision = false
  remaining = 0
  deadline = 0
  aim: AimPoint = {x:0, y:0, width:0, height:0}

  constructor(slot: number) {
    this.slot = slot
  }

  get role(): string { return this.revision ? 'HEAD MD' : roles[this.face] }

  pop(face: number, stop: number, index: number, revision: boolean): void {
    this.face = face
    this.revision = revision
    this.hits = revision ? revisions.length : Math.max(1,face)
    this.text = revision ? revisions[0] : requests[index % requests.length]
    this.deadline = (revision ? 3.4 : 5.5 - .64*stop + .35*(this.hits-1))
    this.remaining = this.deadline
  }

  contains(x: number,y: number): boolean {
    const aim = this.aim
    return this.hits>0 && this.rise>.32 && Math.abs(x-aim.x)<=aim.width/2 && y>=aim.y-aim.height*.5 && y<=aim.y+aim.height*(this.rise-.5)
  }
}

export class Shift {
  mode: Mode = 'title'
  time = 0
  stop = 0
  travel = 0
  score = 0
  combo = 0
  sent = 0
  life = reputation
  ammo = magazine
  cover = 0
  hiding = false
  private reload = 0
  kick = 0
  targets = [new Target(0),new Target(1),new Target(2)]
  private feedback: Feedback
  private next = 0
  private delay = 0
  private cooldown = 0
  private departing = false
  private shots = 0

  constructor(feedback: Feedback) {
    this.feedback = feedback
  }

  get document(): number { return this.shots % documents.length }
  get moving(): boolean { return this.travel < 1 || this.departing }

  start(): void {
    this.mode = 'play'
    this.feedback('travel')
  }

  shoot(x: number,y: number): void {
    if (this.mode!=='play' || this.hiding || this.cover>.25 || this.moving || this.cooldown>0) return
    if (this.ammo===0) {
      this.feedback('empty')
      return
    }
    this.cooldown = fireDelay
    this.ammo--
    this.kick = 1
    this.feedback('shot')
    this.shots++
    const target = this.targets.find(candidate => candidate.contains(x,y))
    if (!target) {
      this.combo = 0
      return
    }
    target.flash = 1
    target.hits--
    this.combo++
    const points = (target.hits ? 50 : 100) * Math.min(this.combo, 10)
    this.score += points
    if (target.hits===0) {
      this.sent++
      this.feedback('sent',target,points)
      return
    }
    if (target.revision) {
      target.text = revisions[revisions.length-target.hits]
      target.remaining = target.deadline
    }
    this.feedback('hit',target,points)
  }

  update(dt: number): void {
    if (this.mode !== 'play') return
    this.time += dt
    this.cooldown = Math.max(0,this.cooldown-dt)
    this.kick = Math.max(0,this.kick-dt*5)
    this.cover = Math.max(0,Math.min(1,this.cover + (this.hiding && !this.moving ? 1 : -1)*dt*7))
    if (this.hiding && this.ammo < magazine && !this.moving) {
      this.reload += dt
      if (this.reload>=secondsPerSlide) {
        this.ammo++
        this.reload -= secondsPerSlide
        if (this.ammo===magazine) this.feedback('reload')
      }
    } else this.reload = 0
    if (this.travel<1) {
      this.travel = Math.min(1,this.travel + dt/(this.stop ? railSeconds : 1.4))
      return
    }
    this.delay -= dt
    if (this.departing) {
      if (this.delay<=0) this.advance()
      return
    }
    for (const target of this.targets) {
      target.flash = Math.max(0,target.flash-dt*6)
      if (!target.hits) {
        if (target.flash<.55) target.rise = Math.max(0,target.rise-dt/popTime)
        continue
      }
      target.rise = Math.min(1,target.rise+dt/popTime)
      target.remaining -= dt
      if (target.remaining<=0) {
        target.remaining = target.deadline
        if (this.hiding) {
          this.feedback('dodged',target)
          continue
        }
        this.life--
        this.combo = 0
        this.feedback('damage',target)
        if (!this.life) {
          this.mode = 'lost'
          this.feedback('lost')
          return
        }
      }
    }
    this.spawn()
  }

  private spawn(): void {
    const lineup = stops[this.stop]
    if (this.next===lineup.length) {
      if (this.targets.every(target => !target.hits && !target.rise)) {
        this.departing = true
        this.delay = .85
      }
      return
    }
    if (this.delay>0) return
    const [slot,face] = lineup[this.next]
    const target = this.targets[slot]
    const final = this.stop===stops.length-1 && this.next===lineup.length-1
    if (target.hits || target.rise || (final && this.targets.some(other => other.hits))) return
    target.pop(face,this.stop,this.sent+this.targets.filter(other => other.hits).length,final)
    this.next++
    this.delay = 1.65 - this.stop*.21
    this.feedback('request',target)
  }

  private advance(): void {
    if (this.stop===stops.length-1) {
      this.mode = 'won'
      this.feedback('won')
      return
    }
    this.departing = false
    this.ammo = magazine
    this.travel = 0
    this.stop++
    this.next = 0
    this.feedback('travel')
  }
}
