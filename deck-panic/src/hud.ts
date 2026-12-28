import { analystWear } from './bankers'
import type { Marker } from './world'
import { documents, magazine, reputation, vacationDays, type Shift, type ShiftEvent } from './shift'
import slide from './slide.svg'
import memo from './memo.svg'
import deck from './deck.svg'
import revenue from './revenue.svg'
import valuation from './valuation.svg'
import timeline from './timeline.svg'

const ink = '#0e122c'
const paper = '#fffbea'
const gold = '#ffce36'
const aqua = '#43f3d3'
const red = '#ff435d'
const calmly = matchMedia('(prefers-reduced-motion: reduce)')
const touch = matchMedia('(pointer: coarse)')
const thumbnails = [[slide,memo,deck],[revenue,valuation,timeline]]

export function element(id: string): HTMLElement {
  return document.getElementById(id)!
}

export function write(node: HTMLElement,value: string): void {
  if (node.textContent!==value) node.textContent = value
}

const stackSeconds = .5

interface Pop { x: number; y: number; text: string; color: string; size: number; age: number; life: number; tilt: number }
interface Voice { text: string; age: number }

export function digits(value: number): string {
  return value.toString().padStart(6,'0')
}

/** Everything drawn on top of the picture: aim, timing rings, speech and score. */
export class Hud {
  private readonly canvas = element('sketch') as HTMLCanvasElement
  private readonly ctx = this.canvas.getContext('2d')!
  private readonly lives = Array.from({length:reputation},()=>element('life').appendChild(document.createElement('i')))
  private readonly rounds = Array.from({length:magazine},(_,index)=>{
    const row = element('rounds').appendChild(document.createElement('li'))
    row.textContent = String(index+1)
    const picture = row.appendChild(new Image())
    picture.alt = ''
    return row
  })
  private readonly score = element('score')
  private readonly streak = element('streak')
  private readonly type = element('type')
  private readonly ammo = element('ammo')
  private readonly synergy = element('synergy')
  private readonly bossPanel = element('boss')
  private readonly mug = element('mug') as HTMLImageElement
  private pops: Pop[] = []
  private readonly voices = new Map<number,Voice>()
  private shownAmmo = ''
  private shownScore = 0
  private hitMark = 0
  private hitColor = paper
  private age = 0
  private width = 0
  private height = 0

  constructor() {
    this.resize()
    void document.fonts.load('40px Anton')
    void document.fonts.load('700 40px "Barlow Condensed"')
  }

  resize(): void {
    const density = Math.min(devicePixelRatio,2)
    this.width = innerWidth
    this.height = innerHeight
    this.canvas.width = innerWidth*density
    this.canvas.height = innerHeight*density
    this.ctx.setTransform(density,0,0,density,0,0)
  }

  reset(): void {
    this.pops = []
    this.voices.clear()
    this.shownScore = 0
  }

  clear(): void { this.ctx.clearRect(0,0,this.width,this.height) }

  /** One unit is 1/100 of the shorter side, so text scales with the picture. */
  private get unit(): number { return Math.min(this.width,this.height*1.2)/100 }

  pop(x: number,y: number,text: string,color = gold,size = 4.6,life = .75,delay = 0): void {
    // Words that would print over each other stack upward. A late one goes below, because the first is already rising.
    const direction = delay ? 1 : -1
    let line = y
    for (const other of [...this.pops].reverse()) {
      const height = (size+other.size)*this.unit*.56
      const apart = Math.abs(other.x-x)>(text.length*size+other.text.length*other.size)*this.unit*.22
      if (other.age>=stackSeconds || apart || Math.abs(other.y-line)>=height) continue
      if (other.text===text) this.pops.splice(this.pops.indexOf(other),1)
      else line = other.y+height*direction
    }
    this.pops.push({x,y:line,text,color,size,age:-delay,life,tilt:(this.pops.length%2 ? -1 : 1)*.09-.06})
  }

  mark(color = paper): void {
    this.hitMark = 1
    this.hitColor = color
  }

