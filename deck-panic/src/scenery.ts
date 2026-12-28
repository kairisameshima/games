import * as THREE from 'three'
import { Builder } from './render/builder'
import { InkMaterial, sky, unshadowedLayer, veilDepth, veilLayer, veilUniforms } from './render/ink'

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
    glslVersion:THREE.GLSL3,
    transparent:true, depthTest:false, depthWrite:false,
    blending:floor ? THREE.NormalBlending : THREE.AdditiveBlending,
    defines:floor ? {FLOOR:''} : {},
    uniforms:veilUniforms,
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
      layout(location = 0) out vec4 outColor;
      ${veilDepth}
      varying vec2 offset;
      varying vec4 lightColor;
      void main() {
        float fade = max(0., 1. - length(offset));
        #ifdef FLOOR
          float visible = behindScene(.004);
        #else
          float visible = behindScene(.35);
        #endif
        outColor = vec4(lightColor.rgb, lightColor.a * fade * fade * visible);
      }`,
  })
  const mesh = new THREE.Mesh(geometry,material)
  // Instances are positioned in the vertex shader, outside the unit quad bounds.
  mesh.frustumCulled = false
  mesh.layers.set(veilLayer)
  return mesh
}

export interface Placement { x?: number; y?: number; z?: number; yaw?: number }

/** Painted view beyond the set. It ignores light, fog and shadow. */
export function backdrop(scene: THREE.Object3D,picture: THREE.Texture,width: number,height: number,{x = 0,y = 0,z = 0,yaw = 0}: Placement): THREE.Mesh {
  const view = new THREE.Mesh(new THREE.PlaneGeometry(width,height),sky(picture))
  view.position.set(x,y,z)
  view.rotation.y = yaw
  view.layers.set(unshadowedLayer)
  scene.add(view)
  return view
}

export class Scenery extends Builder {
  private scene: THREE.Object3D
  private signs = new Map<string,InkMaterial>()
  private halos: LightPatch[] = []
  private pools: LightPatch[] = []

  constructor(scene: THREE.Object3D) {
    super()
    this.scene = scene
  }

  sign(text: string,x: number,y: number,z: number,width: number,height: number,background: number,foreground: number,yaw = 0,glow = .55): void {
    const key = `${text}:${width/height}:${background}:${foreground}:${glow}`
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
      ctx.font = '82px Anton, Arial, sans-serif'
      ctx.fillText(text,canvas.width/2,96,canvas.width*.93)
      const map = new THREE.CanvasTexture(canvas)
      map.colorSpace = THREE.SRGBColorSpace
      map.anisotropy = 4
      material = new InkMaterial({map,glow})
      this.signs.set(key,material)
    }
    this.plane(material,x,y,z,width,height,yaw)
  }

  panel(texture: THREE.Texture,x: number,y: number,z: number,width: number,height: number,yaw = 0,glow = .75): InkMaterial {
    texture.colorSpace = THREE.SRGBColorSpace
    const material = new InkMaterial({map:texture,glow})
    this.plane(material,x,y,z,width,height,yaw).layers.set(unshadowedLayer)
    return material
  }

  glow(x: number,y: number,z: number,width: number,height: number,color: number,opacity: number): void {
    this.halos.push({x,y,z,width,height,tint:new THREE.Color(color),opacity})
  }

  pool(x: number,y: number,z: number,width: number,depth: number,color: number,opacity: number): void {
    this.pools.push({x,y,z,width,height:depth,tint:new THREE.Color(color),opacity})
  }

  dress(): void {
    if (!this.empty) this.finish(this.scene)
    if (this.pools.length) this.scene.add(lightPatches(this.pools,true))
    if (this.halos.length) this.scene.add(lightPatches(this.halos,false))
  }

  private plane(material: InkMaterial,x: number,y: number,z: number,width: number,height: number,yaw: number): THREE.Mesh {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width,height),material)
    mesh.position.set(x,y,z)
    mesh.rotation.y = yaw
    this.scene.add(mesh)
    return mesh
  }
}
