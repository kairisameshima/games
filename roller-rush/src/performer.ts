import * as T from 'three'
import { GRINDS } from './clips.ts'
import { facing, newSpot, spotAt } from './coils.ts'
import { Body } from './motion.ts'
import { CAUGHT, Chain } from './chain.ts'
import {
  acting, APEX, BOARD_APEX, BOARD_APEX_FAR, BOARD_CARVE_LEFT, BOARD_CARVE_RIGHT, BOARD_CROUCH, BOARD_EXTEND, BOARD_GRABS, BOARD_GRINDS, BOARD_LAND, BOARD_LOOPING, BOARD_POP, BOARD_RIDE_LEFT, BOARD_RIDE_LEFT_LOW, BOARD_RIDE_RIGHT, BOARD_RIDE_RIGHT_LOW, BOARD_SLIDE, BOARD_SLIDE_FAR, BOARD_STANCE, BOARD_STYLES, BOARD_THROW, BOARD_ULTIMATES, BOARD_WIND_UP,
  balancing, boardGrabShape, boardPush, boardPushTime, pushing, CARVE_RIGHT, CHANNELS, DUCK, DUCK_FAR, grabbing, IDLE, LAND, LAUNCH, LOOPING, mirror, mix, movedOn, REACH, RIDE_RIGHT, SAILING, showing, slideInto, smooth, STAND, stride, strideTime, STYLES, THROW, TRICK_NAMES, TRICK_TAKES, TRICKS, trickShape, trickTurn, TWIRL, quick, ULTIMATES, waver, WIND_UP,
  type Channel, type Grab, type Hold, type Pose, type Style, type Trick,
} from './moves.ts'
import type { Outfit } from './outfits.ts'
import { center, curvature, heading } from './path.ts'
import { type Mood, reaction } from './reactions.ts'
import { ROUTINES } from './routines.ts'
import { SIDES, sideSign, type Rig } from './rig.ts'
import { clamp, type Deck, groundAt, HALF_TRACK, HEIGHT, LANE_WIDTH, loopAt, METER, rampLength } from './course.ts'
import type { Run, Stage } from './run.ts'
import type { Skater } from './skater.ts'
import type { Clothing } from './underlayer.ts'
import type { Ride } from './ride.ts'
import { Runner } from './runner.ts'
import { carry, flipOver, flipTime, Flyaway, offFeet, REAR_WHEELS, steer, upend, type RideModel } from './skateboard.ts'
import { Strands } from './strands.ts'
import { MARVELS, STUNTS } from './stunts.ts'
import { LEAVES, type Take } from './take.ts'
import { Tumble, type Terrain } from './tumble.ts'
import { SEA_LEVEL } from './water.ts'

const X = new T.Vector3(1, 0, 0)
const Y = new T.Vector3(0, 1, 0)
const Z = new T.Vector3(0, 0, 1)
const CENTRE_OF_MASS = 1.02
/** Height that she turns around to stand on her hands, so that they reach whatever her skates left. On her own soles everything of her is lower, and she turns around the same point for both. */
const HANDSTAND = 0.955
const ON_SOLES = 0.92
/** What a tap can bring on each ride, and what time stops for. Rails are not in the list for the board, because there it depends on how she rides them. */
/** Whether a trick takes her over her head, which needs more air than a jump has left after its top. */
function turnsOver({ trick, take }: Style): boolean {
  return take ? take.upends : trick !== undefined
}

const SHOWN: Readonly<Record<Ride, Readonly<Partial<Record<Stage, readonly Style[]>>>>> = { skates: STYLES, board: BOARD_STYLES, parkour: STUNTS }
const WONDERS: Readonly<Record<Ride, readonly Style[]>> = { skates: ULTIMATES, board: BOARD_ULTIMATES, parkour: MARVELS }
const TURN_TIME = 0.62
/** Seconds for the turn in which she changes clothes. */
const TWIRL_TIME = 0.72
const FULL_TURN = Math.PI * 2
/** Angle by which she lies down in the air to fly. */
const FLAT = 80 * Math.PI / 180
/** How far the axis of a cork leans from upright, in radians. Halfway round she is tipped over by twice as much. */
const CORK_LEAN = 0.52
/** Seconds from touching down to skating on. */
const LANDING_TIME = 0.46
/** With early tricks: seconds of air that one over her head needs, seconds that any of them ends before she lands, seconds of one that no video says more about, and seconds in which she goes over from a trick into her landing. */
const FLIP_ROOM = 0.62
const TOUCHES = 0.06
const LONGEST_STYLE = 0.8
const WAY_OUT = 0.18
/** Seconds that a board needs for two rolls or a whole turn upright. Any faster is a blur. */
const DOUBLE_FLIP_TIME = 0.3
/** Seconds that she holds a pose for a well-timed tap, and how much of it she shows if the tap was only good. */
const STYLE_TIMES: Readonly<Record<Stage, number>> = { air: 0.4, rail: 0.4, wall: 0.4, slide: 0.42, loop: 0.66 }
const HALF_STYLE = 0.6
/** Radians by which a superman lies across her way. */
const ACROSS = 0.95
/** Seconds for one with which she leaves a rail or a wall for a whole turn. */
const LEAVING_TIME = 0.54
/** Seconds of the run that an ultimate trick takes. The camera goes around her while hardly any of them pass. */
const ULTIMATE_TIME = 0.6
/** Share of that time in which a turn is over. A ride can end 0.3 seconds after a tap, and she has to land on her skates. */
const TURNED = 0.74
/** Seconds in which the board turns over on a rail, and how high her feet are above it halfway. */
const UPEND_TIME = 0.22
const UPEND_LIFT = 0.2
/** Seconds before the end of a flight or of curved track at which she is upright, and by how many the next beat moves away once one is missed. */
const BACK_ON_FEET = 0.14
const MISSED = 0.3
/** Share of that time after which she is back on curved track from a hop. */
const HOPPED = 0.82
/** Where the palm lies on a board that sticks to her feet, with the fingers around the edge, and how far along she has to be before the hand closes on it. */
const TOE_EDGE = new T.Vector3(0.084, 0, -0.1)
const GRIPS = 0.2
/** Radians per second of the pump along a wall on the board. */
const PUMP = 4.4
/** Angle between where she faces and the rail to her side. */
const RAIL_ANGLE = 1.2
/** Degrees by which she leans on foot from one lane to the next, and radians by which she turns to where she goes. */
const RUN_LEAN = 13
const RUN_YAW = 0.42
/** Heights of a palm above the road at which she begins to put it down, and at which it lies there. */
const PALM_DOWN = { from: 0.42, until: 0.1 }
const LUNGE_TIME = 0.15
const LUNGE_CONTACT = { toeX: 0.122, toeZ: 0.56, heelZ: -0.65, palmX: 0.417, palmZ: 0.13 }
/** Angle by which she leans off a wall that she rides. Almost flat, so that it looks as if she fell the other way. */
const RIDE_ANGLE = 64 * Math.PI / 180

type State = 'idle' | 'stride' | 'land' | 'duck' | 'air' | 'trick' | 'grind' | 'ride'
/** Seconds for a leftover difference between two states to halve. Impacts snap, everything else flows. */
const SETTLE: Record<State, number> = { idle: 0.12, stride: 0.085, land: 0.022, duck: 0.036, air: 0.045, trick: 0.045, grind: 0.05, ride: 0.06 }

// Arms, ribs and head arrive a little late and overshoot. Hips and feet must not.
const LOOSE: Partial<Record<Channel, readonly [frequency: number, damping: number]>> = {}
for (const side of ['L', 'R'] as const) {
  LOOSE[`swing${side}`] = [4.2, 0.62]
  LOOSE[`out${side}`] = [3.8, 0.55]
  LOOSE[`elbow${side}`] = [4.6, 0.6]
  LOOSE[`wrist${side}`] = [3.4, 0.45]
}
LOOSE.spinePitch = [5.2, 0.7]
LOOSE.spineRoll = [4.4, 0.6]
LOOSE.spineYaw = [5, 0.7]
LOOSE.headPitch = [4.4, 0.7]
LOOSE.headRoll = [3.6, 0.6]

const CARVE_LEFT = mirror(CARVE_RIGHT)
const RIDE_LEFT = mirror(RIDE_RIGHT)

/** Height left over at a contact after tilting the whole pose to the tangent under the hips. */
function riseAt(run: Run, deck: Deck, along: number, cosine: number, sine: number): number {
  const y = groundAt(deck, run.x + along * cosine * METER)
  return ((run.y - y) / HEIGHT + along * sine) * cosine
}

/** A move taken from a video, how far she is in it, how much of it shows, and -1 as `side` if she does it the other way round. `tap` is one for a well-timed tap, the others are double jumps. */
type Filmed = { take: Take; share: number; shown: number; side: number; tap: boolean }

/** Whether a trick with the board needs more than the shortest jump. */
function slow({ boardSpin, hold }: Style): boolean {
  return !!hold || !!boardSpin && (Math.abs(boardSpin.roll) === 2 || Math.abs(boardSpin.yaw) === 1 || !!boardSpin.wrap)
}

