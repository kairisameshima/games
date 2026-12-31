import * as T from 'three'
import { newSpot, spotAt } from './coils.ts'
import { calm } from './device.ts'
import { Filmer } from './filmer.ts'
import { fitted, standoff, usable, type Room } from './framing.ts'
import { Hills } from './hills.ts'
import { center, curvature, heading } from './path.ts'
import type { Performer } from './performer.ts'
import { clamp, HEIGHT, LANE_WIDTH, loopLength, loopPace, METER, type Loop } from './course.ts'
import type { Run } from './run.ts'
import { SEA_LEVEL } from './water.ts'

const { damp, lerp, smoothstep, DEG2RAD } = T.MathUtils
const UP = new T.Vector3(0, 1, 0)
const TITLE_BLEND = 1.05
/** The wide view from above, right behind her, or right behind her at the height of her knees. */
export const ANGLES = ['wide', 'close', 'low'] as const
export type Angle = (typeof ANGLES)[number]
/** Seconds it takes to go from one camera to the other in the middle of a run. */
const SWITCH_TIME = 0.7
/** Radians that the camera leans with her when she rides a wall. */
const RIDE_LEAN = 0.23
/** In a loop the camera rides along: metres behind her along the track and above it, in the wide, the close and the low view, and its angle of view. */
const LOOP_RIDE = { behind: { wide: 4.2, close: 2.9, low: 2.3 }, above: { wide: 2.2, close: 1.45, low: 0.85 }, fov: 68 } as const
/** Metres in which it goes over to that, and back. */
const LOOP_BLEND = 4
/** A loop is so tight at its top that the same length of track would bring it twice as close to her there. The share by which it keeps further back, and radians behind the top at which that is most. */
const LOOP_TOP = { further: 1, late: 0.7 }
/** Metres ahead at which it looks on a slope, and the share of the slope behind her by which it stands higher or lower. */
const SLOPE_AHEAD = 3
/** How fast it makes up for hills, and the most metres that it lags behind there. */
const HILL_PACE = 2.3
const HILL_LAG = 1.3
const SLOPE_BEHIND = 0.55
/** For players who want less motion it watches from the side instead, upright: radii and metres toward the sea, radii behind the middle, and radii up. */
const LOOP_VIEW = { aside: 2, further: 3.5, behind: 0.8, height: 1 }
/** Share of her height that the camera goes along with in a jump, and in a flight off a huge ramp. */
const JUMP_ALONG = 0.55
const FLIGHT_ALONG = 0.96
/** Share of its distance by which it comes closer in such a flight, because nothing but her tricks matters there. */
const CLOSER = 0.27
/** How far it turns toward her while it is close, and degrees by which its angle of view gets smaller. */
const FACES = 0.45
const LONGER = 9
/** On its way around her in an ultimate trick: metres from her on a wide screen and on an upright one, height above her as a share of that, the share of the way in which it comes up to her and falls back again, metres around her in which nothing is cut away, and how much of the way down to the ground may be cut away. */
const AROUND = { distance: [2.5, 2.8], height: 0.08, near: 0.16, room: 1.25, floor: 0.92 } as const
/**
 * On the way down from a huge ramp it swings over her and looks at where she lands, as in the snowboarding games. Tangents of the angles at which
 * she and the middle of the picture are above it in the end, which work at any distance, the shares of the flight in which it swings there, and how
 * quickly it settles after the landing.
 */
const SOARING = { her: -0.5, middle: -0.36, swings: [0.42, 0.96], pace: 3 } as const
/** In the replay of a crash it is beside her: metres from her on a wide screen and on an upright one, height above her, degrees from right behind her at the beginning and at the end, its angle of view, and how fast it follows her tumble. */
const REPLAY = { distance: [3.1, 3.9], height: 0.45, around: [128, 72], fov: 48, pace: 9 } as const
/** Metres above the sea that it never goes below. */
const DRY = 1.1
/** Metres from the lens at which the picture begins. */
const NEAR = 0.12
/** Her knees are not quite straight in the title pose. */
const SLOUCH = 0.03

function eased(t: number): number {
  return t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
}