  hear(event: ShiftEvent,x: number,y: number): void {
    const gain = 'points' in event && event.points ? ` +${event.points}` : ''
    switch (event.type) {
      case 'out':
        this.mark(red)
        if (event.enemy.kind==='boss') this.pop(this.width/2,this.height*.36,`OUT OF OFFICE!${gain}`,gold,9,1.5)
        else if (event.deadline) this.pop(x,y,`CLOSE OF BUSINESS!${gain}`,aqua,6.4,.95)
        else if (event.zone==='head') this.pop(x,y,`HEADLINE!${gain}`,gold,5.6)
        else if (event.zone==='paper') this.pop(x,y,`DELIVERABLE!${gain}`,aqua,5.6)
        else this.pop(x,y,`${event.document===2 ? 'WHAM!' : 'SENT!'}${gain}`,event.document===2 ? red : gold,event.document===2 ? 6.4 : 4.6)
        break
      case 'hit':
        this.mark(paper)
        this.pop(x,y,`${event.zone==='head' ? 'HEADLINE!' : event.document===1 ? 'ASAP!' : event.document===2 ? 'WHAM!' : 'NOTED!'}${gain}`,event.document===2 ? red : paper,3.8,.55)
        break
      case 'blocked': this.pop(x,y,event.enemy.kind==='boss' ? 'NOT LISTENING!' : 'COMPLIANCE!','#9fc0ff',4.2); break
      case 'unguarded': this.pop(x,y-this.unit*7,'UNBOUND!',aqua,6); break
      case 'complaint': this.pop(x,y,'HR COMPLAINT!',red,6,1.1); break
      case 'rejected': this.pop(x,y,event.flight.health>0 ? 'AGAIN!' : `REJECTED!${gain}`,aqua,4.8); break
      case 'dodged': this.pop(this.width/2,this.height*.34,event.perfect ? 'JUST IN TIME!' : 'DODGED!',event.perfect ? gold : paper,event.perfect ? 6 : 4.4); break
      case 'hurt': this.pop(this.width/2,this.height*.42,'ESCALATED!',red,7,.9); break
      case 'slam': this.pop(this.width/2,this.height*.36,'CLEANED UP!',gold,7,1); break
      case 'pickup': this.pop(x,y,event.kind==='espresso' ? 'CAFFEINATED!' : event.points ? `COFFEE${gain}` : '+1 REPUTATION',aqua,5.6,1); break
      case 'charged': this.pop(this.width/2,this.height*.7,'SYNERGY!',gold,5.4,1.1); break
      case 'special': this.pop(this.width/2,this.height*.4,'REPLY ALL!',gold,13,1.15); break
      case 'empty': this.pop(x,y-this.unit*4,'EMPTY!',red,4.2,.5); break
      case 'phase': this.pop(this.width/2,this.height*.4,event.enemy.phase>1 ? 'NOT DONE YET!' : 'ONE MORE THING!',red,7.5,1.2); break
      case 'clear': this.pop(this.width/2,this.height*.34,'INBOX ZERO!',aqua,7,1,.42); break
    }
  }

  draw(shift: Shift,markers: readonly Marker[],pointer: { x: number; y: number },dt: number): void {
    const {ctx} = this
    this.age += dt
    ctx.clearRect(0,0,this.width,this.height)
    ctx.lineJoin = ctx.lineCap = 'round'
    const hidden = shift.cover>.45
    if (!hidden) for (const marker of markers) if (marker.kind==='prop' || marker.kind==='pickup') this.label(marker)
    for (const marker of markers) if (marker.kind==='aim') this.ring(marker)
    this.talk(markers,dt)
    for (const marker of markers) if (marker.kind==='flight') this.alarm(marker)
    this.shout(dt)
    if (shift.special) this.storm(shift.special)
    if (shift.intro===1 && !hidden && !touch.matches) this.reticle(shift,pointer)
    this.hitMark = Math.max(0,this.hitMark-dt*5)
    this.panels(shift,dt)
  }

