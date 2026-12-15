import * as THREE from 'three'
import skyline from './skyline.svg'
import { portraits } from './bankers'

export const floors = ['The bullpen', 'Capital markets', 'Mergers & acquisitions', 'The deal room', 'Executive suite']
const accents = [0x25d7c9, 0xffb040, 0xf35d7c, 0x9c91ff, 0xffce55]
const ink = 0x141933
const spacing = 10
const eyeHeight = 1.62
const deskHeight = 1.23
const lastStop = floors.length - 1
const yaw = [1, -1, 1, -1, 0].map(side => side * Math.PI / 2)
const loader = new THREE.TextureLoader()
const plane = new THREE.PlaneGeometry()

// Bake the static furniture into one vertex-colored mesh per bay.
export class Furniture {
  private positions: number[] = []
  private colors: number[] = []
  private indices: number[] = []

  box(x: number, y: number, z: number, w: number, h: number, d: number, color: number): void {
    const tint = new THREE.Color(color)
    const corners = [
      [x-w/2,y-h/2,z-d/2], [x+w/2,y-h/2,z-d/2], [x+w/2,y+h/2,z-d/2], [x-w/2,y+h/2,z-d/2],
      [x-w/2,y-h/2,z+d/2], [x+w/2,y-h/2,z+d/2], [x+w/2,y+h/2,z+d/2], [x-w/2,y+h/2,z+d/2],
    ]
    for (const [a,b,c,e,light] of [[4,5,6,7,.77],[1,0,3,2,.62],[0,4,7,3,.5],[5,1,2,6,.39],[3,7,6,2,1],[0,1,5,4,.3]]) {
      const start = this.positions.length / 3
      for (const corner of [a,b,c,e]) {
        this.positions.push(...corners[corner])
        this.colors.push(tint.r * light, tint.g * light, tint.b * light)
      }
      this.indices.push(start,start+1,start+2,start,start+2,start+3)
    }
  }

  finish(parent: THREE.Object3D): void {
    const shape = new THREE.BufferGeometry()
    shape.setAttribute('position', new THREE.Float32BufferAttribute(this.positions, 3))
    shape.setAttribute('color', new THREE.Float32BufferAttribute(this.colors, 3))
    shape.setIndex(this.indices)
    parent.add(new THREE.Mesh(shape, new THREE.MeshBasicMaterial({ vertexColors: true })))
  }
}

function panel(parent: THREE.Object3D, map: THREE.Texture, x: number, y: number, z: number, w: number, h: number): THREE.Mesh {
  map.colorSpace = THREE.SRGBColorSpace
  const surface = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map, alphaTest: .4 }))
  surface.scale.set(w, h, 1)
  surface.position.set(x, y, z)
  parent.add(surface)
  return surface
}

function display(label: string, accent: number, chart: boolean): THREE.Texture {
  const screen = document.createElement('canvas')
  screen.width = 768
  screen.height = chart ? 432 : 86
  const ctx = screen.getContext('2d')!
  ctx.fillStyle = '#10142d'
  ctx.fillRect(0, 0, screen.width, screen.height)
  ctx.fillStyle = '#' + accent.toString(16).padStart(6, '0')
  ctx.fillRect(0, 0, 12, screen.height)
  ctx.font = 'bold 44px sans-serif'
  ctx.fillText(label.toUpperCase(), 31, 58, 710)
  if (chart) {
    ctx.fillStyle = '#414d75'
    for (let y = 90; y < 400; y += 54) ctx.fillRect(24, y, 724, 2)
    for (let x = 30; x < 740; x += 60) ctx.fillRect(x, 88, 2, 301)
    for (let i = 0; i < 32; i++) {
      const y = 294 - i * 4 + Math.sin(i * .5) * 44 + Math.cos(3 * i) * 18
      ctx.fillStyle = i % 5 < 2 ? '#ff5b72' : '#49ead7'
      ctx.fillRect(38 + i*22, y-33, 4, 89)
      ctx.fillRect(33 + i*22, y-18, 14, 48)
    }
    ctx.fillStyle = '#fff5c2'
    ctx.font = 'bold 22px monospace'
    ctx.fillText('COFFEE +8.02     SLEEP -94.5     BONUS -0.01', 32, 413)
  }
  return new THREE.CanvasTexture(screen)
}

