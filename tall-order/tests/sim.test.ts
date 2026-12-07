import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BASE_STACK_CAPACITY,
  COUNTERS,
  PADS,
  SOURCES,
  TICK_SECONDS,
  UNLOCKS,
  WORKER_CAPACITY,
  type ItemKind,
  type Point,
  type UnlockId,
} from "../src/sim/layout.ts";
import { parseSave, restoreWorld, snapshotWorld } from "../src/sim/save.ts";
import { applyUnlock, createWorld, stepWorld, type World } from "../src/sim/world.ts";

const STAND_STILL: Point = { x: 0, z: 0 };
const SEED = 1;

function run(world: World, seconds: number): void {
  for (let elapsed = 0; elapsed < seconds; elapsed += TICK_SECONDS) stepWorld(world, TICK_SECONDS, STAND_STILL);
}

function standAt(world: World, spot: Readonly<Point>): void {
  world.player.position.x = spot.x;
  world.player.position.z = spot.z;
}

function addItems(world: World, target: number[], kinds: readonly ItemKind[]): void {
  for (const kind of kinds) {
    const id = world.nextId++;
    world.items.set(id, { id, kind });
    target.push(id);
  }
}

function kindsOf(world: World, ids: readonly number[]): (ItemKind | undefined)[] {
  return ids.map((id) => world.items.get(id)?.kind);
}

/** Marks unlocks as bought and applies their effects, as paying for them would. */
function grant(world: World, ids: readonly UnlockId[]): void {
  for (const id of ids) {
    world.unlockPaid[id] = UNLOCKS[id].cost;
    applyUnlock(world, UNLOCKS[id]);
  }
}

test("harvesting stops when the stack is full", () => {
  const world = createWorld(SEED);
  addItems(world, world.stack, Array<ItemKind>(BASE_STACK_CAPACITY - 1).fill("flour"));
  standAt(world, SOURCES["field-1"].center);

  run(world, 1);

  assert.equal(world.stack.length, BASE_STACK_CAPACITY);
  assert.equal(world.items.get(world.stack[BASE_STACK_CAPACITY - 1])?.kind, "wheat");
  assert.equal(world.producers.filter((producer) => producer.growth < 1).length, 1);
});

test("a deposit pad takes only its kind and leaves the rest of the stack in order", () => {
  const world = createWorld(SEED);
  addItems(world, world.stack, ["wheat", "flour", "wheat", "bread"]);
  standAt(world, PADS["oven-in"].rect);

  run(world, 0.5);

  assert.deepEqual(kindsOf(world, world.stack), ["wheat", "wheat", "bread"]);
  assert.deepEqual(kindsOf(world, world.piles["oven-in"]), ["flour"]);
});

test("the mill and oven turn wheat into bread", () => {
  const world = createWorld(SEED);
  addItems(world, world.stack, ["wheat", "wheat", "wheat"]);

  standAt(world, PADS["mill-in"].rect);
  run(world, 4);
  assert.deepEqual(kindsOf(world, world.piles["mill-out"]), ["flour", "flour", "flour"]);

  standAt(world, PADS["mill-out"].rect);
  run(world, 0.5);
  standAt(world, PADS["oven-in"].rect);
  run(world, 5);

  assert.deepEqual(kindsOf(world, world.piles["oven-out"]), ["bread", "bread", "bread"]);
  assert.equal(world.stack.length, 0);
});

test("customers buy bread at the bakery and the player collects their cash", () => {
  const world = createWorld(SEED);
  addItems(world, world.piles.bakery, Array<ItemKind>(8).fill("bread"));

  run(world, 20);

  const paid = world.piles["bakery-cash"].length;
  assert.ok(paid > 0, "no customer paid");
  assert.equal(paid % COUNTERS.bakery.basePrice, 0, "a customer paid for part of a loaf");

  standAt(world, COUNTERS.bakery.cashPad);
  run(world, 3);

  assert.equal(world.wallet, paid);
  assert.equal(world.piles["bakery-cash"].length, 0);
});

