import * as T from 'three'
import { calm } from './device.ts'
import { Filmer } from './filmer.ts'
import { center, curvature } from './path.ts'
import type { Performer } from './performer.ts'
import { clamp, HEIGHT, LANE_WIDTH, METER } from './course.ts'
import type { Run } from './run.ts'
import { SEA_LEVEL } from './water.ts'

const { damp, lerp, smoothstep, DEG2RAD } = T.MathUtils
const TITLE_BLEND = 1.05
/** Seconds it takes to go from one camera to the other in the middle of a run. */
const SWITCH_TIME = 0.7
/** Seconds after a wipeout at which the camera starts to turn away from the results, and how long it takes. */
const ASIDE_DELAY = 0.45
const ASIDE_TIME = 0.9
/** How far she moves out of the middle of the picture then, as a share of the way to its edge. */
const ASIDE = 0.45
/** Radians that the camera leans with her when she rides a wall. */
const RIDE_LEAN = 0.23
/** Her knees are not quite straight in the title pose. */
const SLOUCH = 0.03

/** A band of the screen the skater has to herself, as heights from 0 at the top to 1 at the bottom. */
export type Room = { top: number; bottom: number }

/** Slope of the view and tangent of half its angle that make her fill the band, seen from `eye` metres up. */
function fitted(room: Room, eye: number, distance: number, height: number): { slope: number; spread: number } {
  const a = 1 - 2 * room.top, b = 1 - 2 * room.bottom
  const head = (height - eye) / distance, feet = -eye / distance
  // Both ends have to land on their line, which leaves one quadratic for the slope. This form of the root survives a tiny square term.
  const square = a * head - b * feet, linear = (a - b) * (1 - head * feet), rest = b * head - a * feet
  const slope = -2 * rest / (linear + Math.sqrt(linear ** 2 - 4 * square * rest))
  const tangent = (t: number): number => (t - slope) / (1 + t * slope)
  return { slope, spread: (tangent(head) - tangent(feet)) / (a - b) }
}

function eased(t: number): number {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
}

/** Follows the skater with a little weight of its own: it lags, dips, rolls and shakes. */
export class ChaseCamera {
  readonly lens = new T.PerspectiveCamera(56, 1, 0.12, 1600)
  /** 1 on the title screen, 0 in play. */
  reveal = 1
  /** Set when the title is stacked above the skater. */
  room: Room | null = null
  /** The band in use, on its way to `room`. */
  private band: Room | null = null
  private tall = 0
  private lane = 0
  private lift = 0
  private floor = 0
  private air = 0
  private dip = 0
  private dipRate = 0
  private roll = 0
  /** Side of the wall that she rode last. */
  private wall = 1
  private trauma = 0
  private surge = 0
  private kicked = 0
  private blend = 0
  private readonly look = new T.Vector3()
  private readonly filmer = new Filmer(calm)
  /** The low camera right behind her, instead of the wide view from above. */
  private close = false
  /** On its way from 0, the wide view, to 1, the close one. */
  private closing = 0
  private wreck = 0
  private readonly wreckEye = new T.Vector3()
  private readonly wreckLook = new T.Vector3()

  constructor() {
    this.lens.rotation.order = 'YXZ'
  }

  resize(aspect: number): void {
    this.lens.aspect = aspect
    this.lens.updateProjectionMatrix()
  }

  /** Chooses the camera. It swings over during a run, and is simply there with `cut`. */
  film(close: boolean, cut: boolean): void {
    this.close = close
    if (cut) this.closing = close ? 1 : 0
  }

  /** How much of the close view is on screen, from 0 to 1. */
  get closeness(): number {
    return eased(this.closing) * (1 - this.reveal)
  }

  /** Cuts to the chase, or to the title screen. */
  reset(title: boolean): void {
    this.lane = this.lift = this.floor = this.air = this.dip = this.dipRate = this.roll = this.trauma = this.surge = this.kicked = this.wreck = 0
    this.blend = title ? 0 : 1
    this.reveal = title ? 1 : 0
    this.band = null
    this.closing = this.close ? 1 : 0
    this.filmer.reset()
  }

