import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BASE_STACK_CAPACITY,
  CASH_VALUES,
  COUNTERS,
  CUSTOMER_SPAWN_SECONDS,
  DOCK_CASH_PAD,
  PADS,
  SOURCES,
  PLAYER_START,
  TICK_SECONDS,
  UNLOCKS,
  UPGRADES,
  WORKER_CAPACITY,
  type ItemKind,
  type Point,
  type UnlockId,
} from "../src/sim/layout.ts";
import { parseSave, restoreWorld, snapshotWorld } from "../src/sim/save.ts";
import { applyUnlock, counterPrice, crateGold, createWorld, stepWorld, type World } from "../src/sim/world.ts";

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

  const paid = world.piles["bakery-cash"].reduce((total, id) => total + (CASH_VALUES[world.items.get(id)?.kind ?? "cash"] ?? 0), 0);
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
  world.upgradeLevels["mill-speed"] = 3;
  world.upgradePaid["mill-speed"] = 20;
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
  assert.equal(restored.upgradeLevels["mill-speed"], 3);
  assert.equal(restored.upgradePaid["mill-speed"], 20);
});

test("malformed saves are rejected or cleaned", () => {
  assert.equal(parseSave(null), null);
  assert.equal(parseSave({ version: 99 }), null);
  const save = parseSave({
    version: 1,
    wallet: -5,
    unlockPaid: { basket: 9999, nope: 3 },
    upgradeLevels: { "mill-speed": 42 },
    upgradePaid: { "oven-speed": 9999 },
    stack: ["wheat", "diamond"],
  });
  assert.ok(save);
  assert.equal(save.wallet, 0);
  assert.equal(save.unlockPaid.basket, UNLOCKS.basket.cost);
  assert.equal(save.upgradeLevels["mill-speed"], 5);
  assert.equal(save.upgradeLevels["oven-speed"], 1);
  assert.ok((save.upgradePaid["oven-speed"] ?? 0) < UPGRADES["oven-speed"].baseCost, "a partial payment completed a level");
  assert.deepEqual(save.stack, ["wheat"]);
});

test("the kitchen needs bread and cheese for each sandwich", () => {
  const world = createWorld(SEED);
  grant(world, ["basket", "field-2", "cow-pen", "cheese-press", "sandwich-shop"]);
  addItems(world, world.piles["kitchen-bread"], ["bread", "bread", "bread"]);

  run(world, 5);
  assert.equal(world.piles["kitchen-out"].length, 0, "made a sandwich without cheese");

  addItems(world, world.piles["kitchen-cheese"], ["cheese", "cheese"]);
  run(world, 5);
  assert.deepEqual(kindsOf(world, world.piles["kitchen-out"]), ["sandwich", "sandwich"]);
  assert.equal(world.piles["kitchen-bread"].length, 1);
});

test("upgrade levels cost more each time, wait for the player to step off, and speed up stations", () => {
  const world = createWorld(SEED);
  world.wallet = 1000;
  standAt(world, UPGRADES["mill-speed"].pad);
  run(world, 1.5);
  assert.equal(world.upgradeLevels["mill-speed"], 2);
  const walletAfterFirstLevel = world.wallet;
  run(world, 1.5);
  assert.equal(world.wallet, walletAfterFirstLevel, "kept charging for the next level without stepping off");

  standAt(world, PLAYER_START);
  run(world, 0.1);
  standAt(world, UPGRADES["mill-speed"].pad);
  run(world, 1.5);
  assert.equal(world.upgradeLevels["mill-speed"], 3);
  const millCost = UPGRADES["mill-speed"].baseCost;
  assert.ok(world.wallet < 1000 - 2 * millCost, "the second level cost no more than the first");

  const slow = createWorld(SEED);
  const fast = createWorld(SEED);
  fast.upgradeLevels["mill-speed"] = 5;
  for (const target of [slow, fast]) addItems(target, target.piles["mill-in"], Array<ItemKind>(6).fill("wheat"));
  run(slow, 1);
  run(fast, 1);
  assert.equal(slow.piles["mill-out"].length, 1);
  assert.ok(fast.piles["mill-out"].length >= 3, "a level 5 mill is not about three times as fast");

  world.upgradeLevels["bakery-price"] = 3;
  assert.equal(counterPrice(world, COUNTERS.bakery), COUNTERS.bakery.basePrice * 1.5);
});

