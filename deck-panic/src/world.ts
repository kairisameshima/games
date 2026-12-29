import * as THREE from 'three'
import { Banker } from './cast/banker'
import { casting } from './cast/looks'
import { Cinema } from './cinema'
import { Debris } from './paper'
import { Player } from './player'
import { ammunition, prop, type PropName } from './props'
import { actorGroup, InkMaterial, veil, type VeilMaterial } from './render/ink'
import { InkRenderer, restingEffects } from './render/renderer'
import type { Beat } from './route'
import type { Enemy, Flight, Shift, ShiftEvent, Struck } from './shift'
import type { Panel } from './story'
import { ahead, calm, spread, type Cue, type SetPiece, type Spot, type StageBuilder, type View } from './stage'
import { Take } from './take'

interface Throw { root: THREE.Group; item: THREE.Mesh<THREE.BufferGeometry,InkMaterial>; streak: THREE.Mesh<THREE.BufferGeometry,VeilMaterial>; from: THREE.Vector3; at: THREE.Vector3; curve: number; spin: number }
interface Shot { mesh: THREE.Mesh; from: THREE.Vector3; to: THREE.Vector3; age: number; seconds: number; land(): void }
interface Splat { mesh: THREE.Mesh; age: number }

/** Things the interface draws over the picture, in CSS pixels. */
export type Marker =
  | { kind: 'aim'; enemy: Enemy; x: number; y: number; size: number }
  | { kind: 'voice'; enemy: Enemy; x: number; y: number; size: number }
  | { kind: 'flight'; flight: Flight; x: number; y: number; size: number }
  | { kind: 'prop' | 'pickup'; label: string; x: number; y: number; size: number }

const slackPixels = matchMedia('(pointer: coarse)').matches ? 26 : 9
const shotSpeed = 62
const pageWear = 26
const crouch = .62

const point = new THREE.Vector3()
const other = new THREE.Vector3()
const direction = new THREE.Vector3()
const normal = new THREE.Vector3()
const facing = new THREE.Vector3(0,0,1)
const spot: Spot = {x:0,y:0,z:0,yaw:0}
const origin: Spot = {x:0,y:0,z:0,yaw:0}
const still = new THREE.Vector3()

/** Rays strike what is hidden as well, and the parts of a hidden group still call themselves visible. */
function solid(object: THREE.Object3D | null): boolean {
  for (let node = object; node; node = node.parent) if (!node.visible || node.userData.ghost) return false
  return true
}

/** Shake that never visibly repeats. */
function wobble(t: number,rate: number,offset: number): number {
  return Math.sin(t*rate+offset)*Math.sin(t*rate*.63+offset*2)
}

export class World {
  readonly effects = restingEffects()
  readonly markers: Marker[] = []
  /** What the set made heard during the last frame. */
  cues: readonly Cue[] = []
  private heardUntil = 0
  readonly renderer: InkRenderer
  /** Seconds the last shot takes to land, so sound and text can wait for it. */
  travelTime = 0
  private readonly stages: Record<string,StageBuilder>
  private camera = new THREE.PerspectiveCamera(58,1,.05,250)
  private take?: Take
  /** The cutscene panel on screen. */
  private filmed?: Panel
  private readonly bankers = new Map<Enemy,Banker>()
  private readonly throws = new Map<Flight,Throw>()
  private readonly debris = new Debris()
  private readonly player = new Player()
  private readonly cinema = new Cinema()
  private readonly view: View = {x:0,y:1.6,z:0,yaw:0,pitch:0,roll:0,fov:58}
  private readonly ray = new THREE.Raycaster()
  private readonly pages: THREE.Mesh[] = []
  private nextPage = 0
  private shots: Shot[] = []
  private splats: Splat[] = []
  private piece?: SetPiece
  private pickup?: THREE.Mesh
  private readonly struckAt = new THREE.Vector3()
  private readonly struckNormal = new THREE.Vector3()
  private struckObject?: THREE.Object3D
  private readonly look = {x:0,y:0}
  private readonly velocity = new THREE.Vector3()
  private readonly wasAt = new THREE.Vector3()
  private trauma = 0
  private freeze = 0
  private slow = 0
  private clock = 0
  /** Closest thing found so far while working out one shot. */
  private nearest = Infinity
  private candidate: Struck
  private punch = 0
  private subject?: Enemy
  private zoom = 0

