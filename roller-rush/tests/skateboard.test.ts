import assert from 'node:assert/strict'
import test from 'node:test'
import { Box3, Line3, Quaternion, Vector3 } from 'three'
import { Chain } from '../src/chain.ts'
import { Body } from '../src/motion.ts'
import { APEX, BOARD_APEX, BOARD_APEX_FAR, BOARD_CARVE_LEFT, BOARD_CARVE_RIGHT, BOARD_CROUCH, BIG_SPIN, BOARD_GRABS, BOARD_GRIND, BOARD_GRINDS, BOARD_LAND, BOARD_LOOPING, BOARD_RIDE_LEFT, BOARD_RIDE_LEFT_LOW, BOARD_RIDE_RIGHT, BOARD_RIDE_RIGHT_LOW, BOARD_SLIDE, BOARD_STANCE, BOARD_STYLES, BOARD_TUCK, BOARD_ULTIMATES, REACH, STYLES, TRICKS, ULTIMATES, balancing, boardGrabShape, boardPush, boardPushTime, mix, pushing, smooth, STAND, type Grab, type Hold, type Pose } from '../src/moves.ts'
import { SIDES } from '../src/rig.ts'
import { ROUTINES } from '../src/routines.ts'
import { Run, STEP } from '../src/run.ts'
import { carry, DECK_HEIGHT, DECK_LENGTH, DECK_WIDTH, flipOver, flipTime, offFeet, THICKNESS } from '../src/skateboard.ts'
import { Strands } from '../src/strands.ts'
import { ankle, skeleton } from './skeleton.ts'

const body = new Body(skeleton())

/** Actual point on the rubber below the instep, not the virtual wheels of the roller rig. */
function sole(side: 'L' | 'R'): Vector3 {
  const { rig } = body
  const along = rig.rest(`wheelB${side}`).clone().sub(rig.rest(`wheelF${side}`)).normalize()
  return along.multiplyScalar(-0.044).setY(DECK_HEIGHT - rig.rest(`foot${side}`).y).applyQuaternion(rig.turn(`foot${side}`)).add(rig.position(`foot${side}`))
}

/** Where the board and both feet are in a shape. A foot is given on the board: beside its middle line, above its grip, and along it. */
function stand(shape: Pose, stepped: number, hold?: Hold): { position: Vector3; quaternion: Quaternion; front: Vector3; back: Vector3; backSole: Vector3 } {
  const position = new Vector3(), quaternion = new Quaternion()
  body.solve(shape, 0, 0, { position, quaternion }, stepped, 0, typeof hold === 'string' ? 1 : 0)
  const onBoard = (point: Vector3): Vector3 => point.sub(position).applyQuaternion(quaternion.clone().invert())
  const back = sole('R')
  return { position, quaternion, front: onBoard(sole('L')), back: onBoard(back.clone()), backSole: back }
}

const SHAPES = { BOARD_STANCE, BOARD_CROUCH, BOARD_LAND, BOARD_SLIDE, BOARD_GRIND, BOARD_CARVE_LEFT, BOARD_CARVE_RIGHT, BOARD_RIDE_LEFT, BOARD_RIDE_RIGHT, BOARD_LOOPING, BOARD_TUCK }

test('both feet stand on the grip, over the trucks, whenever she rides', () => {
  for (const [name, shape] of Object.entries(SHAPES)) {
    const { front, back } = stand(shape, 0)
    for (const [foot, { x, y, z }] of Object.entries({ front, back })) {
      assert.ok(Math.abs(y) < 0.01, `${name}: the ${foot} sole is ${(y * 1000).toFixed(0)} mm off the grip`)
      assert.ok(Math.abs(x) < DECK_WIDTH / 4, `${name}: the ${foot} foot is ${(x * 1000).toFixed(0)} mm beside the middle of the board`)
      assert.ok(Math.abs(z) > 0.14 && Math.abs(z) < 0.30, `${name}: the ${foot} foot is ${(z * 1000).toFixed(0)} mm from the middle of the board`)
    }
    assert.ok(front.z < 0 && back.z > 0, `${name}: her feet have changed places`)
  }
})

