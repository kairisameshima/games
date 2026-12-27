import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { angleDelta, bearing, degrees, distance, routeLength, sites, tau } from './basin.ts'
import type { Expedition } from './expedition.ts'
import { topSpeed } from './workshop.ts'

const ink = '#0b191f'
const mint = '#97edce'
const copper = '#ffb657'
const ivory = '#ffedbf'

function dial(ctx: CanvasRenderingContext2D, x: number, value: number, reading: string, label: string): void {
  ctx.save()
  ctx.translate(x,150)
  ctx.fillStyle = '#314047'
  ctx.beginPath()
  ctx.arc(0,0,135,0,tau)
  ctx.fill()
  ctx.fillStyle = ink
  ctx.beginPath()
  ctx.arc(0,0,126,0,tau)
  ctx.fill()
  ctx.save()
  ctx.rotate(-2.14)
  for (let tick = 0; tick < 33; tick++) {
    ctx.fillStyle = tick >= 28 ? '#fa6933' : ivory
    const major = tick%4 === 0
    ctx.fillRect(major ? -3 : -1.5,-113,major ? 6 : 3,major ? 21 : 10)
    ctx.rotate(4.28/32)
  }
  ctx.restore()
  ctx.save()
  ctx.rotate(-2.14+value*4.28)
  ctx.fillStyle = '#fe6827'
  ctx.beginPath(); ctx.moveTo(-7,-70); ctx.lineTo(0,-115); ctx.lineTo(7,-70); ctx.fill()
  ctx.restore()
  ctx.fillStyle = ivory
  ctx.font = 'bold 71px "Barlow Condensed", sans-serif'
  ctx.fillText(reading,0,21)
  ctx.fillStyle = copper
  ctx.font = '500 27px "IBM Plex Mono", monospace'
  ctx.fillText(label,0,75)
  ctx.restore()
}

function radar(ctx: CanvasRenderingContext2D, game: Expedition): void {
  ctx.save()
  ctx.translate(925,150)
  ctx.strokeStyle = '#436560'
  ctx.lineWidth = 2
  for (let ring = 1; ring <= 3; ring++) {
    ctx.beginPath()
    ctx.arc(0,0,ring*42,0,tau)
    ctx.stroke()
  }
  ctx.fillStyle = '#27413e'
  ctx.fillRect(-1,-126,2,252)
  ctx.fillRect(-126,-1,252,2)
  const {book} = game
  ctx.rotate(-book.heading)
  for (let i = 0; i < sites.length; i++) {
    if (book.cleared.includes(i)) continue
    const site = sites[i]
    const range = distance(book,site)
    const active = game.destination === i
    if (range > 420 && !active) continue
    const scale = Math.min(126/range,.3)
    const x = (site.x-book.x)*scale, y = (site.z-book.z)*scale
    const color = active ? copper : book.found.includes(i) ? mint : '#607470'
    ctx.fillStyle = color
    if (active) {
      ctx.strokeStyle = copper
      ctx.setLineDash([8,6])
      ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(x,y);ctx.stroke()
    }
    ctx.fillRect(x-6,y-6,12,12)
  }
  ctx.rotate(book.heading)
  ctx.fillStyle = ivory
  ctx.beginPath();ctx.moveTo(-10,10);ctx.lineTo(0,-18);ctx.lineTo(10,10);ctx.fill()
  ctx.rotate(game.time*1.6)
  ctx.fillStyle = '#83fbc628'
  ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,126,-.7,0);ctx.fill()
  ctx.fillStyle = '#83fbc687'
  ctx.fillRect(0,-1,126,2)
  ctx.restore()
}

export class Cab {
  readonly root = new THREE.Group()
  private wheel!: THREE.Object3D
  private throttle!: THREE.Object3D
  private keepsakes = new Map<number,THREE.Object3D>()
  private recovered = -1
  private ctx = document.createElement('canvas').getContext('2d')!
  private texture = new THREE.CanvasTexture(this.ctx.canvas)
  private nextPaint = 0

