import assert from 'node:assert/strict'
import test from 'node:test'
import { Quaternion, Vector3 } from 'three'
import { Body } from '../src/motion.ts'
import { GRINDS } from '../src/clips.ts'
import { APEX, mirror, mix, pose, REACH, stride, STYLES } from '../src/moves.ts'
import { SIDES, sideSign } from '../src/rig.ts'
import { Strands } from '../src/strands.ts'
import { skeleton } from './skeleton.ts'

const WHEEL_RADIUS = 0.031
const AXLE_HALF_WIDTH = 0.0475
/** Her feet point outwards at rest, and the boots with them. */
const TOE_OUT = Math.atan2(0.029, 0.108)
const DEGREES = 180 / Math.PI

test('the boots lean with the shins through the whole stride, and the lowest wheel stays where it belongs', () => {
  const body = new Body(skeleton()), { rig } = body, axis = new Vector3(0, 1, 0)
  for (const drive of [0, 1]) {
    for (const lean of [-21, 0, 21]) {
      for (let phase = 0; phase < 1; phase += 0.02) {
        const pose = stride(phase, drive)
        body.solve(pose, lean, 0)
        for (const side of SIDES) {
          const when = `${side} at ${phase.toFixed(2)}, lean ${lean}, drive ${drive}`
          const out = new Quaternion().setFromAxisAngle(axis, -sideSign(side) * TOE_OUT)
          const shin = rig.position(`shin${side}`).clone().sub(rig.position(`foot${side}`)).normalize()
          const inBoot = shin.applyQuaternion(rig.turn(`foot${side}`).clone().multiply(out).invert())
          const kink = Math.abs(Math.asin(inBoot.x)) * DEGREES
          assert.ok(kink < 12, `the shin leaves the boot at ${kink.toFixed(0)} degrees: ${when}`)
          const lowest = Math.min(...['wheelF', 'wheelB'].map(wheel => {
            const slant = Math.abs(new Vector3(1, 0, 0).applyQuaternion(out).applyQuaternion(rig.turn(wheel + side)).y)
            return rig.position(wheel + side).y - slant * AXLE_HALF_WIDTH - WHEEL_RADIUS * Math.sqrt(1 - slant ** 2)
          }))
          assert.ok(Math.abs(lowest - pose[`footY${side}`]) < 0.004, `the lowest wheel is ${((lowest - pose[`footY${side}`]) * 1000).toFixed(0)} mm off: ${when}`)
        }
      }
    }
  }
})

test('a boot that points sideways stays where it is when it starts to tilt', () => {
  const body = new Body(skeleton())
  for (const footYaw of [0, 40, 115]) {
    const [flat, tilted] = [0, 0.01].map(footPitch => {
      body.solve(pose({ hipY: -0.3, both: { footX: 0.12, footYaw, footPitch } }), 0, 0)
      return SIDES.map(side => body.ankles[side].clone())
    })
    for (const [i, side] of SIDES.entries()) assert.ok(flat[i].distanceTo(tilted[i]) < 0.001, `${side} jumps ${(flat[i].distanceTo(tilted[i]) * 1000).toFixed(0)} mm at ${footYaw} degrees`)
  }
})

test('lifting either skate behind the head carries the knee and hip support around without flipping', () => {
  const rig = skeleton('egirl'), body = new Body(rig), strands = new Strands(rig)
  const facing = new Quaternion(), still = new Vector3()
  const lifts = [
    { style: STYLES.air.find(s => s.name === 'scorpion')!, bases: [REACH, ...APEX] },
    { style: STYLES.rail.find(s => s.name === 'biellmann')!, bases: GRINDS.map(grind => grind.shape(1)) },
  ]
  for (const { style, bases } of lifts) for (const base of bases) for (const side of SIDES) {
    const lastKnee = new Vector3(), lastTurn = new Quaternion()
    for (let step = 0; step <= 100; step++) {
      const entry = mix(base, style.pose, step / 100)
      body.solve(side === 'L' ? entry : mirror(entry), 0, 0)
      strands.update(0, facing, still, still)
      const knee = rig.position(`shin${side}`), turn = rig.turn(`brief${side}`)
      if (step) {
        const when = `${side} skate entering ${style.name} at ${step}%`
        assert.ok(knee.distanceTo(lastKnee) < 0.10, `knee jumps: ${when}`)
        assert.ok(turn.angleTo(lastTurn) * DEGREES < 12, `support flips: ${when}`)
      }
      lastKnee.copy(knee)
      lastTurn.copy(turn)
    }
    assert.ok(lastKnee.z > rig.position(`thigh${side}`).z + 0.2, `${style.name} knee must finish behind the hip`)
  }
})

test('both skates stay on the middle of the rail in every grind', () => {
  // The rail runs through the origin, 1.2 rad to her left.
  const body = new Body(skeleton()), { rig } = body, across = new Vector3(Math.cos(1.2), 0, -Math.sin(1.2))
  for (const { name, shape } of GRINDS) {
    for (let time = 0; time < 5; time += 0.07) {
      body.solve(shape(time), 0, 0)
      assert.ok(Math.min(...SIDES.map(side => body.clearance[side])) < 0.03, `${name} floats above the rail`)
      for (const side of SIDES) {
        // A leg that she holds up or beside the rail touches nothing.
        if (body.clearance[side] > 0.05) continue
        const off = Math.abs(rig.position(`wheelF${side}`).clone().lerp(rig.position(`wheelB${side}`), 0.5).dot(across))
        assert.ok(off < 0.02, `${side} is ${(off * 1000).toFixed(0)} mm off the rail in the ${name} at ${time.toFixed(2)} s`)
      }
    }
  }
})
