import assert from "node:assert/strict";
import { test } from "node:test";
import {
  BASE_STACK_CAPACITY,
  CASH_VALUES,
  COUNTERS,
  CUSTOMER_SPAWN_SECONDS,
  DOCK_CASH_PAD,
  OFFLINE_CAP_SECONDS,
  OFFLINE_EFFICIENCY,
  ORDER_PAD,
  SELL_FARM_PAD,
  SELL_HOLD_SECONDS,
  STOCK_RESERVE,
  TRASH_HOLD_SECONDS,
  TRASH_PAD,
  PADS,
  PRODUCT_PRICES,
  SOURCES,
  PLAYER_START,
  TICK_SECONDS,
  UNLOCKS,
  UPGRADES,
  VIP_PRICE_MULTIPLIER,
  WORKER_CAPACITY,
  type ItemKind,
  type Point,
  type UnlockId,
  type WorkerId,
} from "../src/sim/layout.ts";
import { offlineEarnings, parseSave, restoreWorld, snapshotWorld, soldFarmSave } from "../src/sim/save.ts";
import {
  applyUnlock,
  crateGold,
  createWorld,
  productPrice,
  stepWorld,
  syncCrews,
  starsForSale,
  workerCapacity,
  type Customer,
  type World,
} from "../src/sim/world.ts";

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

