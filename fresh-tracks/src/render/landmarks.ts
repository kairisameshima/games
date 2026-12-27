import {
  BufferAttribute,
  BufferGeometry,
  DoubleSide,
  DynamicDrawUsage,
  Float32BufferAttribute,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  PointLight,
  Quaternion,
  ShaderMaterial,
  Vector3,
  type Scene,
} from "three";
import { cabinAt, LANTERN_SPACING, lanternAt, ROW_LENGTH, towerAt } from "../sim/landmarks.ts";
import type { Terrain } from "../sim/terrain.ts";
import { atmosphere, atmosphereGlsl } from "./atmosphere.ts";
import {
  CABLE_HEIGHT,
  CABLE_SPREAD,
  CHIMNEY,
  createCabin,
  createChair,
  createDistantChair,
  createLantern,
  createTower,
  LANTERN_HEIGHT,
  PORCH_LAMP,
} from "./landmarkParts.ts";
import { keepDepthBlending } from "./spray.ts";
import { SurfaceMaterial } from "./surfaceMaterial.ts";

const ROWS_BEHIND = 2;
const ROWS_AHEAD = 15;
const ROWS = ROWS_BEHIND + ROWS_AHEAD + 1;
const CABLE_STEPS = 8;
const CABLE_SAG = 1.7;
const CHAIRS_PER_ROW = 3;
const CHAIRS = ROWS * CHAIRS_PER_ROW * 2;
const CHAIR_GAP = ROW_LENGTH / CHAIRS_PER_ROW;
const CHAIR_SPEED = 2.3;
/** Chairs further down the hill than this are a few pixels wide and drawn as plain boxes, metres. */
const CLOSE_CHAIR = 85;
const LANTERNS_PER_ROW = ROW_LENGTH / LANTERN_SPACING;
const MAX_CABINS = 3;
const PUFFS = 18;
const LAMP_COLOR = 0xff9a3c;
const PORCH_LIGHT = 105;
const LANTERN_LIGHT = 26;

const cableVertex = /* glsl */ `
  attribute vec3 heading;
  attribute float side;
  varying vec3 vSpot;
  varying float vStrength;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vec3 toEye = cameraPosition - world.xyz;
    float reach = length(toEye);
    // Thinner than a pixel far away, so it is drawn a pixel wide and fainter.
    float width = max(0.03, reach * 0.0011);
    vStrength = min(1.0, 0.05 / width + 0.12);
    world.xyz += normalize(cross(heading, toEye)) * side * width;
    vSpot = world.xyz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const cableFragment = /* glsl */ `
  varying vec3 vSpot;
  varying float vStrength;
  ${atmosphereGlsl}
  void main() {
    vec3 steel = vec3(0.05, 0.06, 0.08) + uSkylight * 0.03 + uSunlight * 0.012;
    gl_FragColor = vec4(throughAir(steel, vSpot), vStrength);
  }
`;

const smokeVertex = /* glsl */ `
  attribute vec4 puff;
  uniform float uTime;
  varying vec2 vCorner;
  varying float vAge;
  varying float vSeed;
  void main() {
    float age = fract(uTime * 0.075 + puff.w);
    vec3 at = puff.xyz;
    float rise = age * 9.0;
    at.y += rise * (1.0 - 0.25 * age);
    at.x += sin(rise * 0.35 + puff.w * 9.0) * 0.45 * age - rise * 0.28;
    at.z += rise * 0.34 + cos(rise * 0.3 + puff.w * 5.0) * 0.3 * age;
    float turn = puff.w * 40.0 + age * 1.5;
    vec2 spun = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * position.xy;
    vec4 view = viewMatrix * vec4(at, 1.0);
    view.xy += spun * (0.55 + age * 3.4);
    vCorner = position.xy * 2.0;
    vAge = age;
    vSeed = puff.w;
    gl_Position = projectionMatrix * view;
  }
