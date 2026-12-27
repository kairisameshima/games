// A welcoming desert outpost: a timber lookout tower, a ring of canopy
// stalls around an open plaza, crates and a well, with bunting pennants
// that flutter in the wind. The friendliest silhouette in the basin.
import * as THREE from 'three';
import {
  type Buckets, type Materials,
  add, assemble, newBuckets, makeMaterials, makeGate, makeRng, range, pick,
  paintFlat, paintSolid, bakeShade, place,
  boxGeo, cylGeo, coneGeo, ringGeo, beamBetween, SUN,
} from './landmark-utils.ts';

const WOOD = '#8a6440';
const WOOD_DARK = '#4a3826';
const IVORY = '#e8dfc8';
const RUST = '#c9682f';
const TEAL = '#2f8f8a';
const METAL = '#6b6f73';

interface PennantSlot {
  pos: THREE.Vector3;
  baseYaw: number;
  phase: number;
  freq: number;
}

function addPennantPole(slots: PennantSlot[], rng: () => number, tip: THREE.Vector3, index: number): void {
  slots.push({ pos: tip, baseYaw: range(rng, 0, Math.PI * 2), phase: index * 0.35 + rng() * 0.2, freq: 0.85 + rng() * 0.3 });
}

function furnishStall(buckets: Buckets, angle: number, radius: number, half: number, color: string): void {
  const width = half * 2;
  const stock = color === TEAL ? RUST : TEAL;
  const parts: [THREE.BufferGeometry, string, number, number, number][] = [
    [boxGeo(width, .22, width), WOOD, 0, .06, 0],
    [boxGeo(width, .85, .69), WOOD_DARK, 0, .56, .86],
    [boxGeo(width + .08, .12, .88), IVORY, 0, 1.04, .86],
    [boxGeo(width, .47, .05), color, 0, .61, 1.22],
    [boxGeo(width, .83, .53), WOOD, 0, .56, -1.26],
    [boxGeo(width, .1, .64), WOOD_DARK, 0, 1.03, -1.26],
    [cylGeo(.24, .38, 1.1, 8), METAL, 0, .72, -.12],
    [boxGeo(.63, .52, .52), stock, 0, 1.32, -.12],
    [cylGeo(.11, .12, .24, 8), WOOD_DARK, 0, 1.64, -.12],
    [boxGeo(.67, .43, .47), IVORY, 0, 1.93, -.12],
    [boxGeo(.59, .23, .09), '#142731', 0, 1.93, .14],
    [boxGeo(.44, .09, .04), '#66f3de', 0, 1.93, .19],
  ];
  for (const side of [-1, 1]) {
    parts.push(
      [boxGeo(.18, .45, .26), WOOD_DARK, .38 * side, 1.25, -.12],
      [boxGeo(.23, .19, .65), IVORY, .38 * side, 1.17, .28],
      [boxGeo(.46, .37, .56), stock, 1.18 * side, 1.29, .85],
      [boxGeo(.5, .06, .6), METAL, 1.18 * side, 1.5, .85],
      [boxGeo(.1, .84, .76), WOOD, 1.42 * side, .58, .86],
    );
  }
  for (let j = -3; j <= 3; j++) {
    const height = .43 + Math.abs(j % 3) * .16;
    parts.push(
      [cylGeo(.16, .17, height, 8), j % 2 ? color : IVORY, j * .43, 1.08 + height / 2, -1.26],
      [cylGeo(.11, .11, .08, 8), METAL, j * .43, 1.1 + height, -1.26],
    );
  }
  const weathering = makeRng(Math.round(angle * 1000));
  for (const [geometry, paint, x, y, z] of parts) {
    geometry.translate(x, y, z + radius).rotateY(Math.PI / 2 - angle);
    add(buckets, 'hull', paintFlat(geometry, weathering, paint));
  }
}

