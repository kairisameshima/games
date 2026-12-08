import * as THREE from "three";
import {
  CASH_PADS,
  COOP_AREA,
  COOP_HOUSE,
  COUNTERS,
  ORDER_PAD,
  ORDER_SIGN,
  TRASH_BIN,
  TRASH_HOLD_SECONDS,
  TRASH_PAD,
  PADS,
  PEN_AREAS,
  PEN_FENCES,
  PILE_SITES,
  SELL_FARM_PAD,
  SELL_HOLD_SECONDS,
  PILE_SPOTS,
  SOURCES,
  STATIONS,
  TRUCK_AWAY_SECONDS,
  TRUCK_DRIVE_DISTANCE,
  TRUCK_DRIVE_SECONDS,
  UNLOCKS,
  UPGRADES,
  type CounterId,
  type ItemKind,
  type PadSpec,
  type Point,
  type SiteId,
  type StationId,
  type UnlockSpec,
  type UpgradeSpec,
  type WorkerId,
} from "../sim/layout.ts";
import {
  guideTarget,
  idsOf,
  isUnlocked,
  isUnlockOffered,
  isUpgradeOffered,
  marketingLevel,
  starsForSale,
  upgradeCostAt,
  type Producer,
  type World,
} from "../sim/world.ts";
import { createEffects } from "./effects.ts";
import { createItemLayer, type CarrierAnchor } from "./items.ts";
import {
  createBadge,
  createPad,
  createSignFace,
  drawPad,
  drawSign,
  type PadArt,
  type PadLabel,
  type SignText,
} from "./labels.ts";
import { lerpAngle } from "./math.ts";
import {
  BAKERY_STRIPE,
  BRICK_OVEN,
  CAKE_OVEN,
  CARRY_BASE_LOCAL,
  CAFE_STRIPE,
  DELI_STRIPE,
  EAR_GROWING,
  EAR_RIPE,
  HEN_EGG_SCALE,
  SCOOTER_DECK_HEIGHT,
  SCOOTER_WHEEL_RADIUS,
  SIGN_FACE_CENTER_Y,
  SIGN_FACE_HEIGHT,
  SIGN_FACE_WIDTH,
  STACK_BASE_LOCAL,
  STALL_STRIPE,
  STONE_OVEN,
  createAppleTree,
  createHen,
  createHenHouse,
  createScooter,
  createJuicer,
  createSignFrame,
  createStandSignage,
  createTrashBin,
  createCharacter,
  createCounter,
  COW_MARKER_HEIGHT,
  COW_MARKER_SCALE,
  createCow,
  createPacker,
  createTruck,
  TRUCK_WHEEL_RADIUS,
  createFence,
  createMill,
  createOven,
  createPlant,
  createKitchen,
  createPress,
  createSoil,
  type CharacterRig,
  type CowRig,
  type AppleTreeRig,
  type HenRig,
  type PlantRig,
  type StandSignageRig,
  type StationRig,
} from "./models.ts";
import { pixelMaterial } from "./textures.ts";
import type { Stage } from "./scene.ts";

export interface View {
  update(dt: number): void;
}

interface Walker {
  readonly rig: CharacterRig;
  readonly carry: CarrierAnchor;
  readonly carryLocal: THREE.Vector3;
  readonly lastPosition: THREE.Vector3;
  phase: number;
}

interface PlantVisual {
  readonly producer: Producer;
  readonly rig: PlantRig;
  readonly swayPhase: number;
  shown: boolean;
  /** Seconds since the plant last ripened, or -1 while it grows. Drives the ripening pop. */
  ripeFor: number;
}

interface CowVisual {
  readonly producer: Producer;
  readonly rig: CowRig;
  readonly phase: number;
  /** Seconds since the cow became ready to milk, or -1 while it refills. */
  readyFor: number;
}

interface TreeVisual {
  readonly producer: Producer;
  readonly rig: AppleTreeRig;
  /** Seconds since the tree filled with apples, or -1 while it regrows. */
  readyFor: number;
}

interface HenVisual {
  readonly producer: Producer;
  readonly rig: HenRig;
  readonly phase: number;
  /** Seconds since the hen laid, or -1 while it has no egg. */
  readyFor: number;
}

interface SignageVisual {
  readonly counter: CounterId;
  readonly rig: StandSignageRig;
  /** Seconds each tier has been showing, 0 while hidden; drives the pop when a level is bought. */
  readonly tierAges: number[];
}

/** Everything that appears together when an unlock opens a site, popping in from nothing. */
interface SiteVisual {
  readonly objects: THREE.Object3D[];
  /** Seconds since the site opened, or -1 while closed. */
  shownFor: number;
}

interface UnlockPad {
  readonly spec: UnlockSpec;
  readonly label: PadLabel;
  shownPaid: number;
}

interface UpgradePad {
  readonly spec: UpgradeSpec;
  readonly label: PadLabel;
  /** Level and paid amount last drawn, so the canvas only redraws when they change. */
  shownState: string;
}

