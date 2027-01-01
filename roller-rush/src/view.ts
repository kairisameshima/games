import * as T from 'three'
import { SunLight } from 'three/addons/lights/SunLight.js'
import { atmosphere, keyColor, keyDirection } from './atmosphere.ts'
import { Arrival } from './arrival.ts'
import { Beat } from './beat.ts'
import { type Angle, ChaseCamera } from './camera.ts'
import { lightened } from './detail.ts'
import { handheld } from './device.ts'
import { Effects } from './effects.ts'
import type { Room } from './framing.ts'
import { Gadgets } from './gadgets.ts'
import { goldenSpot } from './glitter.ts'
import { Glow } from './glow.ts'
import { Guard } from './guard.ts'
import { Hoop, type Timing } from './hoop.ts'
import { Kit } from './kit.ts'
import { Lettering } from './lettering.ts'
import { loadTexture, outlook, refine } from './library.ts'
import { outfitNamed, type Outfit, type OutfitId } from './outfits.ts'
import { gapsOf, liftAt, lookedBack, peaksOf } from './outline.ts'
import { Pace } from './pace.ts'
import { center } from './path.ts'
import { Performer, type Still } from './performer.ts'
import { Pipeline, type Extras, type Look } from './pipeline.ts'
import { clamp, groundAt, HEIGHT, LANE_WIDTH, METER } from './course.ts'
import { legAt, type Venue } from './route.ts'
import type { Cue, Run } from './run.ts'
import { heroFill, Skater } from './skater.ts'
import type { Clothing } from './underlayer.ts'
import type { Ride } from './ride.ts'
import type { Mood } from './reactions.ts'
import { Reel } from './replay.ts'
import { Sky } from './sky.ts'
import { spread } from './spread.ts'
import { chosenOrStandIn } from './stand-in.ts'
import { Track } from './track.ts'
import { Water } from './water.ts'
import { Words } from './words.ts'
import { World } from './world.ts'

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
/** Outfits that stay in memory, so that changing back and forth is instant. */
const CLOSET_SIZE = handheld ? 2 : 4
const GOLD = new T.Color(5.2, 3.1, 0.5)
/** Gleams per second on what is golden ahead of her. */
const GLITTER_RATE = 34
const TEAL = new T.Color(0.5, 4.2, 4.6)
const FILL = new T.Color(1, 0.86, 0.78)
/** She is drawn first, but after words in the world, which would cover her otherwise. */
const ORDER = { her: -4, words: 1, herAfterWords: 2 }
/** Opening of the lens while the camera goes around her. A wider one would draw ghosts of the sparks. */
const AWED = 0.32
const STILL = new T.Vector3()

/** The outfit that comes with the game itself. Those of all others may lie on another server. */
export const STAND_IN = outfitNamed('classic')

/** Key for the closet of loaded outfits: the same outfit in a different ride needs its own model. */
function closetKey(outfit: OutfitId, ride: Ride): string {
  return `${outfit}:${ride}`
}

export class ChaseView {
  readonly pointer = new T.Vector2()
  private readonly renderer: T.WebGLRenderer
  private readonly kit: Kit
  private readonly pipeline: Pipeline
  private readonly scene: T.Scene
  private readonly sun = new SunLight(0xffffff, 1)
  private readonly sky: Sky
  private readonly camera = new ChaseCamera()
  private readonly effects: Effects
  private readonly glow: Glow
  private readonly beat = new Beat()
  private readonly hoop: Hoop
  private readonly guard: Guard
  /** What she just did, floating in the world. */
  readonly words: Words
  /** How far the camera has come on its way around her in an ultimate trick, from 0 to 1. */
  orbit = 0
  /** What shows when to tap for an extra trick. */
  timing: Timing = 'hoop'
  /** Whether it may show that now. */
  offersTricks = true
  /** Tells when what was drawn is really on screen. */
  readonly arrival: Arrival
  private readonly palms = [new T.Vector3(), new T.Vector3()]
  private readonly track: Track
  private readonly gadgets: Gadgets
  private readonly world: World
  private readonly water: Water
  private readonly performer: Performer
  private readonly look: Look = {
    exposure: 1, bloom: 0.05, speed: 0, shutter: 0, aperture: 0, focus: 4, rider: new T.Vector3(), reach: 1, words: new T.Vector4(), floor: 0, fade: 0, flash: new T.Color(0, 0, 0),
  }
  /** Whether everything has been drawn once. */
  private warm = false
  private splashed = false
  /** What of her came down in this frame, when she is on foot. */
  footfall: 'foot' | 'hands' | null = null
  private steps = 0
  /** Streaks of wind that are still to come. */
  private gusts = 0
  /** What was drawn last, for the replay of a crash. `splash` is where she fell into the water in it. */
  private readonly reel = new Reel<{ run: Run; her: Still; splash: T.Vector3 | null }>()
  /** Nothing is left to time or to aim for then. */
  private replaying = false
  private readonly pace = new Pace(LADDER.length)
  /** Loaded outfits, keyed by outfit and ride, the one used longest ago first. */
  private readonly closet = new Map<string, Promise<Skater>>()
  private wanted: string
  /** Where runs begin. */
  private first: Venue

