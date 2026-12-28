import * as T from 'three'
import { SunLight } from 'three/addons/lights/SunLight.js'
import { atmosphere, keyColor, keyDirection, setTimeOfDay } from './atmosphere.ts'
import { Boardwalk } from './boardwalk.ts'
import { ChaseCamera, type Room } from './camera.ts'
import { Coast } from './coast.ts'
import { handheld } from './device.ts'
import { Effects } from './effects.ts'
import { Glow } from './glow.ts'
import { Kit } from './kit.ts'
import { loadTexture } from './library.ts'
import type { Outfit, OutfitId } from './outfits.ts'
import { Pace } from './pace.ts'
import { center } from './path.ts'
import { Performer } from './performer.ts'
import { Pipeline, type Extras, type Look } from './pipeline.ts'
import { clamp, HEIGHT, LANE_WIDTH, METER, rampRise, type Cue, type Run } from './run.ts'
import { heroFill, Skater } from './skater.ts'
import { Sky } from './sky.ts'
import { Track } from './track.ts'
import { Water } from './water.ts'

const SHADOW_REACH = handheld ? 46 : 62
const SHADOW_SIZE = handheld ? 1024 : 2048
/** Render budget in pixels. The canvas is scaled up by the browser when the window is larger. */
const MAX_PIXELS = handheld ? 1.5e6 : 3.7e6
/** Render settings from best to cheapest. Long frames step down, and spare time steps back up. */
const LADDER: readonly (Extras & { scale: number })[] = handheld ? [
  { scale: 1, depth: false, mirror: true },
  { scale: 0.86, depth: false, mirror: true },
  { scale: 0.76, depth: false, mirror: false },
  { scale: 0.65, depth: false, mirror: false },
  { scale: 0.55, depth: false, mirror: false },
] : [
  { scale: 1, depth: true, mirror: true },
  { scale: 0.86, depth: true, mirror: true },
  { scale: 0.86, depth: false, mirror: true },
  { scale: 0.74, depth: false, mirror: true },
  { scale: 0.64, depth: false, mirror: false },
  { scale: 0.55, depth: false, mirror: false },
]
const HALF_DAY = 465
/** Outfits that stay in memory, so that changing back and forth is instant. */
const CLOSET_SIZE = handheld ? 2 : 4
const GOLD = new T.Color(5.2, 3.1, 0.5)
const TEAL = new T.Color(0.5, 4.2, 4.6)
const FILL = new T.Color(1, 0.86, 0.78)
const STILL = new T.Vector3()

/** Darkness from 0 (sunset) to 1 (night) along the course. */
function duskAt(s: number): number {
  return T.MathUtils.smoothstep(0.5 - 0.5 * Math.cos(s * Math.PI / HALF_DAY), 0.22, 0.91)
}

export class ChaseView {
  readonly pointer = new T.Vector2()
  private readonly renderer: T.WebGLRenderer
  private readonly pipeline: Pipeline
  private readonly scene = new T.Scene()
  private readonly sun = new SunLight(0xffffff, 1)
  private readonly sky: Sky
  private readonly camera = new ChaseCamera()
  private readonly effects: Effects
  private readonly glow: Glow
  private readonly palms = [new T.Vector3(), new T.Vector3()]
  private readonly track: Track
  private readonly boardwalk: Boardwalk
  private readonly coast: Coast
  private readonly performer: Performer
  private readonly look: Look = {
    exposure: 1, bloom: 0.05, speed: 0, shutter: 0, aperture: 0, focus: 4, rider: new T.Vector3(), floor: 0, fade: 0, flash: new T.Color(0, 0, 0),
  }
  /** Whether everything has been drawn once. */
  private warm = false
  private splashed = false
  /** Streaks of wind that are still to come. */
  private gusts = 0
  /** 1 when a shield appears, fading as it settles around the skater. */
  private charge = 0
  private readonly pace = new Pace(LADDER.length)
  /** Loaded outfits, the one used longest ago first. */
  private readonly closet = new Map<OutfitId, Promise<Skater>>()
  private wanted: OutfitId

