import * as THREE from 'three'
import { joint } from './cast/figure'
import { looks } from './cast/looks'
import { Rig, type Pose } from './cast/rig'
import { prop } from './props'
import { Builder } from './render/builder'
import { InkMaterial, unshadowedLayer } from './render/ink'
import { magazine, type Shift } from './shift'

const shoulders = 1.44
const armScale = .8
const headings = ['Projected synergies','Adjusted EBITDA','Weekend plans','Strategic options','Coffee per share','The upside case']

const ready: Partial<Pose> = {
  rightX:-.27,rightY:-.12,rightZ:.46,rightGrip:.3,rightTwist:.1,rightWrist:.1,rightElbow:.3,
  leftX:.26,leftY:-.44,leftZ:.16,
}
const travelling: Partial<Pose> = {...ready,rightX:-.26,rightY:-.26,rightZ:.42}
const typing: Partial<Pose> = {
  rightX:-.1,rightY:-.1,rightZ:.5,rightTwist:.92,rightGrip:.34,rightWrist:-.12,rightElbow:.5,
  leftX:.1,leftY:-.1,leftZ:.5,leftTwist:.92,leftGrip:.34,leftWrist:-.12,leftElbow:.5,
}
const dialling: Partial<Pose> = {...typing,rightX:-.1,rightY:-.02,rightZ:.42,rightPoint:1,rightGrip:1,rightTwist:.8,leftX:.2,leftY:-.3}

const pageOffset = new THREE.Vector3(-.03,.04,.03)
const paper = '#fffdf2'
const ink = '#10132d'

/** The ThinkPad used to rebuild the deck behind cover. */
class Laptop {
  readonly root = new THREE.Group()
  private readonly lid = new THREE.Group()
  private readonly ctx: CanvasRenderingContext2D
  private readonly screen: THREE.CanvasTexture
  private drawn = ''

  constructor() {
    const base = new Builder()
    const shell = 0x23273a
    base.box(0,0,0,.38,.018,.25,shell)
    base.box(0,.0095,-.028,.345,.002,.125,0x14172a)
    for (let row=0;row<5;row++) {
      const keys = 13-Number(row===4)*5
      for (let key=0;key<keys;key++) {
        const wide = row===4 && key===3 ? 5.2 : 1
        const x = row===4 ? [-.152,-.126,-.1,-.01,.08,.106,.132,.156][key] : -.156+key*.026
        base.box(x,.0125,-.078+row*.025,.022*wide,.005,.02,0x3b4260)
      }
    }
    base.cylinder(-.012,.017,-.027,.0055,.0065,.008,0xf5384f,8)
    base.box(0,.0102,.085,.1,.002,.055,0x2d3350)
    for (const x of [-.034,0,.034]) base.box(x,.012,.051,.03,.004,.012,x ? 0x2d3350 : 0x4a5276)
    base.box(-.034,.0145,.0465,.028,.002,.0025,0xf5384f)
    base.box(.034,.0145,.0465,.028,.002,.0025,0xf5384f)
    base.finish(this.root)
    const lid = new Builder()
    lid.box(0,.12,-.006,.38,.245,.012,shell)
    lid.box(-.12,.05,-.0125,.07,.014,.002,0xc8d2e6)
    lid.box(-.153,.0645,-.0135,.004,.004,.002,0xf5384f,1)
    lid.finish(this.lid)
    const canvas = document.createElement('canvas')
    canvas.width = 640
    canvas.height = 400
    this.ctx = canvas.getContext('2d')!
    this.screen = new THREE.CanvasTexture(canvas)
    this.screen.colorSpace = THREE.SRGBColorSpace
    const picture = new THREE.Mesh(new THREE.PlaneGeometry(.352,.216),new InkMaterial({map:this.screen,glow:.8,group:.49}))
    picture.position.set(0,.122,.0012)
    this.lid.add(picture)
    this.lid.position.set(0,.008,-.122)
    this.root.add(this.lid)
  }

  animate(dt: number,shift: Shift): void {
    const shut = shift.ammo===magazine
    this.lid.rotation.x = THREE.MathUtils.damp(this.lid.rotation.x,shut ? Math.PI/2-.02 : -.24,shut ? 16 : 11,dt)
    if (!shut) this.paint(shift.ammo,Math.floor(shift.time*14))
  }