function eased(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2
}

/** All of her, and the board, at one moment. */
export type Still = {
  joints: Float32Array
  face: number[]
  at: T.Vector3
  turn: T.Quaternion
  middle: T.Vector3
  /** The board in her own space, below her feet or flying on its own. */
  board: { at: T.Vector3; turn: T.Quaternion }
}

export class Performer {
  readonly root = new T.Group()
  rig: Rig
  /** Metres that a trick throws her above her path, or a vault takes her below it. */
  lifted = 0
  /** Centre of the body in world space, for the camera, motion blur and effects. */
  readonly middle = new T.Vector3()
  /** Away from whatever she skates on. */
  readonly upright = new T.Vector3(0, 1, 0)
  trick: Trick = 'front'
  /** How she holds the board in it. */
  grab: Grab = BOARD_GRABS[0]
  tumble: Tumble | null = null
  /** Angle at which the player has turned her on the wardrobe screen. */
  heading = 0
  /** What she rides. Changes only at the far side of a twirl, together with her clothes. */
  get ride(): Ride { return this.skater.ride }
  private skater: Skater
  private clothing: Clothing = 'shorts'
  private wrap = true
  private body: Body
  private strands: Strands
  /** Clothes to change into at the far side of a twirl. */
  private next: Skater | null = null
  private twirl = 1
  /** An outfit to free as soon as she has changed out of it. */
  private discarded: Skater | null = null
  /** The board, when she rides one. */
  private board: RideModel | null = null
  /** What she does without a board and without skates. */
  readonly runner = new Runner()
  /** A board that just left her feet in a crash, flying on its own. */
  private flyaway: Flyaway | null = null
  /** How far a flip of the board is, from 0 to 1, and how many seconds it takes. */
  private flipped = 1
  private flipping = 1
  /** A shove-it lands tail first. Keep the directional print turned through the next trick. */
  private reversed = false
  /** 1 while her back foot is off the board, on the road. */
  private stepped = 0
  /** 1 while the board lies upside down on a rail. */
  private over = 0
  /** 1 while the board is where `hold` says instead of below her feet. */
  private held = 0
  private hold: Hold | null = null
  private readonly holder = new T.Vector3()
  private state: State = 'idle'
  private previousTarget: Pose = STAND
  private shown: Pose = { ...STAND }
  private readonly offset: Pose = { ...STAND }
  private readonly offsetRate: Pose = { ...STAND }
  private readonly loose: Pose = { ...STAND }
  private readonly looseRate: Pose = { ...STAND }
  private phase = 0.12
  private drive = 0
  private bounce = 0
  private bounceRate = 0
  private landing = LANDING_TIME
  private impact = 0
  private jump = 0
  private wasGrounded = true
  private wasSpinning = false
  /** A trick already happened in this jump, so the way down stays simple. */
  private spent = false
  private grindSide = 1
  /** Rails that she has landed on, and seconds since she landed on the last one. */
  private grinds = 0
  private railTime = 0
  /** Seconds since she began to crouch. */
  private ducked = 0
  /** Seconds since the turn of her double jump was over. */
  private sailed = 0
  /** She rides the rail with her back to where it leads. */
  private backward = false
  private facing = Math.PI
  private lean = 0
  private courseYaw = 0
  private tricks = 0
  /** What she shows for a well-timed tap, to which side, how far it is, and how much of it she shows. */
  style: Style = STYLES.air[0]
  private hand = 1
  private styled = 1
  private flair = 0
  private stage: Stage = 'air'
  /** Seconds that the trick on show takes. */
  private lasting = STYLE_TIMES.air
  private ultimates = 0
  /** Tricks that flow into each other, in a flight off a huge ramp and on curved track. */
  readonly chain = new Chain()
  private routines = 0
  /** The flip of this double jump went into the row of tricks. */
  /** What she does from a video right now. */
  private filmed: Filmed | null = null
  private absorbed = false
  /** The next pose has to flow from the one on show, although nothing else has changed. */
  private struck = false
  /** For each list of tricks, the order in which they come next. */
  private readonly queues = new Map<readonly Style[], Style[]>()
  /** Side of the wall that she rode last. */
  private wall = 1
  /** Where she is on a loop. */
  private readonly spot = newSpot()
  /** On the ground, on her rail or in the air, without the hop of a trick. */
  readonly position = new T.Vector3()
  private readonly velocity = new T.Vector3()
  private readonly lastPosition = new T.Vector3()
  private readonly acceleration = new T.Vector3()
  private hasLast = false
  private blink = 1.4
  private joy = 0
  /** How she takes the run that is over, and for how many seconds she has. */
  private mood: Mood | null = null
  private felt = 0
  private readonly gaze = new T.Vector2()
  private started = 0
  private readonly eyes = new T.Quaternion()
  /** From the world to her own space. */
  private readonly inward = new T.Matrix4()
  private readonly point = new T.Vector3()
  private readonly point2 = new T.Vector3()
  private readonly turned2 = new T.Quaternion()

  constructor(skater: Skater) {
    this.root.rotation.order = 'YXZ'
    this.root.add(skater.root)
    this.skater = skater
    this.rig = skater.rig
    this.body = new Body(this.rig, skater.ride === 'parkour', skater.gloved)
    this.body.room = { ...skater.room }
    this.strands = new Strands(this.rig)
    this.equip()
  }

  get outfit(): Outfit {
    return this.skater.outfit
  }

  /** What she has on once she has finished turning around. */
  get dressed(): Outfit {
    return (this.next ?? this.skater).outfit
  }

  get height(): number {
    return this.skater.height
  }

  setClothing(choice: Clothing, wrap: boolean): void {
    this.clothing = choice
    this.wrap = wrap
    this.skater.fit?.underlayer.setClothing(choice, wrap)
  }

  /** Changes clothes, and with them the ride. With `twirl` it happens while her back is turned, otherwise at once. */
  wear(skater: Skater, twirl: boolean): void {
    this.next = skater === this.skater ? null : skater
    if (!twirl) this.change()
  }

  /** Frees an outfit that is no longer needed, once she has changed out of it. */
  release(skater: Skater): void {
    if (skater !== this.skater) skater.dispose()
    else this.discarded = skater
  }

  /** True once, in the frame in which the clothes change. */
  private change(): boolean {
    if (!this.next) return false
    this.root.remove(this.skater.root)
    this.root.add(this.next.root)
    this.skater = this.next
    // Apply the current preference at handoff, even for a cached or mid-twirl outfit.
    this.skater.fit?.underlayer.setClothing(this.clothing, this.wrap)
    this.next = null
    this.rig = this.skater.rig
    const { wheelSpin, room } = this.body
    this.body = new Body(this.rig, this.ride === 'parkour', this.skater.gloved)
    this.body.wheelSpin = wheelSpin
    this.body.room = room
    this.strands = new Strands(this.rig)
    this.discarded?.dispose()
    this.discarded = null
    this.equip()
    return true
  }

  /** The board stays with its outfit in the closet, even after a crash. */
  private equip(): void {
    if (this.board) this.root.remove(this.board.group)
    this.board = this.skater.board
    if (this.board) this.root.add(this.board.group)
  }

  /** Back to the start of a run, or to the title screen where she faces the player. */
  reset(title: boolean): void {
    this.change()
    this.twirl = 1
    this.heading = 0
    this.tumble = null
    if (this.flyaway) {
      this.root.remove(this.flyaway.group)
      this.flyaway = null
    }
    if (this.ride === 'board' && !this.board) this.equip()
    this.state = title ? 'idle' : 'stride'
    this.previousTarget = STAND
    this.facing = title ? Math.PI : 0
    this.started = title ? 0 : 1
    this.bounce = this.bounceRate = this.joy = 0
    this.mood = null
    this.chain.reset()
    this.landing = LANDING_TIME
    this.styled = 1
    this.phase = 0.12
    this.over = this.held = this.stepped = 0
    this.flipped = 1
    this.reversed = false
    this.wasGrounded = true
    this.hasLast = false
    this.runner.reset()
    this.strands.reset()
    for (const channel of CHANNELS) this.offset[channel] = this.offsetRate[channel] = 0
  }

  /** Shows what she makes of the run, while she stands and faces the player. */
  react(mood: Mood): void {
    this.mood = mood
    this.felt = 0
  }

  /** Picks the next trick. Each one comes round before any repeats. In a row of tricks it is one more turn on the way to the next one. */
  startTrick(): void {
    this.absorbed = this.chain.passage !== null
    if (this.absorbed) return this.chain.add()
    if (this.ride === 'board') {
      this.grab = BOARD_GRABS[this.tricks++ % BOARD_GRABS.length]
      this.trick = this.grab.trick
    } else this.trick = TRICKS[this.tricks++ % TRICKS.length]
  }