  private constructor(renderer: T.WebGLRenderer, clouds: T.Texture, track: Track, boardwalk: Boardwalk, coast: Coast, skater: Skater, outfit: Outfit) {
    this.renderer = renderer
    this.wanted = outfit.id
    this.closet.set(outfit.id, Promise.resolve(skater))
    this.pipeline = new Pipeline(renderer, coast.water.waves)
    this.sky = new Sky(renderer, clouds)
    this.effects = new Effects(coast.water.waves)
    this.glow = new Glow(this.effects)
    this.track = track
    this.boardwalk = boardwalk
    this.coast = coast
    this.performer = new Performer(skater)
    const { shadow } = this.sun
    this.sun.castShadow = true
    shadow.mapSize.set(SHADOW_SIZE, SHADOW_SIZE)
    shadow.camera.far = SHADOW_REACH
    shadow.bias = -0.0003
    shadow.normalBias = 0.025
    shadow.radius = 2.4
    this.scene.environment = this.sky.light
    // Front to back, so that a GPU without hidden surface removal skips what is behind the skater and the track.
    for (const [order, { root }] of [this.performer, track, boardwalk, coast].entries()) root.renderOrder = order - 4
    this.scene.add(this.sun, this.sky.dome, coast.root, track.root, boardwalk.root, this.performer.root, this.effects.root, this.glow.root)
    this.resize()
  }

  static async load(canvas: HTMLCanvasElement, outfit: Outfit): Promise<ChaseView> {
    const renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' })
    renderer.shadowMap.enabled = true
    renderer.toneMapping = T.NoToneMapping
    renderer.info.autoReset = false
    const [kit, skater, water, clouds, court, courtSurface, planks, planksSurface] = await Promise.all([
      Kit.load(), Skater.load(outfit), Water.load(), loadTexture('clouds', 'data'),
      loadTexture('court_c', 'color', true), loadTexture('court_n', 'data', true), loadTexture('planks_c', 'color', true), loadTexture('planks_n', 'data', true),
    ])
    // Drawn close to one texel per pixel, and its horizon mapping would confuse mip selection.
    clouds.generateMipmaps = false
    clouds.minFilter = T.LinearFilter
    clouds.wrapS = T.MirroredRepeatWrapping
    const ground = { uCourt: { value: court }, uCourtSurface: { value: courtSurface }, uPlanks: { value: planks }, uPlanksSurface: { value: planksSurface }, uGrunge: kit.layers.uGrunge }
    return new ChaseView(renderer, clouds, new Track(kit, ground), new Boardwalk(kit, ground), new Coast(kit, water), skater, outfit)
  }

  /** Fetches an outfit ahead of time. */
  prepare(outfit: Outfit): Promise<Skater> {
    const { closet } = this
    const skater = closet.get(outfit.id) ?? this.unpack(outfit)
    // Moves it to the end, away from the next one to go.
    closet.delete(outfit.id)
    closet.set(outfit.id, skater)
    // A failed download may succeed next time.
    skater.catch(() => closet.delete(outfit.id))
    return skater
  }

  private async unpack(outfit: Outfit): Promise<Skater> {
    const skater = await Skater.load(outfit)
    for (const texture of skater.textures) {
      // One upload per frame, so that the picture keeps moving.
      await new Promise(requestAnimationFrame)
      this.renderer.initTexture(texture)
    }
    return skater
  }

  /** Changes her clothes, with a twirl if she is on screen facing the player. Of several quick requests only the last one counts. */
  async wear(outfit: Outfit, twirl: boolean): Promise<void> {
    this.wanted = outfit.id
    const skater = await this.prepare(outfit)
    if (this.wanted !== outfit.id) return
    this.performer.wear(skater, twirl)
    this.tidy()
  }

  /** Lets go of outfits that were not used for a while. */
  private tidy(): void {
    for (const [id, skater] of this.closet) {
      if (this.closet.size <= CLOSET_SIZE) return
      if (id === this.wanted) continue
      this.closet.delete(id)
      void skater.then(old => this.performer.release(old))
    }
  }

  /** Turns her by hand, in radians. */
  turn(angle: number): void {
    this.performer.heading += angle
  }

  /** Where she is in the picture, in pixels from the top left. */
  spot(): { x: number; y: number } {
    const { clientWidth, clientHeight } = this.renderer.domElement
    const { x, y } = this.performer.middle.clone().project(this.camera.lens)
    return { x: (1 + x) / 2 * clientWidth, y: (1 - y) / 2 * clientHeight }
  }