  private constructor(renderer: T.WebGLRenderer, pipeline: Pipeline, kit: Kit, scene: T.Scene, sky: Sky, world: World, track: Track, gadgets: Gadgets, water: Water, lettering: Lettering, skater: Skater, outfit: Outfit, ride: Ride, first: Venue) {
    this.renderer = renderer
    this.kit = kit
    this.first = first
    this.wanted = closetKey(outfit.id, ride)
    this.closet.set(this.wanted, Promise.resolve(skater))
    this.scene = scene
    this.sky = sky
    this.world = world
    this.water = water
    // The renderer has nothing else since it dropped WebGL 1.
    this.arrival = new Arrival(renderer.getContext() as WebGL2RenderingContext)
    this.pipeline = pipeline
    this.effects = new Effects(water.waves)
    this.glow = new Glow(this.effects)
    this.hoop = new Hoop(this.effects)
    this.guard = new Guard(kit)
    this.words = new Words(lettering)
    this.track = track
    this.gadgets = gadgets
    this.performer = new Performer(skater)
    this.performer.runner.gripOf = (hazard, x) => gadgets.gripOf(hazard, x, this.placeAt(legAt(hazard.x / METER)))
    const { shadow } = this.sun
    this.sun.castShadow = true
    shadow.mapSize.set(SHADOW_SIZE, SHADOW_SIZE)
    shadow.camera.far = SHADOW_REACH
    shadow.bias = -0.0003
    shadow.normalBias = 0.025
    shadow.radius = 2.4
    // Front to back, so that a GPU without hidden surface removal skips what is behind the skater and the track.
    for (const [order, { root }] of [this.performer, track, gadgets, world].entries()) root.renderOrder = ORDER.her + order
    this.words.root.renderOrder = ORDER.words
    this.scene.add(this.sun, this.sky.dome, water.mesh, track.root, gadgets.root, world.root, this.performer.root, this.effects.root, this.glow.root, this.beat.mesh, this.hoop.root, this.guard.root, this.words.root)
    this.resize()
  }

  static async load(canvas: HTMLCanvasElement, outfit: Outfit, venue: Venue, ride: Ride = 'skates'): Promise<ChaseView> {
    // Everything that a start takes is asked for at once, before anything that keeps the processor busy.
    const kit = new Kit(), chosen = Skater.load(outfit, ride), files = Promise.all([
      Water.load(), Lettering.load(), loadTexture('clouds', 'data'),
      loadTexture('court_c', 'color', true), loadTexture('court_n', 'data', true), loadTexture('planks_c', 'color', true), loadTexture('planks_n', 'data', true),
    ])
    const renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance' })
    renderer.shadowMap.enabled = true
    renderer.toneMapping = T.NoToneMapping
    renderer.info.autoReset = false
    // Looking for mistakes in a shader waits until it is built, for each of them in turn.
    renderer.debug.checkShaderErrors = import.meta.env.DEV
    const later = (): T.IUniform<T.Texture | null> => ({ value: null })
    const ground = { uCourt: later(), uCourtSurface: later(), uPlanks: later(), uPlanksSurface: later(), uGrunge: kit.layers.uGrunge }
    const scene = new T.Scene(), sky = new Sky(renderer), gadgets = new Gadgets(kit), world = new World(scene, kit, sky, gadgets, ground)
    const opening = world.open(venue, new T.PerspectiveCamera(), () => Promise.resolve())
    // None of this needs a file, so it is done by the time they are here.
    const pipeline = new Pipeline(renderer, LADDER[0])
    pipeline.warmUp()
    const others = Promise.all([files, opening])
    let spare: Promise<Skater> | undefined
    const dressing = chosenOrStandIn(chosen, () => spare = Skater.load(STAND_IN, ride), others, outlook)
    const [{ here: skater, stood }, [[water, lettering, clouds, court, courtSurface, planks, planksSurface]]] = await Promise.all([dressing, others])
    // Drawn close to one texel per pixel, and its horizon mapping would confuse mip selection.
    clouds.generateMipmaps = false
    clouds.minFilter = T.LinearFilter
    clouds.wrapS = T.MirroredRepeatWrapping
    sky.clouds.value = clouds
    pipeline.waves.value = water.waves
    ground.uCourt.value = court
    ground.uCourtSurface.value = courtSurface
    ground.uPlanks.value = planks
    ground.uPlanksSurface.value = planksSurface
    world.reset(venue)
    const view = new ChaseView(renderer, pipeline, kit, scene, sky, world, new Track(kit, ground), gadgets, water, lettering, skater, stood ? STAND_IN : outfit, ride, venue)
    if (stood) view.keep(closetKey(outfit.id, ride), view.unpack(chosen))
    else spare?.then(unused => unused.dispose(), () => {})
    return view
  }

