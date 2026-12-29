import * as THREE from 'three'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { cloud, crest, dawn, tower } from './city'
import { fragile } from './furniture'
import { assembled } from './pieces'
import { unshadowedLayer } from './render/ink'
import { painted } from './render/paint'
import type { Lighting } from './render/renderer'
import type { Beat } from './route'
import { backdrop, Scenery } from './scenery'
import { brow, calm, follow, placePosts, stride, type Knot, type PlacedPost, type Stage, type View } from './stage'

const eye = 1.62
const fov = 60
const deckRadius = 15
const edge = 13.4
const pad = -9.4
/** Stairs from the boardroom floor. They come up through the rim of the deck, facing the pad. */
const stairs = {top:6.1,bottom:11.9,rise:3.4,half:1.65}
const steps = 17
/** The small landing at their foot, entered from the right. */
const foyer = {near:14.8,right:3.5}

const navy = 0x232f6e
const cream = 0xfff0dc
const white = 0xfbf4fb
const gold = 0xffc338
const red = 0xf5384f
const crimson = 0xcc3f5c
const teal = 0x24a79c
const wood = 0xb06a42
const lilac = 0x9a90dc
const steel = 0xb6bdea

const daybreak: Lighting = {
  sun:[.5,.46,-.6],sunColor:0xffcf9c,sunStrength:1.2,skyShade:0x9a96ee,groundShade:0x9c70c0,rim:0xffb06a,
  shafts:.1,bloom:.42,saturation:1.17,shadowReach:14,
}

const path: readonly Knot[] = [
  {at:0,x:foyer.right,z:(foyer.near+stairs.bottom)/2,yaw:Math.PI/2,stride},{at:1.2,x:.6,z:12.9,yaw:.95,pitch:.14},{at:2.1,x:0,z:11,yaw:.08,pitch:.24},
  {at:4.2,x:0,z:5.4,yaw:0,pitch:.1},{at:6.6,x:0,z:0,yaw:0,pitch:.045},{at:12.2,x:.2,z:-1.4,yaw:0,pitch:.045},
]

/** Height of the way up: the boardroom's floor, then the stairs, then the deck. */
function climb(z: number): number {
  return -stairs.rise*THREE.MathUtils.clamp((z-stairs.top)/(stairs.bottom-stairs.top),0,1)
}

/** The same for the player's eye, eased on to the first stair and off the last. */
function climbed(z: number): number {
  return stairs.rise/(stairs.bottom-stairs.top)*(brow(stairs.top-z,.9)-brow(stairs.bottom-z,.9))
}

/** Marquee letters over the pad. The ampersand has needed a bulb since March. */
function marquee(s: Scenery): void {
  const y = 7.1, z = -20.5
  const face = painted(1536,300,ctx=>{
    ctx.fillStyle = '#232f6e'
    ctx.fillRect(0,0,1536,300)
    ctx.font = '232px Anton, sans-serif'
    ctx.textAlign = 'center'
    for (const [dx,dy,color] of [[10,10,'#f5384f'],[0,0,'#ffe27a']] as const) {
      ctx.fillStyle = color
      ctx.fillText('BULL & BEAR',768+dx,238+dy,1380)
    }
  })
  s.panel(face,0,y,z,15,2.9,0,.74)
  s.box(0,y,z-.2,15.7,3.6,.3,crimson)
  s.box(0,y,z-.12,15.3,3.2,.2,gold)
  for (let i=0;i<34;i++) for (const side of [-1,1]) s.at(-7.6+i*.46,y+side*1.68,z+.02,{pitch:Math.PI/2},()=>s.cylinder(0,0,0,.09,.09,.12,0xfff0b4,8,1))
  for (const x of [-6.4,-2.2,2.2,6.4]) {
    s.box(x,2.8,z-.5,.26,5.6,.26,navy)
    s.at(x,3,z-1.3,{pitch:-.5},()=>s.box(0,0,0,.2,6.4,.2,navy))
  }
  for (const x of [-4.3,0,4.3]) for (const lean of [-1,1]) s.at(x,2.8,z-.5,{roll:lean*.66},()=>s.box(0,0,0,.12,5.4,.12,navy))
  s.at(0,y+2.7,z,{},()=>crest(s,1.15,navy,gold,.1))
}

