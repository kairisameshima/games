import * as THREE from "three";
import { PILE_IDS, PILE_SPOTS, type ItemKind, type PileId, type Point3 } from "../sim/layout.ts";
import type { World } from "../sim/world.ts";
import { lerpAngle } from "./math.ts";
import { COUNTER_TOP_Y, ITEM_SHAPES, TRUCK_BED_HEIGHT, createItemObject } from "./models.ts";

export interface CarrierAnchor {
  readonly base: THREE.Vector3;
  yaw: number;
}

export interface ItemAnchors {
  readonly stack: CarrierAnchor;
  /** Collected cash flies here. */
  readonly playerCenter: THREE.Vector3;
  /** Customers and workers, keyed by their id, holding their own straight stacks. */
  readonly carriers: ReadonlyMap<number, CarrierAnchor>;
  /** How far the truck has driven from its bay; the dock pile rides on its bed. */
  readonly truckOffsetX: number;
}

export interface ItemLayer {
  /** The point just above the highest stacked item. */
  readonly stackTop: THREE.Vector3;
  update(world: World, anchors: ItemAnchors, dt: number): void;
  /** A purely visual item that flies from `from` to `to` and vanishes, such as cash paid into an unlock. */
  launch(kind: ItemKind, from: THREE.Vector3, to: THREE.Vector3): void;
}

interface Flight {
  readonly from: THREE.Vector3;
  readonly fromYaw: number;
  elapsed: number;
}

interface ItemVisual {
  readonly object: THREE.Group;
  readonly kind: ItemKind;
  readonly position: THREE.Vector3;
  yaw: number;
  /** The container this visual last flew into. A change starts a new flight. */
  container: string;
  flight: Flight | null;
  secondsSinceLanding: number;
  grown: number;
}

interface DepartingItem {
  readonly object: THREE.Group;
  readonly from: THREE.Vector3;
  /** null means the player, whose position moves while the item is in the air. */
  readonly toward: THREE.Vector3 | null;
  elapsed: number;
}

interface StackSlot {
  readonly position: THREE.Vector3;
  readonly velocity: THREE.Vector3;
}

interface PileGrid {
  readonly columns: number;
  readonly rows: number;
  readonly baseY: number;
}

const STACK_CONTAINER = "stack";
const PILE_GRIDS: Record<PileId, PileGrid> = {
  "mill-in": { columns: 2, rows: 2, baseY: 0 },
  "mill-out": { columns: 2, rows: 2, baseY: 0 },
  "oven-in": { columns: 2, rows: 2, baseY: 0 },
  "oven-out": { columns: 2, rows: 2, baseY: 0 },
  "press-in": { columns: 3, rows: 2, baseY: 0 },
  "press-out": { columns: 2, rows: 2, baseY: 0 },
  "kitchen-bread": { columns: 2, rows: 2, baseY: 0 },
  "kitchen-cheese": { columns: 2, rows: 2, baseY: 0 },
  "kitchen-out": { columns: 2, rows: 2, baseY: 0 },
  "juicer-in": { columns: 2, rows: 2, baseY: 0 },
  "juicer-out": { columns: 2, rows: 2, baseY: 0 },
  "pie-apple": { columns: 2, rows: 2, baseY: 0 },
  "pie-flour": { columns: 2, rows: 2, baseY: 0 },
  "pie-out": { columns: 2, rows: 2, baseY: 0 },
  "cake-egg": { columns: 2, rows: 2, baseY: 0 },
  "cake-flour": { columns: 2, rows: 2, baseY: 0 },
  "cake-milk": { columns: 2, rows: 2, baseY: 0 },
  "cake-out": { columns: 2, rows: 2, baseY: 0 },
  bakery: { columns: 3, rows: 2, baseY: COUNTER_TOP_Y },
  "bakery-pie": { columns: 3, rows: 2, baseY: COUNTER_TOP_Y },
  deli: { columns: 3, rows: 2, baseY: COUNTER_TOP_Y },
  cafe: { columns: 3, rows: 2, baseY: COUNTER_TOP_Y },
  "cafe-cake": { columns: 2, rows: 2, baseY: COUNTER_TOP_Y },
  stall: { columns: 3, rows: 2, baseY: COUNTER_TOP_Y },
  "pack-bread": { columns: 2, rows: 2, baseY: 0 },
  "pack-cheese": { columns: 2, rows: 2, baseY: 0 },
  "pack-sandwich": { columns: 2, rows: 2, baseY: 0 },
  "pack-juice": { columns: 2, rows: 2, baseY: 0 },
  "pack-pie": { columns: 2, rows: 2, baseY: 0 },
  "pack-cake": { columns: 2, rows: 2, baseY: 0 },
  "packer-out": { columns: 2, rows: 2, baseY: 0 },
  dock: { columns: 6, rows: 2, baseY: TRUCK_BED_HEIGHT },
  "bakery-cash": { columns: 3, rows: 3, baseY: 0.02 },
  "deli-cash": { columns: 3, rows: 3, baseY: 0.02 },
  "cafe-cash": { columns: 3, rows: 3, baseY: 0.02 },
  "stall-cash": { columns: 3, rows: 3, baseY: 0.02 },
  "dock-cash": { columns: 3, rows: 3, baseY: 0.02 },
  "board-cash": { columns: 3, rows: 3, baseY: 0.02 },
};
const PILE_GAP = 0.04;

