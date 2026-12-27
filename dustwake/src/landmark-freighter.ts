// The starter salvage wreck: a half-buried, broken-backed cargo liner with
// an oversized exposed engine, torn ribbed fuselage, a tall snapped tail fin,
// slack cables and debris. First thing a visitor sees, so it must read as a
// dramatic silhouette from afar and reward a close walk-up.
import * as THREE from 'three';
import {
  type Buckets, type Materials,
  add, assemble, newBuckets, makeMaterials, makeGate, makeRng, range,
  paintFlat, bakeShade, place,
  cylGeo, latheGeo, ringGeo, rockGeo, cableGeo, extrudeGeo, SUN,
} from './landmark-utils.ts';

const HULL = '#c3b49a';
const BELLY = '#8d7c63';
const ACCENT = '#d97b3d';
const TEAL = '#3f8f8a';
const METAL = '#5b5f63';
const DARK = '#232321';
const SAND = '#b9793f';

function fuselageProfile(nose: number, mid: number, tail: number, L: number): THREE.Vector2[] {
  return [
    new THREE.Vector2(0.05, 0),
    new THREE.Vector2(nose, 0.4),
    new THREE.Vector2(mid * 0.82, L * 0.3),
    new THREE.Vector2(mid, L * 0.42),
    new THREE.Vector2(mid, L * 0.46),
    new THREE.Vector2(mid * 0.95, L * 0.56),
    new THREE.Vector2(mid * 0.72, L * 0.74),
    new THREE.Vector2(tail, L * 0.92),
    new THREE.Vector2(tail * 0.3, L * 0.99),
    new THREE.Vector2(0.03, L),
  ];
}

