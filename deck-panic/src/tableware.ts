import * as THREE from 'three'
import { looks } from './cast/looks'
import { statue, type Stance } from './cast/statue'
import { assembled } from './pieces'
import type { Builder } from './render/builder'
import type { Beat } from './route'
import { ahead, calm, type View } from './stage'

// Pieces are drawn around their own origin, on the floor or table top, facing +Z.

const cream = 0xfff3dc
const gold = 0xffc338
const silver = 0xd3daf4
const red = 0xf5384f
const wood = 0x8a4a2a

export function cloche(b: Builder,radius: number): void {
  b.cylinder(0,.012,0,radius*1.18,radius*1.18,.024,silver,16)
  b.merged(()=>{
    b.cylinder(0,radius*.3,0,radius,radius*.9,radius*.52,silver,16)
    b.cylinder(0,radius*.68,0,radius*.9,radius*.52,radius*.26,silver,16)
    b.cylinder(0,radius*.86,0,radius*.52,.02,radius*.12,silver,16)
  })
  b.cylinder(0,radius*.99,0,radius*.1,radius*.13,radius*.16,gold,8)
}

export function bottle(b: Builder,color: number,label = cream): void {
  b.cylinder(0,.11,0,.042,.042,.22,color,9)
  b.cylinder(0,.25,0,.042,.016,.07,color,9)
  b.cylinder(0,.32,0,.016,.016,.09,color,7)
  b.box(0,.11,.038,.055,.1,.012,label)
}

export function candle(b: Builder,height = .16): void {
  b.cylinder(0,.012,0,.06,.05,.024,gold,10)
  b.cylinder(0,.02+height/2,0,.022,.022,height,cream,8)
  b.cylinder(0,.05+height,0,.018,.002,.06,0xffd05a,6,1)
}

export function plate(b: Builder,food: number): void {
  b.cylinder(0,.008,0,.15,.17,.016,cream,16)
  b.cylinder(0,.02,0,.1,.1,.01,0xe8dcf2,14)
  b.cylinder(0,.04,0,.05,.03,.04,food,7)
}

export function diningChair(b: Builder,color: number): void {
  b.box(0,.45,0,.46,.08,.44,color)
  b.at(0,.78,-.22,{pitch:-.1},()=>{
    b.prism([[-.22,-.3],[.22,-.3],[.24,.2],[.12,.34],[-.12,.34],[-.24,.2]],-.03,.06,color)
    b.prism([[-.14,-.2],[.14,-.2],[.15,.14],[.08,.22],[-.08,.22],[-.15,.14]],.031,.012,gold)
  })
  for (const x of [-.19,.19]) for (const z of [-.18,.18]) b.box(x,.21,z,.04,.42,.04,wood)
}

/** A table someone has set properly and nobody will get to enjoy. */
export function laidTable(b: Builder,radius: number,cloth: number,trim: number,seed: number): void {
  b.cylinder(0,.38,0,radius*1.06,radius*.96,.74,cloth,14)
  b.cylinder(0,.1,0,radius*1.09,radius*1.07,.07,trim,14)
  b.cylinder(0,.77,0,radius,radius,.035,cream,20)
  b.at(0,.79,0,{},()=>candle(b,.2))
  for (let i=0;i<3;i++) {
    const angle = seed+i*2.1
    b.at(Math.sin(angle)*radius*.6,.79,Math.cos(angle)*radius*.6,{},()=>{
      if ((i+seed)%2) cloche(b,.17)
      else plate(b,[red,0x57c07a,0xe2a45a][i])
    })
  }
  b.at(Math.sin(seed+1)*radius*.4,.79,Math.cos(seed+1)*radius*.4,{},()=>bottle(b,seed%2 ? 0x2f8a5c : 0xb5342f))
}

/** Kicked over for cover, with dinner still attached. Its top faces the player. */
export function flippedTable(b: Builder,top: number,rim: number,seed: number): void {
  b.at(0,.66,0,{pitch:Math.PI/2},()=>{
    b.cylinder(0,0,0,.76,.76,.07,rim,22)
    b.cylinder(0,.04,0,.69,.69,.02,top,22)
    for (let i=0;i<3;i++) {
      const angle = seed*1.7+i*2.2
      b.at(Math.sin(angle)*.38,.05,Math.cos(angle)*.36,{yaw:angle},()=>plate(b,[red,0x57c07a,gold][(i+seed)%3]))
    }
  })
  b.at(.1-(seed%2)*.3,.52,.09,{roll:.5+seed},()=>{
    b.box(0,0,0,.022,.24,.012,silver)
    b.box(0,.15,0,.05,.09,.012,silver)
  })
  b.at(0,.66,-.05,{pitch:Math.PI/2},()=>b.cylinder(0,-.34,0,.06,.05,.62,wood,9))
  for (const side of [-1,1]) b.at(side*.3,.2,-.66,{yaw:side*.5},()=>b.box(0,0,0,.5,.06,.07,wood))
  // The cloth caught on the top edge.
  b.prism([[-.52,.94],[-.3,.74],[-.16,.92],[.02,.68],[.2,.9],[.38,.8],[.56,.96],[.4,1.36],[0,1.48],[-.4,1.36]],.055,.03,seed%2 ? red : cream)
}

