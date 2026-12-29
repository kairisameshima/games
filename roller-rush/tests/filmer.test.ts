import assert from 'node:assert/strict'
import test from 'node:test'
import { MathUtils, PerspectiveCamera, Vector3 } from 'three'
import { Filmer } from '../src/filmer.ts'
import { center } from '../src/path.ts'
import { type Hazard, HEIGHT, LANE_WIDTH, METER, PACE_STRETCH, seeded } from '../src/course.ts'
import { Run, STEP } from '../src/run.ts'

const SCREENS = [{ name: 'a wide', aspect: 16 / 9, portrait: 0 }, { name: 'an upright', aspect: 9 / 19.5, portrait: 1 }]
const STEPS_PER_FRAME = 2
const HEAD = 1.72
const SLIDING_HEAD = 1.17
/** On a wall she leans away from it by this angle. */
const RIDE_ANGLE = 64 * Math.PI / 180

/** Presses everything at random and never runs out of shields. Gets into far more odd places than a good player. */
function mash(run: Run, random: () => number): void {
  run.shield = true
  if (random() < 1.6 * STEP) run.steer(random() < 0.5 ? -1 : 1)
  if (random() < 1.2 * STEP) run.jump()
  if (random() < 0.8 * STEP) run.slide(true)
  if (random() < 4 * STEP) run.slide(false)
}

/** Whether a point is inside the solid part of a wall, a sign or a barrier. */
function holds(hazard: Hazard, { x, y, z }: Vector3): boolean {
  const height = y + hazard.y / HEIGHT
  if (Math.abs(-z - hazard.x / METER) > hazard.half / METER) return false
  if (Math.abs(x - center(-z) - hazard.lane * LANE_WIDTH) > hazard.span * LANE_WIDTH / 2) return false
  if (hazard.kind === 'wall') return height < 3.8
  if (hazard.kind === 'gate') return height > 1.4 && height < 2.5
  return height < (hazard.kind === 'stack' ? 1.15 : 0.92)
}

for (const { name, aspect, portrait } of SCREENS) for (const [view, low] of [['close', 0], ['low', 1]] as const) {
  test(`the ${view} camera keeps all of her in ${name} picture and never enters an obstacle`, () => {
    const lens = new PerspectiveCamera(60, aspect), point = new Vector3()
    for (let seed = 1; seed <= 12; seed++) {
      const run = new Run(seed), random = seeded(seed), filmer = new Filmer(false)
      // Every other run goes at a high pace all the time.
      const pace = seed % 2 ? 0 : 6
      for (let frame = 0; frame < 2400; frame++) {
        for (let i = 0; i < STEPS_PER_FRAME; i++) {
          run.course.cleanFrom = run.x - pace * PACE_STRETCH * METER
          mash(run, random)
          run.step()
        }
        const { eye, look, fov, roll } = filmer.film(run, aspect, portrait, low, 0.5, 0, STEPS_PER_FRAME * STEP)
        lens.position.copy(eye)
        lens.lookAt(look)
        lens.rotateZ(roll)
        lens.fov = fov
        lens.updateProjectionMatrix()
        lens.updateMatrixWorld()
        // The chase camera watches a loop from outside instead.
        if (run.loop) continue
        const s = run.x / METER, skates = -run.y / HEIGHT
        for (const length of [0, MathUtils.lerp(HEAD, SLIDING_HEAD, run.crouch)]) {
          const lying = RIDE_ANGLE * run.tilt
          point.set(center(s) + run.lane * LANE_WIDTH - Math.sign(run.lane) * length * Math.sin(lying), skates + length * Math.cos(lying), -s).project(lens)
          assert.ok(Math.abs(point.x) < 1 && Math.abs(point.y) < 1, `seed ${seed}, frame ${frame}: she is cut off`)
        }
        const obstacle = run.course.hazards.find(hazard => !run.smashed.includes(hazard) && holds(hazard, eye))
        assert.equal(obstacle, undefined, `seed ${seed}, frame ${frame}: the lens is in a ${obstacle?.kind}`)
      }
    }
  })
}
