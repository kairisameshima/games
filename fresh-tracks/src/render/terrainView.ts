import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DoubleSide,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  Quaternion,
  Vector3,
  type Scene,
  type WebGLRenderer,
} from "three";
import { createRandom } from "../sim/rng.ts";
import { bodyYaw, type RiderState } from "../sim/rider.ts";
import { CHUNK_SIZE, type Obstacle, type Terrain } from "../sim/terrain.ts";
import type { Palette } from "./palette.ts";
import {
  createClosePine,
  createDistantPine,
  createGrassGeometry,
  createHillsidePine,
  createRockGeometry,
  FAR_HILLSIDE,
  NEAR_HILLSIDE,
  PINE_SHAPES,
  type Pine,
} from "./props.ts";
import type { Quality } from "./quality.ts";
import { applySnowPalette, createSnowUniforms, SnowMaterial } from "./snowMaterial.ts";
import { SurfaceMaterial } from "./surfaceMaterial.ts";
import { TrackMap } from "./trackMap.ts";

/** 3 is around the rider, 2 the near hillside, 1 the far hillside, 0 the horizon. */
type Detail = 0 | 1 | 2 | 3;

/** Quads along a chunk's side, by detail. */
const SEGMENTS: Record<Detail, number> = { 0: 8, 1: 16, 2: 32, 3: 32 };
/** The coarsest detail the rider can leave a track in. */
const TRACKED_DETAIL = 2;
const DETAILED_ROWS = 7;
const ROWS_BEHIND = 1;
const VIEW_SIDE_METRES = 184;
/** Chunks this close get trees with separate boughs, and grass. */
const CLOSE_METRES = 66;
const MIDDLE_METRES = 170;
/** New chunks are built until this much of a frame is spent, nearest first. */
const BUILD_BUDGET_MS = 3;
/** Before the first frame there is nothing to keep smooth, so the whole view is built at once. */
const FIRST_BUILD_BUDGET_MS = 1500;
/** Pines are planted a little into the slope so their trunks never float on the downhill side. */
const PINE_SINK = 0.35;
const GRASS_CLUMPS = 26;
const HOLLOW_REACH = 2;

const GRID_STEP = CHUNK_SIZE / SEGMENTS[TRACKED_DETAIL];
/** Snow the board touches is swapped for patches this wide with a grid this much finer. */
const PATCH_SIZE = 4;
const PATCH_DIVISIONS = 40;
const PATCH_STEP = PATCH_SIZE / PATCH_DIVISIONS;
const PATCH_QUADS = PATCH_SIZE / GRID_STEP;
const PATCHES_PER_CHUNK = CHUNK_SIZE / PATCH_SIZE;
/** Patches reach past the board and its banks, so no displaced vertex lands on the coarse mesh beside them. */
const PATCH_REACH = 1.7;

interface ChunkView {
  detail: Detail;
  readonly group: Group;
  snow: Mesh;
  /** By column and row within the chunk. */
  readonly patches: Map<number, Mesh>;
  props: InstancedMesh[];
}

interface WantedChunk {
  key: number;
  cx: number;
  cz: number;
  distance: number;
  detail: Detail;
}