function workersOf(world: World, id: WorkerId): World["workers"] {
  return world.workers.filter((worker) => worker.spec.id === id);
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
  assert.equal(paid % PRODUCT_PRICES.bread, 0, "a customer paid for part of a loaf");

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

  const save = parseSave(JSON.parse(JSON.stringify(snapshotWorld(world, 0))));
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
  assert.equal(productPrice(world, "bread"), PRODUCT_PRICES.bread * 1.5);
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
  assert.ok(bars * 10 > 12 * 6 * PRODUCT_PRICES.bread, "crates pay no more than selling the bread singly");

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

test("marketing levels bring customers faster and make them order more, without raising prices", () => {
  const quiet = createWorld(SEED);
  const busy = createWorld(SEED);
  busy.upgradeLevels["bakery-marketing"] = 5;
  run(quiet, CUSTOMER_SPAWN_SECONDS + 0.5);
  run(busy, CUSTOMER_SPAWN_SECONDS + 0.5);
  assert.equal(quiet.customers.length, 2);
  assert.ok(busy.customers.length >= 3, "a level 5 bakery drew no more customers");
  assert.ok(busy.customers.every((customer) => customer.wants >= COUNTERS.bakery.minWanted + 2));
  assert.equal(productPrice(busy, "bread"), PRODUCT_PRICES.bread);

  const pricey = createWorld(SEED);
  pricey.upgradeLevels["bakery-price"] = 5;
  run(pricey, CUSTOMER_SPAWN_SECONDS + 0.5);
  assert.equal(pricey.customers.length, 2, "a price level drew more customers");
  assert.equal(productPrice(pricey, "bread"), PRODUCT_PRICES.bread * 2);
});

test("buying a marketing level sends a crowd of shoppers at once", () => {
  const world = createWorld(SEED);
  run(world, 0.1);
  const before = world.customers.length;
  world.wallet = 10_000;
  standAt(world, UPGRADES["bakery-marketing"].pad);

  run(world, 3);

  assert.equal(world.upgradeLevels["bakery-marketing"], 2);
  assert.ok(world.customers.length >= before + 3, "no crowd arrived with the new level");
  const starts = new Set(world.customers.map((customer) => `${customer.position.x.toFixed(1)},${customer.position.z.toFixed(1)}`));
  assert.equal(starts.size, world.customers.length, "rush shoppers walk on top of each other");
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

test("the new pasture's cows share big buckets and cow feed with the first pen", () => {
  const world = createWorld(SEED);
  grant(world, ["basket", "field-2", "cow-pen", "cheese-press", "milk-buckets", "cow-pen-2"]);
  world.upgradeLevels["pen-speed"] = 5;
  const cow = world.producers.find((producer) => producer.source === "pen-2");
  assert.ok(cow);
  standAt(world, cow.position);

  run(world, 0.2);
  assert.deepEqual(kindsOf(world, world.stack), ["milk", "milk"]);

  run(world, 2.2);
  assert.equal(world.stack.length, 4, "cow feed did not speed up the new pasture");
});

test("orchard apples become juice that sells at the stall", () => {
  const world = createWorld(SEED);
  grant(world, ["orchard"]);
  const tree = world.producers.find((producer) => SOURCES[producer.source].kind === "orchard");
  assert.ok(tree);
  standAt(world, tree.position);
  run(world, 0.5);
  assert.ok(kindsOf(world, world.stack).includes("apple"), "picking a ripe tree gave no apple");

  standAt(world, PADS["juicer-in"].rect);
  run(world, 6);
  assert.ok(world.piles["juicer-out"].length > 0, "the juicer made no juice");

  addItems(world, world.piles.stall, Array<ItemKind>(8).fill("juice"));
  run(world, 30);
  const paid = world.piles["stall-cash"].reduce((total, id) => total + (CASH_VALUES[world.items.get(id)?.kind ?? "cash"] ?? 0), 0);
  assert.ok(paid > 0, "no customer bought juice");
  assert.equal(paid % PRODUCT_PRICES.juice, 0);
});

test("the pie oven needs both an apple and flour, and pies sell at the bakery", () => {
  const world = createWorld(SEED);
  grant(world, ["orchard", "pie-oven"]);
  addItems(world, world.piles["pie-apple"], ["apple", "apple"]);
  run(world, 5);
  assert.equal(world.piles["pie-out"].length, 0, "a pie was baked without flour");

  addItems(world, world.piles["pie-flour"], ["flour", "flour"]);
  run(world, 5);
  assert.deepEqual(kindsOf(world, world.piles["pie-out"]), ["pie", "pie"]);

  addItems(world, world.piles["bakery-pie"], Array<ItemKind>(6).fill("pie"));
  addItems(world, world.piles.bakery, Array<ItemKind>(12).fill("bread"));
  run(world, 60);
  assert.ok(world.piles["bakery-pie"].length < 6, "no bakery customer bought pie");
});

test("filling an order pays its gold reward", () => {
  const world = createWorld(SEED);
  grant(world, ["order-board"]);
  world.orderCooldown = 0;
  run(world, 0.1);
  const order = world.order;
  assert.ok(order, "no order was posted");
  assert.equal(order.product, "bread", "only bread sells before other counters open");
  addItems(world, world.stack, Array<ItemKind>(order.quantity).fill(order.product));
  standAt(world, ORDER_PAD);

  run(world, 6);

  assert.equal(world.stack.length, 0);
  assert.equal(world.piles["board-cash"].length, order.rewardBars);
  assert.ok(order.rewardBars * 10 > order.quantity * PRODUCT_PRICES.bread, "an order pays no bonus");
  assert.ok(world.events.some((event) => event.type === "order" && event.outcome === "filled"));
});

test("an order that runs out of time is dropped", () => {
  const world = createWorld(SEED);
  grant(world, ["order-board"]);
  world.orderCooldown = 0;
  run(world, 0.1);
  assert.ok(world.order);
  run(world, world.order.secondsLeft + 0.5);
  assert.equal(world.order, null);
  assert.ok(world.events.some((event) => event.type === "order" && event.outcome === "missed"));
});

test("crew levels add helpers and capacity, and a save keeps them", () => {
  const world = createWorld(SEED);
  grant(world, ["orchard", "picker"]);
  assert.equal(workersOf(world, "picker").length, 1);

  world.wallet = 10_000;
  standAt(world, UPGRADES["picker-crew"].pad);
  run(world, 4);
  assert.equal(world.upgradeLevels["picker-crew"], 2, "standing on a crew pad bought more than one level");
  assert.equal(workersOf(world, "picker").length, 1);

  world.upgradeLevels["picker-crew"] = 5;
  syncCrews(world);
  assert.equal(workersOf(world, "picker").length, 3);
  const [first] = workersOf(world, "picker");
  assert.ok(first);
  assert.equal(workerCapacity(world, first), world.workerCapacity + 8);

  const save = parseSave(JSON.parse(JSON.stringify(snapshotWorld(world, 0))));
  assert.ok(save);
  const restored = createWorld(SEED);
  restoreWorld(restored, save);
  assert.equal(workersOf(restored, "picker").length, 3);
});

test("standing on the trash pad empties the stack, but walking across it does not", () => {
  const world = createWorld(SEED);
  addItems(world, world.stack, ["wheat", "flour", "bread", "milk"]);
  standAt(world, TRASH_PAD);

  run(world, TRASH_HOLD_SECONDS * 0.8);
  assert.equal(world.stack.length, 4, "a brief step on the pad threw items away");

  run(world, 3);
  assert.equal(world.stack.length, 0);
  assert.equal(world.items.size, 0, "trashed items were left in the world");
});

test("ingredient runners stock every input of the pie and cake ovens", () => {
  const world = createWorld(SEED);
  // No egg collector, so cakes never bake and the cake oven's flour and milk can be counted.
  grant(world, [
    "cow-pen",
    "cheese-press",
    "sandwich-shop",
    "packing-house",
    "orchard",
    "pie-oven",
    "chicken-coop",
    "pie-picker",
    "pie-flour-courier",
    "cake-flour-courier",
    "cake-milker",
  ]);
  addItems(world, world.piles["mill-out"], Array<ItemKind>(12).fill("flour"));

  run(world, 45);

  assert.ok(world.piles["pie-out"].length > 0, "the pie oven never got both an apple and flour");
  assert.ok(world.piles["cake-flour"].length > 0, "no flour reached the cake oven");
  assert.ok(world.piles["cake-milk"].length > 0, "no milk reached the cake oven");
  assert.equal(world.piles["cake-out"].length, 0);
});

test("the stock runner packs only the stand stock beyond the reserve", () => {
  const world = createWorld(SEED);
  // No loader, so finished crates stay on the packer's output pile where they can be counted.
  grant(world, ["packing-house", "stock-runner"]);
  const stocked = STOCK_RESERVE + 6;
  addItems(world, world.piles.bakery, Array<ItemKind>(stocked).fill("bread"));

  run(world, 20);

  const breadInCrates = kindsOf(world, world.piles["packer-out"]).filter((kind) => kind === "bread-crate").length * 6;
  const packed = world.piles["pack-bread"].length + breadInCrates;
  assert.ok(packed > 0, "no unsold bread reached the packer");
  assert.ok(packed <= stocked - STOCK_RESERVE, "the runner took bread from the reserve");
  assert.ok(world.piles.bakery.length <= STOCK_RESERVE);
});

/** A VIP already at the front of the bakery line. */
function addVip(world: World, wants: number, patience: number): Customer {
  const [front] = COUNTERS.bakery.queue;
  const vip: Customer = {
    id: world.nextId++,
    counter: "bakery",
    product: "bread",
    position: { ...front },
    wants,
    carried: [],
    facing: 0,
    state: "queueing",
    cashOwed: 0,
    cooldown: 0,
    vip: true,
    patience,
  };
  world.customers.push(vip);
  return vip;
}

function cashIn(world: World, pileId: "bakery-cash" | "cafe-cash"): number {
  return world.piles[pileId].reduce((total, id) => total + (CASH_VALUES[world.items.get(id)?.kind ?? "cash"] ?? 0), 0);
}

test("hens lay eggs, and the cake oven needs an egg, flour and milk for each cake sold at the cafe", () => {
  const world = createWorld(SEED);
  grant(world, ["sandwich-shop", "chicken-coop"]);
  const hen = world.producers.find((producer) => producer.source === "coop");
  assert.ok(hen);
  standAt(world, hen.position);
  run(world, 0.2);
  assert.ok(kindsOf(world, world.stack).includes("egg"), "a ready hen gave no egg");

  addItems(world, world.piles["cake-egg"], ["egg", "egg"]);
  addItems(world, world.piles["cake-flour"], ["flour", "flour"]);
  run(world, 5);
  assert.equal(world.piles["cake-out"].length, 0, "a cake was baked without milk");
  addItems(world, world.piles["cake-milk"], ["milk", "milk"]);
  run(world, 5);
  assert.deepEqual(kindsOf(world, world.piles["cake-out"]), ["cake", "cake"]);

  addItems(world, world.piles["cafe-cake"], Array<ItemKind>(6).fill("cake"));
  addItems(world, world.piles.cafe, Array<ItemKind>(12).fill("sandwich"));
  run(world, 60);
  assert.ok(world.piles["cafe-cake"].length < 6, "no cafe customer bought cake");
});

test("a VIP pays triple for a full order, and one kept waiting pays plain price for what it holds", () => {
  const world = createWorld(SEED);
  addVip(world, 2, 40);
  addItems(world, world.piles.bakery, ["bread", "bread"]);
  run(world, 3);
  assert.equal(cashIn(world, "bakery-cash"), 2 * PRODUCT_PRICES.bread * VIP_PRICE_MULTIPLIER);
  assert.ok(world.runEarnings >= 2 * PRODUCT_PRICES.bread * VIP_PRICE_MULTIPLIER, "the sale was not counted as earnings");
  assert.ok(world.incomePerSecond > 0);

  const impatient = createWorld(SEED);
  const vip = addVip(impatient, 6, 1);
  addItems(impatient, impatient.piles.bakery, ["bread"]);
  run(impatient, 2);
  assert.notEqual(vip.state, "queueing", "the VIP kept waiting past its patience");
  assert.ok(impatient.events.some((event) => event.type === "vip" && event.outcome === "left"));
  assert.equal(cashIn(impatient, "bakery-cash"), PRODUCT_PRICES.bread);
});

test("helpers earn half the recent income rate while the game is closed, capped at two hours", () => {
  const world = createWorld(SEED);
  grant(world, ["basket", "farmhand"]);
  world.incomePerSecond = 2;
  const hour = 60 * 60 * 1000;
  const save = parseSave(JSON.parse(JSON.stringify(snapshotWorld(world, 10 * hour))));
  assert.ok(save);

  assert.deepEqual(offlineEarnings(save, 11 * hour), { seconds: 3600, cash: 2 * OFFLINE_EFFICIENCY * 3600 });
  assert.equal(offlineEarnings(save, 15 * hour)?.cash, 2 * OFFLINE_EFFICIENCY * OFFLINE_CAP_SECONDS);
  assert.equal(offlineEarnings(save, 10 * hour + 30_000), null, "a short absence paid out");

  const noHelpers = parseSave(JSON.parse(JSON.stringify(snapshotWorld(createWorld(SEED), 10 * hour))));
  assert.ok(noHelpers);
  assert.equal(offlineEarnings(noHelpers, 11 * hour), null, "a farm without helpers earned offline");
});

test("selling the farm keeps its stars, which raise prices on the fresh farm", () => {
  const world = createWorld(SEED);
  grant(world, ["basket", "farmhand"]);
  world.runEarnings = 20_000;
  assert.equal(starsForSale(world), 2);

  standAt(world, SELL_FARM_PAD);
  run(world, SELL_HOLD_SECONDS + 1);
  assert.equal(world.events.filter((event) => event.type === "sell-farm").length, 1, "the sale was not offered exactly once");

  const save = parseSave(JSON.parse(JSON.stringify(soldFarmSave(world, 0))));
  assert.ok(save);
  const fresh = createWorld(SEED);
  restoreWorld(fresh, save);
  assert.equal(fresh.stars, 2);
  assert.equal(fresh.workers.length, 0);
  assert.equal(fresh.wallet, 0);
  assert.equal(starsForSale(fresh), 0);
  assert.equal(productPrice(fresh, "cheese"), Math.round(PRODUCT_PRICES.cheese * 1.2));
});

test("the scooter makes the player faster and lets them carry more", () => {
  const world = createWorld(SEED);
  grant(world, ["basket", "field-2", "fast-machines", "basket-2", "fast-legs", "scooter"]);
  assert.equal(world.stackCapacity, 60);
  standAt(world, PLAYER_START);
  for (let elapsed = 0; elapsed < 1; elapsed += TICK_SECONDS) stepWorld(world, TICK_SECONDS, { x: 1, z: 0 });
  // Running shoes top out at 7.5 units a second, so covering 8 in the first second needs the scooter.
  assert.ok(world.player.position.x - PLAYER_START.x > 8, "the scooter is no faster than running shoes");
});
