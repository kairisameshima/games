// A collapsed wind machine: a snapped stump still rooted in the dune, the
// toppled mast leaning away and half-buried, a cracked-open nacelle propped
// on rubble, two bent blades still mounted and a third lying broken nearby.
import * as THREE from 'three';
import {
  type Buckets, type Materials,
  add, assemble, newBuckets, makeMaterials, makeGate, makeRng, range,
  paintFlat, bakeShade, place,
  cylGeo, ringGeo, rockGeo, beamBetween, extrudeGeo, cableGeo, SUN,
} from './landmark-utils.ts';

const STEEL = '#8b9196';
const STEEL_DARK = '#4d5255';
const RUST = '#b5611f';
const HAZARD = '#d9b23c';
const DARK = '#2d2f30';
const SAND = '#ad7a42';

function basisFrom(forward: THREE.Vector3): { f: THREE.Vector3; u: THREE.Vector3; r: THREE.Vector3 } {
  const f = forward.clone().normalize();
  const helper = Math.abs(f.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const r = new THREE.Vector3().crossVectors(helper, f).normalize();
  const u = new THREE.Vector3().crossVectors(f, r).normalize();
  return { f, u, r };
}

function bladeShape(chord: number, len: number): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-chord * 0.22, 0);
  s.lineTo(chord * 0.5, len * 0.12);
  s.lineTo(chord * 0.28, len * 0.7);
  s.lineTo(chord * 0.06, len);
  s.lineTo(-chord * 0.1, len * 0.68);
  s.lineTo(-chord * 0.4, len * 0.1);
  s.closePath();
  return s;
}

function alignTo(geo: THREE.BufferGeometry, root: THREE.Vector3, dir: THREE.Vector3): THREE.BufferGeometry {
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  geo.applyQuaternion(quat);
  geo.translate(root.x, root.y, root.z);
  return geo;
}

