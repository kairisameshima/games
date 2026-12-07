import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import type { ItemKind, Rect } from "../sim/layout.ts";
import { pixelMaterial } from "./textures.ts";

export interface ItemShape {
  readonly width: number;
  readonly height: number;
  readonly depth: number;
}

export const ITEM_SHAPES: Record<ItemKind, ItemShape> = {
  wheat: { width: 0.5, height: 0.26, depth: 0.26 },
  flour: { width: 0.46, height: 0.24, depth: 0.34 },
  bread: { width: 0.46, height: 0.2, depth: 0.28 },
  cash: { width: 0.42, height: 0.09, depth: 0.22 },
  milk: { width: 0.22, height: 0.36, depth: 0.22 },
  cheese: { width: 0.4, height: 0.15, depth: 0.4 },
};

const COLORS = {
  wheat: 0xf2c94c,
  twine: 0x9a6b3a,
  sack: 0xf4efe1,
  sackBand: 0x6aa7d8,
  crust: 0xd98b3a,
  crumb: 0xf6d08a,
  bill: 0x4caf50,
  billBand: 0xf1f3e0,
  skin: 0xf5c9a0,
  pants: 0x3f5a8a,
  eye: 0x2b2118,
  straw: 0xe8c872,
  hatBand: 0xc0503a,
  basket: 0xa0703f,
  stone: 0xd8c8ab,
  roof: 0xb5523b,
  sail: 0xfaf3e3,
  darkWood: 0x6b4426,
  wood: 0xb07a45,
  lightWood: 0xc99560,
  brick: 0xa5583a,
  clay: 0xd27a4f,
  ovenMouth: 0x2b1a12,
  stripeRed: 0xe0504a,
  stripeWhite: 0xfbf4e6,
  stalk: 0x86b84a,
  earGrowing: 0xa9d16a,
  trunk: 0x7a5333,
  leaves: 0x4f9e4a,
  leavesLight: 0x66b85a,
  soil: 0x8a5a3b,
  milk: 0xfdfdf8,
  milkCap: 0x4f8fd8,
  cheese: 0xf5c542,
  cheeseHole: 0xd9a520,
  cowWhite: 0xf7f4ee,
  cowSpot: 0x2d2a26,
  cowNose: 0xf0a5a5,
  horn: 0xe9dcc0,
  fence: 0xd2a46e,
  pressWood: 0x9c6a3c,
  vat: 0xc99560,
  metal: 0x8c949c,
} as const;

const materials = new Map<number, THREE.MeshStandardMaterial>();

export function paint(color: number): THREE.MeshStandardMaterial {
  let material = materials.get(color);
  if (!material) {
    material = new THREE.MeshStandardMaterial({ color, roughness: 0.8 });
    materials.set(color, material);
  }
  return material;
}

