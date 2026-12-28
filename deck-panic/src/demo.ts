import type { Hud } from './hud'
import { route } from './route'
import { magazine, Shift, type ShiftEvent } from './shift'
import type { World } from './world'

interface Scene { beat: string; encounter: number }

const reel: readonly Scene[] = [
  {beat:'bullpen',encounter:1},{beat:'chase',encounter:1},{beat:'dining',encounter:1},{beat:'piste',encounter:1},{beat:'corner',encounter:0},
  {beat:'checkin',encounter:2},{beat:'kitchen',encounter:1},{beat:'pursuit',encounter:1},{beat:'courses',encounter:0},{beat:'elevator',encounter:0},{beat:'helipad',encounter:0},
]
const sceneSeconds = 15
const fadeSeconds = .45
const aimSpeed = 7.5
const closeEnough = 16
const thinkSeconds = .24

/** Arcade attract mode: a computer analyst works through the best fights. */
export class Demo {
  private readonly world: World
  private readonly hud: Hud
  private readonly pointer = {x:innerWidth/2,y:innerHeight/2}
  private shift: Shift
  private next = 0
  private age = 0
  private pause = 0

  constructor(world: World,hud: Hud) {
    this.world = world
    this.hud = hud
    this.shift = this.cut()
  }

  private hear(event: ShiftEvent): void {
    this.world.hear(event,this.shift)
    const {x,y} = ('enemy' in event && this.world.locate(event.enemy)) || this.pointer
    this.hud.hear(event,x,y)
  }

  private cut(): Shift {
    const {beat,encounter} = reel[this.next]
    this.next = (this.next+1)%reel.length
    this.age = 0
    this.hud.reset()
    const shift = new Shift(event=>this.hear(event))
    this.shift = shift
    shift.mode = 'play'
    shift.stop = route.findIndex(({id})=>id===beat)
    shift.intro = 1
    shift.encounter = encounter-1
    shift.rail = shift.beat.encounters[encounter].at-1.2
    this.world.enter(shift.beat)
    return shift
  }

  frame(dt: number): void {
    this.age += dt
    if (this.age>sceneSeconds || (!this.shift.fighting && this.age>6)) this.cut()
    const {shift,world,hud,pointer} = this
    const step = world.tempo(dt)
    shift.life = 5
    this.play(dt)
    shift.update(step)
    world.effects.fade = Math.max(0,1-this.age/fadeSeconds,(this.age-sceneSeconds)/fadeSeconds+1)
    world.draw(shift,step,pointer)
    hud.draw(shift,world.markers,pointer,dt)
  }

  private play(dt: number): void {
    const {shift,world,pointer} = this
    this.pause = Math.max(0,this.pause-dt)
    const incoming = shift.flights.some(({progress})=>progress>.78)
    shift.hiding = incoming || !shift.ammo || (shift.hiding && shift.ammo<magazine)
    if (shift.synergy===1 && shift.hostiles>1) shift.replyAll()
    if (!shift.canFire) return
    const aims = world.aims()
    const target = aims.find(({zone})=>zone==='flight')
      ?? aims.find(({zone,enemy})=>zone==='paper' && enemy!.aim>.45)
      ?? aims.find(({zone,enemy})=>zone==='head' && enemy!.state!=='enter' && !enemy!.guarding)
      ?? aims.find(({zone,enemy})=>zone==='body' && enemy!.guarding && shift.document===2)
      ?? aims.find(({zone})=>zone==='prop' || zone==='pickup')
    if (!target) return
    const follow = 1-Math.exp(-aimSpeed*dt)
    pointer.x += (target.x-pointer.x)*follow
    pointer.y += (target.y-pointer.y)*follow
    if (this.pause || Math.hypot(target.x-pointer.x,target.y-pointer.y)>closeEnough) return
    this.pause = thinkSeconds
    shift.fire(world.pick(pointer.x,pointer.y,shift))
  }
}
