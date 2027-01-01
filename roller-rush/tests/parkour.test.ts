import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import * as T from 'three'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { Chain } from '../src/chain.ts'
import { HEIGHT, LANE_WIDTH, PUSH } from '../src/course.ts'
import { BALL } from '../src/feet.ts'
import { gripAt, holdAt, measure, type Grip } from '../src/grip.ts'
import { Body } from '../src/motion.ts'
import { BOARD_GRINDS, PENCIL, STYLES, TWIRL } from '../src/moves.ts'
import { SIDES } from '../src/rig.ts'
import { VENUES } from '../src/route.ts'
import { ROUTINES } from '../src/routines.ts'
import { Run } from '../src/run.ts'
import { ABOVE_HOLD, halfway, Runner } from '../src/runner.ts'
import { DECK_HEIGHT } from '../src/skateboard.ts'
import { cadence, contact, sprint, trail } from '../src/sprint.ts'
import { MARVELS, STUNTS } from '../src/stunts.ts'
import { fitting, HIGHEST, VAULTS, vaultShape } from '../src/vaults.ts'
import { ankle, skeleton } from './skeleton.ts'

const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)

/** What stands in her way in every place and is low enough to jump over, as the game measures it. */
async function obstacles(): Promise<Map<string, Grip>> {
  const found = new Map<string, Grip>()
  for (const file of ['track', ...VENUES.map(venue => `gadgets_${venue}`)]) {
    const bytes = readFileSync(new URL(`../src/assets/${file}.glb`, import.meta.url))
    const { scene } = await loader.parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '')
    for (const node of scene.children) {
      if (!/(^|_)(barrier_([a-z]|wide)|mover)$/.test(node.name)) continue
      // Where a model lies on the sheet of its artist means nothing.
      node.position.set(0, 0, 0)
      node.updateMatrixWorld(true)
      const parts: T.BufferGeometry[] = []
      node.traverse(part => { if (part instanceof T.Mesh) parts.push(part.geometry.clone().applyMatrix4(part.matrixWorld)) })
      const relief = measure(parts)
      for (const lane of node.name.endsWith('wide') ? [-1, 0, 1] : [0]) found.set(`${node.name} in lane ${lane}`, gripAt(relief, lane * LANE_WIDTH))
    }
  }
  return found
}

test('her hands find a hold on everything that is in her way in every place, unless it is too high for that', async () => {
  const all = await obstacles(), used = new Set<string>()
  assert.ok(all.size >= VENUES.length * 4, `only ${[...all.keys()]}`)
  for (const [name, grip] of all) {
    const able = fitting(grip, 0.4, 0.4)
    if (grip.crest > HIGHEST) {
      assert.deepEqual(able, [], `${name} would hit her`)
      continue
    }
    assert.ok(able.length, `nothing leads over ${name}`)
    for (const { name: vault, hands } of able) {
      used.add(vault)
      for (const side of SIDES) for (const mirrored of [1, -1]) {
        if (hands[side] === undefined) continue
        const hold = holdAt(grip, mirrored * hands[side])
        assert.ok(hold.y > 0.5 && hold.y < 1.1, `${vault} over ${name}: the hold is ${hold.y.toFixed(2)} m high`)
      }
    }
  }
  assert.deepEqual([...used].sort(), VAULTS.map(({ name }) => name).sort(), 'and every vault has something that it is good for')
  assert.equal(fitting([...all.values()][0], 0.05, 0.05).length, 0, 'a hop that is over at once is too short for any')
})

test('with her hands or a foot on it, nothing of her is inside of what she vaults', () => {
  const body = new Body(skeleton(), true), at = new T.Vector3()
  for (const vault of VAULTS) {
    body.solve(vault.over, 0, 0)
    const steps = !Object.keys(vault.hands).length, { y, z } = halfway(new T.Vector3().copy(body.rig.position(steps ? 'footR' : 'armL')), vault), top = steps ? 0 : y - ABOVE_HOLD
    if (steps) assert.equal(vault.over.footYR, 0, `${vault.name}: the foot is not on it`)
    for (const [joint, radius] of [['hips', 0.1], ['spine', 0.09], ['shinL', 0.05], ['shinR', 0.05], ['footL', 0.05], ['footR', 0.05]] as const) {
      halfway(at.copy(body.rig.position(joint)), vault)
      // Legs to both sides of something narrow may hang down, and so may whatever has passed it or is yet to come.
      if (Math.abs(at.z - z) > 0.3 || Math.abs(at.x) > (vault.needs.to ?? Infinity) / 2) continue
      const free = at.y - radius - top
      assert.ok(free > -0.02, `${vault.name}: ${joint} is ${(-free * 100).toFixed(0)} cm inside of it`)
    }
  }
})

