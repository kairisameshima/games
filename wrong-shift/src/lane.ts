import { chart, GOOD_WINDOW, type Shift, type Task } from './shift.ts';

const colors: Record<Task, string> = { smoke: '#ff4c95', text: '#4ee4ff', boss: '#ffd055' };
const canvas = document.querySelector<HTMLCanvasElement>('#lane')!;
const ctx = canvas.getContext('2d')!;
const center = 69;
const hitX = 261;
const speed = 268;
const radius = 39;
const ink = '#10091e';
const white = '#fffafa';

new ResizeObserver(([entry]) => {
  const { width, height } = entry.contentRect;
  // The lane is hidden in menus. Preserve its last playable size until layout resumes.
  if (!height) return;
  canvas.width = Math.max(768, Math.round(width * canvas.height / height));
}).observe(canvas);

function diamond(x: number, size: number, fill: string, outline: string): void {
  ctx.fillStyle = fill;
  ctx.strokeStyle = outline;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x, center - size);
  ctx.lineTo(x + size, center);
  ctx.lineTo(x, center + size);
  ctx.lineTo(x - size, center);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

function label(text: string, x: number, y: number, size: number, color: string): void {
  ctx.font = `${size}px 'Jersey 10', monospace`;
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

export function releaseInRange(beat: number, shift: Shift): boolean {
  const note = chart[shift.next];
  return shift.holding && beat >= note.beat + note.duration - GOOD_WINDOW;
}

export function drawLane(beat: number, shift: Shift): void {
  const width = canvas.width;
  const target = Math.min(hitX, width * .225);
  const step = Math.min(speed, (width - target) / 3.45);
  const pulse = (1 - beat % 1) ** 4;
  const next = chart[shift.next];
  ctx.clearRect(0, 0, width, canvas.height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#9e8ecb';
  ctx.fillRect(target - 76, center - 2, width, 4);
  const lastTick = Math.floor(beat + (width - target) / step);
  for (let tick = Math.floor(beat); tick <= lastTick; tick++) {
    const x = target + (tick - beat) * step;
    if (x < target - 70) continue;
    const h = tick % 4 ? 14 : 27;
    ctx.fillRect(x - 2, center - h, 4, h * 2);
  }
  ctx.fillStyle = '#ff4d9b';
  ctx.fillRect(target - 2, 0, 4, 138);
  ctx.shadowColor = '#ff3885';
  ctx.shadowBlur = 14 + pulse * 15;
  diamond(target, 51 + pulse * 4, '#32132c', white);
  ctx.shadowBlur = 0;
  if (!next) return;
  const color = colors[next.task];
  const releaseDue = releaseInRange(beat, shift);
  const prompt = releaseDue ? 'RELEASE' : next.duration ? 'HOLD' : 'TAP';
  label(prompt, (target - 64) / 2, 52, Math.min(36, target * .144), color);
  label(next.key, (target - 64) / 2, 94, 53, white);
  for (let i = shift.next; i < chart.length; i++) {
    const note = chart[i];
    const start = target + (note.beat - beat) * step;
    if (start > width + radius) break;
    const down = i === shift.next && shift.holding;
    const x = down ? target : start;
    const fill = colors[note.task];
    if (note.duration) {
      const end = start + note.duration * step;
      ctx.fillStyle = white;
      ctx.fillRect(x, center - 14, end - x, 28);
      ctx.fillStyle = fill;
      ctx.fillRect(x, center - 10, end - x, 20);
      if (!down && end - x > 120) label('HOLD', (x + end) / 2, 29, 26, white);
      if (down) {
        diamond(target, radius, releaseDue ? white : fill, fill);
        if (!releaseDue) label(note.key, target, center + 3, 49, ink);
      }
      diamond(end, 27, ink, down && releaseDue ? white : fill);
      diamond(end, 11, white, white);
      if (down) continue;
    }
    diamond(x, radius, fill, white);
    label(note.key, x, center + 3, 49, ink);
  }
}