  /** Fits the render targets to the size of the canvas on the page. */
  resize(): void {
    const { renderer, pipeline } = this
    const { clientWidth: width, clientHeight: height } = renderer.domElement
    if (!width || !height) return
    const rung = LADDER[this.pace.rung]
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(MAX_PIXELS / (width * height))) * rung.scale)
    renderer.setSize(width, height, false)
    const size = renderer.getDrawingBufferSize(new T.Vector2())
    pipeline.extras = rung
    pipeline.setSize(size.x, size.y)
    this.camera.resize(width / height)
  }

  /** Call once per displayed frame with the real time since the last one. */
  adapt(elapsed: number): void {
    if (this.pace.frame(elapsed)) this.resize()
  }

  /** Says where the title screen leaves room for the skater. */
  frameTitle(room: Room | null): void {
    this.camera.room = room
  }

  /** Chooses the camera for the run: close behind her, or the wide view. With `cut` it does not swing over. */
  film(close: boolean, cut: boolean): void {
    this.camera.film(close, cut)
  }

  /** Cuts to the start of a run, or to the title screen. */
  reset(title: boolean): void {
    this.performer.reset(title)
    this.camera.reset(title)
    this.effects.reset()
    this.glow.reset()
    this.pipeline.cut()
    this.splashed = false
  }

  /** Visible answer to something that just happened in the run. */
  burst(run: Run, cue: Cue): void {
    const { performer, effects, camera } = this
    const s = run.x / METER
    const travel = performer.travel(run.speed / METER)
    const feet = new T.Vector3(center(s) + run.lane * LANE_WIDTH, -run.y / HEIGHT + 0.05, -s)
    const middle = performer.middle
    if (cue === 'grind') effects.sparks(feet, travel, 26)
    else if (cue === 'star') {
      const star = new T.Vector3(feet.x, middle.y + 0.15, feet.z - 0.35)
      effects.burst(star, travel, GOLD, 10)
      if (performer.outfit.hearts) effects.hearts(star, travel, 2)
      performer.cheer(0.3)
    } else if (cue === 'shield' || cue === 'save') {
      effects.burst(middle, travel, TEAL, 26)
      if (cue === 'shield') {
        this.shower(travel, 40)
        this.charge = 1
      } else {
        if (performer.outfit.hearts) effects.hearts(middle, travel, 12)
        camera.shake(0.7)
      }
      performer.cheer(1)
    } else if (cue === 'land') {
      effects.dust(feet, travel, Math.round(5 + run.impact * 10), 1.2 + run.impact)
      camera.punch(0.6 + run.impact * 1.7)
      camera.shake(run.impact * 0.34)
      this.glow.land(run, feet, travel, run.impact)
    } else if (cue === 'pop' || cue === 'launch') {
      effects.dust(feet, travel, cue === 'launch' ? 12 : 6, 0.9)
      camera.kick(cue === 'launch' ? 1 : 0.3)
      if (cue === 'launch') effects.sparks(feet, travel, 14)
    } else if (cue === 'flip') {
      performer.startTrick()
      camera.kick(0.7)
      performer.cheer(0.75)
      effects.burst(middle, travel, TEAL, 8)
    } else if (cue === 'combo') {
      this.glow.reach(middle, travel, run.combo)
      this.shower(travel, 24)
      camera.kick(0.6)
      performer.cheer(1)
    } else if (cue === 'faster') {
      effects.wind(middle, travel, 46)
      camera.kick(1.2)
      performer.cheer(0.7)
    } else if (cue === 'crash') {
      performer.crash(run)
      camera.shake(1)
      effects.dust(feet, travel, 14, 2.4)
      if (run.crash !== 'gap') effects.sparks(middle, travel.multiplyScalar(0.3), 18)
    }
  }

  /** For something bigger than a trick. */
  celebrate(run: Run): void {
    this.shower(this.performer.travel(run.speed / METER), 32)
    this.performer.cheer(1)
  }

  /** Confetti, or hearts if that is what her outfit throws. */
  private shower(travel: T.Vector3, count: number): void {
    const { performer, effects } = this
    if (performer.outfit.hearts) effects.hearts(performer.middle, travel, Math.round(count / 2))
    else effects.confetti(performer.middle, travel, count)
  }

  get trick(): Performer['trick'] {
    return this.performer.trick
  }

  private mark(run: Run): void {
    const { marker } = this.effects
    marker.visible = false
    if (run.grounded || run.crash) return
    for (const deck of run.course.decks) {
      const x = run.landingX(deck.y)
      if (x < deck.start || x > deck.end || rampRise(deck, x) > 0) continue
      const s = x / METER
      marker.visible = true
      marker.position.set(center(s) + run.targetLane * LANE_WIDTH, -deck.y / HEIGHT + 0.03, -s)
      marker.material.uniforms.uStrength.value = Math.min(1, run.airborne * 5, Math.max(0, (deck.y - run.y) / 57))
      return
    }
  }

  private guard(run: Run, time: number, dt: number): void {
    const { shield } = this.effects
    const breaking = run.rescue > 0
    shield.visible = run.shield || breaking
    if (!shield.visible) return
    this.charge = T.MathUtils.damp(this.charge, 0, 3.2, dt)
    const swell = breaking ? 1 + (1 - run.rescue) * 1.6 : 1 + 0.012 * Math.sin(time * 5) + 0.3 * this.charge ** 2
    shield.position.copy(this.performer.middle)
    shield.position.y -= 0.07
    shield.scale.set(0.84 * swell, (1.1 - run.crouch * 0.4) * swell, 0.84 * swell)
    shield.material.uniforms.uBreak.value = breaking ? 1 - run.rescue : 0
    shield.material.uniforms.uStrength.value = 1 + (breaking ? 2.5 : 3.5 * this.charge)
  }

  draw(run: Run, time: number, dt: number, ready: boolean): void {
    const { camera, performer, look, effects } = this
    const s = run.x / METER
    setTimeOfDay(duskAt(s), time)
    this.sun.position.copy(keyDirection)
    this.sun.color.copy(keyColor)
    if (performer.update(run, time, dt, ready, this.pointer) && ready) {
      this.shower(STILL, 26)
      effects.burst(performer.middle, STILL, GOLD, 16)
    }
    camera.update(run, performer, dt, time, ready)
    atmosphere.uHero.value.copy(performer.middle)
    atmosphere.uClose.value = camera.closeness
    performer.soles(atmosphere.uFeet.value)
    performer.palms(this.palms)
    this.glow.update(run, dt, performer.travel(run.speed / METER), atmosphere.uFeet.value, this.palms, performer.outfit.trail)
    this.track.update(run, time)
    this.boardwalk.update(s, time)
    this.coast.update(s, time, camera.lens)
    if (run.grinding) effects.sparks(new T.Vector3(center(s) + run.lane * LANE_WIDTH, -run.y / HEIGHT + 0.02, -s), performer.travel(run.speed / METER), Math.round(dt * 260))
    const { tumble } = performer
    if (tumble) {
      for (const { at, speed } of tumble.impacts) {
        effects.dust(at.clone().add(performer.root.position), new T.Vector3(), 4, 1)
        camera.shake(Math.min(0.3, speed * 0.05))
      }
      if (tumble.splash && !this.splashed) {
        this.splashed = true
        effects.splash(tumble.splash.clone().add(performer.root.position))
      }
    }
    if (run.pace && !run.crash) {
      this.gusts += Math.min(run.pace, 5) * 8 * dt
      effects.wind(performer.middle, performer.travel(run.speed / METER), Math.floor(this.gusts))
      this.gusts %= 1
    }
    if (run.grounded) effects.floor.value = -run.y / HEIGHT
    this.mark(run)
    this.guard(run, time, dt)
    effects.update(dt)

    const speed = clamp((run.speed / METER - 9.5) / 8.5, 0, 1.8)
    look.exposure = 0.92 + 0.5 * atmosphere.uDusk.value
    look.bloom = 0.045 + 0.05 * atmosphere.uDusk.value
    heroFill.uFill.value.copy(FILL).multiplyScalar(0.07 + 0.3 * camera.reveal + 0.13 * camera.closeness)
    look.speed = speed * (1 - camera.reveal)
    look.shutter = dt > 0 ? Math.min(0.9, 0.42 / 60 / Math.max(dt, 1 / 240)) * (1 - camera.reveal) : 0
    look.aperture = camera.titleWeight * 1.25
    look.rider.copy(performer.middle)
    look.focus = camera.focusOn(performer.middle)
    look.floor = -run.y / HEIGHT
    const hidden = this.warm ? [] : this.unveil()
    this.pipeline.render(this.scene, camera.lens, look)
    for (const part of hidden) part.visible = false
    this.warm = true
    this.renderer.info.reset()
  }

  /** Shows everything that waits for its moment, so that the first frame also compiles the shaders of the light effects. */
  private unveil(): T.Object3D[] {
    const hidden: T.Object3D[] = []
    this.scene.traverse(part => { if (!part.visible) hidden.push(part) })
    for (const part of hidden) {
      part.visible = true
      // Outside the picture it would be skipped. They are never far from her anyway.
      part.frustumCulled = false
    }
    return hidden
  }
}