/** High-backed booth seat seen from behind. */
export function banquette(b: Builder,width: number,leather: number,trim: number): void {
  const w = width/2
  b.prism([[-w,0],[w,0],[w,.92],[w-.2,1.14],[-w+.2,1.14],[-w,.92]],-.1,.24,leather)
  b.prism([[-w+.08,.24],[w-.08,.24],[w-.08,.88],[w-.24,1.05],[-w+.24,1.05],[-w+.08,.88]],.141,.02,trim)
  b.prism([[-w+.13,.29],[w-.13,.29],[w-.13,.86],[w-.27,1],[-w+.27,1],[-w+.13,.86]],.15,.03,leather)
  const buttons = Math.round(width/.3)
  for (let row=0;row<2;row++) for (let i=0;i<buttons;i++) {
    const x = (i-(buttons-1)/2+(row%2)*.5)*.27
    if (Math.abs(x)<w-.24) b.at(x,.5+row*.27,.18,{pitch:Math.PI/2},()=>b.cylinder(0,0,0,.02,.02,.016,trim,7))
  }
  b.box(0,.08,.03,width+.06,.16,.3,0x3d2a5c)
  b.box(0,.42,-.42,width-.1,.14,.6,leather)
  for (const side of [-1,1]) b.at(side*(w-.14),1.13,.02,{},()=>{
    b.cylinder(0,.05,0,.05,.03,.1,trim,8)
    b.cylinder(0,.18,0,.1,.07,.14,0xffe9b0,10,.95)
  })
}

const flame: readonly (readonly [number,number])[] = [[-.05,0],[.05,0],[.15,.12],[.17,.28],[.1,.42],[.13,.6],[.02,.84],[-.04,.58],[-.12,.44],[-.17,.26],[-.14,.1]]
const offering: Stance = {
  expression:'shocked',feet:{spread:.2,forward:.06,height:0},
  pose:{chestPitch:-.1,chestYaw:.1,leftX:.3,leftY:-.26,leftZ:.16,rightX:-.12,rightY:.02,rightZ:.6,rightTwist:1,headPitch:-.08},
}
const flareSeconds = .8

/** Tableside service, lit at exactly the wrong moment. The pan reaches across the path. */
export class Flambe {
  private readonly at: number
  private readonly group = new THREE.Group()
  private readonly tongues: THREE.Object3D[]

  constructor(scene: THREE.Scene,at: number,view: View,side: number) {
    this.at = at
    const {x,z} = ahead(view,side*1.25,.7)
    this.group.position.set(x,0,z)
    this.group.rotation.y = view.yaw-side*Math.PI/2
    const cook = statue(looks.waiter,offering)
    const pan = assembled(b=>{
      b.cylinder(0,0,.16,.2,.25,.09,0x3d4a80,14)
      b.at(0,.01,-.2,{pitch:Math.PI/2},()=>b.cylinder(0,0,0,.025,.03,.5,wood,8))
    })
    pan.position.set(-.1,1.5,.78)
    this.tongues = [[0xff6a3a,1.5],[0xffa62b,1.05],[0xffe27a,.62]].map(([color,scale],i)=>{
      const tongue = assembled(b=>{
        for (const turn of [0,1.2]) b.at(0,0,0,{yaw:turn,scale},()=>b.prism(flame,-.03,.06,color,1))
      })
      tongue.position.set(-.1,1.54,.94+i*.01)
      return tongue
    })
    this.group.add(cook,pan,...this.tongues)
    this.group.userData.ghost = true
    scene.add(this.group)
  }

  animate(rail: number,seconds: number): void {
    const remaining = this.at-rail
    const flare = Math.max(0,1-Math.abs(remaining-.1)/flareSeconds)
    const flicker = calm.matches ? 0 : 1
    for (const [i,tongue] of this.tongues.entries()) {
      const wobble = Math.sin(seconds*(11+i*3)+i)*.12*flicker
      tongue.scale.set(.34+flare*.9+wobble*.3,.3+flare*1.05+wobble,.34+flare*.9)
      tongue.rotation.y = seconds*(1.4+i*.6)*flicker
    }
  }
}

export function flambes(scene: THREE.Scene,beat: Beat,view: (rail: number,seconds: number,out: View) => void): Flambe[] {
  return (beat.hazards ?? []).map((at,i)=>{
    const out: View = {x:0,y:0,z:0,yaw:0,pitch:0,roll:0,fov:50}
    view(at,0,out)
    return new Flambe(scene,at,out,i%2 ? -1 : 1)
  })
}
