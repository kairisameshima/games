import { BufferAttribute, BufferGeometry, Color, CylinderGeometry, DoubleSide, Group, MathUtils, Mesh, ShaderMaterial, Vector3 } from "three";
import { gradientNoise } from "../sim/noise.ts";
import { atmosphere, atmosphereGlsl } from "./atmosphere.ts";
import type { Palette } from "./palette.ts";

/** Share of a range's columns spent on the third of the circle the run faces. */
const FORWARD_SHARE = 0.72;
const FORWARD_HALF_ANGLE = MathUtils.degToRad(80);
/** The camera stands this far above the feet of the ranges, so their bases stay below the mist. */
const FOOT_DROP = 260;
/** Peaks are lit from well to one side of the sun: straight-on backlight would flatten them to silhouettes. */
const SIDE_LIGHT_TURN = MathUtils.degToRad(68);
const SIDE_LIGHT_LIFT = 0.42;

interface Summit {
  /** Bearing from straight down the hill, positive toward the rider's left, degrees. */
  bearing: number;
  distance: number;
  height: number;
  /** Half-width of the base. */
  spread: number;
  /** Which way its ridges point, radians. */
  turn: number;
}

interface RangeShape {
  seed: number;
  near: number;
  far: number;
  /** Where between near (0) and far (1) the crest stands. */
  crest: number;
  height: number;
  /** Size of the largest folds in the rock. */
  fold: number;
  columns: number;
  rows: number;
  summits: Summit[];
}

interface RangeLook {
  haze: number;
  /** Altitude above which snow covers everything but the steepest rock. */
  snowLine: number;
}

const FRONT_RANGE: RangeShape = {
  seed: 29,
  near: 900,
  far: 1700,
  crest: 0.62,
  height: 300,
  fold: 330,
  columns: 620,
  rows: 44,
  summits: [
    { bearing: 38, distance: 1330, height: 430, spread: 420, turn: 0.4 },
    { bearing: -36, distance: 1400, height: 440, spread: 460, turn: 1.1 },
  ],
};

/** The landmark: one lopsided horn just off the fall line, in view for the whole ride. */
const BACK_RANGE: RangeShape = {
  seed: 47,
  near: 1750,
  far: 2900,
  crest: 0.55,
  height: 520,
  fold: 520,
  columns: 560,
  rows: 40,
  summits: [
    { bearing: -8, distance: 2250, height: 880, spread: 640, turn: 0.62 },
    { bearing: 31, distance: 2350, height: 700, spread: 620, turn: 0.2 },
    { bearing: -47, distance: 2300, height: 740, spread: 700, turn: 0.9 },
    { bearing: 62, distance: 2300, height: 760, spread: 700, turn: 0.1 },
  ],
};

const MIST_BANKS = [
  { radius: 1720, top: 150, bottom: -320, density: 0.95, scale: 5, speed: 0.0011 },
  { radius: 880, top: 26, bottom: -300, density: 0.9, scale: 9, speed: 0.0019 },
];

const rangeVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vSpot;
  varying vec3 vDirection;
  void main() {
    vNormal = normal;
    vSpot = position;
    vDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const rangeFragment = /* glsl */ `
  uniform vec3 uSideLight;
  uniform vec3 uRock;
  uniform vec3 uSnow;
  uniform float uRangeHaze;
  uniform float uSnowLine;
  varying vec3 vNormal;
  varying vec3 vSpot;
  varying vec3 vDirection;
  ${atmosphereGlsl}

  /** Height of the rock face seen from the valley, wrapped round it so nothing stretches down the steeps. */
  float face(vec2 uv) {
    return texture2D(uNoise, uv).b * 0.6 + texture2D(uNoise, uv * 2.7 + 0.31).b * 0.28 + texture2D(uNoise, uv * 7.1 + 0.77).r * 0.16;
  }

  void main() {
    vec3 dir = normalize(vDirection);
    float around = atan(vSpot.x, vSpot.z) * length(vSpot.xz);
    vec2 uv = vec2(around * 0.00115, vSpot.y * 0.00062);
    vec2 toLight = normalize(vec2(uSideLight.x, uSideLight.y + 0.35)) * 0.006;
    float here = face(uv);
    float relief = (here - face(uv + toLight * vec2(sign(dir.z), 1.0))) * 6.5;

    vec3 normal = normalize(vNormal);
    float light = smoothstep(-0.25, 0.75, dot(normal, uSideLight) + relief);
    // Gullies hold snow, ribs shed it, and everything high is white.
    float gully = texture2D(uNoise, vec2(around * 0.0042, vSpot.y * 0.0009)).r - 0.5;
    float snow = smoothstep(-0.07, 0.11, normal.y - 0.56 + gully * 0.75 - relief * 0.12 + (vSpot.y - uSnowLine) * 0.0009);

    vec3 lit = uSunlight * 0.31830988;
    vec3 shade = uSkylight * 0.31830988;
    vec3 rock = uRock * (0.55 + 0.7 * here);
    vec3 color = mix(rock, uSnow, snow) * (shade * (0.9 + 0.35 * normal.y) + lit * light * 0.62);

    // The sky behind the ridge shows through the air in front of it.
    vec3 air = skyColor(normalize(vec3(dir.x, max(dir.y, 0.0) * 0.8 + 0.01, dir.z)));
    float lowAir = exp(-max(vSpot.y - ${FOOT_DROP.toFixed(1)}, 0.0) / 190.0) * 0.3;
    gl_FragColor = vec4(mix(color, air, clamp(uRangeHaze + lowAir, 0.0, 0.94)), 0.9999);
  }
`;

const mistVertex = /* glsl */ `
  varying vec3 vSpot;
  varying vec3 vDirection;
  void main() {
    vSpot = position;
    vDirection = (modelMatrix * vec4(position, 1.0)).xyz - cameraPosition;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

/** A sea of cloud between the ranges: billowed along the top, solid below. */
const mistFragment = /* glsl */ `
  uniform float uTop;
  uniform float uBottom;
  uniform float uDensity;
  uniform float uScale;
  uniform float uSpeed;
  uniform vec3 uCloudLit;
  varying vec3 vSpot;
  varying vec3 vDirection;
  ${atmosphereGlsl}

  float billow(vec2 uv) {
    return texture2D(uNoise, uv).r * 0.62 + texture2D(uNoise, uv * 2.9 + 0.19).g * 0.27 + texture2D(uNoise, uv * 7.7).r * 0.11;
  }

  void main() {
    vec3 dir = normalize(vDirection);
    float turn = atan(vSpot.x, vSpot.z) / 6.2831853;
    float level = (vSpot.y - uBottom) / (uTop - uBottom);
    vec2 uv = vec2(turn * uScale + uTime * uSpeed, level * 0.42);
    float puff = billow(uv);
    float above = level - 0.52 - (puff - 0.5) * 0.95;
    float cover = (1.0 - smoothstep(-0.1, 0.13, above)) * uDensity * (0.45 + 0.55 * uMist);
    float crown = clamp((billow(uv + vec2(0.0, 0.03)) - puff) * -5.0 + 0.45, 0.0, 1.0) * smoothstep(-0.42, 0.02, above);
    vec3 air = skyColor(normalize(vec3(dir.x, 0.02, dir.z)));
    float toSun = pow(max(dot(normalize(vec3(dir.x, 0.0, dir.z)), normalize(vec3(uSunDirection.x, 0.0, uSunDirection.z))), 0.0), 5.0);
    vec3 color = mix(air * 0.86, uCloudLit * (0.75 + 0.5 * toSun) * mix(1.0, 0.35, uNight), crown * 0.6);
    gl_FragColor = vec4(color, cover);
  }
`;

/** Folded ridges: each octave only cuts where the last one left high ground, which reads as erosion. */
function ridged(x: number, z: number, seed: number): number {
  let sum = 0;
  let amplitude = 0.52;
  let carried = 1;
  let scale = 1;
  for (let octave = 0; octave < 6; octave++) {
    const crease = (1 - Math.abs(gradientNoise(x * scale, z * scale, seed + octave * 31)) * 1.35) ** 2;
    sum += crease * amplitude * carried;
    carried = Math.min(1, crease * 1.3);
    amplitude *= 0.52;
    scale *= 2.07;
  }
  return sum;
}

/** A four-sided horn with hollow faces and sharp arêtes. */
function summitHeight(summit: Summit, x: number, z: number, roughness: number): number {
  const bearing = MathUtils.degToRad(summit.bearing);
  const dx = x - Math.sin(bearing) * summit.distance;
  const dz = z - Math.cos(bearing) * summit.distance;
  const cos = Math.cos(summit.turn);
  const sin = Math.sin(summit.turn);
  const across = (dx * cos - dz * sin) / summit.spread;
  const along = (dx * sin + dz * cos) / summit.spread;
  // One face falls away faster than its opposite, so the peak leans.
  const fall = Math.max(across > 0 ? across * 1.35 : -across * 0.82, along > 0 ? along * 1.05 : -along * 1.2);
  const left = 1 - fall - (roughness - 0.45) * 0.34 * Math.min(1, fall * 4);
  return left <= 0 ? 0 : summit.height * left ** 1.32;
}

function columnAngle(index: number, columns: number): number {
  const share = index / columns;
  if (share < FORWARD_SHARE) return MathUtils.lerp(-FORWARD_HALF_ANGLE, FORWARD_HALF_ANGLE, share / FORWARD_SHARE);
  return MathUtils.lerp(FORWARD_HALF_ANGLE, Math.PI * 2 - FORWARD_HALF_ANGLE, (share - FORWARD_SHARE) / (1 - FORWARD_SHARE));
}

function rangeHeight(shape: RangeShape, x: number, z: number, depth: number): number {
  const folds = ridged(x / shape.fold, z / shape.fold, shape.seed);
  const rise = MathUtils.smoothstep(depth, 0, shape.crest) * (1 - 0.55 * MathUtils.smoothstep(depth, shape.crest, 1));
  const swell = 0.72 + 0.42 * gradientNoise(x / (shape.fold * 2.4), z / (shape.fold * 2.4), shape.seed + 5);
  let height = shape.height * rise * swell * (0.3 + 0.9 * folds);
  for (const summit of shape.summits) height = Math.max(height, summitHeight(summit, x, z, folds) + height * 0.22);
  return height;
}

function rangeGeometry(shape: RangeShape): BufferGeometry {
  const { columns, rows } = shape;
  const positions = new Float32Array((columns + 1) * (rows + 1) * 3);
  const indices = new Uint32Array(columns * rows * 6);
  for (let column = 0; column <= columns; column++) {
    const angle = columnAngle(column, columns);
    for (let row = 0; row <= rows; row++) {
      const depth = row / rows;
      const radius = MathUtils.lerp(shape.near, shape.far, depth);
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      const vertex = column * (rows + 1) + row;
      positions.set([x, rangeHeight(shape, x, z, depth), z], vertex * 3);
      if (column === columns || row === rows) continue;
      const next = vertex + rows + 1;
      indices.set([vertex, vertex + 1, next, next, vertex + 1, next + 1], (column * rows + row) * 6);
    }
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  geometry.setIndex(new BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  return geometry;
}

/** The ranges and cloud sea around the run. They travel with the camera, so they stay on the horizon. */
export class Mountains {
  readonly group = new Group();
  private readonly shared = {
    uSideLight: { value: new Vector3() },
    uRock: { value: new Color() },
    uSnow: { value: new Color() },
    uCloudLit: { value: new Color() },
  };

  constructor() {
    this.addRange(FRONT_RANGE, { haze: 0.3, snowLine: 330 });
    this.addRange(BACK_RANGE, { haze: 0.46, snowLine: 480 });
    for (const bank of MIST_BANKS) this.addMist(bank);
  }

  applyPalette(palette: Palette): void {
    this.shared.uRock.value.copy(palette.rock);
    this.shared.uSnow.value.copy(palette.snow);
    this.shared.uCloudLit.value.copy(palette.cloudLit);
    const sun = atmosphere.uSunDirection.value;
    const side = sun.x > 0 ? 1 : -1;
    this.shared.uSideLight.value.copy(sun).applyAxisAngle(new Vector3(0, 1, 0), side * SIDE_LIGHT_TURN).setY(SIDE_LIGHT_LIFT).normalize();
  }

  private addRange(shape: RangeShape, look: RangeLook): void {
    const material = new ShaderMaterial({
      vertexShader: rangeVertex,
      fragmentShader: rangeFragment,
      side: DoubleSide,
      uniforms: { ...atmosphere, ...this.shared, uRangeHaze: { value: look.haze }, uSnowLine: { value: look.snowLine } },
    });
    this.add(new Mesh(rangeGeometry(shape), material), -FOOT_DROP);
  }

  private addMist(bank: (typeof MIST_BANKS)[number]): void {
    const height = bank.top - bank.bottom;
    const material = new ShaderMaterial({
      vertexShader: mistVertex,
      fragmentShader: mistFragment,
      side: DoubleSide,
      transparent: true,
      depthWrite: false,
      uniforms: {
        ...atmosphere,
        ...this.shared,
        uTop: { value: bank.top },
        uBottom: { value: bank.bottom },
        uDensity: { value: bank.density },
        uScale: { value: bank.scale },
        uSpeed: { value: bank.speed },
      },
    });
    const geometry = new CylinderGeometry(bank.radius, bank.radius, height, 96, 1, true).translate(0, bank.bottom + height / 2, 0);
    this.add(new Mesh(geometry, material), 0);
  }

  private add(mesh: Mesh, y: number): void {
    mesh.position.y = y;
    mesh.frustumCulled = false;
    this.group.add(mesh);
  }
}