  private paint(page: number,stroke: number): void {
    const key = `${page}:${stroke}`
    if (key===this.drawn) return
    this.drawn = key
    const {ctx} = this
    ctx.fillStyle = '#d9e2f3'
    ctx.fillRect(0,0,640,400)
    ctx.fillStyle = '#c8452f'
    ctx.fillRect(0,0,640,38)
    ctx.fillStyle = '#fff'
    ctx.font = '22px Anton, sans-serif'
    ctx.fillText('ATLAS_FINAL_v7 (2).pptx',16,28)
    for (let i=0;i<magazine;i++) {
      const y = 48+i*58
      ctx.fillStyle = i<=page ? paper : '#b7c4de'
      ctx.fillRect(16,y,88,50)
      ctx.strokeStyle = i===page ? '#c8452f' : ink
      ctx.lineWidth = i===page ? 5 : 2
      ctx.strokeRect(16,y,88,50)
      if (i>page) continue
      ctx.fillStyle = '#3d72d8'
      ctx.fillRect(24,y+8,44,6)
      for (let k=0;k<4;k++) ctx.fillRect(26+k*16,y+42-(8+(i*7+k*5)%16),10,8+(i*7+k*5)%16)
    }
    ctx.fillStyle = paper
    ctx.fillRect(124,56,496,324)
    ctx.strokeStyle = ink
    ctx.lineWidth = 4
    ctx.strokeRect(124,56,496,324)
    ctx.fillStyle = ink
    ctx.font = '40px Anton, sans-serif'
    const heading = headings[page]
    ctx.fillText(heading.slice(0,1+(stroke*3)%(heading.length*2)),148,112)
    const colors = ['#3d72d8','#3d72d8','#2fc9b2','#f5384f']
    for (const [i,color] of colors.entries()) {
      const height = 60+130*Math.abs(Math.cos(i*4+stroke*.5))
      ctx.fillStyle = color
      ctx.fillRect(156+i*62,350-height,44,height)
      ctx.strokeRect(156+i*62,350-height,44,height)
    }
    for (const [i,color] of ['#ffc338','#f5384f','#2fc9b2'].entries()) {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.moveTo(518,250)
      ctx.arc(518,250,72,i*2.1+stroke*.35,i*2.1+2.1+stroke*.35)
      ctx.closePath()
      ctx.fill()
      ctx.stroke()
    }
    this.screen.needsUpdate = true
  }
}

const surfaces: Record<string,{ color: number; trim: number }> = {
  desk:{color:0x7f6aa8,trim:0xe6d3b4},case:{color:0xe8653a,trim:0xffa062},cart:{color:0xf3f0e2,trim:0xffc338},
  seat:{color:0x4a3252,trim:0xc9a24a},table:{color:0xf7f2e6,trim:0xd1495b},steel:{color:0xaeb8c8,trim:0xdfe7f2},
  ski:{color:0xe8453c,trim:0xfffdf2},board:{color:0x5a2f1e,trim:0xffc338},
}
const coverByBeat: Record<string,string> = {
  bullpen:'desk',corner:'desk',checkin:'case',walkway:'case',escalator:'case',chase:'cart',cabin:'seat',
  dining:'table',courses:'table',kitchen:'steel',lift:'ski',piste:'ski',pursuit:'ski',elevator:'case',penthouse:'board',helipad:'case',
}

/** First-person arms, the document in hand, and everything seen while ducking. */
export class Player {
  readonly root = new THREE.Group()
  private readonly rig = new Rig(looks.analyst)
  private readonly held = [prop('slide'),prop('memo'),prop('deck')]
  private readonly grip = new THREE.Group()
  private readonly laptop = new Laptop()
  private readonly slab = new THREE.Group()
  private wanted = ''
  private built = ''
  private flick = 0
  private age = 0