export function buildTurbine(seed: number): THREE.Group {
  const rng = makeRng(seed);
  const group = new THREE.Group();
  const buckets: Buckets = newBuckets();
  const materials: Materials = makeMaterials();
  const gate = makeGate(rng);

  const stumpH = 3.6 + rng() * 1.0;
  const stumpR = 1.05 + rng() * 0.15;
  const stump = cylGeo(stumpR * 0.78, stumpR, stumpH, 16);
  place(stump, { pos: [0, stumpH / 2, 0] });
  add(buckets, 'hull', paintFlat(stump, rng, STEEL, { grime: 0.3, gradient: { color: STEEL_DARK, from: 0, to: stumpH * 0.4, axis: 'y' } }));
  // Hazard chevron band near the break.
  const hazard = ringGeo(stumpR * 0.8, 0.12, 5, 24);
  place(hazard, { rot: [Math.PI / 2, 0, 0], pos: [0, stumpH * 0.82, 0] });
  add(buckets, 'hull', paintFlat(hazard, rng, HAZARD, { ligJitter: 0.08 }));
  // Jagged torn rim at the stump break.
  const shardCount = 8;
  for (let i = 0; i < shardCount; i++) {
    const a = (i / shardCount) * Math.PI * 2;
    const shard = new THREE.BoxGeometry(0.18, 0.4 + rng() * 0.5, 0.1);
    place(shard, { rot: [0.2 + rng() * 0.3, a, 0], pos: [Math.cos(a) * stumpR * 0.85, stumpH + 0.1, Math.sin(a) * stumpR * 0.85] });
    add(buckets, 'hull', paintFlat(shard, rng, STEEL_DARK, { grime: 0.35, ligJitter: 0.1 }));
  }

  const fallDir = range(rng, 0, Math.PI * 2);
  const leanAngle = (34 + rng() * 14) * (Math.PI / 180);
  const dir = new THREE.Vector3(Math.sin(leanAngle) * Math.cos(fallDir), Math.cos(leanAngle), Math.sin(leanAngle) * Math.sin(fallDir));
  const stumpTop = new THREE.Vector3(0, stumpH, 0);
  const mastLen = 9.5 + rng() * 1.8;
  const nacelleBase = stumpTop.clone().addScaledVector(dir, mastLen);

  const mast = beamBetween(stumpTop, nacelleBase, stumpR * 0.72, stumpR * 0.52, 18);
  add(buckets, 'hull', paintFlat(mast, rng, STEEL, { grime: 0.35, satJitter: 0.06 }));
  // A second hazard band partway up the leaning mast.
  const midPoint = stumpTop.clone().lerp(nacelleBase, 0.55);
  const hazard2 = ringGeo(stumpR * 0.6, 0.1, 5, 20);
  place(hazard2, { pos: [midPoint.x, midPoint.y, midPoint.z], rot: [0, 0, 0] });
  const hazard2Aligned = alignTo(hazard2, midPoint, dir);
  add(buckets, 'hull', paintFlat(hazard2Aligned, rng, HAZARD, { ligJitter: 0.08 }));

  // Nacelle: cracked housing with an exposed gear hub, propped at the mast's high end.
  const nacelleLen = 3.4 + rng() * 0.5;
  const nacelleTip = nacelleBase.clone().addScaledVector(dir, nacelleLen);
  const nacelle = beamBetween(nacelleBase, nacelleTip, stumpR * 0.95, stumpR * 0.95, 16);
  add(buckets, 'hull', paintFlat(nacelle, rng, STEEL_DARK, { grime: 0.3, ligJitter: 0.06 }));
  const hatch = new THREE.BoxGeometry(stumpR * 1.1, stumpR * 0.9, stumpR * 0.1);
  const { u, r } = basisFrom(dir);
  const hatchPos = nacelleBase.clone().addScaledVector(dir, nacelleLen * 0.5).addScaledVector(u, stumpR * 0.9);
  const hatchQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), u.clone());
  hatch.applyQuaternion(hatchQuat);
  hatch.translate(hatchPos.x, hatchPos.y, hatchPos.z);
  add(buckets, 'hull', paintFlat(hatch, rng, RUST, { grime: 0.4 }));

  const hub = nacelleTip.clone();
  const gear = ringGeo(stumpR * 0.7, stumpR * 0.32, 10, 18);
  const gearGeo = alignTo(gear, hub, dir);
  add(buckets, 'hull', paintFlat(gearGeo, rng, DARK, { ligJitter: 0.08 }));
  const gear2 = ringGeo(stumpR * 0.38, stumpR * 0.16, 8, 16);
  const gear2Geo = alignTo(gear2, hub.clone().addScaledVector(dir, 0.1), dir);
  add(buckets, 'hull', paintFlat(gear2Geo, rng, STEEL_DARK, { ligJitter: 0.1 }));
  const teeth = 10;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    const dx = r.clone().multiplyScalar(Math.cos(a) * stumpR * 0.7).add(u.clone().multiplyScalar(Math.sin(a) * stumpR * 0.7));
    const tooth = new THREE.BoxGeometry(0.14, 0.2, 0.14);
    place(tooth, { pos: [hub.x + dx.x, hub.y + dx.y, hub.z + dx.z] });
    add(buckets, 'hull', paintFlat(tooth, rng, DARK, { ligJitter: 0.1 }));
  }

  // Two blades still mounted, bent/drooping toward the ground.
  const bladeLen = 7.5 + rng() * 1.6;
  const bladeChord = 1.3;
  const attachedAngles = [25, 25 + 130];
  for (const baseDeg of attachedAngles) {
    const a = (baseDeg + rng() * 14) * (Math.PI / 180);
    let bdir = r.clone().multiplyScalar(Math.cos(a)).add(u.clone().multiplyScalar(Math.sin(a))).normalize();
    bdir.lerp(new THREE.Vector3(0, -1, 0), 0.3 + rng() * 0.15).normalize();
    const blade = extrudeGeo(bladeShape(bladeChord, bladeLen), 0.16);
    alignTo(blade, hub, bdir);
    add(buckets, 'hull', paintFlat(blade, rng, STEEL, { grime: 0.25, gradient: { color: RUST, from: 0, to: bladeLen * 0.3, axis: 'y' } }));
  }

  // Third blade: snapped off, lying broken on the ground away from the gate.
  const brokenAngle = gate.angle + Math.PI;
  const bx = Math.cos(brokenAngle) * (7 + rng() * 4);
  const bz = Math.sin(brokenAngle) * (7 + rng() * 4);
  const mainPiece = extrudeGeo(bladeShape(bladeChord, bladeLen * 0.62), 0.16);
  place(mainPiece, { pos: [bx, 0.25, bz], rot: [1.45 + rng() * 0.2, rng() * Math.PI, (rng() - 0.5) * 0.4] });
  add(buckets, 'hull', paintFlat(mainPiece, rng, STEEL, { grime: 0.4 }));
  const tipPiece = extrudeGeo(bladeShape(bladeChord * 0.7, bladeLen * 0.3), 0.14);
  place(tipPiece, { pos: [bx + 2.4 + rng(), 0.2, bz + 1.6 + rng()], rot: [1.5, rng() * Math.PI, (rng() - 0.5) * 0.6] });
  add(buckets, 'hull', paintFlat(tipPiece, rng, STEEL, { grime: 0.45 }));

  // Gear cogs, a cable spool and bolts scattered in the sand.
  const debrisCount = 6;
  for (let i = 0; i < debrisCount; i++) {
    const a = range(rng, 0, Math.PI * 2);
    if (gate.isOpen(a)) continue;
    const d = 4 + rng() * 8;
    const x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (rng() < 0.4) {
      const spool = cylGeo(0.5 + rng() * 0.2, 0.5 + rng() * 0.2, 0.4, 14);
      place(spool, { pos: [x, 0.2, z], rot: [0, 0, Math.PI / 2] });
      add(buckets, 'hull', paintFlat(spool, rng, RUST, { grime: 0.35 }));
    } else {
      const rock = rockGeo(rng, 0.4 + rng() * 0.6, 0, 0.35);
      place(rock, { pos: [x, 0.2, z] });
      add(buckets, 'hull', paintFlat(rock, rng, STEEL_DARK, { grime: 0.3 }));
    }
  }

  // Rivet collars around the mast, structural greebling for close range.
  const mastBasis = basisFrom(dir);
  for (const t of [0.22, 0.42, 0.68]) {
    const ringPos = stumpTop.clone().lerp(nacelleBase, t);
    const rr = stumpR * (0.72 - t * 0.15);
    const rivetCount = 14;
    for (let i = 0; i < rivetCount; i++) {
      const a = (i / rivetCount) * Math.PI * 2;
      const off = mastBasis.r.clone().multiplyScalar(Math.cos(a) * rr).add(mastBasis.u.clone().multiplyScalar(Math.sin(a) * rr));
      const rivet = new THREE.BoxGeometry(0.09, 0.09, 0.09);
      place(rivet, { pos: [ringPos.x + off.x, ringPos.y + off.y, ringPos.z + off.z] });
      add(buckets, 'hull', paintFlat(rivet, rng, STEEL_DARK, { ligJitter: 0.14, grime: 0.2 }));
    }
  }

  // A loose cable torn free from the hatch, dangling and swaying.
  const cableAnchor = hatchPos.clone().addScaledVector(u, 0.2);
  const cableSlack = new THREE.Vector3(cableAnchor.x + (rng() - 0.5) * 1.5, Math.max(0.4, cableAnchor.y - 2.4 - rng() * 1.5), cableAnchor.z + (rng() - 0.5) * 1.5);
  const cableGeom = paintFlat(cableGeo(cableAnchor, cableSlack, 0.6, 0.05, 5, 10), rng, DARK, { ligJitter: 0.05 });
  cableGeom.translate(-cableAnchor.x, -cableAnchor.y, -cableAnchor.z);
  const cableMat = materials.hull.clone();
  const cableMesh = new THREE.Mesh(cableGeom, cableMat);
  cableMesh.position.copy(cableAnchor);
  cableMesh.castShadow = true;
  group.add(cableMesh);
  group.userData.swingCable = cableMesh;
  group.userData.swingPhase = rng() * Math.PI * 2;

  // Burial mound at the base where the stump and mast meet the dune.
  const mound = rockGeo(rng, 4.6, 1, 0.3);
  mound.scale(1.2, 0.26, 1.1);
  place(mound, { pos: [stumpTop.x * 0.3, -1.0, stumpTop.z * 0.3 + 1.0] });
  add(buckets, 'hull', paintFlat(mound, rng, SAND, { satJitter: 0.1, ligJitter: 0.1 }));

  for (const g of buckets.hull) bakeShade(g, SUN, 0.2);

  assemble(group, buckets, materials);
  group.userData.kind = 'turbine';
  return group;
}

/** Subtle idle motion: a cable torn loose from the nacelle hatch sways in
 * the wind; settles once the wreck has been salvaged. */
export function animateTurbine(root: THREE.Group, seconds: number, active: boolean): void {
  const cable = root.userData.swingCable as THREE.Mesh | undefined;
  if (!cable) return;
  const phase = (root.userData.swingPhase as number) ?? 0;
  const amp = active ? 0.05 : 0.1;
  cable.rotation.x = Math.sin(seconds * 0.5 + phase) * amp;
  cable.rotation.z = Math.sin(seconds * 0.63 + phase * 1.4) * amp * 0.7;
}
