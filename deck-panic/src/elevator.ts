import * as THREE from 'three'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { cloud, crest, dawn, tower } from './city'
import { SlidingDoors } from './doors'
import { Drive } from './drive'
import { fragile, plantPot } from './furniture'
import { lowSigns } from './low-sign'
import { unshadowedLayer, veil } from './render/ink'
import { painted } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { backdrop, Scenery } from './scenery'
import { secondsToLeave } from './shift'
import { calm, endOf, follow, placePosts, stride, type Knot, type Stage, type View } from './stage'

const eye = 1.62
const fov = 60
const ceiling = 4.1
/** Way out through the prow, and through the wall it docks against. */
const doorway = {width:2.8,height:2.4,transom:2.02}
const prowZ = -8.2
const landingZ = -8.6
/**
 * Rail second at which the car arrives, and how far below the top landing it still is when the last fight ends.
 * From there the landing's shadow does not reach the car yet, so it comes down with the wall.
 */
const docked = 20.8
const lastRise = 13.5

const navy = 0x232f6e
const cream = 0xfff0dc
const gold = 0xffc338
const brass = 0xe8a23c
const red = 0xf5384f
const plum = 0x7a4a9c
const teal = 0x24a79c

const sunrise: Lighting = {
  sun:[.46,.42,-.66],sunColor:0xffc99a,sunStrength:1.18,skyShade:0x9a92e8,groundShade:0x9a6cc0,rim:0xffb27a,
  shafts:.16,bloom:.44,saturation:1.16,shadowReach:11,
}

const path: readonly Knot[] = [
  {at:0,x:0,z:2,yaw:.5},{at:2,x:0,z:.6,yaw:0,pitch:.03},{at:7,x:.9,z:.6,yaw:.24},{at:10,x:1.5,z:.5,yaw:.46,pitch:.03},{at:14,x:.2,z:.6,yaw:.06},{at:17,x:-1.1,z:.7,yaw:-.3,pitch:.03},
  {at:19.3,x:-.1,z:.3,yaw:0,pitch:.09},{at:21,x:0,z:0,yaw:0,pitch:.02},{at:22.6,x:0,z:-3.2,yaw:0},{at:24.4,x:0,z:landingZ,yaw:0,stride},
]

/** Plan of the car, walking the glass from the left rear corner to the right. */
const outline: readonly (readonly [x: number,z: number])[] = [[-5,3.4],[-5,-5.4],[-2.9,-8.2],[2.9,-8.2],[5,-5.4],[5,3.4]]

function onCircle(angle: number,reach: number,y: number): readonly [number,number,number] {
  return [Math.sin(angle)*reach,y,Math.cos(angle)*reach]
}

