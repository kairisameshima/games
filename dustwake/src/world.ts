import * as THREE from 'three'
import { angleDelta, bearing, clamp, distance, dockedAt, offset, radians, sites, spire } from './basin.ts'
import type { Point } from './basin.ts'
import type { Expedition } from './expedition.ts'
import { makeCrawler, type Crawler } from './crawler.ts'
import { Cab } from './cab.ts'
import { Field, Flock } from './field.ts'
import { makeLandmark, animateLandmark } from './landmarks.ts'
import { height, makeGround, scatter } from './sand.ts'
import { makeRim, makeSky } from './sky.ts'

const focus = new THREE.Vector3()
const eye = new THREE.Vector3()
const aim = new THREE.Vector3()
const projection = new THREE.Vector3()
const lightDirection = new THREE.Vector3(.94,.37,-.21).normalize()

export class World {
  readonly renderer: THREE.WebGLRenderer
  readonly camera = new THREE.PerspectiveCamera(45,1,.3,2050)
  readonly scene = new THREE.Scene()
  readonly field: Field
  private birds: Flock
  private vehicle!: Crawler
  private cab = new Cab()
  private lookingOut = 0
  private lookingUp = 0
  private surveyHeight = 0
  private surveyPitch = 0
  inside = false
  private sun = new THREE.DirectionalLight(0xffe0b1,2.6)
  private sky = makeSky()
  private rim = makeRim()
  private haze = new THREE.FogExp2(0xf4b083,.00285)
  private buildings: THREE.Group[] = []
  private first = true
  private previous = ''
  private lastOrbit = -1
  private follow = false
  private ratio = 1
  private lastFrames = 0
  private samples = 0
  orbit = .935
  zoom = 1
  lift = 0
  yaw = 0
  photo = false

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFShadowMap
    this.renderer.setClearColor(0xf8b881)
    this.scene.fog = this.haze
    this.sun.castShadow = true
    this.sun.shadow.mapSize.setScalar(innerWidth < 700 ? 1024 : 2048)
    this.sun.shadow.normalBias = .032
    this.sun.shadow.bias = -.00026
    this.sun.shadow.radius = 2
    Object.assign(this.sun.shadow.camera,{left:-56,right:56,top:56,bottom:-56,near:2,far:235})
    this.sun.shadow.camera.updateProjectionMatrix()
    const bounce = new THREE.DirectionalLight(0xffc09b,.83)
    bounce.position.set(-.77,.22,.54)
    this.scene.add(this.sun,this.sun.target,bounce,new THREE.HemisphereLight(0xfff3ed,0xd6998e,1.73))
    this.scene.add(this.camera,this.sky,this.rim,makeGround(),scatter())
    this.field = new Field(this.scene)
    this.birds = new Flock(this.scene)
    this.ratio = Math.min(devicePixelRatio,1.6,Math.sqrt(2_400_000/(innerWidth*innerHeight)))
    this.resize()
  }

  async load(): Promise<void> {
    const crawler = makeCrawler(this.scene)
    this.buildings = sites.map((site,i) => {
      const model = makeLandmark(site.kind,i*217+23)
      model.position.set(site.x,height(site.x,site.z),site.z)
      model.rotation.y = site.angle
      this.scene.add(model)
      return model
    })
    const [vehicle] = await Promise.all([crawler,this.cab.load(this.camera)])
    this.vehicle = vehicle
  }

  resize(): void {
    this.camera.aspect = innerWidth/innerHeight
    this.renderer.setPixelRatio(this.ratio)
    this.renderer.setSize(innerWidth,innerHeight,false)
    this.camera.updateProjectionMatrix()
    this.first = true
  }

  adapt(frameSeconds: number): void {
    if (frameSeconds <= 0 || frameSeconds > .15) return
    this.lastFrames += frameSeconds
    if (++this.samples < 90) return
    const average = this.lastFrames/this.samples
    const cap = Math.min(devicePixelRatio,1.6,Math.sqrt(2_400_000/(innerWidth*innerHeight)))
    const ratio = clamp(this.ratio*(average > .031 ? .86 : average < .018 ? 1.07 : 1),Math.min(.72,cap),cap)
    if (Math.abs(this.ratio-ratio) > .02) {
      this.ratio = ratio
      this.renderer.setPixelRatio(this.ratio)
    }
    this.lastFrames = this.samples = 0
  }

  drag(game: Expedition, dx: number, dy: number): void {
    if (game.phase === 'scope') {
      game.scopeGoal = null
      game.scope -= dx*.0033
    } else if (game.phase === 'drive' && this.inside) {
      this.lookingOut = clamp(this.lookingOut-dx*.004,-.83,.83)
      this.lookingUp = clamp(this.lookingUp+dy*.003,-.26,.23)
      this.lastOrbit = game.time
    } else if (game.phase === 'drive') {
      this.lastOrbit = game.time
      this.follow = false
      this.orbit -= dx*.005
      this.lift = clamp(this.lift + dy*.073,-6.3,36)
    }
  }

  recenter(): void {
    this.lookingOut = this.lookingUp = 0
    this.orbit = .37
    this.zoom = 1
    this.lift = 0
    this.follow = true
  }

  project(point: Point, above: number): THREE.Vector3 {
    projection.set(point.x,height(point.x,point.z)+above,point.z).project(this.camera)
    projection.x = (projection.x*.5+.5)*innerWidth
    projection.y = (.5-projection.y*.5)*innerHeight
    return projection
  }

  private frame(game: Expedition, dt: number): void {
    const { book, phase } = game
    const { x,z,heading } = book
    const floor = height(x,z)
    const mobile = this.camera.aspect < 1
    const cinematic = phase === 'outbound' || phase === 'excavate' || phase === 'return'
    let fov = mobile ? 54 : 45
    const interior = this.inside && phase === 'drive'
    const switched = interior !== this.cab.root.visible
    this.cab.root.visible = interior
    if (interior) {
      this.vehicle.root.visible = false
      this.cab.update(game,this.camera.aspect)
      if (game.time-this.lastOrbit > 1.8) {
        this.lookingOut *= Math.exp(-dt*3)
        this.lookingUp *= Math.exp(-dt*3)
      }
      fov = 66
      const angle = heading+this.lookingOut
      const bridge = offset(book,heading,5.5)
      const pitch = this.vehicle.body.rotation.x*.67-.104-this.lookingUp
      eye.set(bridge.x,floor+7.62+this.vehicle.body.position.y+this.vehicle.body.rotation.x*5.5,bridge.z)
      focus.set(bridge.x+Math.sin(angle)*50,eye.y+Math.tan(pitch)*50,bridge.z-Math.cos(angle)*50)
    } else if (phase === 'scope') {
      fov = mobile ? 32 : 20
      const selected = sites[game.contact]
      let altitude = floor+17
      let pitch = -.045
      if (selected) {
        const range = distance(book,selected)
        const target = height(selected.x,selected.z)
        // Raise the survey drone until its line to the site clears every intervening dune.
        for (let d = 4; d < range-19; d += 4) {
          const t = d/range
          const ridge = height(x+(selected.x-x)*t,z+(selected.z-z)*t)
          altitude = Math.max(altitude,(ridge+1.5-target*t)/(1-t))
        }
        pitch = (target+5-altitude)/range
        fov = Math.max(fov, 2*Math.atan(19/(range*this.camera.aspect))/radians)
      }
      const tracking = this.previous !== 'scope' ? 1 : 1-Math.exp(-dt*6)
      this.surveyPitch += (pitch-this.surveyPitch)*tracking
      this.surveyHeight += (altitude-this.surveyHeight)*tracking
      eye.set(x,this.surveyHeight,z)
      focus.set(x+Math.sin(game.scope)*100,eye.y+this.surveyPitch*100,z-Math.cos(game.scope)*100)
    } else if (phase === 'defend') {
      const angle = bearing(sites[game.field],book)
      const view = offset(book,angle,8)
      const target = offset(book,angle,30)
      const shake = game.hit*.36*Math.sin(game.time*64)
      eye.set(view.x+shake,floor+15+shake,view.z)
      focus.set(target.x,height(target.x,target.z)+1.8,target.z)
      const halfWidth = mobile ? .86 : .8
      fov = Math.max(41,2*Math.atan(halfWidth/this.camera.aspect)/radians)
    } else if (cinematic) {
      const site = sites[game.field]
      const angle = bearing(book,site)
      const t = phase === 'outbound' ? clamp(game.elapsed/5,0,1) : phase === 'return' ? 1-clamp(game.elapsed/5,0,1) : 1
      const target = this.field.crewCenter
      const view = offset(target,angle+1.54+.87*t,mobile ? 11.5 : 7.65)
      eye.set(view.x,Math.max(height(view.x,view.z)+2,target.y+3.85),view.z)
      focus.set(target.x,target.y+1.03,target.z)
      fov = mobile ? 56 : 38
    } else if (phase === 'ignite') {
      const tower = sites[spire]
      const view = offset(tower,bearing(tower,book)+.5+game.elapsed*.12,60+game.elapsed*2)
      const y = height(tower.x,tower.z)
      eye.set(view.x,y+13+game.elapsed*2.8,view.z)
      focus.set(tower.x,y+14,tower.z)
    } else {
      const moving = Math.abs(game.speed) > .25 || game.destination >= 0
      if (moving && game.time-this.lastOrbit > 4 && !this.photo) this.follow = true
      const nearby = dockedAt(book)
      if (this.previous === 'return' || this.previous === 'ignite') {
        this.orbit = nearby < 0 ? .7 : angleDelta(heading,bearing(book,sites[nearby]))+.26
        this.lift = 4
      }
      if (this.follow && moving) {
        this.orbit += angleDelta(this.orbit,.29)*(1-Math.exp(-dt*1.18))
        this.lift += (4-this.lift)*(1-Math.exp(-dt*1.3))
      }
      const angle = heading + this.orbit
      const range = (mobile ? 22/this.camera.aspect : 34.5)*this.zoom
      const view = offset(book,angle,-range)
      eye.set(view.x,Math.max(floor+11.25+this.lift+range*.031,height(view.x,view.z)+3),view.z)
      focus.set(x,floor+(mobile ? 6.45 : 7.44)+Math.max(0,this.lift)*.075,z)
      if (moving) focus.y += .47
      if (nearby >= 0 && distance(view,sites[nearby]) < 24) eye.y = Math.max(eye.y, floor+29)
    }
    const cut = this.first || switched || interior || this.previous === 'scope' || phase === 'scope' || (phase === 'defend' && this.previous !== phase) || (phase === 'return' && this.previous === 'defend')
    const smoothing = cut ? 1 : 1-Math.exp(-dt*(cinematic ? 5 : 6.5))
    this.camera.position.lerp(eye,smoothing)
    aim.lerp(focus,smoothing)
    this.camera.lookAt(aim)
    this.camera.fov += (fov-this.camera.fov)*smoothing
    this.camera.updateProjectionMatrix()
    this.camera.updateMatrixWorld()
    this.yaw = bearing(this.camera.position,aim)
    this.first = false
    this.previous = phase
  }

  draw(game: Expedition, dt: number): void {
    const { book, time } = game
    this.vehicle.update(game,dt)
    this.field.update(game,dt)
    this.birds.update(time)
    this.frame(game,dt)
    const scope = game.phase === 'scope'
    this.haze.density = scope ? .00125 : .00285
    this.sky.material.uniforms.clock.value = time
    this.sky.material.uniforms.home.value = book.beacon ? Math.min(1, game.phase === 'ignite' ? game.elapsed*.45 : 1) : 0
    this.rim.position.set(book.x*.75,0,book.z*.75)
    this.sun.target.position.copy(this.vehicle.root.position)
    this.sun.position.copy(this.sun.target.position).addScaledVector(lightDirection,115)
    for (let i = 0; i < sites.length; i++) {
      const model = this.buildings[i]
      const range = distance(book,sites[i])
      model.visible = scope || range < 680 || (i === spire && book.beacon)
      if (model.visible && (range < 265 || scope || i === spire)) {
        animateLandmark(model,time,i === spire ? book.beacon : book.cleared.includes(i))
      }
    }
    this.renderer.render(this.scene,this.camera)
  }
}