test('in a push the front foot stays on the board, the back one reaches the road beside it, and the board goes straight on', () => {
  for (const round of [0, 2]) for (const drive of [0, 0.5, 1]) {
    let lowest = Infinity
    for (let phase = round; phase < round + 1; phase += 0.002) {
      const { front, back, backSole, quaternion } = stand(boardPush(phase, drive), pushing(phase, drive)), when = `at ${phase.toFixed(2)}, drive ${drive}`
      assert.ok(Math.abs(front.y) < 0.01 && Math.abs(front.x) < DECK_WIDTH / 3, `the front foot leaves the board ${when}`)
      assert.ok(Math.abs(new Vector3(0, 0, 1).applyQuaternion(quaternion).x) < 0.12, `the board turns ${when}`)
      // Below the grip there is wood, so her foot has to be beside it.
      if (back.y < -0.012 && Math.abs(back.z) < 0.4) assert.ok(back.x > DECK_WIDTH / 2, `the back foot goes through the board ${when}`)
      assert.ok(backSole.y > -0.012, `the back foot goes into the road ${when}`)
      lowest = Math.min(lowest, backSole.y)
    }
    assert.ok(lowest < 0.015, `the back foot stays ${(lowest * 1000).toFixed(0)} mm above the road at drive ${drive}`)
  }
})

test('each flip of the board clears her soles and ends where it began, turned as often as its name says', () => {
  for (const { name, boardSpin } of BOARD_STYLES.air) {
    if (!boardSpin || boardSpin.wrap) continue
    const { roll, yaw } = boardSpin
    let rolled = 0, turned = 0, last = new Quaternion()
    for (let t = 0; t <= 1.0001; t += 0.02) {
      const position = new Vector3(), quaternion = new Quaternion()
      flipOver(boardSpin, Math.min(1, t), position, quaternion)
      const step = last.clone().invert().multiply(quaternion)
      rolled += 2 * Math.asin(step.z)
      turned += 2 * Math.asin(new Vector3(0, 0, 1).applyQuaternion(last).cross(new Vector3(0, 0, 1).applyQuaternion(quaternion)).y / 2)
      last = quaternion.clone()
      // One that flies on its own is measured against her moving legs below.
      if (!boardSpin.take) for (const x of [-1, 1]) for (const z of [-1, 1]) {
        const { y } = new Vector3(x * DECK_WIDTH / 2, 0, z * 0.25).applyQuaternion(quaternion).add(position)
        assert.ok(y < 0.02, `${name}: an edge is ${(y * 1000).toFixed(0)} mm above her soles at ${t.toFixed(2)}`)
      }
    }
    const up = new Vector3(0, 1, 0).applyQuaternion(last), along = new Vector3(0, 0, 1).applyQuaternion(last)
    assert.ok(up.y > 0.999 && Math.abs(along.z) > 0.999, `${name}: she lands on a board that is not flat below her`)
    if (yaw === 0) assert.ok(Math.abs(rolled / (2 * Math.PI) - roll) < 0.02, `${name} rolls ${(rolled / 2 / Math.PI).toFixed(2)} times`)
    // With its nose up a board seems to turn a little less.
    assert.ok(Math.abs(turned / (2 * Math.PI) - yaw) < (boardSpin.take ? 0.08 : 0.02), `${name} turns ${(turned / 2 / Math.PI).toFixed(2)} times`)
  }
})

test('her feet are out of the way of a turning board', () => {
  for (const { name, boardSpin } of BOARD_STYLES.air) if (boardSpin && !boardSpin.wrap) for (const t of [0.5, 0.6, 0.7, 0.8]) {
    const position = new Vector3(), quaternion = new Quaternion()
    body.solve(boardSpin.act(t), 0, 0, { position, quaternion }, 0, offFeet(boardSpin, t))
    flipOver(boardSpin, t, position, quaternion, body.spread)
    assert.ok(insideLegs(position, quaternion) < 2, `${name} at ${t}`)
  }
})

test('a board that she kicked off flies on without a shake', () => {
  for (const { name, boardSpin } of BOARD_STYLES.air) {
    const { take } = boardSpin ?? {}
    if (!boardSpin || !take) continue
    const way: Vector3[] = []
    for (let t = 0.24; t < 0.8; t += 0.02) {
      const position = new Vector3(), quaternion = new Quaternion()
      body.solve(boardSpin.act(t), 0, 0, { position, quaternion }, 0, offFeet(boardSpin, t))
      flipOver(boardSpin, t, position, quaternion, body.spread)
      way.push(position)
    }
    for (let i = 2; i < way.length; i++) {
      const bend = way[i].clone().add(way[i - 2]).addScaledVector(way[i - 1], -2).length() * 1000
      assert.ok(bend < 2.5, `${name}: the board swerves by ${bend.toFixed(1)} mm`)
    }
  }
})

