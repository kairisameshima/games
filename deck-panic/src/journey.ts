import * as THREE from 'three'
import { airport } from './airport'
import { dinner } from './dinner'
import { alps } from './alps'
import { closing } from './closing'
import { portraits } from './bankers'
import { illustration } from './rides'
import type { Beat } from './route'
import type { Shift, Target } from './shift'
import type { Office } from './office'
import './journey.css'

const stages = {2:airport,3:dinner,4:alps,5:closing}
const still = matchMedia('(prefers-reduced-motion: reduce)')
const layer = document.getElementById('journey')!
const hazard = document.getElementById('hazard')!
const prop = document.getElementById('interrupt')!
const clock = document.getElementById('clock')!

function actor(): HTMLDivElement {
  const body = document.createElement('div')
  body.className = 'rider'
  const face = new Image()
  face.alt = ''
  body.append(face,document.createElement('div'))
  return body
}

// Keep the art and its hit area in the same viewport coordinates even on portrait screens.
function position(body: HTMLDivElement, target: Target, beat: Beat, shift: Shift): void {
  const {slot,rise,age,face,aim,flash} = target
  body.hidden = !rise
  if (!rise) return
  const image = body.firstElementChild as HTMLImageElement
  if (image.getAttribute('src')!==portraits[face]) image.src = portraits[face]
  const lane = slot-1
  const direction = lane || 1
  const time = still.matches ? 0 : age
  const entering = 1-rise
  const progress = Math.min(1,time/target.deadline)
  const wave = Math.sin(time*3+slot)
  let x = .52 + lane*.27
  let y = .54
  let tilt = 0
  let size = 1
  switch (beat.id) {
    case 'checkin':
      x += direction*entering*.22
      tilt = -direction*(entering*28+8)
      y += .025*Math.sin(time*12)
      break
    case 'walkway':
      size = .62+.62*progress
      x -= lane*.12*(1-progress)
      y += progress*.17-.09+.018*Math.sin(time*11)
      break
    case 'escalator':
      y = slot===1 ? .32 + entering*.23 : .36+.31*progress
      x += lane*.07*progress
      break
    case 'chase':
    case 'pursuit':
      size = .65+.5*progress
      x += .08*wave
      y += lane*.05+.022*Math.sin(time*10)
      tilt = wave*7
      break
    case 'cabin':
      x = .5
      y = .5+entering*.3
      size = 1.48
      break
    case 'dining':
    case 'penthouse':
      x += .075*Math.sin(time*1.4)
      y += .28*entering+.055*Math.cos(slot*2)
      tilt = -direction*12*entering
      break
    case 'courses': {
      const angle = slot*2*Math.PI/3 + (still.matches ? 0 : shift.elapsed*.77)
      x = .52+.28*Math.cos(angle)
      y = .51+.16*Math.sin(angle)
      size = .85+.21*Math.sin(angle)
      break
    }
    case 'kitchen':
      x += direction*(.3*entering-.15*progress)
      y += lane*.095
      tilt = -direction*13
      break
    case 'lift':
      y = .65-.27*progress
      x += .045*wave
      tilt = wave*6
      break
    case 'piste':
      x += .11*wave
      y += .06*Math.cos(time*3+slot)
      tilt = 19*wave
      break
    case 'elevator':
      y = .34+.33*progress-.22*entering
      break
    case 'helipad':
      y += -.48*entering+.04*wave
      x += .08*Math.sin(time*2)
      size = target.revision ? 1.35 : .88
  }
  if (target.revision) x = .5+.04*wave
  const pixels = Math.min(innerWidth*.29,innerHeight*.32)*size*(.8+.2*rise)
  aim.x = x*innerWidth
  aim.y = (y+.35*shift.cover)*innerHeight
  aim.width = pixels*.87
  aim.height = pixels
  body.style.width = `${pixels}px`
  body.style.transform = `translate3d(${aim.x}px,${aim.y}px,0) translate(-50%,-50%) rotate(${tilt+flash*10}deg)`
  body.style.opacity = String(rise)
  body.style.filter = flash ? `brightness(${1+flash*2})` : ''
}

function dispose(node: THREE.Object3D): void {
  if (!(node instanceof THREE.Mesh || node instanceof THREE.Line || node instanceof THREE.Points || node instanceof THREE.Sprite)) return
  if (!(node instanceof THREE.Sprite)) node.geometry.dispose()
  const materials: THREE.Material[] = Array.isArray(node.material) ? node.material : [node.material]
  for (const material of materials) {
    if ('map' in material && material.map instanceof THREE.Texture) material.map.dispose()
    material.dispose()
  }
}

export class Journey {
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(58,1,.05,250)
  private actors = [actor(),actor(),actor()]
  private animate?: (elapsed: number,travel: number,cover: number,kick: number) => void

  constructor() {
    layer.append(...this.actors)
  }

  enter(beat?: Beat): void {
    this.scene.traverse(dispose)
    this.scene = new THREE.Scene()
    layer.hidden = !beat
    layer.dataset.beat = beat?.id ?? ''
    prop.hidden = hazard.hidden = clock.hidden = true
    document.getElementById('cover')!.dataset.surface = beat?.cover ?? ''
    if (!beat) {
      this.animate = undefined
      return
    }
    this.camera = new THREE.PerspectiveCamera(58,innerWidth/innerHeight,.05,250)
    this.animate = stages[beat.chapter](this.scene,this.camera,beat.id)
    for (const body of this.actors) {
      body.hidden = true
      body.lastElementChild!.innerHTML = illustration(beat.id)
    }
    if ('prop' in beat) prop.innerHTML = `${illustration(beat.prop)}<b>Hit ${beat.prop} · +3s</b>`
    if ('hazard' in beat) hazard.textContent = `▼ Duck!   /   ${beat.hazard} ▼`
  }

  draw(office: Office, shift: Shift, beat: Beat): void {
    const aspect = innerWidth/innerHeight
    if (this.camera.aspect!==aspect) {
      this.camera.aspect = aspect
      this.camera.updateProjectionMatrix()
    }
    this.animate!(shift.elapsed,shift.travel,shift.cover,shift.kick)
    office.renderStage(this.scene,this.camera)
    for (const target of shift.targets) position(this.actors[target.slot],target,beat,shift)
    clock.hidden = !beat.duration || shift.moving
    const remaining = `${Math.ceil(beat.duration-shift.elapsed)}s`
    if (clock.textContent!==remaining) clock.textContent = remaining
    hazard.hidden = !shift.warning
    prop.hidden = !shift.propVisible
    if (!prop.hidden) {
      const aim = shift.propAim
      aim.width = Math.min(innerWidth*.26,innerHeight*.21)
      aim.height = aim.width*.72
      aim.x = innerWidth*(.23+(still.matches ? 0 : .05*Math.sin(shift.elapsed)))
      aim.y = innerHeight*.815
      prop.style.width = `${aim.width}px`
      prop.style.transform = `translate(${aim.x}px,${aim.y}px) translate(-50%,-50%)`
    }
  }
}
