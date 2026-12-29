import * as THREE from 'three'
import { InkMaterial, lampCount, shadowOnlyLayer, shared, unshadowedLayer, veilLayer, veilUniforms } from './ink'
import { brightPass, finishPass, frustum, growPass, inkPass, occlusionPass, shaftPass, shrinkPass, smoothPass } from './passes'
import { Quality } from './quality'

/** Lighting and grading for one location. Colours multiply the painted surface. */
export interface Lighting {
  /** Points toward the sun. */
  sun: readonly [number,number,number]
  sunColor: THREE.ColorRepresentation
  sunStrength?: number
  /** Tint of shaded surfaces facing up and down. */
  skyShade: THREE.ColorRepresentation
  groundShade: THREE.ColorRepresentation
  rim?: THREE.ColorRepresentation
  /** Visible light shafts, 0 to about .5. */
  shafts?: number
  /** Geometry above this height never blocks the sun, so ceilings stay open. */
  ceiling?: number
  shadowReach?: number
  bloom?: number
  saturation?: number
  grade?: number
  /** How far cloud has closed in on the sky itself, 0 to 1. Ordinary fog leaves painted skies alone. */
  mist?: number
  lamps?: readonly (readonly [x: number,y: number,z: number,radius: number])[]
}

/** Momentary screen effects, all 0 at rest. */
export interface ScreenEffects {
  split: number
  hurt: number
  streaks: number
  impact: number
  crouch: number
  fade: number
  focusX: number
  focusY: number
}

export function restingEffects(): ScreenEffects {
  return {split:0,hurt:0,streaks:0,impact:0,crouch:0,fade:0,focusX:.5,focusY:.5}
}

const shadowSize = 2048
const sunDistance = 34
const bloomLevels = 5
const sunUp = new THREE.Vector3(0,1,0)
const toTexture = new THREE.Matrix4().set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1)

export class InkRenderer {
  readonly gl: THREE.WebGLRenderer
  private readonly quality = new Quality()
  private readonly lite = matchMedia('(pointer: coarse)').matches
  private readonly surfaces: THREE.WebGLRenderTarget
  private readonly beauty: THREE.WebGLRenderTarget
  private readonly occluded: THREE.WebGLRenderTarget
  private readonly shafts: THREE.WebGLRenderTarget
  private readonly graded: THREE.WebGLRenderTarget
  private readonly glow: THREE.WebGLRenderTarget[]
  private readonly sunMap: THREE.WebGLRenderTarget
  private readonly sunCamera = new THREE.OrthographicCamera(-1,1,1,-1,1,sunDistance*2)
  /** One pixel that takes in a whole set at once. */
  private readonly speck = new THREE.WebGLRenderTarget(1,1,{count:2})
  private readonly everything = new THREE.OrthographicCamera(-600,600,600,-600,-600,600)
  private readonly occlusion = occlusionPass()
  private readonly shaft = shaftPass(shared.uSunMatrix,shared.uShadowMap)
  private readonly ink = inkPass()
  private readonly bright = brightPass()
  private readonly shrink = shrinkPass()
  private readonly grow = growPass()
  private readonly finish = finishPass()
  private readonly smooth = smoothPass()
  private readonly focus = new THREE.Vector3()
  private readonly forward = new THREE.Vector3()
  private readonly turn = new THREE.Quaternion()
  private readonly lampOrder: { lamp: readonly [number,number,number,number]; distance: number }[] = []
  private lampSource?: Lighting['lamps']
  private readonly blockers: THREE.Mesh[] = []
  private readonly surfacesOf: InkMaterial[] = []