test('she never stands still while the board turns below her, in a single trick or in a row', () => {
  const tips = ['head', 'middleL', 'middleR', 'shinL', 'shinR', 'footL', 'footR'], dt = 1 / 240
  // The slow motion makes five pictures out of one, so this is a tenth of a second for the player.
  const longest = 0.1 / 5
  function check(name: string, shapes: readonly Pose[]): void {
    let last: Vector3[] | null = null, still = 0
    for (const [i, shape] of shapes.entries()) {
      body.solve(shape, 0, 0, { position: new Vector3(), quaternion: new Quaternion() }, 0, 1)
      const hips = body.rig.position('hips'), now = tips.map(tip => body.rig.position(tip).clone().sub(hips))
      if (last) {
        const fastest = Math.max(...now.map((tip, k) => tip.distanceTo(last![k]))) / dt
        still = fastest < 0.5 ? still + dt : 0
        assert.ok(still <= longest, `${name}: nothing of her moves ${Math.round(100 * i / shapes.length)} % of the way through the turn`)
      }
      last = now
    }
  }
  const styles = [...BOARD_STYLES.air, ...BOARD_STYLES.wall].filter(style => style.boardSpin)
  assert.equal(styles.length, 14)
  // Before and after that she comes out of the jump and goes back into it. The longest turn takes 0.42 seconds.
  for (const { name, boardSpin } of styles) check(name, Array.from({ length: 71 }, (_, i) => boardSpin!.act(0.2 + 0.7 * i / 70)))
  const routines = Object.values(ROUTINES.board).flat(), passages = new Map(routines.flatMap(({ links, out }) => [...links.map(({ by }) => by), out]).filter(by => by.boardSpin).map(by => [by.name, by]))
  assert.equal(passages.size, 3)
  for (const [name, by] of passages) {
    const chain = new Chain(), figure = { name: 'method', pose: BOARD_STYLES.air[0].pose }, shapes: Pose[] = []
    chain.hit(0.7, 2, 1, true, () => ({ links: [{ figure, by }], out: by }))
    for (let turns = false, time = 0; time < 0.7 && chain.whirling < 0.72; time += dt) {
      chain.update(dt, 0.7 - time)
      turns ||= chain.boardFlip() !== null
      if (turns) shapes.push(chain.shape(BOARD_TUCK))
    }
    assert.ok(shapes.length > 40, name)
    check(`${name} in a row`, shapes)
  }
})

test('every grind has a truck or the belly of the board on the middle of the rail', () => {
  const truck = 0.28, contact = { '50-50': [[0, -truck], [0, truck]], '5-0': [[0, truck]], nosegrind: [[0, -truck]], 'crooked grind': [[0, -truck]], 'smith grind': [[0, truck]], bluntslide: [[0, truck]], boardslide: [[0, 0]], darkslide: [[0, 0]], tailslide: [[0, 0.36]], noseslide: [[0, -0.36]] } as const
  for (const { name, pose: shape, tap } of BOARD_GRINDS) for (const held of [shape, tap.pose]) {
    const { position, quaternion } = stand(held, 0), slides = name.endsWith('slide') && name !== 'bluntslide'
    for (const [x, z] of contact[name as keyof typeof contact]) {
      const spot = new Vector3(x, slides ? -0.012 : -DECK_HEIGHT, z).applyQuaternion(quaternion).add(position)
      assert.ok(Math.abs(spot.x) < 0.05, `${name}: ${(spot.x * 1000).toFixed(0)} mm beside the rail`)
      assert.ok(Math.abs(spot.y) < 0.035, `${name}: ${(spot.y * 1000).toFixed(0)} mm above the rail`)
    }
  }
})

test('the board has as many moves as the skates, everywhere', () => {
  for (const stage of ['air', 'wall', 'slide', 'loop'] as const) assert.equal(BOARD_STYLES[stage].length, STYLES[stage].length, stage)
  for (const [name, board, skates] of [['rail', BOARD_GRINDS, STYLES.rail], ['double jump', BOARD_GRABS, TRICKS], ['jump', BOARD_APEX, APEX], ['ultimate', BOARD_ULTIMATES, ULTIMATES]] as const) assert.equal(board.length, skates.length, name)
})