  /** Shows a trick that fits where she is. After a perfect tap it is complete, with a turn where it has one. */
  strike(run: Run, perfect: boolean): void {
    const stage = this.stage = run.struck, vault = stage === 'air' ? this.runner.flaunt(run, perfect) : null
    if (vault) {
      this.style = vault
      this.styled = 1
      return
    }
    this.runner.hurry()
    // On golden track the camera needs room around her, so she hops high above it for a single trick.
    if (run.flight || (run.loop && !run.loop.golden)) {
      // Her left foot is always in front on the board.
      if (this.ride === 'board') this.hand = 1
      else if (!this.chain.active) this.hand = run.grinding ? this.grindSide : this.jump % 2 ? 1 : -1
      this.styled = 1
      this.struck = true
      const routines = ROUTINES[this.ride][run.loop?.shape ?? (run.flight!.golden ? 'golden' : 'flight')]
      this.chain.hit(run.opening?.left ?? null, this.untilOver(run), this.hand, perfect, () => routines[this.routines++ % routines.length])
      this.style = { name: this.chain.name, pose: this.chain.figure!.pose }
      return
    }
    const early = stage === 'air' && run.trickTime === 'early'
    // The flip of a double jump fills it, and a tap shows it off.
    if (early && run.spin > 0) {
      this.style = { name: this.trickName.replace('!', '').toLowerCase(), pose: this.style.pose }
      this.styled = 1
      return
    }
    // Two flips at once would be a mess, and one that is not over at the landing would put her on her head.
    // Curved track is long enough for any of them.
    const held = run.grinding || run.riding, roomy = run.loop !== null || (held ? run.holdsFor > LEAVING_TIME * HOPPED : run.spin === 0 && run.airLeft > (early ? FLIP_ROOM : STYLE_TIMES[stage] * TURNED))
    const styles = SHOWN[this.ride][stage]
    const hasty = stage === 'air' && flipTime(run.airLeft) < DOUBLE_FLIP_TIME
    this.style = !styles ? this.boardGrind.tap : this.following(styles, style => (roomy || stage === 'slide' || (early ? !turnsOver(style) : !style.trick && !style.take)) && !(hasty && this.ride === 'board' && slow(style)))
    // A kick comes from the leg that already leads.
    const leads = stage === 'air' && this.ride === 'parkour' && (this.style.act || this.style.take) ? this.runner.side : this.jump % 2 ? 1 : -1
    this.hand = run.riding?.side ?? (run.grinding ? this.grindSide : leads)
    this.styled = 0
    this.lasting = held && this.style.trick ? LEAVING_TIME : early ? clamp(run.airLeft - TOUCHES, STYLE_TIMES.air, this.style.take?.seconds ?? LONGEST_STYLE) : STYLE_TIMES[stage]
    this.flair = perfect ? 1 : HALF_STYLE
    if (this.ride === 'board') {
      // Her left foot is always in front.
      this.hand = 1
      // The board does all of it, or she would miss it. One that only tilts with her feet does as much as she does.
      if (this.style.boardSpin || this.style.hold && this.style.hold !== 'feet') this.flair = 1
      if (this.style.boardSpin) {
        this.flipping = flipTime(run.airLeft)
        this.flipped = 0
        this.lasting = this.flipping * 1.25
      }
    }
    if (this.style.turn === 'switch' && this.flair === 1) this.switchUp()
  }

  /** Seconds that she has until a flight or curved track is over, and she should be on her feet. */
  private untilOver(run: Run): number {
    return (run.flight ? (run.flight.end - run.x) / run.speed : run.holdsFor) - BACK_ON_FEET
  }

  /** Goes on with a row of tricks, and ends it where a beat was missed. */
  private goOn(run: Run, dt: number): void {
    const { chain } = this
    if (!chain.active) return
    const beat = run.opening?.left ?? null, over = !(run.flight ?? run.loop)
    // The next chance is already a later one, or she still turns at the end. A last figure may go on past it.
    if ((chain.awaits && (beat === null || beat > chain.left + MISSED)) || (over && chain.passage)) {
      this.struck = true
      chain.leave(over ? LANDING_TIME / 2 : undefined)
    }
    chain.update(dt, chain.awaits && beat !== null ? beat : this.untilOver(run))
    if (chain.figure?.hold) this.hold = chain.figure.hold
    const boardSpin = this.ride === 'board' && chain.boardFlip()
    if (!boardSpin) return
    this.style = { name: chain.passage!.name, pose: chain.passage!.through, boardSpin }
    this.flipping = chain.whirlTime * CAUGHT
    this.flipped = 0
  }

  /** The trick that has waited longest among those that fit. One that does not fit keeps its place. */
  private following(styles: readonly Style[], fits: (style: Style) => boolean): Style {
    let queue = this.queues.get(styles)
    if (!queue) this.queues.set(styles, queue = [...styles])
    const [style] = queue.splice(queue.findIndex(fits), 1)
    queue.push(style)
    return style
  }

  /** Turns to the other side of the rail at once. The flourish of the trick then hides that by turning there from where she was. */
  private switchUp(): void {
    if (this.backward) this.grinds++
    this.backward = !this.backward
    // Makes the change of shape flow like one between two states.
    this.state = 'air'
  }

  private get boardGrind(): (typeof BOARD_GRINDS)[number] {
    return BOARD_GRINDS[Math.max(0, this.grinds - 1) % BOARD_GRINDS.length]
  }

  /** What the trick of her double jump is called. */
  get trickName(): string {
    return this.ride === 'board' ? this.grab.name : TRICK_NAMES[this.trick]
  }

  /** How far her back foot is off the board for a push. */
  private stepping(run: Run): number {
    return this.state === 'stride' && run.crouch === 0 ? pushing(this.phase, this.drive) * (1 - this.turning(run)) : 0
  }

  /** The feet set the resting plane. Spins and hand holds leave it after the limbs have been solved. */
  private placeBoard(): void {
    const board = this.board!, { position, quaternion } = board.group
    const direction = this.reversed ? -1 : 1
    steer(board, direction * this.lean / 21, direction * this.body.wheelSpin)
    if (this.over > 0) upend(smooth(0, 1, this.over), UPEND_LIFT * Math.sin(Math.PI * this.over), position, quaternion)
    if (this.flipped < 1 && this.style.boardSpin) flipOver(this.style.boardSpin, this.flipped, position, quaternion, this.body.spread)
    if (this.hold && typeof this.hold !== 'string' && this.held > 0.001) carry(this.hold, this.hold.hand ? this.rig.position(`middle${this.hold.hand}`) : this.holder.set(0, 0, 0), this.held, position, quaternion)
    this.filmed?.take.carry(this.filmed.share, position, quaternion)
    if (this.hold === 'toe edge' && this.held > GRIPS) {
      // The front hand on the edge at her toes, beside the front foot.
      const normal = this.point.copy(Y).applyQuaternion(quaternion), along = this.point2.copy(X).applyQuaternion(quaternion)
      this.body.press(this.shown, 'L', this.holder.copy(TOE_EDGE).applyQuaternion(quaternion).add(position), normal, along, smooth(GRIPS, 1, this.held), false, true)
    }
    if (this.reversed) board.group.rotateY(Math.PI)
  }

  /** How much of her weight is on the hand that she puts on the road, from 0 to 1. A bend must not lean her off it or press her into the road. */
  private get propped(): number {
    return this.style.down && !this.chain.active ? smooth(0, 0.28, this.styled) * (1 - smooth(0.6, 1, this.styled)) * this.flair : 0
  }

  /** Puts that hand flat onto the road once it gets close. */
  private touchDown(): void {
    const { down } = this.style
    if (!down || !this.propped) return
    const side = this.hand > 0 ? down : down === 'L' ? 'R' : 'L', palm = this.point.copy(this.rig.position(`middle${side}`))
    const road = this.point2.copy(this.position).applyMatrix4(this.inward.copy(this.root.matrixWorld).invert()).y, share = smooth(PALM_DOWN.from, PALM_DOWN.until, palm.y - road)
    palm.y = road
    // Her fingers point away from the shoulder, or back and out where that is right above them.
    const along = this.point2.subVectors(palm, this.rig.position(`arm${side}`)).setY(0).add(this.holder.set(0.05 * sideSign(side), 0, 0.086)).normalize()
    this.body.press(this.shown, side, palm, Y, along, share)
  }

  /** How far the trick on show takes the board from her feet. They are back on it well before it ends. */
  private carrying(run: Run): number {
    if (this.chain.active) return this.chain.figure!.hold ? this.chain.showing : 0
    if (run.spin > 0 && !this.absorbed) {
      if (this.grab.hold) this.hold = this.grab.hold
      const { hold, take } = this.grab
      return hold ? (take ? take.shown(1 - run.spin, this.leaves(run)) : grabbing(1 - run.spin)) : 0
    }
    if (this.style.take) {
      // It says by itself when a hand takes the board from her feet.
      this.hold = 'feet'
      return this.style.take.shown(this.styled, this.leaves(run)) * this.flair
    }
    if (this.style.hold) this.hold = this.style.hold
    if (this.style.hold === 'feet') return showing(this.style, this.styled) * this.flair
    return this.style.hold ? smooth(0.02, 0.24, this.styled) * (1 - smooth(0.6, 0.9, this.styled)) : 0
  }