export function solid(geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0): THREE.Mesh {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

const WHEAT_BUNDLE = new THREE.CylinderGeometry(0.13, 0.13, 0.5, 12).rotateZ(Math.PI / 2);
const WHEAT_TIE = new THREE.CylinderGeometry(0.138, 0.138, 0.08, 12).rotateZ(Math.PI / 2);
const FLOUR_SACK = new RoundedBoxGeometry(0.46, 0.24, 0.34, 2, 0.08);
const FLOUR_BAND = new THREE.BoxGeometry(0.465, 0.07, 0.345);
const BREAD_LOAF = new RoundedBoxGeometry(0.46, 0.2, 0.28, 3, 0.09);
const BREAD_SCORE = new THREE.BoxGeometry(0.04, 0.02, 0.2);
const BREAD_SCORE_OFFSETS = [-0.12, 0, 0.12];
const BREAD_SCORE_ANGLE = 0.5;
const CASH_BUNDLE = new THREE.BoxGeometry(0.42, 0.09, 0.22);
const CASH_BAND = new THREE.BoxGeometry(0.08, 0.095, 0.225);
const MILK_BOTTLE = new THREE.CylinderGeometry(0.1, 0.11, 0.3, 12).translate(0, -0.03, 0);
const MILK_CAP = new THREE.CylinderGeometry(0.07, 0.07, 0.06, 12).translate(0, 0.15, 0);
const CHEESE_WHEEL = new THREE.CylinderGeometry(0.2, 0.2, 0.15, 18);
const CHEESE_HOLE = new THREE.SphereGeometry(0.035, 8, 6);
const CHEESE_HOLE_SPOTS: readonly (readonly [number, number])[] = [
  [0.08, 0.05],
  [-0.09, 0.07],
  [0.02, -0.1],
];

export function createItemObject(kind: ItemKind): THREE.Group {
  const group = new THREE.Group();
  switch (kind) {
    case "wheat":
      group.add(solid(WHEAT_BUNDLE, paint(COLORS.wheat)), solid(WHEAT_TIE, paint(COLORS.twine)));
      break;
    case "flour":
      group.add(solid(FLOUR_SACK, paint(COLORS.sack)), solid(FLOUR_BAND, paint(COLORS.sackBand)));
      break;
    case "bread":
      group.add(solid(BREAD_LOAF, paint(COLORS.crust)));
      for (const offset of BREAD_SCORE_OFFSETS) {
        const score = solid(BREAD_SCORE, paint(COLORS.crumb), offset, ITEM_SHAPES.bread.height / 2, 0);
        score.rotation.y = BREAD_SCORE_ANGLE;
        group.add(score);
      }
      break;
    case "cash":
      group.add(solid(CASH_BUNDLE, paint(COLORS.bill)), solid(CASH_BAND, paint(COLORS.billBand)));
      break;
    case "milk":
      group.add(solid(MILK_BOTTLE, paint(COLORS.milk)), solid(MILK_CAP, paint(COLORS.milkCap)));
      break;
    case "cheese":
      group.add(solid(CHEESE_WHEEL, paint(COLORS.cheese)));
      for (const [x, z] of CHEESE_HOLE_SPOTS) {
        group.add(solid(CHEESE_HOLE, paint(COLORS.cheeseHole), x, ITEM_SHAPES.cheese.height / 2, z));
      }
      break;
  }
  return group;
}

export interface CharacterRig {
  readonly root: THREE.Group;
  readonly body: THREE.Group;
  readonly leftLeg: THREE.Group;
  readonly rightLeg: THREE.Group;
  readonly leftArm: THREE.Group;
  readonly rightArm: THREE.Group;
}

export interface CharacterGear {
  readonly hat: boolean;
  readonly basket: boolean;
}

const LEG = new THREE.CapsuleGeometry(0.09, 0.22, 4, 8).translate(0, -0.2, 0);
const ARM = new THREE.CapsuleGeometry(0.07, 0.26, 4, 8).translate(0, -0.18, 0);
const TORSO = new THREE.CapsuleGeometry(0.28, 0.32, 6, 12);
const HEAD = new THREE.SphereGeometry(0.25, 16, 12);
const EYE = new THREE.SphereGeometry(0.035, 8, 6);
const HAT_BRIM = new THREE.CylinderGeometry(0.4, 0.4, 0.04, 20);
const HAT_CROWN = new THREE.CylinderGeometry(0.18, 0.22, 0.2, 16);
const HAT_BAND = new THREE.CylinderGeometry(0.225, 0.225, 0.05, 16);
const BASKET_TRAY = new RoundedBoxGeometry(0.58, 0.08, 0.44, 2, 0.03);
const BASKET_STRAP = new THREE.BoxGeometry(0.06, 0.5, 0.04);

// The top of the basket tray, in the character's frame (it faces +z, so its back is -z).
export const STACK_BASE_LOCAL = new THREE.Vector3(0, 0.6, -0.52);
// Where customers hold their bread, in front of the chest.
export const CARRY_BASE_LOCAL = new THREE.Vector3(0, 0.72, 0.42);

function limb(geometry: THREE.BufferGeometry, color: number, x: number, y: number): THREE.Group {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, 0);
  pivot.add(solid(geometry, paint(color)));
  return pivot;
}