test('an impossible takes the board once around her back foot, clear of her soles, and back below both', () => {
  const { boardSpin } = BOARD_STYLES.air.find(({ name }) => name === 'impossible')!, foot = new Vector3(0, 0, 0.22)
  let highest = 0
  for (let t = 0; t <= 1.0001; t += 0.02) {
    const position = new Vector3(), quaternion = new Quaternion()
    flipOver(boardSpin!, Math.min(1, t), position, quaternion)
    const local = foot.clone().add(new Vector3(0, 0.05, 0)).sub(position).applyQuaternion(quaternion.clone().invert())
    assert.ok(local.y > 0.04, `the grip cuts into her foot at ${t.toFixed(2)}`)
    highest = Math.max(highest, position.y)
    if (t > 0.999) assert.ok(position.length() < 1e-6 && Math.abs(quaternion.w) > 0.9999, 'the board does not come back')
  }
  assert.ok(highest > 0.12, `the board only rises ${highest.toFixed(2)} m`)
})

/** Centimetres by which the board is inside her legs, seen as capsules around the bones. The sides of a shoe may touch it. */
function insideLegs(position: Vector3, quaternion: Quaternion): number {
  const back = quaternion.clone().invert(), { rig } = body, deck = new Box3(new Vector3(-DECK_WIDTH / 2, -THICKNESS, -DECK_LENGTH / 2), new Vector3(DECK_WIDTH / 2, 0, DECK_LENGTH / 2))
  let deepest = 0
  for (const side of SIDES) for (const [from, to, thick, thin, start, end] of [['thigh', 'shin', 0.085, 0.058, 0.25, 1], ['shin', 'foot', 0.056, 0.04, 0, 0.72]] as const) for (let k = 0; k <= 12; k++) {
    const share = start + (end - start) * k / 12, point = rig.position(from + side).clone().lerp(rig.position(to + side), share).sub(position).applyQuaternion(back)
    deepest = Math.max(deepest, thick + (thin - thick) * share - deck.distanceToPoint(point))
  }
  return deepest * 100
}

test('no trick takes the board through her legs', () => {
  for (const { name, boardSpin, take, hold, act, pose: shape } of BOARD_STYLES.air) for (let step = 0; step <= 50; step++) {
    const t = step / 50, position = new Vector3(), quaternion = new Quaternion(), deck = { position, quaternion }
    if (take) {
      body.solve(take.shape(t, STAND), 0, 0, deck, 0, take.loose(t), 1)
      take.carry(t, position, quaternion)
    } else if (boardSpin) {
      body.solve(boardSpin.act(t), 0, 0, deck, 0, offFeet(boardSpin, t))
      flipOver(boardSpin, t, position, quaternion, body.spread)
    } else if (hold && typeof hold !== 'string') {
      const held = smooth(0.02, 0.24, t) * (1 - smooth(0.6, 0.9, t))
      body.solve(act ? act(t) : shape, 0, 0, deck, 0, held)
      carry(hold, body.rig.position(`middle${hold.hand}`), held, position, quaternion)
    }
    assert.ok(insideLegs(position, quaternion) < 2.5, `${name} at ${t.toFixed(2)}: ${insideLegs(position, quaternion).toFixed(1)} cm`)
  }
})

test('a board in her hand touches it, and in a benihana her front foot too', () => {
  for (const { name, pose: shape, hold } of BOARD_STYLES.air) {
    if (!hold || typeof hold === 'string') continue
    const position = new Vector3(), quaternion = new Quaternion()
    body.solve(shape, 0, 0, { position, quaternion }, 0, 1)
    const hand = body.rig.position(`middle${hold.hand}`)
    carry(hold, hand, 1, position, quaternion)
    assert.ok(new Vector3(...hold.at).applyQuaternion(quaternion).add(position).distanceTo(hand) < 1e-6, name)
    if (name !== 'benihana') continue
    const front = sole('L').sub(position).applyQuaternion(quaternion.invert())
    assert.ok(Math.abs(front.x) < 0.06 && Math.abs(front.y) < 0.05 && front.z < -0.12 && front.z > -0.3, `her front foot is at ${front.toArray().map(v => Math.round(v * 1000))} mm on the board`)
  }
})

test('manuals roll on one pair of wheels, and never replace the first push', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5].map(round => balancing(round + 0.55, 0) > 0.9), [false, true, false, false, true, false])
  for (const round of [1, 4]) {
    const { position, quaternion } = stand(boardPush(round + 0.55, 0), pushing(round + 0.55, 0))
    const [front, back] = [-0.28, 0.28].map(z => new Vector3(0, -DECK_HEIGHT, z).applyQuaternion(quaternion).add(position).y)
    assert.ok(Math.abs(Math.min(front, back)) < 0.025, `the wheels are ${Math.round(Math.min(front, back) * 1000)} mm off the road`)
    assert.ok(Math.abs(front - back) > 0.1, 'all four wheels are down')
  }
})