  /** Whether the board has to lie upside down. */
  private upended(run: Run): boolean {
    return run.grinding && this.ride === 'board' && !this.chain.active && this.boardGrind.over === true
  }

  /** Makes the trick that she just began an ultimate one: a bigger one if there is time for it before she lands or her rail ends, and otherwise a quick one in the air and the same one on a rail. */
  excel(run: Run): void {
    // Halfway around to the other side of a rail she has to finish that, and a row of tricks goes on as it is.
    if (this.style.turn === 'switch' || this.chain.active) return
    this.flair = 1
    if (run.spin > 0 || run.riding || run.sliding) return
    const left = run.flight ? (run.flight.end - run.x) / run.speed : run.grinding || run.loop ? run.holdsFor : run.airLeft
    const short = left < ULTIMATE_TIME * HOPPED
    if (short && (run.grinding || run.loop)) return
    const all = WONDERS[this.ride], styles = short ? quick(all) : all
    this.runner.letGo()
    this.style = styles[this.ultimates++ % styles.length]
    this.lasting = short ? STYLE_TIMES.air : ULTIMATE_TIME
    this.styled = 0
  }

  /** Velocity along the course at a given speed, in world space. */
  travel(speed: number): T.Vector3 {
    return new T.Vector3(-Math.sin(this.courseYaw), 0, -Math.cos(this.courseYaw)).multiplyScalar(speed)
  }

  /** World positions under both skates or shoes, or under the rear wheels of the board. */
  soles(out: readonly T.Vector3[]): void {
    if (this.ride === 'parkour') {
      for (const [i, side] of SIDES.entries()) this.body.sole(side, out[i]).applyMatrix4(this.root.matrixWorld)
      return
    }
    if (this.board) {
      const { position, quaternion } = this.board.group
      for (const [i, wheel] of REAR_WHEELS.entries()) {
        out[i].copy(wheel)
        if (this.reversed) out[i].set(-wheel.x, wheel.y, -wheel.z)
        out[i].applyQuaternion(quaternion).add(position).applyMatrix4(this.root.matrixWorld)
      }
      return
    }
    for (const [i, side] of (['L', 'R'] as const).entries()) {
      out[i].copy(this.rig.position(`wheelB${side}`)).lerp(this.rig.position(`wheelF${side}`), 0.5).applyMatrix4(this.root.matrixWorld)
      out[i].y -= 0.031
    }
  }

  private get deck(): T.Group | undefined {
    return this.flyaway?.group ?? this.board?.group
  }

  /** Remembers how she looks right now. `out` is an old one to write over. */
  still(out?: Still): Still {
    const { root, deck } = this
    out ??= { joints: this.rig.store(), face: [], at: new T.Vector3(), turn: new T.Quaternion(), middle: new T.Vector3(), board: { at: new T.Vector3(), turn: new T.Quaternion() } }
    this.rig.store(out.joints)
    out.face = [...this.skater.expressions]
    out.at.copy(root.position)
    out.turn.copy(root.quaternion)
    out.middle.copy(this.middle)
    if (deck) {
      out.board.at.copy(deck.position)
      out.board.turn.copy(deck.quaternion)
    }
    return out
  }

  /** Shows her as she was between two such moments, somewhere along the course of `run`. */
  show(run: Run, from: Still, to: Still, between: number): void {
    const { root, deck, rig, skater } = this
    rig.recall(from.joints, to.joints, between)
    for (const [i, amount] of from.face.entries()) skater.expressions[i] = T.MathUtils.lerp(amount, to.face[i], between)
    root.position.lerpVectors(from.at, to.at, between)
    root.quaternion.slerpQuaternions(from.turn, to.turn, between)
    deck?.position.lerpVectors(from.board.at, to.board.at, between)
    deck?.quaternion.slerpQuaternions(from.board.turn, to.board.turn, between)
    root.updateMatrixWorld(true)
    this.middle.lerpVectors(from.middle, to.middle, between)
    this.courseYaw = heading(run.x / METER)
    skater.applyPose()
  }

  /** World positions of both hands. */
  palms(out: readonly T.Vector3[]): void {
    for (const [i, side] of (['L', 'R'] as const).entries()) out[i].copy(this.rig.position(`middle${side}`)).applyMatrix4(this.root.matrixWorld)
  }

  /** Metres that a vault takes her below the path of the run. */
  get below(): number {
    return this.ride === 'parkour' ? this.runner.sinks : 0
  }

  cheer(amount: number): void {
    this.joy = Math.max(this.joy, amount)
  }

  /** `gaze` is where the title screen pointer sits, -1..1 on both axes. Returns whether she changed clothes in this frame. */
  update(run: Run, time: number, dt: number, ready: boolean, gaze: T.Vector2): boolean {
    if (run.crash && this.tumble) {
      this.fall(dt)
      return false
    }
    // Clothes that arrive in the second half of a twirl wait for another one.
    if (this.next && this.twirl === 1) this.twirl = 0
    const before = this.twirl
    this.twirl = Math.min(1, this.twirl + dt / TWIRL_TIME)
    const changed = ((before < 0.5 && this.twirl >= 0.5) || !ready) && this.change()
    if (!ready) this.heading = T.MathUtils.damp(this.heading, 0, 9, dt)
    const s = run.x / METER
    const speed = run.speed / METER
    // However fast the road goes by, she moves as she does at the calm pace.
    const calm = speed / run.boost
    if (!ready) this.started = Math.min(1, this.started + dt / TURN_TIME)
    this.facing = Math.PI * (1 - eased(this.started)) + FULL_TURN * eased(this.twirl) + this.heading
    const rolling = smooth(0.35, 1, this.started)

    // Rising drive early in a run reads as acceleration.
    const drive = this.drive = clamp((calm - 9.5) / 8 + 0.6 * (1 - smooth(0.4, 2.4, run.elapsed)))
    const running = this.ride === 'parkour', cycle = this.ride === 'board' ? boardPushTime(this.phase, drive) : strideTime(drive)
    // A kick on the board keeps its pace once it has begun. Slowed down it would look like wading.
    const kicking = this.ride === 'board' && Math.max(pushing(this.phase, drive), balancing(this.phase, drive)) > 0
    if (run.grounded && !run.grinding) this.phase += dt / cycle * (kicking ? 1 : 1 - 0.75 * run.crouch - 0.35 * clamp(Math.abs(run.lean)))
    if (!run.grounded && (this.wasGrounded || (run.spin > 0 && !this.wasSpinning))) this.jump++
    if (run.grounded && !this.wasGrounded) {
      this.landing = 0
      this.impact = run.impact
      this.bounceRate -= run.impact * 1.6
      // Land on the skate that is already under her, or glide on the board before the next kick. A round cut short is not begun again, or short roads would show the same one every time.
      this.phase = this.ride === 'board' ? Math.ceil(this.phase) : Math.floor(this.phase) + (this.jump % 2 ? 0.14 : 0.64)
      if (run.grinding) {
        this.grindSide = this.jump % 2 ? 1 : -1
        this.backward = GRINDS[this.grinds++ % GRINDS.length].backward === true
        this.railTime = 0
      }
    }
    this.railTime += dt
    this.ducked = run.crouch > 0 ? this.ducked + dt : 0
    this.over = clamp(this.over + (this.upended(run) ? dt : -dt) / UPEND_TIME)
    if (run.grounded) this.spent = false
    else if (run.spin > 0) this.spent = true
    this.sailed = run.spin > 0 || run.grounded ? 0 : this.sailed + dt
    this.wasGrounded = run.grounded
    this.wasSpinning = run.spin > 0

    if (run.riding) this.wall = run.riding.side
    // A single trick waits for the end of a row.
    if (!this.chain.active) this.styled = Math.min(1, this.styled + dt / this.lasting)
    this.goOn(run, dt)

    // A trick in a slide ends with the ground. Only a turn goes on, or she would snap around, and one from a video fades out.
    if (!run.grounded && !this.style.turn && !this.style.take && this.stage === 'slide') this.styled = 1
    // On curved track the ground goes by at a pace of its own.
    const pace = run.loop ? this.velocity.length() : speed
    if (running && !ready) this.runner.update(run, dt, pace, run.airLeft, this.body, this.chain)
    this.filmed = this.follows(run)
    const state = this.choose(run, ready)
    const pulledIn = Math.sin(Math.PI * this.twirl)
    // She changes with her arms folded, and they move to where the new clothes let them rest.
    const { room } = this.body
    for (const way of ['hug', 'fold'] as const) room[way] = T.MathUtils.damp(room[way], this.skater.room[way], 10, dt)
    const boarding = this.ride === 'board', resting = boarding ? this.boardIdle(time) : running ? this.runner.standing(time) : this.idle(time)
    this.felt += dt
    const idling = this.mood ? reaction(this.mood, this.felt, resting, boarding) : resting
    const grounding = boarding ? this.boardGround(run, drive, time) : running ? this.runner.ground(run, pace, this.sunk, time) : this.ground(run, drive)
    const target = ready || rolling < 1 ? mix(mix(idling, TWIRL, pulledIn), grounding, rolling) : running ? this.styling(this.onFoot(run, state, pace, time)) : this.shape(run, state, drive, time)
    this.blend(state, target, dt)

    this.bounceRate += (-150 * this.bounce - 13 * this.bounceRate) * dt
    this.bounce = T.MathUtils.clamp(this.bounce + this.bounceRate * dt, -0.24, 0.06)
    this.landing = Math.min(LANDING_TIME, this.landing + dt)
    const bend = Math.atan(calm * calm * curvature(s) / 9.8) * T.MathUtils.RAD2DEG
    const wantedLean = run.grounded && !run.grinding ? -(running ? RUN_LEAN : 21) * run.lean + 0.62 * bend * rolling : -9 * run.lean
    this.lean = T.MathUtils.damp(this.lean, wantedLean, 14, dt)
    this.body.wheelSpin += speed * dt / 0.031 * ((run.grounded && !run.grinding) || run.riding ? 1 : 0.6)
    this.look(run, s, ready, gaze, dt, time)
    // Knees that are bent all the way have nothing left to give on impact.
    const give = 1 - Math.max(run.crouch, run.grinding || this.chain.active || this.styled < 1 ? smooth(0.3, 0.6, -this.shown.hipY) : 0)
    let free = 0, edge = 0
    const { filmed } = this
    if (this.board) {
      this.stepped = T.MathUtils.damp(this.stepped, this.stepping(run), 120, dt)
      this.held = T.MathUtils.damp(this.held, this.carrying(run), 60, dt)
      if (this.flipped < 1) {
        this.flipped = Math.min(1, this.flipped + dt / this.flipping)
        if (this.flipped === 1 && this.style.boardSpin && !Number.isInteger(this.style.boardSpin.yaw)) this.reversed = !this.reversed
      }
      edge = typeof this.hold === 'string' ? smooth(0, 0.2, this.held) : 0
      free = Math.max(this.held - edge, this.flipped < 1 ? offFeet(this.style.boardSpin ?? {}, this.flipped) : 0, filmed?.take.loose(filmed.share) ?? 0)
    }
    const bounce = Math.min(0, this.bounce) * give + 0.4 * Math.max(0, this.bounce)
    this.courseYaw = heading(s)
    const yaw = this.courseYaw + this.facing - run.lean * (running ? RUN_YAW : 0.2) * (run.grounded ? 1 : 0.4)
    const slope = Math.atan(Math.tan(run.angle) * METER / HEIGHT)
    this.body.palmRise = run.grounded && Math.abs(this.shown.brace) > 0.002 ? this.lungeFloor(run, yaw, slope) : 0
    // Leaning into a bend moves her over her feet. With a hand on a board that they hold it would pull her off it.
    this.body.solve(this.shown, this.lean * (1 - Math.max(this.propped, edge && this.held)), bounce, this.board?.group, this.stepped, free, edge)
    this.place(run, s, dt, yaw, slope)
    this.face(run, ready, dt, time)
    if (this.board) this.placeBoard()
    this.touchDown()
    if (running && !ready) this.runner.hold(run, this.shown, this.body, this.position, this.inward.copy(this.root.matrixWorld).invert())
    this.sway(calm, dt)
    this.skater.applyPose()
    return changed
  }