  /** Builds the shaders of everything that there is side by side. The first picture would build them one after the other. */
  compile(run: Run): Promise<void> {
    // The way ahead is only laid when it is about to be seen.
    this.track.update(run, 0)
    return this.pipeline.prepare(this.scene, this.camera.lens, this.scene)
  }

  /** Fetches an outfit ahead of time, in a ride if given, or in the one last worn. */
  prepare(outfit: Outfit, ride: Ride = this.ride): Promise<Skater> {
    const { closet } = this
    const key = closetKey(outfit.id, ride)
    return this.keep(key, closet.get(key) ?? this.unpack(Skater.load(outfit, ride)))
  }

  private keep(key: string, skater: Promise<Skater>): Promise<Skater> {
    const { closet } = this
    // Moves it to the end, away from the next one to go.
    closet.delete(key)
    closet.set(key, skater)
    // A failed download may succeed next time.
    skater.catch(() => { if (closet.get(key) === skater) closet.delete(key) })
    return skater
  }

  private async unpack(arriving: Promise<Skater>): Promise<Skater> {
    const skater = await arriving
    await this.send(skater.textures)
    return skater
  }

  /** Whether she has this on, or is just changing into it. */
  wears(outfit: Outfit): boolean {
    return this.performer.dressed.id === outfit.id
  }

  /** What she has on. */
  get outfit(): Outfit {
    return this.performer.outfit
  }

  setClothing(choice: Clothing, wrap: boolean): void {
    this.performer.setClothing(choice, wrap)
  }

  /** What she rides right now. */
  get ride(): Ride {
    return this.performer.ride
  }

  /** Changes her clothes, with a twirl if she is on screen facing the player. Of several quick requests only the last one counts. `ride` defaults to whatever she already rides. */
  async wear(outfit: Outfit, twirl: boolean, ride: Ride = this.ride): Promise<void> {
    this.wanted = closetKey(outfit.id, ride)
    const skater = await this.prepare(outfit, ride)
    if (this.wanted !== closetKey(outfit.id, ride)) return
    this.performer.wear(skater, twirl)
    this.tidy()
  }


  /** Lets go of outfits that were not used for a while. */
  private tidy(): void {
    for (const [id, skater] of this.closet) {
      if (this.closet.size <= CLOSET_SIZE) return
      if (id === this.wanted) continue
      this.closet.delete(id)
      skater.then(old => this.performer.release(old), () => {})
    }
  }

  /** Sends pictures to the graphics chip. */
  private send(pictures: readonly T.Texture[]): Promise<void> {
    return spread(pictures, picture => this.renderer.initTexture(picture))
  }

  /** Fetches a place ahead of time and readies it, so that it can appear in the middle of a run without a pause. */
  open(venue: Venue): Promise<void> {
    return this.world.open(venue, this.camera.lens, async root => {
      // They would travel to the graphics chip all at once when the place appears.
      await lightened()
      await this.ready(root)
    })
  }

  /** Readies what the first picture does not show, such as everything further down the course. Call it as soon as the title is up. */
  settle(): Promise<void> {
    return this.world.settle(root => this.ready(root))
  }

  /** Fetches the full versions of all pictures that a hasty start did without. */
  refine(): Promise<void> {
    return refine(texture => this.renderer.initTexture(texture))
  }