test("unlocks open in order and apply their upgrade once paid", () => {
  const world = createWorld(SEED);
  world.wallet = 1000;

  standAt(world, UNLOCKS["field-2"].pad);
  run(world, 2);
  assert.equal(world.unlockPaid["field-2"], 0, "paid for the field before the basket");

  standAt(world, UNLOCKS.basket.pad);
  run(world, 2);
  assert.equal(world.stackCapacity, 24);

  standAt(world, UNLOCKS["field-2"].pad);
  run(world, 2);
  assert.ok(world.openSites.has("field-2"));
  assert.equal(world.wallet, 1000 - UNLOCKS.basket.cost - UNLOCKS["field-2"].cost);
});

test("closed sites ignore the player until unlocked", () => {
  const world = createWorld(SEED);
  addItems(world, world.stack, ["milk"]);
  standAt(world, PADS["press-in"].rect);

  run(world, 1);
  assert.deepEqual(kindsOf(world, world.stack), ["milk"]);

  grant(world, ["basket", "field-2", "cow-pen", "cheese-press"]);
  run(world, 1);
  assert.equal(world.stack.length, 0);
  assert.deepEqual(kindsOf(world, world.piles["press-in"]), ["milk"]);
});

test("a hired runner carries bread from the oven to the bakery", () => {
  const world = createWorld(SEED);
  addItems(world, world.piles["oven-out"], Array<ItemKind>(WORKER_CAPACITY + 2).fill("bread"));
  grant(world, ["basket", "farmhand", "baker-runner"]);
  // Keep customers from buying bread so the count on the counter is exact.
  world.openSites.delete("bakery");

  run(world, 20);

  assert.equal(world.piles["oven-out"].length, 0);
  assert.deepEqual(kindsOf(world, world.piles.bakery), Array(WORKER_CAPACITY + 2).fill("bread"));
});

test("the milker harvests ready cows into the cheese press", () => {
  const world = createWorld(SEED);
  grant(world, ["basket", "field-2", "cow-pen", "cheese-press", "milker"]);

  run(world, 25);

  const cheeseMade = world.piles["press-out"].length;
  assert.ok(cheeseMade > 0, "the press made no cheese");
  assert.ok(kindsOf(world, world.piles["press-out"]).every((kind) => kind === "cheese"));
});

test("a save restores cash, unlocks, workers and carried items", () => {
  const world = createWorld(SEED);
  grant(world, ["basket", "farmhand", "field-2"]);
  world.wallet = 42;
  world.unlockPaid["fast-machines"] = 50;
  addItems(world, world.stack, ["wheat", "flour"]);
  addItems(world, world.piles["mill-out"], ["flour", "flour"]);

  const save = parseSave(JSON.parse(JSON.stringify(snapshotWorld(world))));
  assert.ok(save);
  const restored = createWorld(SEED);
  restoreWorld(restored, save);

  assert.equal(restored.wallet, 42);
  assert.equal(restored.stackCapacity, 24);
  assert.ok(restored.openSites.has("field-2"));
  assert.deepEqual(
    restored.workers.map((worker) => worker.spec.id),
    ["farmhand"],
  );
  assert.equal(restored.unlockPaid["fast-machines"], 50);
  assert.equal(restored.machineFactor, 1, "a partly paid unlock applied its effect");
  assert.deepEqual(kindsOf(restored, restored.stack), ["wheat", "flour"]);
  assert.deepEqual(kindsOf(restored, restored.piles["mill-out"]), ["flour", "flour"]);
});

test("malformed saves are rejected or cleaned", () => {
  assert.equal(parseSave(null), null);
  assert.equal(parseSave({ version: 99 }), null);
  const save = parseSave({ version: 1, wallet: -5, unlockPaid: { basket: 9999, nope: 3 }, stack: ["wheat", "gold"] });
  assert.ok(save);
  assert.equal(save.wallet, 0);
  assert.equal(save.unlockPaid.basket, UNLOCKS.basket.cost);
  assert.deepEqual(save.stack, ["wheat"]);
});