export function buildMarket(seed: number): THREE.Group {
  const rng = makeRng(seed);
  const group = new THREE.Group();
  const buckets: Buckets = newBuckets();
  const materials: Materials = makeMaterials();
  const gate = makeGate(rng, Math.PI * 0.4, Math.PI * 0.55);
  const pennants: PennantSlot[] = [];

  // --- Lookout tower -------------------------------------------------
  const towerHalf = 2.3;
  const platformY = 12.5 + rng() * 1.8;
  const corners = [
    new THREE.Vector3(-towerHalf, 0, -towerHalf),
    new THREE.Vector3(towerHalf, 0, -towerHalf),
    new THREE.Vector3(towerHalf, 0, towerHalf),
    new THREE.Vector3(-towerHalf, 0, towerHalf),
  ];
  const topHalf = towerHalf * 0.45;
  const topCorners = corners.map((c) => new THREE.Vector3(c.x * (topHalf / towerHalf), platformY, c.z * (topHalf / towerHalf)));
  for (let i = 0; i < 4; i++) {
    const leg = beamBetween(corners[i]!, topCorners[i]!, 0.22, 0.14, 8);
    add(buckets, 'hull', paintFlat(leg, rng, WOOD, { grime: 0.2, gradient: { color: WOOD_DARK, from: 0, to: 2, axis: 'y' } }));
  }
  // Cross braces at two levels, a horizontal frame plus diagonals per face.
  for (const t of [0.4, 0.78]) {
    const ring: THREE.Vector3[] = corners.map((c, i) => c.clone().lerp(topCorners[i]!, t));
    for (let i = 0; i < 4; i++) {
      const a = ring[i]!, b = ring[(i + 1) % 4]!;
      add(buckets, 'hull', paintFlat(beamBetween(a, b, 0.09, 0.09, 6), rng, WOOD, { grime: 0.2 }));
      const aLow = corners[i]!.clone().lerp(topCorners[i]!, Math.max(0, t - 0.3));
      const bHigh = corners[(i + 1) % 4]!.clone().lerp(topCorners[(i + 1) % 4]!, t);
      add(buckets, 'hull', paintFlat(beamBetween(aLow, bHigh, 0.06, 0.06, 5), rng, WOOD_DARK, { grime: 0.25 }));
    }
  }
  // Platform deck, rail, and a small pitched-roof lookout cabin.
  const deck = boxGeo(topHalf * 2.3, 0.3, topHalf * 2.3);
  place(deck, { pos: [0, platformY + 0.15, 0] });
  add(buckets, 'hull', paintFlat(deck, rng, WOOD, { grime: 0.15 }));
  const rail = ringGeo(topHalf * 1.25, 0.06, 4, 16);
  place(rail, { rot: [Math.PI / 2, 0, Math.PI / 4], pos: [0, platformY + 0.9, 0] });
  add(buckets, 'hull', paintFlat(rail, rng, WOOD_DARK, { grime: 0.15 }));
  const cabin = boxGeo(topHalf * 1.7, 1.9, topHalf * 1.7);
  place(cabin, { pos: [0, platformY + 1.35, 0] });
  add(buckets, 'hull', paintFlat(cabin, rng, IVORY, { grime: 0.12, satJitter: 0.05 }));
  const roof = coneGeo(topHalf * 1.4, 1.3, 4);
  place(roof, { rot: [0, Math.PI / 4, 0], pos: [0, platformY + 2.95, 0] });
  add(buckets, 'hull', paintFlat(roof, rng, RUST, { ligJitter: 0.08 }));
  const flagTip = new THREE.Vector3(0, platformY + 4.1, 0);
  const flagpole = cylGeo(0.035, 0.05, 1.5, 6);
  place(flagpole, { pos: [0, platformY + 3.35, 0] });
  add(buckets, 'hull', paintFlat(flagpole, rng, METAL, { ligJitter: 0.1 }));
  addPennantPole(pennants, rng, flagTip, 0);

  // --- Canopy stalls around the plaza ---------------------------------
  const stallCount = 6;
  const ringR = 15.5 + rng() * 3.5;
  const stallPalette = [IVORY, RUST, TEAL];
  let slotIndex = 1;
  for (let i = 0; i < stallCount; i++) {
    const a = (i / stallCount) * Math.PI * 2;
    if (gate.isOpen(a)) continue;
    const cx = Math.cos(a) * ringR, cz = Math.sin(a) * ringR;
    const half = 1.7 + rng() * 0.3;
    const postH = 2.5 + rng() * 0.4;
    const postCorners = [
      new THREE.Vector3(cx - half, 0, cz - half),
      new THREE.Vector3(cx + half, 0, cz - half),
      new THREE.Vector3(cx + half, 0, cz + half),
      new THREE.Vector3(cx - half, 0, cz + half),
    ];
    for (const p of postCorners) {
      const post = cylGeo(0.08, 0.1, postH, 6);
      place(post, { pos: [p.x, postH / 2, p.z] });
      add(buckets, 'hull', paintFlat(post, rng, WOOD, { grime: 0.2 }));
    }
    const color = pick(rng, stallPalette);
    furnishStall(buckets, a, ringR, half, color);
    const canopy = coneGeo(half * 1.55, 1.6, 4);
    place(canopy, { rot: [0, Math.PI / 4 + rng() * 0.2, 0], pos: [cx, postH + 0.6, cz] });
    add(buckets, 'fabric', paintFlat(canopy, rng, color, { ligJitter: 0.1, satJitter: 0.1 }));
    const trim = ringGeo(half * 1.5, 0.06, 4, 16);
    place(trim, { rot: [Math.PI / 2, 0, Math.PI / 4], pos: [cx, postH + 0.05, cz] });
    add(buckets, 'fabric', paintFlat(trim, rng, color === IVORY ? RUST : IVORY, { ligJitter: 0.08 }));
    const stallTip = new THREE.Vector3(cx, postH + 1.95, cz);
    addPennantPole(pennants, rng, stallTip, slotIndex++);
  }

  // --- Plaza furnishing: crates, barrels, a well -----------------------
  const propCount = 10;
  for (let i = 0; i < propCount; i++) {
    const a = range(rng, 0, Math.PI * 2);
    if (gate.isOpen(a)) continue;
    const d = range(rng, 4, ringR - 3);
    const x = Math.cos(a) * d, z = Math.sin(a) * d;
    const roll = rng();
    if (roll < 0.4) {
      const w = 0.6 + rng() * 0.4;
      const crate = boxGeo(w, w * (0.8 + rng() * 0.3), w);
      place(crate, { pos: [x, w * 0.4, z], rot: [0, rng() * Math.PI, 0] });
      add(buckets, 'hull', paintFlat(crate, rng, WOOD, { grime: 0.15, satJitter: 0.05 }));
    } else if (roll < 0.75) {
      const barrel = cylGeo(0.42, 0.46, 0.95, 12);
      place(barrel, { pos: [x, 0.47, z], rot: [0, rng() * Math.PI, (rng() - 0.5) * 0.15] });
      add(buckets, 'hull', paintFlat(barrel, rng, WOOD_DARK, { grime: 0.2 }));
    } else {
      const coil = ringGeo(0.4, 0.09, 6, 16);
      place(coil, { rot: [Math.PI / 2, 0, 0], pos: [x, 0.09, z] });
      add(buckets, 'hull', paintFlat(coil, rng, RUST, { grime: 0.25 }));
    }
  }
  // A small stone well near the tower.
  const wellA = gate.angle + Math.PI * 0.5;
  const wellPos = new THREE.Vector3(Math.cos(wellA) * 4.2, 0, Math.sin(wellA) * 4.2);
  const wellWall = ringGeo(0.8, 0.22, 8, 16);
  place(wellWall, { rot: [Math.PI / 2, 0, 0], pos: [wellPos.x, 0.5, wellPos.z] });
  add(buckets, 'hull', paintFlat(wellWall, rng, WOOD_DARK, { grime: 0.25 }));
  const wellPostA = new THREE.Vector3(wellPos.x - 0.75, 0.95, wellPos.z);
  const wellPostB = new THREE.Vector3(wellPos.x + 0.75, 0.95, wellPos.z);
  add(buckets, 'hull', paintFlat(beamBetween(new THREE.Vector3(wellPostA.x, 0.95, wellPostA.z), new THREE.Vector3(wellPostA.x, 2.0, wellPostA.z), 0.07, 0.07, 6), rng, WOOD, { grime: 0.2 }));
  add(buckets, 'hull', paintFlat(beamBetween(new THREE.Vector3(wellPostB.x, 0.95, wellPostB.z), new THREE.Vector3(wellPostB.x, 2.0, wellPostB.z), 0.07, 0.07, 6), rng, WOOD, { grime: 0.2 }));
  add(buckets, 'hull', paintFlat(beamBetween(new THREE.Vector3(wellPostA.x, 2.0, wellPostA.z), new THREE.Vector3(wellPostB.x, 2.0, wellPostB.z), 0.06, 0.06, 6), rng, WOOD_DARK, { grime: 0.2 }));

  for (const g of buckets.hull) bakeShade(g, SUN, 0.16);
  for (const g of buckets.fabric) bakeShade(g, SUN, 0.1);

  assemble(group, buckets, materials);

  // --- Pennant bunting: one InstancedMesh, per-instance color + flutter.
  const flagLen = 0.75, flagH = 0.42;
  const flagGeo = new THREE.BufferGeometry();
  flagGeo.setAttribute('position', new THREE.Float32BufferAttribute([
    0, 0, 0,
    0, -flagH, 0,
    flagLen, -flagH * 0.5, 0,
  ], 3));
  flagGeo.computeVertexNormals();
  paintSolid(flagGeo, '#ffffff');
  const pennantMesh = new THREE.InstancedMesh(flagGeo, materials.fabric, pennants.length);
  pennantMesh.castShadow = true;
  const flagPalette = [IVORY, RUST, TEAL];
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < pennants.length; i++) {
    const slot = pennants[i]!;
    m4.makeRotationY(slot.baseYaw);
    m4.setPosition(slot.pos);
    pennantMesh.setMatrixAt(i, m4);
    pennantMesh.setColorAt(i, new THREE.Color(pick(rng, flagPalette)));
  }
  pennantMesh.instanceMatrix.needsUpdate = true;
  if (pennantMesh.instanceColor) pennantMesh.instanceColor.needsUpdate = true;
  group.add(pennantMesh);
  group.userData.pennantMesh = pennantMesh;
  group.userData.pennantSlots = pennants;
  group.userData.kind = 'market';
  return group;
}

/** Bunting flutters continuously; flutters a touch livelier once the stall
 * has been resupplied/salvaged (friendlier, busier outpost). */
export function animateMarket(root: THREE.Group, seconds: number, active: boolean): void {
  const mesh = root.userData.pennantMesh as THREE.InstancedMesh | undefined;
  const slots = root.userData.pennantSlots as PennantSlot[] | undefined;
  if (!mesh || !slots) return;
  const amp = active ? 0.55 : 0.4;
  const m4 = new THREE.Matrix4();
  for (let i = 0; i < slots.length; i++) {
    const s = slots[i]!;
    const angle = s.baseYaw + Math.sin(seconds * s.freq + s.phase) * amp;
    m4.makeRotationY(angle);
    m4.setPosition(s.pos);
    mesh.setMatrixAt(i, m4);
  }
  mesh.instanceMatrix.needsUpdate = true;
}