  private choose(run: Run, ready: boolean): State {
    if (ready) return 'idle'
    if (run.grinding) return 'grind'
    if (run.riding || run.loop) return 'ride'
    if (!run.grounded) return run.spin > 0.02 && !this.absorbed ? 'trick' : 'air'
    if (run.crouch > 0.3) return 'duck'
    return this.landing < 0.16 ? 'land' : 'stride'
  }

  /** How deep she is in her knees after a landing, from 0 to 1: she absorbs it fast and recovers slowly. */
  private get sunk(): number {
    return this.landing < LANDING_TIME ? smooth(-0.03, 0.07, this.landing) * (1 - smooth(0.13, LANDING_TIME, this.landing)) * clamp(0.35 + this.impact * 0.75) : 0
  }

  private onFoot(run: Run, state: State, pace: number, time: number): Pose {
    const { runner } = this
    if (state === 'trick') return this.trickPose(run)
    if (state === 'air') return runner.air(run, run.airLeft, time, this.spent ? this.sailing(run.airLeft) : 1)
    if (state === 'grind') return runner.balance(pace, time)
    if (state === 'ride') return runner.round(pace, run.riding?.side ?? 0, time)
    return runner.ground(run, pace, this.sunk, time)
  }

  private shape(run: Run, state: State, drive: number, time: number): Pose {
    if (this.ride === 'board') return this.boardShape(run, state, drive, time)
    if (state === 'trick') return this.styling(this.trickPose(run))
    if (state === 'air') return this.styling(this.air(run, time))
    if (state === 'grind') return this.styling(this.grind(run, time))
    if (run.loop) return this.styling(waver({ ...LOOPING }, time, 0.5))
    if (state === 'ride') return this.styling(waver({ ...(run.riding!.side > 0 ? RIDE_RIGHT : RIDE_LEFT) }, time, 0.45))
    const out = this.styling(this.ground(run, drive))
    return state === 'duck' ? waver(out, time, 0.2) : out
  }

  /** -1 for a double jump that she does the other way round. */
  private get turnsTo(): number {
    return this.jump % 2 ? 1 : -1
  }

  /** The take that she follows right now. On the board a flip alone does not say what she does. */
  private follows(run: Run): Filmed | null {
    if (this.chain.active) return null
    const onBoard = this.ride === 'board'
    if (run.spin > 0 && !this.absorbed) {
      const take = onBoard ? this.grab.take : TRICK_TAKES[this.trick]
      return take ? { take, share: 1 - run.spin, shown: take.shown(1 - run.spin, this.leaves(run)), side: onBoard ? 1 : this.turnsTo, tap: false } : null
    }
    if (this.styled === 1) return null
    const { trick, take = trick && !onBoard ? TRICK_TAKES[trick] : undefined } = this.style
    // She gets up from the ground as quickly as from any slide.
    return take ? { take, share: this.styled, shown: take.shown(this.styled, this.leaves(run)) * (this.stage === 'slide' ? smooth(0, 1, run.crouch) : 1), side: this.hand, tap: true } : null
  }

  /** Share of a trick in the air from which on she goes over into her landing. With early tricks that takes as long in every one of them. */
  private leaves(run: Run): number {
    if (run.trickTime === 'top' || run.flight || this.styled < 1 && this.stage !== 'air') return LEAVES
    return Math.min(LEAVES, 1 - WAY_OUT / (run.spin > 0 ? run.flipLeft / run.spin : this.lasting))
  }

  /** Her shape in the trick of a double jump. One from a video is not the same on both sides. */
  private trickPose(run: Run): Pose {
    const shape = trickShape(this.trick, 1 - run.spin, this.leaves(run))
    return this.filmed && this.filmed.side < 0 ? mirror(shape) : shape
  }

  private boardShape(run: Run, state: State, drive: number, time: number): Pose {
    const out = this.boardRide(run, state, drive, time), lift = UPEND_LIFT * Math.sin(Math.PI * this.over)
    out.footYL += lift
    out.footYR += lift
    return out
  }

  private boardRide(run: Run, state: State, drive: number, time: number): Pose {
    if (state === 'trick') return boardGrabShape(this.grab, 1 - run.spin, this.leaves(run))
    if (state === 'air') return this.styling(this.boardAir(run, time))
    if (state === 'grind') return this.styling(waver({ ...this.boardGrind.pose }, time, 0.8))
    if (run.loop) return this.styling(waver({ ...BOARD_LOOPING }, time, 0.4))
    if (state === 'ride') {
      const [high, low] = run.riding!.side > 0 ? [BOARD_RIDE_RIGHT, BOARD_RIDE_RIGHT_LOW] : [BOARD_RIDE_LEFT, BOARD_RIDE_LEFT_LOW]
      return this.styling(waver(mix(high, low, 0.5 - 0.5 * Math.cos(time * PUMP)), time, 0.35))
    }
    const out = this.styling(this.boardGround(run, drive, time))
    return state === 'duck' ? waver(out, time, 0.2) : out
  }

  /** How much of a turn she shows, from 0 to 1. */
  private turning(run: Run): number {
    return smooth(0.12, 0.75, Math.abs(run.lean))
  }