test('the lunge keeps the palm planted through a turn, from a stride or a shortened roll', () => {
  const dt = 1 / 60, ground = new T.Vector3(), into = new T.Matrix4()
  for (const cut of [false, true]) {
    const run = new Run(7), runner = new Runner(), chain = new Chain()
    const rig = skeleton('vespers'), body = new Body(rig, true)
    // The second slide rolls. Ask for the third while she is turning over, or after she is running again.
    for (const crouch of [1, 0, 1, 0]) {
      run.crouch = crouch
      runner.update(run, dt, 10, 0, body, chain)
    }
    for (let frame = 0; frame < (cut ? 8 : 36); frame++) runner.update(run, dt, 10, 0, body, chain)
    assert.equal(runner.rolls, cut)
    run.crouch = 1
    let planted: T.Vector3 | undefined
    for (let frame = 0; frame < 32; frame++) {
      runner.update(run, dt, 10, 0, body, chain)
      if (runner.rolls) continue
      const pose = runner.ground(run, 10, 0, frame * dt)
      body.solve(pose, 14 * Math.sin(frame / 4), 0)
      runner.hold(run, pose, body, ground, into)
      const palm = rig.position('middleL')
      assert.ok(palm.y > 0.02 && palm.y < 0.04, `knuckles ${Math.round(palm.y * 1000)} mm above the track`)
      planted ??= palm.clone()
      assert.ok(planted.distanceTo(palm) < 0.001, 'the loaded palm slides under her')
      assert.ok(rig.position('middleR').y > 0.65, 'the free hand drops')
    }
    assert.ok(planted)
  }
})

test('her knees clear both sleeves in a tucked roll', () => {
  const body = new Body(skeleton(), true), { rig } = body
  const arm = new T.Line3(), nearest = new T.Vector3()
  // Clearance from the knee centre to the bone includes the thickness of both limbs.
  const sleeveClearance = 0.12
  body.solve(BALL, 0, 0)
  for (const side of SIDES) {
    const knee = rig.position(`shin${side}`), elbow = rig.position(`fore${side}`)
    for (const end of [rig.position(`arm${side}`), rig.position(`hand${side}`)]) {
      arm.set(elbow, end).closestPointToPoint(knee, true, nearest)
      assert.ok(knee.distanceTo(nearest) >= sleeveClearance, `${side} knee is inside the sleeve`)
    }
  }
})

test('jumping out of a roll opens both arms without a one-frame hitch', () => {
  const body = new Body(skeleton(), true), dt = 1 / 60
  const wrists = { L: new T.Vector3(), R: new T.Vector3() }
  for (const frame of [1, 10, 15, 23, 29]) {
    const run = new Run(7), runner = new Runner(), chain = new Chain()
    run.grounded = false
    run.y = -3.6 * HEIGHT
    runner.update(run, dt, 10, 1, body, chain)
    run.grounded = true
    run.y = 0
    for (let i = 0; i < frame; i++) runner.update(run, dt, 10, 0, body, chain)
    assert.ok(runner.rolls)
    run.jump()
    for (let i = 0; i < 12; i++) {
      run.step()
      run.step()
      const left = 2 * PUSH / run.gravity - run.airborne
      runner.update(run, dt, 10, left, body, chain)
      body.solve(runner.air(run, left, run.elapsed), 0, 0)
      for (const side of SIDES) {
        const wrist = body.rig.position(`hand${side}`)
        // In her own space, so the somersault itself does not count as a swing.
        if (i > 0) assert.ok(wrists[side].distanceTo(wrist) < 0.36, `${side} wrist jumps on frame ${i} after leaving the roll at ${frame}`)
        wrists[side].copy(wrist)
      }
    }
    assert.ok(body.rig.position('hips').y > 0.9, `still tucked after leaving the roll at ${frame}`)
  }
})