const UP = new THREE.Vector3(0, 1, 0);
const PLAYER_SHIRT = 0xf08a3c;
const CUSTOMER_SHIRTS = [0x5b8def, 0xe45d7a, 0x7bc96f, 0xb47ee5, 0xf2c14e, 0x4fc1c6];
const WORKER_SHIRTS: Record<WorkerId, number> = {
  farmhand: 0x5aa469,
  miller: 0x8a6fd1,
  "baker-runner": 0xe8a33d,
  milker: 0x4aa3c9,
  "deli-runner": 0xd9608a,
  "bread-courier": 0xc98a4b,
  "cheese-courier": 0xe0c040,
  "chef-runner": 0xf2f2f2,
  loader: 0x8d6e63,
  picker: 0xc0392b,
  "juice-runner": 0xf39c12,
  "pie-runner": 0xa0522d,
  "stock-runner": 0x607d8b,
  "egg-collector": 0xf5e6c8,
  "cake-runner": 0xf4a6c0,
  "pie-picker": 0x9b2d24,
  "pie-flour-courier": 0x7d9bc4,
  "cake-flour-courier": 0xb9c8e0,
  "cake-milker": 0x2f7fa8,
};
const COUNTER_STRIPES: Record<CounterId, number> = {
  bakery: BAKERY_STRIPE,
  deli: DELI_STRIPE,
  cafe: CAFE_STRIPE,
  stall: STALL_STRIPE,
};
const KIND_TITLES: Record<ItemKind, string> = {
  wheat: "WHEAT",
  flour: "FLOUR",
  bread: "BREAD",
  milk: "MILK",
  cheese: "CHEESE",
  sandwich: "SANDWICH",
  apple: "APPLES",
  juice: "JUICE",
  pie: "PIE",
  egg: "EGGS",
  cake: "CAKE",
  "bread-crate": "BREAD CRATE",
  "cheese-crate": "CHEESE CRATE",
  "sandwich-crate": "SANDWICH CRATE",
  "juice-crate": "JUICE CRATE",
  "pie-crate": "PIE CRATE",
  "cake-crate": "CAKE CRATE",
  cash: "CASH",
  gold: "GOLD",
};
const KIND_ACCENTS: Record<ItemKind, string> = {
  wheat: "#f2c94c",
  flour: "#6aa7d8",
  bread: "#d98b3a",
  milk: "#9fc3e8",
  cheese: "#f5c542",
  sandwich: "#8cc152",
  apple: "#d63a2f",
  juice: "#f6a531",
  pie: "#e0a050",
  egg: "#e8d9b8",
  cake: "#f4a6c0",
  "bread-crate": "#c79a5e",
  "cheese-crate": "#c79a5e",
  "sandwich-crate": "#c79a5e",
  "juice-crate": "#c79a5e",
  "pie-crate": "#c79a5e",
  "cake-crate": "#c79a5e",
  cash: "#4caf50",
  gold: "#f2c230",
};
const UNLOCK_ACCENT = "#f3b958";
const UPGRADE_ACCENT = "#7fd3f0";
const PEN_GROUND = 0xc9a26b;
const COOP_GROUND = 0xd9bf78;
const SELL_ACCENT = "#b47ee5";
const VIP_SHIRT = 0xf2c230;
const VIP_BADGE_COLOR = "#c9971c";
const VIP_BADGE_HEIGHT = 2.35;
// Below this much patience a VIP's badge pulses hard, warning that the bonus is about to walk off.
const VIP_URGENT_SECONDS = 10;

const CAMERA_OFFSET = new THREE.Vector3(0, 13, 9.5);
const PORTRAIT_CAMERA_SCALE = 1.45;
const CAMERA_FOLLOW_RATE = 5;
const CAMERA_LOOK_HEIGHT = 0.6;
const SUN_OFFSET = new THREE.Vector3(6, 14, 8);

const TURN_RATE = 14;
const STRIDE_RADIANS_PER_UNIT = 4.5;
const FULL_STRIDE_SPEED = 3;
const LEG_SWING = 0.7;
const ARM_SWING = 0.55;
const BODY_BOB = 0.06;
const HOLDING_ARM_ANGLE = -1.25;
const PLAYER_CENTER_HEIGHT = 1;

const GROWING_MIN_SCALE = 0.25;
const RIPEN_POP_SECONDS = 0.6;
const RIPEN_POP_AMOUNT = 0.22;
const RIPE_SWAY = 0.07;
const COW_HEAD_BOB = 0.12;
const COW_MARKER_BOB = 0.12;
const HEN_PECK = 0.6;
const SITE_POP_SECONDS = 0.7;
// easeOutBack overshoot, so opened sites spring slightly past full size and settle.
const SITE_POP_OVERSHOOT = 1.70158;

