import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { randomStream, tau } from './basin.ts'
import type { Expedition } from './expedition.ts'
import { height } from './sand.ts'

const treadRadius = 1.266
const straight = 4.8
const beltLength = 2*straight + tau*treadRadius
const pads = 40
const bogieX = 3.86
const bogieZ = 4.1
const local = new THREE.Object3D()
const shadow = new THREE.Color(0x5d312b)
const grain = new THREE.Color()

function track(): THREE.InstancedMesh {
  const belt = new THREE.InstancedMesh(new THREE.BoxGeometry(1.94,.211,.393),new THREE.MeshLambertMaterial(),pads)
  for (let i = 0; i < pads; i++) belt.setColorAt(i, grain.set(i%4 ? 0x3b393b : 0x57504b))
  belt.castShadow = belt.receiveShadow = true
  belt.frustumCulled = false
  return belt
}

function rotateBelt(belt: THREE.InstancedMesh, travel: number): void {
  for (let i = 0; i < pads; i++) {
    let p = (i/pads*beltLength + travel%beltLength + beltLength) % beltLength
    const sign = p < beltLength*.5 ? 1 : -1
    if (sign < 0) p -= beltLength*.5
    if (p <= straight) {
      local.position.set(0, -sign*treadRadius, sign*(p-straight*.5))
      local.rotation.x = 0
    } else {
      const theta = (p-straight)/treadRadius
      local.position.set(0,-sign*Math.cos(theta)*treadRadius,sign*(straight*.5+Math.sin(theta)*treadRadius))
      local.rotation.x = -theta
    }
    local.updateMatrix()
    belt.setMatrixAt(i,local.matrix)
  }
  belt.instanceMatrix.needsUpdate = true
}

function pennant(): THREE.Mesh<THREE.PlaneGeometry, THREE.MeshLambertMaterial> {
  const cloth = new THREE.PlaneGeometry(4.7,1.05,24,4)
  const colors = []
  for (let i = 0; i < cloth.attributes.uv.count; i++) {
    const u = cloth.attributes.uv.getX(i)
    const v = cloth.attributes.uv.getY(i)
    const ribbon = u - .18*Math.abs(v-.5)
    grain.set(ribbon > .13 && ribbon < .20 || ribbon > .255 && ribbon < .29 ? 0xffe7af : 0xe73114)
    colors.push(grain.r,grain.g,grain.b)
  }
  cloth.setAttribute('color',new THREE.Float32BufferAttribute(colors,3))
  const mesh = new THREE.Mesh(cloth,new THREE.MeshLambertMaterial({side:THREE.DoubleSide,vertexColors:true}))
  mesh.position.set(-2.63,11.02,6.67)
  mesh.frustumCulled = false
  return mesh
}

function plumeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 96
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(48,48,0,48,48,48)
  gradient.addColorStop(0,'#fff')
  gradient.addColorStop(.45,'#ffffff94')
  gradient.addColorStop(1,'#ffffff00')
  ctx.fillStyle = gradient
  ctx.fillRect(0,0,96,96)
  return new THREE.CanvasTexture(canvas)
}

// Each strip conforms to the sampled terrain. Its ridges are texture-space, not individual draw calls.
function imprint(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 64
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#ffffff57'
  ctx.fillRect(3,0,122,64)
  ctx.fillStyle = '#ffffffbd'
  for (let y = 0; y < 64; y += 32) {
    ctx.fillRect(6,y+3,116,16)
    ctx.clearRect(60,y+3,8,16)
  }
  ctx.fillStyle = '#ffffffa2'
  ctx.fillRect(2,0,4,64)
  ctx.fillRect(122,0,4,64)
  return new THREE.CanvasTexture(canvas)
}