test('a foot that is on the ground stays where it is, at any speed', () => {
  const body = new Body(skeleton(), true), { rig } = body, high = rig.rest('footL').y - DECK_HEIGHT, ball = new T.Vector3()
  for (const speed of [6, 10, 17, 25, 36]) {
    const held = contact(speed), seconds = 2 / cadence(speed), places: number[] = []
    // From when the whole sole is down to when only the toes are left.
    for (let share = 0.25; share < 0.95; share += 0.05) {
      const phase = share * held
      body.solve(sprint(phase, speed, 1), 0, 0)
      ball.set(0, -high, -0.133).applyQuaternion(rig.turn('footR')).add(body.ankles.R)
      assert.ok(Math.abs(ball.y) < 0.03, `${(ball.y * 100).toFixed(1)} cm above the ground at ${speed} m/s`)
      places.push(ball.z - phase * seconds * speed)
    }
    assert.ok(Math.max(...places) - Math.min(...places) < 0.03, `it slides ${((Math.max(...places) - Math.min(...places)) * 100).toFixed(1)} cm at ${speed} m/s`)
  }
})

test('running, her knees stay inside her shoulders, her legs move like those of a sprinter, and head and torso do not rock', () => {
  const body = new Body(skeleton(), true), { rig } = body, high = 180 / Math.PI, across = new T.Vector3()
  for (const speed of [5, 11, 17, 26, 45]) {
    let lifted = -180, pushed = 180, folded = 0
    for (let phase = 0; phase < 1; phase += 1 / 120) {
      body.solve(trail(sprint(phase, speed, 1), speed, 0), 0, 0)
      const middle = rig.position('hips').x, shoulders = Math.abs(rig.position('armR').x - rig.position('armL').x) / 2
      const [hip, knee, ankle] = ['thighR', 'shinR', 'footR'].map(joint => rig.position(joint).clone()), at = `at ${speed} m/s, ${phase.toFixed(2)} of the stride`
      assert.ok(Math.abs(knee.x - middle) < shoulders + 0.01, `her knee is ${((Math.abs(knee.x - middle) - shoulders) * 100).toFixed(0)} cm outside of her shoulders ${at}`)
      for (const [joint, most] of [['chest', 6], ['head', 3]] as const) {
        const tilt = Math.abs(Math.asin(across.set(1, 0, 0).applyQuaternion(rig.turn(joint)).y)) * high
        assert.ok(tilt < most, `her ${joint} tilts ${tilt.toFixed(0)} degrees to the side ${at}`)
      }
      const thigh = Math.atan2(hip.z - knee.z, hip.y - knee.y) * high, shin = Math.atan2(knee.z - ankle.z, knee.y - ankle.y) * high
      lifted = Math.max(lifted, thigh)
      pushed = Math.min(pushed, thigh)
      folded = Math.max(folded, thigh - shin)
    }
    assert.ok(lifted > 60 && lifted < 90, `her thigh lifts to ${lifted.toFixed(0)} degrees at ${speed} m/s`)
    assert.ok(pushed < -20 && pushed > -40, `her thigh goes back to ${pushed.toFixed(0)} degrees at ${speed} m/s`)
    assert.ok(folded > 110 && folded < 145, `her knee folds to ${folded.toFixed(0)} degrees at ${speed} m/s`)
  }
})

test('between two figures in the air she comes down once, on her feet or on her hands', () => {
  for (const [place, routines] of Object.entries(ROUTINES.parkour)) for (const { links } of routines) {
    if (!links[0].figure.air) continue
    for (const beat of [0.7, 1.1, 1.7]) {
      const chain = new Chain()
      let lowest = Infinity, upright = 1, touches = 0, touching = false
      for (let i = 0; i < links.length * 2; i++) {
        chain.hit(beat, 9, 1, true, () => ({ links, out: links[0].by, round: true }))
        lowest = Infinity
        touches = 0
        for (let left = beat; left > 1 / 240; left -= 1 / 120) {
          chain.update(1 / 120, left - 1 / 120)
          if (chain.touching > 0.5 && !touching) touches++
          touching = chain.touching > 0.5
          if (chain.lift >= lowest) continue
          lowest = chain.lift
          upright = Math.abs(Math.cos(chain.turns.flip * Math.PI * 2))
        }
        const when = `${place}, ${chain.passage!.name}, ${beat} s`
        assert.ok(lowest < 0.05, `${when}: she stays ${lowest.toFixed(2)} m above the ground`)
        assert.ok(upright > 0.85, `${when}: she lies in the air when she should come down`)
        assert.equal(touches, 1, when)
      }
    }
  }
})