const FLIGHT_SECONDS = 0.3;
const ARC_BASE_HEIGHT = 0.9;
const ARC_HEIGHT_PER_UNIT = 0.18;
const SETTLE_RATE = 28;
const GROW_SECONDS = 0.18;
const SPAWN_SCALE = 0.35;
const DEPART_SECONDS = 0.28;
const DEPART_ARC_HEIGHT = 0.6;
const DEPART_SHRINK_START = 0.4;

// Landing squash: a damped wobble of height against width.
const SQUASH_SECONDS = 0.5;
const SQUASH_DECAY = 9;
const SQUASH_FREQUENCY = 22;
const SQUASH_AMOUNT = 0.35;
const SQUASH_WIDEN = 0.6;

// Each stacked item springs toward the point straight above the basket, and higher items use softer
// springs, so the tower bends into a curve when the player starts, stops or turns, then wobbles upright.
// Springing toward the basket instead of the item below keeps sway from amplifying up a tall stack.
const STACK_BASE_STIFFNESS = 340;
const STACK_SOFTENING_PER_ITEM = 0.25;
const STACK_DAMPING_RATIO = 0.45;
// Drag against the ground makes the tower trail slightly while walking.
const STACK_DRAG = 4;
const STACK_MAX_LEAN_PER_ITEM = 0.09;
const STACK_TILT_GAIN = 1.6;
const STACK_MAX_TILT = 0.5;

// The whole stack compresses a little when an item lands on it.
const BOUNCE_STIFFNESS = 260;
const BOUNCE_DAMPING = 14;
const BOUNCE_KICK = 1.6;
const BOUNCE_LIMIT = 0.2;

const MIN_STEP_SECONDS = 1 / 240;
// Springs integrate in fixed small steps so slow frames do not stretch or destabilize them.
const SPRING_STEP_SECONDS = 1 / 240;

const UP = new THREE.Vector3(0, 1, 0);
const yawRotation = new THREE.Quaternion();
const tiltRotation = new THREE.Quaternion();
const tiltAxis = new THREE.Vector3();
const pileTarget = new THREE.Vector3();