  constructor(canvas: HTMLCanvasElement) {
    this.gl = new THREE.WebGLRenderer({canvas,antialias:false,depth:false,stencil:false,powerPreference:'high-performance'})
    this.gl.autoClear = false
    this.gl.info.autoReset = false
    const halfFloat = this.gl.extensions.has('EXT_color_buffer_half_float') || this.gl.extensions.has('EXT_color_buffer_float')
    const bright = {type:halfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,depthBuffer:false}
    this.surfaces = new THREE.WebGLRenderTarget(1,1,{count:2,samples:this.lite ? 0 : 4,depthTexture:new THREE.DepthTexture(1,1,THREE.UnsignedIntType)})
    // Line groups and folded normals must not blend across a silhouette.
    this.surfaces.textures[1].minFilter = this.surfaces.textures[1].magFilter = THREE.NearestFilter
    this.beauty = new THREE.WebGLRenderTarget(1,1,bright)
    this.graded = new THREE.WebGLRenderTarget(1,1,{depthBuffer:false})
    this.occluded = new THREE.WebGLRenderTarget(1,1,{depthBuffer:false,format:THREE.RedFormat})
    this.shafts = new THREE.WebGLRenderTarget(1,1,{depthBuffer:false,format:THREE.RedFormat})
    this.glow = Array.from({length:bloomLevels},()=>new THREE.WebGLRenderTarget(1,1,bright))
    this.sunMap = new THREE.WebGLRenderTarget(shadowSize,shadowSize,{format:THREE.RedFormat,generateMipmaps:false})
    const sunDepth = new THREE.DepthTexture(shadowSize,shadowSize,THREE.UnsignedIntType)
    sunDepth.compareFunction = THREE.LessEqualCompare
    sunDepth.minFilter = sunDepth.magFilter = THREE.LinearFilter
    this.sunMap.depthTexture = sunDepth
    this.sunCamera.layers.enable(shadowOnlyLayer)
    this.everything.layers.enableAll()
    this.resize()
  }

  resize(): void {
    const density = Math.min(devicePixelRatio,this.lite ? 1.5 : 2)*this.quality.scale
    this.gl.setPixelRatio(density)
    this.gl.setSize(innerWidth,innerHeight,false)
    const {width,height} = this.gl.domElement
    for (const target of [this.surfaces,this.beauty,this.graded]) target.setSize(width,height)
    this.occluded.setSize(Math.ceil(width/2),Math.ceil(height/2))
    this.shafts.setSize(Math.ceil(width/4),Math.ceil(height/4))
    this.glow.forEach((target,level)=>target.setSize(Math.max(2,width>>level+1),Math.max(2,height>>level+1)))
    veilUniforms.uResolution.value.set(width,height)
    // Line weight and dot pitch follow the size of the picture as seen, not its pixel count.
    const size = Math.min(1.4,Math.max(.8,Math.min(innerWidth,innerHeight)/810))
    this.ink.uniforms.uScale.value = this.finish.uniforms.uScale.value = density*size
  }

  /** Trades resolution for frame rate. */
  adapt(frameSeconds: number): void {
    if (this.quality.measure(frameSeconds)) this.resize()
  }

  /** Hands a new set's shapes and pictures to the graphics chip, so that coming into sight costs it nothing. */
  warm(set: THREE.Scene): void {
    this.gl.setRenderTarget(this.speck)
    this.gl.render(set,this.everything)
  }

  render(scene: THREE.Scene,camera: THREE.PerspectiveCamera,look: Lighting,effects: ScreenEffects,seconds: number): void {
    const {gl} = this
    gl.info.reset()
    shared.uTime.value = seconds % 3600
    camera.updateMatrixWorld()
    shared.uEye.value.copy(camera.position)
    const {background} = scene
    if (background instanceof THREE.Color) this.ink.uniforms.uBackground.value.copy(background)
    // The ink pass paints it. Left on the scene, three would clear the outline buffer to its colour as well.
    scene.background = null
    this.lightSun(scene,camera,look)
    this.lightLamps(camera,look)
    this.drawSurfaces(scene,camera)
    this.drawInk(scene,camera,look)
    this.drawVeils(scene,camera)
    scene.background = background
    this.drawBloom()
    this.drawFinish(look,effects,seconds)
  }