export function createCharacter(shirt: number, gear: CharacterGear): CharacterRig {
  const root = new THREE.Group();
  const body = new THREE.Group();
  const leftLeg = limb(LEG, COLORS.pants, -0.13, 0.42);
  const rightLeg = limb(LEG, COLORS.pants, 0.13, 0.42);
  const leftArm = limb(ARM, shirt, -0.34, 1.02);
  const rightArm = limb(ARM, shirt, 0.34, 1.02);
  body.add(
    solid(TORSO, paint(shirt), 0, 0.82, 0),
    solid(HEAD, paint(COLORS.skin), 0, 1.36, 0),
    solid(EYE, paint(COLORS.eye), -0.09, 1.4, 0.22),
    solid(EYE, paint(COLORS.eye), 0.09, 1.4, 0.22),
    leftArm,
    rightArm,
  );
  if (gear.hat) {
    body.add(
      solid(HAT_BRIM, paint(COLORS.straw), 0, 1.56, 0),
      solid(HAT_CROWN, paint(COLORS.straw), 0, 1.68, 0),
      solid(HAT_BAND, paint(COLORS.hatBand), 0, 1.62, 0),
    );
  }
  if (gear.basket) {
    body.add(
      solid(BASKET_TRAY, paint(COLORS.basket), 0, STACK_BASE_LOCAL.y - 0.04, STACK_BASE_LOCAL.z),
      solid(BASKET_STRAP, paint(COLORS.basket), -0.17, 0.85, -0.27),
      solid(BASKET_STRAP, paint(COLORS.basket), 0.17, 0.85, -0.27),
    );
  }
  root.add(body, leftLeg, rightLeg);
  return { root, body, leftLeg, rightLeg, leftArm, rightArm };
}

export interface StationRig {
  readonly root: THREE.Group;
  animate(working: boolean, dt: number, elapsed: number): void;
}

const MILL_WALLS = new RoundedBoxGeometry(2.0, 1.5, 1.6, 2, 0.08);
const MILL_ROOF = new THREE.ConeGeometry(1.55, 1.0, 4).rotateY(Math.PI / 4);
const MILL_DOOR = new THREE.BoxGeometry(0.5, 0.75, 0.04);
const MILL_HUB = new THREE.CylinderGeometry(0.14, 0.14, 0.18, 12).rotateX(Math.PI / 2);
const MILL_BLADE = new THREE.BoxGeometry(0.26, 1.05, 0.04).translate(0, 0.62, 0);
const MILL_BLADE_COUNT = 4;
const MILL_SPIN_SPEED = 5;
const SPIN_RESPONSE = 3;

export function createMill(): StationRig {
  const root = new THREE.Group();
  const blades = new THREE.Group();
  blades.position.set(0, 1.75, 0.92);
  blades.add(solid(MILL_HUB, paint(COLORS.darkWood)));
  for (let index = 0; index < MILL_BLADE_COUNT; index += 1) {
    const blade = solid(MILL_BLADE, paint(COLORS.sail));
    blade.rotation.z = (index * Math.PI * 2) / MILL_BLADE_COUNT;
    blades.add(blade);
  }
  root.add(
    solid(MILL_WALLS, pixelMaterial("bricks", COLORS.stone, 2, 1.5), 0, 0.75, 0),
    solid(MILL_ROOF, pixelMaterial("shingles", COLORS.roof, 8.8, 1.5), 0, 2.0, 0),
    solid(MILL_DOOR, pixelMaterial("planks", COLORS.darkWood, 0.5, 0.75), 0, 0.375, 0.81),
    blades,
  );
  let spinSpeed = 0;
  return {
    root,
    animate(working, dt) {
      spinSpeed += ((working ? MILL_SPIN_SPEED : 0) - spinSpeed) * (1 - Math.exp(-SPIN_RESPONSE * dt));
      blades.rotation.z -= spinSpeed * dt;
    },
  };
}

const OVEN_BASE = new RoundedBoxGeometry(2.1, 0.6, 1.7, 2, 0.06);
const OVEN_DOME = new THREE.SphereGeometry(0.95, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2);
const OVEN_DOME_SCALE = new THREE.Vector3(1, 0.95, 0.85);
const OVEN_MOUTH = new THREE.BoxGeometry(0.7, 0.42, 0.12);
const OVEN_FIRE = new THREE.BoxGeometry(0.56, 0.3, 0.05);
const OVEN_CHIMNEY = new THREE.CylinderGeometry(0.16, 0.18, 0.7, 10);
const FIRE_IDLE_GLOW = 0.15;
const FIRE_WORKING_GLOW = 1.6;
const FIRE_FLICKER = 0.5;
const FIRE_RESPONSE = 6;
const DOME_PULSE = 0.03;

