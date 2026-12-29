import * as THREE from 'three'
import type { Builder } from './render/builder'
import { fillShape, painted, plainZenith, sunRays } from './render/paint'

const lit = 0xffd38a
const zenith = '#3548b8'

/** Morning over the City of London on the day of the closing. */
export function dawn(): THREE.CanvasTexture {
  return painted(2048,900,ctx=>{
    const air = ctx.createLinearGradient(0,0,0,640)
    for (const [stop,color] of [[0,zenith],[.34,'#7a6fe0'],[.6,'#ff8fa6'],[.82,'#ffc07a'],[1,'#ffe9a8']] as const) air.addColorStop(stop,color)
    ctx.fillStyle = air
    ctx.fillRect(0,0,2048,900)
    sunRays(ctx,1024,560,2400,28,'#ffe2944d')
    plainZenith(ctx,zenith,250)
    ctx.fillStyle = '#fff6d0'
    ctx.beginPath()
    ctx.arc(1024,560,128,0,7)
    ctx.fill()
    ctx.fillStyle = '#ffc9c0'
    for (const [x,y,w] of [[90,230,460],[620,150,340],[1290,200,420],[1700,320,300],[380,380,320]]) {
      ctx.beginPath()
      ctx.moveTo(x,y)
      ctx.lineTo(x+w,y-18)
      ctx.lineTo(x+w*.74,y+18)
      ctx.lineTo(x+w*.22,y+24)
      ctx.fill()
    }
    for (const [layer,color] of ['#d487ac','#9a68b8','#6a52a8'].entries()) {
      ctx.fillStyle = color
      for (let i=0;i<44;i++) {
        const seed = (i*73+layer*37)%100
        const width = 34+seed*.4, height = 60+layer*44+seed*(1.5-layer*.2), x = i*50-20+layer*13
        // Leave a gap in front of the sun.
        const dip = Math.max(0,1-Math.abs(x-1010)/260)
        ctx.fillRect(x,900-height-130+layer*36+dip*70,width,900)
        if (seed%7===0) ctx.fillRect(x+width/2-3,900-height-180+layer*36+dip*70,6,60)
      }
    }
    // Shard, Gherkin and Walkie-Talkie on one side, St Paul's and Tower Bridge on the other.
    ctx.fillStyle = '#7d5bb2'
    fillShape(ctx,'#7d5bb2',[[430,900],[506,360],[514,372],[520,346],[600,900]])
    fillShape(ctx,'#7d5bb2',[[668,900],[668,560],[650,500],[760,500],[744,560],[744,900]])
    ctx.beginPath()
    ctx.ellipse(850,640,48,150,0,Math.PI,0)
    ctx.fill()
    ctx.fillRect(802,640,96,260)
    ctx.fillRect(1356,640,170,260)
    ctx.beginPath()
    ctx.ellipse(1441,640,64,76,0,Math.PI,0)
    ctx.fill()
    ctx.fillRect(1435,520,12,60)
    for (const x of [1640,1800]) {
      ctx.fillRect(x,560,54,340)
      fillShape(ctx,'#7d5bb2',[[x-4,560],[x+27,500],[x+58,560]])
    }
    ctx.fillRect(1660,590,180,16)
    ctx.fillRect(1560,700,360,18)
    ctx.fillStyle = '#ffdf96'
    for (let i=0;i<260;i++) ctx.fillRect((i*137)%2048,690+((i*53)%200),6,10)
  })
}

/** Stepped office tower with lit floors on the faces the player can see. */
export function tower(b: Builder,x: number,y: number,z: number,width: number,height: number,seed: number,color: number): void {
  const tiers = 2+seed%2
  let base = y
  for (let tier=0;tier<tiers;tier++) {
    const w = width*(1-tier*.24), h = height*(tier===0 ? .62 : .38/(tiers-1))
    b.box(x,base+h/2,z,w,h,w,color)
    b.box(x,base+h,z,w+.3,.4,w+.3,0xffc9a0)
    const floors = Math.min(12,Math.floor(h/2.6)), bays = Math.max(2,Math.floor(w/2.2))
    b.merged(()=>{
      for (let floor=0;floor<floors;floor++) for (let bay=0;bay<bays;bay++) {
        if ((floor*7+bay*5+seed*3)%4===0) continue
        const wy = base+h-1.6-floor*2.6, offset = (bay-(bays-1)/2)*(w/bays)
        b.box(x+offset,wy,z+w/2+.03,w/bays*.56,1.3,.06,lit,.7)
        b.box(x+(x>0 ? -1 : 1)*(w/2+.03),wy,z+offset,.06,1.3,w/bays*.56,lit,.7)
      }
    })
    base += h
  }
  if (seed%3===0) b.cylinder(x,base+height*.09,z,.3,.05,height*.18,0xffc9a0,6)
}

const puff: readonly (readonly [number,number])[] = [
  [-3.2,0],[3.4,0],[3.9,.5],[3.4,1.05],[2.7,1.1],[2.5,1.7],[1.7,2.05],[.9,1.8],[.3,2.5],[-.8,2.6],[-1.5,1.9],[-2.3,1.8],[-2.8,1.1],[-3.6,.9],[-3.8,.4],
]

export function cloud(b: Builder,x: number,y: number,z: number,scale: number): void {
  b.at(x,y,z,{scale},()=>b.merged(()=>{
    b.prism(puff,-.3,.6,0xffe9e4,.35)
    b.at(1.6,-.2,.5,{scale:.7},()=>b.prism(puff,-.3,.6,0xfff4ea,.45))
  }))
}

/** The firm's bull on a disc, facing +Z. `relief` is how far it stands out. */
export function crest(b: Builder,scale: number,color: number,accent: number,relief = .06): void {
  b.at(0,0,0,{scale},()=>{
    b.at(0,0,0,{pitch:Math.PI/2},()=>{
      b.cylinder(0,0,0,1.1,1.1,.08,accent,28)
      b.cylinder(0,.05,0,.98,.98,.04,color,28)
    })
    b.merged(()=>{
      b.prism([[-.34,.14],[.34,.14],[.26,-.4],[0,-.62],[-.26,-.4]],.07,relief,accent)
      for (const side of [-1,1] as const) {
        const horn = [[.28,.12],[.56,.1],[.8,.62],[.5,.36],[.28,.34]].map(([x,y])=>[x*side,y] as const)
        b.prism(side>0 ? horn : horn.reverse(),.07,relief,accent)
      }
    })
    for (const side of [-1,1]) b.box(side*.13,-.04,.075+relief,.1,.07,.01,color)
  })
}
