import assert from 'node:assert/strict'
import test from 'node:test'
import { Line3, Quaternion, Vector3 } from 'three'
import { Body } from '../src/motion.ts'
import { GRINDS } from '../src/clips.ts'
import { APEX, BOARD_GRINDS, LAND, mirror, mix, pose, REACH, stride, STYLES, TUCK } from '../src/moves.ts'
import { SIDES, sideSign } from '../src/rig.ts'
import { LegSupport } from '../src/skirt-fit.ts'
import { Strands } from '../src/strands.ts'
import { STUNTS } from '../src/stunts.ts'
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

test('folding the chest towards the knees lets the shins yield without moving the boots', () => {
  const rig = skeleton(), body = new Body(rig)
  const folded = pose({ hipY: 0.03, hipPitch: 41, spinePitch: 39, both: { footX: 0.1, footY: 0.56, footZ: -0.03, footPitch: 30, knee: 12 } })
  body.solve({ ...folded, spinePitch: -41 }, 0, 0)
  const boots = SIDES.map(side => ({ position: rig.position(`foot${side}`).clone(), turn: rig.turn(`foot${side}`).clone(), knee: rig.position(`shin${side}`).clone() }))
  body.solve(folded, 0, 0)
  const trunk = new Line3(rig.position('hips'), rig.position('neck'))
  for (const [i, side] of SIDES.entries()) {
    const knee = rig.position(`shin${side}`), ankle = rig.position(`foot${side}`)
    const gap = trunk.closestPointToPoint(knee, true, new Vector3()).distanceTo(knee)
    assert.ok(gap > 0.235, `${side} knee crowds the ribs at ${gap} m`)
    assert.ok(ankle.distanceTo(boots[i].position) < 0.001, `${side} ankle slides`)
    assert.ok(rig.turn(`foot${side}`).angleTo(boots[i].turn) < 0.001, `${side} boot rolls`)
    const give = knee.clone().sub(ankle).angleTo(boots[i].knee.sub(ankle)) * DEGREES
    assert.ok(give > 1 && give < 12, `${side} ankle yields ${give} degrees`)
  }
})

test('pleats stay outside the bent legs on a paused hold and through its release', () => {
  const rig = skeleton('egirl'), body = new Body(rig), strands = new Strands(rig)
  const facing = new Quaternion(), still = new Vector3(), closest = new Vector3()
  const deck = { position: new Vector3(), quaternion: new Quaternion() }
  const pleats = rig.names.filter(name => /^skirt\d+_[234]$/.test(name))
  const makio = GRINDS.find(g => g.name === 'makio')!
  const holds = [
    { name: makio.name, from: makio.shape(0), to: REACH, board: false },
    { name: 'backflip', from: TUCK, to: REACH, board: false },
    ...BOARD_GRINDS.filter(g => g.name === '50-50' || g.name === '5-0').map(g => ({ name: g.name, from: g.tap.pose, to: g.pose, board: true })),
  ]
  for (const { name, from, to, board } of holds) {
    strands.reset()
    for (let step = 0; step <= 24; step++) {
      body.solve(mix(from, to, step / 24), 0, 0, board ? deck : undefined)
      strands.update(step ? 1 / 60 : 0, facing, still, still, board ? deck : null)
      for (const side of SIDES) {
        const shin = new Line3(rig.position(`shin${side}`), rig.position(`foot${side}`))
        let gap = Infinity
        for (const joint of pleats) {
          const point = rig.position(joint)
          gap = Math.min(gap, shin.closestPointToPoint(point, true, closest).distanceTo(point))
        }
        assert.ok(gap > 0.045 && gap < 1, `${name} frame ${step}: pleat ${gap} m from ${side} shin`)
      }
    }
  }
})

