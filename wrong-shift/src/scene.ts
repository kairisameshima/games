import alley from './art/alley.webp';
import guard from './art/guard.webp';
import head from './art/head.webp';
import phone from './art/phone.webp';
import visitor from './art/visitor.webp';
import type { Judgement } from './shift.ts';

const images = [alley, guard, head, phone, visitor].map(url => {
  const image = new Image();
  image.src = url;
  return image;
});
const [street, jacket, face, handset, coat] = images;
export const artwork = Promise.all(images.map(image => image.decode()));
const approach = [
  [1186, 422, 0], [1186, 437, .44], [1140, 507, .98],
  [988, 613, 1.52], [796, 722, 2.08], [679, 770, 2.52],
];
const width = 1448;
const height = 750;
const canvas = document.querySelector<HTMLCanvasElement>('#scene')!;
const ctx = canvas.getContext('2d', { alpha: false })!;
ctx.imageSmoothingEnabled = false;

let viewWidth = width;
new ResizeObserver(() => {
  viewWidth = Math.min(width, height * canvas.clientWidth / canvas.clientHeight);
}).observe(canvas);

function glow(x: number, y: number, radius: number, color: string, intensity: number): void {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, color + '00');
  ctx.globalCompositeOperation = 'lighter';
  ctx.globalAlpha = intensity;
  ctx.fillStyle = gradient;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.globalCompositeOperation = 'source-over';
  ctx.globalAlpha = 1;
}

function rain(seconds: number): void {
  ctx.strokeStyle = '#b3cfff77';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  for (let i = 0; i < 210; i++) {
    const speed = 460 + (i * 73 % 610);
    const y = (i * 173 + seconds * speed) % 835 - 45;
    const x = 850 + (i * 263 % 783) - y * .15;
    ctx.moveTo(x, y);
    ctx.lineTo(x - 4, y + speed * .029);
  }
  ctx.stroke();
  for (let i = 0; i < 64; i++) {
    const phase = (seconds * 2 + i * .73) % 1;
    const x = 884 + i * 163 % 464;
    const y = 511 + i * 117 % 238;
    ctx.globalAlpha = .56 * (1 - phase);
    ctx.fillStyle = i % 3 ? '#81caff' : '#ffa2fa';
    ctx.fillRect(x - 18 * phase, y, phase * 36, 2);
    ctx.fillRect(x + phase * 9, y - 4, phase * 8, 2);
  }
  ctx.globalAlpha = 1;
}