  constructor(canvas: HTMLCanvasElement,stages: Record<string,StageBuilder>) {
    this.renderer = new InkRenderer(canvas)
    this.stages = stages
    for (let i=0;i<pageWear;i++) {
      const page = prop(i%3===0 ? 'slide' : i%3===1 ? 'memo' : 'deck')
      page.visible = false
      this.pages.push(page)
    }
  }

  resize(): void { this.renderer.resize() }

  /** Cuts to an area, or lets the camera carry on into it from the one before. */
  enter(beat: Beat,onward = false): void {
    this.player.equip(beat.id)
    if (onward) {
      this.take!.cross(this.clock)
      this.heardUntil = 0
      return
    }
    this.leave()
    // Whatever a cut has skipped stays silent.
    this.heardUntil = Infinity
    this.camera = new THREE.PerspectiveCamera(48,innerWidth/innerHeight,.05,320)
    this.camera.rotation.order = 'YXZ'
    this.take = new Take(this.stages,beat,set=>this.renderer.warm(set))
    this.take.scene.add(this.debris.root,this.camera,...this.pages)
    this.camera.add(this.player.root)
    for (const page of this.pages) page.visible = false
    this.debris.clear()
    this.clock = 0
    this.take.view(0,0,this.view)
    this.wasAt.set(this.view.x,this.view.y,this.view.z)
  }

  /** Builds another area of the chapter. For moments when a dropped frame goes unnoticed. */
  load(): void { this.take?.load() }

  private leave(): void {
    this.cinema.clear()
    this.filmed = undefined
    this.camera.remove(this.player.root)
    for (const banker of this.bankers.values()) banker.dispose()
    this.bankers.clear()
    this.throws.clear()
    this.shots = []
    this.splats = []
    this.piece = this.pickup = undefined
    this.take?.scene.remove(this.debris.root,...this.pages)
    this.take?.dispose()
  }

  /** Slows and stops time around big moments. Returns the time the rules should advance. */
  tempo(dt: number): number {
    this.freeze = Math.max(0,this.freeze-dt)
    this.slow = Math.max(0,this.slow-dt)
    if (this.freeze) return dt*.03
    return this.slow ? dt*.32 : dt
  }

  hear(event: ShiftEvent,shift: Shift): void {
    const strong = calm.matches ? 0 : 1
    switch (event.type) {
      case 'stop': this.dress(shift); break
      case 'enter': this.introduce(event.enemy,shift); break
      case 'shot': this.shoot(event.document,event.struck); break
      case 'hit': case 'out': this.react(event.enemy,event.zone,event.document,event.type==='out',shift.hostiles===0); break
      case 'unguarded': this.dropGuard(event.enemy); break
      case 'blocked': this.later(()=>{
        this.debris.paper(this.struckAt.clone(),direction.set(0,1.2,0),5,2.6)
        this.bankers.get(event.enemy)?.rig.jolt('chestPitch',-3)
      }); break
      case 'complaint': this.react(event.enemy,'body',0,true); break
      case 'throw': this.launch(event.flight,shift); break
      case 'rejected': this.reject(event.flight); break
      case 'hurt':
        this.trauma = .75*strong
        this.effects.hurt = 1
        this.effects.split = 9*strong
        if (event.flight) this.splat(event.flight)
        else this.freeze = .06
        for (const banker of this.bankers.values()) banker.boast()
        break
      case 'dodged':
        this.trauma = Math.max(this.trauma,.22*strong)
        if (event.flight) this.deflect(event.flight)
        if (event.perfect) this.slow = .28
        break
      case 'slam':
        this.piece?.trigger()
        this.trauma = .6*strong
        break
      case 'pickup':
        if (this.pickup) {
          this.pickup.getWorldPosition(point)
          this.debris.pop(point,.6)
          this.debris.shatter(point,direction.set(0,2,0),14,4,[0xffc338,0xfffdf2])
          this.pickup.removeFromParent()
          this.pickup = undefined
        }
        break
      case 'special':
        this.slow = .5
        this.effects.streaks = strong
        this.punch = 1
        break
      case 'phase':
        this.freeze = .09
        this.effects.impact = strong*.9
        this.trauma = .6*strong
        break
      case 'clear':
        this.piece = undefined
        this.pickup?.removeFromParent()
        this.pickup = undefined
        break
    }
  }