test('in every grab a hand is on the board, and stays there while she moves on in it', () => {
  for (const { name, pose: grab, far = grab, trick, hold } of BOARD_GRABS) for (const shape of [grab, mix(grab, far, 0.5), far]) {
    const { position, quaternion } = stand(shape, 0, hold)
    const inverse = quaternion.clone().invert()
    const hands = SIDES.map(side => body.rig.position(`middle${side}`).clone().sub(position).applyQuaternion(inverse))
    const gaps = hands.map(hand => hand.distanceTo(new Vector3(Math.max(-DECK_WIDTH / 2, Math.min(DECK_WIDTH / 2, hand.x)), 0, Math.max(-0.4, Math.min(0.4, hand.z)))))
    if (trick === 'pike') {
      assert.ok(hands[0].x < 0 && hands[1].x > 0, `${name}: the hands must grip opposite edges`)
      for (const hand of hands) assert.ok(Math.hypot(Math.abs(hand.x) - DECK_WIDTH / 2, hand.y) < 0.04 && Math.abs(hand.z) < 0.4)
    }
    assert.ok(Math.min(...gaps) < 0.07, `${name}: the hands are ${gaps.map(gap => Math.round(gap * 1000))} mm from the board`)
  }
})

test('the 50-50 tap keeps the torso over the rail while the back hand grips the toe edge', () => {
  const { pose: peak, far } = BOARD_GRINDS.find(g => g.name === '50-50')!.tap
  for (const shape of [peak, mix(peak, far!, 0.5), far!]) {
    const { position, quaternion } = stand(shape, 0)
    const onBoard = (name: string) => body.rig.position(name).clone().sub(position).applyQuaternion(quaternion.clone().invert())
    const centre = onBoard('hips').lerp(onBoard('neck'), 0.5)
    assert.ok(Math.abs(centre.x) < DECK_WIDTH / 4 && Math.abs(centre.z) < DECK_LENGTH / 8)
    assert.ok(Math.abs(onBoard('head').x) < DECK_WIDTH / 2)
    const hand = onBoard('middleR')
    assert.ok(Math.hypot(hand.x - DECK_WIDTH / 2, hand.y) < 0.04 && Math.abs(hand.z) < 0.12)
  }
})

test('in a Japan air both knees point to the ground, the board is on edge behind her back, and the front hand is on its toe edge', () => {
  const air = BOARD_STYLES.air.find(({ name }) => name === 'japan air')!
  const japans = [air, BOARD_GRABS.find(({ trick }) => trick === 'flat')!, BOARD_STYLES.loop.find(({ name }) => name === 'japan flat spin')!, BOARD_ULTIMATES.find(({ name }) => name === 'Japan air')!]
  for (const { name, pose: shape, far, hold } of japans) for (const held of [shape, far ?? air.act!(0.64)]) {
    const { position, quaternion, front, back } = stand(held, 0, hold), { rig } = body, inverse = quaternion.clone().invert()
    for (const side of SIDES) assert.ok(rig.position(`shin${side}`).clone().sub(rig.position(`thigh${side}`)).normalize().y < -0.6, `${name}: knee ${side} does not point down`)
    const behind = position.clone().sub(rig.position('hips')).applyQuaternion(rig.turn('hips').clone().invert())
    assert.ok(behind.z > 0.25, `${name}: the board is ${behind.z.toFixed(2)} m behind her`)
    assert.ok(Math.abs(new Vector3(0, 1, 0).applyQuaternion(quaternion).y) < 0.4, `${name}: the board is not on edge`)
    for (const { x, y } of [front, back]) assert.ok(Math.abs(y) < 0.012 && Math.abs(x) < DECK_WIDTH / 4, `${name}: a sole is off the grip`)
    const hand = rig.position('middleL').clone().sub(position).applyQuaternion(inverse)
    assert.ok(Math.hypot(hand.x - DECK_WIDTH / 2, hand.y) < 0.04 && hand.z > -0.3 && hand.z < 0.1, `${name}: the hand is at ${hand.toArray().map(v => Math.round(v * 1000))} mm`)
  }
})