  constructor() {
    const {bones,root} = this.rig
    root.rotation.y = Math.PI
    root.position.set(0,-shoulders*armScale-.075,.1)
    root.scale.setScalar(armScale)
    bones[joint.head].scale.setScalar(.001)
    this.grip.add(...this.held)
    const thumb = new Builder()
    thumb.at(.1,-.1,.045,{roll:.75,pitch:-.12},()=>{
      thumb.merged(()=>{
        thumb.prism([[-.034,-.09],[.034,-.09],[.036,.02],[.02,.062],[-.018,.062],[-.036,.02]],-.02,.036,0xfaad79)
        thumb.prism([[-.018,.012],[.018,.012],[.014,.05],[-.014,.05]],.014,.006,0xffd9b8)
      })
    })
    this.grip.add(new THREE.Mesh(thumb.geometry(),new InkMaterial({group:.84})))
    this.laptop.root.position.set(0,-.5,-.45)
    this.root.add(root,this.grip,this.laptop.root,this.slab)
    this.root.traverse(node=>node.layers.set(unshadowedLayer))
  }

  /** Picks the cover that suits the location. */
  equip(beat: string): void { this.wanted = coverByBeat[beat] }

  private furnish(): void {
    this.built = this.wanted
    for (const old of [...this.slab.children]) {
      this.slab.remove(old)
      if (old instanceof THREE.Mesh) old.geometry.dispose()
    }
    const {color,trim} = surfaces[this.wanted]
    const b = new Builder()
    b.box(0,-.42,0,3.4,.8,.05,color)
    b.box(0,-.005,.01,3.46,.045,.11,trim)
    for (const x of [-1.2,-.4,.4,1.2]) b.box(x,-.36,.03,.6,.5,.012,trim)
    b.finish(this.slab).layers.set(unshadowedLayer)
  }

  fire(): void {
    this.flick = 1
    const {rig} = this
    rig.jolt('rightZ',2.6)
    rig.jolt('rightY',.9)
    rig.jolt('rightWrist',18)
  }

  animate(dt: number,shift: Shift,pointer: { x: number; y: number },halfWidth: number): void {
    const {rig} = this
    this.age += dt
    this.flick = Math.max(0,this.flick-dt*9)
    // Never while the player is behind it, or it would change before their eyes.
    if (this.wanted!==this.built && !shift.cover) this.furnish()
    const down = shift.cover>.3
    const moving = shift.pace>.05 || shift.intro<1
    const pose = down ? (shift.ammo===magazine ? dialling : typing) : moving && !shift.fighting ? travelling : ready
    rig.strike(pose,down ? 240 : 190,.62)
    const {goal} = rig
    if (down && shift.ammo<magazine) {
      const beat = this.age*21
      goal.rightY += Math.max(0,Math.sin(beat))*.02
      goal.leftY += Math.max(0,Math.sin(beat+2.4))*.02
      goal.rightX += Math.sin(beat*.31)*.028
      goal.leftX += Math.cos(beat*.37)*.028
      goal.rightGrip += Math.sin(beat*1.7)*.12
      goal.leftGrip += Math.sin(beat*1.9+1)*.12
    } else if (!down) {
      const bob = moving ? 1 : .25
      goal.rightX += pointer.x*-.07+Math.sin(this.age*7)*.012*bob
      goal.rightY += pointer.y*.045+Math.abs(Math.cos(this.age*7))*.016*bob
      goal.chestYaw = pointer.x*-.1
      goal.rightWrist += pointer.y*.3
    }
    rig.animate(dt)
    // Tall screens have room below the fight, so the hand sits lower and further in.
    const tall = Number(halfWidth<.6)*(1-shift.cover)
    this.root.position.set(-.07*tall,-.13*tall,0)
    // The page keeps facing the player while the hand moves it around.
    const knuckles = rig.bones[joint.gripR]
    this.root.updateWorldMatrix(true,true)
    this.root.worldToLocal(knuckles.getWorldPosition(this.grip.position))
    this.grip.position.add(pageOffset)
    this.grip.rotation.set(-.42-this.flick*1.1,-.3+pointer.x*.1,.08)
    this.grip.scale.setScalar(.31*(1-this.flick*.4))
    const holding = !down && shift.ammo>0 && this.flick<.55
    this.grip.visible = holding
    for (const [index,document] of this.held.entries()) document.visible = holding && index===shift.document
    this.laptop.root.visible = shift.cover>.02
    this.slab.visible = shift.cover>.02
    if (!shift.cover) return
    const hidden = 1-shift.cover
    this.laptop.root.position.y = -.17-hidden*.34
    this.laptop.root.rotation.x = .16
    this.slab.position.set(0,-.05-hidden*.75,-.72)
    this.laptop.animate(dt,shift)
  }
}