function backdrop(f: Furniture, room: THREE.Group, index: number, city: THREE.Texture): void {
  if (index === 1) {
    f.box(0,2.2,-8.25,10,4.4,.22,ink)
    const tickers = ['TIME OFF  -81%', 'EPS   +24%', 'PTO   -99%', 'COFFEE   +88%', 'SLEEP   -63%', 'INDEX   +3%']
    for (const [i,ticker] of tickers.entries()) {
      const x = (i%3-1)*3.25
      panel(room,display(ticker,i%2 ? 0x40efb5 : 0xff547a,true),x,i<3 ? 3.15 : 1.19,-8.1,3.1,1.8)
    }
    return
  }
  if (index === 3) {
    f.box(0,2.2,-8.26,10,4.4,.25,0x6f3a4a)
    for (let x=-4.8; x<5; x+=.6) f.box(x,2.2,-8.1,.04,4.4,.12,ink)
    f.box(0,2.11,-8,5.8,2.84,.24,ink)
    f.box(0,2.11,-7.84,5.68,2.71,.12,0xfffce1)
    for (let i=0; i<9; i++) {
      const height = .4 + .17*i + Math.sin(i)*.26
      f.box(-2.24+i*.54,1+height/2,-7.74,.33,height,.08,i<6 ? 0x3878bd : 0x189385)
    }
    f.box(0,.99,-7.72,5,.047,.04,ink)
    return
  }
  const windows = panel(room, city, 0, 2.35, -8.8, 13.6, 6.8)
  if (index === 2) {
    windows.position.x = -1.7
    for (let i=0; i<8; i++) f.box(0,4.18-i*.21,-8,10,.089,.22,0xdab497)
  }
  if (index === lastStop) {
    windows.position.x = 1.6
    for (const side of [-1,1]) {
      f.box(side*3.93,2.2,-8,2.63,4.4,.38,0x442946)
      for (let i=0; i<6; i++) f.box(side*(2.66+i*.4),2.2,-7.78,.064,4.4,.14,0xfbb963)
      f.box(side*3.5,2.6,-7.61,.44,1.4,.36,0xffcb69)
      f.box(side*3.5,2.6,-7.4,.29,1.32,.12,0xfffbd2)
    }
  }
  for (let i = -4; i <= 4; i++) {
    f.box(i*1.26,2.2,-8.36,.076,4.4,.18,ink)
    f.box(i*1.26-.04,2.2,-8.25,.014,4.4,.014,0xffbb92)
  }
  for (const y of [.64,3.58,4.25]) f.box(0,y,-8.37,10,.07,.21,ink)
}

function workstation(f: Furniture, room: THREE.Group, screen: THREE.Texture, x: number, z: number, side: number, accent: number, executive: boolean): void {
  const wood = executive ? 0xac5a48 : 0x889cbc
  f.box(x,.03,z,2.85,.04,1.9,0x232749)
  f.box(x,.48,z,2.56,.96,1.02,wood)
  f.box(x,1,z,2.7,.1,1.17,ink)
  f.box(x,1.05,z,2.68,.06,1.15,executive ? 0xffb269 : 0xfed5ab)
  f.box(x,.66,z+.48,2.64,1.11,.12,executive ? 0x793e41 : 0x586692)
  f.box(x,deskHeight-.03,z+.48,2.68,.06,.15,ink)
  f.box(x,1.17,z+.55,2.55,.024,.02,accent)
  f.box(x, .64, z+.55,2.39,.83,.03,executive ? 0x99534a : 0x677da2)
  if (executive) {
    f.box(x,.88,z+.57,1.12,.24,.05,ink)
    for (let i=0;i<3;i++) f.box(x-.4+i*.06,.85+i*.015,z+.6,.04,.06+i*.03,.01,0xffca5f)
    f.box(x+.1,.91,z+.6,.7,.038,.01,0xffd080)
    f.box(x+.02,.84,z+.6,.54,.019,.01,0xffd080)
  } else {
    for (let i=0;i<3;i++) {
      const noteX = x+side*(.24+i*.24)
      const noteY = .92-.06*(i%2)
      f.box(noteX,noteY,z+.58,.22,.21,.015,[0xffeb6b,0x83ffdd,0xff96ab][i])
      f.box(noteX,noteY+.035,z+.59,.16,.018,.008,0x42455d)
      f.box(noteX-.02,noteY-.01,z+.59,.12,.012,.008,0x42455d)
    }
  }
  f.box(x+side*1.3,.68,z-.28,.09,1.35,1.64,wood)
  f.box(x+side*1.3,1.37,z-.28,.11,.05,1.64,ink)
  const mx = x + side * .96
  f.box(mx,1.28,z,.08,.42,.1,ink)
  f.box(mx,1.59,z,.98,.63,.1,ink)
  panel(room, screen, mx,1.59,z+.051,.91,.52)
  for (let i = 0; i < 3; i++) {
    f.box(x-side*.91,1.11+i*.055,z,.52,.05,.55,i===1 ? accent : 0xfff6e2)
  }
  f.box(x-side*.88,1.36,z,.16,.23,.16,0xfff8dc)
  f.box(x-side*.88,1.48,z,.13,.012,.13,0x552736)
  f.box(x-side*1.0,1.37,z,.08,.1,.05,0xfff5e1)
  for (let i=0; i<3; i++) f.box(mx-.16+i*.13,1.31-i*.05,z+.057,.116,.135,.01,[0xffdc62,0xff8987,0x62ffdc][i])
  f.box(x,.7,z-1.4,.78,1.4,.2,ink)
}