/** Open to the sky, so that morning comes down the steps to meet the player. */
function stairwell(s: Scenery): void {
  const {top,bottom,rise,half} = stairs
  const {near,right} = foyer
  const run = (bottom-top)/steps, height = rise/steps, floor = -rise, parapet = 1
  s.box((right-half-.2)/2,floor-.05,(near+bottom)/2,right+half+.2,.1,near-bottom,0xd9c2e6)
  s.mat((right-half)/2+.1,floor+.01,(near+bottom)/2+.05,right+half-.6,1.7,crimson)
  for (let i=0;i<steps;i++) {
    const z = bottom-run*(i+.5), y = floor+height*(i+1)
    s.box(0,(y+floor-.6)/2,z,half*2,y-floor+.6,run,i%2 ? 0xcdb6e2 : 0xbfa8da)
    s.box(0,y+.008,z+.01,2.3,.02,run-.02,crimson)
    for (const x of [-1.2,1.2]) s.box(x,y+.012,z+.01,.1,.02,run-.02,gold)
  }
  // Walls round the foyer and up both sides of the steps, each with a gilt coping.
  const middle = (parapet+floor)/2, tall = parapet-floor, end = top-1.6
  for (const [x,z,width,depth] of [
    [-half-.1,(near+end)/2,.2,near-end],[half+.1,(bottom+end)/2,.2,bottom-end],
    [(right+half)/2+.1,bottom-.1,right-half,.2],[(right-half)/2,near+.1,right+half+.4,.2],
  ] as const) {
    s.box(x,middle,z,width,tall,depth,lilac)
    s.box(x,parapet+.05,z,width+.14,.1,depth+.14,gold)
  }
  const slope = Math.atan2(rise,bottom-top), along = Math.hypot(rise,bottom-top)
  for (const side of [-1,1]) s.at(side*(half-.08),floor+rise/2+.92,(top+bottom)/2,{pitch:slope},()=>s.box(0,0,0,.08,.08,along,gold))
  s.box(-half+.03,floor+1.95,(near+bottom)/2,.06,.86,2.5,navy)
  s.sign('ROOF ↗ NO JUMPING TO CONCLUSIONS',-half+.07,floor+1.95,(near+bottom)/2,2.4,.7,navy,gold,Math.PI/2,.8)
  for (const z of [bottom+.4,near-.4]) s.box(-half+.06,floor+2.9,z,.1,.34,.14,0xffe7a8,1)
}

function roofDeck(s: Scenery): void {
  s.cylinder(0,-.5,pad,deckRadius,deckRadius+.5,1,lilac,40)
  s.cylinder(0,-3,pad,deckRadius+.5,deckRadius-1,4,navy,40)
  for (const [i,[radius,color]] of ([[7.4,gold],[7.1,0x7f76cc],[5.6,cream],[5.35,0x7f76cc]] as const).entries()) s.cylinder(0,.006*(i+1),pad,radius,radius,.02,color,40)
  s.merged(()=>{
    for (const x of [-1.9,1.9]) s.mat(x,.045,pad,1.05,5.6,cream)
    s.mat(0,.045,pad,3,1.05,cream)
  })
  // Red carpet up to the pad, because someone important insisted.
  s.mat(0,.05,.6,3.1,9.4,crimson)
  for (const x of [-1.6,1.6]) s.mat(x,.054,.6,.12,9.4,gold)
  // Short rails either side of the stairs, which come up where the full ones would stand.
  for (const side of [-1,1]) s.at(side*2.52,0,3.78,{yaw:side*.19},()=>{
    s.box(0,.5,0,1.36,.06,.08,gold)
    s.box(0,.95,0,1.36,.08,.1,gold)
  })
  for (let i=2;i<39;i++) {
    const angle = i/40*Math.PI*2
    s.at(Math.sin(angle)*edge,0,pad+Math.cos(angle)*edge,{yaw:angle},()=>{
      s.box(0,.5,0,2.14,.06,.08,gold)
      s.box(0,.95,0,2.14,.08,.1,gold)
      s.box(1.06,.5,0,.09,1,.09,navy)
      if (i%4===0) { s.cylinder(0,.12,-.6,.14,.16,.22,navy,10); s.cylinder(0,.27,-.6,.11,.08,.1,i%8 ? red : 0x7dffb0,10,1) }
    })
  }
}