  private lightSun(scene: THREE.Scene,camera: THREE.PerspectiveCamera,look: Lighting): void {
    const reach = look.shadowReach ?? 11
    const direction = shared.uSunDirection.value.fromArray(look.sun).normalize()
    camera.getWorldDirection(this.forward)
    this.focus.copy(camera.position).addScaledVector(this.forward.setY(0).normalize(),reach*.62)
    const sun = this.sunCamera
    sun.left = sun.bottom = -reach
    sun.right = sun.top = reach
    sun.up.copy(sunUp)
    sun.position.copy(this.focus).addScaledVector(direction,sunDistance)
    sun.lookAt(this.focus)
    // Move in whole texels so shadow edges hold still while the camera travels.
    const texel = 2*reach/shadowSize
    this.focus.applyQuaternion(this.turn.copy(sun.quaternion).invert())
    this.focus.set(Math.round(this.focus.x/texel)*texel,Math.round(this.focus.y/texel)*texel,this.focus.z).applyQuaternion(sun.quaternion)
    sun.position.copy(this.focus).addScaledVector(direction,sunDistance)
    sun.updateProjectionMatrix()
    sun.updateMatrixWorld()
    shared.uSunMatrix.value.copy(toTexture).multiply(sun.projectionMatrix).multiply(sun.matrixWorldInverse)
    shared.uShadowTexel.value = 1/shadowSize
    shared.uShadowCeiling.value = this.shaft.uniforms.uShadowCeiling.value = look.ceiling ?? 1e4
    shared.uShadowMap.value = this.sunMap.depthTexture!
    this.gl.setRenderTarget(this.sunMap)
    this.gl.clear()
    this.disguise(scene)
    this.gl.render(scene,sun)
    for (const [i,mesh] of this.blockers.entries()) mesh.material = this.surfacesOf[i]
    this.blockers.length = this.surfacesOf.length = 0
  }

  /** Swaps everything the sun can see to the material that only casts a shadow. */
  private disguise(object: THREE.Object3D): void {
    if (!object.visible) return
    if (object instanceof THREE.Mesh && object.material instanceof InkMaterial && object.layers.test(this.sunCamera.layers)) {
      this.blockers.push(object)
      this.surfacesOf.push(object.material)
      object.material = object.material.caster
    }
    for (const child of object.children) this.disguise(child)
  }

  private lightLamps(camera: THREE.PerspectiveCamera,look: Lighting): void {
    if (this.lampSource!==look.lamps) {
      this.lampSource = look.lamps
      this.lampOrder.length = 0
      for (const lamp of look.lamps ?? []) this.lampOrder.push({lamp,distance:0})
    }
    for (const entry of this.lampOrder) {
      const [x,y,z] = entry.lamp
      entry.distance = Math.hypot(x-this.focus.x,y-camera.position.y,z-this.focus.z)
    }
    this.lampOrder.sort((a,b)=>a.distance-b.distance)
    // The last slot fades with distance so lamps never pop as the list reorders.
    const limit = this.lampOrder[lampCount]?.distance ?? Infinity
    for (let i=0;i<lampCount;i++) {
      const entry = this.lampOrder[i]
      const slot = shared.uLamps.value[i]
      if (!entry) slot.set(0,-1e4,0,1)
      else slot.set(entry.lamp[0],entry.lamp[1],entry.lamp[2],entry.lamp[3]*Math.min(1,Math.max(.01,(limit-entry.distance)/3)))
    }
  }

  private drawSurfaces(scene: THREE.Scene,camera: THREE.PerspectiveCamera): void {
    camera.layers.set(0)
    camera.layers.enable(unshadowedLayer)
    this.gl.setRenderTarget(this.surfaces)
    this.gl.setClearColor(0,0)
    this.gl.clear()
    this.gl.render(scene,camera)
    veilUniforms.uSceneDepth.value = this.surfaces.depthTexture
    veilUniforms.uDepthRange.value.set(camera.near,camera.far)
    frustum.value.set(1/camera.projectionMatrix.elements[0],1/camera.projectionMatrix.elements[5])
  }

