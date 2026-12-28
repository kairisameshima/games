import * as THREE from 'three'
import { InkMaterial } from '../render/ink'
import type { Hairstyle, Look } from './looks'
import { atlas, blank, chin, expressionOffset, faceCentre, faceProjection, faceUnit, jacketProjection, type Expression } from './paint'
import { Sculptor, type Ring } from './sculpt'

export const joint = {
  hips:0,chest:1,head:2,
  armL:3,foreL:4,handL:5,indexL:6,gripL:7,
  armR:8,foreR:9,handR:10,indexR:11,gripR:12,
  thighL:13,shinL:14,footL:15,
  thighR:16,shinR:17,footR:18,
} as const

const parents = [-1,0,1, 1,3,4,5,5, 1,8,9,10,10, 0,13,14, 0,16,17]

export const reach = { upper:.29, lower:.26, thigh:.4, shin:.41 }
const chinHeight = 1.5
const shoulderHeight = 1.44
const shoe = 0x17152b

const builds = {
  lean:{shoulder:.208,waist:.142,chest:.196,hip:.172,belly:.11,back:.11},
  square:{shoulder:.246,waist:.164,chest:.232,hip:.18,belly:.122,back:.122},
  broad:{shoulder:.272,waist:.226,chest:.262,hip:.222,belly:.2,back:.14},
}

function restingArm(x: number): [number,number,number][] {
  return [[x,shoulderHeight,0],[x,shoulderHeight-reach.upper,0],[x,shoulderHeight-reach.upper-reach.lower,0],[x,.8,.03],[x,.8,-.008]]
}

function restingLeg(x: number): [number,number,number][] {
  return [[x,.9,0],[x,.9-reach.thigh,0],[x,.9-reach.thigh-reach.shin,0]]
}

function rest(look: Look): THREE.Vector3[] {
  const {shoulder} = builds[look.build]
  return [[0,.95,0],[0,1.1,0],[0,chinHeight,0],...restingArm(shoulder),...restingArm(-shoulder),...restingLeg(.1),...restingLeg(-.1)].map(([x,y,z])=>new THREE.Vector3(x,y,z))
}

type Stroke = readonly [u: number,v: number] | readonly [controlU: number,controlV: number,u: number,v: number]

/** Portrait-art coordinates to head coordinates, sampling any curves. */
function outline(strokes: readonly Stroke[]): [number,number][] {
  const points: [number,number][] = []
  let u = 0, v = 0
  for (const stroke of strokes) {
    const [endU,endV] = stroke.length===2 ? stroke : [stroke[2],stroke[3]]
    if (stroke.length===4) {
      for (let i=1;i<5;i++) {
        const t = i/5
        points.push([(1-t)**2*u+2*t*(1-t)*stroke[0]+t*t*endU,(1-t)**2*v+2*t*(1-t)*stroke[1]+t*t*endV])
      }
    }
    points.push([endU,endV])
    u = endU
    v = endV
  }
  const area = points.reduce((sum,[ax,ay],i)=>{
    const [bx,by] = points[(i+1)%points.length]
    return sum+ax*by-bx*ay
  },0)
  // The art's v axis points down, so a positive area here turns clockwise in 3D.
  if (area>0) points.reverse()
  return points.map(([pu,pv])=>[(pu-faceCentre)*faceUnit,chinHeight+(chin-pv)*faceUnit])
}

const styles: Record<Hairstyle,{ front: Stroke[]; shine: Stroke[][]; length: number; fullness: number }> = {
  part:{
    front:[[54,116],[38,75],[50,77],[43,57],[59,61],[86,2,160,34],[171,26],[169,40],[202,50,177,122],[160,105],[152,65],[111,79],[66,80],[64,111]],
    shine:[[[53,65],[95,32],[138,33],[90,48],[130,43],[66,66]],[[164,48],[177,65],[170,81]]],length:.09,fullness:1,
  },
  bob:{
    front:[[36,182],[5,40,82,28],[163,-5,190,77],[204,185],[154,204],[145,154],[171,105],[143,65],[95,104],[58,116],[87,174],[73,200]],
    shine:[[[33,125],[33,47,80,36],[121,29],[76,50]],[[45,109],[58,72],[131,36],[86,79]],[[161,49],[182,78],[194,169],[173,93]]],length:-.07,fullness:1.12,
  },
  curls:{front:[[54,116],[37,87],[62,46],[111,30],[160,42],[186,84],[170,118],[158,83],[140,71],[106,76],[67,69]],shine:[],length:.12,fullness:1.05},
  silver:{
    front:[[52,115],[31,57],[49,61],[43,43],[72,37],[111,13],[175,29],[190,56],[171,116],[161,66],[131,55],[82,73],[63,69]],
    shine:[[[45,62],[95,45],[140,41],[82,61],[58,62],[53,86]],[[171,53],[182,62],[172,90]]],length:.09,fullness:1.02,
  },
  tousled:{
    front:[[52,115],[32,68],[45,71],[32,36],[62,42],[59,18],[93,31],[112,10],[162,29],[184,24],[177,49],[193,54],[172,112],[161,76],[129,57],[109,80],[101,66],[62,87]],
    shine:[[[51,49],[78,56],[71,37],[101,44],[116,23],[151,38],[114,39],[86,64]]],length:.09,fullness:1,
  },
  bun:{front:[[50,120],[40,76],[62,36],[111,20],[160,36],[182,76],[172,120],[162,86],[128,62],[111,74],[92,60],[60,86]],shine:[[[56,70],[84,38],[118,32],[80,54]]],length:.08,fullness:1.02},
  crop:{front:[[52,112],[46,70],[60,38],[100,20],[140,22],[170,44],[176,74],[170,112],[160,84],[150,64],[110,58],[70,64],[62,86]],shine:[[[62,56],[88,32],[130,30],[84,46]]],length:.09,fullness:1},
}