/** Rainwater, officially. It is also a fund. */
function waterTower(s: Scenery): void {
  s.at(-9.6,0,-13.6,{},()=>{
    for (const x of [-1.1,1.1]) for (const z of [-1.1,1.1]) s.box(x,1.6,z,.2,3.2,.2,navy)
    for (const lean of [-1,1]) s.at(0,1.6,1.1,{roll:lean*.7},()=>s.box(0,0,0,.1,3.6,.1,navy))
    s.box(0,3.24,0,3,.16,3,navy)
    s.cylinder(0,4.9,0,1.75,1.65,3.2,wood,18)
    for (const y of [3.7,4.6,5.5,6.3]) s.cylinder(0,y,0,1.79,1.78,.1,navy,18)
    s.cylinder(0,7.2,0,1.95,.06,1.4,crimson,18)
    s.box(-1.9,4,.9,.08,6.4,.4,steel)
  })
  s.sign('LIQUID ASSETS',-9.2,5.05,-11.78,2.5,.5,cream,navy,.12,.3)
}

function helicopter(): { group: THREE.Group; rotors: THREE.Object3D[] } {
  const group = assembled(b=>{
    b.merged(()=>{
      b.at(0,1.7,.4,{pitch:Math.PI/2},()=>{
        b.cylinder(0,0,0,1.06,1.06,2.2,red,16)
        b.cylinder(0,1.7,0,1.06,.5,1.2,red,16)
        b.cylinder(0,-1.6,0,.6,1.06,1,red,16)
      })
      b.at(0,2.1,-3.2,{pitch:Math.PI/2-.06},()=>b.cylinder(0,0,0,.18,.5,3.8,red,12))
    })
    b.at(0,1.96,1.85,{pitch:.34},()=>b.box(0,0,0,1.5,.8,1.1,0x9fe0ff,.25))
    b.box(0,1.5,.4,2.16,.26,2.4,cream)
    for (const side of [-1,1]) {
      b.box(side*1.05,2.04,.5,.06,.7,1.5,0x9fe0ff,.25)
      b.box(side*.95,.12,.4,.14,.12,3.6,navy)
      for (const z of [-.6,1.4]) b.at(side*.84,.6,z,{roll:side*.24},()=>b.box(0,0,0,.1,1,.1,navy))
    }
    b.prism([[-.05,2],[.05,2],[.05,3.5],[-.05,3.5]],-5.4,.8,gold)
    b.box(0,2.2,-4.7,1.7,.08,.5,gold)
    b.cylinder(0,2.94,.3,.34,.24,.5,navy,12)
    b.cylinder(0,3.3,.3,.09,.09,.4,steel,8)
  })
  const main = assembled(b=>{
    for (const yaw of [0,Math.PI/2]) b.at(0,0,0,{yaw},()=>b.box(0,0,0,8.4,.05,.3,navy))
    b.cylinder(0,.05,0,.22,.16,.18,gold,10)
  })
  main.position.set(0,3.5,.3)
  const tail = assembled(b=>{ for (const roll of [0,Math.PI/2]) b.at(0,0,0,{roll},()=>b.box(0,0,0,1.6,.18,.04,navy)) })
  tail.position.set(.24,2.9,-5)
  tail.rotation.y = Math.PI/2
  group.add(main,tail)
  return {group,rotors:[main,tail]}
}