export function createOven(): StationRig {
  const root = new THREE.Group();
  const fire = new THREE.MeshStandardMaterial({ color: 0x3a1a0a, emissive: 0xff7a1a, emissiveIntensity: FIRE_IDLE_GLOW });
  const dome = solid(OVEN_DOME, pixelMaterial("speckle", COLORS.clay, 6, 1.5), 0, 0.6, 0);
  dome.scale.copy(OVEN_DOME_SCALE);
  root.add(
    solid(OVEN_BASE, pixelMaterial("bricks", COLORS.brick, 2.1, 0.6), 0, 0.3, 0),
    dome,
    solid(OVEN_MOUTH, paint(COLORS.ovenMouth), 0, 0.82, 0.76),
    new THREE.Mesh(OVEN_FIRE, fire).translateY(0.8).translateZ(0.83),
    solid(OVEN_CHIMNEY, pixelMaterial("bricks", COLORS.brick, 1.07, 0.7), 0.5, 1.6, -0.3),
  );
  return {
    root,
    animate(working, dt, elapsed) {
      const glow = working ? FIRE_WORKING_GLOW + FIRE_FLICKER * Math.sin(elapsed * 9) : FIRE_IDLE_GLOW;
      fire.emissiveIntensity += (glow - fire.emissiveIntensity) * (1 - Math.exp(-FIRE_RESPONSE * dt));
      dome.scale.y = OVEN_DOME_SCALE.y * (1 + (working ? DOME_PULSE * Math.sin(elapsed * 10) : 0));
    },
  };
}

export const COUNTER_TOP_Y = 0.97;
const COUNTER_TOP = new RoundedBoxGeometry(3.3, 0.14, 1.1, 2, 0.05);
const COUNTER_BODY = new THREE.BoxGeometry(3.1, 0.84, 0.9);
const COUNTER_STRIPE_COUNT = 6;
const COUNTER_STRIPE = new THREE.BoxGeometry(3.1 / COUNTER_STRIPE_COUNT, 0.5, 0.02);

export const BAKERY_STRIPE = COLORS.stripeRed;
export const DELI_STRIPE = COLORS.milkCap;

export function createCounter(stripe: number): THREE.Group {
  const root = new THREE.Group();
  root.add(
    solid(COUNTER_BODY, pixelMaterial("planks", COLORS.lightWood, 3.1, 0.84), 0, 0.42, 0),
    solid(COUNTER_TOP, pixelMaterial("planks", COLORS.wood, 3.3, 1.1), 0, 0.9, 0),
  );
  for (let index = 0; index < COUNTER_STRIPE_COUNT; index += 1) {
    const color = index % 2 === 0 ? stripe : COLORS.stripeWhite;
    const x = (index - (COUNTER_STRIPE_COUNT - 1) / 2) * (3.1 / COUNTER_STRIPE_COUNT);
    root.add(solid(COUNTER_STRIPE, paint(color), x, 0.5, 0.46));
  }
  return root;
}

export interface PlantRig {
  readonly root: THREE.Group;
  readonly ears: readonly THREE.Mesh[];
}

const STALK = new THREE.CylinderGeometry(0.02, 0.03, 0.55, 5).translate(0, 0.275, 0);
const EAR = new THREE.CapsuleGeometry(0.05, 0.16, 3, 6).translate(0, 0.62, 0);
const STALK_OFFSETS: readonly (readonly [number, number])[] = [
  [0, 0],
  [0.13, 0.07],
  [-0.11, 0.1],
  [0.07, -0.13],
  [-0.12, -0.08],
];
const STALK_LEAN = 0.9;
export const EAR_GROWING = paint(COLORS.earGrowing);
export const EAR_RIPE = paint(COLORS.wheat);

export function createPlant(): PlantRig {
  const root = new THREE.Group();
  const ears: THREE.Mesh[] = [];
  for (const [x, z] of STALK_OFFSETS) {
    const stalk = new THREE.Group();
    stalk.position.set(x, 0, z);
    stalk.rotation.set(z * STALK_LEAN, 0, -x * STALK_LEAN);
    const ear = solid(EAR, EAR_RIPE);
    stalk.add(solid(STALK, paint(COLORS.stalk)), ear);
    ears.push(ear);
    root.add(stalk);
  }
  return { root, ears };
}

const SOIL_MARGIN = 0.4;
const SOIL_HEIGHT = 0.08;