  async load(camera: THREE.PerspectiveCamera): Promise<void> {
    const {scene} = await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}cab.glb`)
    const dashboard = new THREE.MeshLambertMaterial({vertexColors:true})
    const lamps = new THREE.MeshBasicMaterial({vertexColors:true})
    scene.traverse(obj => {
      if (obj instanceof THREE.Mesh) obj.material = obj.name === 'Lights' ? lamps : dashboard
    })
    this.wheel = scene.getObjectByName('Wheel')!
    this.throttle = scene.getObjectByName('Throttle')!
    sites.forEach((site,index) => {
      const souvenir = scene.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(site.name))
      if (souvenir) this.keepsakes.set(index,souvenir)
    })
    this.ctx.canvas.width = 1480
    this.ctx.canvas.height = 300
    this.texture.colorSpace = THREE.SRGBColorSpace
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.48,.30),new THREE.MeshBasicMaterial({map:this.texture}))
    screen.position.set(0,-.501,-.945)
    this.root.add(scene,screen)
    camera.add(this.root)
    this.root.visible = false
  }

  update(game: Expedition, aspect: number): void {
    const {book,time,speed,destination} = game
    if (this.recovered !== book.cleared.length) {
      this.recovered = book.cleared.length
      for (const [index,prop] of this.keepsakes) prop.visible = book.cleared.includes(index)
    }
    this.wheel.rotation.z = -game.turnRate*1.44
    this.throttle.position.y = -.557+speed*.0062
    this.root.position.y = .043 + Math.sin(time*1.7)*.002 + Math.sin(time*14)*speed*.00027
    this.root.position.x = aspect < 1 ? -.18 : 0
    if (time < this.nextPaint) return
    this.nextPaint = time+.085
    const ctx = this.ctx
    ctx.fillStyle = '#132429'
    ctx.fillRect(0,0,1480,300)
    if (aspect < 1) {
      // Leave the lower corners clear for the touch pad and hull gauge.
      ctx.save()
      ctx.translate(920,85)
      ctx.scale(.62,.62)
      ctx.translate(-925,-150)
      radar(ctx,game)
      ctx.restore()
      this.texture.needsUpdate = true
      return
    }
    ctx.textAlign = 'center'
    dial(ctx,157,Math.abs(speed)/topSpeed(book),String(Math.round(Math.abs(speed)*3.6)),'KM/H')
    dial(ctx,490,book.hull/100,String(book.hull),'HULL')
    radar(ctx,game)
    ctx.fillStyle = mint
    ctx.font = '500 35px "IBM Plex Mono", monospace'
    ctx.fillText('HDG',688,92)
    ctx.fillText(degrees(book.heading),688,148)
    ctx.fillStyle = copper
    ctx.font = 'bold 35px "Barlow Condensed", sans-serif'
    ctx.fillText(speed < 0 ? 'REV' : speed ? 'FWD' : 'PARK',688,222)
    ctx.textAlign = 'left'
    ctx.fillStyle = mint
    ctx.font = '500 28px "IBM Plex Mono", monospace'
    ctx.fillText(destination < 0 ? 'MANUAL' : 'PILOT ENGAGED',1093,58)
    ctx.fillStyle = ivory
    ctx.font = 'bold 44px "Barlow Condensed", sans-serif'
    ctx.fillText(destination < 0 ? 'MORROW   /   07' : sites[destination].name.toUpperCase(),1093,118,355)
    ctx.fillStyle = copper
    ctx.font = '500 31px "IBM Plex Mono", monospace'
    if (destination >= 0) {
      const diff = angleDelta(book.heading,bearing(book,game.waypoints[0]))
      ctx.fillText(`${Math.round(routeLength(book,game.waypoints))} M   ${Math.abs(diff)<.04 ? 'AHEAD' : diff>0 ? 'RIGHT' : 'LEFT'}`,1093,179)
    } else ctx.fillText(`ODO ${(book.odometer/1000).toFixed(2)} KM`,1093,179)
    ctx.fillStyle = '#546157'
    ctx.fillRect(1093,217,342,25)
    ctx.fillStyle = mint
    ctx.fillRect(1093,217,342*Math.abs(speed)/topSpeed(book),25)
    for (let i = 0; i < 27; i++) {
      ctx.fillStyle = ink
      ctx.fillRect(1093+i*13,217,3,25)
    }
    this.texture.needsUpdate = true
  }
}