const PAD_PULSE = 0.035;
const GUIDE_HEIGHT = 1.5;
const GUIDE_BOB = 0.22;
const GUIDE_FOLLOW_RATE = 8;
const BADGE_SIZE = new THREE.Vector2(1.1, 0.55);
const BADGE_LIFT = 0.55;
// Walking kicks up a puff of dust every this many units, and coin glints are spaced at least this far apart.
const DUST_STEP = 0.8;
const SPARKLE_GAP_SECONDS = 0.06;
const CONFETTI_HEIGHT = 0.8;
const TRASH_ACCENT = "#e0504a";
const BIN_LID_OPEN = -1.1;
const BIN_LID_RATE = 12;
const BALLOON_SWAY = 0.14;
const BALLOON_SWAY_RATE = 1.7;
const SCOOTER_LEG_SPREAD = 0.15;

function trashArt(holdSeconds: number): PadArt {
  return { title: "HOLD TO", value: "TRASH", accent: TRASH_ACCENT, progress: Math.min(1, holdSeconds / TRASH_HOLD_SECONDS) };
}

function sellArt(stars: number, holdSeconds: number): PadArt {
  return { title: "SELL FARM", value: `+${stars} ★`, accent: SELL_ACCENT, progress: Math.min(1, holdSeconds / SELL_HOLD_SECONDS) };
}

function createWalker(rig: CharacterRig, carryLocal: THREE.Vector3, position: Readonly<Point>, yaw: number): Walker {
  rig.root.position.set(position.x, 0, position.z);
  rig.root.rotation.y = yaw;
  return {
    rig,
    carry: { base: new THREE.Vector3(), yaw },
    carryLocal,
    lastPosition: new THREE.Vector3(position.x, 0, position.z),
    phase: 0,
  };
}

/** Places a character, turns it smoothly toward `facing`, swings its limbs in step with distance walked. */
function animateWalker(walker: Walker, position: Readonly<Point>, facing: number, dt: number): void {
  const { rig } = walker;
  const distance = Math.hypot(position.x - walker.lastPosition.x, position.z - walker.lastPosition.z);
  walker.lastPosition.set(position.x, 0, position.z);
  walker.phase += distance * STRIDE_RADIANS_PER_UNIT;
  const stride = Math.min(1, distance / Math.max(dt, 1e-4) / FULL_STRIDE_SPEED);
  const swing = Math.sin(walker.phase) * stride;
  rig.root.position.set(position.x, 0, position.z);
  rig.root.rotation.y = lerpAngle(rig.root.rotation.y, facing, 1 - Math.exp(-TURN_RATE * dt));
  rig.leftLeg.rotation.x = swing * LEG_SWING;
  rig.rightLeg.rotation.x = -swing * LEG_SWING;
  rig.leftArm.rotation.x = -swing * ARM_SWING;
  rig.rightArm.rotation.x = swing * ARM_SWING;
  rig.body.position.y = Math.abs(Math.sin(walker.phase)) * BODY_BOB * stride;
  walker.carry.yaw = rig.root.rotation.y;
  walker.carry.base.copy(walker.carryLocal).applyAxisAngle(UP, walker.carry.yaw).add(rig.root.position);
}

/** Damped wobble used for things that just appeared or ripened. */
function popAmount(seconds: number, duration: number, amount: number): number {
  return seconds < duration ? Math.exp(-7 * seconds) * Math.sin(16 * seconds) * amount : 0;
}

function sitePopScale(seconds: number): number {
  if (seconds >= SITE_POP_SECONDS) return 1;
  const progress = seconds / SITE_POP_SECONDS - 1;
  return Math.max(0.001, 1 + (SITE_POP_OVERSHOOT + 1) * progress ** 3 + SITE_POP_OVERSHOOT * progress ** 2);
}

/** "DROP" or "TAKE" and what moves through the pad; pads that handle several crate kinds just say CRATES. */
function padArt(pad: PadSpec): PadArt {
  const kinds: readonly ItemKind[] =
    pad.mode === "deposit"
      ? pad.accepts
      : Object.values(STATIONS)
          .filter((station) => station.outputPile === pad.pile)
          .flatMap((station) => station.recipes.map((recipe) => recipe.output));
  const [first] = kinds;
  if (first === undefined) throw new Error(`Nothing moves through pile ${pad.pile}`);
  return {
    title: pad.mode === "deposit" ? "DROP" : "TAKE",
    value: kinds.length === 1 ? KIND_TITLES[first] : "CRATES",
    accent: KIND_ACCENTS[first],
    progress: 0,
  };
}

/** How far west of its bay the truck is: it eases out, stays out of view, then backs in and slows to a stop. */
function truckOffset(awaySeconds: number): number {
  if (awaySeconds <= 0) return 0;
  const sinceLeaving = TRUCK_AWAY_SECONDS - awaySeconds;
  if (sinceLeaving < TRUCK_DRIVE_SECONDS) return -TRUCK_DRIVE_DISTANCE * (sinceLeaving / TRUCK_DRIVE_SECONDS) ** 2;
  if (awaySeconds < TRUCK_DRIVE_SECONDS) return -TRUCK_DRIVE_DISTANCE * (awaySeconds / TRUCK_DRIVE_SECONDS) ** 2;
  return -TRUCK_DRIVE_DISTANCE;
}

