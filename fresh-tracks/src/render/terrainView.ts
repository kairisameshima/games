import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DataTexture,
  Group,
  InstancedMesh,
  LinearFilter,
  LinearMipmapLinearFilter,
  Matrix4,
  Mesh,
  MeshStandardMaterial,
  Quaternion,
  RedFormat,
  RepeatWrapping,
  Vector3,
  type Scene,
} from "three";
import { latticeValue, valueNoise } from "../sim/noise.ts";
import { CHUNK_SIZE, type Obstacle, type SlopeGradient, type Terrain } from "../sim/terrain.ts";
import { DIVISIONS, SPACING, STRIDE, TILE, type SnowTile } from "../sim/snow.ts";
import type { Palette } from "./palette.ts";
import { createPineGeometry, createRockGeometry } from "./props.ts";

const SEGMENTS = 32;
const VIEW_AHEAD_CHUNKS = 7;
const VIEW_BEHIND_CHUNKS = 1;
const VIEW_SIDE_METRES = 180;
/** Building a chunk takes a few milliseconds, so new ones are spread across frames, nearest first. */
const BUILDS_PER_FRAME = 3;
/** Pines are planted a little into the slope so their trunks never float on the downhill side. */
const PINE_SINK = 0.4;
const GROOMED_TINT = new Color("#dae6ff");
const POWDER_TINT = new Color("#ffffff");
const GRAIN_SIZE = 256;

