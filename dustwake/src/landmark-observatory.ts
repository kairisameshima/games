// An ancient, monumental ruin of a long-vanished civilization: a stepped
// plinth carrying a huge ornate upright celestial ring (armillary-style),
// one support column still standing, the other toppled into rubble, with
// a quietly pulsing hub gem at the ring's center.
import * as THREE from 'three';
import {
  type Buckets, type Materials,
  add, assemble, newBuckets, makeMaterials, makeGate, makeRng, range, pick,
  paintFlat, paintSolid, bakeShade, place,
  cylGeo, ringGeo, rockGeo, flutedColumnGeo, alignShaft, SUN,
} from './landmark-utils.ts';

const STONE = '#b49a74';
const STONE_DARK = '#6e5a46';
const GOLD = '#d8b65a';
const BRONZE = '#4f8f86';
const GEM = '#8ff3e6';

export function buildObservatory(seed: number): THREE.Group {
  const rng = makeRng(seed);
  const group = new THREE.Group();
  const buckets: Buckets = newBuckets();
  const materials: Materials = makeMaterials();
  const gate = makeGate(rng);

  // Stepped plinth: three tiers, each individually weathered.
  const tiers: Array<{ r: number; h: number; y: number }> = [];
  let y = 0;
  const tierR = [9 + rng(), 7 + rng() * 0.8, 5.1 + rng() * 0.6];
  const tierH = [1.3, 1.05, 0.95];
  for (let i = 0; i < 3; i++) {
    tiers.push({ r: tierR[i]!, h: tierH[i]!, y: y + tierH[i]! / 2 });
    y += tierH[i]!;
  }
  for (const [i, t] of tiers.entries()) {
    const geo = cylGeo(t.r, t.r * 1.04, t.h, 20);
    place(geo, { pos: [0, t.y, 0] });
    add(buckets, 'hull', paintFlat(geo, rng, i === 0 ? STONE_DARK : STONE, { grime: 0.22 + i * 0.05, satJitter: 0.06 }));
    // A thin carved glyph band inset near the top of each tier.
    const band = ringGeo(t.r * 0.995, 0.08, 5, 36);
    place(band, { rot: [Math.PI / 2, 0, 0], pos: [0, t.y + t.h * 0.3, 0] });
    add(buckets, 'hull', paintFlat(band, rng, GOLD, { ligJitter: 0.1, hueJitter: 0.01 }));
  }
  const baseTop = y;

  // Two column attachment points on the ring's underside, and the ring center.
  const pylonSpan = 4.4 + rng() * 0.8;
  const ringR = 6.2 + rng() * 0.7;
  const ringTube = 0.5 + rng() * 0.08;
  const centerY = baseTop + 8.6 + rng() * 1.2;
  const leftAngle = Math.PI * (1.18 + rng() * 0.06);
  const rightAngle = -Math.PI * (0.18 + rng() * 0.06);
  const leftAttach = new THREE.Vector3(Math.cos(leftAngle) * ringR, centerY + Math.sin(leftAngle) * ringR, 0);
  const rightAttach = new THREE.Vector3(Math.cos(rightAngle) * ringR, centerY + Math.sin(rightAngle) * ringR, 0);

  // Standing column (left).
  const colBaseL = new THREE.Vector3(-pylonSpan * 0.5, baseTop, 0);
  const profileL: [number, number][] = [];
  const colLenL = leftAttach.distanceTo(colBaseL);
  const segs = 10;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    profileL.push([0.62 - t * 0.12, t * colLenL]);
  }
  const colL = flutedColumnGeo(profileL, 18, 16, 0.05);
  alignShaft(colL, colBaseL, leftAttach);
  add(buckets, 'hull', paintFlat(colL, rng, STONE, { grime: 0.2, gradient: { color: STONE_DARK, from: 0, to: colLenL * 0.3, axis: 'y' } }));
  // Capital block under the ring attach point.
  const capL = cylGeo(0.85, 0.65, 0.7, 10);
  place(capL, { pos: [leftAttach.x, leftAttach.y - 0.35, leftAttach.z] });
  add(buckets, 'hull', paintFlat(capL, rng, GOLD, { ligJitter: 0.08 }));

  // Right column: in half the seeds it still stands; otherwise it has
  // toppled and lies broken in the rubble, letting the ring lean.
  const rightStands = rng() > 0.45;
  let ringTiltZ = 0;
  if (rightStands) {
    const colBaseR = new THREE.Vector3(pylonSpan * 0.5, baseTop, 0);
    const colLenR = rightAttach.distanceTo(colBaseR);
    const profileR: [number, number][] = [];
    for (let i = 0; i <= segs; i++) {
      const t = i / segs;
      profileR.push([0.6 - t * 0.1, t * colLenR]);
    }
    const colR = flutedColumnGeo(profileR, 18, 16, 0.05);
    alignShaft(colR, colBaseR, rightAttach);
    add(buckets, 'hull', paintFlat(colR, rng, STONE, { grime: 0.2, gradient: { color: STONE_DARK, from: 0, to: colLenR * 0.3, axis: 'y' } }));
    const capR = cylGeo(0.85, 0.65, 0.7, 10);
    place(capR, { pos: [rightAttach.x, rightAttach.y - 0.35, rightAttach.z] });
    add(buckets, 'hull', paintFlat(capR, rng, GOLD, { ligJitter: 0.08 }));
  } else {
    // Broken drums scattered where the column fell.
    ringTiltZ = (rng() - 0.5) * 0.1 - 0.05;
    const fallAngle = gate.angle + Math.PI;
    const dx = Math.cos(fallAngle), dz = Math.sin(fallAngle);
    for (let i = 0; i < 4; i++) {
      const d = 3 + i * 1.7 + rng();
      const drum = cylGeo(0.62 - i * 0.03, 0.66 - i * 0.03, 1.3, 14);
      place(drum, { rot: [Math.PI / 2, rng() * 0.3, rng() * Math.PI * 2], pos: [dx * d, 0.62, dz * d + (rng() - 0.5) * 2] });
      add(buckets, 'hull', paintFlat(drum, rng, STONE, { grime: 0.3 }));
    }
  }

  // The great ring itself, broken with a jagged gap, slightly irregular per seed.
  const gapArc = Math.PI * (0.16 + rng() * 0.08);
  const ring = ringGeo(ringR, ringTube, 12, 56, Math.PI * 2 - gapArc);
  place(ring, { rot: [0, 0, 0.04 * (rng() - 0.5) * 2 + ringTiltZ], pos: [0, centerY, 0] });
  add(buckets, 'hull', paintFlat(ring, rng, BRONZE, { grime: 0.2, satJitter: 0.08, gradient: { color: GOLD, from: -ringR, to: ringR, axis: 'y' } }));

  // A smaller tilted orbit-ring crossing through, armillary-style.
  const orbitR = ringR * (0.62 + rng() * 0.08);
  const orbit = ringGeo(orbitR, ringTube * 0.55, 8, 40, Math.PI * 2 * (0.82 + rng() * 0.15));
  place(orbit, { rot: [Math.PI * (0.32 + rng() * 0.1), rng() * Math.PI, 0.2], pos: [0, centerY, 0] });
  add(buckets, 'hull', paintFlat(orbit, rng, GOLD, { ligJitter: 0.08, satJitter: 0.1 }));

  // Decorative stud bosses around the main ring's outer edge.
  const studCount = 10;
  for (let i = 0; i < studCount; i++) {
    const a = (i / studCount) * (Math.PI * 2 - gapArc) + gapArc * 0.5;
    const sx = Math.cos(a) * ringR;
    const sy = centerY + Math.sin(a) * ringR;
    const stud = cylGeo(0.16, 0.16, 0.22, 8);
    place(stud, { rot: [Math.PI / 2, 0, a], pos: [sx, sy, ringTube * 1.05] });
    add(buckets, 'hull', paintFlat(stud, rng, GOLD, { ligJitter: 0.12 }));
  }

  // Hub gem at the ring's center, softly glowing.
  const gem = paintSolid(new THREE.IcosahedronGeometry(0.85, 0), GEM);
  place(gem, { pos: [0, centerY, 0], rot: [rng() * Math.PI, rng() * Math.PI, 0] });
  add(buckets, 'glow', gem);
  const gemSocket = cylGeo(1.05, 1.2, 0.5, 10);
  place(gemSocket, { rot: [Math.PI / 2, 0, 0], pos: [0, centerY, 0] });
  add(buckets, 'hull', paintFlat(gemSocket, rng, GOLD, { ligJitter: 0.1 }));

  // Rubble boulders and chipped blocks around the base, leaving the gate clear.
  const rubbleCount = 10;
  for (let i = 0; i < rubbleCount; i++) {
    const a = range(rng, 0, Math.PI * 2);
    if (gate.isOpen(a)) continue;
    const d = tiers[0]!.r + 1.5 + rng() * 5;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (rng() < 0.6) {
      const r = rockGeo(rng, 0.5 + rng() * 1.1, 0, 0.35);
      place(r, { pos: [x, 0.3, z], rot: [rng() * Math.PI, rng() * Math.PI, 0] });
      add(buckets, 'hull', paintFlat(r, rng, pick(rng, [STONE, STONE_DARK]), { grime: 0.3 }));
    } else {
      const block = new THREE.BoxGeometry(0.8 + rng() * 0.8, 0.6 + rng() * 0.6, 0.8 + rng() * 0.8);
      place(block, { pos: [x, 0.3, z], rot: [rng() * 0.2, rng() * Math.PI, rng() * 0.2] });
      add(buckets, 'hull', paintFlat(block, rng, STONE, { grime: 0.25 }));
    }
  }

  for (const g of buckets.hull) bakeShade(g, SUN, 0.2);

  const parts = assemble(group, buckets, materials);
  const glowMesh = parts.glow;
  if (glowMesh) {
    materials.glow.emissiveIntensity = 0.5;
    group.userData.glowMaterial = materials.glow;
  }
  group.userData.glowPhase = rng() * Math.PI * 2;
  group.userData.kind = 'observatory';
  return group;
}

/** Subtle idle motion: the hub gem breathes with a slow inner light, and
 * brightens noticeably once the ring has been restored/salvaged. */
export function animateObservatory(root: THREE.Group, seconds: number, active: boolean): void {
  const mat = root.userData.glowMaterial as THREE.MeshStandardMaterial | undefined;
  if (!mat) return;
  const phase = (root.userData.glowPhase as number) ?? 0;
  const base = active ? 1.4 : 0.45;
  const wobble = active ? 0.25 : 0.18;
  mat.emissiveIntensity = base + Math.sin(seconds * 0.8 + phase) * wobble;
}