const curlClusters = [
  [0,.43,.05,.085],[.085,.42,.03,.08],[-.085,.42,.03,.08],[.15,.36,.0,.078],[-.15,.36,.0,.078],[.06,.4,.12,.066],[-.06,.4,.12,.066],[.13,.36,.09,.062],[-.13,.36,.09,.062],
  [.175,.27,-.02,.07],[-.175,.27,-.02,.07],[.1,.42,-.08,.085],[-.1,.42,-.08,.085],[0,.45,-.05,.085],[.13,.32,-.12,.085],[-.13,.32,-.12,.085],[0,.36,-.15,.09],[.07,.24,-.16,.085],[-.07,.24,-.16,.085],
] as const

function hair(s: Sculptor,look: Look): void {
  const {front,shine,length,fullness} = styles[look.hair]
  const y = chinHeight
  s.begin(look.hairColor)
  s.extrude(outline(front),[{z:.168,scale:1},{z:.09,scale:1.03},{z:-.03,scale:1},{z:-.13,scale:.84,drop:.012}],joint.head)
  s.loft([[length,.115,.12,0],[Math.max(length+.05,.17),.16,.165,.02],[.28,.17,.178,.05],[.36,.154,.166,.1],[.425,.09,.11,.08]].map(([height,width,depth,nose])=>(
    {y:y+height,width:width*fullness,front:nose,back:depth*fullness,bone:joint.head}
  )),10)
  if (look.hair==='curls') for (const [bx,by,bz,radius] of curlClusters) s.ball(bx,y+by,bz,radius,joint.head)
  if (look.hair==='bun') s.ball(0,y+.47,-.07,.085,joint.head)
  s.recolor(look.hairLight)
  for (const strokes of shine) s.plate(outline(strokes).map(([px,py])=>[px,py,.171]),joint.head)
}

function headgear(s: Sculptor,look: Look): void {
  const y = chinHeight
  const bone = joint.head
  if (look.outfit==='chef') {
    s.begin(0xfffdf5).loft([{y:y+.345,width:.16,front:.165,back:.155,bone},{y:y+.43,width:.155,front:.158,back:.15,bone},{y:y+.44,width:.185,front:.19,back:.185,bone},{y:y+.56,width:.215,front:.21,back:.21,bone},{y:y+.61,width:.15,front:.15,back:.15,bone}],12)
  }
  if (look.outfit==='vest' || look.outfit==='parka') {
    const lens = look.outfit==='vest' ? 0xffa62b : 0x54e5d0
    s.begin(0x23264a).loft([{y:y+.285,width:.176,front:.176,back:.18,bone},{y:y+.315,width:.178,front:.18,back:.18,bone}],12)
    s.begin(lens).loft([{y:y+.262,width:.118,front:.198,back:-.1,bone},{y:y+.3,width:.13,front:.206,back:-.1,bone},{y:y+.338,width:.112,front:.194,back:-.1,bone}],8,{squareness:4})
  }
  if (look.outfit==='shirt') {
    s.begin(0x2fd8a4).loft([{y:y+.33,width:.182,front:.188,back:.186,bone},{y:y+.425,width:.15,front:.15,back:.16,bone},{y:y+.49,width:.06,front:.06,back:.06,bone}],10)
    s.plate([[-.12,y+.345,.17],[.12,y+.345,.17],[.09,y+.335,.31],[-.09,y+.335,.31]],bone)
    s.plate([[-.09,y+.33,.31],[.09,y+.33,.31],[.12,y+.325,.17],[-.12,y+.325,.17]],bone)
  }
}

