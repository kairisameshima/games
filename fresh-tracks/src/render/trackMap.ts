import {
  BufferAttribute,
  Color,
  CustomBlending,
  DynamicDrawUsage,
  HalfFloatType,
  InstancedBufferAttribute,
  InstancedBufferGeometry,
  LinearFilter,
  MaxEquation,
  Mesh,
  NoBlending,
  OneFactor,
  OrthographicCamera,
  RepeatWrapping,
  ShaderMaterial,
  Vector2,
  Vector4,
  WebGLRenderTarget,
  type WebGLRenderer,
} from "three";
import type { SnowCut } from "../sim/snow.ts";

/** Side of the square of snow the map covers. It wraps, so scrolling only redraws the strip that enters. */
const AREA = 44;
/** Tracks fade out this close to the map's edge, before the wrap-around would show. */
const MARGIN = 1.5;
const BANK_WIDTH = 0.42;
const MAX_SEGMENTS = 512;
/** Cuts further apart than this belong to separate tracks: the rider jumped, fell or respawned. */
const MAX_GAP = 1.2;
const VERTICES = MAX_SEGMENTS * 4;
/** The ends of a track are shaped like the board's nose, this long, in steps along a quarter ellipse. */
const TIP_LENGTH = 0.32;
const TIP_STEPS = [
  { along: 0.5, width: 0.87 },
  { along: 0.85, width: 0.53 },
  { along: 1, width: 0.05 },
] as const;

const vertexShader = /* glsl */ `
  uniform vec2 uBase;
  attribute vec2 tile;
  /** Metres from the middle of the groove, half its width, its depth, and which bank is taller. */
  attribute vec4 cut;
  attribute float along;
  varying vec4 vCut;
  varying float vAlong;
  void main() {
    vCut = cut;
    vAlong = along;
    // Four copies, one per neighbouring tile, so a track crossing the wrap is drawn on both sides of it.
    vec2 uv = (position.xz - uBase) / ${AREA.toFixed(1)} - tile;
    gl_Position = vec4(uv * 2.0 - 1.0, 0.0, 1.0);
  }
`;

/** Red: depth cut into the snow. Green: height of the banks. Blue: compaction. Alpha: 1 anywhere near a track. */
const fragmentShader = /* glsl */ `
  varying vec4 vCut;
  varying float vAlong;

  float hash(vec2 cell) {
    vec3 p = fract(cell.xyx * vec3(0.1031, 0.1030, 0.0973));
    p += dot(p, p.yzx + 33.33);
    return fract((p.x + p.y) * p.z);
  }
  float clumps(vec2 p) {
    vec2 cell = floor(p);
    vec2 t = smoothstep(0.0, 1.0, fract(p));
    return mix(mix(hash(cell), hash(cell + vec2(1, 0)), t.x), mix(hash(cell + vec2(0, 1)), hash(cell + vec2(1, 1)), t.x), t.y);
  }

  void main() {
    float across = vCut.x;
    float side = abs(across);
    float depth = vCut.z;
    // A flat floor with a short steep wall keeps the line crisp however shallow the cut.
    float wall = 0.022 + depth * 0.16;
    float inside = 1.0 - smoothstep(vCut.y - wall, vCut.y, side);
    float scratches = clumps(vec2(across * 70.0, vAlong * 0.9));
    float cut = depth * inside * (0.84 + 0.16 * scratches);

    float past = side - vCut.y;
    float taller = 0.5 + 0.5 * sign(across) * vCut.w;
    float rubble = clumps(vec2(across * 15.0, vAlong * 7.0)) * 0.65 + clumps(vec2(across * 38.0, vAlong * 19.0)) * 0.35;
    float reach = ${BANK_WIDTH.toFixed(2)} * (0.45 + 0.55 * taller) * (0.65 + 0.6 * rubble);
    float bank = depth * (0.16 + 0.85 * taller) * smoothstep(-wall * 0.4, 0.03, past) * (1.0 - smoothstep(0.03, reach, past)) * (0.55 + 0.8 * rubble);
    gl_FragColor = vec4(cut, bank, inside * (0.72 + 0.28 * scratches), 1.0);
  }
`;