  private drawInk(scene: THREE.Scene,camera: THREE.PerspectiveCamera,look: Lighting): void {
    const {gl} = this
    this.occlusion.uniforms.uLines.value = this.surfaces.textures[1]
    this.occlusion.draw(gl,this.occluded)
    const strength = this.lite ? 0 : look.shafts ?? 0
    if (strength) {
      this.shaft.uniforms.uViewToWorld.value.copy(camera.matrixWorld)
      this.shaft.uniforms.uShaftReach.value = (look.shadowReach ?? 11)*1.5
      this.shaft.draw(gl,this.shafts)
    }
    const {uniforms} = this.ink
    uniforms.uPaint.value = this.surfaces.textures[0]
    uniforms.uLines.value = this.surfaces.textures[1]
    uniforms.uOcclusion.value = this.occluded.texture
    uniforms.uShafts.value = this.shafts.texture
    uniforms.uViewToWorld.value.setFromMatrix4(camera.matrixWorld)
    uniforms.uSunView.value.copy(shared.uSunDirection.value).transformDirection(camera.matrixWorldInverse)
    uniforms.uSunColor.value.set(look.sunColor).multiplyScalar(look.sunStrength ?? 1.12)
    uniforms.uSkyShade.value.set(look.skyShade)
    uniforms.uGroundShade.value.set(look.groundShade)
    uniforms.uRim.value.set(look.rim ?? look.sunColor)
    uniforms.uShaftColor.value.set(look.sunColor).multiplyScalar(strength)
    uniforms.uMist.value = look.mist ?? 0
    if (scene.fog instanceof THREE.Fog) {
      uniforms.uFogColor.value.copy(scene.fog.color)
      uniforms.uFogRange.value.set(scene.fog.near,scene.fog.far)
    }
    this.ink.draw(gl,this.beauty)
  }

  private drawVeils(scene: THREE.Scene,camera: THREE.PerspectiveCamera): void {
    camera.layers.set(veilLayer)
    this.gl.setRenderTarget(this.beauty)
    this.gl.render(scene,camera)
    camera.layers.set(0)
  }

  private drawBloom(): void {
    const {gl,glow} = this
    this.bright.uniforms.uSource.value = this.beauty.texture
    this.bright.uniforms.uTexel.value.set(.5/glow[0].width,.5/glow[0].height)
    this.bright.draw(gl,glow[0])
    for (let level=1;level<bloomLevels;level++) {
      this.shrink.uniforms.uSource.value = glow[level-1].texture
      this.shrink.uniforms.uTexel.value.set(1/glow[level-1].width,1/glow[level-1].height)
      this.shrink.draw(gl,glow[level])
    }
    for (let level=bloomLevels-1;level>0;level--) {
      this.grow.uniforms.uSource.value = glow[level].texture
      this.grow.uniforms.uTexel.value.set(.5/glow[level].width,.5/glow[level].height)
      this.grow.draw(gl,glow[level-1])
    }
  }

  private drawFinish(look: Lighting,effects: ScreenEffects,seconds: number): void {
    const {uniforms} = this.finish
    uniforms.uSource.value = this.beauty.texture
    uniforms.uBloom.value = this.glow[0].texture
    uniforms.uTime.value = seconds % 600
    uniforms.uBloomStrength.value = look.bloom ?? .5
    uniforms.uSaturation.value = look.saturation ?? 1.06
    uniforms.uGrade.value.set(look.grade ?? 0xffffff)
    uniforms.uSplit.value = effects.split
    uniforms.uHurt.value = effects.hurt
    uniforms.uStreaks.value = effects.streaks
    uniforms.uImpact.value = effects.impact
    uniforms.uCrouch.value = effects.crouch
    uniforms.uFade.value = effects.fade
    uniforms.uFocus.value.set(effects.focusX,effects.focusY)
    const dense = this.gl.getPixelRatio()>=1.6
    this.finish.draw(this.gl,dense ? null : this.graded)
    if (dense) return
    this.smooth.uniforms.uSource.value = this.graded.texture
    this.smooth.uniforms.uTexel.value.set(1/this.graded.width,1/this.graded.height)
    this.smooth.draw(this.gl,null)
  }
}
