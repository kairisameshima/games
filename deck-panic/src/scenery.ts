import * as THREE from 'three'
import { Furniture } from './office'

export class Scenery extends Furniture {
  private scene: THREE.Scene
  private signs = new Map<string,THREE.MeshBasicMaterial>()

  constructor(scene: THREE.Scene) {
    super()
    this.scene = scene
  }

  sign(text: string,x: number,y: number,z: number,width: number,height: number,background: number,foreground: number): void {
    const key = `${text}:${width/height}:${background}:${foreground}`
    let material = this.signs.get(key)
    if (!material) {
      const canvas = document.createElement('canvas')
      canvas.width = Math.min(1024,Math.ceil(128*width/height))
      canvas.height = 128
      const ctx = canvas.getContext('2d')!
      ctx.fillStyle = `#${background.toString(16).padStart(6,'0')}`
      ctx.fillRect(0,0,canvas.width,128)
      ctx.fillStyle = `#${foreground.toString(16).padStart(6,'0')}`
      ctx.textAlign = 'center'
      ctx.font = '900 82px Arial, sans-serif'
      ctx.fillText(text,canvas.width/2,93,canvas.width*.93)
      const map = new THREE.CanvasTexture(canvas)
      map.colorSpace = THREE.SRGBColorSpace
      material = new THREE.MeshBasicMaterial({map})
      this.signs.set(key,material)
    }
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(width,height),material)
    sign.position.set(x,y,z)
    this.scene.add(sign)
  }

  finish(): void { super.finish(this.scene) }
}
