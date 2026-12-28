import {
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CylinderGeometry,
  Color,
  Group,
  Mesh,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  TorusGeometry,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { atmosphere, atmosphereGlsl } from "./atmosphere.ts";
import { tint } from "./meshBuilder.ts";
import { loft, type Ring } from "./rig.ts";
import { SurfaceMaterial } from "./surfaceMaterial.ts";

// Model space: the board runs along z (nose at +z) and the rider stands sideways facing +x, the toe side.

export const BOARD_LENGTH = 1.58;
const BOARD_WIDTH = 0.29;
const BOARD_THICKNESS = 0.022;
const TIP_LIFT = 0.12;

/** The picture on a board, as CSS colours. */
export interface BoardStyle {
  deck: string;
  base: string;
  stripes: readonly [string, string, string];
  ink: string;
  word: string;
  /** A cat's face at both ends of the deck, in this colour. */
  cat?: string;
}

const INK = new Color("#16223f");
const DENIM = new Color("#34508f");
const DENIM_DARK = new Color("#22386b");
const ORANGE = new Color("#ff8216");
const ORANGE_DEEP = new Color("#d95a0c");
const CORAL = new Color("#f23a2b");
export const CREAM = new Color("#fff0d4");
const GOLD = new Color("#ffc53d");
const TEAL = new Color("#1f8a8c");
const SKIN = new Color("#d99873");
const HAIR = new Color("#4a2a1c");
const RUBBER = new Color("#0f1626");
export const MINT = new Color("#35e0c4");

const cloth = new SurfaceMaterial({ wrap: 0.32, rim: 0.75, through: 0.12, fill: 1 });
const shell = new SurfaceMaterial({ wrap: 0.15, rim: 0.6, gloss: 0.35, fill: 0.8 });

/** Goggles mirror the same sky the rider is heading into. */
export const lens = new ShaderMaterial({
  uniforms: { ...atmosphere },
  vertexShader: /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vSpot;
    void main() {
      vNormal = normalize(mat3(modelMatrix) * normal);
      vec4 world = modelMatrix * vec4(position, 1.0);
      vSpot = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }
  `,
  fragmentShader: /* glsl */ `
    varying vec3 vNormal;
    varying vec3 vSpot;
    ${atmosphereGlsl}
    void main() {
      vec3 toEye = normalize(cameraPosition - vSpot);
      vec3 normal = normalize(vNormal);
      vec3 mirrored = reflect(-toEye, normal);
      vec3 ground = uSunlight * 0.16 + uSkylight * 0.24;
      vec3 seen = mix(ground, skyColor(normalize(vec3(mirrored.x, max(mirrored.y, 0.02), mirrored.z))), smoothstep(-0.12, 0.05, mirrored.y));
      // Rounding can take the product past 1, and phones have no value for a power of a negative number.
      float edge = pow(1.0 - clamp(dot(normal, toEye), 0.0, 1.0), 3.0);
      vec3 film = mix(vec3(0.95, 0.42, 0.16), vec3(0.2, 0.72, 0.95), clamp(normal.y * 1.4 + 0.5, 0.0, 1.0));
      float sun = pow(max(dot(mirrored, uSunDirection), 0.0), 220.0);
      gl_FragColor = vec4(seen * film * (0.75 + 0.8 * edge) + uSunlight * sun * 2.5, focusDepth(vSpot));
    }
  `,
});

function solid(geometry: BufferGeometry, x = 0, y = 0, z = 0, material: SurfaceMaterial | ShaderMaterial = cloth): Mesh {
  const mesh = new Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Stitched seams draw the jacket in at even heights, which is what makes it read as down. */
function quilted(rings: Ring[], from: number, to: number, seams: number): Ring[] {
  const out: Ring[] = [];
  const steps = seams * 4;
  for (let step = 0; step <= steps; step++) {
    const at = from + ((to - from) * step) / steps;
    const upper = rings.findIndex((ring) => ring.at >= at - 1e-6);
    const b = rings[Math.max(1, upper)];
    const a = rings[Math.max(1, upper) - 1];
    const mix = Math.min(1, (at - a.at) / (b.at - a.at));
    const puff = Math.abs(Math.sin((step / steps) * seams * Math.PI));
    const swell = 0.94 + 0.075 * Math.sqrt(puff);
    out.push({
      at,
      rx: (a.rx + (b.rx - a.rx) * mix) * swell,
      rz: (a.rz + (b.rz - a.rz) * mix) * swell,
      x: (a.x ?? 0) + ((b.x ?? 0) - (a.x ?? 0)) * mix,
      color: puff < 0.2 ? ORANGE_DEEP : mix > 0.5 ? b.color : a.color,
    });
  }
  return out;
}

/** The torso, from the jacket's hem to the collar. Origin at the hips. */
export function createTorso(): Group {
  const torso = new Group();
  const jacket = quilted(
    [
      { at: -0.13, rx: 0.17, rz: 0.2, color: ORANGE },
      { at: -0.02, rx: 0.176, rz: 0.205, color: ORANGE },
      { at: 0.16, rx: 0.165, rz: 0.2, color: ORANGE },
      { at: 0.29, rx: 0.178, rz: 0.222, color: CORAL },
      { at: 0.4, rx: 0.165, rz: 0.225, color: CORAL },
      { at: 0.475, rx: 0.115, rz: 0.15, color: CORAL },
      { at: 0.53, rx: 0.09, rz: 0.095, color: CORAL },
    ],
    -0.13,
    0.53,
    7,
  );
  torso.add(solid(loft(jacket, 20)));
  torso.add(solid(loft([
    { at: -0.165, rx: 0.15, rz: 0.18, color: INK },
    { at: -0.15, rx: 0.17, rz: 0.2, color: INK },
    { at: -0.115, rx: 0.172, rz: 0.202, color: INK },
    { at: -0.1, rx: 0.15, rz: 0.18, color: INK },
  ], 20)));
  torso.add(solid(tint(new TorusGeometry(0.098, 0.05, 8, 18).rotateX(Math.PI / 2).scale(1, 1.1, 1), MINT), 0.005, 0.505, 0));

  const pack = solid(tint(new RoundedBoxGeometry(0.15, 0.34, 0.27, 4, 0.06), TEAL), -0.205, 0.2, 0);
  const pocket = solid(tint(new RoundedBoxGeometry(0.07, 0.15, 0.2, 3, 0.03), DENIM_DARK), -0.285, 0.14, 0);
  const roll = solid(tint(new CylinderGeometry(0.055, 0.055, 0.31, 12).rotateX(Math.PI / 2), GOLD), -0.21, 0.405, 0);
  torso.add(pack, pocket, roll);
  for (const side of [-1, 1]) {
    // Half a hoop: over the shoulder, down the chest and back under the arm.
    torso.add(solid(tint(new TorusGeometry(0.16, 0.017, 6, 14, Math.PI).rotateZ(-Math.PI / 2).scale(1.02, 1.05, 1.4), DENIM_DARK), -0.02, 0.24, side * 0.115));
    torso.add(solid(tint(new CylinderGeometry(0.058, 0.058, 0.016, 12).rotateX(Math.PI / 2), INK), -0.21, 0.405, side * 0.12));
  }
  return torso;
}

/** Head, goggles and hat. Looks toward +x; origin at the base of the skull. */
export function createHead(): Group {
  const head = new Group();
  const face = solid(tint(new SphereGeometry(0.128, 18, 14).scale(1, 1.08, 0.95), SKIN), 0.005, 0.105, 0);
  const hair = solid(tint(new SphereGeometry(0.134, 16, 12), HAIR), -0.026, 0.088, 0);
  const hat = solid(loft([
    { at: 0.125, rx: 0.142, rz: 0.14, x: -0.012, color: CORAL },
    { at: 0.19, rx: 0.143, rz: 0.141, x: -0.018, color: CORAL },
    { at: 0.235, rx: 0.125, rz: 0.124, x: -0.028, color: CORAL },
    { at: 0.272, rx: 0.088, rz: 0.088, x: -0.04, color: CORAL },
    { at: 0.292, rx: 0.036, rz: 0.036, x: -0.05, color: CORAL },
  ], 18));
  const cuff = solid(loft([
    { at: 0.108, rx: 0.14, rz: 0.138, x: -0.008, color: GOLD },
    { at: 0.118, rx: 0.155, rz: 0.152, x: -0.01, color: GOLD },
    { at: 0.165, rx: 0.156, rz: 0.153, x: -0.014, color: GOLD },
    { at: 0.176, rx: 0.14, rz: 0.138, x: -0.016, color: GOLD },
  ], 18));
  const pom = solid(tint(new SphereGeometry(0.056, 12, 10), CREAM), -0.058, 0.33, 0);
  const strap = solid(loft([
    { at: 0.076, rx: 0.137, rz: 0.134, color: INK },
    { at: 0.08, rx: 0.144, rz: 0.14, color: INK },
    { at: 0.116, rx: 0.145, rz: 0.141, color: INK },
    { at: 0.12, rx: 0.137, rz: 0.134, color: INK },
  ], 18));
  const frame = solid(tint(new RoundedBoxGeometry(0.075, 0.092, 0.222, 4, 0.036), RUBBER), 0.108, 0.098, 0, shell);
  const glass = solid(new RoundedBoxGeometry(0.06, 0.074, 0.204, 5, 0.03), 0.126, 0.099, 0, lens);
  head.add(face, hair, hat, cuff, pom, strap, frame, glass);
  return head;
}

/** A sleeve from shoulder to elbow: +y runs toward the elbow. */
export function createUpperArm(): Mesh {
  return solid(loft([
    { at: -0.05, rx: 0.06, rz: 0.06, color: CORAL },
    { at: 0, rx: 0.086, rz: 0.086, color: CORAL },
    { at: 0.09, rx: 0.084, rz: 0.084, color: CORAL },
    { at: 0.1, rx: 0.079, rz: 0.079, color: ORANGE_DEEP },
    { at: 0.17, rx: 0.081, rz: 0.081, color: ORANGE },
    { at: 0.27, rx: 0.074, rz: 0.074, color: ORANGE },
    { at: 0.33, rx: 0.05, rz: 0.05, color: ORANGE },
  ]));
}

/** Forearm, cuff and mitten. */
export function createForearm(): Group {
  const arm = new Group();
  arm.add(solid(loft([
    { at: -0.045, rx: 0.05, rz: 0.05, color: ORANGE },
    { at: 0.0, rx: 0.075, rz: 0.075, color: ORANGE },
    { at: 0.1, rx: 0.073, rz: 0.073, color: ORANGE },
    { at: 0.185, rx: 0.06, rz: 0.06, color: ORANGE },
    { at: 0.2, rx: 0.052, rz: 0.052, color: ORANGE_DEEP },
  ])));
  arm.add(solid(loft([
    { at: 0.17, rx: 0.05, rz: 0.05, color: CREAM },
    { at: 0.18, rx: 0.066, rz: 0.066, color: CREAM },
    { at: 0.215, rx: 0.064, rz: 0.064, color: CREAM },
    { at: 0.222, rx: 0.056, rz: 0.054, color: INK },
    { at: 0.27, rx: 0.062, rz: 0.048, color: INK },
    { at: 0.33, rx: 0.058, rz: 0.044, color: INK },
    { at: 0.365, rx: 0.036, rz: 0.03, color: INK },
  ])));
  arm.add(solid(tint(new SphereGeometry(0.026, 10, 8).scale(1, 1.7, 1), INK), 0.058, 0.262, 0));
  return arm;
}

export function createThigh(): Mesh {
  return solid(loft([
    { at: -0.09, rx: 0.095, rz: 0.09, color: DENIM_DARK },
    { at: 0, rx: 0.118, rz: 0.108, color: DENIM },
    { at: 0.14, rx: 0.112, rz: 0.106, color: DENIM },
    { at: 0.3, rx: 0.099, rz: 0.097, color: DENIM },
    { at: 0.41, rx: 0.095, rz: 0.092, color: DENIM },
    { at: 0.47, rx: 0.06, rz: 0.06, color: DENIM },
  ]));
}

/** Loose over the knee, gathered again where the cuff sits on the boot. */
export function createShin(): Mesh {
  return solid(loft([
    { at: -0.06, rx: 0.06, rz: 0.06, color: DENIM },
    { at: 0, rx: 0.096, rz: 0.093, color: DENIM },
    { at: 0.1, rx: 0.098, rz: 0.096, color: DENIM },
    { at: 0.21, rx: 0.103, rz: 0.1, color: DENIM },
    { at: 0.27, rx: 0.11, rz: 0.106, color: DENIM_DARK },
    { at: 0.3, rx: 0.106, rz: 0.102, color: DENIM_DARK },
    { at: 0.31, rx: 0.08, rz: 0.08, color: DENIM_DARK },
  ]));
}

/** Boot in its binding. Origin on the deck under the foot, toes toward +x. */
export function createBoot(): Group {
  const boot = new Group();
  boot.add(
    solid(tint(new RoundedBoxGeometry(0.3, 0.03, 0.15, 3, 0.012), RUBBER), 0.005, 0.03, 0, shell),
    solid(tint(new RoundedBoxGeometry(0.285, 0.105, 0.112, 4, 0.045), INK), 0.02, 0.092, 0),
    solid(loft([
      { at: 0.07, rx: 0.08, rz: 0.062, x: -0.052, color: INK },
      { at: 0.15, rx: 0.078, rz: 0.066, x: -0.05, color: INK },
      { at: 0.25, rx: 0.082, rz: 0.072, x: -0.044, color: INK },
      { at: 0.275, rx: 0.07, rz: 0.062, x: -0.042, color: CREAM },
    ])),
    solid(tint(new RoundedBoxGeometry(0.018, 0.24, 0.13, 3, 0.008).rotateZ(0.1), CORAL), -0.142, 0.16, 0, shell),
    solid(tint(new RoundedBoxGeometry(0.05, 0.022, 0.15, 3, 0.01).rotateZ(-0.5), GOLD), 0.04, 0.142, 0, shell),
    solid(tint(new RoundedBoxGeometry(0.045, 0.02, 0.142, 3, 0.009).rotateZ(-0.12), GOLD), 0.122, 0.128, 0, shell),
  );
  return boot;
}

/** Deck graphic on the left half of the canvas, base graphic on the right. */
function drawBoardGraphic(style: BoardStyle): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 1024;
  const draw = canvas.getContext("2d")!;
  draw.fillStyle = style.deck;
  draw.fillRect(0, 0, 128, 1024);
  draw.fillStyle = style.base;
  draw.fillRect(128, 0, 128, 1024);
  style.stripes.forEach((stripe, index) => {
    draw.fillStyle = stripe;
    for (const end of [0, 1]) {
      // Chevrons point outward at both ends, like the stripes in the title.
      const top = end === 0 ? 120 + index * 46 : 904 - index * 46;
      const point = end === 0 ? -56 : 56;
      draw.beginPath();
      draw.moveTo(0, top);
      draw.lineTo(64, top + point);
      draw.lineTo(128, top);
      draw.lineTo(128, top + 30);
      draw.lineTo(64, top + 30 + point);
      draw.lineTo(0, top + 30);
      draw.fill();
    }
    draw.fillRect(128 + 14 + index * 34, 0, 28, 1024);
  });
  draw.save();
  draw.translate(192, 512);
  draw.rotate(Math.PI / 2);
  draw.font = "italic 900 118px Barlow, sans-serif";
  draw.textAlign = "center";
  draw.textBaseline = "middle";
  draw.fillStyle = style.ink;
  draw.fillText(style.word, 0, 6, 900);
  draw.restore();
  // Both faces look up at someone standing in the middle of the board.
  if (style.cat) for (const [y, turn] of [[62, Math.PI], [962, 0]]) drawCat(draw, 64, y, turn, style.cat, style.ink);
  return canvas;
}

function drawCat(draw: CanvasRenderingContext2D, x: number, y: number, turn: number, fur: string, ink: string): void {
  draw.save();
  draw.translate(x, y);
  draw.rotate(turn);
  // The deck is far longer than it is wide, so the picture is squeezed to come out round.
  draw.scale(1, 0.72);
  draw.fillStyle = fur;
  draw.beginPath();
  draw.moveTo(-34, -4);
  draw.lineTo(-30, -46);
  draw.lineTo(-10, -28);
  draw.lineTo(10, -28);
  draw.lineTo(30, -46);
  draw.lineTo(34, -4);
  draw.ellipse(0, 2, 36, 31, 0, 0, Math.PI);
  draw.fill();
  draw.fillStyle = ink;
  for (const side of [-1, 1]) {
    draw.beginPath();
    draw.ellipse(side * 16, -2, 4.5, 6.5, 0, 0, Math.PI * 2);
    draw.fill();
  }
  draw.strokeStyle = ink;
  draw.lineWidth = 3;
  draw.lineCap = "round";
  draw.beginPath();
  draw.arc(-5, 9, 5, 0, Math.PI);
  draw.arc(5, 9, 5, Math.PI, 0, true);
  draw.stroke();
  draw.restore();
}

/** A twin-tip with a waist, turned-up ends and a steel edge. */
export function createBoard(style: BoardStyle): Group {
  const across = 6;
  const along = 44;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];
  for (const under of [0, 1]) {
    const first = positions.length / 3;
    for (let row = 0; row <= along; row++) {
      const end = (row / along) * 2 - 1;
      const reach = Math.abs(end);
      const tip = Math.max(0, (reach - 0.72) / 0.28);
      const half = (BOARD_WIDTH / 2) * (0.86 + 0.16 * reach * reach) * Math.sqrt(Math.max(0.0004, 1 - tip ** 3.2));
      const lift = TIP_LIFT * tip * tip;
      for (let col = 0; col <= across; col++) {
        const side = (col / across) * 2 - 1;
        positions.push(side * half, lift + (under ? 0 : BOARD_THICKNESS), (end * BOARD_LENGTH) / 2);
        uvs.push((col / across) * 0.5 + under * 0.5, row / along);
        if (row === along || col === across) continue;
        const corner = first + row * (across + 1) + col;
        const next = corner + across + 1;
        if (under) indices.push(corner, corner + 1, next, corner + 1, next + 1, next);
        else indices.push(corner, next, corner + 1, corner + 1, next, next + 1);
      }
    }
  }
  const deck = new BufferGeometry();
  deck.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  deck.setAttribute("uv", new BufferAttribute(new Float32Array(uvs), 2));
  deck.setIndex(indices);
  deck.computeVertexNormals();
  const white = new Float32Array(positions.length).fill(1);
  deck.setAttribute("color", new BufferAttribute(white, 3));

  const graphic = new CanvasTexture(drawBoardGraphic(style));
  graphic.colorSpace = SRGBColorSpace;
  graphic.anisotropy = 4;
  const lacquer = new SurfaceMaterial({ wrap: 0.1, rim: 0.4, gloss: 0.7, fill: 0.8 });
  lacquer.map = graphic;
  // The wordmark needs the web font, which may still be loading when the board is first drawn.
  void document.fonts.load("italic 900 118px Barlow").then(() => {
    graphic.image = drawBoardGraphic(style);
    graphic.needsUpdate = true;
  });

  const board = new Group();
  board.add(solid(deck, 0, 0, 0, lacquer), solid(createEdge(positions, across, along), 0, 0, 0, shell));
  return board;
}

/** Joins the rims of the deck and base with a thin bright wall. */
function createEdge(rim: number[], across: number, along: number): BufferGeometry {
  const row = across + 1;
  const layer = row * (along + 1);
  const positions: number[] = [];
  const indices: number[] = [];
  for (const [column, outward] of [[0, -1], [across, 1]]) {
    for (let step = 0; step <= along; step++) {
      for (const under of [0, 1]) {
        const from = (under * layer + step * row + column) * 3;
        positions.push(rim[from] + outward * 0.002, rim[from + 1], rim[from + 2]);
      }
      if (step === along) continue;
      const corner = positions.length / 3 - 2;
      if (outward > 0) indices.push(corner, corner + 2, corner + 1, corner + 1, corner + 2, corner + 3);
      else indices.push(corner, corner + 1, corner + 2, corner + 1, corner + 3, corner + 2);
    }
  }
  const edge = new BufferGeometry();
  edge.setAttribute("position", new BufferAttribute(new Float32Array(positions), 3));
  edge.setIndex(indices);
  edge.computeVertexNormals();
  return tint(edge, new Color("#dfe6f2"));
}

/** Covers the gap between the thighs and the jacket's hem. */
export function createHips(): Mesh {
  return solid(tint(new SphereGeometry(0.15, 14, 10).scale(1, 0.8, 1.18), DENIM_DARK));
}