  private boardGround(run: Run, drive: number, time: number): Pose {
    // The faster she goes, the lower she stays between two pushes.
    let out = mix(boardPush(this.phase, drive), BOARD_CROUCH, 0.75 * drive * (1 - Math.max(pushing(this.phase, drive), balancing(this.phase, drive))))
    // On two wheels she has to keep finding her balance.
    waver(out, time, balancing(this.phase, drive))
    out = mix(out, run.lean > 0 ? BOARD_CARVE_RIGHT : BOARD_CARVE_LEFT, this.turning(run))
    if (this.landing < LANDING_TIME) out = mix(out, BOARD_LAND, smooth(-0.03, 0.07, this.landing) * (1 - smooth(0.13, LANDING_TIME, this.landing)) * clamp(0.35 + this.impact * 0.75))
    out = mix(out, BOARD_WIND_UP, this.climbing(run))
    return run.crouch > 0 ? slideInto(out, BOARD_SLIDE, BOARD_SLIDE_FAR, run.crouch, this.ducked) : out
  }

  /** How far she is in the shape that she takes on the way down from a double jump, `left` seconds before she lands. It comes and goes without a stop. */
  private sailing(left: number): number {
    return Math.sin(Math.PI * clamp(this.sailed / Math.max(this.sailed + left, 0.01)))
  }

  private boardAir(run: Run, time: number): Pose {
    const left = run.airLeft, which = this.jump % BOARD_APEX.length, apex = BOARD_APEX[which]
    if (this.spent) return mix(mix(BOARD_EXTEND, apex, this.sailing(left)), BOARD_THROW, this.soaring(run))
    // From the pop until her legs reach for the road she moves on without a stop.
    const hung = run.airborne + left - 0.24, top = mix(apex, BOARD_APEX_FAR[which], smooth(0.1, Math.max(0.2, hung), run.airborne))
    const up = mix(mix(BOARD_POP, top, smooth(0.06, 0.2, run.airborne)), BOARD_THROW, this.soaring(run))
    return waver(mix(up, BOARD_EXTEND, smooth(0.24, 0.05, left)), time, 0.7 * smooth(0.06, 0.2, run.airborne) * smooth(0.05, 0.24, left))
  }

  private boardIdle(time: number): Pose {
    const breath = Math.sin(time * 1.9)
    const out = { ...BOARD_STANCE }
    out.hipY += 0.004 * breath
    out.spineRoll += 1.1 * Math.sin(time * 0.53)
    out.headRoll += 1.6 * Math.sin(time * 0.61 + 1)
    const sway = Math.sin(time * 1.35 - 0.6)
    out.swingL += 2.4 * sway
    out.swingR -= 2.4 * sway
    return out
  }

  /** Adds what she shows for a well-timed tap, or the row of tricks that it belongs to. */
  private styling(base: Pose): Pose {
    if (this.chain.active) return this.chain.shape(base)
    if (this.filmed?.tap) {
      const { take, share, shown, side } = this.filmed, shape = take.shape(share, STAND)
      return mix(base, side > 0 ? shape : mirror(shape), shown * this.flair)
    }
    const share = showing(this.style, this.styled) * this.flair
    if (share === 0) return base
    const { boardSpin, act, far } = this.style, pose = act ? act(this.styled) : boardSpin ? boardSpin.act(this.flipped) : movedOn(this.style.pose, far, this.styled)
    return acting(base, this.hand > 0 ? pose : mirror(pose), this.style, this.styled, share, this.flair === 1)
  }

  private ground(run: Run, drive: number): Pose {
    let out = stride(this.phase, drive)
    const turning = smooth(0.12, 0.75, Math.abs(run.lean))
    if (turning > 0) out = mix(out, run.lean > 0 ? CARVE_RIGHT : CARVE_LEFT, turning * 0.74)
    if (this.landing < LANDING_TIME) {
      // Absorb fast, recover slowly.
      const sunk = smooth(-0.03, 0.07, this.landing) * (1 - smooth(0.13, LANDING_TIME, this.landing))
      out = mix(out, this.jump % 2 ? LAND : mirror(LAND), sunk * clamp(0.35 + this.impact * 0.75))
    }
    out = mix(out, WIND_UP, this.climbing(run))
    if (run.crouch > 0) out = this.jump % 2 ? slideInto(out, DUCK, DUCK_FAR, run.crouch, this.ducked) : slideInto(out, mirror(DUCK), mirror(DUCK_FAR), run.crouch, this.ducked)
    return out
  }

  private air(run: Run, time: number): Pose {
    const shape = APEX[this.jump % APEX.length]
    const sinking = run.airLeft, sails = SAILING[this.jump % SAILING.length]
    const apex = this.spent ? mix(REACH, this.jump % 2 ? sails : mirror(sails), this.sailing(sinking)) : this.jump % 2 ? shape : mirror(shape)
    const opened = smooth(0.03, 0.2, run.airborne)
    const reaching = this.spent ? smooth(0.16, 0.05, sinking) : smooth(0.3, 0.08, sinking)
    const crouched = run.crouch > 0 ? smooth(0, 1, run.crouch) : 0
    const out = mix(mix(LAUNCH, apex, opened), REACH, reaching)
    // Hanging in the air, the knees keep rising and the skates drift until it is time to reach for the ground.
    const float = opened * (1 - reaching)
    const drift = smooth(0.15, 0.6, run.airborne) * float
    for (const [i, side] of (['L', 'R'] as const).entries()) {
      const kick = Math.sin(run.airborne * 7.5 + i * 2.1)
      out[`footY${side}`] += 0.06 * drift + 0.022 * kick * float
      out[`footZ${side}`] += 0.045 * kick * float
      out[`footPitch${side}`] += 9 * kick * float
    }
    out.spinePitch += 7 * drift
    // A shifty: hips and skates swing one way, shoulders the other, and both come back before the landing.
    const shifty = 24 * Math.sin(Math.PI * clamp(run.airborne / 0.85)) * float * (this.jump % 2 ? 1 : -1)
    out.hipYaw += shifty
    out.spineYaw -= 1.2 * shifty
    waver(out, time * 0.8, 0.75 * float)
    return crouched > 0 ? mix(out, DUCK, crouched * 0.7) : mix(out, THROW, this.soaring(run))
  }

  /** How far she is into the crouch in which she goes up a huge ramp, from 0 to 1. */
  private climbing({ course, x, grounded }: Run): number {
    const deck = grounded ? course.decks.find(({ exit, start, end }) => exit === 'mega' && x >= start && x <= end) : undefined
    return deck ? smooth(0, 0.5, 1 - (deck.end - x) / rampLength(deck)) : 0
  }

  /** How long she makes herself as she flies off it. She has pulled herself together again by the first beat. */
  private soaring({ flight, airborne }: Run): number {
    return flight ? smooth(0, 0.13, airborne) * (1 - smooth(0.27, 0.46, airborne)) : 0
  }

  private grind(run: Run, time: number): Pose {
    const ways = GRINDS.filter(way => !!way.backward === this.backward)
    const shape = ways[(this.grinds - 1) % GRINDS.length % ways.length].shape(this.railTime)
    const out = waver(this.grindSide > 0 ? shape : mirror(shape), time, 1)
    out.hipY += Math.sin(time * 19) * 0.006 - 0.06 * run.impact
    return out
  }

  private idle(time: number): Pose {
    // Weight shifts from one skate to the other while the free skate rolls back and forth.
    const breath = Math.sin(time * 1.9)
    const roll = Math.sin(time * 1.35)
    const out = { ...IDLE }
    out.hipX += 0.012 * Math.sin(time * 0.7)
    out.hipY += 0.004 * breath
    out.hipRoll += 1.2 * Math.sin(time * 0.7 + 0.4)
    out.spinePitch += 1.3 * breath
    out.spineYaw += 2.4 * Math.sin(time * 0.53)
    out.headRoll += 2.2 * Math.sin(time * 0.61 + 1)
    out.footZL += 0.05 * roll
    out.footYawL += 5 * roll
    out.swingL += 3 * Math.sin(time * 1.35 - 0.6)
    out.elbowL += 4 * Math.sin(time * 1.35 - 0.9)
    out.shrugL += 1.2 * breath
    out.shrugR += 1.2 * breath
    // Keep the free hand clear of the flare and rest the open right hand over the pleats, not through them.
    if (this.rig.has('skirt1_1')) {
      out.outL += 13
      out.outR = 64
      out.elbowR = 95
      out.twistR = 38
      out.fistR = 0
    }
    return out
  }

  /** Carries the old pose into the new state as an offset that dies away with its momentum intact. */
  private blend(state: State, target: Pose, dt: number): void {
    // Limit the change between targets. Starting from the displayed pose would add the
    // same spring offset on every frame while a tutorial brings the clock to a stop.
    const change = Math.abs(target.brace - this.previousTarget.brace), step = dt / LUNGE_TIME
    if (change > step) target = mix(this.previousTarget, target, step / change)
    this.previousTarget = target
    if (state !== this.state || this.struck) {
      this.state = state
      this.struck = false
      for (const channel of CHANNELS) this.offset[channel] = this.shown[channel] - target[channel]
    }
    const decay = 4 * Math.LN2 / SETTLE[state] / 2
    const fade = Math.exp(-decay * dt)
    for (const channel of CHANNELS) {
      const j = this.offsetRate[channel] + this.offset[channel] * decay
      this.offset[channel] = fade * (this.offset[channel] + j * dt)
      this.offsetRate[channel] = fade * (this.offsetRate[channel] - j * decay * dt)
      const wanted = target[channel] + this.offset[channel]
      const spring = LOOSE[channel]
      if (!spring) {
        this.shown[channel] = wanted
        continue
      }
      const w = spring[0] * Math.PI * 2
      // Semi-implicit steps stay stable at low frame rates.
      const steps = Math.max(1, Math.ceil(dt / 0.009))
      for (let i = 0; i < steps; i++) {
        this.looseRate[channel] += (w * w * (wanted - this.loose[channel]) - 2 * spring[1] * w * this.looseRate[channel]) * dt / steps
        this.loose[channel] += this.looseRate[channel] * dt / steps
      }
      this.shown[channel] = this.loose[channel]
    }
  }