function car(s: Scenery,scene: THREE.Scene): void {
  const plan = [...outline].reverse()
  s.polygon(plan.map(([x,z])=>[x,0,z] as const),cream)
  s.at(0,.004,-2.6,{},()=>{
    for (const [radius,color] of [[4.1,gold],[3.94,navy],[2.7,gold],[2.6,0xf2c9b0],[1.5,gold],[1.42,navy]] as const) s.cylinder(0,(4.1-radius)*.004,0,radius,radius,.01,color,36)
    for (let i=0;i<16;i++) {
      const a = i/16*Math.PI*2, b = a+Math.PI/16, c = a-Math.PI/16
      s.polygon([onCircle(c,2.74,.022),onCircle(b,2.74,.022),onCircle(a,3.8,.022)],i%2 ? gold : brass)
    }
    s.at(0,.03,0,{pitch:-Math.PI/2},()=>crest(s,1.2,navy,gold,.004))
  })
  for (let i=1;i<outline.length;i++) {
    const [ax,az] = outline[i-1], [bx,bz] = outline[i]
    const length = Math.hypot(bx-ax,bz-az), yaw = Math.atan2(bx-ax,bz-az)-Math.PI/2
    const isProw = az===prowZ && bz===prowZ
    s.at((ax+bx)/2,0,(az+bz)/2,{yaw},()=>{
      const solid = isProw ? (length-doorway.width)/2 : length
      for (const middle of isProw ? [-1,1].map(side=>side*(length-solid)/2) : [0]) {
        s.box(middle,.2,0,solid,.4,.16,navy)
        s.box(middle,.42,0,solid+.04,.06,.24,brass)
        s.box(middle,1.06,.06,solid,.09,.14,brass)
      }
      s.box(0,ceiling-.2,0,length+.1,.44,.3,navy)
      s.box(0,ceiling-.44,0,length+.1,.07,.36,brass)
      const bars = Math.round(length/1.45)
      for (let k=0;k<=bars;k++) {
        const foot = isProw && k===bars/2 ? doorway.transom : 0
        s.box((k/bars-.5)*length,(ceiling+foot)/2,0,k%bars ? .07 : .16,ceiling-foot,k%bars ? .07 : .18,brass)
      }
      if (isProw) s.box(0,doorway.transom,0,doorway.width,.1,.2,brass)
      // Deco fan over every light.
      for (let k=0;k<bars;k++) for (const lean of [-.7,-.35,0,.35,.7]) s.at(((k+.5)/bars-.5)*length,3.1,0,{roll:lean},()=>s.box(0,.32,0,.035,.62,.04,brass))
    })
    // No glass in the doorway, only above and beside it.
    const beside = (length-doorway.width)/2, above = 3.05-doorway.transom
    for (const [x,y,width,height] of isProw ? [[(beside-length)/2,1.75,beside,2.6],[(length-beside)/2,1.75,beside,2.6],[0,3.05-above/2,doorway.width,above]] : [[0,1.75,length,2.6]]) {
      const pane = veil(new THREE.PlaneGeometry(width,height),{color:0xcfe2ff,opacity:.09})
      pane.position.set((ax+bx)/2+x,y,(az+bz)/2)
      pane.rotation.y = yaw
      pane.userData.ghost = true
      scene.add(pane)
    }
  }
  s.box(0,2,3.5,10.4,4.2,.2,plum)
  canopy(scene)
}

/** A sunburst around one very large lamp. It casts no shadow, or no sun would reach the floor. */
function canopy(scene: THREE.Scene): void {
  const b = new Scenery(scene)
  b.box(0,ceiling+.16,-2.4,10.6,.2,12,plum)
  for (let i=0;i<20;i++) {
    const from = i/20*Math.PI*2, to = from+Math.PI/20
    b.at(0,ceiling+.05,-2.6,{},()=>b.polygon([onCircle(from,1.3,0),onCircle(to,1.3,0),onCircle(to,5,0),onCircle(from,5,0)],i%2 ? gold : brass))
  }
  b.cylinder(0,ceiling+.02,-2.6,1.4,1.5,.14,brass,26)
  b.cylinder(0,ceiling-.08,-2.6,1.2,1.2,.08,0xffefc8,26,1)
  b.finish(scene).layers.set(unshadowedLayer)
}

/** The glass at the bottom of the prow, which parts once the car has arrived. */
function prowDoors(scene: THREE.Scene): SlidingDoors {
  const {width,transom} = doorway
  return new SlidingDoors(scene,{x:0,z:prowZ+.1,width},b=>{
    const leaf = width/2-.02
    b.box(0,.2,0,leaf,.4,.09,navy)
    b.box(0,.42,0,leaf,.06,.13,brass)
    b.box(0,1.06,0,leaf,.08,.11,brass)
    for (const y of [.03,transom-.07]) b.box(0,y,0,leaf,.06,.1,brass)
    for (const side of [-1,1]) b.box(side*(leaf/2-.03),transom/2,0,.06,transom-.06,.1,brass)
  })
}

/** Outside wall of the top floor. It comes down over the view as the car climbs its last few metres. */
class Landing {
  readonly root = new THREE.Group()
  private readonly doors: SlidingDoors

