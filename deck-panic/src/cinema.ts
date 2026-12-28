import * as THREE from 'three'
import { looks, type Look, type Outfit } from './cast/looks'
import { calling, gloating, waiting } from './cast/moves'
import type { Expression } from './cast/paint'
import { Rig, type Pose } from './cast/rig'
import type { ScreenEffects } from './render/renderer'
import type { Panel, Speaker } from './story'
import { ahead, calm, type View } from './stage'

interface Mood { face: Expression; mouth: Expression; pose: Partial<Pose> }

const slumped: Partial<Pose> = {chestPitch:.24,headPitch:.16,headRoll:.1,hipY:-.03,leftX:.26,leftY:-.5,rightX:-.26,rightY:-.5}
const pointing: Partial<Pose> = {
  rightX:-.06,rightY:-.02,rightZ:.5,rightPoint:1,rightGrip:1,rightTwist:.6,chestPitch:.2,chestYaw:.16,leftX:.32,leftY:-.32,leftZ:.14,leftGrip:1,leftElbow:.8,headPitch:.04,
}
const explaining: Partial<Pose> = {leftX:.34,leftY:-.12,leftZ:.36,leftGrip:.1,rightX:-.3,rightY:-.3,rightZ:.26,rightGrip:.2,headRoll:.06,chestYaw:-.08}
const mugging: Partial<Pose> = {...slumped,rightX:-.14,rightY:-.1,rightZ:.3,rightGrip:.7}

const moods: Record<string,Mood> = {
  flat:{face:'focus',mouth:'talk',pose:explaining},
  smug:{face:'grin',mouth:'talk',pose:gloating},
  relaxed:{face:'smug',mouth:'talk',pose:waiting[2]},
  urgent:{face:'angry',mouth:'shout',pose:pointing},
  annoyed:{face:'angry',mouth:'talk',pose:calling},
  exhausted:{face:'tired',mouth:'tired',pose:slumped},
  delirious:{face:'shocked',mouth:'worried',pose:mugging},
}

const distance = 1.95
const closeFov = 32
const headHeight = 1.7
const flap = .1

const target = new THREE.Vector3()

/** Shoots cutscenes inside whichever set is standing, with the cast from the game. */
export class Cinema {
  private readonly cast = new Map<Speaker,Rig>()
  private panel?: Panel
  private age = 0
  private side = 1

  frame(panel: Panel,view: View,scene: THREE.Scene,camera: THREE.PerspectiveCamera,effects: ScreenEffects,chapter: number,dt: number): void {
    if (panel!==this.panel) this.cut(panel,scene,effects,chapter)
    this.age += dt
    effects.streaks = Math.max(0,effects.streaks-dt*1.6)
    effects.impact = Math.max(0,effects.impact-dt*7)
    effects.split = Math.max(0,effects.split-dt*20)
    effects.hurt = effects.crouch = 0
    const narrow = camera.aspect<.85
    camera.zoom = 1
    if (panel.kind==='line') this.closeUp(panel,view,camera,narrow,dt)
    else this.wide(panel,view,camera,narrow)
    camera.updateProjectionMatrix()
    camera.updateMatrixWorld()
  }

  private cut(panel: Panel,scene: THREE.Scene,effects: ScreenEffects,chapter: number): void {
    this.panel = panel
    this.age = 0
    for (const rig of this.cast.values()) rig.root.removeFromParent()
    if (panel.kind==='beat' && panel.stamp && !calm.matches) {
      effects.impact = 1
      effects.split = 14
    }
    if (panel.kind!=='line') return
    this.side = panel.speaker==='you' ? 1 : -1
    if (panel.zoom && !calm.matches) effects.streaks = 1
    let rig = this.cast.get(panel.speaker)
    if (!rig) {
      rig = new Rig(dressed(panel.speaker,chapter))
      rig.root.userData.ghost = true
      this.cast.set(panel.speaker,rig)
    }
    const mood = moods[panel.mood ?? 'flat']
    rig.strike(mood.pose,90,.6)
    rig.settle()
    rig.jolt('chestPitch',panel.zoom ? 3 : 1)
    rig.jolt('headPitch',-1.6)
    scene.add(rig.root)
  }

  private closeUp(panel: Extract<Panel,{kind:'line'}>,view: View,camera: THREE.PerspectiveCamera,narrow: boolean,dt: number): void {
    const rig = this.cast.get(panel.speaker)!
    const mood = moods[panel.mood ?? 'flat']
    const offset = this.side*(narrow ? .06 : .3)
    const {x,z} = ahead(view,offset,distance)
    const ground = view.y-1.6
    rig.root.position.set(x,ground,z)
    rig.root.rotation.y = view.yaw-this.side*.22
    const speaking = this.age<.3+panel.text.length*.034
    rig.express(speaking && Math.floor(this.age/flap)%2 ? mood.mouth : mood.face)
    rig.strike(mood.pose,90,.6)
    const {goal} = rig
    goal.headYaw += this.side*.2
    if (speaking) {
      goal.headPitch += Math.sin(this.age*13)*.035
      goal.leftY += Math.sin(this.age*7)*.04
    }
    if (panel.mood==='delirious') goal.headRoll += Math.sin(this.age*3)*.24
    if (panel.mood==='exhausted') goal.headPitch += .1+Math.sin(this.age*1.6)*.05
    rig.animate(dt)
    const push = calm.matches ? 0 : Math.min(1,this.age/3.2)*.12
    const drift = calm.matches ? 0 : Math.sin(this.age*.8)*.012
    camera.position.set(view.x,ground+1.58+drift,view.z)
    target.set(x,ground+headHeight-.1,z).sub(camera.position)
    // Look partly past the speaker so they sit in one third of the frame.
    const facing = ahead(view,offset*.42,distance)
    camera.position.addScaledVector(target,push)
    camera.lookAt(facing.x,ground+headHeight-.12,facing.z)
    const punch = panel.zoom && !calm.matches ? Math.max(0,1-this.age/.2)**2*22 : 0
    camera.fov = (narrow ? closeFov*1.5 : closeFov)+punch
  }

  private wide(panel: Panel,view: View,camera: THREE.PerspectiveCamera,narrow: boolean): void {
    const t = calm.matches ? 0 : this.age
    camera.position.set(view.x,view.y+.5-Math.min(.4,t*.08),view.z)
    camera.rotation.set(view.pitch-.06,view.yaw+(calm.matches ? 0 : .1-t*.045),0,'YXZ')
    const shake = panel.kind==='beat' && panel.stamp && !calm.matches ? Math.max(0,.4-this.age)*.05 : 0
    camera.rotation.z = Math.sin(this.age*70)*shake
    camera.fov = narrow ? 66 : 50
  }

  clear(): void {
    for (const rig of this.cast.values()) {
      rig.root.removeFromParent()
      rig.dispose()
    }
    this.cast.clear()
    this.panel = undefined
  }
}

function dressed(speaker: Speaker,chapter: number): Look {
  const look = speaker==='you' ? looks.analyst : looks[speaker]
  const outfit: Outfit | undefined = chapter===4 && speaker!=='you' && speaker!=='oliver' ? 'parka' : undefined
  return outfit ? {...look,outfit} : look
}