function drawVisitor(stage: number, time: number, progress: number): void {
  if (!stage) return;
  const [x, y, scale] = approach[stage];
  const [lastX, lastY, lastScale] = approach[stage - 1];
  const size = lastScale + (scale - lastScale) * progress;
  const position = Math.min(lastX + (x - lastX) * progress, 323 + viewWidth * .83 - stage * 13);
  const ground = lastY + (y - lastY) * progress;
  ctx.save();
  ctx.translate(position + Math.sin(time * 4) * 2, ground);
  ctx.scale(size, size);
  ctx.globalAlpha = .72;
  ctx.fillStyle = '#0b031a';
  ctx.beginPath();
  ctx.ellipse(0, -1, 75, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = .27;
  ctx.save();
  ctx.scale(1, -.56);
  ctx.drawImage(coat, -85, -290);
  ctx.restore();
  ctx.globalAlpha = stage === 1 ? .76 : 1;
  ctx.drawImage(coat, -85, -290);
  ctx.restore();
}

function smoke(time: number, strength: number): void {
  for (let i = 0; i < 23; i++) {
    const age = (time * .64 + i / 23) % 1;
    const x = 572 + age * (57 + strength * 53) + Math.sin(time * 4 - age * 12) * age * 19;
    const y = 282 - age * (112 + strength * 33);
    const size = 5 + Math.floor(age * 7) * 5;
    ctx.fillStyle = '#eadbff';
    ctx.globalAlpha = (.34 + strength * .31) * (1 - age);
    ctx.fillRect(Math.round(x/3)*3, Math.round(y/3)*3, size, size * .72);
  }
  ctx.globalAlpha = 1;
}

function drawGuard(time: number, beat: number, tension: number, action: Judgement | undefined, elapsed: number, holding: boolean, replacement: boolean): void {
  const hit = action?.rating !== 'miss';
  const task = action?.note.task;
  const pulse = Math.max(0, 1 - elapsed * 3.4);
  const call = task === 'boss' && hit ? Math.min(1, Math.max(0, 1.4 - elapsed) * 4) : 0;
  const typing = task === 'text' && hit ? pulse : 0;
  const drag = task === 'smoke' && hit ? action?.phase : undefined;
  const flinch = hit ? 0 : pulse * 13;
  const breath = Math.floor(Math.sin(time * (2.6 + tension)) * (2 + tension * .6) + 4 * (1 - beat % 1) ** 3);
  ctx.save();
  ctx.translate(-flinch, breath);
  ctx.drawImage(jacket, 340, 160, 320, 590 - breath);
  ctx.save();
  ctx.translate(489, 288);
  ctx.rotate(flinch * -.018 + typing * .085 - call * .05 - (holding ? .07 : 0));
  ctx.translate(-489, -288);
  ctx.drawImage(face, 440, 160);
  if ((time * (1 + tension * .5)) % 4.8 < .12) {
    ctx.fillStyle = '#ca6c5b';
    ctx.fillRect(513, 239, 19, 6);
    ctx.fillRect(544, 244, 11, 4);
  }
  if (tension >= 2) {
    ctx.fillStyle = '#def2ff';
    ctx.fillRect(498, 225 + Math.floor(time * 14 % 20), 4, 8);
  }
  if (!replacement || elapsed > 2.25) {
    ctx.fillStyle = '#1a0b15';
    ctx.beginPath();
    ctx.moveTo(540, 272); ctx.lineTo(574, 283);
    ctx.lineWidth = 11; ctx.strokeStyle = '#160b19'; ctx.stroke();
    ctx.lineWidth = 6; ctx.strokeStyle = '#fff3e1'; ctx.stroke();
    ctx.fillStyle = '#ff973a'; ctx.fillRect(569, 279, 8, 8);
    const light = holding ? 1 : drag ? pulse : 0;
    glow(573, 283, 14 + light * 55, '#ff581c', .8);
    if (drag === 'tap' && pulse > 0) {
      ctx.fillStyle = '#fff5a6';
      ctx.fillRect(570, 285 - 32 * pulse, 9, 30 * pulse);
      for (let i = 0; i < 9; i++) ctx.fillRect(575 + Math.cos(i * 7) * 50 * (1 - pulse), 275 - (1 - pulse) * i * 9, 4, 4);
    }
    if (!holding) smoke(time, drag === 'release' ? Math.max(0, 1 - elapsed) : 0);
  }
  ctx.restore();
  ctx.save();
  const wristX = 613 - call * 42;
  const wristY = 402 - typing * 13 - call * 94;
  if (call) {
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(617, 392);
    ctx.lineTo(wristX, wristY);
    ctx.lineWidth = 51; ctx.strokeStyle = '#10091c'; ctx.stroke();
    ctx.lineWidth = 41; ctx.strokeStyle = '#b45252'; ctx.stroke();
    ctx.lineWidth = 27; ctx.strokeStyle = '#ec856b'; ctx.stroke();
  }
  ctx.translate(wristX, wristY);
  ctx.rotate(-call * .25 - typing * .1);
  ctx.drawImage(handset, -33, -102);
  if (typing) glow(4, -73, 92, '#48eaff', typing * .68);
  ctx.restore();
  if (call) glow(562, 244, 54, '#ffbe45', .22 * call);
  ctx.restore();
}

function handoff(elapsed: number): void {
  const arriving = elapsed < 1.45;
  const stride = arriving ? Math.max(0, 1 - elapsed * 1.75) : Math.max(0, elapsed - 1.65);
  const x = 854 + stride * 710;
  const y = Math.floor(Math.sin(stride * 19) * 8);
  ctx.save();
  ctx.translate(x, y);
  if (arriving) {
    ctx.filter = 'hue-rotate(-55deg)';
    ctx.scale(-1, 1);
  }
  ctx.drawImage(jacket, -160, 160);
  ctx.drawImage(face, -60, 160);
  ctx.drawImage(handset, 80, 300);
  ctx.restore();
  if (elapsed > .45 && elapsed < 1.4) {
    const pass = Math.min(1, (elapsed - .45) * 1.5);
    ctx.drawImage(jacket, 147, 251, 37, 81, 552 + pass * 150, 362 - Math.sin(pass * Math.PI) * 40, 40, 88);
  }
}

export type Ending = 'dead' | 'survived' | null;

export function drawScene(time: number, beat: number, mistakes: number, action: Judgement | undefined, sinceAction: number, sinceMiss: number, holding: boolean, ending: Ending, elapsed: number): void {
  const swap = ending === 'survived' && elapsed >= 1.45;
  const timeStep = Math.floor(time * 18) / 18;
  ctx.drawImage(street, 0, 0);
  const pulse = (1 - beat % 1) ** 3;
  glow(235, 98, 292, '#fb0b68', .09 + pulse * .18);
  glow(195, 201, 101, '#ff9f27', .17 + pulse * .21);
  glow(1226, 326, 260, '#327afc', .12 + pulse * .32);
  if (swap) {
    if (elapsed > 2.6) drawVisitor(2, time, Math.min(1, (elapsed - 2.6) * 2));
  } else drawVisitor(mistakes, time, Math.min(1, (sinceMiss + (ending === 'dead' ? elapsed : 0)) * 4));
  rain(time);
  if (swap) ctx.filter = 'hue-rotate(-55deg)';
  drawGuard(timeStep, beat, swap ? 0 : mistakes, swap ? undefined : action, swap ? elapsed : sinceAction, holding, swap);
  ctx.filter = 'none';
  if (ending === 'survived' && elapsed < 2.8) handoff(elapsed);
  if (ending === 'dead') {
    ctx.fillStyle = elapsed < .12 ? '#ff225c77' : '#080410';
    const shutter = Math.min(1, elapsed * 1.5) * height * .5;
    ctx.fillRect(0, 0, width, shutter);
    ctx.fillRect(0, height - shutter, width, shutter);
  } else if (ending === 'survived') {
    const fade = Math.max(0, 1 - Math.abs(elapsed - 1.45) * 2.1);
    ctx.fillStyle = '#0b0717';
    ctx.fillRect(0, 0, width * fade, height);
  } else if (action?.rating === 'miss' && sinceAction < .3) {
    ctx.fillStyle = `rgba(255,0,78,${.3 - sinceAction})`;
    ctx.fillRect(0, 0, width, height);
  }
}