const eraseFragment = /* glsl */ `
  void main() { gl_FragColor = vec4(0.0); }
`;

/**
 * Draws the rider's track into a scrolling height map at about two centimetres a texel. The simulation's
 * own grid is six times coarser, which is fine for grip and drag but shows as stair-steps when drawn.
 */
export class TrackMap {
  readonly uniforms = {
    uTracks: { value: null as WebGLRenderTarget["texture"] | null },
    /** Centre x and z, half-size of the valid square, and 1 / side. */
    uTrackWindow: { value: new Vector4(0, 0, AREA / 2 - MARGIN, 1 / AREA) },
    uTrackTexel: { value: 0 },
  };
  private readonly target: WebGLRenderTarget;
  private readonly camera = new OrthographicCamera();
  private readonly base = { value: new Vector2() };
  private readonly geometry = new InstancedBufferGeometry();
  private readonly positions = new Float32Array(VERTICES * 3);
  private readonly cuts = new Float32Array(VERTICES * 4);
  private readonly along = new Float32Array(VERTICES);
  private readonly draw: Mesh<InstancedBufferGeometry, ShaderMaterial>;
  private readonly erase: Mesh<InstancedBufferGeometry, ShaderMaterial>;
  private readonly clearColor = new Color(0, 0, 0);
  private segments = 0;
  private last: SnowCut | null = null;
  private travelled = 0;
  private windowX = NaN;
  private windowZ = NaN;

  constructor(size: number) {
    this.target = new WebGLRenderTarget(size, size, {
      type: HalfFloatType,
      wrapS: RepeatWrapping,
      wrapT: RepeatWrapping,
      minFilter: LinearFilter,
      magFilter: LinearFilter,
      depthBuffer: false,
    });
    this.uniforms.uTracks.value = this.target.texture;
    this.uniforms.uTrackTexel.value = AREA / size;

    const indices = new Uint16Array(MAX_SEGMENTS * 6);
    for (let segment = 0; segment < MAX_SEGMENTS; segment++) {
      const corner = segment * 4;
      indices.set([corner, corner + 1, corner + 2, corner + 1, corner + 3, corner + 2], segment * 6);
    }
    this.geometry.setIndex(new BufferAttribute(indices, 1));
    this.geometry.setAttribute("position", new BufferAttribute(this.positions, 3).setUsage(DynamicDrawUsage));
    this.geometry.setAttribute("cut", new BufferAttribute(this.cuts, 4).setUsage(DynamicDrawUsage));
    this.geometry.setAttribute("along", new BufferAttribute(this.along, 1).setUsage(DynamicDrawUsage));
    this.geometry.setAttribute("tile", new InstancedBufferAttribute(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), 2));
    this.geometry.instanceCount = 4;