  private outlined(text: string,x: number,y: number,size: number,color: string,font = 'Anton, sans-serif'): void {
    const {ctx} = this
    ctx.font = `${size}px ${font}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.lineWidth = size*.24
    ctx.strokeStyle = ink
    ctx.strokeText(text,x,y+size*.05)
    ctx.fillStyle = color
    ctx.fillText(text,x,y)
  }

  /** Closes on the raised hand; the throw leaves as it meets the inner circle. */
  private ring({enemy,x,y,size}: Extract<Marker,{kind:'aim'}>): void {
    const {ctx} = this
    const inner = Math.max(13,size*.2)
    const left = 1-enemy.aim
    const radius = inner*(1+left*2.7)
    const color = left>.55 ? aqua : left>.26 ? gold : red
    ctx.lineWidth = inner*.38
    ctx.strokeStyle = ink
    ctx.beginPath()
    ctx.arc(x,y,radius,0,7)
    ctx.stroke()
    ctx.lineWidth = inner*.2
    ctx.strokeStyle = color
    ctx.beginPath()
    ctx.arc(x,y,radius,0,7)
    ctx.stroke()
    ctx.lineWidth = inner*.12
    ctx.setLineDash([inner*.42,inner*.36])
    ctx.lineDashOffset = -this.age*40
    ctx.beginPath()
    ctx.arc(x,y,inner,0,7)
    ctx.stroke()
    ctx.setLineDash([])
    for (let i=0;i<4;i++) {
      const angle = i*Math.PI/2+Math.PI/4+left*2
      ctx.beginPath()
      ctx.moveTo(x+Math.cos(angle)*radius,y+Math.sin(angle)*radius)
      ctx.lineTo(x+Math.cos(angle)*radius*1.28,y+Math.sin(angle)*radius*1.28)
      ctx.lineWidth = inner*.26
      ctx.stroke()
    }
    if (enemy.heavy) this.outlined('DUCK!',x,y-radius-inner*1.3,Math.max(20,inner*1.5),red)
  }

  private alarm({flight,x,y,size}: Extract<Marker,{kind:'flight'}>): void {
    const {ctx} = this
    const near = flight.progress
    const inner = Math.min(this.unit*15,Math.max(18,size*(flight.heavy ? .42 : .24)))
    const gap = inner*(1.15+Math.max(0,1-near)*.9)
    const urgent = near>.6
    const color = urgent && Math.sin(this.age*44)>0 && !calmly.matches ? paper : red
    for (const [width,stroke] of [[inner*.3,ink],[inner*.15,color]] as const) {
      ctx.lineWidth = width
      ctx.strokeStyle = stroke
      for (const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
        ctx.beginPath()
        ctx.moveTo(x+sx*gap,y+sy*gap*.45)
        ctx.lineTo(x+sx*gap,y+sy*gap)
        ctx.lineTo(x+sx*gap*.45,y+sy*gap)
        ctx.stroke()
      }
    }
  }

  /** Speech lasts for the wind-up. Any longer and it would hide what was thrown. */
  private talk(markers: readonly Marker[],dt: number): void {
    const speaking = new Set<number>()
    for (const marker of markers) {
      if (marker.kind!=='voice') continue
      const {enemy,x,y} = marker
      const text = enemy.kind==='intern' ? 'Don’t shoot! Intern!' : enemy.line
      const key = enemy.serial
      speaking.add(key)
      const voice = this.voices.get(key)
      if (!voice || voice.text!==text) this.voices.set(key,{text,age:0})
      else voice.age += dt
      this.bubble(text,x,y,Math.min(1,(this.voices.get(key)!.age)/.13),enemy.kind==='intern',enemy.kind==='boss')
    }
    for (const key of this.voices.keys()) if (!speaking.has(key)) this.voices.delete(key)
  }

  private bubble(text: string,x: number,y: number,grown: number,friendly: boolean,loud: boolean): void {
    const {ctx,unit} = this
    const size = Math.max(14,unit*(loud ? 3.5 : 2.7))
    ctx.font = `700 ${size}px "Barlow Condensed", sans-serif`
    const label = text.toUpperCase()
    const width = ctx.measureText(label).width+size*1.1
    const height = size*1.55
    const top = Math.max(height+unit*9,y-unit*1.4)
    const cx = Math.min(this.width-width/2-8,Math.max(width/2+8,x))
    const scale = calmly.matches ? 1 : grown<1 ? .4+grown*.72 : 1+Math.max(0,.12-(grown-1))*.4
    ctx.save()
    ctx.translate(cx,top)
    ctx.scale(scale,scale)
    ctx.rotate(-.025)
    const w = width/2, h = height
    ctx.beginPath()
    ctx.moveTo(-w,-h)
    ctx.lineTo(w*1.02,-h*1.06)
    ctx.lineTo(w,-h*.04)
    ctx.lineTo(size*.5,0)
    ctx.lineTo((x-cx)*.8,size*.8)
    ctx.lineTo(-size*.15,0)
    ctx.lineTo(-w*1.01,h*.02)
    ctx.closePath()
    ctx.fillStyle = friendly ? '#c9ffe9' : paper
    ctx.strokeStyle = ink
    ctx.lineWidth = Math.max(3,size*.19)
    ctx.stroke()
    ctx.fill()
    ctx.fillStyle = loud ? '#c3122f' : ink
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(label,0,-h*.49)
    ctx.restore()
  }

  private label({kind,label,x,y,size}: Extract<Marker,{kind:'prop' | 'pickup'}>): void {
    const {ctx,unit} = this
    const radius = Math.max(20,size*(kind==='prop' ? .62 : .3))
    const beat = calmly.matches ? 1 : 1+.06*Math.sin(this.age*7)
    const color = kind==='prop' ? gold : aqua
    for (const [width,stroke] of [[unit*.95,ink],[unit*.45,color]] as const) {
      ctx.lineWidth = width
      ctx.strokeStyle = stroke
      for (let i=0;i<4;i++) {
        ctx.beginPath()
        ctx.arc(x,y,radius*beat,i*Math.PI/2+.32+this.age*.5,i*Math.PI/2+1.25+this.age*.5)
        ctx.stroke()
      }
    }
    this.outlined(label.toUpperCase(),x,y+radius*beat+unit*2.4,Math.max(13,unit*2.4),color)
  }

  private shout(dt: number): void {
    const {ctx,unit} = this
    for (const pop of this.pops) {
      pop.age += dt
      const t = pop.age/pop.life
      if (t>=1 || t<0) continue
      const enter = Math.min(1,pop.age/.09)
      const scale = calmly.matches ? 1 : enter<1 ? .3+enter*.95 : 1.25-Math.min(1,(pop.age-.09)/.1)*.25
      ctx.save()
      ctx.globalAlpha = t>.72 ? (1-t)/.28 : 1
      const size = pop.size*unit
      const margin = Math.min(this.width/2-4,pop.text.length*size*.24)
      ctx.translate(Math.min(this.width-margin,Math.max(margin,pop.x)),Math.max(size,pop.y-unit*(8+t*5)))
      ctx.rotate(pop.tilt)
      ctx.scale(scale,scale)
      ctx.transform(1,0,-.16,1,0,0)
      this.outlined(pop.text,0,0,size,pop.color)
      ctx.restore()
    }
    this.pops = this.pops.filter(pop=>pop.age<pop.life)
  }

  /** Every inbox in the building, at once. */
  private storm(left: number): void {
    const {ctx,unit} = this
    const t = 1-left/1.25
    if (calmly.matches) return
    for (let i=0;i<42;i++) {
      const seed = (i*73%101)/101, lane = (i*37%89)/89
      const travel = (t*2.3+seed*.9)%1.4-.2
      const x = this.width*(1.15-travel*1.25), y = this.height*(lane+(travel-.5)*.25)
      const size = unit*(4+seed*7)
      ctx.save()
      ctx.translate(x,y)
      ctx.rotate(-.35+seed*.5)
      ctx.fillStyle = i%5 ? paper : gold
      ctx.strokeStyle = ink
      ctx.lineWidth = size*.09
      ctx.beginPath()
      ctx.rect(-size*.7,-size*.45,size*1.4,size*.9)
      ctx.fill()
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(-size*.7,-size*.45)
      ctx.lineTo(0,size*.12)
      ctx.lineTo(size*.7,-size*.45)
      ctx.stroke()
      ctx.restore()
    }
  }

  private reticle(shift: Shift,{x,y}: { x: number; y: number }): void {
    const {ctx,unit} = this
    const r = Math.max(14,unit*2.35)*(1+.3*shift.kick)
    const empty = !shift.ammo
    const color = empty ? red : shift.caffeine ? aqua : shift.document===2 ? gold : paper
    ctx.save()
    ctx.translate(x,y)
    for (const [width,stroke] of [[r*.26,ink],[r*.12,color]] as const) {
      ctx.lineWidth = width
      ctx.strokeStyle = stroke
      for (let i=0;i<4;i++) {
        const angle = i*Math.PI/2
        ctx.beginPath()
        ctx.moveTo(Math.cos(angle)*r*.62,Math.sin(angle)*r*.62)
        ctx.lineTo(Math.cos(angle)*r*1.12,Math.sin(angle)*r*1.12)
        ctx.stroke()
      }
    }
    for (let i=0;i<magazine;i++) {
      const from = -Math.PI/2+i*Math.PI/3+.12, to = from+Math.PI/3-.24
      ctx.lineWidth = r*.24
      ctx.strokeStyle = ink
      ctx.beginPath()
      ctx.arc(0,0,r*1.42,from,to)
      ctx.stroke()
      if (i>=shift.ammo) continue
      const heavy = (shift.document+i)%3===2
      ctx.lineWidth = r*.14
      ctx.strokeStyle = shift.caffeine ? aqua : heavy ? gold : paper
      ctx.beginPath()
      ctx.arc(0,0,r*1.42,from,to)
      ctx.stroke()
    }
    ctx.fillStyle = ink
    ctx.beginPath()
    ctx.arc(0,0,r*.17,0,7)
    ctx.fill()
    ctx.fillStyle = red
    ctx.beginPath()
    ctx.arc(0,0,r*.1,0,7)
    ctx.fill()
    if (this.hitMark>0) {
      const far = r*(1.1+(1-this.hitMark)*.7)
      for (const [width,stroke] of [[r*.34,ink],[r*.17,this.hitColor]] as const) {
        ctx.lineWidth = width
        ctx.strokeStyle = stroke
        for (let i=0;i<4;i++) {
          const angle = i*Math.PI/2+Math.PI/4
          ctx.beginPath()
          ctx.moveTo(Math.cos(angle)*far*.55,Math.sin(angle)*far*.55)
          ctx.lineTo(Math.cos(angle)*far,Math.sin(angle)*far)
          ctx.stroke()
        }
      }
    }
    ctx.restore()
  }

  private panels(shift: Shift,dt: number): void {
    // The counter spins up to the new total rather than jumping.
    const gap = shift.score-this.shownScore
    this.shownScore = gap<=0 ? shift.score : Math.min(shift.score,this.shownScore+Math.max(10,Math.ceil(gap*dt*9/10)*10))
    write(this.score,digits(this.shownScore))
    write(this.streak,shift.combo>1 ? `×${shift.multiplier}  ${shift.combo} hits` : '')
    this.streak.classList.toggle('hot',shift.multiplier>2)
    for (const [index,life] of this.lives.entries()) life.classList.toggle('full',index<shift.life)
    const face = analystWear[Math.max(0,Math.min(analystWear.length-1,reputation-shift.life))]
    if (this.mug.getAttribute('src')!==face) this.mug.src = face
    write(element('vacation'),`${shift.vacation} of ${vacationDays} vacation days`)
    this.synergy.style.setProperty('--fill',String(shift.synergy))
    this.synergy.classList.toggle('ready',shift.synergy===1)
    const {boss} = shift
    this.bossPanel.hidden = !boss
    if (boss) {
      const profile = shift.beat.boss!
      write(this.bossPanel.querySelector('b')!,profile.name)
      write(this.bossPanel.querySelector('small')!,profile.title)
      this.bossPanel.style.setProperty('--health',String(Math.max(0,boss.health/boss.fullHealth)))
    }
    const key = `${shift.ammo}:${shift.document}:${shift.caffeine>0}`
    if (key===this.shownAmmo) return
    this.shownAmmo = key
    write(this.ammo,shift.caffeine ? '∞' : `${shift.ammo}/${magazine}`)
    const current = magazine-shift.ammo
    for (const [index,row] of this.rounds.entries()) {
      row.classList.toggle('spent',index<current)
      row.classList.toggle('current',index===current)
      if (index<current) continue
      const kind = (shift.document+index-current)%documents.length
      row.classList.toggle('heavy',kind===2)
      const picture = row.querySelector('img')!
      const source = thumbnails[Math.floor(index/documents.length)][kind]
      if (picture.getAttribute('src')!==source) picture.src = source
    }
    write(this.type,shift.ammo ? ['Slide','Memo · Stuns','Deck · Breaks'][shift.document] : 'Empty')
  }
}