  /** True while the action runs in slow motion. */
  get dragging(): boolean { return this.slow>0 }

  /** Turns the camera on one banker while the rules wait, or lets go of them. */
  spotlight(enemy?: Enemy): void {
    this.subject = enemy
    if (enemy && !calm.matches) this.effects.streaks = 1
  }

  /** Works out what is under the pointer, nearest first. */
  pick(x: number,y: number,shift: Shift): Struck {
    this.camera.updateMatrixWorld()
    this.ray.setFromCamera(new THREE.Vector2(x/innerWidth*2-1,1-y/innerHeight*2),this.camera)
    const {ray} = this.ray
    const slack = slackPixels/this.pixels(1)
    this.nearest = Infinity
    this.candidate = undefined
    const wall = this.wall()
    for (const [flight,{at}] of this.throws) {
      const distance = at.distanceTo(ray.origin)
      if (ray.distanceToPoint(at)<(flight.heavy ? .42 : .24)+slack*distance) this.claim(distance,{flight})
    }
    for (const [enemy,banker] of this.bankers) {
      const aimed = banker.aimed(ray,slack)
      // Heads and raised hands clear the furniture, so grazing a desk edge still counts.
      if (aimed && (aimed.distance<wall+(aimed.zone==='body' ? .12 : .7))) this.claim(aimed.distance,{enemy,zone:aimed.zone})
    }
    if (this.piece && shift.propReady) {
      const distance = this.piece.centre.distanceTo(ray.origin)
      if (ray.distanceToPoint(this.piece.centre)<this.piece.radius+slack*distance) this.claim(distance,'prop')
    }
    if (this.pickup) {
      this.pickup.getWorldPosition(point)
      const distance = point.distanceTo(ray.origin)
      if (ray.distanceToPoint(point)<.24+slack*distance) this.claim(distance,'pickup')
    }
    if (this.candidate) {
      ray.at(this.nearest,this.struckAt)
      this.struckNormal.copy(ray.direction).negate()
      this.struckObject = undefined
    } else if (wall===Infinity) ray.at(24,this.struckAt)
    return this.candidate
  }

  private claim(distance: number,what: Struck): void {
    if (distance>=this.nearest) return
    this.nearest = distance
    this.candidate = what
  }

  /** Distance to the first solid piece of scenery along the current ray. */
  private wall(): number {
    this.struckObject = undefined
    const hit = this.ray.intersectObjects(this.take!.solids(),true).find(({object})=>solid(object))
    if (!hit) return Infinity
    this.struckAt.copy(hit.point)
    this.struckNormal.copy(hit.face?.normal ?? facing).transformDirection(hit.object.matrixWorld)
    if (this.struckNormal.dot(this.ray.ray.direction)>0) this.struckNormal.negate()
    this.struckObject = hit.object
    return hit.distance
  }

  draw(shift: Shift,dt: number,pointer: { x: number; y: number }): void {
    const {take,camera,view,effects} = this
    if (!take) return
    this.clock += dt
    this.settleEffects(shift,dt)
    take.view(shift.rail,this.clock,view)
    take.animate(shift.rail,this.clock,dt,view)
    this.cues = take.cues.filter(([at])=>at>this.heardUntil && at<=shift.rail).map(([,cue])=>cue)
    this.heardUntil = shift.rail
    this.frame(shift,dt,pointer)
    this.velocity.set(view.x,view.y,view.z).sub(this.wasAt).divideScalar(Math.max(dt,.001))
    this.wasAt.set(view.x,view.y,view.z)
    this.moveBankers(shift,dt)
    this.moveThrows(shift,dt)
    this.moveShots(dt)
    this.moveSplats(dt)
    this.piece?.animate(dt)
    if (this.pickup) {
      this.pickup.rotation.y += dt*2.4
      this.pickup.position.y += Math.sin(this.clock*3)*dt*.08
    }
    this.debris.animate(dt,camera,(x,z)=>take.floor(x,z),take.wind)
    this.mark(shift)
    this.renderer.render(take.scene,camera,take.lighting,effects,this.clock)
  }