  shake(amount: number): void {
    this.trauma = Math.min(1, this.trauma + amount)
  }

  /** A downward shove, in metres per second. */
  punch(speed: number): void {
    this.dipRate -= speed
  }

  /** Widens the view for a moment, as if the air opened up. */
  kick(amount: number): void {
    this.kicked = Math.max(this.kicked, amount)
  }

  update(run: Run, performer: Performer, dt: number, time: number, ready: boolean): void {
    const { lens } = this
    const s = run.x / METER
    if (!ready) this.blend = Math.min(1, this.blend + dt / TITLE_BLEND)
    this.reveal = 1 - eased(this.blend)
    const portrait = clamp((1.25 - lens.aspect) / 0.75)
    const height = -run.y / HEIGHT
    if (run.grounded) this.floor = damp(this.floor, height, 14, dt)
    this.air = damp(this.air, run.grounded || run.riding ? 0 : 1, 6, dt)
    if (run.riding) this.wall = run.riding.side
    this.lift = damp(this.lift, Math.max(-0.75, this.floor * 0.45 + height * 0.55), 8, dt)
    this.lane = damp(this.lane, run.lane * LANE_WIDTH, 8.5, dt)
    this.dipRate += (-120 * this.dip - 15 * this.dipRate) * dt
    this.dip += this.dipRate * dt
    this.kicked = damp(this.kicked, 0, 2.6, dt)
    // Follows within a few frames. Jumping straight to the new view reads as a dropped frame.
    this.surge = damp(this.surge, this.kicked, 16, dt)
    this.trauma = Math.max(0, this.trauma - dt * (run.crash ? 0.9 : 1.7))
    // Beyond 1 only at a raised pace.
    const speed = clamp((run.speed / METER - 9.5) / 8.5, 0, 1.8)
    const bend = curvature(s + 4)
    this.roll = damp(this.roll, -0.036 * run.lean + clamp(bend * 2.2, -0.05, 0.05), 6, dt)

    // Chase position.
    const behind = 4.35 + 0.75 * portrait + 0.35 * speed + this.surge * 0.5
    const riderX = run.lane * LANE_WIDTH
    const lateral = lerp(this.lane, riderX, 0.4 * portrait) * (0.8 + portrait * 0.14)
    const chase = new T.Vector3(center(s - behind) + lateral, 2.34 + 0.5 * portrait + this.lift + this.dip, -(s - behind))
    const focus = new T.Vector3(center(s + 6.2) * 0.42 + center(s) * 0.58 + riderX * 0.3 + this.lane * 0.5, 0.98 + this.lift + this.air * 0.16 + this.dip * 0.5 - portrait * 0.1, -(s + 2.6))
    let chaseFov = 56 + portrait * 13 + speed * 7 + this.surge * 9
    let roll = this.roll
    this.closing = clamp(this.closing + (this.close ? dt : -dt) / SWITCH_TIME)
    if (this.closing > 0) {
      const shot = this.filmer.film(run, lens.aspect, portrait, speed, this.surge, dt), share = eased(this.closing)
      chase.lerp(shot.eye, share)
      focus.lerp(shot.look, share)
      chaseFov = lerp(chaseFov, shot.fov, share)
      roll = lerp(roll, shot.roll, share)
    } else this.filmer.reset()

    // Title position: low and off to one side, looking into the sun, with the skates in frame.
    const drift = Math.sin(time * 0.23) * 0.09
    const titleX = center(s) - 0.8 * (1 - portrait) + drift
    const title = new T.Vector3(titleX, 1.08 + 0.2 * portrait + 0.02 * Math.sin(time * 0.4), -s + 3.15 + portrait * 1.45)
    const titleFocus = new T.Vector3(center(s) - 0.92 * (1 - portrait) + drift * 0.5, 0.93, -s)
    let titleFov = 40
    if (this.room) {
      const { top, bottom } = this.room
      const tall = performer.height - SLOUCH
      this.tall = this.band ? damp(this.tall, tall, 11, dt) : tall
      this.band = this.band ? { top: damp(this.band.top, top, 11, dt), bottom: damp(this.band.bottom, bottom, 11, dt) } : { top, bottom }
      const distance = title.z - titleFocus.z
      const { slope, spread } = fitted(this.band, title.y, distance, this.tall)
      titleFocus.y = title.y + slope * distance
      titleFov = 2 * Math.atan(spread) / DEG2RAD
    }

    lens.position.lerpVectors(chase, title, this.reveal)
    this.look.lerpVectors(focus, titleFocus, this.reveal)
    const fov = lerp(chaseFov, titleFov, this.reveal)
    if (Math.abs(lens.fov - fov) > 1e-3) {
      lens.fov = fov
      lens.updateProjectionMatrix()
    }
    if (run.crash) {
      // Drift after the body instead of cutting, and lean over the edge when she drops into the water.
      const { middle } = performer
      const sunk = run.fell, near = eased(this.closing)
      if (this.wreck === 0) this.wreckEye.copy(lens.position)
      this.wreck += dt
      const up = sunk ? 3.1 - 1.3 * near : 1.5 - 0.6 * near, back = sunk ? 2.9 - 0.6 * near : 3.9 - 1.4 * near
      // Up close it goes down to her between the decks.
      const lowest = sunk ? lerp(1.4, SEA_LEVEL + 1.6, near) : 0.9 - 0.3 * near
      const wanted = new T.Vector3(middle.x * 0.85 + this.wreckEye.x * 0.15, Math.max(middle.y + up, lowest), middle.z + back)
      this.wreckEye.lerp(wanted, 1 - Math.exp(-dt * (3.2 + 2.2 * near)))
      lens.position.copy(this.wreckEye)
      this.wreckLook.lerp(middle, this.wreck <= dt ? 1 : 1 - Math.exp(-dt * 9))
      this.look.copy(this.wreckLook)
    }
    const toward = this.look.clone().sub(lens.position)
    let yaw = Math.atan2(-toward.x, -toward.z)
    let pitch = Math.atan2(toward.y, Math.hypot(toward.x, toward.z))
    if (run.crash) {
      // The results cover the left side of a wide screen and the lower part of an upright one.
      const share = ASIDE * eased(clamp((this.wreck - ASIDE_DELAY) / ASIDE_TIME)), reach = Math.tan(lens.fov * DEG2RAD / 2)
      if (lens.aspect > 1) yaw += Math.atan(share * reach * lens.aspect)
      else pitch -= Math.atan(share * reach)
    }
    // Noise rather than random jumps, so the shake has direction and frame-rate does not matter.
    const jolt = this.trauma ** 2
    const buzz = run.grinding ? 0.0035 : run.riding ? 0.002 : 0.0011 * speed * (run.grounded ? 1 : 0.3) * (1 - this.reveal)
    const shakeYaw = Math.sin(time * 53) * 0.6 + Math.sin(time * 87 + 1) * 0.4
    const shakePitch = Math.sin(time * 61 + 2) * 0.6 + Math.sin(time * 97) * 0.4
    lens.rotation.set(
      pitch + shakePitch * (jolt * 0.05 + buzz), yaw + shakeYaw * (jolt * 0.045 + buzz * 0.7),
      (roll + this.wall * RIDE_LEAN * run.tilt * (calm ? 0 : 1)) * (1 - this.reveal) + shakeYaw * jolt * 0.04 - 1.2 * DEG2RAD * this.reveal,
    )
    lens.updateMatrixWorld(true)
  }

  /** Focus distance for depth of field. */
  focusOn(point: T.Vector3): number {
    return point.distanceTo(this.lens.position)
  }

  get titleWeight(): number {
    return smoothstep(this.reveal, 0.05, 0.9)
  }
}