  constructor(scene: THREE.Scene) {
    const s = new Scenery(this.root)
    const {width,height} = doorway
    const from = -12, to = 14, foot = -1.2, head = 9
    const middle = (foot+head)/2, tall = head-foot
    s.merged(()=>{
      s.box((from-width/2)/2,middle,landingZ-.05,-width/2-from,tall,.1,plum)
      s.box((to+width/2)/2,middle,landingZ-.05,to-width/2,tall,.1,plum)
      s.box(0,(height+head)/2,landingZ-.05,width,head-height,.1,plum)
      s.box(0,foot/2,landingZ-.05,width,-foot,.1,plum)
    })
    s.box((from+to)/2,foot,landingZ+.1,to-from,.34,.5,gold)
    for (const y of [-.1,3.3,3.5,6]) s.box((from+to)/2,y,landingZ+.03,to-from,.09,.1,y<0 ? gold : brass)
    for (let x=-10.8;x<to;x+=2.4) if (Math.abs(x)>3) {
      s.box(x,middle,landingZ+.05,.34,tall,.16,0x5f3a86)
      s.box(x,middle,landingZ+.14,.1,tall,.06,gold)
    }
    s.box(0,-.03,landingZ+.2,width,.06,.7,gold)
    for (const side of [-1,1]) {
      s.box(side*(width/2+.1),height/2,landingZ+.08,.2,height+.1,.22,gold)
      s.box(side*(width/2+.28),height/2,landingZ+.05,.16,height+.3,.14,cream)
      s.box(side*2.5,2.5,landingZ+.12,.2,.5,.16,0xffe7a8,1)
      s.box(side*2.5,2.22,landingZ+.12,.28,.08,.22,gold)
      // On both sides, because the dial hides whatever hangs above the doors.
      s.box(side*2.5,1.46,landingZ+.04,1.06,.9,.08,gold)
      s.sign('87',side*2.5,1.46,landingZ+.09,.96,.8,navy,gold,0,.85)
    }
    s.box(0,height+.1,landingZ+.08,width+.4,.2,.22,gold)
    s.dress()
    this.doors = new SlidingDoors(this.root,{x:0,z:landingZ-.06,width},(b,side)=>{
      b.box(0,height/2,0,width/2,height,.06,navy)
      // Half a sunrise on each leaf.
      for (let i=0;i<6;i++) b.at(-side*width/4,.5,.036,{roll:-side*(.12+i*.27)},()=>b.box(0,.8,0,.06,1.1,.012,i%2 ? gold : brass))
      b.at(-side*(width/4-.02),.5,.036,{pitch:Math.PI/2},()=>b.cylinder(0,0,0,.24,.24,.014,gold,18))
      for (const y of [.12,height-.12]) b.box(0,y,.036,width/2,.1,.012,brass)
    })
    this.root.visible = false
    scene.add(this.root)
  }

  /** `below` is how many metres the car still has to climb. */
  animate(below: number,open: number): void {
    this.root.position.y = below
    this.doors.animate(open)
  }
}

/** Half-round floor dial above the prow, with a needle that follows the climb. */
class FloorDial {
  private readonly needle: THREE.Mesh

  constructor(scene: THREE.Scene,s: Scenery) {
    const at = [0,2.72,-7.96] as const
    const face = painted(768,400,ctx=>{
      ctx.fillStyle = '#232f6e'
      ctx.fillRect(0,0,768,400)
      ctx.fillStyle = '#fff0dc'
      ctx.beginPath()
      ctx.arc(384,372,336,Math.PI,0)
      ctx.fill()
      ctx.fillStyle = '#f5384f'
      ctx.beginPath()
      ctx.moveTo(384,372)
      ctx.arc(384,372,336,-.5,0)
      ctx.fill()
      ctx.fillStyle = '#fff0dc'
      ctx.beginPath()
      ctx.arc(384,372,226,Math.PI,0)
      ctx.fill()
      ctx.fillStyle = '#232f6e'
      ctx.font = '58px Anton, sans-serif'
      ctx.textAlign = 'center'
      for (const [i,label] of ['L','20','40','60','87'].entries()) {
        const angle = Math.PI*(1-(i+.5)/5)
        ctx.fillText(label,384+Math.cos(angle)*280,392-Math.sin(angle)*280)
      }
      ctx.font = '44px Anton, sans-serif'
      ctx.fillText('EXPRESS TO REGRET',384,300,330)
    })
    s.panel(face,at[0],at[1],at[2],2.5,1.3,0,.45)
    s.box(at[0],at[1],at[2]-.07,2.7,1.5,.1,brass)
    s.box(at[0],at[1]+.98,at[2]-.05,.09,.6,.09,brass)
    const shape = new Scenery(scene)
    shape.prism([[-.05,0],[.05,0],[.012,.92],[-.012,.92]],0,.03,red,.3)
    this.needle = shape.finish(scene)
    this.needle.position.set(at[0],at[1]-.55,at[2]+.03)
  }