    // Overlapping passes keep the deepest cut and the tallest bank, whatever order they are drawn in.
    this.draw = new Mesh(this.geometry, new ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { uBase: this.base },
      depthTest: false,
      depthWrite: false,
      transparent: true,
      blending: CustomBlending,
      blendEquation: MaxEquation,
      blendSrc: OneFactor,
      blendDst: OneFactor,
    }));
    this.erase = new Mesh(this.geometry, new ShaderMaterial({
      vertexShader,
      fragmentShader: eraseFragment,
      uniforms: { uBase: this.base },
      depthTest: false,
      depthWrite: false,
      blending: NoBlending,
    }));
    this.draw.frustumCulled = false;
    this.erase.frustumCulled = false;
  }

  /** Scrolls the map to stay centred on (x, z) and draws the marks made since the last frame. */
  update(renderer: WebGLRenderer, x: number, z: number, marks: SnowCut[]): void {
    const previousTarget = renderer.getRenderTarget();
    const autoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.setRenderTarget(this.target);
    this.scrollTo(renderer, x, z);
    for (const mark of marks) {
      this.append(mark);
      if (this.segments > MAX_SEGMENTS - TIP_STEPS.length - 1) this.flush(renderer, this.draw);
    }
    if (marks.length === 0 && this.last) {
      this.roundEnd(this.last, 1);
      this.last = null;
    }
    this.flush(renderer, this.draw);
    renderer.setRenderTarget(previousTarget);
    renderer.autoClear = autoClear;
  }

  private scrollTo(renderer: WebGLRenderer, x: number, z: number): void {
    const half = AREA / 2;
    const movedX = x - this.windowX;
    const movedZ = z - this.windowZ;
    const previousX = this.windowX;
    const previousZ = this.windowZ;
    this.windowX = x;
    this.windowZ = z;
    this.uniforms.uTrackWindow.value.x = x;
    this.uniforms.uTrackWindow.value.y = z;
    this.base.value.set(Math.floor((x - half) / AREA) * AREA, Math.floor((z - half) / AREA) * AREA);
    // The first frame, or a jump too long to scroll: nothing in the map is still in view.
    if (!(Math.hypot(movedX, movedZ) < half)) {
      renderer.setClearColor(this.clearColor, 0);
      renderer.clear(true, false, false);
      this.last = null;
      return;
    }
    if (movedX !== 0) this.eraseStrip(movedX > 0 ? previousX + half : x - half, z - half, Math.abs(movedX), AREA);
    if (movedZ !== 0) this.eraseStrip(x - half, movedZ > 0 ? previousZ + half : z - half, AREA, Math.abs(movedZ));
    this.flush(renderer, this.erase);
  }

  private eraseStrip(x: number, z: number, width: number, length: number): void {
    const first = this.segments++ * 12;
    this.positions.set([x, 0, z, x + width, 0, z, x, 0, z + length, x + width, 0, z + length], first);
  }

  private append(cut: SnowCut): void {
    const last = this.last;
    this.last = cut;
    const length = last ? Math.hypot(cut.x - last.x, cut.z - last.z) : Infinity;
    if (!last || length > MAX_GAP) {
      this.roundEnd(cut, -1);
      return;
    }
    this.placeEdge(last, this.segments * 4);
    this.travelled += length;
    this.placeEdge(cut, this.segments * 4 + 2);
    this.segments++;
  }

  /** `toward` is 1 for the front end of a track and -1 for the back. */
  private roundEnd(cut: SnowCut, toward: 1 | -1): void {
    let inner = cut;
    for (const { along, width } of TIP_STEPS) {
      const reach = TIP_LENGTH * along * toward;
      const outer = {
        ...cut,
        x: cut.x + Math.sin(cut.heading) * reach,
        z: cut.z + Math.cos(cut.heading) * reach,
        width: cut.width * width,
        depth: cut.depth * (1 - along * 0.5),
      };
      // Segments always run along the heading, or their triangles would face away and be culled.
      this.placeEdge(toward > 0 ? inner : outer, this.segments * 4);
      this.placeEdge(toward > 0 ? outer : inner, this.segments * 4 + 2);
      this.segments++;
      inner = outer;
    }
  }

  /** The two vertices either side of one cut, wide enough to hold its banks. */
  private placeEdge(cut: SnowCut, vertex: number): void {
    const reach = cut.width + BANK_WIDTH;
    const acrossX = Math.cos(cut.heading);
    const acrossZ = -Math.sin(cut.heading);
    this.positions.set([cut.x - acrossX * reach, 0, cut.z - acrossZ * reach, cut.x + acrossX * reach, 0, cut.z + acrossZ * reach], vertex * 3);
    this.cuts.set([-reach, cut.width, cut.depth, cut.outside, reach, cut.width, cut.depth, cut.outside], vertex * 4);
    this.along.fill(this.travelled, vertex, vertex + 2);
  }

  private flush(renderer: WebGLRenderer, mesh: Mesh<InstancedBufferGeometry, ShaderMaterial>): void {
    if (this.segments === 0) return;
    this.geometry.setDrawRange(0, this.segments * 6);
    for (const name of ["position", "cut", "along"]) {
      const attribute = this.geometry.getAttribute(name);
      if (!(attribute instanceof BufferAttribute)) continue;
      attribute.clearUpdateRanges();
      attribute.addUpdateRange(0, this.segments * 4 * attribute.itemSize);
      attribute.needsUpdate = true;
    }
    renderer.render(mesh, this.camera);
    this.segments = 0;
  }
}