export function createSoil(width: number, depth: number): THREE.Mesh {
  const soil = solid(
    new RoundedBoxGeometry(width + SOIL_MARGIN, SOIL_HEIGHT, depth + SOIL_MARGIN, 2, 0.03),
    pixelMaterial("furrows", COLORS.soil, width + SOIL_MARGIN, depth + SOIL_MARGIN),
    0,
    SOIL_HEIGHT / 2,
    0,
  );
  soil.castShadow = false;
  return soil;
}

const TRUNK = new THREE.CylinderGeometry(0.15, 0.2, 0.8, 7).translate(0, 0.4, 0);
const CANOPY_LOW = new THREE.ConeGeometry(0.9, 1.6, 7).translate(0, 1.5, 0);
const CANOPY_HIGH = new THREE.ConeGeometry(0.65, 1.2, 7).translate(0, 2.2, 0);

export function createTree(): THREE.Group {
  const tree = new THREE.Group();
  tree.add(solid(TRUNK, paint(COLORS.trunk)), solid(CANOPY_LOW, paint(COLORS.leaves)), solid(CANOPY_HIGH, paint(COLORS.leavesLight)));
  return tree;
}

export interface CowRig {
  readonly root: THREE.Group;
  readonly head: THREE.Group;
  /** A floating milk bottle shown while the cow is ready to milk. */
  readonly milkMarker: THREE.Group;
}

const COW_BODY = new RoundedBoxGeometry(1.15, 0.62, 0.62, 2, 0.12);
const COW_SPOT = new THREE.BoxGeometry(0.3, 0.26, 0.02);
const COW_LEG = new THREE.CylinderGeometry(0.08, 0.07, 0.55, 8).translate(0, -0.275, 0);
const COW_HEAD = new RoundedBoxGeometry(0.36, 0.36, 0.36, 2, 0.08);
const COW_SNOUT = new RoundedBoxGeometry(0.16, 0.2, 0.3, 2, 0.06);
const COW_HORN = new THREE.ConeGeometry(0.04, 0.14, 6);
const COW_TAIL = new THREE.CylinderGeometry(0.025, 0.025, 0.4, 5).translate(0, -0.2, 0);
const COW_SPOTS: readonly (readonly [number, number])[] = [
  [-0.2, 0.92],
  [0.25, 0.8],
];
const COW_LEGS: readonly (readonly [number, number])[] = [
  [0.4, 0.2],
  [0.4, -0.2],
  [-0.4, 0.2],
  [-0.4, -0.2],
];
export const COW_MARKER_SCALE = 1.6;
export const COW_MARKER_HEIGHT = 1.9;

/** A cow facing +x. */
export function createCow(): CowRig {
  const root = new THREE.Group();
  root.add(solid(COW_BODY, paint(COLORS.cowWhite), 0, 0.85, 0));
  for (const [x, y] of COW_SPOTS) {
    root.add(solid(COW_SPOT, paint(COLORS.cowSpot), x, y, 0.315), solid(COW_SPOT, paint(COLORS.cowSpot), -x, y, -0.315));
  }
  for (const [x, z] of COW_LEGS) root.add(solid(COW_LEG, paint(COLORS.cowWhite), x, 0.56, z));
  const tail = solid(COW_TAIL, paint(COLORS.cowSpot), -0.58, 1.0, 0);
  tail.rotation.z = -0.3;
  root.add(tail);

  const head = new THREE.Group();
  head.position.set(0.68, 1.02, 0);
  head.add(
    solid(COW_HEAD, paint(COLORS.cowWhite)),
    solid(COW_SNOUT, paint(COLORS.cowNose), 0.2, -0.08, 0),
    solid(COW_HORN, paint(COLORS.horn), -0.02, 0.24, 0.12),
    solid(COW_HORN, paint(COLORS.horn), -0.02, 0.24, -0.12),
    solid(EYE, paint(COLORS.eye), 0.16, 0.06, 0.12),
    solid(EYE, paint(COLORS.eye), 0.16, 0.06, -0.12),
  );
  root.add(head);

  const milkMarker = createItemObject("milk");
  milkMarker.position.y = COW_MARKER_HEIGHT;
  milkMarker.scale.setScalar(COW_MARKER_SCALE);
  root.add(milkMarker);
  return { root, head, milkMarker };
}