const markCount = 260
class Wake {
  private marks = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.03,1.04), new THREE.MeshBasicMaterial({
    map:imprint(),color:shadow,transparent:true,opacity:.55,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
  }),markCount)
  private markIndex = 0
  private last = new THREE.Vector3()
  private random = randomStream(25)
  private texture = plumeTexture()
  private cloud = Array.from({length:58}, () => {
    const puff = new THREE.Sprite(new THREE.SpriteMaterial({ map:this.texture, transparent:true, opacity:0, depthWrite:false, color:0xffcc91 }))
    puff.visible = false
    return { puff, life:0, speed:0, dx:0 }
  })
  private next = 0
  private density = 0

  constructor(scene: THREE.Scene) {
    this.marks.count = 0
    this.marks.frustumCulled = false
    scene.add(this.marks)
    for (const particle of this.cloud) scene.add(particle.puff)
  }

  private stamp(x: number, z: number, heading: number): void {
    const dx = Math.sin(heading)*.5, dz = -Math.cos(heading)*.5
    const pitch = Math.atan(height(x+dx,z+dz) - height(x-dx,z-dz))
    const roll = Math.atan(height(x-dz,z+dx) - height(x+dz,z-dx))
    local.position.set(x,height(x,z)+.055,z)
    local.rotation.set(pitch,-heading,roll,'YXZ')
    local.rotateX(-Math.PI/2)
    local.updateMatrix()
    this.marks.setMatrixAt(this.markIndex,local.matrix)
    this.markIndex = (this.markIndex+1)%markCount
    this.marks.count = Math.min(this.marks.count+1,markCount)
    this.marks.instanceMatrix.needsUpdate = true
  }

  update(game: Expedition, dt: number): void {
    const { x,z,heading } = game.book
    const sin = Math.sin(heading), cos = Math.cos(heading)
    if (Math.abs(game.speed) > .05) {
      if (Math.hypot(this.last.x-x,this.last.z-z) > 3) this.last.set(x,0,z)
      const delta = Math.hypot(this.last.x-x,this.last.z-z)
      if (delta > .88) {
        this.last.lerp(local.position.set(x,0,z),.88/delta)
        for (const s of [-1,1]) this.stamp(this.last.x+s*bogieX*cos,this.last.z+s*bogieX*sin,heading)
      }
    }
    this.density += dt*(Math.abs(game.speed)*1.9+Math.abs(game.turnRate)*7)
    while (this.density >= 1) {
      this.density--
      const particle = this.cloud[this.next]
      const side = (this.next%2 ? 1 : -1)*bogieX
      this.next = (this.next+1) % this.cloud.length
      const tail = Math.sign(game.speed)*6.7
      const px = x+side*cos-tail*sin, pz = z+side*sin+tail*cos
      particle.puff.position.set(px,height(px,pz)+.26,pz)
      particle.puff.visible = true
      particle.life = 1
      particle.speed = .38 + .29*this.random()
      particle.dx = 1.6+this.random()*2
    }
    for (const particle of this.cloud) {
      if (!particle.puff.visible) continue
      particle.life -= dt*particle.speed
      const {puff,life} = particle
      puff.visible = life > 0
      puff.position.x -= particle.dx*dt
      puff.position.y += dt*1.26
      puff.material.opacity = Math.max(0,life)*.36
      puff.scale.set(10-8*life,6.7-5*life,1)
    }
  }
}

