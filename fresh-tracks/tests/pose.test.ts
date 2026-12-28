import assert from "node:assert/strict";
import { test } from "node:test";
import { Vector3, type Object3D } from "three";
import { Acting } from "../src/render/gestures.ts";
import { jointList, type RiderBody } from "../src/render/riderBody.ts";
import { RiderPose, type RideFrame } from "../src/render/riderPose.ts";
import { createSol } from "../src/render/solBody.ts";
import { RIDER, type RiderInput } from "../src/sim/rider.ts";
import { createRandom } from "../src/sim/rng.ts";
import { World, type WorldEvent } from "../src/sim/world.ts";

const FRAME = 1 / 60;
const PHYSICS_STEPS = 4;
const DECK = 0.03;
/** The fastest honest swing, at the start of a fall, moves an elbow about 14 cm in a frame. */
const FASTEST_ELBOW = 0.17;

interface Snapshot {
  pose: RiderPose;
  frame: RideFrame;
  seconds: number;
}

/** Rides blind down the hill with every control used at random, posing the body once a frame. */
function rideWildly(seed: number, seconds: number, body: RiderBody, look: (now: Snapshot) => void): void {
  const world = new World(seed);
  const random = createRandom(seed);
  const pose = new RiderPose(body);
  const acting = new Acting();
  const input: RiderInput = { steer: 0, tuck: false, brake: 0, jump: false };
  const events: WorldEvent[] = [];
  const gradient = { x: 0, z: 0 };
  let untilChange = 0;
  let falling = false;
  for (let elapsed = 0; elapsed < seconds; elapsed += FRAME) {
    untilChange -= FRAME;
    if (untilChange <= 0) {
      untilChange = 0.15 + random() * 0.9;
      Object.assign(input, { steer: random() < 0.3 ? 0 : random() * 2 - 1, tuck: random() < 0.25, brake: random() < 0.15 ? 1 : 0, jump: random() < 0.35 });
    }
    events.length = 0;
    for (let step = 0; step < PHYSICS_STEPS; step++) world.step(input, FRAME / PHYSICS_STEPS, events);
    for (const event of events) acting.react(event);
    const { rider, terrain } = world;
    const frame: RideFrame = {
      rider,
      gradient: terrain.gradient(rider.x, rider.z, gradient),
      clearance: rider.y - terrain.height(rider.x, rider.z),
      falling: rider.wipeoutSeconds > 0,
      progress: 1 - rider.wipeoutSeconds / RIDER.wipeoutSeconds,
      title: false,
      eye: new Vector3(rider.x, rider.y + 2, rider.z - 4),
    };
    if (frame.falling && !falling) pose.startTumble(new Vector3(1, 0, 0), 14);
    falling = frame.falling;
    acting.update(falling || rider.airborne ? 0 : 1, null, FRAME);
    pose.update(frame, acting, FRAME);
    look({ pose, frame, seconds: elapsed });
  }
}

function endOf(limb: Object3D, length: number): Vector3 {
  return new Vector3(0, length, 0).applyQuaternion(limb.quaternion).add(limb.position);
}

test("the boots never leave the bindings, however the rider is thrown about", () => {
  for (const seed of [1, 2, 3]) {
    const body = createSol();
    const { build, joints } = body;
    rideWildly(seed, 60, body, ({ seconds }) => {
      for (const joint of jointList(joints)) assert.ok(joint.position.toArray().concat(joint.quaternion.toArray()).every(Number.isFinite), `a joint has no place at ${seconds.toFixed(2)} s`);
      joints.shins.forEach((shin, index) => {
        const ankle = new Vector3(-build.heel, DECK + build.ankle, (index === 0 ? 1 : -1) * build.stance);
        const gap = endOf(shin, build.shin).distanceTo(ankle);
        assert.ok(gap < 0.004, `seed ${seed}: a foot is ${(gap * 100).toFixed(1)} cm from its binding at ${seconds.toFixed(2)} s`);
      });
    });
  }
});

test("elbows swing from pose to pose and never snap across", () => {
  for (const seed of [4, 5, 6]) {
    const body = createSol();
    const { chest, forearms } = body.joints;
    const before = [new Vector3(), new Vector3()];
    rideWildly(seed, 60, body, ({ seconds }) => {
      forearms.forEach((forearm, index) => {
        const elbow = forearm.position.clone().sub(chest.position).applyQuaternion(chest.quaternion.clone().invert());
        const step = elbow.distanceTo(before[index]);
        before[index].copy(elbow);
        assert.ok(seconds === 0 || step < FASTEST_ELBOW, `seed ${seed}: an elbow jumped ${(step * 100).toFixed(0)} cm in one frame at ${seconds.toFixed(2)} s`);
      });
    });
  }
});