/** Follows the skater with a little weight of its own: it lags, dips, rolls and shakes. */
export class ChaseCamera {
  readonly lens = new T.PerspectiveCamera(56, 1, NEAR, 1600)
  /** 1 on the title screen, 0 in play. */
  reveal = 1
  /** Set when the title is stacked above the skater. */
  room: Room | null = null
  /** The band in use, on its way to `room`. */
  private band: Room | null = null
  private tall = 0
  /** Where she stands from left to right in it, and how much of that she is away from her usual place. */
  private middle = 0.5
  private moved = 0
  private lane = 0
  private lift = 0
  /** Metres that the ground rises with every metre. */
  private grade = 0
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
  /** The loop that she is on or has just left, and how far around she is. It counts on behind the loop, until the camera is out as well. */
  private track: { loop: Loop; angle: number } | null = null
  /** How far it has come on its way around her in an ultimate trick, from 0 to 1. */
  orbit = 0
  /** How far it has come up to her on a flight off a huge ramp. */
  private closer = 0
  /** How far it has swung over her on it. */
  private soaring = 0
  private readonly rideEye = new T.Vector3()
  private readonly spot = newSpot()
  private readonly rideTurn = new T.Quaternion()
  private rideShare = 0
  private readonly look = new T.Vector3()
  private readonly filmer = new Filmer(calm)
  private readonly hills = new Hills(HILL_PACE, HILL_LAG)
  private angle: Angle = 'wide'
  /** On its way from 0, the wide view, to 1, the close one. */
  private closing = 0
  /** On its way from 0, the close view, to 1, the low one. */
  private lowering = 0
  private wreck = 0
  private readonly wreckEye = new T.Vector3()
  private readonly wreckLook = new T.Vector3()
  /** What the replay looks at, and to which side of her it stands. */
  private readonly subject = new T.Vector3()
  private beside = 1

  constructor() {
    this.lens.rotation.order = 'YXZ'
  }

  resize(aspect: number): void {
    this.lens.aspect = aspect
    this.lens.updateProjectionMatrix()
  }

  /** Chooses the camera. It swings over during a run, and is simply there with `cut`. */
  film(angle: Angle, cut: boolean): void {
    this.angle = angle
    if (cut) this.settle()
  }

  private settle(): void {
    this.closing = this.angle === 'wide' ? 0 : 1
    this.lowering = this.angle === 'low' ? 1 : 0
  }

  /** How much of the close or the low view is on screen, from 0 to 1. */
  get closeness(): number {
    return eased(this.closing) * (1 - this.reveal)
  }

