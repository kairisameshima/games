import * as T from 'three'
import { Aquarium } from './aquarium.ts'
import { atmosphere, setTimeOfDay } from './atmosphere.ts'
import { Brooklyn } from './brooklyn.ts'
import { clamp } from './course.ts'
import type { Gadgets } from './gadgets.ts'
import type { Kit } from './kit.ts'
import { CLIMATES, type Mood } from './moods.ts'
import { Pier } from './pier.ts'
import { legAt, legStretch, tunnelAfter, VENUES, venueOf, type Stretch, type Venue } from './route.ts'
import type { Frame, Scenery } from './scenery.ts'
import { School } from './school.ts'
import type { Sky, SkyLight } from './sky.ts'
import { Tunnel } from './tunnel.ts'

/** Metres of a tunnel behind the camera when one place is exchanged for the next. Then neither of them is in sight. */
const EXCHANGE = 6
/** Metres before a tunnel at which it is built, beyond what can be seen. */
const SIGHT = 290
/** Seconds that the light takes to change in there. */
const ADAPT = 0.8
/** Parts of a stretch at which the evening begins, and at which it is night. */
const EVENING = 0.3
const NIGHT = 0.82

type Place = { scenery: Scenery; light: SkyLight }
/** Textures that all places use for their ground. */
export type Ground = Readonly<Record<string, T.IUniform>>

/** What stands to both sides of the track. */
const SCENERIES: Readonly<Record<Venue, (kit: Kit, ground: Ground) => Promise<Scenery>>> = {
  pier: (kit, ground) => Pier.load(kit, ground), school: kit => School.load(kit), aquarium: kit => Aquarium.load(kit), brooklyn: (kit, ground) => Brooklyn.load(kit, ground),
}

/** The places a run leads through. Only one is there at a time, and it is exchanged for the next inside a tunnel. */
export class World {
  readonly root = new T.Group()
  exposure = 1
  bloom = 0
  blur = 1
  private readonly places = new Map<Venue, Place>()
  private readonly opening = new Map<Venue, Promise<void>>()
  private readonly tunnel = new Tunnel()
  private readonly scene: T.Scene
  private readonly kit: Kit
  private readonly sky: Sky
  private readonly gadgets: Gadgets
  private readonly ground: Ground
  /** What every leg shows, as far as that is decided. */
  private route: Venue[] = []
  private leg = 0
  private stretch: Stretch = legStretch(0)
  /** The leg that ends at the tunnel that is standing, or -1. */
  private built = -1
  /** The light that is left behind after an exchange, and how far the new one has taken over. */
  private before: { mood: Mood; light: T.Texture } | null = null
  private adapted = 1

  constructor(scene: T.Scene, kit: Kit, sky: Sky, gadgets: Gadgets, ground: Ground) {
    this.scene = scene
    this.kit = kit
    this.sky = sky
    this.gadgets = gadgets
    this.ground = ground
    this.root.add(this.tunnel.root)
  }

  /** Fetches a place and builds it, once. `prepare` gets what is new ready for the graphics chip before it can appear. */
  open(venue: Venue, camera: T.Camera, prepare: (root: T.Object3D) => Promise<void>): Promise<void> {
    const known = this.opening.get(venue)
    if (known) return known
    const opening = this.build(venue, camera, prepare)
    this.opening.set(venue, opening)
    // A failed download may succeed next time.
    opening.catch(() => this.opening.delete(venue))
    return opening
  }

  private async build(venue: Venue, camera: T.Camera, prepare: (root: T.Object3D) => Promise<void>): Promise<void> {
    const arriving = Promise.all([SCENERIES[venue](this.kit, this.ground), this.gadgets.equip(venue)])
    // The light needs none of the files.
    const light = this.sky.capture(CLIMATES[venue]), [scenery] = await arriving
    // Some of it is only made when it comes into view, and nothing may be new to the graphics chip by then.
    scenery.update({ s: 0, anchor: 0, time: 0, dt: 0, camera, stretch: legStretch(0), lift: () => 0, gaps: () => [], peaks: () => [] })
    scenery.root.visible = false
    this.tunnel.furnish(venue, this.kit)
    this.root.add(scenery.root)
    await this.polish(scenery, prepare)
    this.places.set(venue, { scenery, light })
  }