  /** Plays a cutscene panel in the current set, from wherever the shift stands in it. */
  film(panel: Panel,{beat,rail}: Shift,dt: number): void {
    const {take,camera,view} = this
    if (!take) return
    // Cutscenes cut between speakers anyway, which is the best place to hide a slow frame.
    if (this.filmed && panel!==this.filmed) take.load()
    this.filmed = panel
    this.clock += dt
    take.view(rail,this.clock,view)
    take.animate(rail,this.clock,dt,view)
    camera.aspect = innerWidth/innerHeight
    this.player.root.visible = false
    this.cinema.frame(panel,view,take.scene,camera,this.effects,beat.chapter,dt)
    this.debris.animate(dt,camera,(x,z)=>take.floor(x,z),take.wind)
    this.renderer.render(take.scene,camera,take.lighting,this.effects,this.clock)
  }

  /** Clears the cutscene cast and hands the camera back to the player. */
  resume(): void {
    this.cinema.clear()
    this.filmed = undefined
    this.player.root.visible = true
    Object.assign(this.effects,restingEffects())
  }

  private settleEffects(shift: Shift,dt: number): void {
    const {effects} = this
    // One escalation from the end, the edges pulse as a warning.
    const danger = shift.life===1 && shift.mode==='play' ? .3+(calm.matches ? 0 : .1*Math.sin(this.clock*6)) : 0
    effects.hurt = Math.max(danger,effects.hurt-dt*1.7)
    effects.split = Math.max(0,effects.split-dt*22)
    const rest = calm.matches ? 0 : this.take!.rush
    effects.streaks = Math.max(shift.special || this.subject ? effects.streaks*.75 : rest,effects.streaks-dt*3)
    effects.impact = Math.max(0,effects.impact-dt*9)
    effects.crouch = shift.cover
    this.trauma = Math.max(0,this.trauma-dt*1.9)
    this.punch = THREE.MathUtils.damp(this.punch,shift.special ? 1 : 0,9,dt)
  }

  private frame(shift: Shift,dt: number,pointer: { x: number; y: number }): void {
    const {camera,view} = this
    const px = pointer.x/innerWidth*2-1, py = 1-pointer.y/innerHeight*2
    this.look.x = THREE.MathUtils.damp(this.look.x,px,7,dt)
    this.look.y = THREE.MathUtils.damp(this.look.y,py,7,dt)
    const shake = this.trauma*this.trauma
    const t = this.clock
    const settle = 1-shift.intro
    camera.position.set(view.x,view.y-crouch*shift.cover+settle*settle*.25,view.z)
    camera.rotation.set(
      view.pitch+this.look.y*.05-shift.cover*.03+shift.kick*.012+wobble(t,61,1)*shake*.07-settle*settle*.16,
      view.yaw-this.look.x*.085+wobble(t,53,4)*shake*.07,
      view.roll+wobble(t,47,8)*shake*.09-this.look.x*.012,
    )
    const aspect = innerWidth/innerHeight
    const needed = spread()<1 ? .43 : .79
    this.zoom = THREE.MathUtils.damp(this.zoom,Number(this.subject!==undefined),this.subject ? 11 : 8,Math.max(dt,1/120))
    const subject = this.subject && this.bankers.get(this.subject)
    if (subject) {
      // Leave room for the name card beside the subject.
      subject.top(point).y -= .34
      const {x,y,z} = point.sub(camera.position)
      const away = Math.hypot(x,z)
      camera.rotation.x = THREE.MathUtils.lerp(camera.rotation.x,Math.atan2(y,away),this.zoom)
      camera.rotation.y += Math.atan2(Math.sin(Math.atan2(-x,-z)-camera.rotation.y),Math.cos(Math.atan2(-x,-z)-camera.rotation.y))*this.zoom-.11*this.zoom*Number(aspect>1)
    }
    camera.fov = view.fov-this.punch*7-shift.kick*.6-this.zoom*view.fov*(aspect>1 ? .46 : .3)
    camera.aspect = aspect
    camera.zoom = Math.min(1,Math.tan(THREE.MathUtils.degToRad(view.fov/2))*aspect/needed)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
    this.player.root.visible = this.zoom<.3
    this.player.root.scale.setScalar(1/camera.zoom**.72)
    this.player.animate(dt,shift,{x:this.look.x,y:this.look.y},needed)
  }