  point(progress: number): void { this.needle.rotation.z = 1.4-progress*2.8 }
}

const typing: Stance = {expression:'tired',pose:{chestPitch:.2,headPitch:.2,leftX:.14,leftY:-.3,leftZ:.36,rightX:-.14,rightY:-.28,rightZ:.36,leftTwist:1,rightTwist:1}}
const pressed: Stance = {expression:'shocked',pose:{leftX:.34,leftY:.3,leftZ:.3,rightX:-.34,rightY:.3,rightZ:.3,leftGrip:0,rightGrip:0,chestPitch:.1}}
const waving: Stance = {expression:'grin',pose:{rightX:-.32,rightY:.42,rightZ:.16,rightGrip:0,leftX:.3,leftY:-.44}}
const seasick: Stance = {expression:'wince',feet:{spread:.13,forward:.3,height:0},pose:{hipY:-.12,chestPitch:.6,headPitch:.4,leftX:.24,leftY:-.1,leftZ:.4,rightX:-.24,rightY:-.1,rightZ:.4,leftGrip:1,rightGrip:1}}

const storey = 4
const storeys = 5

/** The tower's own floors slide by on the left, all of them still working. */
class Facade {
  private readonly blocks: THREE.Group[]

  /** One stretch of it, between two distances along the car. */
  constructor(scene: THREE.Object3D,near: number,far: number) {
    const block = new THREE.Group()
    const s = new Scenery(block)
    const middle = (near+far)/2, length = near-far
    for (let floor=0;floor<storeys;floor++) {
      const y = floor*storey
      s.box(-9.4,y+.35,middle,3.4,.7,length,0x6a5ab8)
      s.box(-7.7,y+.72,middle,.4,.1,length,gold)
      s.box(-10.9,y+2.3,middle,.2,3.4,length,floor%2 ? 0xffc27a : 0xffe0a8,.5)
      for (let k=0;k<7;k++) if (5-k*3.6<near && 5-k*3.6>far) s.box(-7.9,y+2.35,5-k*3.6,.34,3.3,.5,0x8574d0)
      for (let k=0;k<6;k++) {
        const z = 3.2-k*3.6
        if (z>near || z<far) continue
        s.box(-9.4,y+1.5,z,.8,.06,1.6,0xc98a5a)
        s.box(-9.4,y+1.1,z,.7,.7,1.5,[teal,red,navy][(k+floor)%3])
        s.box(-9.2,y+1.78,z+.2,.05,.42,.62,0x9fe6ff,.8)
        if ((k*3+floor)%4) continue
        const worker = statue([looks.oliver,looks.consultant,looks.vp,looks.brad][(k+floor)%4],k%2 ? pressed : typing)
        worker.position.set(k%2 ? -8.3 : -10.1,y+.7,z)
        worker.rotation.y = Math.PI/2
        block.add(worker)
      }
    }
    s.dress()
    this.blocks = [block,block.clone(),block.clone()]
    for (const copy of this.blocks) {
      copy.traverse(node=>node.layers.set(unshadowedLayer))
      scene.add(copy)
    }
  }

  animate(climbed: number): void {
    const height = storey*storeys, shift = climbed%height
    for (const [i,copy] of this.blocks.entries()) copy.position.y = (i-.5)*height-shift
  }
}

/** Metres climbed. Fast at first, then easing, so the city never runs out below. */
function altitude(seconds: number): number { return 34+170*(1-Math.exp(-seconds/42)) }

function track(rail: number,seconds: number,out: View): void {
  follow(path,rail,eye,fov,out)
  if (calm.matches) return
  out.y += Math.sin(seconds*7.3)*.004
  out.roll += Math.sin(seconds*.8)*.007
}