const FENCE_POST_HEIGHT = 0.9;
const FENCE_POST = new THREE.BoxGeometry(0.12, FENCE_POST_HEIGHT, 0.12).translate(0, FENCE_POST_HEIGHT / 2, 0);
const FENCE_POST_SPACING = 1;
const FENCE_RAIL_HEIGHTS = [0.35, 0.7];
const FENCE_RAIL_THICKNESS = 0.07;

/** Posts and two rails along each thin rect, in world coordinates. */
export function createFence(sides: readonly Rect[]): THREE.Group {
  const fence = new THREE.Group();
  for (const side of sides) {
    const alongX = side.halfWidth >= side.halfDepth;
    const halfLength = alongX ? side.halfWidth : side.halfDepth;
    const posts = Math.ceil((halfLength * 2) / FENCE_POST_SPACING);
    for (let index = 0; index <= posts; index += 1) {
      const offset = -halfLength + (index * halfLength * 2) / posts;
      const post = pixelMaterial("planks", COLORS.fence, 0.12, FENCE_POST_HEIGHT);
      fence.add(solid(FENCE_POST, post, side.x + (alongX ? offset : 0), 0, side.z + (alongX ? 0 : offset)));
    }
    const rail = alongX
      ? new THREE.BoxGeometry(halfLength * 2, FENCE_RAIL_THICKNESS, FENCE_RAIL_THICKNESS)
      : new THREE.BoxGeometry(FENCE_RAIL_THICKNESS, FENCE_RAIL_THICKNESS, halfLength * 2);
    const railMaterial = pixelMaterial("planks", COLORS.fence, halfLength * 2, FENCE_RAIL_THICKNESS);
    for (const height of FENCE_RAIL_HEIGHTS) fence.add(solid(rail, railMaterial, side.x, height, side.z));
  }
  return fence;
}

const PRESS_BASE = new RoundedBoxGeometry(1.9, 0.7, 1.5, 2, 0.06);
const PRESS_VAT = new THREE.CylinderGeometry(0.55, 0.55, 0.4, 18);
const PRESS_POST = new THREE.BoxGeometry(0.14, 1.5, 0.14);
const PRESS_BEAM = new THREE.BoxGeometry(1.75, 0.16, 0.2);
const PRESS_SCREW = new THREE.CylinderGeometry(0.06, 0.06, 0.9, 8);
const PRESS_PLATE = new THREE.CylinderGeometry(0.48, 0.48, 0.08, 18);
const PRESS_WHEEL = new THREE.TorusGeometry(0.3, 0.035, 6, 18).rotateX(Math.PI / 2);
const PRESS_SPIN_SPEED = 4;
const PRESS_STROKE = 0.08;
const PRESS_STROKE_RATE = 6;

export function createPress(): StationRig {
  const root = new THREE.Group();
  const ram = new THREE.Group();
  const wheel = solid(PRESS_WHEEL, paint(COLORS.metal), 0, 2.45, 0);
  ram.add(solid(PRESS_PLATE, paint(COLORS.pressWood), 0, 1.2, 0), solid(PRESS_SCREW, paint(COLORS.metal), 0, 1.7, 0), wheel);
  root.add(
    solid(PRESS_BASE, pixelMaterial("planks", COLORS.pressWood, 1.9, 0.7), 0, 0.35, 0),
    solid(PRESS_VAT, pixelMaterial("planks", COLORS.vat, 3.46, 0.4), 0, 0.9, 0),
    solid(PRESS_POST, pixelMaterial("planks", COLORS.pressWood, 0.14, 1.5), -0.8, 1.45, 0),
    solid(PRESS_POST, pixelMaterial("planks", COLORS.pressWood, 0.14, 1.5), 0.8, 1.45, 0),
    solid(PRESS_BEAM, pixelMaterial("planks", COLORS.pressWood, 1.75, 0.16), 0, 2.2, 0),
    ram,
  );
  let spinSpeed = 0;
  return {
    root,
    animate(working, dt, elapsed) {
      spinSpeed += ((working ? PRESS_SPIN_SPEED : 0) - spinSpeed) * (1 - Math.exp(-SPIN_RESPONSE * dt));
      wheel.rotation.y += spinSpeed * dt;
      ram.position.y = working ? PRESS_STROKE * (Math.sin(elapsed * PRESS_STROKE_RATE) - 1) : ram.position.y * Math.exp(-6 * dt);
    },
  };
}