  private dress(shift: Shift): void {
    const place = shift.place!
    this.piece = place.prop ? this.take!.piece(shift.encounter) : undefined
    if (!place.pickup) return
    this.pickup = prop(place.pickup)
    this.pickup.scale.setScalar(1.5)
    this.pickup.userData.ghost = true
    const side = place.posts[0][0]<0 ? 1 : -1
    const {x,z} = ahead(this.view,side*1.15*spread(),3.6)
    this.pickup.position.set(x,this.take!.floor(x,z)+1.3,z)
    if (place.posts.some(post=>post[2]==='ride')) {
      this.pickup.position.set(side*.95*spread(),.28,-3.6)
      this.camera.add(this.pickup)
    } else this.take!.scene.add(this.pickup)
  }

  private introduce(enemy: Enemy,shift: Shift): void {
    const {beat} = shift
    const items = ammunition[beat.chapter-1]
    const thrown: PropName = enemy.kind==='vp' || enemy.kind==='boss' ? 'redline' : items[enemy.serial%items.length]
    const banker = new Banker(enemy,casting(enemy.kind,beat.chapter,beat.id,enemy.serial),thrown,shift.place!.posts[enemy.post][0],this.take!.ride)
    banker.root.traverse(node=>{ node.userData.ghost = true })
    this.bankers.set(enemy,banker)
    this.take!.scene.add(banker.root)
  }

  private moveBankers(shift: Shift,dt: number): void {
    const take = this.take!
    for (const [enemy,banker] of this.bankers) {
      if (!shift.enemies.includes(enemy)) {
        banker.root.removeFromParent()
        banker.dispose()
        this.bankers.delete(enemy)
        continue
      }
      take.place(shift.encounter,enemy.post,this.clock,spot)
      if (enemy.state==='dash') take.place(shift.encounter,enemy.from,this.clock,origin)
      banker.animate(dt,spot,origin,this.camera.position)
    }
  }

  private launch(flight: Flight,shift: Shift): void {
    const banker = this.bankers.get(flight.enemy)
    if (!banker) return
    const item = prop(flight.heavy ? 'tome' : banker.thrown,new InkMaterial({group:actorGroup+.1}))
    item.scale.setScalar(flight.heavy ? 1 : 1.3)
    const streak = veil(new THREE.PlaneGeometry(1,1).translate(0,-.5,0),{color:flight.heavy ? 0xff3348 : 0xffb13d,opacity:.5,additive:true})
    const root = new THREE.Group()
    root.add(item,streak)
    root.userData.ghost = true
    this.take!.scene.add(root)
    const from = banker.hand(new THREE.Vector3())
    const lane = (flight.enemy.throwsLeft-1)*(flight.enemy.kind==='md' || flight.enemy.kind==='boss' ? .5 : 0)
    this.throws.set(flight,{root,item,streak,from,at:from.clone(),curve:lane+(flight.serial%2 ? .22 : -.22),spin:flight.serial%2 ? 9 : -9})
    if (shift.cover<.5) this.effects.split = Math.max(this.effects.split,flight.heavy ? 2.4 : 0)
  }