  /** Cuts to the chase, or to the title screen. */
  reset(title: boolean): void {
    this.lane = this.lift = this.grade = this.floor = this.air = this.dip = this.dipRate = this.roll = this.trauma = this.surge = this.kicked = this.wreck = 0
    this.track = null
    this.soaring = this.closer = 0
    this.blend = title ? 0 : 1
    this.reveal = title ? 1 : 0
    this.band = null
    this.settle()
    this.filmer.reset()
    this.hills.reset()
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

  /** `dt` are the seconds that the camera has to move, whatever happens to the time of the world. */
  update(run: Run, performer: Performer, dt: number, time: number, ready: boolean): void {
    const { lens } = this
    const s = run.x / METER + run.ahead
    if (!ready) this.blend = Math.min(1, this.blend + dt / TITLE_BLEND)
    this.reveal = 1 - eased(this.blend)
    const portrait = clamp((1.25 - lens.aspect) / 0.75)
    const height = -run.y / HEIGHT + this.hills.follow(run, dt) + Math.min(0, performer.lifted)
    // Down a drop it comes along before she lands.
    if (run.grounded) this.floor = damp(this.floor, height, 14, dt)
    else if (height < this.floor) this.floor = damp(this.floor, height, 7, dt)
    this.air = damp(this.air, run.grounded || run.riding ? 0 : 1, 6, dt)
    if (run.riding) this.wall = run.riding.side
    // A jump shows as a jump, but a flight off a huge ramp would take her out of the picture.
    const along = run.flight ? FLIGHT_ALONG : JUMP_ALONG
    this.lift = damp(this.lift, Math.max(-0.75, this.floor * (1 - along) + height * along), run.flight ? 20 : 8, dt)
    this.grade = damp(this.grade, run.grounded && !run.loop ? -Math.tan(run.angle) * METER / HEIGHT : 0, 1.6, dt)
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
    this.closer = damp(this.closer, run.flight ? 1 : 0, 3.2, dt)
    const behind = (4.35 + 0.75 * portrait + 0.35 * speed + this.surge * 0.5) * (1 - CLOSER * this.closer)
    const riderX = run.lane * LANE_WIDTH
    const lateral = lerp(this.lane, riderX, 0.4 * portrait) * (0.8 + portrait * 0.14)
    const chase = new T.Vector3(center(s - behind) + lateral, 2.34 + 0.5 * portrait + this.lift + this.dip - this.grade * behind * SLOPE_BEHIND, -(s - behind))
    const focus = new T.Vector3(center(s + 6.2) * 0.42 + center(s) * 0.58 + riderX * 0.3 + this.lane * 0.5, 0.98 + this.lift + this.grade * SLOPE_AHEAD + this.air * 0.16 + this.dip * 0.5 - portrait * 0.1, -(s + 2.6))
    // Nothing rushes past her up there that would need a wide view.
    focus.y = lerp(focus.y, performer.middle.y, FACES * this.closer)
    let chaseFov = 56 + portrait * 13 + (speed * 7 + this.surge * 9) * (1 - 0.6 * this.closer) - LONGER * this.closer
    let roll = this.roll
    this.closing = clamp(this.closing + (this.angle === 'wide' ? -dt : dt) / SWITCH_TIME)
    if (this.closing === 0) this.lowering = 0
    else if (this.angle !== 'wide') this.lowering = clamp(this.lowering + (this.angle === 'low' ? dt : -dt) / SWITCH_TIME)
    if (this.closing > 0) {
      const shot = this.filmer.film(run, lens.aspect, portrait, eased(this.lowering), speed, this.surge, dt, performer.lifted), share = eased(this.closing)
      chase.lerp(shot.eye, share)
      focus.lerp(shot.look, share)
      chaseFov = lerp(chaseFov, shot.fov, share)
      roll = lerp(roll, shot.roll, share)
    } else this.filmer.reset()

    if (!calm) this.soar(run, performer.middle, chase, focus, dt)

    if (run.loop) this.track = { loop: run.loop, angle: run.around }
    else if (this.track) this.track.angle = loopLength(this.track.loop) + (run.x - this.track.loop.end) / METER / loopPace(this.track.loop)
    const riding = this.track !== null && this.rideAlong(this.track, performer, portrait)
    if (!riding) this.track = null

    // Title position: low and off to one side, looking into the sun, with the skates in frame.
    const drift = Math.sin(time * 0.23) * 0.09
    const titleX = center(s) - 0.8 * (1 - portrait) + drift
    const title = new T.Vector3(titleX, 1.08 + 0.2 * portrait + 0.02 * Math.sin(time * 0.4), -s + 3.15 + portrait * 1.45)
    const titleFocus = new T.Vector3(center(s) - 0.92 * (1 - portrait) + drift * 0.5, 0.93, -s)
    let titleFov = 40
    if (this.room) {
      const { top, bottom, middle } = this.room
      const tall = performer.height - SLOUCH
      this.tall = this.band ? damp(this.tall, tall, 11, dt) : tall
      this.moved = this.band ? damp(this.moved, middle === undefined ? 0 : 1, 11, dt) : middle === undefined ? 0 : 1
      this.band = this.band ? { top: damp(this.band.top, top, 11, dt), bottom: damp(this.band.bottom, bottom, 11, dt) } : { top, bottom }
      const away = standoff(this.band), distance = (title.z - titleFocus.z) * away
      title.z = titleFocus.z + distance
      const { slope, spread } = fitted(usable(this.band, away), title.y, distance, this.tall)
      titleFocus.y = title.y + slope * distance
      titleFov = 2 * Math.atan(spread) / DEG2RAD
      if (middle !== undefined) this.middle = this.moved > 0.01 ? damp(this.middle, middle, 11, dt) : middle
      const beside = center(s) - (2 * this.middle - 1) * spread * lens.aspect * distance + drift
      title.x = lerp(title.x, beside, this.moved)
      titleFocus.x = lerp(titleFocus.x, beside, this.moved)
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
    const yaw = Math.atan2(-toward.x, -toward.z), pitch = Math.atan2(toward.y, Math.hypot(toward.x, toward.z))
    // Noise rather than random jumps, so the shake has direction and frame-rate does not matter.
    const jolt = this.trauma ** 2
    const buzz = run.grinding ? 0.0035 : run.riding ? 0.002 : 0.0011 * speed * (run.grounded ? 1 : 0.3) * (1 - this.reveal)
    const shakeYaw = Math.sin(time * 53) * 0.6 + Math.sin(time * 87 + 1) * 0.4
    const shakePitch = Math.sin(time * 61 + 2) * 0.6 + Math.sin(time * 97) * 0.4
    lens.rotation.set(
      pitch + shakePitch * (jolt * 0.05 + buzz), yaw + shakeYaw * (jolt * 0.045 + buzz * 0.7),
      (roll + this.wall * RIDE_LEAN * run.tilt * (calm ? 0 : 1)) * (1 - this.reveal) + shakeYaw * jolt * 0.04 - 1.2 * DEG2RAD * this.reveal,
    )
    if (riding && !run.crash) {
      lens.position.lerp(this.rideEye, this.rideShare)
      lens.quaternion.slerp(this.rideTurn, this.rideShare)
      lens.fov = lerp(lens.fov, LOOP_RIDE.fov + 8 * portrait, this.rideShare)
      lens.updateProjectionMatrix()
    }
    if (this.orbit > 0 && !run.crash) this.goAround(performer, portrait)
    else if (lens.near !== NEAR) {
      lens.near = NEAR
      lens.updateProjectionMatrix()
    }
    lens.updateMatrixWorld(true)
  }

  /** Films the replay of a crash from beside her. `share` is how far it is, and `dt` the seconds of the player since the last picture. With `cut` it begins. */
  replay(run: Run, { middle }: Performer, share: number, cut: boolean, dt: number): void {
    const { lens, subject } = this, portrait = clamp((1.25 - lens.aspect) / 0.75)
    if (cut) {
      subject.copy(middle)
      // Across the free lanes and not from beside the track.
      this.beside = run.lane > 0.5 ? -1 : 1
    }
    // Along the course it stays level with her, and only the bumps of a tumble are smoothed away.
    subject.set(damp(subject.x, middle.x, REPLAY.pace, dt), damp(subject.y, middle.y, REPLAY.pace, dt), middle.z)
    const distance = lerp(...REPLAY.distance, portrait), around = heading(run.x / METER) + this.beside * DEG2RAD * (calm ? 90 : lerp(...REPLAY.around, eased(share)))
    lens.position.set(subject.x + distance * Math.sin(around), Math.max(subject.y + REPLAY.height, SEA_LEVEL + DRY), subject.z + distance * Math.cos(around))
    lens.quaternion.setFromRotationMatrix(new T.Matrix4().lookAt(lens.position, subject, UP))
    lens.fov = REPLAY.fov
    // Whatever stands between the two is cut open, but not the track or the sea.
    const ground = run.fell ? SEA_LEVEL : -run.y / HEIGHT
    lens.near = clamp(this.groundFrom(lens.position.y - ground, lens.position.y - subject.y, distance), NEAR, distance - AROUND.room)
    lens.updateProjectionMatrix()
    lens.updateMatrixWorld(true)
  }

  /** Metres from the lens up to which nothing of the ground is in the picture, at a height above it. The lens looks at a point that is `below` it and `distance` away. */
  private groundFrom(height: number, below: number, distance: number): number {
    const half = this.lens.fov / 2 * DEG2RAD
    return AROUND.floor * height * Math.cos(half) / Math.sin(Math.atan2(below, distance) + half)
  }

  /** Raises its place and lowers what it looks at on the way down from a huge ramp. */
  private soar({ flight, x }: Run, her: T.Vector3, eye: T.Vector3, look: T.Vector3, dt: number): void {
    this.soaring = flight ? smoothstep((x - flight.start) / (flight.end - flight.start), ...SOARING.swings) : damp(this.soaring, 0, SOARING.pace, dt)
    if (this.soaring < 0.001) return
    eye.y = lerp(eye.y, her.y - Math.hypot(eye.x - her.x, eye.z - her.z) * SOARING.her, this.soaring)
    look.y = lerp(look.y, eye.y + Math.hypot(look.x - eye.x, look.z - eye.z) * SOARING.middle, this.soaring)
  }

  /** How close it is to her in an ultimate trick, from 0 to 1. */
  get awe(): number {
    return calm ? 0 : smoothstep(Math.min(this.orbit, 1 - this.orbit), 0, AROUND.near)
  }

  /** Once around her, from where it is and back to there, upright as she is upright. For players who want less motion time stops as well, but the camera stays. */
  private goAround({ middle: her, upright: up, position: feet }: Performer, portrait: number): void {
    if (calm) return
    const { lens, awe } = this, away = lens.position.clone().sub(her), rise = away.dot(up), level = away.addScaledVector(up, -rise)
    const distance = lerp(...AROUND.distance, portrait), turn = this.rideTurn.setFromAxisAngle(up, 2 * Math.PI * this.orbit)
    level.setLength(lerp(level.length(), distance, awe)).applyQuaternion(turn)
    lens.position.copy(her).add(level).addScaledVector(up, lerp(rise, distance * AROUND.height, awe))
    // Turned by the same angle she stays where she was in the picture. Up close she comes to its middle.
    lens.quaternion.premultiply(turn).slerp(new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(lens.position, her, up)), awe)
    // Walls, signs and track that it passes on its way are cut open, so that nothing hides her. The ground she skates on stays whole down to the lower edge of the picture.
    const height = lens.position.clone().sub(feet).dot(up), whole = this.groundFrom(height, height - her.clone().sub(feet).dot(up), distance)
    lens.near = lerp(NEAR, Math.max(NEAR, Math.min(lens.position.distanceTo(her) - AROUND.room, whole)), awe)
    lens.updateProjectionMatrix()
  }

  /** Works out where the camera is while she goes around a loop. Returns whether it still has to do with it. */
  private rideAlong({ loop, angle }: { loop: Loop; angle: number }, performer: Performer, portrait: number): boolean {
    const full = loopLength(loop), pace = loopPace(loop), { spot } = this
    const ride = ({ wide, close, low }: Record<Angle, number>): number => lerp(wide, lerp(close, low, eased(this.lowering)), eased(this.closing))
    const top = loop.shape === 'loop' ? ((1 - Math.cos(Math.min(angle, full) - LOOP_TOP.late)) / 2) ** 2 : 0
    const last = angle - (ride(LOOP_RIDE.behind) + 0.8 * portrait) * (1 + LOOP_TOP.further * top) / pace, blend = LOOP_BLEND / pace
    // On the flat in front of the loop and behind it, it is where it would be anyway.
    this.rideShare = Math.min(smoothstep(angle, 0, blend), 1 - smoothstep(last, full, full + blend))
    if (last > full + blend) return false
    const target = performer.middle
    if (calm && loop.shape === 'loop') {
      const at = (loop.start + loop.end) / 2 / METER - loop.radius * LOOP_VIEW.behind
      this.rideEye.set(center(at) - loop.radius * LOOP_VIEW.aside - LOOP_VIEW.further, loop.radius * LOOP_VIEW.height - loop.from / HEIGHT, -at)
      this.rideShare *= 1 - smoothstep(angle, full - 0.8, full)
      this.rideTurn.setFromRotationMatrix(new T.Matrix4().lookAt(this.rideEye, target, UP))
      return true
    }
    const on = clamp(last, 0, full)
    spotAt(loop, on, spot)
    this.rideEye.copy(spot.position)
    if (last !== on) {
      // Before its beginning and behind its end the course goes on along its own line.
      const s = (last < 0 ? loop.start : loop.end) / METER + (last - on) * pace
      this.rideEye.x += center(s) - center(-spot.position.z)
      this.rideEye.z = -s
    }
    if (calm && loop.shape === 'corkscrew') {
      // Upright, along the line that the track winds around.
      this.rideEye.set(center(-this.rideEye.z), loop.radius + lerp(-loop.from, -loop.to, on / full) / HEIGHT, this.rideEye.z)
      this.rideTurn.setFromRotationMatrix(new T.Matrix4().lookAt(this.rideEye, target, UP))
      return true
    }
    this.rideEye.addScaledVector(spot.up, ride(LOOP_RIDE.above))
    spotAt(loop, clamp((on + Math.min(angle, full)) / 2, 0, full), spot)
    this.rideTurn.setFromRotationMatrix(new T.Matrix4().lookAt(this.rideEye, target, spot.up))
    return true
  }

  /** Focus distance for depth of field. */
  focusOn(point: T.Vector3): number {
    return point.distanceTo(this.lens.position)
  }

  get titleWeight(): number {
    return smoothstep(this.reveal, 0.05, 0.9)
  }
}
