import * as THREE from "three";
import type { Rect } from "../sim/layout.ts";

export interface PadArt {
  readonly title: string;
  readonly value: string;
  readonly accent: string;
  /** 0..1 share of the pad filled with the accent color, for unlocks being paid. */
  readonly progress: number;
}

export interface PadLabel {
  readonly mesh: THREE.Mesh;
  readonly context: CanvasRenderingContext2D;
  readonly texture: THREE.CanvasTexture;
}

const PAD_PIXELS_PER_UNIT = 170;
const PAD_LIFT = 0.03;
const FONT_FAMILY = "system-ui, -apple-system, sans-serif";

function createCanvasContext(width: number, height: number): CanvasRenderingContext2D {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("2D canvas is unavailable");
  return context;
}

export function createPad(rect: Rect, art: PadArt): PadLabel {
  const context = createCanvasContext(
    Math.round(rect.halfWidth * 2 * PAD_PIXELS_PER_UNIT),
    Math.round(rect.halfDepth * 2 * PAD_PIXELS_PER_UNIT),
  );
  const texture = new THREE.CanvasTexture(context.canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(rect.halfWidth * 2, rect.halfDepth * 2).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }),
  );
  mesh.position.set(rect.x, PAD_LIFT, rect.z);
  mesh.renderOrder = 1;
  const label = { mesh, context, texture };
  drawPad(label, art);
  return label;
}

export function drawPad(label: PadLabel, art: PadArt): void {
  const { context } = label;
  const { width, height } = context.canvas;
  const inset = width * 0.06;
  const lineWidth = width * 0.045;
  context.clearRect(0, 0, width, height);
  context.beginPath();
  context.roundRect(inset, inset, width - inset * 2, height - inset * 2, width * 0.14);
  context.fillStyle = "rgba(255, 255, 255, 0.2)";
  context.fill();
  if (art.progress > 0) {
    const filledHeight = (height - inset * 2) * art.progress;
    context.save();
    context.clip();
    context.globalAlpha = 0.75;
    context.fillStyle = art.accent;
    context.fillRect(0, height - inset - filledHeight, width, filledHeight);
    context.restore();
  }
  context.setLineDash([lineWidth * 2.2, lineWidth * 1.4]);
  context.lineWidth = lineWidth;
  context.strokeStyle = "#ffffff";
  context.stroke();
  context.setLineDash([]);
  context.fillStyle = "#ffffff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.shadowColor = "rgba(0, 0, 0, 0.35)";
  context.shadowBlur = 6;
  fitFont(context, art.title, width * 0.74, height * 0.17);
  context.fillText(art.title, width / 2, height * 0.36);
  fitFont(context, art.value, width * 0.74, height * 0.27);
  context.fillText(art.value, width / 2, height * 0.64);
  context.shadowBlur = 0;
  label.texture.needsUpdate = true;
}

/** Sets the largest font up to `maxSize` at which `text` fits in `maxWidth`. */
function fitFont(context: CanvasRenderingContext2D, text: string, maxWidth: number, maxSize: number): void {
  context.font = `800 ${maxSize}px ${FONT_FAMILY}`;
  const width = context.measureText(text).width;
  if (width > maxWidth) context.font = `800 ${Math.floor((maxSize * maxWidth) / width)}px ${FONT_FAMILY}`;
}

const BADGE_WIDTH = 160;
const BADGE_HEIGHT = 80;

/** A camera-facing tag drawn over everything, such as the MAX marker above a full stack. */
export function createBadge(text: string, background: string): THREE.Sprite {
  const context = createCanvasContext(BADGE_WIDTH, BADGE_HEIGHT);
  context.beginPath();
  context.roundRect(4, 4, BADGE_WIDTH - 8, BADGE_HEIGHT - 8, 22);
  context.fillStyle = background;
  context.fill();
  context.lineWidth = 6;
  context.strokeStyle = "#ffffff";
  context.stroke();
  context.fillStyle = "#ffffff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.font = `900 46px ${FONT_FAMILY}`;
  context.fillText(text, BADGE_WIDTH / 2, BADGE_HEIGHT / 2 + 2);
  const texture = new THREE.CanvasTexture(context.canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, depthTest: false }));
  sprite.renderOrder = 10;
  return sprite;
}
