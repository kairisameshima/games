import * as THREE from 'three'
import { Furniture } from './office'

interface LightPatch {
  x: number; y: number; z: number
  width: number; height: number
  tint: THREE.Color; opacity: number
}

// One draw per surface type. Halos face the camera; floor washes and contact
// shadows stay on the ground. Neither writes depth or blocks a shot.
function lightPatches(patches: LightPatch[], floor: boolean): THREE.Mesh {
  const geometry = new THREE.InstancedBufferGeometry()
  geometry.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0, 1,-1,0, 1,1,0, -1,1,0],3))
  geometry.setIndex([0,1,2,0,2,3])
  const centers = new Float32Array(patches.length*3)
  const sizes = new Float32Array(patches.length*2)
  const colors = new Float32Array(patches.length*4)
  patches.forEach(({x,y,z,width,height,tint,opacity},i)=>{
    centers[3*i] = x
    centers[3*i+1] = y
    centers[3*i+2] = z
    sizes[2*i] = width*.5
    sizes[2*i+1] = height*.5
    tint.toArray(colors,4*i)
    colors[4*i+3] = opacity
  })
  geometry.instanceCount = patches.length
  geometry.setAttribute('center',new THREE.InstancedBufferAttribute(centers,3))
  geometry.setAttribute('radius',new THREE.InstancedBufferAttribute(sizes,2))
  geometry.setAttribute('tint',new THREE.InstancedBufferAttribute(colors,4))
  const material = new THREE.ShaderMaterial({
    transparent:true, depthWrite:false,
    blending:floor ? THREE.NormalBlending : THREE.AdditiveBlending,
    defines:{FLOOR:floor},
    vertexShader:`
      attribute vec3 center;
      attribute vec2 radius;
      attribute vec4 tint;
      varying vec2 offset;
      varying vec4 lightColor;
      void main() {
        offset = position.xy;
        lightColor = tint;
        vec2 corner = offset * radius;
        #ifdef FLOOR
          vec4 view = modelViewMatrix * vec4(center + vec3(corner.x, 0., -corner.y), 1.);
        #else
          vec4 view = modelViewMatrix * vec4(center, 1.);
          view.xy += corner;
        #endif
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader:`
      varying vec2 offset;
      varying vec4 lightColor;
      void main() {
        float fade = max(0., 1. - length(offset));
        gl_FragColor = vec4(lightColor.rgb, lightColor.a * fade * fade);
        #include <colorspace_fragment>
      }`,
  })
  const mesh = new THREE.Mesh(geometry,material)
  // Instances are positioned in the vertex shader, outside the unit quad bounds.
  mesh.frustumCulled = false
  return mesh
}

export class Scenery extends Furniture {
  private scene: THREE.Scene
  private signs = new Map<string,THREE.MeshBasicMaterial>()
  private halos: LightPatch[] = []
  private pools: LightPatch[] = []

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

  panel(texture: THREE.Texture,x: number,y: number,z: number,width: number,height: number,yaw = 0): void {
    texture.colorSpace = THREE.SRGBColorSpace
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width,height),new THREE.MeshBasicMaterial({map:texture}))
    mesh.position.set(x,y,z)
    mesh.rotation.y = yaw
    this.scene.add(mesh)
  }

  glow(x: number,y: number,z: number,width: number,height: number,color: number,opacity: number): void {
    this.halos.push({x,y,z,width,height,tint:new THREE.Color(color),opacity})
  }

  pool(x: number,y: number,z: number,width: number,depth: number,color: number,opacity: number): void {
    this.pools.push({x,y,z,width,height:depth,tint:new THREE.Color(color),opacity})
  }

  finish(): void {
    super.finish(this.scene)
    if (this.pools.length) this.scene.add(lightPatches(this.pools,true))
    if (this.halos.length) this.scene.add(lightPatches(this.halos,false))
  }
}