function unlockArt(spec: UnlockSpec, paid: number): PadArt {
  return { title: spec.label, value: `$${spec.cost - paid}`, accent: UNLOCK_ACCENT, progress: paid / spec.cost };
}

function upgradeArt(world: World, spec: UpgradeSpec): PadArt {
  const level = world.upgradeLevels[spec.id];
  const cost = upgradeCostAt(spec, level);
  const paid = world.upgradePaid[spec.id];
  return { title: `${spec.label} LV${level + 1}`, value: `$${cost - paid}`, accent: UPGRADE_ACCENT, progress: paid / cost };
}

function createStationRig(id: StationId): StationRig {
  switch (id) {
    case "mill":
      return createMill();
    case "oven":
      return createOven(BRICK_OVEN);
    case "press":
      return createPress();
    case "kitchen":
      return createKitchen();
    case "packer":
      return createPacker();
    case "juicer":
      return createJuicer();
    case "pie-oven":
      return createOven(STONE_OVEN);
    case "cake-oven":
      return createOven(CAKE_OVEN);
  }
}

/** What the order board shows: the current order and its clock, or the wait for the next one. */
function orderSignText(world: World): SignText {
  const { order } = world;
  if (!order) {
    return { heading: "ORDER BOARD", body: "NEXT ORDER", footer: `IN ${Math.max(0, Math.ceil(world.orderCooldown))}s`, progress: 0 };
  }
  return {
    heading: `ORDER: ${KIND_TITLES[order.product]}`,
    body: `${order.delivered} / ${order.quantity}`,
    footer: `${Math.ceil(order.secondsLeft)}s  ·  PAYS $${order.rewardBars * 10}`,
    progress: order.delivered / order.quantity,
  };
}