  private async ready(root: T.Object3D): Promise<void> {
    const { lens } = this.camera
    await this.send(this.kit.pictures)
    await this.pipeline.prepare(root, lens, this.scene)
    await this.pipeline.rehearse(root, lens, this.scene)
  }

  /** Goes to the place where the next runs begin. */
  async visit(venue: Venue): Promise<void> {
    await this.open(venue)
    this.first = venue
    this.world.reset(venue)
  }

  /** What a leg of the run shows. */
  placeAt(leg: number): Venue {
    return this.world.venueAt(leg)
  }

  /** Where she is, for whatever should fit the place. It is dry where a floor lies below the track instead of water. */
  whereabouts(run: Run): { venue: Venue; tunnel: boolean; dry: boolean } {
    return { venue: this.world.venue, tunnel: this.world.inTunnel(run.x / METER), dry: this.world.dry }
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

  /** Chooses the camera for the run. With `cut` it does not swing over. */
  film(angle: Angle, cut: boolean): void {
    this.camera.film(angle, cut)
  }

  /** Cuts to the start of a run, or to the title screen. */
  reset(title: boolean): void {
    if (this.pace.rest()) this.resize()
    this.world.reset(this.first)
    this.performer.reset(title)
    this.camera.reset(title)
    this.effects.reset()
    this.glow.reset()
    this.beat.reset()
    this.hoop.reset()
    this.guard.reset()
    this.words.reset()
    this.gadgets.reset()
    this.reel.clear()
    this.replaying = false
    this.pipeline.cut()
    this.splashed = false
  }

  /** Goes back to shortly before the crash. Returns whether there is anything to see. */
  rewind(): boolean {
    if (!this.reel.rewind()) return false
    this.replaying = true
    this.cut()
    return true
  }

  /** Draws the next picture of the replay, some seconds of the player's time later. `hit` is true once, at the crash, and `over` when there is nothing left. */
  replay(seconds: number): { hit: boolean; over: boolean } {
    const { performer, effects, camera } = this, scene = this.reel.play(seconds)
    if (!scene) return { hit: false, over: true }
    const { from, to, between, time, passed, share, first, hit } = scene, run = from.run.toward(to.run, between)
    performer.show(run, from.her, to.her, between)
    camera.replay(run, performer, share, first, seconds)
    if (hit && !to.run.fell) {
      effects.dust(performer.middle, STILL, 14, 2.4)
      effects.sparks(performer.middle, performer.travel(2), 18)
    }
    if (to.splash && !from.splash) effects.splash(to.splash)
    this.picture(run, time, passed)
    return { hit, over: false }
  }

  /** Nothing that glows or flies about survives a cut to another time. */
  private cut(): void {
    this.effects.reset()
    this.glow.reset()
    this.words.reset()
    this.gadgets.reset()
    this.pipeline.cut()
  }

  /** Visible answer to something that just happened in the run. */
  burst(run: Run, cue: Cue, time: number): void {
    const { performer, effects, camera } = this
    const s = run.x / METER + run.ahead
    const travel = performer.travel(run.speed / METER)
    this.gadgets.react(run, cue, time, travel, this.world.venue)
    const feet = new T.Vector3(center(s) + run.lane * LANE_WIDTH, -run.y / HEIGHT + 0.05, -s)
    const middle = performer.middle
    // Only wheels and trucks throw sparks.
    const rolls = performer.ride !== 'parkour'
    if (cue === 'grind') {
      if (rolls) effects.sparks(feet, travel, 26)
      else effects.dust(feet, travel, 5, 0.8)
    } else if (cue === 'star') {
      const star = new T.Vector3(feet.x, middle.y + 0.15, feet.z - 0.35)
      effects.burst(star, travel, GOLD, 10)
      if (performer.outfit.hearts) effects.hearts(star, travel, 2)
      performer.cheer(0.3)
    } else if (cue === 'shield' || cue === 'save') {
      effects.burst(middle, travel, TEAL, 26)
      if (cue === 'shield') {
        this.shower(travel, 40)
        this.guard.gather()
      } else {
        this.guard.scatter(middle, travel)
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
    } else if (cue === 'hop') camera.kick(0.35)
    else if (cue === 'ride') {
      if (rolls) effects.sparks(feet, travel, 16)
      effects.dust(feet, travel, 10, 1.2)
      camera.kick(1)
      performer.cheer(0.8)
    } else if (cue === 'bounce' || cue === 'slam') {
      const hard = cue === 'slam'
      effects.dust(feet, travel, hard ? 22 : 12, hard ? 2.4 : 1.5)
      effects.burst(feet, travel, hard ? GOLD : TEAL, hard ? 26 : 12)
      camera.kick(hard ? 1.6 : 1)
      if (hard) camera.shake(0.5)
      performer.cheer(0.9)
    } else if (cue === 'smash') {
      effects.dust(feet, travel, 18, 2.2)
      camera.shake(0.42)
      camera.punch(0.8)
      performer.cheer(0.6)
    } else if (cue === 'perfect' || cue === 'good') {
      const perfect = cue === 'perfect'
      performer.strike(run, perfect)
      this.answer(perfect ? 2 : 1)
      // Small, because it is right in front of the pose that the tap brings.
      effects.burst(middle, travel, perfect ? GOLD : TEAL, perfect ? 11 : 4, 0.12)
      performer.cheer(perfect ? 1 : 0.6)
    } else if (cue === 'ultimate') {
      performer.excel(run)
      // The answer to the tap would stand still in front of her.
      this.beat.reset()
      this.hoop.reset()
      effects.burst(middle, travel, GOLD, 30)
      performer.cheer(1)
    } else if (cue === 'miss') this.answer(0.5)
    else if (cue === 'mega' || cue === 'loop' || cue === 'helix' || cue === 'corkscrew') {
      this.shower(travel, 40)
      if (rolls) effects.sparks(feet, travel, 30)
      camera.kick(1.6)
      performer.cheer(1)
    } else if (cue === 'arrive') {
      this.shower(travel, 46)
      performer.cheer(1)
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
      performer.crash(run, this.world.dry)
      camera.shake(1)
      effects.dust(feet, travel, 14, 2.4)
      if (!run.fell) effects.sparks(middle, travel.multiplyScalar(0.3), 18)
    }
  }

  /** She shows what she makes of the run that is over. */
  react(mood: Mood): void {
    this.performer.react(mood)
    if (mood === 'proud') this.shower(STILL, 48)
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

  get trickName(): string {
    return this.performer.trickName
  }

  get style(): Performer['style'] {
    return this.performer.style
  }

  /** Whether she rolls or slides along, instead of stepping on whatever is below her. */
  glides(run: Run): boolean {
    const { ride, runner } = this.performer
    return ride !== 'parkour' || run.sliding && !runner.rolls || runner.scrapes
  }

  /** Whether that flowed from the trick before it. */
  get linked(): boolean {
    return this.performer.chain.length > 1
  }

  private mark(run: Run): void {
    const { marker } = this.effects
    marker.visible = false
    if (run.grounded || run.riding || run.crash || this.replaying) return
    for (const deck of run.course.decks) {
      const x = run.landing(deck)
      if (x < deck.start || x > deck.end) continue
      const s = x / METER, y = groundAt(deck, x)
      marker.visible = true
      marker.position.set(center(s) + run.targetLane * LANE_WIDTH, -y / HEIGHT + 0.03, -s)
      marker.material.uniforms.uStrength.value = Math.min(1, run.airborne * 5, Math.max(0, (y - run.y) / 57))
      return
    }
  }

  /** Answers a tap: 2 was perfect, 1 good, and 0.5 a miss. */
  private answer(grade: number): void {
    if (this.timing === 'hoop') this.hoop.judge(grade)
    else this.beat.judge(grade)
  }

  /** `dt` are the seconds that pass in the world, and `passed` those of the player, which are more in slow motion. */
  draw(run: Run, time: number, dt: number, ready: boolean, passed = dt): void {
    const { camera, performer, effects } = this
    if (performer.update(run, time, dt, ready, this.pointer) && ready) {
      this.shower(STILL, 26)
      effects.burst(performer.middle, STILL, GOLD, 16)
    }
    camera.orbit = this.orbit
    // The camera moves in the time of the player. Only a crash slows it down with her.
    camera.update(run, performer, run.crash ? dt : passed, time, ready)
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
    this.picture(run, time, dt, passed)
    if (!ready && !run.chill) {
      this.reel.keep(time, run.crash !== null, spare => ({
        run: run.still(), her: performer.still(spare?.her), splash: tumble?.splash ? tumble.splash.clone().add(performer.root.position) : null,
      }))
    }
  }

  /** Draws the world around her, with her and the lens where they are. */
  private picture(run: Run, time: number, dt: number, passed = dt): void {
    const { camera, performer, look, effects } = this
    const s = run.x / METER
    this.world.update(s, time, dt, camera.lens, { anchor: s - lookedBack(run), lift: at => liftAt(run.course, at), gaps: () => gapsOf(run.course), peaks: () => peaksOf(run.course) })
    this.sun.position.copy(keyDirection)
    this.sun.color.copy(keyColor)
    this.water.follow(camera.lens)
    atmosphere.uHero.value.copy(performer.middle)
    atmosphere.uClose.value = camera.closeness
    performer.soles(atmosphere.uFeet.value)
    performer.palms(this.palms)
    const { runner } = performer, rolls = performer.ride !== 'parkour'
    this.footfall = rolls || this.replaying || runner.steps === this.steps ? null : runner.handed ? 'hands' : 'foot'
    this.steps = runner.steps
    if (this.footfall && !(run.grinding && !run.loop)) effects.kick(this.footfall === 'hands' ? this.palms[0] : atmosphere.uFeet.value[runner.foot], performer.travel(run.speed / METER), clamp((run.speed / METER - 9) / 20))
    this.glow.update(run, dt, performer.travel(run.speed / METER), atmosphere.uFeet.value, this.palms, performer.outfit.trail)
    this.track.update(run, time)
    this.gadgets.update(run, time, dt, leg => this.placeAt(leg))
    if (Math.random() < dt * GLITTER_RATE) {
      const spot = goldenSpot(run)
      if (spot) effects.twinkle(spot, GOLD)
    }
    const offered = this.offersTricks && !this.replaying
    this.beat.update(run, offered && this.timing === 'original', performer.middle, camera.lens, camera.closeness, passed)
    this.hoop.update(run, offered && this.timing === 'hoop', performer.middle, performer.upright, camera.lens.position, camera.closeness, dt, passed)
    if ((run.grinding && !run.loop && this.glides(run)) || (rolls && run.riding)) effects.sparks(new T.Vector3(center(s) + run.lane * LANE_WIDTH, -run.y / HEIGHT + 0.02, -s), performer.travel(run.speed / METER), Math.round(dt * (run.riding ? 90 : 260)))
    if (run.pace && !run.crash) {
      this.gusts += Math.min(run.pace, 5) * 8 * dt
      effects.wind(performer.middle, performer.travel(run.speed / METER), Math.floor(this.gusts))
      this.gusts %= 1
    }
    if (rolls && run.loop) effects.sparks(atmosphere.uFeet.value[0].clone(), performer.travel(run.speed / METER * 0.3), Math.round(dt * (run.grinding ? 260 : 120)))
    if (run.grounded && !run.loop) effects.floor.value = -run.y / HEIGHT
    this.mark(run)
    this.guard.update(run, time, dt, performer.middle, performer.upright, camera.lens.position)
    this.words.update(run, performer, camera.lens, this.orbit > 0, this.world.exposure, dt, passed)
    performer.root.renderOrder = this.words.visible ? ORDER.herAfterWords : ORDER.her
    effects.update(dt)

    const speed = clamp((run.speed / METER - 9.5) / 8.5, 0, 1.8)
    look.exposure = this.world.exposure
    look.bloom = this.world.bloom
    heroFill.uFill.value.copy(FILL).multiplyScalar(0.07 + 0.3 * Math.max(camera.reveal, camera.awe) + 0.13 * camera.closeness)
    look.speed = speed * (1 - camera.reveal)
    // Slow motion must not smear what the camera passes.
    look.shutter = dt > 0 ? Math.min(0.9, 0.42 / 60 / Math.max(passed, 1 / 240)) * (1 - camera.reveal) * (1 - camera.awe) * this.world.blur : 0
    // Soft enough for the title to stand out, sharp enough to tell the places apart.
    look.aperture = Math.max(camera.titleWeight * 0.6, camera.awe * AWED)
    look.rider.copy(performer.middle)
    look.reach = Math.max(1, this.hoop.reach)
    look.words.copy(this.words.spot)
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
    for (const root of this.scene.children) {
      // A hidden garment is a player choice, not an effect waiting to appear.
      if (root === this.performer.root) continue
      root.traverse(part => { if (!part.visible) hidden.push(part) })
    }
    for (const part of hidden) {
      part.visible = true
      // Outside the picture it would be skipped. They are never far from her anyway.
      part.frustumCulled = false
    }
    return hidden
  }
}
