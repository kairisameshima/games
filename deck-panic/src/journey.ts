import * as THREE from 'three'
import { airport } from './airport'
import { dinner } from './dinner'
import { alps } from './alps'
import { closing } from './closing'
import { Banker } from './cast'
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

function dispose(node: THREE.Object3D): void {
  if (!(node instanceof THREE.Mesh || node instanceof THREE.Line || node instanceof THREE.Points || node instanceof THREE.Sprite)) return
  if (node instanceof THREE.InstancedMesh) node.dispose()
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
  private actors = new Map<Target,Banker>()
  private ray = new THREE.Raycaster()
  private cursor = new THREE.Vector2()
  private animate?: (elapsed: number,travel: number,cover: number,kick: number) => void

  enter(beat?: Beat): void {
    this.scene.traverse(dispose)
    this.actors.clear()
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
    if ('prop' in beat) prop.innerHTML = `${illustration(beat.prop)}<b>Hit ${beat.prop} · +3s</b>`
    if ('hazard' in beat) hazard.textContent = `▼ Duck!   /   ${beat.hazard} ▼`
  }

  readonly pick = (x: number,y: number): Target | undefined => {
    this.cursor.set(x/innerWidth*2-1,1-y/innerHeight*2)
    this.ray.setFromCamera(this.cursor,this.camera)
    for (const {object} of this.ray.intersectObjects(this.scene.children)) {
      if (!(object instanceof THREE.Mesh) || object.material.transparent) continue
      let root: THREE.Object3D = object
      while (root.parent && root.parent!==this.scene) root = root.parent
      const target: Target | undefined = root.userData.target
      return target && target.hits && target.rise>.32 ? target : undefined
    }
    return undefined
  }

  draw(office: Office, shift: Shift, beat: Beat): void {
    const camera = this.camera
    const aspect = innerWidth/innerHeight
    if (camera.aspect!==aspect) {
      camera.aspect = aspect
      camera.updateProjectionMatrix()
    }
    this.animate!(shift.elapsed,shift.travel,shift.cover,shift.kick)
    // Keep both lanes in view on portrait screens without sliding actors along the floor.
    const zoom = Math.min(1,Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*aspect/.79)
    if (zoom!==camera.zoom) {
      camera.zoom = zoom
      camera.updateProjectionMatrix()
    }
    camera.updateMatrixWorld()
    for (const target of shift.targets) {
      let actor = this.actors.get(target)
      if (!target.rise) {
        if (actor) {
          this.scene.remove(actor.root)
          actor.root.traverse(dispose)
          this.actors.delete(target)
        }
        continue
      }
      if (!actor) {
        actor = new Banker(target,beat,shift.elapsed,camera)
        this.actors.set(target,actor)
        this.scene.add(actor.root)
      }
      actor.pose(target,camera)
    }
    office.renderStage(this.scene,camera)
    layer.classList.toggle('held',this.actors.size>0)
    clock.hidden = !beat.duration || shift.moving
    const remaining = `${shift.requestsLeft} left`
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