`;

const smokeFragment = /* glsl */ `
  varying vec2 vCorner;
  varying float vAge;
  varying float vSeed;
  ${atmosphereGlsl}
  void main() {
    float radius = length(vCorner);
    float lumps = texture2D(uNoise, vCorner * 0.16 + vSeed * 7.0).r;
    float body = smoothstep(0.1, 0.9, 1.0 - radius + (lumps - 0.5) * 1.3 - vAge * 0.2);
    vec3 color = uSkylight * 0.34 + uSunlight * 0.16;
    gl_FragColor = vec4(color, body * smoothstep(0.0, 0.08, vAge) * pow(max(1.0 - vAge, 0.0), 1.6) * 0.55);
  }
`;

/** The chairlift, cabins and run lanterns, moved down the hill row by row as the rider passes them. */
export class Landmarks {
  private readonly terrain: Terrain;
  private readonly material = new SurfaceMaterial({ wrap: 0.18, rim: 0.4, settled: 0.35, gloss: 0.08 }, { glow: true });
  private readonly towers = this.instances(createTower(), ROWS);
  private readonly chairs = this.instances(createChair(), CHAIRS);
  private readonly distantChairs = this.instances(createDistantChair(), CHAIRS);
  private readonly lanterns = this.instances(createLantern(), ROWS * LANTERNS_PER_ROW * 2);
  private readonly cabins = this.instances(createCabin(), MAX_CABINS);
  private readonly cable: Mesh<BufferGeometry, ShaderMaterial>;
  private readonly smoke: Mesh<InstancedBufferGeometry, ShaderMaterial>;
  private readonly porchLight = new PointLight(LAMP_COLOR, 0, 26, 1.8);
  private readonly lanternLight = new PointLight(LAMP_COLOR, 0, 14, 1.8);
  private readonly anchors: Vector3[] = [];
  private firstRow = NaN;

  private readonly matrix = new Matrix4();
  private readonly turn = new Quaternion();
  private readonly place = new Vector3();
  private readonly heading = new Vector3();
  private readonly up = new Vector3(0, 1, 0);
  private readonly one = new Vector3(1, 1, 1);
  private readonly swing = new Quaternion();
  private readonly across = new Vector3(1, 0, 0);

  constructor(scene: Scene, terrain: Terrain) {
    this.terrain = terrain;
    this.cable = new Mesh(cableGeometry(), new ShaderMaterial({
      vertexShader: cableVertex,
      fragmentShader: cableFragment,
      side: DoubleSide,
      uniforms: { ...atmosphere },
      ...keepDepthBlending,
    }));
    this.cable.frustumCulled = false;
    this.smoke = new Mesh(smokeGeometry(), new ShaderMaterial({
      vertexShader: smokeVertex,
      fragmentShader: smokeFragment,
      uniforms: { ...atmosphere },
      ...keepDepthBlending,
    }));
    this.smoke.frustumCulled = false;
    scene.add(
      this.towers,
      this.chairs,
      this.distantChairs,
      this.lanterns,
      this.cabins,
      this.cable,
      this.smoke,
      this.porchLight,
      this.lanternLight,
    );
  }

  update(riderX: number, riderZ: number, time: number): void {
    const row = Math.floor(riderZ / ROW_LENGTH) - ROWS_BEHIND;
    if (row !== this.firstRow) {
      this.firstRow = row;
      this.placeTowers();
      this.placeLanterns();
      this.placeCabins();
      this.stringCable();
    }
    this.moveChairs(riderZ, time);
    this.lightLanterns(riderX, riderZ);
  }

  private instances(geometry: BufferGeometry, count: number): InstancedMesh {
    const mesh = new InstancedMesh(geometry, this.material, count);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    // The set always surrounds the rider, so testing it against the view would only ever say yes.
    mesh.frustumCulled = false;
    return mesh;
  }

  private placeTowers(): void {
    for (let index = 0; index <= ROWS; index++) {
      const spot = towerAt(this.terrain, this.firstRow + index);
      const anchor = (this.anchors[index] ??= new Vector3());
      anchor.set(spot.x, this.terrain.height(spot.x, spot.z) + CABLE_HEIGHT, spot.z);
    }
    for (let index = 0; index < ROWS; index++) {
      const above = this.anchors[Math.max(0, index - 1)];
      this.heading.copy(this.anchors[index + 1]).sub(above);
      this.turn.setFromAxisAngle(this.up, Math.atan2(this.heading.x, this.heading.z));
      this.place.copy(this.anchors[index]).y -= CABLE_HEIGHT;
      this.towers.setMatrixAt(index, this.matrix.compose(this.place, this.turn, this.one));
    }
    this.towers.instanceMatrix.needsUpdate = true;
  }

  private placeLanterns(): void {
    let index = 0;
    for (let lantern = 0; lantern < ROWS * LANTERNS_PER_ROW; lantern++) {
      for (const side of [-1, 1]) {
        const spot = lanternAt(this.terrain, this.firstRow * LANTERNS_PER_ROW + lantern, side);
        this.place.set(spot.x, this.terrain.height(spot.x, spot.z), spot.z);
        // The arm holds the lamp out over the run.
        this.turn.setFromAxisAngle(this.up, side > 0 ? Math.PI : 0);
        this.lanterns.setMatrixAt(index++, this.matrix.compose(this.place, this.turn, this.one));
      }
    }
    this.lanterns.instanceMatrix.needsUpdate = true;
  }

  private placeCabins(): void {
    let placed = 0;
    const puffs = this.smoke.geometry.getAttribute("puff");
    for (let index = 0; index < ROWS && placed < MAX_CABINS; index++) {
      const spot = cabinAt(this.terrain, this.firstRow + index);
      if (!spot) continue;
      this.place.set(spot.x, this.terrain.height(spot.x, spot.z) + 0.5, spot.z);
      // Turned to look across the run and a little uphill, toward whoever is riding down.
      this.turn.setFromAxisAngle(this.up, -Math.PI / 2 - 0.5);
      this.cabins.setMatrixAt(placed, this.matrix.compose(this.place, this.turn, this.one));
      this.heading.set(CHIMNEY.x, CHIMNEY.y, CHIMNEY.z).applyMatrix4(this.matrix);
      for (let puff = 0; puff < PUFFS; puff++) puffs.setXYZW(placed * PUFFS + puff, this.heading.x, this.heading.y, this.heading.z, (puff + placed * 0.37) / PUFFS);
      if (placed === 0) this.porchLight.position.set(PORCH_LAMP.x, PORCH_LAMP.y, PORCH_LAMP.z).applyMatrix4(this.matrix);
      placed++;
    }
    puffs.needsUpdate = true;
    this.cabins.count = placed;
    this.cabins.instanceMatrix.needsUpdate = true;
    this.smoke.geometry.instanceCount = placed * PUFFS;
  }

  /** A point on one of the two cables, `along` rows from the first tower, plus which way the line runs there. */
  private onCable(along: number, side: number, out: Vector3): Vector3 {
    const span = Math.min(ROWS - 1, Math.floor(along));
    const share = along - span;
    this.heading.copy(this.anchors[span + 1]).sub(this.anchors[span]);
    const length = Math.hypot(this.heading.x, this.heading.z);
    out.lerpVectors(this.anchors[span], this.anchors[span + 1], share);
    out.x += (this.heading.z / length) * side * CABLE_SPREAD;
    out.z -= (this.heading.x / length) * side * CABLE_SPREAD;
    out.y -= CABLE_SAG * 4 * share * (1 - share);
    return out;
  }

  private stringCable(): void {
    const geometry = this.cable.geometry;
    const positions = geometry.getAttribute("position");
    const headings = geometry.getAttribute("heading");
    let vertex = 0;
    for (const side of [-1, 1]) {
      for (let step = 0; step <= ROWS * CABLE_STEPS; step++) {
        this.onCable(step / CABLE_STEPS, side, this.place);
        this.heading.normalize();
        for (let edge = 0; edge < 2; edge++) {
          positions.setXYZ(vertex, this.place.x, this.place.y, this.place.z);
          headings.setXYZ(vertex, this.heading.x, this.heading.y, this.heading.z);
          vertex++;
        }
      }
    }
    positions.needsUpdate = true;
    headings.needsUpdate = true;
  }

  private moveChairs(riderZ: number, time: number): void {
    const start = (this.firstRow + 0.5) * ROW_LENGTH;
    this.chairs.count = 0;
    this.distantChairs.count = 0;
    for (const side of [-1, 1]) {
      // One cable carries chairs up the hill, the other brings them back down.
      const travelled = ((time * CHAIR_SPEED * side) % CHAIR_GAP) + (side > 0 ? 0 : CHAIR_GAP / 2);
      const offset = (((travelled - start) % CHAIR_GAP) + CHAIR_GAP) % CHAIR_GAP;
      for (let chair = 0; chair < ROWS * CHAIRS_PER_ROW; chair++) {
        const along = (offset + chair * CHAIR_GAP) / ROW_LENGTH;
        this.onCable(Math.min(ROWS - 0.001, along), side, this.place);
        const facing = Math.atan2(this.heading.x, this.heading.z) + (side > 0 ? 0 : Math.PI);
        this.turn.setFromAxisAngle(this.up, facing);
        this.swing.setFromAxisAngle(this.across, 0.045 * Math.sin(time * 1.3 + chair * 2.1));
        const set = Math.abs(this.place.z - riderZ) < CLOSE_CHAIR ? this.chairs : this.distantChairs;
        set.setMatrixAt(set.count++, this.matrix.compose(this.place, this.turn.multiply(this.swing), this.one));
      }
    }
    this.chairs.instanceMatrix.needsUpdate = true;
    this.distantChairs.instanceMatrix.needsUpdate = true;
  }

  /** Real light only follows the lantern nearest the rider; the snow shader paints a pool under every other. */
  private lightLanterns(riderX: number, riderZ: number): void {
    const lit = Math.max(0, Math.min(1, (atmosphere.uNight.value - 0.08) / 0.42));
    this.porchLight.intensity = PORCH_LIGHT * lit;
    this.lanternLight.intensity = LANTERN_LIGHT * lit;
    const side = riderX > this.terrain.runCenter(riderZ) ? 1 : -1;
    const spot = lanternAt(this.terrain, Math.round(riderZ / LANTERN_SPACING - 0.5), side);
    this.lanternLight.position.set(spot.x - side * 0.26, this.terrain.height(spot.x, spot.z) + LANTERN_HEIGHT - 0.2, spot.z);
  }
}

function cableGeometry(): BufferGeometry {
  const steps = ROWS * CABLE_STEPS + 1;
  const vertices = steps * 2 * 2;
  const sides = new Float32Array(vertices).map((_, vertex) => (vertex % 2 === 0 ? -1 : 1));
  const indices: number[] = [];
  for (let line = 0; line < 2; line++) {
    for (let step = 0; step < steps - 1; step++) {
      const corner = (line * steps + step) * 2;
      indices.push(corner, corner + 1, corner + 2, corner + 1, corner + 3, corner + 2);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(new Float32Array(vertices * 3), 3).setUsage(DynamicDrawUsage));
  geometry.setAttribute("heading", new BufferAttribute(new Float32Array(vertices * 3), 3).setUsage(DynamicDrawUsage));
  geometry.setAttribute("side", new BufferAttribute(sides, 1));
  geometry.setIndex(indices);
  return geometry;
}

function smokeGeometry(): InstancedBufferGeometry {
  const geometry = new InstancedBufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
  geometry.setIndex([0, 1, 2, 0, 2, 3]);
  geometry.setAttribute("puff", new InstancedBufferAttribute(new Float32Array(MAX_CABINS * PUFFS * 4), 4));
  return geometry;
}