test("taking from a big pile speeds up the longer the streak runs", () => {
  const world = createWorld(SEED);
  grant(world, ["basket"]);
  addItems(world, world.piles["mill-out"], Array<ItemKind>(16).fill("flour"));
  standAt(world, PADS["mill-out"].rect);

  run(world, 0.1);
  assert.ok(world.stack.length <= 2, "the first transfers were already fast");
  run(world, 0.5);
  assert.equal(world.stack.length, 16, "16 items at the starting pace would take over a second");
});

test("the packer boxes six loaves into a crate and the truck pays gold for a full load", () => {
  const world = createWorld(SEED);
  grant(world, ["basket", "field-2", "cow-pen", "cheese-press", "packing-house"]);
  addItems(world, world.piles["pack-bread"], Array<ItemKind>(12).fill("bread"));
  run(world, 4);
  assert.deepEqual(kindsOf(world, world.piles["packer-out"]), ["bread-crate", "bread-crate"]);
  assert.equal(world.piles["pack-bread"].length, 0);

  addItems(world, world.piles.dock, Array<ItemKind>(12).fill("bread-crate"));
  run(world, 0.1);
  assert.ok(world.truck.awaySeconds > 0, "a full truck did not leave");
  const bars = 12 * crateGold(world, "bread-crate");
  assert.equal(world.piles["dock-cash"].length, bars);
  assert.ok(bars * 10 > 12 * 6 * COUNTERS.bakery.basePrice, "crates pay no more than selling the bread singly");

  standAt(world, DOCK_CASH_PAD);
  run(world, 3);
  assert.equal(world.wallet, bars * 10);

  run(world, 8);
  assert.equal(world.piles.dock.length, 0);
  assert.equal(world.truck.awaySeconds, 0, "the truck did not come back");
});

test("a part-loaded truck leaves once loading pauses", () => {
  const world = createWorld(SEED);
  grant(world, ["basket", "field-2", "cow-pen", "cheese-press", "packing-house"]);
  addItems(world, world.piles.dock, ["cheese-crate", "cheese-crate"]);
  run(world, 5);
  assert.equal(world.truck.awaySeconds, 0, "left before the loading pause ran out");
  run(world, 1.5);
  assert.ok(world.truck.awaySeconds > 0);
});

test("sales levels bring customers faster and make them order more", () => {
  const quiet = createWorld(SEED);
  const busy = createWorld(SEED);
  busy.upgradeLevels["bakery-price"] = 5;
  run(quiet, CUSTOMER_SPAWN_SECONDS + 0.5);
  run(busy, CUSTOMER_SPAWN_SECONDS + 0.5);
  assert.equal(quiet.customers.length, 2);
  assert.ok(busy.customers.length >= 3, "a level 5 bakery drew no more customers");
  assert.ok(busy.customers.every((customer) => customer.wants >= COUNTERS.bakery.minWanted + 2));
  assert.equal(counterPrice(busy, COUNTERS.bakery), COUNTERS.bakery.basePrice * 2);
});

test("big buckets double each milking and cow feed makes cows refill faster", () => {
  const world = createWorld(SEED);
  grant(world, ["basket", "field-2", "cow-pen", "cheese-press", "milk-buckets"]);
  world.upgradeLevels["pen-speed"] = 5;
  const cow = world.producers.find((producer) => producer.source === "pen");
  assert.ok(cow);
  standAt(world, cow.position);

  run(world, 0.2);
  assert.deepEqual(kindsOf(world, world.stack), ["milk", "milk"]);

  // At level 5 a cow refills three times as fast, in 2 seconds instead of 6.
  run(world, 2.2);
  assert.equal(world.stack.length, 4);
});