/** Cuts the coarse quads out of a chunk's mesh and returns a fine grid that fits the hole exactly. */
function cutPatch(source: BufferGeometry, x: number, z: number): BufferGeometry {
  const coarse = source.getIndex()!;
  const segments = SEGMENTS[TRACKED_DETAIL];
  for (let row = 0; row < PATCH_QUADS; row++) {
    const start = ((z / GRID_STEP + row) * segments + x / GRID_STEP) * 6;
    coarse.array.fill(0, start, start + PATCH_QUADS * 6);
  }
  coarse.needsUpdate = true;

  const stride = PATCH_DIVISIONS + 1;
  const positions = new Float32Array(stride * stride * 3);
  const normals = new Float32Array(stride * stride * 3);
  const cover = new Float32Array(stride * stride * 4);
  const indices = new Uint16Array(PATCH_DIVISIONS * PATCH_DIVISIONS * 6);
  const height = source.getAttribute("position");
  const slope = source.getAttribute("normal");
  const depth = source.getAttribute("cover");
  for (let row = 0; row < stride; row++) {
    for (let col = 0; col < stride; col++) {
      const i = row * stride + col;
      const px = x + col * PATCH_STEP;
      const pz = z + row * PATCH_STEP;
      const cx = Math.min(segments - 1, Math.floor(px / GRID_STEP));
      const cz = Math.min(segments - 1, Math.floor(pz / GRID_STEP));
      const u = px / GRID_STEP - cx;
      const v = pz / GRID_STEP - cz;
      // Interpolate the original triangles rather than the terrain, so the outer edge stays watertight.
      const first = cz * (segments + 1) + cx;
      const opposite = u + v > 1;
      const a = opposite ? first + segments + 2 : first;
      const b = first + 1;
      const c = first + segments + 1;
      const wa = Math.abs(1 - u - v);
      const wb = opposite ? 1 - v : u;
      const wc = opposite ? 1 - u : v;
      positions.set([px, height.getY(a) * wa + height.getY(b) * wb + height.getY(c) * wc, pz], i * 3);
      for (let axis = 0; axis < 3; axis++) {
        normals[i * 3 + axis] = slope.getComponent(a, axis) * wa + slope.getComponent(b, axis) * wb + slope.getComponent(c, axis) * wc;
      }
      for (let field = 0; field < 4; field++) {
        cover[i * 4 + field] = depth.getComponent(a, field) * wa + depth.getComponent(b, field) * wb + depth.getComponent(c, field) * wc;
      }
      if (col < PATCH_DIVISIONS && row < PATCH_DIVISIONS) {
        indices.set([i, i + stride, i + 1, i + 1, i + stride, i + stride + 1], (row * PATCH_DIVISIONS + col) * 6);
      }
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setAttribute("normal", new BufferAttribute(normals, 3));
  geometry.setAttribute("cover", new BufferAttribute(cover, 4));
  geometry.setIndex(new BufferAttribute(indices, 1));
  geometry.computeBoundingSphere();
  return geometry;
}

function detailAt(row: number, distance: number): Detail {
  if (row > DETAILED_ROWS) return 0;
  if (distance > MIDDLE_METRES) return 1;
  return distance > CLOSE_METRES ? 2 : 3;
}

/** Shadows draw the plain caster at the front of the mesh; the eye sees everything after it. */
function castFromOutline(mesh: InstancedMesh, pine: Pine): void {
  mesh.onBeforeShadow = () => pine.geometry.setDrawRange(0, pine.casterIndices);
  mesh.onAfterShadow = () => pine.geometry.setDrawRange(pine.casterIndices, Infinity);
  pine.geometry.setDrawRange(pine.casterIndices, Infinity);
}

function chunkKey(cx: number, cz: number): number {
  return cz * 65536 + cx + 32768;
}

/** Draws the snow, forest and rocks of every chunk near the rider, building and dropping chunks as they ride. */
export class TerrainView {
  private readonly scene: Scene;
  private readonly terrain: Terrain;
  private readonly quality: Quality;
  private readonly tracks: TrackMap;
  private readonly snowUniforms = createSnowUniforms();
  private readonly snowMaterial: SnowMaterial;
  private readonly yieldingMaterial: SnowMaterial;
  private readonly pineMaterial = new SurfaceMaterial({ wrap: 0.35, through: 0.5, rim: 0.3, sway: 0.05 });
  private readonly rockMaterial = new SurfaceMaterial({ wrap: 0.1, rim: 0.25, settled: 0.7 });
  private readonly grassMaterial: SurfaceMaterial;
  private readonly pines: Record<Detail, Pine[]>;
  private readonly rock = createRockGeometry(3);
  private readonly distantRock = createRockGeometry(1);
  private readonly grass = createGrassGeometry();
  private readonly views = new Map<number, ChunkView>();
  private wanted: WantedChunk[] = [];
  private started = false;
  private readonly matrix = new Matrix4();
  private readonly rotation = new Quaternion();
  private readonly position = new Vector3();
  private readonly scale = new Vector3();
  private readonly up = new Vector3(0, 1, 0);
  private readonly shade = new Color();

  constructor(scene: Scene, terrain: Terrain, quality: Quality) {
    this.scene = scene;
    this.terrain = terrain;
    this.quality = quality;
    this.tracks = new TrackMap(quality.trackMapSize);
    this.snowMaterial = new SnowMaterial(this.tracks, this.snowUniforms, false);
    this.yieldingMaterial = new SnowMaterial(this.tracks, this.snowUniforms, true);
    this.grassMaterial = new SurfaceMaterial({ wrap: 0.5, through: 0.7, rim: 0.05, sway: 1.6 }, { tracks: this.tracks });
    this.pineMaterial.side = DoubleSide;
    this.grassMaterial.side = DoubleSide;
    const shapes = Array.from({ length: PINE_SHAPES }, (_, shape) => shape);
    this.pines = {
      0: shapes.map(createDistantPine),
      1: shapes.map((shape) => createHillsidePine(shape, FAR_HILLSIDE)),
      2: shapes.map((shape) => createHillsidePine(shape, NEAR_HILLSIDE)),
      3: shapes.map(createClosePine),
    };
  }

  applyPalette(palette: Palette): void {
    applySnowPalette(this.snowUniforms, palette);
    this.pineMaterial.color.copy(palette.needles);
    this.grassMaterial.color.copy(palette.needles);
  }

  /** Sinks the snow under the board and draws the marks made since the last frame. Call before rendering the scene. */
  drawTracks(renderer: WebGLRenderer, rider: RiderState): void {
    const marks = this.terrain.snow.takeMarks();
    const last = marks[marks.length - 1];
    this.refine(rider.x, rider.z);
    if (last) this.refine(last.x, last.z);
    this.tracks.update(renderer, rider.x, rider.z, marks);
    const yaw = bodyYaw(rider);
    const touching = !rider.airborne && rider.wipeoutSeconds <= 0;
    this.snowUniforms.uBoard.value.set(rider.x, rider.z, Math.sin(yaw), Math.cos(yaw));
    this.snowUniforms.uPress.value = touching ? rider.sink + 0.02 : 0;
  }

  update(riderX: number, riderZ: number): void {
    this.listWanted(riderX, riderZ);
    const keep = new Set(this.wanted.map((chunk) => chunk.key));
    for (const [key, view] of this.views) {
      if (keep.has(key)) continue;
      this.disposeView(view);
      this.views.delete(key);
    }

    const deadline = performance.now() + (this.started ? BUILD_BUDGET_MS : FIRST_BUILD_BUDGET_MS);
    this.started = true;
    for (const chunk of this.wanted) {
      if (this.views.get(chunk.key)?.detail === chunk.detail) continue;
      this.buildChunk(chunk);
      if (performance.now() > deadline) break;
    }
  }

  private listWanted(riderX: number, riderZ: number): void {
    const riderCz = Math.floor(riderZ / CHUNK_SIZE);
    this.wanted = [];
    for (let row = -ROWS_BEHIND; row <= DETAILED_ROWS + this.quality.farRows; row++) {
      const cz = riderCz + row;
      const rowCenter = this.terrain.runCenter((cz + 0.5) * CHUNK_SIZE);
      const nearest = row <= 1 ? riderX : rowCenter;
      const minCx = Math.floor((Math.min(nearest, rowCenter) - VIEW_SIDE_METRES) / CHUNK_SIZE);
      const maxCx = Math.floor((Math.max(nearest, rowCenter) + VIEW_SIDE_METRES) / CHUNK_SIZE);
      for (let cx = minCx; cx <= maxCx; cx++) {
        const distance = Math.hypot((cx + 0.5) * CHUNK_SIZE - riderX, (cz + 0.5) * CHUNK_SIZE - riderZ);
        this.wanted.push({ key: chunkKey(cx, cz), cx, cz, distance, detail: detailAt(row, distance) });
      }
    }
    this.wanted.sort((a, b) => a.distance - b.distance);
  }

  /** Makes sure the snow around a point is fine enough to show the board sinking into it. */
  private refine(x: number, z: number): void {
    for (let row = Math.floor((z - PATCH_REACH) / PATCH_SIZE); row <= Math.floor((z + PATCH_REACH) / PATCH_SIZE); row++) {
      for (let col = Math.floor((x - PATCH_REACH) / PATCH_SIZE); col <= Math.floor((x + PATCH_REACH) / PATCH_SIZE); col++) {
        const cx = Math.floor(col / PATCHES_PER_CHUNK);
        const cz = Math.floor(row / PATCHES_PER_CHUNK);
        const view = this.views.get(chunkKey(cx, cz));
        if (!view || view.detail < TRACKED_DETAIL) continue;
        const localCol = col - cx * PATCHES_PER_CHUNK;
        const localRow = row - cz * PATCHES_PER_CHUNK;
        const key = localRow * PATCHES_PER_CHUNK + localCol;
        if (view.patches.has(key)) continue;
        const patch = cutPatch(view.snow.geometry, localCol * PATCH_SIZE, localRow * PATCH_SIZE);
        view.patches.set(key, this.addSnow(view.group, patch, this.yieldingMaterial));
      }
    }
  }

  private addSnow(group: Group, geometry: BufferGeometry, material: SnowMaterial): Mesh {
    const mesh = new Mesh(geometry, material);
    mesh.receiveShadow = true;
    group.add(mesh);
    return mesh;
  }

  private disposeView(view: ChunkView): void {
    this.scene.remove(view.group);
    view.snow.geometry.dispose();
    this.disposePatches(view);
    for (const mesh of view.props) mesh.dispose();
  }

  private disposePatches(view: ChunkView): void {
    for (const mesh of view.patches.values()) {
      view.group.remove(mesh);
      mesh.geometry.dispose();
    }
    view.patches.clear();
  }

  /** Builds a chunk, or swaps the parts of an existing one that change with its detail. */
  private buildChunk(chunk: WantedChunk): void {
    const originX = chunk.cx * CHUNK_SIZE;
    const originZ = chunk.cz * CHUNK_SIZE;
    let view = this.views.get(chunk.key);
    if (!view) {
      const group = new Group();
      // Vertices are stored relative to the chunk's corner so precision holds far down the mountain.
      group.position.set(originX, this.terrain.height(originX, originZ), originZ);
      const snow = this.addSnow(group, this.snowGeometry(group.position, SEGMENTS[chunk.detail]), this.snowMaterial);
      view = { detail: chunk.detail, group, snow, patches: new Map(), props: [] };
      this.scene.add(group);
      this.views.set(chunk.key, view);
    } else if (SEGMENTS[view.detail] !== SEGMENTS[chunk.detail]) {
      this.disposePatches(view);
      view.snow.geometry.dispose();
      view.snow.geometry = this.snowGeometry(view.group.position, SEGMENTS[chunk.detail]);
    }
    view.detail = chunk.detail;
    for (const mesh of view.props) {
      view.group.remove(mesh);
      mesh.dispose();
    }
    view.props = this.buildProps(chunk, view.group);
  }

  private buildProps(chunk: WantedChunk, group: Group): InstancedMesh[] {
    const obstacles = this.terrain.chunkObstacles(chunk.cx, chunk.cz);
    const pines = obstacles.filter((obstacle) => obstacle.kind === "pine");
    const props: InstancedMesh[] = [];
    if (chunk.detail >= TRACKED_DETAIL) {
      for (let shape = 0; shape < PINE_SHAPES; shape++) {
        props.push(...this.plantPines(pines.filter((pine) => pine.id % PINE_SHAPES === shape), this.pines[chunk.detail][shape], group));
      }
    } else {
      // Far off, one shape per chunk is one draw call and still leaves the hillside varied.
      props.push(...this.plantPines(pines, this.pines[chunk.detail][Math.abs(chunk.cx + chunk.cz) % PINE_SHAPES], group));
    }
    const rocks = obstacles.filter((obstacle) => obstacle.kind === "rock");
    if (chunk.detail > 0) props.push(...this.plant(rocks, chunk.detail >= TRACKED_DETAIL ? this.rock : this.distantRock, this.rockMaterial, group));
    if (chunk.detail === 3) props.push(...this.plantGrass(chunk, group));
    return props;
  }

  private plantPines(obstacles: Obstacle[], pine: Pine, group: Group): InstancedMesh[] {
    const planted = this.plant(obstacles, pine.geometry, this.pineMaterial, group);
    for (const mesh of planted) {
      if (pine.casterIndices === 0) mesh.castShadow = false;
      else castFromOutline(mesh, pine);
    }
    return planted;
  }

  private plant(obstacles: Obstacle[], geometry: BufferGeometry, material: SurfaceMaterial, group: Group): InstancedMesh[] {
    if (obstacles.length === 0) return [];
    const mesh = new InstancedMesh(geometry, material, obstacles.length);
    obstacles.forEach((obstacle, index) => {
      mesh.setMatrixAt(index, this.placeObstacle(obstacle, group.position));
      // Neighbours differ slightly in tone, so a stand of trees does not read as one stamped shape.
      mesh.setColorAt(index, this.shade.setScalar(0.86 + 0.22 * ((obstacle.id * 0.618) % 1)));
    });
    return [this.addProps(mesh, group)];
  }

  private addProps(mesh: InstancedMesh, group: Group): InstancedMesh {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    group.add(mesh);
    return mesh;
  }

  /** Grass grows in drifts along the sides of the run. It is only scenery, so the simulation never sees it. */
  private plantGrass(chunk: WantedChunk, group: Group): InstancedMesh[] {
    const random = createRandom(chunk.key ^ this.terrain.seed);
    const spots: Vector3[] = [];
    for (let clump = 0; clump < GRASS_CLUMPS; clump++) {
      const x = (chunk.cx + random()) * CHUNK_SIZE;
      const z = (chunk.cz + random()) * CHUNK_SIZE;
      const offset = Math.abs(x - this.terrain.runCenter(z)) / this.terrain.runHalfWidth(z);
      const count = 2 + Math.floor(random() * 5);
      const keep = offset > 0.32 && offset < 1.15 && random() < 0.75;
      for (let tuft = 0; tuft < count; tuft++) {
        const tuftX = x + (random() - 0.5) * 3.2;
        const tuftZ = z + (random() - 0.5) * 3.2;
        if (keep) spots.push(new Vector3(tuftX, this.terrain.height(tuftX, tuftZ), tuftZ));
      }
    }
    if (spots.length === 0) return [];
    const mesh = new InstancedMesh(this.grass, this.grassMaterial, spots.length);
    spots.forEach((spot, index) => {
      this.rotation.setFromAxisAngle(this.up, index * 2.4);
      this.scale.setScalar(0.65 + ((index * 0.618) % 1) * 0.8);
      mesh.setMatrixAt(index, this.matrix.compose(spot.sub(group.position), this.rotation, this.scale));
    });
    return [this.addProps(mesh, group)];
  }

  private placeObstacle(obstacle: Obstacle, origin: Vector3): Matrix4 {
    const ground = this.terrain.height(obstacle.x, obstacle.z);
    const sink = obstacle.kind === "pine" ? PINE_SINK : 0.2 * obstacle.scale;
    this.position.set(obstacle.x - origin.x, ground - origin.y - sink, obstacle.z - origin.z);
    this.rotation.setFromAxisAngle(this.up, obstacle.yaw);
    this.scale.setScalar(obstacle.scale);
    if (obstacle.kind === "pine") this.scale.y *= 1.05 + Math.sin(obstacle.yaw) * 0.22;
    return this.matrix.compose(this.position, this.rotation, this.scale);
  }

  private snowGeometry(origin: Vector3, segments: number): BufferGeometry {
    const terrain = this.terrain;
    const step = CHUNK_SIZE / segments;
    const row = segments + 1;
    // Sampling a wider grid once gives every vertex its neighbours, instead of four more samples each.
    const padded = row + HOLLOW_REACH * 2;
    const heights = new Float32Array(padded * padded);
    for (let j = 0; j < padded; j++) {
      const z = origin.z + (j - HOLLOW_REACH) * step;
      for (let i = 0; i < padded; i++) heights[j * padded + i] = terrain.height(origin.x + (i - HOLLOW_REACH) * step, z) - origin.y;
    }

    const positions = new Float32Array(row * row * 3);
    const normals = new Float32Array(row * row * 3);
    const cover = new Float32Array(row * row * 4);
    for (let j = 0; j < row; j++) {
      const z = origin.z + j * step;
      const center = terrain.runCenter(z);
      const halfWidth = terrain.runHalfWidth(z);
      for (let i = 0; i < row; i++) {
        const vertex = j * row + i;
        const at = (j + HOLLOW_REACH) * padded + i + HOLLOW_REACH;
        const x = origin.x + i * step;
        const slopeX = (heights[at + 1] - heights[at - 1]) / (2 * step);
        const slopeZ = (heights[at + padded] - heights[at - padded]) / (2 * step);
        const length = Math.hypot(slopeX, 1, slopeZ);
        const around = heights[at - HOLLOW_REACH] + heights[at + HOLLOW_REACH] + heights[at - HOLLOW_REACH * padded] + heights[at + HOLLOW_REACH * padded];
        const hollow = (around / 4 - heights[at]) / (step * HOLLOW_REACH);
        positions.set([i * step, heights[at], j * step], vertex * 3);
        normals.set([-slopeX / length, 1 / length, -slopeZ / length], vertex * 3);
        cover.set([x - center, terrain.freshDepth(x, z), Math.max(-0.3, Math.min(0.5, hollow * 1.6)), halfWidth], vertex * 4);
      }
    }
    const indices = new Uint16Array(segments * segments * 6);
    let index = 0;
    for (let j = 0; j < segments; j++) {
      for (let i = 0; i < segments; i++) {
        const corner = j * row + i;
        indices.set([corner, corner + row, corner + 1, corner + 1, corner + row, corner + row + 1], index);
        index += 6;
      }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(positions, 3));
    geometry.setAttribute("normal", new BufferAttribute(normals, 3));
    geometry.setAttribute("cover", new BufferAttribute(cover, 4));
    geometry.setIndex(new BufferAttribute(indices, 1));
    geometry.computeBoundingSphere();
    return geometry;
  }
}