export function elevator(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,()=>0)
  const s = new Scenery(scene)
  car(s,scene)
  const dial = new FloorDial(scene,s)
  const prow = prowDoors(scene)
  const landing = new Landing(scene)
  // What lies beyond the landing's wall gives way to the boardroom. The floors beside the car stay.
  const outside = new THREE.Group()
  scene.add(outside)
  const facades = [new Facade(scene,9,landingZ-.05),new Facade(outside,landingZ-.05,-17)]
  for (const [x,z] of [[-4.2,-4.9],[4.2,-4.9]]) s.at(x,0,z,{scale:1.1},()=>plantPot(s))
  for (const [x,z,kind] of [[4.2,-.6,'suitcase'],[4.3,-1.3,'suitcase'],[-4.3,1.2,'suitcase'],[-2.6,-7.4,'vase'],[2.6,-7.4,'vase']] as const) fragile(scene,kind,x,0,z,x*.4)
  for (const side of [-1,1]) {
    for (const z of [-1.8,-3.6]) { s.cylinder(side*4.1,.5,z,.05,.04,1,gold,10); s.cylinder(side*4.1,.03,z,.2,.17,.06,gold,14); s.cylinder(side*4.1,1.04,z,.08,.08,.1,gold,10) }
    s.at(side*4.1,.8,-2.7,{},()=>{ for (let i=0;i<6;i++) s.box(0,-.18+Math.abs(i-2.5)*.07,(i-2.5)*.3,.06,.08,.34,red) })
  }
  s.sign('CAPACITY: 12, OR ONE EGO',3.8,1.9,-6.9,1.7,.24,navy,gold,-.93,.6)
  for (const [look,stance,x,z,yaw] of [[looks.waiter,seasick,4.3,-3.6,1.2],[looks.traveller,waving,-3.6,-6.6,-2.6],[looks.director,seasick,-4.2,-.6,-1.4]] as const) {
    const guest = statue(look,stance)
    guest.position.set(x,0,z)
    guest.rotation.y = yaw
    scene.add(guest)
  }
  s.dress()

  const picture = dawn()
  const horizon = new THREE.Group()
  backdrop(horizon,picture,460,202,{x:58,z:-190})
  for (const side of [-1,1]) backdrop(horizon,picture,460,202,{x:side*230,z:-40,yaw:-side*Math.PI/2})
  outside.add(horizon)
  const town = new THREE.Group()
  const b = new Scenery(town)
  for (let i=0;i<34;i++) {
    const seed = (i*61+17)%100
    const side = i%2 ? 1 : -1, reach = ((i*37)%100)/100
    // The middle stays low, so the sun is there from the first floor up.
    const x = side*(11+reach*60)+(side<0 ? -6 : 3), z = -34-((i*53)%100)*1.05
    tower(b,x,-30,z,7+(seed%4)*2,46+seed*1.1+reach*70+(i%5)*9,seed,[0x8d6fc8,0xa878c4,0x7560b8,0xc286b8][i%4])
  }
  b.finish(town).layers.set(unshadowedLayer)
  const weather = new Scenery(town)
  for (let i=0;i<16;i++) cloud(weather,((i*47)%100-50)*1.1,30+i*11,-26-((i*31)%100)*.6,1.6+(i%3)*.7)
  weather.finish(town).layers.set(unshadowedLayer)
  outside.add(town)
  const signs = lowSigns(scene,beat,track,()=>ceiling-.5,2)
  scene.background = new THREE.Color(0x3548b8)
  scene.fog = new THREE.Fog(0xf0a0b4,40,230)
  const way = endOf(path)
  const last = beat.encounters[beat.encounters.length-1].at
  /** Takes over for the last few metres, which have to end exactly at the landing. */
  let approach: Drive | undefined
  let summit = 0
  return {
    lighting:sunrise,view:track,floor:(x,z)=>Math.abs(x)<5.1 && z>-8.4 ? 0 : -60,wind:new THREE.Vector3(0,-1.4,0),outside,
    passage:{way:()=>way,seen:docked+.15-beat.duration,light:[-2,.6]},cues:[[docked,'bell'],[docked+.2,'slide']],
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail,seconds,dt): void {
      if (!approach && rail>last) {
        const height = altitude(seconds)
        approach = new Drive((height-altitude(seconds-.1))/.1)
        approach.distance = height
        approach.aim(lastRise,secondsToLeave(docked-last),0)
        summit = height+lastRise
        landing.root.visible = true
      }
      approach?.advance(dt)
      const climbed = approach?.distance ?? altitude(seconds)
      const open = rail-docked-.2
      landing.animate(summit-climbed,open)
      prow.animate(open)
      for (const facade of facades) facade.animate(climbed)
      town.position.y = -climbed
      horizon.position.y = 30-climbed*.13
      dial.point(Math.min(1,rail/docked))
      for (const sign of signs) sign.animate(rail)
    },
  }
}