/** A repeating grain field with mipmaps so fine snow texture doesn't shimmer at speed. */
function snowGrain(): DataTexture {
  const grain = new Uint8Array(GRAIN_SIZE * GRAIN_SIZE);
  for (let pixel = 0; pixel < grain.length; pixel++) {
    grain[pixel] = latticeValue(pixel % GRAIN_SIZE, Math.floor(pixel / GRAIN_SIZE), 17) * 256;
  }
  const texture = new DataTexture(grain, GRAIN_SIZE, GRAIN_SIZE, RedFormat);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.generateMipmaps = true;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

const sparkleVaryings = /* glsl */ `
  varying vec3 vSparklePosition;
  varying vec2 vRun;
`;

const sparkleFragment = /* glsl */ `
  {
    vec2 slope = vSparklePosition.xz;
    float grain = texture2D(grainField, slope * .14).r - .5;
    float drifts = texture2D(grainField, (slope + vec2(slope.y * .35, 0.0)) * vec2(.006, .0012)).r - .5;
    // Tracks from the snow groomer follow the bends of the run and taper out in powder.
    float ribs = vRun.x * 46.0;
    float groomed = (1.0 - smoothstep(.0, .5, vRun.y)) * (1.0 - smoothstep(.6, 2.8, fwidth(ribs)));
    diffuseColor.rgb *= 1.0 + grain * .18 + drifts * (.14 + vRun.y * .14) + cos(ribs) * .07 * groomed;

    vec2 cell = floor(slope * 9.0);
    float seed = texture2D(grainField, (cell + .5) / ${GRAIN_SIZE.toFixed(1)}, -6.0).r;
    vec3 toCamera = normalize(cameraPosition - vSparklePosition);
    float facing = fract(seed * 7.0 + dot(toCamera, vec3(3.1, 1.7, 2.3)));
    float spot = 1.0 - smoothstep(.05, .23, length(fract(slope * 9.0) - .5));
    float glint = smoothstep(.955, 1.0, facing) * step(.77, seed) * spot;
    // Cells seen edge-on smear into streaks, so glints fade at grazing angles.
    float headOn = smoothstep(0.25, 0.6, dot(normalize(vViewPosition), normal));
    float near = 1.0 - smoothstep(5.0, 28.0, length(cameraPosition - vSparklePosition));
    totalEmissiveRadiance += vec3(glint * headOn * near * sparkleStrength * 3.0);
  }
`;

interface ChunkView {
  readonly group: Group;
  readonly snow: Mesh;
  readonly patches: Map<SnowTile, SnowPatch>;
  readonly meshes: (Mesh | InstancedMesh)[];
}

const GRID_STEP = CHUNK_SIZE / SEGMENTS;
const TILE_QUADS = TILE / GRID_STEP;
const PATCH_VERTICES = STRIDE * STRIDE;

/** Replace the four coarse quads only where a board cut the surface. Interpolate the original
 * triangles rather than resampling terrain noise so every outer edge stays watertight. */
class SnowPatch {
  readonly geometry = new BufferGeometry();
  private readonly base = new Float32Array(PATCH_VERTICES);
  private readonly tint = new Float32Array(PATCH_VERTICES * 3);
  private revision = -1;

  constructor(source: BufferGeometry, x: number, z: number) {
    const coarse = source.getIndex()!;
    const positions = new Float32Array(PATCH_VERTICES * 3);
    const uv = new Float32Array(PATCH_VERTICES * 2);
    const indices = new Uint16Array(DIVISIONS * DIVISIONS * 6);
    const height = source.getAttribute("position");
    const colors = source.getAttribute("color");
    const run = source.getAttribute("uv");
    for (let row = 0; row < TILE_QUADS; row++) {
      const start = ((z / GRID_STEP + row) * SEGMENTS + x / GRID_STEP) * 6;
      coarse.array.fill(0, start, start + TILE_QUADS * 6);
    }
    coarse.needsUpdate = true;

    for (let row = 0; row < STRIDE; row++) {
      for (let col = 0; col < STRIDE; col++) {
        const i = row * STRIDE + col;
        const px = x + col * SPACING;
        const pz = z + row * SPACING;
        const cx = Math.min(SEGMENTS - 1, Math.floor(px / GRID_STEP));
        const cz = Math.min(SEGMENTS - 1, Math.floor(pz / GRID_STEP));
        const u = px / GRID_STEP - cx;
        const v = pz / GRID_STEP - cz;
        const first = cz * (SEGMENTS + 1) + cx;
        const opposite = u + v > 1;
        const a = opposite ? first + SEGMENTS + 2 : first;
        const b = first + 1;
        const c = first + SEGMENTS + 1;
        const wa = Math.abs(1 - u - v);
        const wb = opposite ? 1 - v : u;
        const wc = opposite ? 1 - u : v;
        positions[i * 3] = px;
        positions[i * 3 + 2] = pz;
        this.base[i] = height.getY(a) * wa + height.getY(b) * wb + height.getY(c) * wc;
        for (let axis = 0; axis < 3; axis++) {
          this.tint[i * 3 + axis] = colors.getComponent(a, axis) * wa + colors.getComponent(b, axis) * wb + colors.getComponent(c, axis) * wc;
        }
        uv[i * 2] = run.getX(a) * wa + run.getX(b) * wb + run.getX(c) * wc;
        uv[i * 2 + 1] = run.getY(a) * wa + run.getY(b) * wb + run.getY(c) * wc;
        if (col < DIVISIONS && row < DIVISIONS) {
          indices.set([i, i + STRIDE, i + 1, i + 1, i + STRIDE, i + STRIDE + 1], (row * DIVISIONS + col) * 6);
        }
      }
    }
    this.geometry.setAttribute("position", new BufferAttribute(positions, 3));
    this.geometry.setAttribute("color", new BufferAttribute(new Float32Array(this.tint.length), 3));
    this.geometry.setAttribute("uv", new BufferAttribute(uv, 2));
    this.geometry.setIndex(new BufferAttribute(indices, 1));
  }

  update(tile: SnowTile): void {
    if (tile.revision === this.revision) return;
    this.revision = tile.revision;
    const position = this.geometry.getAttribute("position");
    const color = this.geometry.getAttribute("color");
    for (let i = 0; i < PATCH_VERTICES; i++) {
      position.setY(i, this.base[i] + tile.displacement[i]);
      const packed = tile.packed[i];
      // Shade compressed snow blue-grey while leaving the raised banks bright.
      color.setXYZ(i, this.tint[i * 3] * (1 - packed * .84), this.tint[i * 3 + 1] * (1 - packed * .72), this.tint[i * 3 + 2] * (1 - packed * .46));
    }
    position.needsUpdate = color.needsUpdate = true;
    this.geometry.computeVertexNormals();
    this.geometry.computeBoundingSphere();
  }
}

function chunkKey(cx: number, cz: number): number {
  return cz * 65536 + cx + 32768;
}

/** Draws the snow, pines and rocks of every chunk near the rider, building and dropping chunks as they ride. */
export class TerrainView {
  private readonly scene: Scene;
  private readonly terrain: Terrain;
  private readonly views = new Map<number, ChunkView>();
  private readonly wanted: { key: number; cx: number; cz: number; distance: number }[] = [];
  private readonly snowMaterial: MeshStandardMaterial;
  private readonly propMaterial: MeshStandardMaterial;
  private readonly pineGeometry = createPineGeometry();
  private readonly rockGeometry = createRockGeometry();
  private readonly sparkleStrength = { value: 1 };
  private readonly grainField = { value: snowGrain() };
  private readonly gradient: SlopeGradient = { x: 0, z: 0 };
  private readonly matrix = new Matrix4();
  private readonly rotation = new Quaternion();
  private readonly position = new Vector3();
  private readonly scale = new Vector3();
  private readonly up = new Vector3(0, 1, 0);

  constructor(scene: Scene, terrain: Terrain) {
    this.scene = scene;
    this.terrain = terrain;
    this.snowMaterial = new MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
    this.snowMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.sparkleStrength = this.sparkleStrength;
      shader.uniforms.grainField = this.grainField;
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>\n${sparkleVaryings}`)
        .replace("#include <project_vertex>", "#include <project_vertex>\nvRun = uv;\nvSparklePosition = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      shader.fragmentShader = shader.fragmentShader
        .replace("#include <common>", `#include <common>\n${sparkleVaryings}\nuniform float sparkleStrength;\nuniform sampler2D grainField;`)
        .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n${sparkleFragment}`);
    };
    this.propMaterial = new MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, flatShading: true });
  }

  applyPalette(palette: Palette): void {
    this.snowMaterial.color.copy(palette.snow);
    this.propMaterial.color.copy(palette.props);
    this.sparkleStrength.value = palette.sparkle;
  }

  update(riderX: number, riderZ: number): void {
    const riderCz = Math.floor(riderZ / CHUNK_SIZE);
    this.wanted.length = 0;
    for (let cz = riderCz - VIEW_BEHIND_CHUNKS; cz <= riderCz + VIEW_AHEAD_CHUNKS; cz++) {
      const rowCenter = this.terrain.runCenter((cz + 0.5) * CHUNK_SIZE);
      const minCx = Math.floor((Math.min(riderX, rowCenter) - VIEW_SIDE_METRES) / CHUNK_SIZE);
      const maxCx = Math.floor((Math.max(riderX, rowCenter) + VIEW_SIDE_METRES) / CHUNK_SIZE);
      for (let cx = minCx; cx <= maxCx; cx++) {
        const distance = Math.hypot((cx + 0.5) * CHUNK_SIZE - riderX, (cz + 0.5) * CHUNK_SIZE - riderZ);
        this.wanted.push({ key: chunkKey(cx, cz), cx, cz, distance });
      }
    }

    const keep = new Set(this.wanted.map((chunk) => chunk.key));
    for (const [key, view] of this.views) {
      if (keep.has(key)) continue;
      this.scene.remove(view.group);
      for (const mesh of view.meshes) {
        if (mesh instanceof InstancedMesh) mesh.dispose();
        else mesh.geometry.dispose();
      }
      this.views.delete(key);
    }

    this.wanted.sort((a, b) => a.distance - b.distance);
    let built = 0;
    for (const chunk of this.wanted) {
      if (built >= BUILDS_PER_FRAME) break;
      if (this.views.has(chunk.key)) continue;
      this.views.set(chunk.key, this.buildChunk(chunk.cx, chunk.cz));
      built++;
    }
    for (const tile of this.terrain.snow.tiles.values()) {
      const view = this.views.get(chunkKey(Math.floor(tile.x / CHUNK_SIZE), Math.floor(tile.z / CHUNK_SIZE)));
      if (!view) continue;
      let patch = view.patches.get(tile);
      if (!patch) {
        patch = new SnowPatch(view.snow.geometry, tile.x - view.group.position.x, tile.z - view.group.position.z);
        const mesh = new Mesh(patch.geometry, this.snowMaterial);
        mesh.receiveShadow = true;
        view.group.add(mesh);
        view.meshes.push(mesh);
        view.patches.set(tile, patch);
      }
      patch.update(tile);
    }
  }

  private buildChunk(cx: number, cz: number): ChunkView {
    const originX = cx * CHUNK_SIZE;
    const originZ = cz * CHUNK_SIZE;
    // Vertices are stored relative to the chunk's corner so precision holds far down the mountain.
    const originY = this.terrain.height(originX, originZ);
    const group = new Group();
    group.position.set(originX, originY, originZ);
    const snow = new Mesh(this.buildSnowGeometry(originX, originY, originZ), this.snowMaterial);
    snow.receiveShadow = true;
    group.add(snow);
    const meshes: (Mesh | InstancedMesh)[] = [snow];

    const obstacles = this.terrain.chunkObstacles(cx, cz);
    for (const kind of ["pine", "rock"] as const) {
      const placed = obstacles.filter((obstacle) => obstacle.kind === kind);
      if (placed.length === 0) continue;
      const props = new InstancedMesh(kind === "pine" ? this.pineGeometry : this.rockGeometry, this.propMaterial, placed.length);
      placed.forEach((obstacle, index) => props.setMatrixAt(index, this.propMatrix(obstacle, originX, originY, originZ)));
      props.castShadow = true;
      props.receiveShadow = true;
      props.computeBoundingSphere();
      group.add(props);
      meshes.push(props);
    }
    this.scene.add(group);
    return { group, meshes, snow, patches: new Map() };
  }

  private buildSnowGeometry(originX: number, originY: number, originZ: number): BufferGeometry {
    const terrain = this.terrain;
    const rowLength = SEGMENTS + 1;
    const positions = new Float32Array(rowLength * rowLength * 3);
    const normals = new Float32Array(rowLength * rowLength * 3);
    const colors = new Float32Array(rowLength * rowLength * 3);
    const run = new Float32Array(rowLength * rowLength * 2);
    const color = new Color();
    const step = CHUNK_SIZE / SEGMENTS;
    for (let row = 0; row < rowLength; row++) {
      const z = originZ + row * step;
      const center = terrain.runCenter(z);
      for (let column = 0; column < rowLength; column++) {
        const vertex = row * rowLength + column;
        const x = originX + column * step;
        positions.set([column * step, terrain.height(x, z) - originY, row * step], vertex * 3);
        const gradient = terrain.gradient(x, z, this.gradient);
        const length = Math.hypot(gradient.x, 1, gradient.z);
        normals.set([-gradient.x / length, 1 / length, -gradient.z / length], vertex * 3);
        const mottle = 1 + 0.075 * valueNoise(x / 6, z / 6, terrain.seed + 11);
        const powder = terrain.freshDepth(x, z);
        run[vertex * 2] = x - center;
        run[vertex * 2 + 1] = powder;
        color.lerpColors(GROOMED_TINT, POWDER_TINT, powder).multiplyScalar(mottle);
        color.toArray(colors, vertex * 3);
      }
    }
    const indices = new Uint16Array(SEGMENTS * SEGMENTS * 6);
    let index = 0;
    for (let row = 0; row < SEGMENTS; row++) {
      for (let column = 0; column < SEGMENTS; column++) {
        const corner = row * rowLength + column;
        indices.set([corner, corner + rowLength, corner + 1, corner + 1, corner + rowLength, corner + rowLength + 1], index);
        index += 6;
      }
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new BufferAttribute(positions, 3));
    geometry.setAttribute("normal", new BufferAttribute(normals, 3));
    geometry.setAttribute("color", new BufferAttribute(colors, 3));
    geometry.setAttribute("uv", new BufferAttribute(run, 2));
    geometry.setIndex(new BufferAttribute(indices, 1));
    geometry.computeBoundingSphere();
    return geometry;
  }

  private propMatrix(obstacle: Obstacle, originX: number, originY: number, originZ: number): Matrix4 {
    const ground = this.terrain.height(obstacle.x, obstacle.z);
    const sink = obstacle.kind === "pine" ? PINE_SINK : 0.2 * obstacle.scale;
    this.position.set(obstacle.x - originX, ground - originY - sink, obstacle.z - originZ);
    this.rotation.setFromAxisAngle(this.up, obstacle.yaw);
    this.scale.setScalar(obstacle.scale);
    if (obstacle.kind === "pine") this.scale.y *= 1.05 + Math.sin(obstacle.yaw) * .22;
    return this.matrix.compose(this.position, this.rotation, this.scale);
  }
}