function headShape(s: Sculptor,look: Look): void {
  const {skin,shade} = look
  const y = chinHeight
  const bone = joint.head
  s.begin(shade).loft([{y:y-.07,width:.062,front:.062,back:.066,bone:joint.chest},{y:y+.05,width:.06,front:.075,back:.07,bone}],8)
  s.begin(skin).loft([
    {y,width:.044,front:.128,back:.03,bone},{y:y+.042,width:.088,front:.144,back:.07,bone},{y:y+.094,width:.14,front:.152,back:.11,bone},
    {y:y+.172,width:.156,front:.153,back:.145,bone},{y:y+.25,width:.161,front:.15,back:.155,bone},{y:y+.315,width:.156,front:.143,back:.155,bone},
    {y:y+.367,width:.126,front:.116,back:.13,bone},{y:y+.393,width:.06,front:.06,back:.07,bone},
  ],10,{squareness:2.9,projection:{...faceProjection,bottom:faceProjection.bottom+y,top:faceProjection.top+y}})
  const tip = [0,y+.136,.207] as const, bridge = [0,y+.222,.149] as const
  const left = [.036,y+.124,.15] as const, right = [-.036,y+.124,.15] as const
  s.plate([tip,left,bridge],bone)
  s.recolor(shade)
  s.plate([tip,bridge,right],bone)
  s.plate([tip,right,left],bone)
  for (const m of [1,-1]) {
    s.begin(skin).loft([
      {x:m*.168,y:y+.132,width:.016,front:.012,bone},{x:m*.174,y:y+.158,width:.026,front:.024,bone},
      {x:m*.18,y:y+.205,width:.028,front:.03,bone},{x:m*.176,y:y+.232,width:.016,front:.016,bone},
    ],6)
  }
}

function hand(s: Sculptor,look: Look,m: number,x: number): void {
  const bone = m>0 ? joint.handL : joint.handR
  const grip = m>0 ? joint.gripL : joint.gripR
  const index = m>0 ? joint.indexL : joint.indexR
  s.begin(look.skin)
  s.loft([{x,y:.792,width:.024,front:.05,back:.046,bone},{x,y:.845,width:.029,front:.052,back:.047,bone},{x,y:.9,width:.024,front:.036,back:.036,bone}],8,{squareness:3.4})
  s.loft([{x:x-m*.004,y:.71,z:-.012,width:.019,front:.024,back:.032,bone:grip},{x,y:.76,z:-.01,width:.023,front:.026,back:.036,bone:grip},{x,y:.81,z:-.01,width:.024,front:.028,back:.036,bone:grip}],8,{squareness:3.6})
  s.loft([{x:x-m*.004,y:.695,z:.034,width:.014,front:.014,bone:index},{x,y:.81,z:.034,width:.019,front:.018,bone:index}],6)
  s.loft([{x:x-m*.012,y:.772,z:.072,width:.015,front:.015,bone},{x,y:.82,z:.056,width:.018,front:.02,bone},{x,y:.862,z:.034,width:.018,front:.02,bone}],6)
}

/** One ring of a sleeve. */
function cuff(x: number,bulk: number,y: number,width: number,front: number,bone: number,blend?: Ring['blend']): Ring {
  return {x,y,width:width*bulk,front:front*bulk,bone,blend}
}