  private look(run: Run, s: number, ready: boolean, gaze: T.Vector2, dt: number, time: number): void {
    const ahead = T.MathUtils.RAD2DEG * (heading(s + 9) - heading(s))
    const wantedX = ready ? gaze.x * 16 : ahead * 0.6 - (run.targetLane - run.lane) * 13
    const wantedY = ready ? -gaze.y * 9 : run.grounded ? 0 : 7
    this.gaze.x = T.MathUtils.damp(this.gaze.x, wantedX, ready ? 5 : 9, dt)
    this.gaze.y = T.MathUtils.damp(this.gaze.y, wantedY, 6, dt)
    this.shown.headYaw += this.gaze.x
    this.shown.headPitch += this.gaze.y
    const dart = Math.sin(time * 0.9) > 0.93 ? 4 : 0
    this.eyes.setFromAxisAngle(Y, (wantedX - this.gaze.x) * 0.03 + (ready ? gaze.x * 0.14 : 0) + dart * 0.02)
    this.eyes.multiply(new T.Quaternion().setFromAxisAngle(X, (ready ? gaze.y * 0.1 : 0) - 0.02))
  }

  /** Takes her where she is on foot: turned in a roll or over an obstacle, lower than her path in a vault, and down on the floor with whatever part of her comes first. */
  private follow(spin: T.Quaternion): void {
    const { root, runner, body, position } = this, { turn, pivot, sinks, floored } = runner
    if (turn.w !== 1) {
      root.position.add(this.point.copy(pivot).applyQuaternion(spin)).sub(this.point.copy(pivot).applyQuaternion(this.turned2.copy(spin).multiply(turn)))
      root.quaternion.multiply(turn)
    }
    root.position.y -= sinks
    // Once she is on her hand and soles, the roll's bounding spheres would move them off the road.
    const settle = body.braced ? floored * (1 - smooth(0.7, 0.95, body.braced)) : floored
    if (!settle) return
    const up = this.point.set(0, 1, 0).applyQuaternion(spin), above = up.dot(this.point2.subVectors(root.position, position))
    const lies = body.braced && !runner.rolls ? Math.min(body.clearance.L, body.clearance.R)
      : above + body.lowest(this.point2.copy(up).applyQuaternion(this.turned2.copy(root.quaternion).invert()))
    // She never leaves the floor on her way into a roll or out of it.
    root.position.addScaledVector(up, -lies * (runner.tumbles && lies > 0 ? 1 : settle))
  }

  private lungeFloor(run: Run, yaw: number, slope: number): number {
    const p = this.shown, load = smooth(0.68, 0.97, Math.abs(p.brace))
    p.footYL = Math.max(0.001, p.footYL)
    p.footYR = Math.max(0.001, p.footYR)
    if (!load || run.loop) return 0
    const deck = run.course.decks.find(d => d.start <= run.x && d.end >= run.x)
    if (!deck || !(deck.ramp || deck.slopes.length)) return 0
    // The rear toe, front heel and palm span more than a metre, enough to straddle a ramp crest.
    const across = Math.sign(p.brace) * Math.sin(yaw), ahead = Math.cos(yaw), cosine = Math.cos(slope), sine = Math.sin(slope)
    const back = p.brace < 0 ? 'footYL' : 'footYR', front = p.brace < 0 ? 'footYR' : 'footYL'
    const { toeX, toeZ, heelZ, palmX, palmZ } = LUNGE_CONTACT
    p[back] += load * riseAt(run, deck, toeX * across - toeZ * ahead, cosine, sine)
    p[front] += load * riseAt(run, deck, -heelZ * ahead, cosine, sine)
    return riseAt(run, deck, palmX * across - palmZ * ahead, cosine, sine)
  }

  private place(run: Run, s: number, dt: number, yaw: number, slope: number): void {
    const height = -run.y / HEIGHT
    this.position.set(center(s) + run.lane * LANE_WIDTH, height, -s)
    const running = this.ride === 'parkour'
    const spin = new T.Quaternion().setFromAxisAngle(Y, yaw)
    if (slope !== 0) {
      // The grade under a planted hand is along the road, even when she turns across it.
      const { braced } = this.body
      spin.multiply(this.turned2.setFromAxisAngle(X, -slope * (1 - braced)))
      if (braced) spin.premultiply(this.turned2.setFromAxisAngle(X, -slope * braced))
    }
    if (run.loop) {
      const spot = spotAt(run.loop, run.around, this.spot), { y, lane } = loopAt(run.loop, run.around)
      facing(spot, spin)
      // She may still be on her way to its line.
      this.position.copy(spot.position).addScaledVector(spot.right, (run.lane - lane) * LANE_WIDTH)
      this.position.y += (y - run.y) / HEIGHT
    }
    // On the board she is sideways as it is.
    if (run.balance > 0 && this.ride === 'skates') spin.multiply(new T.Quaternion().setFromAxisAngle(Y, this.grindSide * ((this.backward ? Math.PI : 0) - RAIL_ANGLE) * smooth(0, 0.9, run.balance)))
    this.upright.set(0, 1, 0)
    if (run.loop) this.upright.applyQuaternion(spin)
    if (run.tilt > 0) spin.multiply(new T.Quaternion().setFromAxisAngle(Z, this.wall * RIDE_ANGLE * smooth(0, 1, run.tilt)))
    const pivot = new T.Vector3(0, running ? ON_SOLES : this.chain.planted || (this.style.turn === 'plant' && this.styled < 1) ? HANDSTAND : CENTRE_OF_MASS, 0)
    const { filmed } = this
    this.root.quaternion.copy(spin)
    this.root.position.copy(this.position)
    if (run.spin > 0 || this.chain.active || (this.styled < 1 && this.flair === 1)) {
      const turnBy = this.chain.active ? this.turned() : filmed ? this.taken(filmed) : this.flourish()
      if (run.spin > 0 && !this.absorbed && !filmed) turnBy.premultiply(this.flip(this.trick, 1 - run.spin, this.turnsTo))
      this.root.position.add(pivot.clone().applyQuaternion(spin)).sub(pivot.clone().applyQuaternion(spin.clone().multiply(turnBy)))
      this.root.quaternion.multiply(turnBy)
    }
    if (running) this.follow(spin)
    if (this.chain.lift > 0) {
      const way = new T.Vector3(0, this.chain.lift, 0).applyQuaternion(spin)
      this.root.position.add(way)
      this.lifted = way.y
    } else if (this.styled < 1 && (this.style.hop || filmed?.tap)) {
      // Up from the track, which can be any direction.
      const { hop = 0 } = this.style, t = clamp(this.styled / HOPPED), way = new T.Vector3()
      if (filmed) {
        filmed.take.away(filmed.share, way).multiplyScalar(filmed.shown)
        way.x *= filmed.side
        // In a slide on foot she already lies on the floor with whatever part of her comes first.
        if (running) way.y *= 1 - this.runner.floored
      }
      way.y += hop * 4 * t * (1 - t)
      this.root.position.add(way.applyQuaternion(spin).multiplyScalar(this.flair))
      this.lifted = way.y
    } else this.lifted = 0
    this.lifted -= this.below
    this.root.updateMatrixWorld(true)
    this.middle.set(0, CENTRE_OF_MASS - run.crouch * 0.35, 0).applyMatrix4(this.root.matrixWorld)

    if (this.hasLast && dt > 0) {
      const now = new T.Vector3().subVectors(this.position, this.lastPosition).divideScalar(dt)
      // A teleport to a new run is not an acceleration.
      if (now.length() < 90) this.acceleration.lerp(now.clone().sub(this.velocity).divideScalar(dt).clampLength(0, 60), Math.min(1, dt * 24))
      this.velocity.copy(now)
    }
    this.lastPosition.copy(this.position)
    this.hasLast = true
  }

  /** How a take turns her, from how she stands into it and back again. */
  private taken({ take, share, shown, side }: Filmed): T.Quaternion {
    const out = take.turn(share, new T.Quaternion())
    if (side < 0) out.set(out.x, -out.y, -out.z, out.w)
    // After a whole flip she stands again, and turning on to that is the short way.
    return shown < 1 ? new T.Quaternion(0, 0, 0, out.w < 0 ? -1 : 1).slerp(out, shown) : out
  }