/** That both ankles and knees of her are where those of a human can be. */
function bendsLikeOne(name: string): void {
  for (const side of SIDES) {
    const { up, over, twist } = ankle(body.rig, side), [hip, knee, foot] = ['thigh', 'shin', 'foot'].map(joint => body.rig.position(`${joint}${side}`).clone())
    const bend = knee.clone().sub(hip).angleTo(foot.sub(knee)) * 180 / Math.PI, is = `${name}: foot ${side} is ${up.toFixed()}° up, ${over.toFixed()}° over and ${twist.toFixed()}° around, the knee bends ${bend.toFixed()}°`
    assert.ok(up < 50 && up > -70 && Math.abs(over) < 33 && Math.abs(twist) < 45 && bend < 155, is)
  }
}

test('no grab bends an ankle or a knee further than they go', () => {
  const grabs = [...BOARD_GRABS, ...BOARD_ULTIMATES, ...Object.values(BOARD_STYLES).flat()].filter(({ hold }) => hold)
  for (const { name, pose: shape, far = shape, hold } of grabs) {
    if (name === 'coffin') continue
    for (const held of [shape, mix(shape, far, 0.5), far]) {
      if (typeof hold === 'string') stand(held, 0, hold)
      else body.solve(held, 0, 0, { position: new Vector3(), quaternion: new Quaternion() }, 0, 1)
      bendsLikeOne(name)
    }
  }
})

test('above a turning board her feet hang from the legs as they can', () => {
  for (const { name, boardSpin } of [...BOARD_STYLES.air, ...BOARD_STYLES.wall, { name: 'big spin', boardSpin: BIG_SPIN }]) for (let t = 0.2; boardSpin && t < 0.82; t += 0.05) {
    body.solve(boardSpin.act(t), 0, 0, { position: new Vector3(), quaternion: new Quaternion() }, 0, 1)
    bendsLikeOne(`${name} at ${t.toFixed(2)}`)
  }
})

test('the foot that pushes goes on in line with its leg, and comes back onto the board without a snap', () => {
  const step = 1 / 60, last = new Quaternion()
  for (const round of [0, 2]) for (let t = 0; t < boardPushTime(round, 0); t += step) {
    const phase = round + t / boardPushTime(round, 0)
    stand(boardPush(phase, 0), pushing(phase, 0))
    bendsLikeOne(`push ${round} after ${t.toFixed(2)} s`)
    const foot = body.rig.turn('footR')
    if (t > 0) assert.ok(foot.angleTo(last) < 0.2, `push ${round}: the foot turns ${(foot.angleTo(last) * 180 / Math.PI).toFixed()}° in a picture after ${t.toFixed(2)} s`)
    last.copy(foot)
  }
})

test('standing low on the board she shares the bend between hips, knees and ankles', () => {
  const at = [0.15, 0.3, 0.45, 0.6, 0.7]
  const shapes: (readonly [string, readonly Pose[]])[] = [
    ['tuck', BOARD_APEX], ['later in the air', BOARD_APEX_FAR], ['landing', [BOARD_LAND]], ['crouch', [BOARD_CROUCH]], ['loop', [BOARD_LOOPING]], ['wall', [BOARD_RIDE_LEFT, BOARD_RIDE_LEFT_LOW, BOARD_RIDE_RIGHT, BOARD_RIDE_RIGHT_LOW]],
    ...BOARD_GRINDS.map(({ name, pose: shape }) => [name, [shape]] as const),
    ...[...BOARD_GRINDS.map(({ tap }) => tap), ...BOARD_STYLES.slide, ...BOARD_STYLES.wall].filter(({ hold, boardSpin }) => !hold && !boardSpin)
      .map(({ name, pose: shape, far = shape, act }) => [`${name} tapped`, at.map(t => act?.(t) ?? mix(shape, far, t))] as const),
  ]
  for (const [name, poses] of shapes) for (const held of poses) {
    stand(held, 0)
    bendsLikeOne(name)
  }
})

test('a hand touches down in the slides that lean on it', () => {
  for (const { name, pose: shape } of [BOARD_STYLES.wall[2], BOARD_STYLES.slide[0], BOARD_STYLES.slide[1]]) {
    stand(shape, 0)
    const height = Math.min(...(['L', 'R'] as const).map(side => body.rig.position(`middle${side}`).y))
    assert.ok(height > 0 && height < 0.06, `${name}: the hand is ${Math.round(height * 1000)} mm above the ground`)
  }
})

