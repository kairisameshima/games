import * as THREE from 'three'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { cloud, crest, dawn, tower } from './city'
import { fragile, plantPot } from './furniture'
import { lowSigns } from './low-sign'
import { unshadowedLayer, veil } from './render/ink'
import { painted } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { backdrop, Scenery } from './scenery'
import { calm, follow, placePosts, type Knot, type Stage, type View } from './stage'

const eye = 1.62
const fov = 60
const ceiling = 4.1

const navy = 0x232f6e
const cream = 0xfff0dc
const gold = 0xffc338
const brass = 0xe8a23c
const red = 0xf5384f
const plum = 0x7a4a9c
const teal = 0x24a79c

const sunrise: Lighting = {
  sun:[.46,.42,-.66],sunColor:0xffc99a,sunStrength:1.18,skyShade:0x9a92e8,groundShade:0x9a6cc0,rim:0xffb27a,
  shafts:.16,ceiling:3.9,bloom:.44,saturation:1.16,shadowReach:11,
}

const path: readonly Knot[] = [
  {at:0,x:0,z:2,yaw:.5},{at:2,x:0,z:.6,yaw:0,pitch:.03},{at:7,x:.9,z:.6,yaw:.24},{at:10,x:1.5,z:.5,yaw:.46,pitch:.03},{at:14,x:.2,z:.6,yaw:.06},{at:17,x:-1.1,z:.7,yaw:-.3,pitch:.03},{at:20,x:0,z:-.4,yaw:0,pitch:.1},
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
    s.at((ax+bx)/2,0,(az+bz)/2,{yaw},()=>{
      s.box(0,.2,0,length,.4,.16,navy)
      s.box(0,.42,0,length+.04,.06,.24,brass)
      s.box(0,1.06,.06,length,.09,.14,brass)
      s.box(0,ceiling-.2,0,length+.1,.44,.3,navy)
      s.box(0,ceiling-.44,0,length+.1,.07,.36,brass)
      const bars = Math.round(length/1.45)
      for (let k=0;k<=bars;k++) s.box((k/bars-.5)*length,ceiling/2,0,k%bars ? .07 : .16,ceiling,k%bars ? .07 : .18,brass)
      // Deco fan over every light.
      for (let k=0;k<bars;k++) for (const lean of [-.7,-.35,0,.35,.7]) s.at(((k+.5)/bars-.5)*length,3.1,0,{roll:lean},()=>s.box(0,.32,0,.035,.62,.04,brass))
    })
    const pane = veil(new THREE.PlaneGeometry(length,2.6),{color:0xcfe2ff,opacity:.09})
    pane.position.set((ax+bx)/2,1.75,(az+bz)/2)
    pane.rotation.y = yaw
    pane.userData.ghost = true
    scene.add(pane)
  }
  // Ceiling: a sunburst around one very large lamp.
  s.box(0,ceiling+.16,-2.4,10.6,.2,12,plum)
  for (let i=0;i<20;i++) {
    const a = i/20*Math.PI*2, b = a+Math.PI/20
    s.at(0,ceiling+.05,-2.6,{},()=>s.polygon([onCircle(a,1.3,0),onCircle(b,1.3,0),onCircle(b,5,0),onCircle(a,5,0)],i%2 ? gold : brass))
  }
  s.cylinder(0,ceiling+.02,-2.6,1.4,1.5,.14,brass,26)
  s.cylinder(0,ceiling-.08,-2.6,1.2,1.2,.08,0xffefc8,26,1)
  s.box(0,2,3.5,10.4,4.2,.2,plum)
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

  constructor(scene: THREE.Scene) {
    const block = new THREE.Group()
    const s = new Scenery(block)
    for (let floor=0;floor<storeys;floor++) {
      const y = floor*storey
      s.box(-9.4,y+.35,-4,3.4,.7,26,0x6a5ab8)
      s.box(-7.7,y+.72,-4,.4,.1,26,gold)
      s.box(-10.9,y+2.3,-4,.2,3.4,26,floor%2 ? 0xffc27a : 0xffe0a8,.5)
      for (let k=0;k<7;k++) s.box(-7.9,y+2.35,5-k*3.6,.34,3.3,.5,0x8574d0)
      for (let k=0;k<6;k++) {
        const z = 3.2-k*3.6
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
  const facade = new Facade(scene)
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
  scene.add(horizon)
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
  scene.add(town)
  const signs = lowSigns(scene,beat,track,()=>ceiling-.5,2)
  scene.background = new THREE.Color(0x3548b8)
  scene.fog = new THREE.Fog(0xf0a0b4,40,230)
  return {
    lighting:sunrise,view:track,floor:(x,z)=>Math.abs(x)<5.1 && z>-8.4 ? 0 : -60,wind:new THREE.Vector3(0,-1.4,0),
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(rail,seconds): void {
      const climbed = altitude(seconds)
      facade.animate(climbed)
      town.position.y = -climbed
      horizon.position.y = 30-climbed*.13
      dial.point(Math.min(1,rail/beat.duration))
      for (const sign of signs) sign.animate(rail)
    },
  }
}