  /** Readies the place that the game opened in, once its first picture is up. */
  settle(prepare: (root: T.Object3D) => Promise<void>): Promise<void> {
    return this.polish(this.places.get(this.route[0])!.scenery, prepare)
  }

  private async polish(scenery: Scenery, prepare: (root: T.Object3D) => Promise<void>): Promise<void> {
    for (const root of [scenery.root, this.gadgets.root, this.tunnel.root]) await prepare(root)
  }

  /** The place that she is in. */
  get venue(): Venue {
    return this.route[this.leg]
  }

  /** Whether there is a floor below the track instead of water. */
  get dry(): boolean {
    return CLIMATES[this.venue].pool < 0
  }

  /** Whether she is in a tunnel. */
  inTunnel(s: number): boolean {
    const { from, to } = tunnelAfter(legAt(s))
    return s > from && s < to
  }

  /** What a leg shows. One that has not arrived in time is left out, and the run stays where it is. */
  venueAt(leg: number): Venue {
    const decided = this.route[leg]
    if (decided) return decided
    const wanted = venueOf(leg, this.route[0])
    return this.places.has(wanted) ? wanted : this.route[this.route.length - 1]
  }

  /** Back to the start of a run that begins in an open place. */
  reset(first: Venue): void {
    this.route = [first]
    this.built = -1
    this.tunnel.hide()
    this.enter(0)
    this.before = null
  }

  private enter(leg: number): void {
    const left = this.places.get(this.route[this.leg])
    if (left) this.before = { mood: CLIMATES[this.route[this.leg]].night, light: left.light.night }
    this.adapted = 0
    this.leg = leg
    this.stretch = legStretch(leg)
    const venue = this.route[leg] = this.venueAt(leg), place = this.places.get(venue)!
    for (const { scenery } of this.places.values()) scenery.root.visible = scenery === place.scenery
    this.scene.environment = place.light.day
    atmosphere.uVenue.value = VENUES.indexOf(venue)
    atmosphere.uOpen.value = CLIMATES[venue].open ? 1 : 0
    atmosphere.uPool.value = CLIMATES[venue].pool
  }

  /** `s` is where she is, in metres along the course. */
  update(s: number, time: number, dt: number, camera: T.Camera, { anchor, lift, gaps, peaks }: Pick<Frame, 'anchor' | 'lift' | 'gaps' | 'peaks'>): void {
    const eye = -camera.position.z
    if (this.built === this.leg && eye > tunnelAfter(this.leg).from + EXCHANGE) this.enter(this.leg + 1)
    if (this.built !== this.leg && s > tunnelAfter(this.leg).from - SIGHT) {
      this.built = this.leg
      this.route[this.leg + 1] = this.venueAt(this.leg + 1)
      this.tunnel.build(this.leg, this.route[this.leg + 1])
    }
    this.adapted = this.before ? Math.min(1, this.adapted + dt / ADAPT) : 1
    if (this.adapted === 1) this.before = null
    // Before the exchange the curtain hides that there is nothing behind it.
    this.tunnel.veil(this.built === this.leg ? 1 : 1 - this.adapted)
    this.light(s, time)
    this.places.get(this.route[this.leg])!.scenery.update({ s, anchor, time, dt, camera, stretch: this.stretch, lift, gaps, peaks })
  }

  private light(s: number, time: number): void {
    const venue = this.route[this.leg], { day, night } = CLIMATES[venue], { before, adapted } = this
    const start = Math.max(0, this.stretch.from), passed = clamp((s - start) / (this.stretch.to - start))
    const dusk = before ? 1 - adapted : T.MathUtils.smoothstep(passed, EVENING, NIGHT), dark = before ? before.mood : night
    setTimeOfDay(day, dark, dusk, time)
    atmosphere.uNightLight.value = before ? before.light : this.places.get(venue)!.light.night
    this.blur = CLIMATES[venue].blur
    this.exposure = T.MathUtils.lerp(day.exposure, dark.exposure, dusk)
    this.bloom = T.MathUtils.lerp(day.bloom, dark.bloom, dusk)
  }
}