  private moveThrows(shift: Shift,dt: number): void {
    for (const [flight,thrown] of this.throws) {
      if (!shift.flights.includes(flight)) {
        this.remove(thrown)
        this.throws.delete(flight)
        continue
      }
      const t = flight.progress*(.7+.3*flight.progress)
      other.set(thrown.curve*.25,-.06,-.42).applyMatrix4(this.camera.matrixWorld)
      // The start travels with the camera on moving stages, or throws would lag behind.
      if (this.take!.ride) thrown.from.addScaledVector(this.velocity,dt)
      point.lerpVectors(thrown.from,other,t)
      direction.set(thrown.curve*Math.sin(Math.PI*t),Math.sin(Math.PI*t)*(flight.heavy ? .55 : .3),0).applyQuaternion(this.camera.quaternion)
      point.add(direction)
      direction.subVectors(point,thrown.at)
      thrown.at.copy(point)
      thrown.root.position.copy(point)
      thrown.item.rotation.x += dt*(flight.heavy ? 2.4 : 5)
      thrown.item.rotation.z += dt*thrown.spin*(flight.heavy ? .25 : 1)
      const urgent = flight.progress>.62
      thrown.item.material.flash.value = urgent ? .5+.5*Math.sin(this.clock*60) : 0
      this.streak(thrown,flight,direction)
    }
  }