test('both feet stay on the board in every grind and grab', () => {
  for (const [name, shape, hold] of [...BOARD_GRINDS.flatMap(({ name, pose: shape, tap }): (readonly [string, Pose, Hold?])[] => [[name, shape], [name, tap.pose], [`${name} later`, tap.far ?? tap.pose]]), ...[...BOARD_GRABS, ...BOARD_STYLES.wall.filter(style => !style.boardSpin), ...BOARD_STYLES.slide.filter(style => !style.hold), ...BOARD_STYLES.loop].flatMap(({ name, pose: shape, far = shape, hold }) => [[name, shape, hold], [`${name} later`, far, hold]] as const)]) {
    const { front, back } = stand(shape, 0, hold)
    for (const { x, y, z } of [front, back]) assert.ok(Math.abs(y) < 0.012 && Math.abs(x) < DECK_WIDTH / 3 && Math.abs(z) > 0.14 && Math.abs(z) < 0.32, `${name}: a foot is at ${[x, y, z].map(v => Math.round(v * 1000))} mm on the board`)
  }
})

test('she is back on the board before the shortest jump with a tap in it ends', () => {
  const run = new Run(7)
  run.jump()
  let left = -1
  do {
    run.step()
    if (left < 0 && run.moment !== null && Math.abs(run.moment) < STEP) left = run.elapsed
  } while (!run.grounded)
  assert.ok(left > 0, 'a plain jump has no moment for a tap')
  const rest = run.elapsed - left
  assert.ok(flipTime(rest) < rest, `the flip takes ${flipTime(rest).toFixed(2)} s, and she lands after ${rest.toFixed(2)} s`)
})

test('both soles lie flat against the tilted deck, including on the steepest grinds', () => {
  for (const { name, pose, tap } of BOARD_GRINDS) for (const shape of [pose, tap.pose]) {
    const { quaternion } = stand(shape, 0)
    const up = new Vector3(0, 1, 0).applyQuaternion(quaternion)
    for (const side of ['L', 'R']) {
      const soleUp = new Vector3(0, 1, 0).applyQuaternion(body.rig.turn(`foot${side}`))
      assert.ok(soleUp.angleTo(up) < 0.01, `${name}: ${side} sole cuts across the deck`)
    }
  }
})

test('a skirt hangs free above a board that lies upside down under her in a darkslide', () => {
  const rig = skeleton('egirl'), body = new Body(rig), strands = new Strands(rig)
  const upright = { position: new Vector3(), quaternion: new Quaternion() }
  const over = { position: upright.position, quaternion: new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), Math.PI) }
  const hems = rig.names.filter(name => /^skirt\d+_4$/.test(name))
  const lowest = [upright, over].map(deck => {
    strands.reset()
    body.solve(BOARD_GRINDS.find(grind => grind.name === 'darkslide')!.pose, 0, 0, upright)
    for (let step = 0; step <= 60; step++) strands.update(step ? 1 / 60 : 0, new Quaternion(), new Vector3(), new Vector3(), deck)
    return Math.min(...hems.map(name => rig.position(name).y))
  })
  assert.ok(Math.abs(lowest[0] - lowest[1]) < 0.005, `the hem hangs at ${lowest[1]} m instead of ${lowest[0]} m`)
})

test('in a powerslide the skirt lies over her raised thighs and covers her seat', () => {
  const rig = skeleton('egirl'), rider = new Body(rig), cloth = new Strands(rig), facing = new Quaternion(), still = new Vector3()
  const deck = { position: new Vector3(), quaternion: new Quaternion() }, hems = rig.names.filter(name => /^skirt\d+_4$/.test(name))
  const ahead = (name: string) => rig.rest(name).z - rig.rest('hips').z
  for (let frame = 0; frame <= 60; frame++) {
    rider.solve(mix(BOARD_STANCE, BOARD_SLIDE, Math.min(1, frame / 10)), 0, 0, deck)
    cloth.update(frame ? 1 / 60 : 0, facing, still, still, deck)
    if (frame < 30) continue
    for (const hem of hems) {
      const over = rig.position(hem).y - rig.position('hips').y
      if (ahead(hem) < -0.1) assert.ok(over > -0.1, `${hem} hangs ${-over} m below her hips instead of lying on a thigh in picture ${frame}`)
      if (ahead(hem) > 0.1) assert.ok(over < 0, `${hem} flies up behind her in picture ${frame}`)
    }
  }
})