test('a pleat crossing a returning shin folds toward the waist without sliding along the leg', () => {
  const rig = skeleton('flamenconight'), body = new Body(rig), support = new LegSupport()
  const lifts = [STYLES.air.find(s => s.name === 'scorpion')!, STYLES.rail.find(s => s.name === 'biellmann')!]
  for (const { name, pose } of lifts) for (const side of SIDES) {
    body.solve(side === 'L' ? pose : mirror(pose), 0, 0)
    const waist = rig.position('hips'), knee = rig.position(`shin${side}`), ankle = rig.position(`foot${side}`)
    const up = new Vector3(0, 1, 0).applyQuaternion(rig.turn('hips'))
    support.place(waist, up, rig.position(`thigh${side}`), knee, ankle)
    const { shin, across } = support
    const fold = new Vector3(shin.x, shin.y, shin.z)
    const centre = knee.clone().lerp(ankle, 0.3)
    assert.ok(shin.w > 0.9 && fold.dot(waist.clone().sub(centre)) > 0, `${name}: fold away from the ${side} skate`)
    // The two ends of a pleat straddle the shin. Both must land on the
    // same section of it, including on the first frame of a paused hold.
    for (const width of [-0.04, 0.04]) {
      const end = centre.clone().addScaledVector(fold, width)
      assert.ok(Math.abs(end.sub(knee).dot(across) - 0.3) < 0.001, `${name}: fold slipped along ${side} shin`)
    }
  }
})

test('a skirt slides off a raised thigh over several pictures instead of jumping within one', () => {
  const rig = skeleton('egirl'), body = new Body(rig), facing = new Quaternion(), still = new Vector3()
  const hems = rig.names.filter(name => /^skirt\d+_4$/.test(name)), waists = hems.map(name => name.replace(/4$/, '1'))
  // A picture lasts a sixtieth of a second, however often she is moved in between.
  for (const steps of [1, 2]) for (const { name, pose: shape } of STYLES.air) {
    const strands = new Strands(rig)
    let before: Vector3[] | null = null, pace: Vector3[] | null = null
    for (let frame = -20; frame < 26; frame++) {
      for (let step = 1; step <= steps; step++) {
        body.solve(mix(shape, LAND, Math.min(1, Math.max(0, (frame + step / steps) / 7))), 0, 0)
        strands.update(1 / 60 / steps, facing, still, still)
      }
      const back = rig.turn('hips').clone().invert()
      const now = hems.map((hem, i) => rig.position(hem).clone().sub(rig.position(waists[i])).applyQuaternion(back))
      const moved = before && now.map((place, i) => place.clone().sub(before![i]).multiplyScalar(60))
      if (moved && pace) for (const [i, way] of moved.entries()) {
        const jump = way.distanceTo(pace[i])
        assert.ok(jump < 15, `${hems[i]} changes its pace by ${jump.toFixed(0)} m/s in picture ${frame} after the ${name}`)
      }
      before = now
      pace = moved
    }
  }
})

test('after a reset cloth falls the same way, whatever she did before', () => {
  const rig = skeleton('egirl'), body = new Body(rig), strands = new Strands(rig), facing = new Quaternion(), still = new Vector3(), wind = new Vector3(0, 0, 8)
  const cloth = rig.names.filter(name => /^(skirt|hair)/.test(name))
  const fall = (to: typeof TUCK, frames: number, dt: number): Vector3[] => {
    strands.reset()
    for (let frame = 0; frame <= frames; frame++) {
      body.solve(mix(REACH, to, Math.min(1, frame / 9)), 0, 0)
      strands.update(frame ? dt : 0, facing, wind, still)
    }
    return cloth.map(name => rig.position(name).clone())
  }
  const alone = fall(TUCK, 20, 1 / 60)
  fall(LAND, 37, 1 / 143)
  for (const [i, place] of fall(TUCK, 20, 1 / 60).entries()) assert.ok(place.distanceTo(alone[i]) < 0.0005, `${cloth[i]} hangs ${(place.distanceTo(alone[i]) * 1000).toFixed(1)} mm elsewhere`)
})