  /** Whole-body rotation for a trick, eased so it whips through the middle and spots the landing. */
  private flip(trick: Trick, t: number, side: number): T.Quaternion {
    const turned = FULL_TURN * trickTurn(trick, t)
    if (trick === 'front' || trick === 'pike' || trick === 'webster') return new T.Quaternion().setFromAxisAngle(X, -turned)
    if (trick === 'back' || trick === 'layout' || trick === 'gainer') return new T.Quaternion().setFromAxisAngle(X, turned)
    if (trick === 'spin') return new T.Quaternion().setFromAxisAngle(Y, side * turned)
    if (trick === 'spire') return new T.Quaternion().setFromAxisAngle(Y, side * turned * 2)
    if (trick === 'side') return new T.Quaternion().setFromAxisAngle(Z, side * turned)
    const twist = new T.Quaternion().setFromAxisAngle(Y, side * turned)
    if (trick === 'twist') return new T.Quaternion().setFromAxisAngle(X, turned).multiply(twist)
    if (trick === 'misty') return new T.Quaternion().setFromAxisAngle(X, -turned).multiply(twist)
    // Lies back in the air and turns like a plate.
    if (trick === 'flat') return twist.multiply(new T.Quaternion().setFromAxisAngle(X, FLAT * smooth(0, 0.25, t) * (1 - smooth(0.72, 0.98, t))))
    // Chest to the ground, she turns like a plate and once around herself.
    if (trick === 'butterfly') return twist.multiply(new T.Quaternion().setFromAxisAngle(X, -FLAT * smooth(0, 0.22, t) * (1 - smooth(0.74, 0.98, t)))).multiply(new T.Quaternion().setFromAxisAngle(Y, side * turned))
    // Lies down in the air and rolls over, a little across her way, or the camera behind her would only see her skates.
    if (trick === 'superman') {
      const lies = smooth(0, 0.25, t) * (1 - smooth(0.72, 0.98, t))
      return new T.Quaternion().setFromAxisAngle(Y, side * ACROSS * lies).multiply(new T.Quaternion().setFromAxisAngle(X, -FLAT * lies)).multiply(twist)
    }
    // Twice round an axis that leans and stays where it is, as of anything that turns freely.
    return new T.Quaternion().setFromAxisAngle(new T.Vector3(-side * Math.sin(CORK_LEAN), Math.cos(CORK_LEAN), 0), side * turned * 2)
  }

  /** Turn of the whole body in a row of tricks. */
  private turned(): T.Quaternion {
    const { roll, spin, flip, twist } = this.chain.turns, about = (axis: T.Vector3, turns: number): T.Quaternion => new T.Quaternion().setFromAxisAngle(axis, turns * FULL_TURN)
    return about(Z, roll).multiply(about(Y, spin)).multiply(about(X, flip)).multiply(about(Y, twist))
  }

  /** Turn of the whole body in the trick of a tap. */
  private flourish(): T.Quaternion {
    const t = this.styled, { turn, trick } = this.style, out = new T.Quaternion()
    if (this.flair < 1) return out
    if (trick) return this.flip(trick, clamp(t / TURNED), this.hand)
    if (!turn) return out
    if (turn === 'switch') return out.setFromAxisAngle(Y, -this.hand * (this.backward ? 1 : -1) * Math.PI * (1 - smooth(0.02, TURNED, t)))
    // The stop upside down falls into the slow motion.
    if (turn === 'plant') return out.setFromAxisAngle(X, -Math.PI * (smooth(0, 0.28, t) + smooth(0.48, TURNED, t)))
    return out.setFromAxisAngle(turn === 'spin' ? Y : Z, this.hand * FULL_TURN * smooth(0.02, TURNED, t))
  }

  private face(run: Run, ready: boolean, dt: number, time: number): void {
    this.joy = Math.max(0, this.joy - dt * 0.7)
    this.blink -= dt
    if (this.blink < -0.16) this.blink = 1.6 + Math.random() * 3.4
    const lids = this.blink < 0 ? Math.sin(Math.PI * clamp(-this.blink / 0.16)) : 0
    const thrill = !ready && !run.grounded ? 0.35 : 0
    const wince = ready && this.mood === 'sore' ? smooth(0.1, 0.25, this.felt) * (1 - smooth(0.9, 1.2, this.felt)) : 0
    this.skater.express('blink', Math.max(lids, 0.8 * wince))
    // Her smile comes back with the shrug.
    const hurt = ready && this.mood === 'sore' ? 1 - smooth(1.5, 2.2, this.felt) : 0, cheering = ready && this.mood === 'proud' ? 1 - smooth(1.2, 2, this.felt) : 0
    this.skater.express('smile', ready ? (1.25 + 0.15 * Math.sin(time * 0.8) + 0.5 * cheering) * (1 - 0.95 * hurt) : clamp(0.22 + this.joy + thrill))
    this.skater.express('focus', ready ? 0 : clamp(0.5 - this.joy))
    this.skater.express('shout', Math.max(clamp(this.joy - 0.5) * 0.7, 0.3 * cheering, 0.2 * hurt))
  }

  private sway(speed: number, dt: number): void {
    const wind = new T.Vector3(Math.sin(this.courseYaw), 0, Math.cos(this.courseYaw)).multiplyScalar(speed * 0.92)
    wind.y = 0.6
    wind.y -= this.velocity.y * 0.8
    wind.x -= this.velocity.x * 0.5
    const still = 1 - clamp(speed / 4)
    wind.x += still * 1.6
    this.strands.update(dt, this.root.quaternion, wind, this.acceleration, this.board && (this.flipped === 1 || !this.style.boardSpin) && this.held < 0.5 ? this.board.group : null)
    this.rig.bend('eyeL', this.eyes)
    this.rig.bend('eyeR', this.eyes)
  }

  /** Hands the body over to physics, starting from the pose on screen. With `dry` there is a floor below the track and no water. */
  crash(run: Run, dry: boolean): void {
    const base = this.root.position
    const ground = (x: number, z: number): number | null => {
      const at = -(base.z + z) * METER
      const across = base.x + x - center(at / METER)
      if (Math.abs(across) > HALF_TRACK) return null
      for (const deck of run.course.decks) {
        if (at >= deck.start && at <= deck.end) return -groundAt(deck, at) / HEIGHT - base.y
      }
      return null
    }
    const direction = this.travel(Math.max(run.speed / run.boost / METER, 6))
    direction.y = -run.vy / HEIGHT
    const bottom = SEA_LEVEL - base.y
    const terrain = { floor: run.fell ? () => dry ? bottom : null : ground, water: dry ? -Infinity : bottom, wall: this.stopper(run, base) }
    this.tumble = new Tumble(this.rig, this.root.quaternion, direction, run.crash ?? 'gap', terrain)
    if (this.board) {
      const position = this.board.group.position.clone(), quaternion = this.board.group.quaternion.clone()
      this.root.remove(this.board.group)
      const velocity = direction.clone().multiplyScalar(0.6).add(new T.Vector3(0, 2.2, 0))
      const restHeight = (run.fell ? dry ? bottom : null : ground(0, 0)) ?? position.y - 3
      this.flyaway = new Flyaway(this.board, position, quaternion, velocity, restHeight)
      this.root.add(this.flyaway.group)
      this.board = null
    }
  }

  /** The upright face that ends her flight: a wall in the lane, or the front of the next deck after a missed jump. */
  private stopper(run: Run, base: T.Vector3): Terrain['wall'] {
    if (run.fell) {
      const next = run.course.decks.find(deck => deck.start > run.x)
      if (!next) return null
      const middle = center(next.start / METER) - base.x
      return { z: -next.start / METER - base.z, top: -next.y / HEIGHT - base.y, minX: middle - HALF_TRACK, maxX: middle + HALF_TRACK }
    }
    if (run.crash !== 'wall') return null
    const hazard = run.course.hazards.find(h => h.kind === 'wall' && Math.abs(h.x - run.x) <= h.half + 14 && Math.abs(run.lane - h.lane) < h.span / 2 + 0.1)
    if (!hazard) return null
    const middle = center(hazard.x / METER) + hazard.lane * LANE_WIDTH - base.x
    return { z: -(hazard.x - hazard.half) / METER - base.z, top: 3.8 - hazard.y / HEIGHT - base.y, minX: middle - LANE_WIDTH / 2, maxX: middle + LANE_WIDTH / 2 }
  }

  private fall(dt: number): void {
    const tumble = this.tumble!
    tumble.update(dt)
    tumble.pose(this.rig, this.root.quaternion)
    this.root.updateMatrixWorld(true)
    this.middle.copy(this.rig.position('chest')).applyMatrix4(this.root.matrixWorld)
    this.strands.update(dt, this.root.quaternion, new T.Vector3(0, 0.4, 1), new T.Vector3())
    this.skater.express('shout', 0.42)
    this.skater.express('smile', 0)
    this.skater.express('blink', tumble.impacts.length ? 1 : 0.12)
    this.skater.applyPose()
    this.flyaway?.update(dt)
  }
}