export function buildFreighter(seed: number): THREE.Group {
  const rng = makeRng(seed);
  const group = new THREE.Group();
  const buckets: Buckets = newBuckets();
  const materials: Materials = makeMaterials();
  const gate = makeGate(rng);

  const L = 11 + rng() * 2.2;
  const nose = 1.4 + rng() * 0.3;
  const mid = 3.0 + rng() * 0.5;
  const tail = 0.95 + rng() * 0.2;
  const breakAt = L * 0.46;
  const tilt = (-6 - rng() * 6) * (Math.PI / 180);

  // Forward (buried) stub, cut at the break.
  const fwdPts = fuselageProfile(nose, mid, tail, L).filter((p) => p.y <= breakAt + 0.001);
  const fwd = latheGeo(fwdPts, 22);
  place(fwd, { rot: [Math.PI / 2 + tilt, 0, 0], pos: [0, 0.2, -0.6] });
  add(buckets, 'hull', paintFlat(fwd, rng, HULL, { grime: 0.18, gradient: { color: BELLY, from: -1.5, to: 1.2, axis: 'y' } }));

  // Aft (tail) section, continuous from the break to the tip.
  const aftPts = fuselageProfile(nose, mid, tail, L).filter((p) => p.y >= breakAt - 0.001);
  const aft = latheGeo(aftPts, 22);
  place(aft, { rot: [Math.PI / 2 + tilt, 0, 0], pos: [0, 0.2, -0.6] });
  add(buckets, 'hull', paintFlat(aft, rng, HULL, { grime: 0.22, gradient: { color: BELLY, from: -1.5, to: 1.2, axis: 'y' } }));

  // Accent livery stripe near the tail, built as a thin ring band.
  const stripeZ = -0.6 + Math.cos(tilt) * (L * 0.82);
  const stripeY = 0.2 + Math.sin(-tilt) * (L * 0.82);
  const stripe = ringGeo(tail * 1.35, 0.1, 6, 20, Math.PI * 2);
  place(stripe, { rot: [Math.PI / 2 + tilt, 0, 0], pos: [0, stripeY, stripeZ] });
  add(buckets, 'hull', paintFlat(stripe, rng, ACCENT, { hueJitter: 0.01, ligJitter: 0.04 }));

  // Broken rib hoops bridging the torn gap.
  const gapLen = 0.9 + rng() * 0.3;
  const ribCount = 4;
  for (let i = 0; i < ribCount; i++) {
    const t = i / (ribCount - 1);
    const axial = breakAt - gapLen * 0.5 + gapLen * t;
    const dz = Math.cos(tilt) * axial - 0.6;
    const dy = 0.75 + Math.sin(-tilt) * axial;
    const r = mid * (0.98 - 0.05 * Math.abs(t - 0.5));
    const rib = ringGeo(r, 0.1, 5, 18, Math.PI * 1.55);
    place(rib, { rot: [tilt, rng() * Math.PI * 2, 0], pos: [0, dy, dz] });
    add(buckets, 'hull', paintFlat(rib, rng, METAL, { ligJitter: 0.1, grime: 0.3 }));
  }
  // Dark cavity patch so the torn gap doesn't read as a hole into the sky.
  const cavity = cylGeo(mid * 0.85, mid * 0.85, 0.3, 14, 1, true);
  place(cavity, { rot: [Math.PI / 2 + tilt, 0, 0], pos: [0, 0.75, breakAt * Math.cos(tilt) - 0.6] });
  add(buckets, 'hull', paintFlat(cavity, rng, DARK, { ligJitter: 0.02, hueJitter: 0 }));

  // Snapped longitudinal stringers spanning the gap, plus rivet greebles
  // along the seam so the tear reads as structural, not just a cut cylinder.
  const stringerCount = 7;
  for (let i = 0; i < stringerCount; i++) {
    const a = (i / stringerCount) * Math.PI * 2 + rng() * 0.3;
    const r = mid * 0.97;
    const sx = Math.cos(a) * r;
    const sy = 0.75 + Math.sin(a) * r * Math.cos(tilt);
    const bend = rng() < 0.35 ? (rng() - 0.5) * 0.6 : 0;
    const beam = new THREE.BoxGeometry(0.09, 0.09, gapLen * (0.8 + rng() * 0.4));
    place(beam, { rot: [tilt + bend, a, 0], pos: [sx, sy, breakAt * Math.cos(tilt) - 0.6] });
    add(buckets, 'hull', paintFlat(beam, rng, METAL, { ligJitter: 0.12, grime: 0.3 }));
  }
  const rivetRows = [breakAt - gapLen * 1.4, breakAt + gapLen * 1.6];
  for (const axial of rivetRows) {
    const rr = mid * (axial < breakAt ? 0.99 : 0.9);
    const rivetCount = 16;
    for (let i = 0; i < rivetCount; i++) {
      const a = (i / rivetCount) * Math.PI * 2;
      const rx = Math.cos(a) * rr;
      const ry = 0.75 + Math.sin(a) * rr * Math.cos(tilt) + Math.sin(-tilt) * axial;
      const rivet = new THREE.BoxGeometry(0.1, 0.1, 0.1);
      place(rivet, { pos: [rx, ry, Math.cos(tilt) * axial - 0.6] });
      add(buckets, 'hull', paintFlat(rivet, rng, METAL, { ligJitter: 0.15, grime: 0.25 }));
    }
  }

  // Oversized exposed engine nacelle, slumped at the break.
  const engR = mid * 1.05;
  const engLen = 4.6 + rng() * 0.8;
  const engY = 0.55;
  const engZ = breakAt * Math.cos(tilt) + 1.5 - 0.6;
  const engTilt = (8 + rng() * 10) * (Math.PI / 180);
  const nacelle = cylGeo(engR, engR * 0.82, engLen, 16);
  place(nacelle, { rot: [Math.PI / 2 + engTilt, 0, 0], pos: [engR * 0.3, engY, engZ] });
  add(buckets, 'hull', paintFlat(nacelle, rng, METAL, { grime: 0.25, ligJitter: 0.08 }));
  const core = cylGeo(engR * 0.5, engR * 0.5, engLen * 0.5, 14, 1, true);
  place(core, { rot: [Math.PI / 2 + engTilt, 0, 0], pos: [engR * 0.3, engY, engZ - engLen * 0.3] });
  add(buckets, 'hull', paintFlat(core, rng, DARK, { ligJitter: 0.05 }));
  const bladeCount = 10;
  for (let i = 0; i < bladeCount; i++) {
    const a = (i / bladeCount) * Math.PI * 2;
    const blade = new THREE.BoxGeometry(engR * 0.78, 0.07, 0.6);
    const bx = engR * 0.3 + Math.cos(a) * engR * 0.42;
    const by = engY + Math.sin(a) * engR * 0.42 * Math.cos(engTilt);
    place(blade, { rot: [Math.PI / 2 + engTilt, 0, a], pos: [bx, by, engZ - engLen * 0.48] });
    add(buckets, 'hull', paintFlat(blade, rng, METAL, { ligJitter: 0.1 }));
  }
  // Pylon strut linking engine to hull.
  const strut = new THREE.BoxGeometry(0.5, 1.0, 1.6);
  place(strut, { rot: [tilt, 0, 0], pos: [engR * 0.55, engY + 0.8, engZ + engLen * 0.22] });
  add(buckets, 'hull', paintFlat(strut, rng, METAL, { ligJitter: 0.08, grime: 0.2 }));

  // Tail fin: tall swept vertical stabilizer near the aft tip.
  const finShape = new THREE.Shape();
  const finH = 7.5 + rng() * 1.6;
  const finBase = 3.2;
  finShape.moveTo(0, 0);
  finShape.lineTo(finBase * 0.18, 0);
  finShape.lineTo(finBase * 0.62, finH * 0.78);
  finShape.lineTo(finBase * 0.3, finH);
  finShape.lineTo(-finBase * 0.08, finH * 0.82);
  finShape.lineTo(-finBase * 0.05, 0.1);
  finShape.closePath();
  const finZ = -0.6 + Math.cos(tilt) * (L * 0.86);
  const finY = 0.2 + Math.sin(-tilt) * (L * 0.86) + tail * 0.9;
  const fin = extrudeGeo(finShape, 0.22);
  place(fin, { rot: [tilt, -Math.PI / 2, 0], pos: [0, finY, finZ] });
  add(buckets, 'hull', paintFlat(fin, rng, HULL, { grime: 0.15, gradient: { color: TEAL, from: finH * 0.55, to: finH * 1.05, axis: 'y' } }));

  // One intact swept wing; one snapped stub plus a detached broken wing lying nearby.
  function wingShape(span: number, chord: number): THREE.Shape {
    const s = new THREE.Shape();
    s.moveTo(0, -chord * 0.4);
    s.lineTo(span, -chord * 0.18);
    s.lineTo(span * 0.96, chord * 0.1);
    s.lineTo(0, chord * 0.5);
    s.closePath();
    return s;
  }
  const wingZ = -0.6 + Math.cos(tilt) * (L * 0.3);
  const wingY = 0.2 + Math.sin(-tilt) * (L * 0.3) + mid * 0.2;
  const span = 8.4 + rng() * 1.2;
  const wingGeo1 = extrudeGeo(wingShape(span, 2.6), 0.3);
  place(wingGeo1, { rot: [Math.PI / 2, 0, 0.1], pos: [mid * 0.4, wingY + 0.2, wingZ] });
  add(buckets, 'hull', paintFlat(wingGeo1, rng, HULL, { grime: 0.2, gradient: { color: ACCENT, from: 0, to: span, axis: 'x' } }));

  const stubGeo = extrudeGeo(wingShape(span * 0.22, 2.6), 0.3);
  place(stubGeo, { rot: [Math.PI / 2, 0, -0.35], pos: [-mid * 0.4, wingY, wingZ + 0.2], scl: [-1, 1, 1] });
  add(buckets, 'hull', paintFlat(stubGeo, rng, HULL, { grime: 0.3 }));

  const brokenWingGeo = extrudeGeo(wingShape(span * 0.7, 2.4), 0.26);
  const bwAngle = gate.angle + Math.PI; // keep broken debris away from the open gate
  const bwDist = 6 + rng() * 4;
  place(brokenWingGeo, {
    rot: [Math.PI / 2 + rng() * 0.3, rng() * Math.PI, 1.1],
    pos: [Math.cos(bwAngle) * bwDist, 0.3, Math.sin(bwAngle) * bwDist],
  });
  add(buckets, 'hull', paintFlat(brokenWingGeo, rng, HULL, { grime: 0.35 }));

  // Scattered cargo crates spilled from the hold.
  const crateCount = 4;
  for (let i = 0; i < crateCount; i++) {
    const a = range(rng, 0, Math.PI * 2);
    if (gate.isOpen(a)) continue;
    const d = 4 + rng() * 8;
    const w = 0.7 + rng() * 0.5;
    const crate = new THREE.BoxGeometry(w, w * (0.7 + rng() * 0.4), w);
    place(crate, { pos: [Math.cos(a) * d, w * 0.35, Math.sin(a) * d], rot: [0, rng() * Math.PI, (rng() - 0.5) * 0.5] });
    add(buckets, 'hull', paintFlat(crate, rng, i % 2 === 0 ? ACCENT : BELLY, { grime: 0.25, satJitter: 0.05 }));
  }

  // Sand burial mound hugging the forward hull.
  const mound = rockGeo(rng, 5.6, 1, 0.3);
  mound.scale(1.3, 0.3, 1.1);
  place(mound, { pos: [0, -1.1, 1.2] });
  add(buckets, 'hull', paintFlat(mound, rng, SAND, { hueJitter: 0.02, satJitter: 0.1, ligJitter: 0.1 }));

  // Debris field + rocks, respecting the open approach gate.
  const debrisCount = 9;
  for (let i = 0; i < debrisCount; i++) {
    const a = range(rng, 0, Math.PI * 2);
    if (gate.isOpen(a)) continue;
    const d = 5 + rng() * 9;
    const x = Math.cos(a) * d;
    const z = Math.sin(a) * d;
    if (rng() < 0.5) {
      const r = rockGeo(rng, 0.4 + rng() * 0.7, 0, 0.4);
      place(r, { pos: [x, 0.2, z], rot: [rng() * Math.PI, rng() * Math.PI, 0] });
      add(buckets, 'hull', paintFlat(r, rng, HULL, { grime: 0.4, satJitter: 0.12 }));
    } else {
      const plate = new THREE.BoxGeometry(0.8 + rng() * 0.9, 0.08, 0.5 + rng() * 0.5);
      place(plate, { pos: [x, 0.1, z], rot: [rng() * 0.3, rng() * Math.PI, rng() * 0.4] });
      add(buckets, 'hull', paintFlat(plate, rng, METAL, { grime: 0.35 }));
    }
  }

  // Loose cables: one merged (static), one kept separate for subtle sway animation.
  const anchorA = new THREE.Vector3(engR * 0.1, engY + 0.4, engZ - 0.4);
  const anchorB = new THREE.Vector3(2.4, 0.1, engZ + 1.6);
  const cable1 = cableGeo(anchorA, anchorB, 1.4, 0.06, 5, 10);
  add(buckets, 'hull', paintFlat(cable1, rng, DARK, { ligJitter: 0.04 }));

  const swingAnchor = new THREE.Vector3(-engR * 0.2, engY + 0.6, engZ - 0.6);
  const swingEnd = new THREE.Vector3(-2.6, -0.6, engZ + 0.4);
  const cable2 = paintFlat(cableGeo(swingAnchor, swingEnd, 1.1, 0.055, 5, 10), rng, DARK, { ligJitter: 0.05 });
  cable2.translate(-swingAnchor.x, -swingAnchor.y, -swingAnchor.z);
  const cableMat = materials.hull.clone();
  const cableMesh = new THREE.Mesh(cable2, cableMat);
  cableMesh.position.copy(swingAnchor);
  cableMesh.castShadow = true;
  group.add(cableMesh);
  group.userData.swingCable = cableMesh;
  group.userData.swingPhase = rng() * Math.PI * 2;

  // Longitudinal hull rails along the aft section: subtle structural detail
  // that reads as "ribbed" skin at walk-up range without extra draw calls.
  const railCount = 4;
  const aftLen = (L - breakAt) * 0.55;
  for (let i = 0; i < railCount; i++) {
    const a = (i / railCount) * Math.PI * 2 + 0.3;
    const rr = mid * 0.92;
    const rx = Math.cos(a) * rr;
    const startAxial = breakAt + gapLen * 1.8;
    const midAxial = startAxial + aftLen * 0.5;
    const ry = 0.75 + Math.sin(a) * rr * Math.cos(tilt) + Math.sin(-tilt) * midAxial;
    const rz = Math.cos(tilt) * midAxial - 0.6;
    const rail = new THREE.BoxGeometry(0.08, 0.06, aftLen);
    place(rail, { rot: [tilt, a, 0], pos: [rx, ry, rz] });
    add(buckets, 'hull', paintFlat(rail, rng, METAL, { ligJitter: 0.08, grime: 0.3 }));
  }

  // Snapped belly landing-gear strut with a bent wheel, half-collapsed.
  const gearAxial = breakAt - gapLen * 2.6;
  const gearZ = Math.cos(tilt) * gearAxial - 0.6;
  const gearY = 0.75 + Math.sin(-tilt) * gearAxial - mid * 0.9;
  const strutLeg = cylGeo(0.14, 0.18, 2.4, 8);
  place(strutLeg, { rot: [0.3 + rng() * 0.3, 0, 0.15], pos: [0.6, gearY + 1.0, gearZ] });
  add(buckets, 'hull', paintFlat(strutLeg, rng, METAL, { grime: 0.3, ligJitter: 0.1 }));
  const wheel = ringGeo(0.55, 0.22, 8, 16);
  place(wheel, { rot: [Math.PI / 2, 0.2, 0], pos: [0.6, gearY - 0.1, gearZ + 0.3] });
  add(buckets, 'hull', paintFlat(wheel, rng, DARK, { ligJitter: 0.1 }));

  // Broken antenna mast drooping off the spine, near the tail.
  const mastAxial = L * 0.72;
  const mastZ = Math.cos(tilt) * mastAxial - 0.6;
  const mastY = 0.75 + Math.sin(-tilt) * mastAxial + tail * 0.6;
  const mast = cylGeo(0.05, 0.08, 2.6, 6);
  place(mast, { rot: [tilt + Math.PI * 0.32, 0, 0.4], pos: [0.3, mastY, mastZ] });
  add(buckets, 'hull', paintFlat(mast, rng, METAL, { ligJitter: 0.1, grime: 0.2 }));
  const dish = cylGeo(0.5, 0.05, 0.22, 12);
  place(dish, { rot: [tilt + Math.PI * 0.32 + 1.3, 0, 0.4], pos: [0.3 + 1.1, mastY + 1.5, mastZ + 0.4] });
  add(buckets, 'hull', paintFlat(dish, rng, BELLY, { ligJitter: 0.1, grime: 0.25 }));

  // Bake a soft fake-directional shade into all merged static geometry.
  for (const g of buckets.hull) bakeShade(g, SUN, 0.18);

  assemble(group, buckets, materials);
  group.userData.kind = 'freighter';
  return group;
}

/** Subtle idle motion: a loose severed cable creaks in the wind. Settles
 * slightly once the wreck has been salvaged. */
export function animateFreighter(root: THREE.Group, seconds: number, active: boolean): void {
  const cable = root.userData.swingCable as THREE.Mesh | undefined;
  if (!cable) return;
  const phase = (root.userData.swingPhase as number) ?? 0;
  const amp = active ? 0.045 : 0.085;
  cable.rotation.z = Math.sin(seconds * 0.6 + phase) * amp;
  cable.rotation.x = Math.sin(seconds * 0.47 + phase * 1.3) * amp * 0.6;
}