test('sleeves and hands clear the moving skirt all the way into and out of a grab', () => {
  const rig = skeleton('egirl'), rider = new Body(rig), cloth = new Strands(rig)
  const deck = { position: new Vector3(), quaternion: new Quaternion() }
  const wind = new Vector3(0, 0, 8), still = new Vector3(), facing = new Quaternion(), axis = new Vector3(1, 0, 0)
  const pleats = rig.names.filter(name => /^skirt\d+_[234]$/.test(name))
  const nearest = new Vector3(), line = new Line3()
  const segments = [['arm', 'fore', 0.06], ['fore', 'hand', 0.045], ['hand', 'middle', 0.05]] as const
  function check(name: string, shape: Pose, stance: Pose, grab?: Grab): void {
    const board = stance === BOARD_STANCE ? deck : undefined
    cloth.reset()
    for (let frame = 0; frame <= 30; frame++) {
      const pose = grab ? boardGrabShape(grab, frame / 30) : mix(stance, shape, Math.min(1, frame / 9, (30 - frame) / 9))
      rider.solve(pose, 0, 0, board)
      facing.setFromAxisAngle(axis, Math.PI * frame / 15)
      cloth.update(frame ? 1 / 60 : 0, facing, wind, still, board)
      for (const side of SIDES) for (const [start, end, radius] of segments) {
        line.set(rig.position(start + side), rig.position(end + side))
        for (const joint of pleats) {
          const point = rig.position(joint)
          line.closestPointToPoint(point, true, nearest)
          assert.ok(nearest.distanceToSquared(point) > radius * radius, `${name} frame ${frame}: ${joint} inside ${start}${side}`)
        }
      }
    }
  }
  for (const grab of BOARD_GRABS) if (['spin', 'pike', 'side', 'webster', 'twist'].includes(grab.trick)) check(grab.name, grab.pose, BOARD_STANCE, grab)
  for (const { name, tap } of BOARD_GRINDS) if (['50-50', '5-0', 'nosegrind'].includes(name)) check(name, tap.pose, BOARD_STANCE)
  for (const { name, pose } of STYLES.air) if (['backflip', 'cannonball', 'side flip'].includes(name)) check(name, pose, REACH)
})

test('the moving pleats stay outside the torso entering and leaving deep tucks', () => {
  const rig = skeleton('egirl'), rider = new Body(rig), cloth = new Strands(rig)
  const deck = { position: new Vector3(), quaternion: new Quaternion() }
  const wind = new Vector3(0, 0, 8), still = new Vector3(), facing = new Quaternion()
  const pleats = rig.names.filter(name => /^skirt\d+_[234]$/.test(name))
  const nose = BOARD_GRINDS.find(g => g.name === 'nosegrind')!.tap.pose
  const poses = [BOARD_SLIDE, nose, ...BOARD_STYLES.loop.map(style => style.pose)]
  for (const pose of poses) for (let frame = 0; frame <= 36; frame++) {
    rider.solve(mix(BOARD_STANCE, pose, Math.min(1, frame / 12, (36 - frame) / 12)), 0, 0, deck)
    facing.setFromAxisAngle(new Vector3(1, 0, 0), Math.PI * frame / 18)
    cloth.update(1 / 60, facing, wind, still, deck)
    const waist = rig.position('spine'), axis = rig.position('neck').clone().sub(waist)
    for (const joint of pleats) {
      const offset = rig.position(joint).clone().sub(waist)
      const t = offset.dot(axis) / axis.lengthSq()
      if (t < 0 || t > 1) continue
      assert.ok(offset.addScaledVector(axis, -t).length() > 0.075, `${joint} inside torso at frame ${frame}`)
    }
  }
})

test('a long dress lies on the board instead of hanging through it', () => {
  const dressed = new Body(skeleton('flamenco')), { rig } = dressed, cloth = new Strands(rig)
  for (const { name, pose: shape } of BOARD_STYLES.loop) {
    const position = new Vector3(), quaternion = new Quaternion()
    dressed.solve(shape, 0, 0, { position, quaternion })
    cloth.reset()
    for (let frame = 0; frame < 60; frame++) cloth.update(1 / 60, new Quaternion(), new Vector3(0, 0, 8), new Vector3(), { position, quaternion })
    for (const joint of rig.names.filter(joint => /^skirt\d+_[234]$/.test(joint))) {
      const { x, y, z } = rig.position(joint).clone().sub(position).applyQuaternion(quaternion.clone().invert())
      if (Math.abs(x) < DECK_WIDTH / 2 && Math.abs(z) < DECK_LENGTH / 2) assert.ok(y > 0, `${name}: ${joint} is ${Math.round(-y * 1000)} mm below the grip`)
    }
  }
})