  private streak(thrown: Throw,flight: Flight,motion: THREE.Vector3): void {
    const {streak} = thrown
    if (motion.lengthSq()<1e-8) return
    motion.normalize()
    other.subVectors(this.camera.position,thrown.at).normalize()
    normal.crossVectors(motion,other).normalize()
    other.crossVectors(normal,motion)
    streak.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(normal,motion,other))
    streak.scale.set(flight.heavy ? .55 : .2,Math.min(1.5,flight.progress*4),1)
  }

  private remove(thrown: Throw): void {
    thrown.root.removeFromParent()
    thrown.item.material.dispose()
    thrown.streak.geometry.dispose()
    thrown.streak.material.dispose()
  }

  private reject(flight: Flight): void {
    const thrown = this.throws.get(flight)
    if (!thrown) return
    const at = thrown.at.clone()
    this.debris.pop(at,flight.health>0 ? .3 : .55)
    if (flight.health>0) {
      thrown.item.material.flash.value = 1
      return
    }
    this.debris.paper(at,direction.copy(this.ray.ray.direction).multiplyScalar(3).setY(2.2),flight.heavy ? 22 : 8,4)
    this.debris.shatter(at,direction.set(0,2.4,0),8,5,[0xf5384f,0xffc338,0xfffdf2])
    this.trauma = Math.max(this.trauma,calm.matches ? 0 : .2)
    this.freeze = .035
  }

  /** Something that hit the player in the face slides down the lens. */
  private splat(flight: Flight): void {
    const thrown = this.throws.get(flight)
    const mesh = prop(flight.heavy ? 'tome' : this.bankers.get(flight.enemy)?.thrown ?? 'redline')
    mesh.position.set((thrown?.curve ?? 0)*.18,.03,-.36)
    mesh.rotation.set(.1,.15,(flight.serial%5-2)*.22)
    mesh.scale.setScalar(flight.heavy ? .34 : .62)
    mesh.userData.ghost = true
    this.camera.add(mesh)
    this.splats.push({mesh,age:0})
    this.freeze = .07
    mesh.getWorldPosition(point)
    this.debris.paper(point,direction.set(0,1,0),10,3,.5)
  }

  private moveSplats(dt: number): void {
    for (const splat of this.splats) {
      splat.age += dt
      const slide = Math.max(0,splat.age-.16)
      splat.mesh.position.y -= slide*dt*3.4
      splat.mesh.rotation.z += dt*slide*2
    }
    this.splats = this.splats.filter(splat=>{
      if (splat.age<.75) return true
      splat.mesh.removeFromParent()
      return false
    })
  }

  private deflect(flight: Flight): void {
    const thrown = this.throws.get(flight)
    if (!thrown) return
    this.debris.paper(thrown.at,direction.set(0,2.4,0),flight.heavy ? 14 : 5,3.4)
    this.debris.shatter(thrown.at,direction.set(0,2,0),7,4,[0xd99a56,0xfffdf2])
  }

  private shoot(document: number,struck: Struck): void {
    this.player.fire()
    const from = new THREE.Vector3(.17,-.1,-.5).applyMatrix4(this.camera.matrixWorld)
    const to = this.struckAt.clone()
    const seconds = THREE.MathUtils.clamp(from.distanceTo(to)/shotSpeed,.03,.16)
    this.travelTime = seconds
    const mesh = prop((['slide','memo','deck'] as const)[document])
    mesh.userData.ghost = true
    this.take!.scene.add(mesh)
    const surface = struck ? undefined : this.struckObject
    const outward = this.struckNormal.clone()
    const away = this.ray.ray.direction.clone()
    this.shots.push({mesh,from,to,age:0,seconds,land:()=>this.land(to,outward,away,document,surface,struck)})
    if (document===2) this.punch = Math.max(this.punch,.18)
  }

  private land(at: THREE.Vector3,outward: THREE.Vector3,away: THREE.Vector3,document: number,surface: THREE.Object3D | undefined,struck: Struck): void {
    const big = document===2
    if (struck) {
      this.debris.pop(at,big ? 1.05 : .5)
      this.debris.paper(at,direction.copy(away).multiplyScalar(1.6).setY(big ? 3.2 : 1.9),big ? 20 : 4,big ? 5.5 : 2.6)
      return
    }
    if (!surface) return
    const {breaks} = surface.userData
    if (breaks) {
      surface.visible = false
      surface.getWorldPosition(point)
      this.debris.shatter(point,direction.copy(away).multiplyScalar(2).setY(2.4),16,5,breaks,1.3)
      this.debris.pop(point,.6)
      return
    }
    const page = this.pages[this.nextPage]
    this.nextPage = (this.nextPage+1)%this.pages.length
    page.geometry = prop((['slide','memo','deck'] as const)[document]).geometry
    page.position.copy(at).addScaledVector(outward,.02)
    page.quaternion.setFromUnitVectors(facing,outward)
    page.rotateZ((this.nextPage*1.7)%2-1)
    page.scale.setScalar(.8)
    page.visible = true
    this.debris.shatter(at,direction.copy(outward).multiplyScalar(1.6),4,2.4,[0xfffdf2])
  }

  private moveShots(dt: number): void {
    for (const shot of this.shots) {
      shot.age += dt
      const t = Math.min(1,shot.age/shot.seconds)
      shot.mesh.position.lerpVectors(shot.from,shot.to,t)
      shot.mesh.quaternion.copy(this.camera.quaternion)
      shot.mesh.rotateX(-1.1+t*.7)
      shot.mesh.rotateZ(shot.age*42)
      shot.mesh.scale.setScalar(.75)
      if (t<1) continue
      shot.mesh.removeFromParent()
      shot.land()
    }
    this.shots = this.shots.filter(shot=>shot.age<shot.seconds)
  }

  /** Runs when the shot in the air lands. */
  private later(run: () => void): void {
    const shot = this.shots[this.shots.length-1]
    if (!shot) {
      run()
      return
    }
    const {land} = shot
    shot.land = ()=>{
      land()
      run()
    }
  }

  private react(enemy: Enemy,zone: Parameters<Banker['flinch']>[0],document: number,out: boolean,last = false): void {
    const away = this.ray.ray.direction.clone()
    this.later(()=>{
      const banker = this.bankers.get(enemy)
      if (!banker) return
      if (!out) {
        banker.flinch(zone,(enemy.serial+document)%2 ? 1 : -1)
        this.freeze = Math.max(this.freeze,document===2 ? .05 : .02)
        return
      }
      const {x,z} = banker.root.position
      banker.fall(zone,document,away,this.take!.floor(x,z),still.copy(this.velocity).multiplyScalar(this.take!.ride ? .35 : 0))
      banker.chest(point)
      this.debris.paper(point,direction.copy(away).multiplyScalar(2.4).setY(2.8),zone==='head' ? 14 : 9,4)
      const boss = enemy.kind==='boss'
      this.freeze = Math.max(this.freeze,boss ? .16 : zone==='head' || document===2 ? .065 : .04)
      if (boss) this.slow = 1.1
      else if (last) this.slow = .42
      if (calm.matches) return
      this.trauma = Math.max(this.trauma,boss ? .9 : document===2 ? .42 : .2)
      if (boss || document===2) this.effects.split = boss ? 12 : 4
      if (boss) this.effects.impact = 1
    })
  }

  private dropGuard(enemy: Enemy): void {
    this.later(()=>{
      const banker = this.bankers.get(enemy)
      if (!banker) return
      banker.chest(point)
      this.debris.shatter(point,direction.set(0,3,0),16,6,[0x2f5cc4,0x1d3a86,0xfffdf2,0xffc338],1.7)
      this.debris.paper(point,direction.set(0,3.4,0),22,5.5)
      this.debris.pop(point,1.1)
    })
  }

  /** Where a banker is on screen, for words that belong to them rather than the pointer. */
  locate(enemy: Enemy): { x: number; y: number } | undefined {
    const banker = this.bankers.get(enemy)
    return banker && this.project(banker.top(point))
  }

  /** Screen positions of everything that can be hit, for the attract-mode player. */
  aims(): { x: number; y: number; zone: 'head' | 'body' | 'paper' | 'prop' | 'pickup' | 'flight'; enemy?: Enemy }[] {
    const found: ReturnType<World['aims']> = []
    for (const [enemy,banker] of this.bankers) {
      if (!enemy.exposed || banker.falling || enemy.kind==='intern') continue
      this.addAim(found,'head',banker.top(point).lerp(banker.chest(new THREE.Vector3()),.45),enemy)
      this.addAim(found,'body',banker.chest(point),enemy)
      if (enemy.state==='aim') this.addAim(found,'paper',banker.hand(point),enemy)
    }
    for (const {at} of this.throws.values()) this.addAim(found,'flight',at)
    if (this.piece) this.addAim(found,'prop',this.piece.centre)
    if (this.pickup) this.addAim(found,'pickup',this.pickup.getWorldPosition(point))
    return found
  }

  private addAim(found: ReturnType<World['aims']>,zone: ReturnType<World['aims']>[number]['zone'],at: THREE.Vector3,enemy?: Enemy): void {
    const where = this.project(at)
    if (where) found.push({x:where.x,y:where.y,zone,enemy})
  }

  /** Screen pixels covered by one metre at the given distance. */
  private pixels(distance: number): number {
    return innerHeight*this.camera.zoom/(2*Math.tan(THREE.MathUtils.degToRad(this.camera.fov/2))*distance)
  }

  private project(at: THREE.Vector3): { x: number; y: number; size: number } | undefined {
    const distance = at.distanceTo(this.camera.position)
    other.copy(at).project(this.camera)
    if (other.z>1) return undefined
    return {x:(other.x+1)/2*innerWidth,y:(1-other.y)/2*innerHeight,size:this.pixels(distance)}
  }

  private mark(shift: Shift): void {
    const {markers} = this
    markers.length = 0
    for (const [enemy,banker] of this.bankers) {
      if (banker.falling || enemy.state==='hide' || enemy.state==='leave') continue
      if (enemy.state==='aim') {
        const where = this.project(banker.hand(point))
        if (where) markers.push({kind:'aim',enemy,...where})
      }
      if (enemy.state==='aim' || enemy.kind==='intern') {
        const where = this.project(banker.top(point))
        if (where) markers.push({kind:'voice',enemy,...where})
      }
    }
    for (const [flight,{at}] of this.throws) {
      const where = this.project(at)
      if (where) markers.push({kind:'flight',flight,...where})
    }
    if (this.piece && shift.propReady) {
      const where = this.project(this.piece.centre)
      if (where) markers.push({kind:'prop',label:shift.place?.prop ?? '',...where})
    }
    if (this.pickup) {
      this.pickup.getWorldPosition(point)
      const where = this.project(point)
      if (where) markers.push({kind:'pickup',label:shift.pickup==='espresso' ? 'Rapid fire' : shift.life<5 ? '+1 reputation' : 'Coffee',...where})
    }
  }
}