/** Champagne for the signing, and shelter until then. */
function crates(s: Scenery,post: PlacedPost,serial: number): void {
  s.at(post.x+Math.sin(post.yaw)*.62,0,post.z+Math.cos(post.yaw)*.62,{yaw:post.yaw},()=>{
    for (const [x,y,yaw,color] of [[-.46,.27,.06,wood],[.46,.27,-.05,0xc98250],[0,.81,.09,wood]] as const) s.at(x,y,0,{yaw},()=>{
      s.box(0,0,0,.88,.52,.66,color)
      for (const dy of [-.18,.02,.2]) s.box(0,dy,.335,.88,.05,.02,0x7a4428)
      for (const dx of [-.4,.4]) s.box(dx,0,.34,.08,.52,.03,0x7a4428)
      s.at(0,0,.35,{},()=>crest(s,.15,color,navy,.04))
    })
    for (let i=0;i<5;i++) s.at(-.3+i*.15,1.08,(i%2)*.16-.08,{},()=>{
      s.cylinder(0,.1,0,.05,.045,.2,serial ? 0x2f8a5c : teal,8)
      s.cylinder(0,.24,0,.045,.018,.1,serial ? 0x2f8a5c : teal,8)
      s.cylinder(0,.32,0,.026,.026,.09,gold,8)
    })
    s.at(side(serial)*.94,.36,.2,{yaw:.4},()=>{ s.cylinder(0,0,0,.26,.2,.44,steel,12); s.cylinder(0,.2,0,.27,.27,.05,gold,12) })
  })
}

function side(serial: number): number { return serial%2 ? 1 : -1 }

/** Draft forty-seven, printed, as requested, in full. */
function signingTable(s: Scenery): void {
  s.at(4.4,0,-3.2,{yaw:-.6},()=>{
    s.box(0,.82,0,2.4,.1,1.1,cream)
    s.box(0,.42,.5,2.4,.78,.04,crimson)
    s.box(0,.1,.53,2.4,.08,.03,gold)
    for (let i=0;i<13;i++) s.at(-.5+((i*7)%5-2)*.02,.93+i*.11,0,{yaw:((i*13)%7-3)*.05},()=>s.box(0,0,0,.62,.1,.8,i%4===3 ? 0xffd9dc : white))
    s.at(.62,.98,.1,{yaw:.3},()=>{ s.box(0,0,0,.5,.03,.66,white); s.box(.05,.03,.1,.04,.03,.4,navy) })
  })
}

const pleading: Stance = {expression:'worried',pose:{chestPitch:.1,leftX:.24,leftY:.06,leftZ:.42,rightX:-.24,rightY:.06,rightZ:.42,leftGrip:0,rightGrip:0}}
const holdingHat: Stance = {expression:'shocked',pose:{chestPitch:-.12,chestRoll:.14,rightX:-.14,rightY:.4,rightZ:.06,leftX:.44,leftY:.04,leftZ:-.1,leftGrip:0}}
const penReady: Stance = {expression:'smug',feet:{spread:.13,forward:.4,height:0},pose:{hipY:-.38,rightX:-.3,rightY:.3,rightZ:.3,rightPoint:1,leftX:.24,leftY:-.36,leftZ:.24}}

function track(rail: number,seconds: number,out: View): void {
  follow(path,rail,eye,fov,out)
  out.y += climbed(out.z)
  if (calm.matches) return
  out.x += Math.sin(seconds*1.7)*.012
  out.y += Math.sin(seconds*2.9)*.008
  out.roll += Math.sin(seconds*1.1)*.007
}

