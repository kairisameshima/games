import assert from 'node:assert/strict'
import test from 'node:test'
import { BufferAttribute, BufferGeometry, Quaternion, Vector3 } from 'three'
import { Body, standsOn } from '../src/motion.ts'
import { BOARD_CARVE_LEFT, BOARD_CARVE_RIGHT, BOARD_CROUCH, BOARD_GRIND, BOARD_LAND, BOARD_LOOPING, BOARD_RIDE_LEFT, BOARD_RIDE_RIGHT, BOARD_SLIDE, BOARD_STANCE, BOARD_TUCK, boardPush, pushing, type Pose } from '../src/moves.ts'
import { Run, STEP } from '../src/run.ts'
import { DECK_HEIGHT, DECK_WIDTH, flipOver, flipTime, plantedPose, pruneForBoard } from '../src/skateboard.ts'
import { skeleton } from './skeleton.ts'

const body = new Body(skeleton())

/** Where the board and both feet are in a shape. A foot is given on the board: beside its middle line, above its grip, and along it. */
function stand(shape: Pose, stepped: number): { position: Vector3; quaternion: Quaternion; front: Vector3; back: Vector3; backSole: Vector3 } {
  body.solve(shape, 0, 0)
  const front = standsOn(body.rig, 'L', new Vector3()), back = standsOn(body.rig, 'R', new Vector3())
  const position = new Vector3(), quaternion = new Quaternion()
  plantedPose(front, back, stepped, position, quaternion)
  const onBoard = (point: Vector3): Vector3 => point.clone().add(new Vector3(0, DECK_HEIGHT, 0)).sub(position).applyQuaternion(quaternion.clone().invert())
  return { position, quaternion, front: onBoard(front), back: onBoard(back), backSole: back }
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
  for (const drive of [0, 0.5, 1]) {
    let lowest = Infinity
    for (let phase = 0; phase < 1; phase += 0.004) {
      const { front, back, backSole, quaternion } = stand(boardPush(phase, drive), pushing(phase, drive)), when = `at ${phase.toFixed(2)}, drive ${drive}`
      assert.ok(Math.abs(front.y) < 0.01 && Math.abs(front.x) < DECK_WIDTH / 3, `the front foot leaves the board ${when}`)
      assert.ok(Math.abs(new Vector3(0, 0, 1).applyQuaternion(quaternion).x) < 0.12, `the board turns ${when}`)
      // Below the grip there is wood, so her foot has to be beside it.
      if (back.y < -0.012 && Math.abs(back.z) < 0.4) assert.ok(back.x > DECK_WIDTH / 2, `the back foot goes through the board ${when}`)
      assert.ok(backSole.y > -DECK_HEIGHT - 0.012, `the back foot goes into the road ${when}`)
      lowest = Math.min(lowest, backSole.y)
    }
    assert.ok(lowest < -DECK_HEIGHT + 0.015, `the back foot stays ${((lowest + DECK_HEIGHT) * 1000).toFixed(0)} mm above the road at drive ${drive}`)
  }
})

test('a flip turns the board once around its length or half around upright, clear of her soles, and ends where it began', () => {
  for (const [kind, axis, whole] of [['long', new Vector3(1, 0, 0), 2], ['flat', new Vector3(0, 0, 1), 1]] as const) {
    let turned = 0, last = 0
    for (let t = 0; t <= 1.0001; t += 0.02) {
      const position = new Vector3(), quaternion = new Quaternion()
      flipOver(kind, Math.min(1, t), position, quaternion)
      const spun = axis.clone().applyQuaternion(quaternion), angle = kind === 'long' ? Math.atan2(spun.y, spun.x) : Math.atan2(spun.x, spun.z)
      turned += Math.atan2(Math.sin(angle - last), Math.cos(angle - last))
      last = angle
      for (const x of [-1, 1]) for (const z of [-1, 1]) {
        const { y } = new Vector3(x * DECK_WIDTH / 2, 0, z * 0.25).applyQuaternion(quaternion).add(position)
        assert.ok(y < 0.02, `${kind}: an edge is ${(y * 1000).toFixed(0)} mm above her soles at ${t.toFixed(2)}`)
      }
      if (t === 0 || t >= 1) assert.ok(position.length() < 1e-6, `${kind}: the board is not below her feet at ${t}`)
    }
    assert.ok(Math.abs(turned - whole * Math.PI) < 1e-3, `${kind} turns ${(turned * 180 / Math.PI).toFixed(0)} degrees`)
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

test('drops the wheels and plates of a skate, keeping only what is above the sole', () => {
  // Two triangles: one entirely below the sole (a wheel), one that reaches above it (the boot).
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new BufferAttribute(new Float32Array([
    0, 0.02, 0, 0.02, 0.02, 0, 0, 0.05, 0, // below the sole
    0, 0.2, 0, 0.02, 0.2, 0, 0, 0.3, 0, // above the sole
  ]), 3))
  geometry.setIndex([0, 1, 2, 3, 4, 5])
  pruneForBoard(geometry)
  assert.deepEqual([...geometry.getIndex()!.array], [3, 4, 5])
})