function body(s: Sculptor,look: Look): void {
  const b = builds[look.build]
  const {suit,dark} = look
  const legs = look.outfit==='chef' ? '#3b4a70' : look.outfit==='shirt' ? '#4d6796' : look.outfit==='vest' ? '#c7b48c' : dark
  const sleeve = look.outfit==='vest' ? '#eaf2ff' : look.outfit==='waiter' ? '#fdfbf2' : suit
  const {hips,chest} = joint
  s.begin(suit).loft([
    {y:.8,width:b.hip+.012,front:b.belly+.012,back:b.back+.008,bone:hips},{y:.95,width:b.hip,front:b.belly+.01,back:b.back+.012,bone:hips},
    {y:1.09,width:b.waist,front:b.belly,back:b.back-.008,bone:hips,blend:[chest,.5]},{y:1.23,width:(b.waist+b.chest)/2+.012,front:b.belly+.014,back:b.back,bone:chest},
    {y:1.355,width:b.chest+.006,front:Math.max(.145,b.belly-.03),back:b.back+.01,bone:chest},{y:1.44,width:b.shoulder+.006,front:.125,back:.122,bone:chest},
    {y:1.488,width:b.shoulder*.68,front:.094,back:.108,bone:chest},{y:1.535,width:.088,front:.074,back:.088,z:-.004,bone:chest},
  ],12,{squareness:3,projection:jacketProjection})
  for (const m of [1,-1]) {
    const x = m*b.shoulder
    const arm = m>0 ? joint.armL : joint.armR
    const fore = m>0 ? joint.foreL : joint.foreR
    const thigh = m>0 ? joint.thighL : joint.thighR
    const shin = m>0 ? joint.shinL : joint.shinR
    const foot = m>0 ? joint.footL : joint.footR
    const bulk = look.build==='broad' ? 1.14 : look.build==='lean' ? .9 : 1
    s.begin(sleeve).loft([
      cuff(x,bulk,.925,.05,.054,fore),cuff(x,bulk,1.03,.052,.058,fore),cuff(x,bulk,1.12,.057,.062,fore,[arm,.35]),cuff(x,bulk,1.18,.059,.064,arm,[fore,.35]),
      cuff(x,bulk,1.29,.064,.069,arm),cuff(x,bulk,1.395,.079,.084,arm),cuff(x-m*.006,bulk,1.458,.074,.08,arm),cuff(x-m*.022,bulk,1.492,.036,.046,arm),
    ],8)
    s.begin(0xfffdf5).loft([cuff(x,bulk,.893,.042,.045,fore),cuff(x,bulk,.93,.042,.045,fore)],8)
    hand(s,look,m,x)
    const leg = m*.1
    s.begin(legs).loft([
      {x:leg,y:.07,width:.066,front:.078,back:.068,bone:shin},{x:leg,y:.3,width:.061,front:.067,back:.072,bone:shin},{x:leg,y:.46,width:.067,front:.073,back:.071,bone:shin,blend:[thigh,.4]},
      {x:leg,y:.54,width:.071,front:.078,back:.073,bone:thigh,blend:[shin,.4]},{x:leg,y:.72,width:.083,front:.09,back:.09,bone:thigh},{x:leg*.92,y:.9,width:b.hip*.46,front:.094,back:.1,bone:thigh,blend:[hips,.35]},
    ],8)
    s.begin(shoe).loft([
      {x:leg,y:0,width:.05,front:.175,back:.078,bone:foot},{x:leg,y:.036,width:.053,front:.178,back:.082,bone:foot},{x:leg,y:.074,width:.049,front:.118,back:.076,bone:foot},{x:leg,y:.115,width:.04,front:.05,back:.056,bone:foot},
    ],8,{squareness:2.4})
  }
}

interface Tailoring { geometry: THREE.BufferGeometry; map: THREE.Texture }
const wardrobe = new Map<string,Tailoring>()

function tailored(look: Look): Tailoring {
  const key = JSON.stringify(look)
  let made = wardrobe.get(key)
  if (!made) {
    const sculptor = new Sculptor(blank)
    body(sculptor,look)
    headShape(sculptor,look)
    hair(sculptor,look)
    headgear(sculptor,look)
    made = {geometry:sculptor.geometry(),map:atlas(look)}
    wardrobe.set(key,made)
  }
  return made
}

/** A posable person. The root sits between the feet and faces +Z. */
export class Figure {
  readonly root = new THREE.Group()
  readonly bones: THREE.Bone[]
  readonly material: InkMaterial
  readonly look: Look
  readonly shoulder: number
  private readonly face = { value: new THREE.Vector2() }
  readonly skin: THREE.SkinnedMesh
  private shown?: Expression

  constructor(look: Look) {
    this.look = look
    this.shoulder = builds[look.build].shoulder
    const {geometry,map} = tailored(look)
    const places = rest(look)
    this.bones = places.map((place,index)=>{
      const bone = new THREE.Bone()
      bone.position.copy(place)
      if (parents[index]>=0) bone.position.sub(places[parents[index]])
      return bone
    })
    this.bones.forEach((bone,index)=>{ if (parents[index]>=0) this.bones[parents[index]].add(bone) })
    const inverses = places.map(place=>new THREE.Matrix4().makeTranslation(-place.x,-place.y,-place.z))
    this.material = new InkMaterial({
      map,group:.5+Math.random()*.28,dissolves:true,uniforms:{uFace:this.face},
      deform:{declare:'uniform vec2 uFace;',apply:'if (uv.x > 1.5) vUv = uv - vec2(2., 0.) + uFace;'},
    })
    this.skin = new THREE.SkinnedMesh(geometry,this.material)
    this.skin.frustumCulled = false
    this.root.add(this.bones[0],this.skin)
    this.skin.bind(new THREE.Skeleton(this.bones,inverses),new THREE.Matrix4())
    this.express('focus')
  }

  express(expression: Expression): void {
    if (expression===this.shown) return
    this.shown = expression
    expressionOffset(expression,this.face.value)
  }

  /** Geometry and atlas stay in the wardrobe for the next banker in this outfit. */
  dispose(): void {
    this.skin.skeleton.dispose()
    THREE.Material.prototype.dispose.call(this.material)
  }
}