export function createView(stage: Stage, world: World): View {
  const { scene, camera, sun } = stage;
  const items = createItemLayer(scene);
  const sites = new Map<SiteId, SiteVisual>();

  function addToSite(site: SiteId, object: THREE.Object3D): void {
    scene.add(object);
    let visual = sites.get(site);
    if (!visual) {
      visual = { objects: [], shownFor: world.openSites.has(site) ? SITE_POP_SECONDS : -1 };
      sites.set(site, visual);
    }
    visual.objects.push(object);
  }

  const player = createWalker(
    createCharacter(PLAYER_SHIRT, { hat: true, basket: true }),
    STACK_BASE_LOCAL,
    world.player.position,
    world.player.facing,
  );
  scene.add(player.rig.root);
  const playerCenter = new THREE.Vector3();
  const walkers = new Map<number, Walker>();
  const carrierAnchors = new Map<number, CarrierAnchor>();

  for (const source of Object.values(SOURCES)) {
    if (source.kind !== "field") continue;
    const soil = createSoil(source.columns * source.spacing, source.rows * source.spacing);
    soil.position.set(source.center.x, 0, source.center.z);
    addToSite(source.id, soil);
  }
  for (const pen of idsOf(PEN_AREAS)) {
    const area = PEN_AREAS[pen];
    const penGround = new THREE.Mesh(
      new THREE.PlaneGeometry(area.halfWidth * 2, area.halfDepth * 2).rotateX(-Math.PI / 2),
      pixelMaterial("speckle", PEN_GROUND, area.halfWidth * 2, area.halfDepth * 2),
    );
    penGround.position.set(area.x, 0.012, area.z);
    penGround.receiveShadow = true;
    addToSite(pen, penGround);
    addToSite(pen, createFence(PEN_FENCES[pen]));
  }
  const coopGround = new THREE.Mesh(
    new THREE.PlaneGeometry(COOP_AREA.halfWidth * 2, COOP_AREA.halfDepth * 2).rotateX(-Math.PI / 2),
    pixelMaterial("speckle", COOP_GROUND, COOP_AREA.halfWidth * 2, COOP_AREA.halfDepth * 2),
  );
  coopGround.position.set(COOP_AREA.x, 0.012, COOP_AREA.z);
  coopGround.receiveShadow = true;
  addToSite("coop", coopGround);
  const henHouse = createHenHouse();
  henHouse.position.set(COOP_HOUSE.x, 0, COOP_HOUSE.z);
  addToSite("coop", henHouse);

  const plants: PlantVisual[] = [];
  const cows: CowVisual[] = [];
  const trees: TreeVisual[] = [];
  const hens: HenVisual[] = [];
  world.producers.forEach((producer, index) => {
    const kind = SOURCES[producer.source].kind;
    if (kind === "pen") {
      const rig = createCow();
      rig.root.position.set(producer.position.x, 0, producer.position.z);
      rig.root.rotation.y = index * 1.9;
      addToSite(producer.source, rig.root);
      cows.push({ producer, rig, phase: index * 1.3, readyFor: SITE_POP_SECONDS });
      return;
    }
    if (kind === "orchard") {
      const rig = createAppleTree();
      rig.root.position.set(producer.position.x, 0, producer.position.z);
      rig.root.rotation.y = index * 1.3;
      addToSite(producer.source, rig.root);
      trees.push({ producer, rig, readyFor: SITE_POP_SECONDS });
      return;
    }
    if (kind === "coop") {
      const rig = createHen();
      rig.root.position.set(producer.position.x, 0, producer.position.z);
      rig.root.rotation.y = index * 2.3;
      addToSite(producer.source, rig.root);
      hens.push({ producer, rig, phase: index * 0.9, readyFor: SITE_POP_SECONDS });
      return;
    }
    const rig = createPlant();
    rig.root.position.set(producer.position.x, 0, producer.position.z);
    rig.root.rotation.y = index * 2.4;
    scene.add(rig.root);
    plants.push({
      producer,
      rig,
      swayPhase: index * 0.7,
      shown: world.openSites.has(producer.source),
      ripeFor: RIPEN_POP_SECONDS,
    });
  });

  const stationRigs: StationRig[] = world.stations.map((station) => {
    const rig = createStationRig(station.spec.id);
    rig.root.position.set(station.spec.body.x, 0, station.spec.body.z);
    addToSite(station.spec.id, rig.root);
    return rig;
  });

  const signage: SignageVisual[] = [];
  for (const counter of Object.values(COUNTERS)) {
    const root = createCounter(COUNTER_STRIPES[counter.id]);
    root.position.set(counter.body.x, 0, counter.body.z);
    addToSite(counter.id, root);
    const rig = createStandSignage(COUNTER_STRIPES[counter.id]);
    rig.root.position.set(counter.body.x, 0, counter.body.z);
    addToSite(counter.id, rig.root);
    // Tiers already bought in a restored save start fully grown instead of popping in.
    signage.push({ counter: counter.id, rig, tierAges: rig.tiers.map(() => SITE_POP_SECONDS) });
  }
  for (const cashPad of CASH_PADS) {
    addToSite(cashPad.site, createPad(cashPad.rect, { title: "COLLECT", value: "CASH", accent: KIND_ACCENTS.cash, progress: 0 }).mesh);
  }
  for (const pad of Object.values(PADS)) addToSite(PILE_SITES[pad.pile], createPad(pad.rect, padArt(pad)).mesh);

  const truck = createTruck();
  const truckBay = PILE_SPOTS.dock;
  truck.root.position.set(truckBay.x, 0, truckBay.z);
  addToSite("dock", truck.root);
  let truckOffsetX = 0;

  const signFrame = createSignFrame();
  signFrame.position.set(ORDER_SIGN.x, 0, ORDER_SIGN.z);
  addToSite("board", signFrame);
  const signFace = createSignFace(SIGN_FACE_WIDTH, SIGN_FACE_HEIGHT);
  signFace.mesh.position.set(ORDER_SIGN.x, SIGN_FACE_CENTER_Y, ORDER_SIGN.z);
  addToSite("board", signFace.mesh);
  addToSite("board", createPad(ORDER_PAD, { title: "HAND IN", value: "ORDERS", accent: UNLOCK_ACCENT, progress: 0 }).mesh);
  let shownSign = "";

  const trashBin = createTrashBin();
  trashBin.root.position.set(TRASH_BIN.x, 0, TRASH_BIN.z);
  scene.add(trashBin.root);
  const trashPad = createPad(TRASH_PAD, trashArt(0));
  scene.add(trashPad.mesh);
  let shownTrashProgress = 0;

  const effects = createEffects(scene);
  const lastDustAt = new THREE.Vector3(world.player.position.x, 0, world.player.position.z);
  const effectPoint = new THREE.Vector3();
  let lastSparkleAt = 0;

  const unlockPads: UnlockPad[] = Object.values(UNLOCKS).map((spec) => {
    const label = createPad(spec.pad, unlockArt(spec, 0));
    scene.add(label.mesh);
    return { spec, label, shownPaid: 0 };
  });

  const upgradePads: UpgradePad[] = Object.values(UPGRADES).map((spec) => {
    const label = createPad(spec.pad, upgradeArt(world, spec));
    scene.add(label.mesh);
    return { spec, label, shownState: "" };
  });

  const guide = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 0.7, 4).rotateX(Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xff9a2e, emissive: 0xff7a00, emissiveIntensity: 0.5 }),
  );
  guide.visible = false;
  scene.add(guide);

  const fullBadge = createBadge("MAX", "#e0504a");
  fullBadge.visible = false;
  scene.add(fullBadge);

  const cameraFocus = new THREE.Vector3(world.player.position.x, 0, world.player.position.z);
  const lookTarget = new THREE.Vector3();
  const payTarget = new THREE.Vector3();
  let elapsed = 0;

  const sellPad = createPad(SELL_FARM_PAD, sellArt(0, 0));
  sellPad.mesh.visible = false;
  scene.add(sellPad.mesh);
  let shownSell = "";

  const scooter = createScooter();
  scooter.root.position.y = -SCOOTER_DECK_HEIGHT;
  scooter.root.visible = false;
  player.rig.root.add(scooter.root);

  const vipBadges = new Map<number, THREE.Sprite>();
  const badgedVips = new Set<number>();

  function walkerFor(id: number, shirt: number, gear: { hat: boolean; basket: boolean }, position: Readonly<Point>): Walker {
    let walker = walkers.get(id);
    if (!walker) {
      walker = createWalker(createCharacter(shirt, gear), gear.basket ? STACK_BASE_LOCAL : CARRY_BASE_LOCAL, position, 0);
      scene.add(walker.rig.root);
      walkers.set(id, walker);
    }
    return walker;
  }

  function updateCarriers(dt: number): void {
    carrierAnchors.clear();
    for (const customer of world.customers) {
      const shirt = customer.vip ? VIP_SHIRT : CUSTOMER_SHIRTS[customer.id % CUSTOMER_SHIRTS.length];
      const walker = walkerFor(customer.id, shirt, { hat: false, basket: false }, customer.position);
      animateWalker(walker, customer.position, customer.facing, dt);
      if (customer.carried.length > 0) {
        walker.rig.leftArm.rotation.x = HOLDING_ARM_ANGLE;
        walker.rig.rightArm.rotation.x = HOLDING_ARM_ANGLE;
      }
      carrierAnchors.set(customer.id, walker.carry);
    }
    for (const worker of world.workers) {
      const walker = walkerFor(worker.id, WORKER_SHIRTS[worker.spec.id], { hat: true, basket: true }, worker.position);
      animateWalker(walker, worker.position, worker.facing, dt);
      carrierAnchors.set(worker.id, walker.carry);
    }
    for (const [id, walker] of walkers) {
      if (carrierAnchors.has(id)) continue;
      scene.remove(walker.rig.root);
      walkers.delete(id);
    }
  }

  /** A floating VIP tag over each VIP still waiting, pulsing harder as patience runs out. */
  function updateVipBadges(): void {
    badgedVips.clear();
    for (const customer of world.customers) {
      const walker = walkers.get(customer.id);
      if (!customer.vip || customer.state === "leaving" || !walker) continue;
      let badge = vipBadges.get(customer.id);
      if (!badge) {
        badge = createBadge("VIP", VIP_BADGE_COLOR);
        scene.add(badge);
        vipBadges.set(customer.id, badge);
      }
      const urgent = customer.state === "queueing" && customer.patience < VIP_URGENT_SECONDS;
      const pulse = urgent ? 1 + 0.18 * Math.sin(elapsed * 14) : 1 + 0.05 * Math.sin(elapsed * 4);
      badge.position.copy(walker.rig.root.position).setY(VIP_BADGE_HEIGHT);
      badge.scale.set(BADGE_SIZE.x * pulse, BADGE_SIZE.y * pulse, 1);
      badgedVips.add(customer.id);
    }
    for (const [id, badge] of vipBadges) {
      if (badgedVips.has(id)) continue;
      scene.remove(badge);
      vipBadges.delete(id);
    }
  }

  /** Stands the player on the scooter: lifted onto the deck, feet planted, hands on the bar, wheels rolling. */
  function rideScooter(dt: number): void {
    const riding = isUnlocked(world, "scooter");
    scooter.root.visible = riding;
    if (!riding) return;
    const { rig } = player;
    rig.root.position.y = SCOOTER_DECK_HEIGHT;
    rig.body.position.y = 0;
    rig.leftLeg.rotation.x = SCOOTER_LEG_SPREAD;
    rig.rightLeg.rotation.x = -SCOOTER_LEG_SPREAD;
    rig.leftArm.rotation.x = HOLDING_ARM_ANGLE;
    rig.rightArm.rotation.x = HOLDING_ARM_ANGLE;
    player.carry.base.y += SCOOTER_DECK_HEIGHT;
    const rolled = Math.hypot(world.player.velocity.x, world.player.velocity.z) * dt;
    for (const wheel of scooter.wheels) wheel.rotation.x += rolled / SCOOTER_WHEEL_RADIUS;
  }

  function updateSellPad(): void {
    const stars = starsForSale(world);
    sellPad.mesh.visible = stars >= 1;
    if (stars < 1) return;
    const art = sellArt(stars, world.sellHold);
    const key = `${stars}:${art.progress.toFixed(2)}`;
    if (key === shownSell) return;
    drawPad(sellPad, art);
    shownSell = key;
  }

  function updateHens(dt: number): void {
    for (const hen of hens) {
      const ready = hen.producer.growth >= 1;
      hen.readyFor = ready ? Math.max(0, hen.readyFor) + dt : -1;
      // Only the downward half of the wave pecks, so the hen pauses with its head up between pecks.
      hen.rig.head.rotation.z = -Math.max(0, Math.sin(elapsed * 3 + hen.phase)) * HEN_PECK;
      hen.rig.egg.visible = ready;
      if (ready) hen.rig.egg.scale.setScalar(HEN_EGG_SCALE * (1 + popAmount(hen.readyFor, RIPEN_POP_SECONDS, 0.5)));
    }
  }

  function updateSites(dt: number): void {
    for (const [site, visual] of sites) {
      const open = world.openSites.has(site);
      if (open) visual.shownFor = Math.max(0, visual.shownFor) + dt;
      const scale = sitePopScale(visual.shownFor);
      for (const object of visual.objects) {
        object.visible = open;
        object.scale.setScalar(scale);
      }
    }
  }

  function updatePlants(dt: number): void {
    for (const visual of plants) {
      const { producer, rig } = visual;
      const open = world.openSites.has(producer.source);
      rig.root.visible = open;
      if (!open) continue;
      if (!visual.shown) {
        visual.shown = true;
        visual.ripeFor = 0;
      }
      const ripe = producer.growth >= 1;
      if (ripe && visual.ripeFor < 0) {
        visual.ripeFor = 0;
        for (const ear of rig.ears) ear.material = EAR_RIPE;
      } else if (!ripe && visual.ripeFor >= 0) {
        visual.ripeFor = -1;
        for (const ear of rig.ears) ear.material = EAR_GROWING;
      }
      if (!ripe) {
        const size = GROWING_MIN_SCALE + (1 - GROWING_MIN_SCALE) * producer.growth * 0.8;
        rig.root.scale.setScalar(size);
        rig.root.rotation.z = 0;
        continue;
      }
      visual.ripeFor += dt;
      const pop = popAmount(visual.ripeFor, RIPEN_POP_SECONDS, RIPEN_POP_AMOUNT);
      rig.root.scale.set(1 + pop * 0.5, 1 + pop, 1 + pop * 0.5);
      rig.root.rotation.z = Math.sin(elapsed * 1.8 + visual.swayPhase) * RIPE_SWAY;
    }
  }

  function updateCows(dt: number): void {
    for (const cow of cows) {
      const ready = cow.producer.growth >= 1;
      cow.readyFor = ready ? Math.max(0, cow.readyFor) + dt : -1;
      cow.rig.head.rotation.z = Math.sin(elapsed * 1.3 + cow.phase) * COW_HEAD_BOB - COW_HEAD_BOB;
      const marker = cow.rig.milkMarker;
      marker.visible = ready;
      if (!ready) continue;
      marker.position.y = COW_MARKER_HEIGHT + Math.sin(elapsed * 3 + cow.phase) * COW_MARKER_BOB;
      marker.rotation.y += dt * 2;
      const pop = popAmount(cow.readyFor, RIPEN_POP_SECONDS, 0.5);
      marker.scale.setScalar(COW_MARKER_SCALE * (1 + pop));
    }
  }

  function updateSignage(dt: number): void {
    for (const sign of signage) {
      const level = marketingLevel(world, sign.counter);
      sign.rig.tiers.forEach((tier, index) => {
        const shown = level >= index + 2;
        tier.visible = shown;
        sign.tierAges[index] = shown ? sign.tierAges[index] + dt : 0;
        if (shown) tier.scale.setScalar(sitePopScale(sign.tierAges[index]));
      });
      sign.rig.balloons.forEach((balloon, index) => {
        balloon.rotation.z = Math.sin(elapsed * BALLOON_SWAY_RATE + index * 2.1) * BALLOON_SWAY;
        balloon.rotation.x = Math.cos(elapsed * BALLOON_SWAY_RATE * 0.7 + index) * BALLOON_SWAY * 0.6;
      });
    }
  }

  function updateTrash(dt: number): void {
    const art = trashArt(world.trashHold);
    if (art.progress !== shownTrashProgress) {
      drawPad(trashPad, art);
      shownTrashProgress = art.progress;
    }
    const lidTarget = art.progress >= 1 && world.stack.length > 0 ? BIN_LID_OPEN : 0;
    trashBin.lid.rotation.x += (lidTarget - trashBin.lid.rotation.x) * (1 - Math.exp(-BIN_LID_RATE * dt));
  }

  function updateTrees(dt: number): void {
    for (const tree of trees) {
      const ready = tree.producer.growth >= 1;
      tree.readyFor = ready ? Math.max(0, tree.readyFor) + dt : -1;
      tree.rig.apples.visible = ready;
      if (ready) tree.rig.apples.scale.setScalar(1 + popAmount(tree.readyFor, RIPEN_POP_SECONDS, 0.4));
    }
  }

  function updateOrderSign(): void {
    if (!world.openSites.has("board")) return;
    const text = orderSignText(world);
    const key = `${text.heading}|${text.body}|${text.footer}`;
    if (key === shownSign) return;
    drawSign(signFace, text);
    shownSign = key;
  }

  function updateEffects(dt: number): void {
    for (const event of world.events) {
      if (event.type === "unlock") {
        effects.confetti(effectPoint.set(event.at.x, CONFETTI_HEIGHT, event.at.z));
      } else if (event.type === "cash" && elapsed - lastSparkleAt >= SPARKLE_GAP_SECONDS) {
        lastSparkleAt = elapsed;
        effects.sparkle(playerCenter);
      }
    }
    const feet = player.rig.root.position;
    if (feet.distanceTo(lastDustAt) >= DUST_STEP) {
      lastDustAt.copy(feet);
      effects.dust(effectPoint.set(feet.x, 0.12, feet.z));
    }
    effects.update(dt);
  }

  function updatePurchasePads(): void {
    for (const pad of unlockPads) {
      const offered = isUnlockOffered(world, pad.spec);
      pad.label.mesh.visible = offered;
      if (!offered) continue;
      const paid = world.unlockPaid[pad.spec.id];
      if (paid !== pad.shownPaid) {
        drawPad(pad.label, unlockArt(pad.spec, paid));
        pad.shownPaid = paid;
      }
      pad.label.mesh.scale.setScalar(1 + PAD_PULSE * Math.sin(elapsed * 4));
    }
    for (const pad of upgradePads) {
      const offered = isUpgradeOffered(world, pad.spec);
      pad.label.mesh.visible = offered;
      if (!offered) continue;
      const state = `${world.upgradeLevels[pad.spec.id]}:${world.upgradePaid[pad.spec.id]}`;
      if (state !== pad.shownState) {
        drawPad(pad.label, upgradeArt(world, pad.spec));
        pad.shownState = state;
      }
    }
    for (const event of world.events) {
      if (event.type !== "pay") continue;
      items.launch("cash", playerCenter, payTarget.set(event.at.x, 0.1, event.at.z));
    }
  }

  function updateGuide(dt: number): void {
    const target = guideTarget(world);
    guide.visible = target !== null;
    if (!target) return;
    const follow = 1 - Math.exp(-GUIDE_FOLLOW_RATE * dt);
    guide.position.x += (target.x - guide.position.x) * follow;
    guide.position.z += (target.z - guide.position.z) * follow;
    guide.position.y = GUIDE_HEIGHT + Math.sin(elapsed * 5) * GUIDE_BOB;
    guide.rotation.y += dt * 2;
  }

  function updateCamera(dt: number): void {
    const follow = 1 - Math.exp(-CAMERA_FOLLOW_RATE * dt);
    cameraFocus.x += (world.player.position.x - cameraFocus.x) * follow;
    cameraFocus.z += (world.player.position.z - cameraFocus.z) * follow;
    const distanceScale = camera.aspect < 1 ? PORTRAIT_CAMERA_SCALE : 1;
    camera.position.copy(cameraFocus).addScaledVector(CAMERA_OFFSET, distanceScale);
    camera.lookAt(lookTarget.copy(cameraFocus).setY(CAMERA_LOOK_HEIGHT));
    sun.position.copy(cameraFocus).add(SUN_OFFSET);
    sun.target.position.copy(cameraFocus);
  }

  return {
    update(dt) {
      elapsed += dt;
      animateWalker(player, world.player.position, world.player.facing, dt);
      rideScooter(dt);
      playerCenter.copy(player.rig.root.position).setY(PLAYER_CENTER_HEIGHT);
      updateCarriers(dt);
      updateVipBadges();
      updateSites(dt);
      updatePlants(dt);
      updateCows(dt);
      updateHens(dt);
      updateTrees(dt);
      updateSellPad();
      updateTrash(dt);
      updateSignage(dt);
      updateOrderSign();
      updateEffects(dt);
      world.stations.forEach((station, index) => stationRigs[index].animate(station.working, dt, elapsed));
      const nextTruckOffset = truckOffset(world.truck.awaySeconds);
      for (const wheel of truck.wheels) wheel.rotation.z -= (nextTruckOffset - truckOffsetX) / TRUCK_WHEEL_RADIUS;
      truckOffsetX = nextTruckOffset;
      truck.root.position.x = truckBay.x + truckOffsetX;
      updatePurchasePads();
      items.update(world, { stack: player.carry, playerCenter, carriers: carrierAnchors, truckOffsetX }, dt);

      fullBadge.visible = world.stack.length >= world.stackCapacity;
      if (fullBadge.visible) {
        const pulse = 1 + 0.08 * Math.sin(elapsed * 10);
        fullBadge.position.copy(items.stackTop).setY(items.stackTop.y + BADGE_LIFT);
        fullBadge.scale.set(BADGE_SIZE.x * pulse, BADGE_SIZE.y * pulse, 1);
      }
      updateGuide(dt);
      updateCamera(dt);
    },
  };
}