export function createItemLayer(scene: THREE.Scene): ItemLayer {
  const visuals = new Map<number, ItemVisual>();
  const departing: DepartingItem[] = [];
  const slots: StackSlot[] = [];
  const previousBase = new THREE.Vector3();
  const baseVelocity = new THREE.Vector3();
  const stackTop = new THREE.Vector3();
  const bounce = { offset: 0, velocity: 0 };
  let hasPreviousBase = false;

  function spawnVisual(id: number, kind: ItemKind, from: Point3): ItemVisual {
    const object = createItemObject(kind);
    object.position.set(from.x, from.y, from.z);
    object.scale.setScalar(SPAWN_SCALE);
    scene.add(object);
    const visual: ItemVisual = {
      object,
      kind,
      position: object.position.clone(),
      yaw: 0,
      container: "",
      flight: null,
      secondsSinceLanding: Infinity,
      grown: 0,
    };
    visuals.set(id, visual);
    return visual;
  }

  /** Items that never had a spawn event, such as ones restored from a save, pop in at their spot. */
  function visualFor(world: World, id: number, spot: Point3): ItemVisual | null {
    const existing = visuals.get(id);
    if (existing) return existing;
    const kind = world.items.get(id)?.kind;
    return kind ? spawnVisual(id, kind, spot) : null;
  }

  function handleEvents(world: World): void {
    for (const event of world.events) {
      if (event.type === "spawn") {
        const item = world.items.get(event.itemId);
        if (item) spawnVisual(event.itemId, item.kind, event.from);
      } else if (event.type === "remove") {
        const visual = visuals.get(event.itemId);
        if (!visual) continue;
        visuals.delete(event.itemId);
        const toward = event.toward === "player" ? null : new THREE.Vector3(event.toward.x, event.toward.y, event.toward.z);
        departing.push({ object: visual.object, from: visual.position.clone(), toward, elapsed: 0 });
      }
    }
  }

  function place(
    visual: ItemVisual,
    target: THREE.Vector3,
    yaw: number,
    tilt: THREE.Quaternion | null,
    container: string,
    dt: number,
  ): void {
    if (visual.container !== container) {
      visual.flight = { from: visual.position.clone(), fromYaw: visual.yaw, elapsed: 0 };
      visual.container = container;
    }
    const flight = visual.flight;
    if (flight) {
      flight.elapsed += dt;
      const progress = Math.min(1, flight.elapsed / FLIGHT_SECONDS);
      const eased = 1 - (1 - progress) ** 3;
      const arcHeight = ARC_BASE_HEIGHT + flight.from.distanceTo(target) * ARC_HEIGHT_PER_UNIT;
      visual.position.lerpVectors(flight.from, target, eased);
      visual.position.y += arcHeight * 4 * progress * (1 - progress);
      // One full spin that unwinds as the item lands.
      visual.yaw = lerpAngle(flight.fromYaw, yaw, eased) + (1 - eased) * Math.PI * 2;
      if (progress >= 1) {
        visual.flight = null;
        visual.secondsSinceLanding = 0;
        if (container === STACK_CONTAINER) bounce.velocity -= BOUNCE_KICK;
      }
    } else {
      visual.position.lerp(target, 1 - Math.exp(-SETTLE_RATE * dt));
      visual.yaw = yaw;
      visual.secondsSinceLanding += dt;
    }
    visual.grown = Math.min(1, visual.grown + dt / GROW_SECONDS);

    const { object } = visual;
    object.position.copy(visual.position);
    yawRotation.setFromAxisAngle(UP, visual.yaw);
    if (tilt && !visual.flight) object.quaternion.multiplyQuaternions(tilt, yawRotation);
    else object.quaternion.copy(yawRotation);
    const since = visual.secondsSinceLanding;
    const squash =
      since < SQUASH_SECONDS ? Math.exp(-SQUASH_DECAY * since) * Math.cos(SQUASH_FREQUENCY * since) * SQUASH_AMOUNT : 0;
    const size = SPAWN_SCALE + (1 - SPAWN_SCALE) * visual.grown;
    object.scale.set(size * (1 + squash * SQUASH_WIDEN), size * (1 - squash), size * (1 + squash * SQUASH_WIDEN));
  }

  function updateBounce(dt: number): void {
    const substeps = Math.ceil(dt / SPRING_STEP_SECONDS);
    const step = dt / substeps;
    for (let substep = 0; substep < substeps; substep += 1) {
      const acceleration = -BOUNCE_STIFFNESS * bounce.offset - BOUNCE_DAMPING * bounce.velocity;
      bounce.velocity += acceleration * step;
      bounce.offset = Math.min(BOUNCE_LIMIT, Math.max(-BOUNCE_LIMIT, bounce.offset + bounce.velocity * step));
    }
  }

  /** Advances the slot springs over `dt` in small fixed steps, with the base sliding from its last position to `base`. */
  function simulateSlots(count: number, base: THREE.Vector3, dt: number): void {
    if (!hasPreviousBase) {
      previousBase.copy(base);
      hasPreviousBase = true;
    }
    slots.length = Math.min(slots.length, count);
    baseVelocity.subVectors(base, previousBase).divideScalar(dt);
    const substeps = Math.ceil(dt / SPRING_STEP_SECONDS);
    const step = dt / substeps;
    for (let substep = 1; substep <= substeps; substep += 1) {
      const baseX = previousBase.x + (base.x - previousBase.x) * (substep / substeps);
      const baseZ = previousBase.z + (base.z - previousBase.z) * (substep / substeps);
      for (let index = 0; index < count; index += 1) {
        let slot = slots[index];
        if (!slot) {
          slot = {
            position: new THREE.Vector3(baseX, 0, baseZ),
            velocity: new THREE.Vector3(baseVelocity.x, 0, baseVelocity.z),
          };
          slots[index] = slot;
        }
        const stiffness = STACK_BASE_STIFFNESS / (1 + index * STACK_SOFTENING_PER_ITEM);
        const damping = 2 * STACK_DAMPING_RATIO * Math.sqrt(stiffness);
        const accelerationX =
          stiffness * (baseX - slot.position.x) -
          damping * (slot.velocity.x - baseVelocity.x) -
          STACK_DRAG * slot.velocity.x;
        const accelerationZ =
          stiffness * (baseZ - slot.position.z) -
          damping * (slot.velocity.z - baseVelocity.z) -
          STACK_DRAG * slot.velocity.z;
        slot.velocity.x += accelerationX * step;
        slot.velocity.z += accelerationZ * step;
        slot.position.x += slot.velocity.x * step;
        slot.position.z += slot.velocity.z * step;

        const maxLean = STACK_MAX_LEAN_PER_ITEM * (index + 1);
        const leanX = slot.position.x - baseX;
        const leanZ = slot.position.z - baseZ;
        const lean = Math.hypot(leanX, leanZ);
        if (lean > maxLean) {
          slot.position.x = baseX + (leanX / lean) * maxLean;
          slot.position.z = baseZ + (leanZ / lean) * maxLean;
        }
      }
    }
    previousBase.copy(base);
  }

  function updateStack(world: World, anchor: CarrierAnchor, dt: number): void {
    const base = anchor.base;
    simulateSlots(world.stack.length, base, dt);
    const compression = 1 + bounce.offset;
    let height = base.y;
    let belowX = base.x;
    let belowZ = base.z;
    world.stack.forEach((id, index) => {
      const slot = slots[index];
      const kind = world.items.get(id)?.kind;
      if (!kind) return;
      const itemHeight = ITEM_SHAPES[kind].height * compression;
      slot.position.y = height + itemHeight / 2;
      height += itemHeight;

      const leanX = slot.position.x - belowX;
      const leanZ = slot.position.z - belowZ;
      const lean = Math.hypot(leanX, leanZ);
      if (lean > 1e-5) {
        const angle = Math.min(STACK_MAX_TILT, Math.atan2(lean, ITEM_SHAPES[kind].height) * STACK_TILT_GAIN);
        tiltAxis.set(leanZ / lean, 0, -leanX / lean);
        tiltRotation.setFromAxisAngle(tiltAxis, angle);
      } else {
        tiltRotation.identity();
      }
      const visual = visualFor(world, id, slot.position);
      if (visual) place(visual, slot.position, anchor.yaw, tiltRotation, STACK_CONTAINER, dt);
      belowX = slot.position.x;
      belowZ = slot.position.z;
    });
    stackTop.set(belowX, height, belowZ);
  }

  function updatePiles(world: World, anchors: ItemAnchors, dt: number): void {
    for (const pileId of PILE_IDS) {
      const spot = PILE_SPOTS[pileId];
      const shiftX = pileId === "dock" ? anchors.truckOffsetX : 0;
      const grid = PILE_GRIDS[pileId];
      const perLayer = grid.columns * grid.rows;
      world.piles[pileId].forEach((id, index) => {
        const kind = world.items.get(id)?.kind;
        if (!kind) return;
        const shape = ITEM_SHAPES[kind];
        const layer = Math.floor(index / perLayer);
        const cell = index % perLayer;
        const column = cell % grid.columns;
        const row = Math.floor(cell / grid.columns);
        pileTarget.set(
          spot.x + shiftX + (column - (grid.columns - 1) / 2) * (shape.width + PILE_GAP),
          grid.baseY + (layer + 0.5) * shape.height,
          spot.z + (row - (grid.rows - 1) / 2) * (shape.depth + PILE_GAP),
        );
        const visual = visualFor(world, id, pileTarget);
        if (!visual) return;
        place(visual, pileTarget, 0, null, pileId, dt);
      });
    }
  }

  function placeCarried(
    world: World,
    carrierId: number,
    carried: readonly number[],
    anchors: ItemAnchors,
    dt: number,
  ): void {
    const anchor = anchors.carriers.get(carrierId);
    if (!anchor) return;
    let height = anchor.base.y;
    for (const id of carried) {
      const kind = world.items.get(id)?.kind;
      if (!kind) continue;
      const itemHeight = ITEM_SHAPES[kind].height;
      pileTarget.set(anchor.base.x, height + itemHeight / 2, anchor.base.z);
      const visual = visualFor(world, id, pileTarget);
      if (!visual) continue;
      height += itemHeight;
      place(visual, pileTarget, anchor.yaw, null, `carrier-${carrierId}`, dt);
    }
  }

  function updateCarried(world: World, anchors: ItemAnchors, dt: number): void {
    for (const customer of world.customers) placeCarried(world, customer.id, customer.carried, anchors, dt);
    for (const worker of world.workers) placeCarried(world, worker.id, worker.carried, anchors, dt);
  }

  function updateDeparting(anchors: ItemAnchors, dt: number): void {
    for (let index = departing.length - 1; index >= 0; index -= 1) {
      const item = departing[index];
      item.elapsed += dt;
      const progress = Math.min(1, item.elapsed / DEPART_SECONDS);
      item.object.position.lerpVectors(item.from, item.toward ?? anchors.playerCenter, progress * progress);
      item.object.position.y += DEPART_ARC_HEIGHT * 4 * progress * (1 - progress);
      const shrink = Math.max(0, progress - DEPART_SHRINK_START) / (1 - DEPART_SHRINK_START);
      item.object.scale.setScalar(Math.max(0.001, 1 - shrink));
      if (progress < 1) continue;
      scene.remove(item.object);
      departing.splice(index, 1);
    }
  }

  return {
    stackTop,
    update(world, anchors, dt) {
      const step = Math.max(MIN_STEP_SECONDS, dt);
      handleEvents(world);
      updateBounce(step);
      updateStack(world, anchors.stack, step);
      updatePiles(world, anchors, step);
      updateCarried(world, anchors, step);
      updateDeparting(anchors, step);
    },
    launch(kind, from, to) {
      const object = createItemObject(kind);
      object.position.copy(from);
      scene.add(object);
      departing.push({ object, from: from.clone(), toward: to.clone(), elapsed: 0 });
    },
  };
}