function furnishBay(parent: THREE.Scene, city: THREE.Texture, index: number, active: boolean): THREE.Group {
  const room = new THREE.Group()
  room.position.z = -spacing * index
  room.rotation.y = yaw[index] + (active ? 0 : Math.PI)
  parent.add(room)
  const f = new Furniture()
  const executive = index >= 3
  const accent = accents[index]
  const screen = display(index % 2 ? 'BBX   12,048.63' : 'B&B   MARKETS', accent, true)
  backdrop(f,room,index,city)
  f.box(0,.29,-8.1,10,.6,.64,0x303b67)
  f.box(0,.6,-8.1,10,.07,.73,0xe8ad94)
  for (const side of [-1,1]) {
    f.box(side*4.94,2.2,-5.25,.12,4.4,6.8,executive ? 0x8f5050 : 0x475484)
    f.box(side*4.9,2.2,-1.96,.22,4.4,.36,ink)
    for (let i=0;i<5;i++) {
      f.box(side*4.83,2.2,-2.08-i*1.23,.14,4.4,.06,ink)
    }
    f.box(side*3.34,.73,-6.8,1.7,1.46,.83,0x485680)
    for (let i=0;i<3;i++) {
      f.box(side*3.34,.28+i*.45,-6.37,1.48,.41,.04,0x98aacc)
      f.box(side*3.34,.33+i*.45,-6.33,.46,.06,.04,ink)
    }
    if (index===2 || index===lastStop) {
      f.box(side*3.34,1.69,-6.75,.62,.47,.54,0xed8f55)
      for (let i=-3; i<=3; i++) {
        const height = 1.34 - .29*Math.abs(i)
        f.box(side*3.34+i*.13,1.9+height/2,-6.7-.035*i,.17,height,.18,i%2 ? 0x50ae75 : 0x197369)
      }
    } else {
      for (let i=0;i<7;i++) f.box(side*3.34-.64+i*.16,1.68,-6.72,.15,.47,.36,[accent,0xffebbe,0x273465][i%3])
    }
    f.box(side*2.9,4.2,-4.1,1.2,.1,3.4,0xfff6cc)
    f.box(side*2.9,4.25,-4.1,1.34,.11,3.6,ink)
    workstation(f,room,screen,side*2.03,-4.12,side,accent,executive)
  }
  workstation(f,room,screen,0,-6.04,index%2 ? 1 : -1,accent,executive)
  f.box(0,3.64,-6.87,4.96,.66,.16,ink)
  f.box(0,3.3,-6.86,4.94,.044,.16,accent)
  panel(room,display(active ? floors[index] : 'Bull & Bear  /  Investment Banking',accent,false),0,3.64,-6.78,4.88,.55)
  for (const x of [-1.94,1.94]) f.box(x,4,-6.9,.038,.7,.035,ink)
  f.finish(room)
  return room
}

function corridor(scene: THREE.Scene): void {
  const f = new Furniture()
  f.box(0,-.1,-20,18,.2,60,0x424d76)
  f.box(0,4.52,-20,18,.32,60,0x34395f)
  for (let z = 8; z > -48; z-=2) {
    f.box(0,.001,z,18,.004,.024,0x242c52)
    f.box(0,4.32,z,18,.09,.048,ink)
    f.box(0,4.27,z,1.2,.07,.48,0xffeabb)
  }
  for (let x=-8;x<=8;x+=2) {
    f.box(x,.001,-20,.025,.004,60,0x232746)
    f.box(x,4.32,-20,.043,.09,60,ink)
  }
  for (const side of [-1,1]) {
    f.box(side*1.22,.005,-15,.052,.008,48,0xf7b65d)
    f.box(side*6.92,2.2,-42,3.86,4.4,14,0x894859)
    for (let z=-36; z>-48; z--) f.box(side*5,2.2,z,.05,4.4,.06,ink)
  }
  f.finish(scene)
}