export async function makeCrawler(scene: THREE.Scene): Promise<Crawler> {
  const asset = await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}morrow.glb`)
  return new Crawler(scene,asset.scene)
}

export class Crawler {
  readonly root = new THREE.Group()
  readonly body: THREE.Group
  private trucks: { pod: THREE.Object3D; belt: THREE.InstancedMesh; travel: number }[] = []
  private flag = pennant()
  private dish: THREE.Object3D
  private wake: Wake
  private lastCargo = -1
  private cargo = new THREE.Group()
  private shields = new THREE.Mesh(new THREE.SphereGeometry(12,48,24),new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,side:THREE.DoubleSide,
    vertexShader:`varying vec3 pos; varying vec3 n;
      void main(){ vec4 p=modelViewMatrix*vec4(position,1.); pos=p.xyz; n=normalMatrix*normal; gl_Position=projectionMatrix*p; }`,
    fragmentShader:`varying vec3 pos; varying vec3 n;
      void main(){ float edge = 1.-abs(dot(normalize(pos),normalize(n))); gl_FragColor=vec4(.3,.95,1.,.045+.5*pow(edge,3.)); }`,
  }))

  constructor(scene: THREE.Scene, model: THREE.Group) {
    this.body = model
    this.wake = new Wake(scene)
    const paint = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.77,metalness:.06})
    const lights = new THREE.MeshBasicMaterial({vertexColors:true})
    const windows = new THREE.MeshPhongMaterial({color:0x2a6575, specular:0xffd3a2, shininess:28})
    windows.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
        vec3 rays = transformDirectionByInverseViewMatrix(reflect(-normalize(vViewPosition),normal),viewMatrix);
        vec3 tint = mix(vec3(.025,.043,.069),vec3(.175,.47,.55),smoothstep(.15,.71,rays.y));
        tint += vec3(1.,.64,.32)*pow(max(0.,dot(rays,normalize(vec3(.94,.23,-.21)))),28.);
        outgoingLight = outgoingLight*.47+tint;
        #include <opaque_fragment>
      `)
    }
    model.traverse(child => {
      if (!(child instanceof THREE.Mesh)) return
      child.castShadow = child.receiveShadow = true
      child.material = child.name === 'Lights' ? lights : child.name === 'Glass' ? windows : paint
    })
    this.dish = model.getObjectByName('Scanner')!
    this.root.add(model,this.shields)
    scene.add(this.root)
    model.add(this.flag,this.cargo)
    for (const name of ['Port','Starboard']) {
      const front = model.getObjectByName(name)!
      for (const z of [bogieZ,-bogieZ]) {
        const pod = z > 0 ? front.clone() : front
        pod.position.z = z
        this.root.add(pod)
        const belt = track()
        pod.add(belt)
        this.trucks.push({pod,belt,travel:0})
      }
    }
    const cases = new THREE.BoxGeometry(.96,.78,.92)
    const straps = new THREE.BoxGeometry(.12,.794,.94)
    const strapMat = new THREE.MeshLambertMaterial({color:0x404551})
    for (let i = 0; i < 6; i++) {
      const crate = new THREE.Mesh(cases,new THREE.MeshLambertMaterial({color:i%2 ? 0xcb6731 : 0xe6b449}))
      crate.position.set(-3.28,6.04+.8*Math.floor(i/3),.49+i%3*1.03)
      crate.castShadow = true
      crate.add(new THREE.Mesh(straps,strapMat))
      this.cargo.add(crate)
    }
  }

  update(game: Expedition, dt: number): void {
    const { x,z,heading,cargo } = game.book
    const s = Math.sin(heading), c = Math.cos(heading)
    const ground = height(x,z)
    this.root.position.set(x,ground,z)
    this.root.rotation.y = -heading
    this.root.visible = game.phase !== 'scope'
    this.shields.visible = game.phase === 'defend' && game.protected
    let roll = 0, pitch = 0, average = 0
    for (const truck of this.trucks) {
      const p = truck.pod.position
      const px = x+p.x*c-p.z*s, pz = z+p.x*s+p.z*c
      const front = height(px+s*2.4,pz-c*2.4)
      const back = height(px-s*2.4,pz+c*2.4)
      const y = (front+back)*.5-ground
      p.y = y+1.34
      truck.pod.rotation.x = Math.atan2(front-back,4.8)
      average += y*.25
      roll += y/p.x*.25
      pitch -= y/p.z*.25
      if (game.speed || game.turnRate || !truck.belt.instanceMatrix.version) {
        truck.travel += (game.speed-game.turnRate*p.x)*dt
        local.rotation.set(0,0,0)
        rotateBelt(truck.belt,truck.travel)
      }
    }
    this.body.position.y = average+.027*Math.sin(game.time*3)
    this.body.rotation.set(Math.atan(pitch)*.92,0,Math.atan(roll)*.88-game.turnRate*.019)
    this.dish.rotation.y = game.phase === 'scope' ? heading-game.scope : .7+game.time*.31
    const {position,uv} = this.flag.geometry.attributes
    for (let i = 0; i < position.count; i++) {
      const u = uv.getX(i), v = uv.getY(i)
      const flap = Math.sin(9*u-game.time*5.2)*u
      position.setXYZ(i,-u*2.48-flap*.28,(v-.5)*(1.18-.73*u)+flap*.22-u*.37,u*(3.65+.03*game.speed)+flap*.21)
    }
    position.needsUpdate = true
    this.flag.geometry.computeVertexNormals()
    if (cargo.length !== this.lastCargo) {
      this.lastCargo = cargo.length
      this.cargo.children.forEach((item,i) => { item.visible = i < cargo.length })
    }
    this.wake.update(game,dt)
  }
}