test('in a kick and over a thing the foot goes on in line with the leg, no further turned than an ankle can', () => {
  const body = new Body(skeleton(), true), at = [0.15, 0.3, 0.45, 0.6, 0.7]
  const shapes = [
    ...[...Object.values(STUNTS).flat(), ...MARVELS].map(({ name, pose, act }) => [name, at.map(t => act?.(t) ?? pose)] as const),
    ...VAULTS.map(vault => [vault.name, [...at, 0.9].map(t => vaultShape(vault, Math.min(1, 2 * t), Math.max(0, 2 * t - 1), 1))] as const),
  ]
  for (const [name, poses] of shapes) for (const pose of poses) {
    body.solve(pose, 0, 0)
    for (const side of SIDES) {
      const { up, over, twist } = ankle(body.rig, side), is = `${name}: foot ${side} is ${up.toFixed()}° up, ${over.toFixed()}° over and ${twist.toFixed()}° around`
      assert.ok(up < 52 && up > -72, is)
      assert.ok(over < 37 && over > -37, is)
      assert.ok(Math.abs(twist) < 48, is)
    }
  }
})

test('the fists stay clear of the kicking leg', () => {
  const body = new Body(skeleton(), true), leg = new T.Line3()
  for (const { name, act } of STUNTS.air.filter(({ name }) => name.endsWith('kick'))) for (let t = 0; t <= 1; t += 0.03) {
    body.solve(act!(t), 0, 0)
    for (const hand of ['handL', 'handR', 'middleL', 'middleR']) {
      const at = body.rig.position(hand), gap = Math.min(...[['thighR', 'shinR'], ['shinR', 'footR']].map(([from, to]) => leg.set(body.rig.position(from), body.rig.position(to)).closestPointToPoint(at, true, new T.Vector3()).distanceTo(at)))
      assert.ok(gap > 0.09, `${name} at ${t.toFixed(2)}: ${hand} is ${Math.round(gap * 1000)} mm from the middle of the leg`)
    }
  }
})

test('down on one foot for the leg sweep, the knee that carries her does not fold past what a knee can', () => {
  const body = new Body(skeleton(), true), { rig } = body, sweep = STUNTS.slide.find(({ name }) => name === 'leg sweep')!
  for (let t = 0; t <= 1; t += 0.03) {
    body.solve(sweep.act!(t), 0, 0)
    const [hip, knee, foot] = ['thighL', 'shinL', 'footL'].map(joint => rig.position(joint).clone()), bend = knee.clone().sub(hip).angleTo(foot.sub(knee)) * 180 / Math.PI
    assert.ok(bend < 150, `at ${t.toFixed(2)} the knee bends ${bend.toFixed()}°`)
  }
})

test('crossed arms are in front of her chest and not in each other', () => {
  const body = new Body(skeleton()), { rig } = body, along = new T.Line3(), from = new T.Vector3(), at = new T.Vector3()
  const coffin = STYLES.slide.find(({ name }) => name === 'coffin')!.pose, darkslide = BOARD_GRINDS.find(({ name }) => name === 'darkslide')!.tap.pose
  for (const [name, shape] of Object.entries({ PENCIL, TWIRL, coffin, darkslide })) {
    body.solve(shape, 0, 0)
    const upright = rig.turn('chest').clone().invert()
    for (const side of SIDES) assert.ok(from.copy(rig.position(`hand${side}`)).sub(rig.position('chest')).applyQuaternion(upright).z < -0.18, `${name}: wrist ${side} is only ${(-from.z * 1000).toFixed()} mm in front of her chest`)
    let gap = 1
    for (let i = 0; i <= 10; i++) {
      from.lerpVectors(rig.position('foreL'), rig.position('handL'), i / 10)
      gap = Math.min(gap, along.set(rig.position('foreR'), rig.position('handR')).closestPointToPoint(from, true, at).distanceTo(from))
    }
    assert.ok(gap > 0.055, `${name}: her forearms are ${(gap * 1000).toFixed()} mm apart`)
  }
})