export interface AimPoint { x: number; y: number; width: number; height: number }
const projection = new THREE.Vector3()
const upperEdge = new THREE.Vector3()
const slots = [-2.03, 0, 2.03]

export class Office {
  private scene = new THREE.Scene()
  private camera = new THREE.PerspectiveCamera(47, 1, .05, 70)
  private renderer: THREE.WebGLRenderer
  private actors: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[]
  private faces = portraits.map(url => {
    const face = loader.load(url)
    face.colorSpace = THREE.SRGBColorSpace
    return face
  })
  private rooms: THREE.Group[]
  private tilt = 0
  private previous = -1
  private width = 0
  private height = 0

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
    this.scene.background = new THREE.Color(0xffbc80)
    this.scene.fog = new THREE.Fog(0x8479b5, 7.5, 32)
    corridor(this.scene)
    const city = loader.load(skyline)
    this.rooms = floors.map((_, index) => {
      if (index !== lastStop) furnishBay(this.scene, city, index, false)
      return furnishBay(this.scene, city, index, true)
    })
    this.actors = slots.map((x,i) => {
      const actor = new THREE.Mesh(plane,new THREE.MeshBasicMaterial({ map: this.faces[0], alphaTest:.4 }))
      actor.position.set(x,0,i===1 ? -6.38 : -4.46)
      return actor
    })
    this.resize()
  }

  resize(): void {
    this.width = innerWidth
    this.height = innerHeight
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    this.renderer.setSize(this.width,this.height,false)
    this.camera.aspect = this.width/this.height
    this.camera.fov = THREE.MathUtils.radToDeg(2*Math.atan(Math.max(.407, .702/this.camera.aspect)))
    this.camera.updateProjectionMatrix()
    this.tilt = .034 * Math.min(1, this.camera.aspect / 1.2)
  }

  move(stop: number, travel: number, cover: number, time: number, kick: number): void {
    if (stop !== this.previous) {
      this.rooms[stop].add(...this.actors)
      this.previous = stop
    }
    const smooth = THREE.MathUtils.smoothstep(travel,0,1)
    const turnOut = 1 - THREE.MathUtils.smoothstep(travel,0,.42)
    const turnIn = THREE.MathUtils.smoothstep(travel,.55,1)
    const direction = (yaw[stop-1] ?? 0)*turnOut + yaw[stop]*turnIn
    const stride = Math.sin(Math.PI * travel)
    const z = -stop*spacing + (1-smooth)*(stop ? spacing : 3.7)
    this.camera.position.set(.06*stride*Math.sin(time*10),eyeHeight+.04*stride*Math.sin(time*17)-.67*cover,z)
    this.camera.rotation.set(this.tilt + kick*.018 - cover*.09,direction, .028*stride*Math.cos(time*3),'YXZ')
    this.camera.updateMatrixWorld()
  }

  pose(slot: number, portrait: number, rise: number, flash: number, time: number, aim: AimPoint): void {
    const actor = this.actors[slot]
    actor.visible = rise > 0
    if (!actor.visible) return
    actor.material.map = this.faces[portrait]
    actor.material.color.setRGB(1+flash*2,1+flash,1+flash)
    const size = portrait === 3 ? 2.03 : 1.73
    actor.scale.set(size,size,1)
    actor.position.y = deskHeight - size*.55 + rise*size*.91 + .024*Math.sin(time*5+slot)
    actor.rotation.z = .032*Math.sin(time*4+slot) + flash*.19
    actor.getWorldPosition(projection)
    upperEdge.copy(projection)
    upperEdge.y += size/2
    upperEdge.project(this.camera)
    projection.project(this.camera)
    const pixels = (upperEdge.y-projection.y)*this.height
    aim.x = (projection.x+1)*this.width/2
    aim.y = (1-projection.y)*this.height/2
    aim.width = pixels*(portrait === 3 ? .93 : .81)
    aim.height = pixels
  }

  renderStage(scene: THREE.Scene, camera: THREE.Camera): void {
    this.renderer.render(scene,camera)
  }

  draw(): void {
    this.renderer.render(this.scene,this.camera)
  }
}