test('a raised skate sweeps clear of the ribs on the way into a split or a one-foot grind', () => {
  const rig = skeleton(), body = new Body(rig)
  const entries = [
    { from: REACH, to: STYLES.air.find(s => s.name === 'toe touch')! },
    { from: GRINDS.find(g => g.name === 'low grind')!.shape(1), to: STYLES.rail.find(s => s.name === 'fishbrain')! },
  ]
  for (const { from, to } of entries) for (const side of SIDES) {
    for (let step = 0; step <= 50; step++) {
      const entry = mix(from, to.pose, step / 50)
      body.solve(side === 'L' ? entry : mirror(entry), 0, 0)
      const knee = rig.position(`shin${side}`)
      const trunk = new Line3(rig.position('hips'), rig.position('neck'))
      const gap = trunk.closestPointToPoint(knee, true, new Vector3()).distanceTo(knee)
      assert.ok(gap > 0.24, `${side} knee cuts through ${to.name} at ${step * 2}%`)
    }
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
    // Behind where her hips face, as some of these are turned to the side.
    const faces = style.pose.hipYaw * (side === 'L' ? 1 : -1) / DEGREES, behind = lastKnee.sub(rig.position(`thigh${side}`)).dot(new Vector3(Math.sin(faces), 0, Math.cos(faces)))
    assert.ok(behind > 0.1, `${style.name} knee must finish behind the hip, not ${behind.toFixed(2)} m`)
  }
})

test('no thigh spins around its own length on the way into the trick of a tap', () => {
  // A straight leg has two ways to bend its knee, and half a turn lies between them.
  const across = new Vector3()
  for (const [body, styles] of [[new Body(skeleton()), STYLES], [new Body(skeleton(), true), STUNTS]] as const) for (const { name, pose } of Object.values(styles).flat()) for (const base of [REACH, ...APEX]) {
    const last = { L: new Vector3(), R: new Vector3() }
    for (let step = 0; step <= 200; step++) {
      body.solve(mix(base, pose, step / 200), 0, 0)
      for (const side of SIDES) {
        across.set(1, 0, 0).applyQuaternion(body.rig.turn(`thigh${side}`))
        if (step) assert.ok(across.angleTo(last[side]) * DEGREES < 30, `${side} thigh turns ${(across.angleTo(last[side]) * DEGREES).toFixed(0)} degrees at once in the ${name}, ${step / 2}% into it`)
        last[side].copy(across)
      }
    }
  }
})

test('both hands are on the ankles in a toe touch', () => {
  const body = new Body(skeleton()), { rig } = body
  body.solve(STYLES.air.find(s => s.name === 'toe touch')!.pose, 0, 0)
  for (const side of SIDES) {
    const gap = new Line3(rig.position(`shin${side}`), rig.position(`foot${side}`)).closestPointToPoint(rig.position(`middle${side}`), true, new Vector3()).distanceTo(rig.position(`middle${side}`))
    assert.ok(gap < 0.075, `the ${side} palm is ${Math.round(gap * 1000)} mm from the middle of the leg`)
  }
})

test('the hand holds on to the skates for as long as she shows the method', () => {
  const body = new Body(skeleton()), { rig } = body, { act } = STYLES.air.find(s => s.name === 'method')!
  for (let t = 0.32; t <= 0.64; t += 0.02) {
    body.solve(act!(t), 0, 0)
    const heel = new Line3(rig.position('footR'), rig.position('shinR').clone().lerp(rig.position('footR'), 0.78)), palm = rig.position('middleR')
    const gap = heel.closestPointToPoint(palm, true, new Vector3()).distanceTo(palm)
    assert.ok(gap > 0.06 && gap < 0.09, `the palm is ${Math.round(gap * 1000)} mm from the middle of the boot at ${t.toFixed(2)}`)
  }
})

test('in the method her thighs do not go through each other', () => {
  const body = new Body(skeleton()), { rig } = body, { act } = STYLES.air.find(s => s.name === 'method')!, other = new Line3(), from = new Vector3(), at = new Vector3()
  const middle = (side: string, share: number) => rig.position(`thigh${side}`).clone().lerp(rig.position(`shin${side}`), share)
  for (let t = 0.09; t <= 0.9; t += 0.03) {
    body.solve(act!(t), 0, 0)
    other.set(middle('R', 0.35), middle('R', 1))
    for (let share = 0.35; share <= 1; share += 0.05) {
      const gap = other.closestPointToPoint(from.copy(middle('L', share)), true, at).distanceTo(from)
      assert.ok(gap > 0.1, `at ${t.toFixed(2)} the middles of her thighs are ${(gap * 1000).toFixed()} mm apart`)
    }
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