export function helipad(scene: THREE.Scene,beat: Beat): Stage {
  const posts = placePosts(beat,track,()=>0)
  const s = new Scenery(scene)
  roofDeck(s)
  stairwell(s)
  marquee(s)
  waterTower(s)
  signingTable(s)
  let serial = 0
  for (const post of posts[0]) if (post.stance==='desk') crates(s,post,serial++)
  // Stair head behind the player, and the plant that keeps the drinks cold.
  s.box(6.2,1.5,2.6,3.4,3,3,lilac)
  s.box(6.2,3.06,2.6,3.6,.16,3.2,navy)
  for (const [x,z] of [[-7.4,-4],[8.6,-6.6]]) s.at(x,0,z,{yaw:x},()=>{
    s.box(0,.7,0,2,1.4,1.5,steel)
    for (let i=0;i<5;i++) s.box(0,.3+i*.2,.76,1.7,.07,.03,navy)
    s.cylinder(0,1.46,0,.6,.6,.12,navy,16)
  })
  for (const [look,stance,x,z,yaw] of [
    [looks.oliver,holdingHat,-5.6,-2.4,.9],[looks.waiter,holdingHat,-6.8,-8.8,1.4],[looks.director,pleading,5.6,-1.6,-2],[looks.traveller,pleading,-3.6,-15.6,.3],
  ] as const) {
    const guest = statue(look,stance)
    guest.position.set(x,0,z)
    guest.rotation.y = yaw
    scene.add(guest)
  }
  for (const [x,z,kind] of [[-4.6,-.8,'bottles'],[2.9,-1.9,'trophy'],[-5.4,-5.8,'suitcase'],[5.4,-7.6,'suitcase']] as const) fragile(scene,kind,x,0,z,x)
  s.dress()

  const machine = helicopter()
  machine.group.position.set(7.2,.05,-13.6)
  machine.group.rotation.y = -.75
  machine.group.traverse(node=>{ node.userData.ghost = true })
  const pilot = statue(looks.ceo,penReady)
  pilot.position.set(.55,1.1,.7)
  pilot.rotation.y = .9
  machine.group.add(pilot)
  scene.add(machine.group)

  // Sock on its pole, streaming with the rotor wash.
  const sock = assembled(b=>{ for (let i=0;i<5;i++) b.at(.3+i*.42,-i*i*.012,0,{roll:Math.PI/2+.06*i},()=>b.cylinder(0,0,0,.2-i*.022,.22-i*.022,.42,i%2 ? cream : red,10)) })
  sock.position.set(-6.2,4.2,-17)
  const pole = assembled(b=>{ b.cylinder(0,2.2,0,.05,.05,4.4,navy,8) })
  pole.position.set(-6.2,0,-17)
  scene.add(sock,pole)

  const picture = dawn()
  backdrop(scene,picture,460,202,{x:4,y:24,z:-190})
  for (const side of [-1,1]) backdrop(scene,picture,460,202,{x:side*226,y:24,z:-20,yaw:-side*Math.PI/2})
  const b = new Scenery(scene)
  for (let i=0;i<30;i++) {
    const seed = (i*61+17)%100, flank = i%2 ? 1 : -1, reach = ((i*37)%100)/100
    tower(b,flank*(24+reach*64),-70,-34-((i*53)%100)*1.1,9+(seed%4)*2.4,56+seed*.24+reach*34,seed,[0x8d6fc8,0xa878c4,0x7560b8,0xc286b8][i%4])
  }
  for (let i=0;i<15;i++) cloud(b,((i*47)%100-50)*1.5,-13+((i*29)%10)*.8,-30-((i*31)%100)*.9,1.9+(i%3)*.8)
  b.finish(scene).layers.set(unshadowedLayer)
  scene.background = new THREE.Color(0x3548b8)
  scene.fog = new THREE.Fog(0xf0a0b4,46,240)
  return {
    lighting:daybreak,view:track,wind:new THREE.Vector3(-3.4,.5,1.6),
    floor:(x,z)=>z>stairs.top && Math.abs(x)<foyer.right+.2 ? climb(z) : Math.hypot(x,z-pad)<deckRadius ? 0 : -60,
    place(encounter,post,_seconds,spot): void { Object.assign(spot,posts[encounter][post]) },
    animate(_rail,seconds): void {
      const spin = calm.matches ? 0 : seconds
      machine.rotors[0].rotation.y = spin*13
      machine.rotors[1].rotation.x = spin*19
      sock.rotation.set(Math.sin(spin*6)*.08,2.7+Math.sin(spin*1.3)*.16,Math.sin(spin*4.1)*.05)
    },
  }
}
