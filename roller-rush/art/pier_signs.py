import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path(__file__).parent.parent / 'src' / 'assets' / 'tex' / 'gadgets_pier_signs_c.webp'
FONT = Path('/tmp/rr-art/fonts/Bungee-Regular.ttf')
SIZE = 1024


def lerp(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


def background(draw):
    top, bottom = (0x7FE0D8), (0x0E3A5C)
    top = ((top >> 16) & 255, (top >> 8) & 255, top & 255)
    bottom = ((bottom >> 16) & 255, (bottom >> 8) & 255, bottom & 255)
    for y in range(SIZE):
        draw.line((0, y, SIZE, y), fill=lerp(top, bottom, y / SIZE))


def wave_band(draw, base_y, amp, wavelength, fill, foam, finger_h):
    """A periodic crest spanning the full width (wraps seamlessly), with foam-finger spikes."""
    pts = [(0, SIZE)]
    steps = 64
    for i in range(steps + 1):
        x = SIZE * i / steps
        y = base_y + amp * math.sin(2 * math.pi * x / wavelength)
        pts.append((x, y))
    pts.append((SIZE, SIZE))
    draw.polygon(pts, fill=fill)
    n_finger = round(SIZE / (wavelength / 3))
    for i in range(n_finger):
        x = SIZE * i / n_finger
        y = base_y + amp * math.sin(2 * math.pi * x / wavelength) - finger_h * 0.2
        w = wavelength / 10
        draw.polygon([(x - w, y), (x + w, y), (x, y - finger_h)], fill=foam)


def star(draw, cx, cy, r, fill, rot=0.0):
    pts = []
    for i in range(10):
        rr = r if i % 2 == 0 else r * 0.42
        a = rot + i * math.pi / 5
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    draw.polygon(pts, fill=fill)


def sun(draw, cx, cy, r, fill, ray_fill):
    for i in range(12):
        a = 2 * math.pi * i / 12
        x0, y0 = cx + r * 1.05 * math.cos(a), cy + r * 1.05 * math.sin(a)
        x1, y1 = cx + r * 1.9 * math.cos(a), cy + r * 1.9 * math.sin(a)
        perp = a + math.pi / 2
        w = r * 0.16
        draw.polygon([
            (x0 + w * math.cos(perp), y0 + w * math.sin(perp)), (x0 - w * math.cos(perp), y0 - w * math.sin(perp)),
            (x1, y1)], fill=ray_fill)
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=fill)


def drip(draw, x, y0, y1, w, fill):
    draw.polygon([(x - w, y0), (x + w, y0), (x + w * 0.4, y1), (x - w * 0.4, y1)], fill=fill)
    draw.ellipse((x - w * 0.6, y1 - w * 0.6, x + w * 0.6, y1 + w * 0.6), fill=fill)


def scratch(draw, x0, y0, x1, y1, w, fill):
    draw.line((x0, y0, x1, y1), fill=fill, width=w)


def main():
    img = Image.new('RGB', (SIZE, SIZE), (20, 60, 80))
    draw = ImageDraw.Draw(img)
    background(draw)

    deep_teal = (10, 90, 110)
    mid_teal = (24, 140, 150)
    foam = (225, 248, 244)
    wave_band(draw, SIZE * 0.86, 36, SIZE / 2, deep_teal, (18, 70, 90), 46)
    wave_band(draw, SIZE * 0.62, 50, SIZE / 1.0, mid_teal, foam, 64)

    sun(draw, SIZE * 0.78, SIZE * 0.22, 92, (255, 214, 90), (255, 150, 60))

    for cx, cy, r, c in [(SIZE * 0.12, SIZE * 0.18, 22, foam), (SIZE * 0.42, SIZE * 0.12, 15, (255, 214, 90)),
                         (SIZE * 0.6, SIZE * 0.3, 18, foam), (SIZE * 0.92, SIZE * 0.42, 14, (255, 120, 150))]:
        star(draw, cx, cy, r, c, rot=cx * 0.01)

    font = ImageFont.truetype(str(FONT), 220)
    text = 'SURF'
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx, ty = (SIZE - tw) / 2 - bbox[0], SIZE * 0.46 - th / 2 - bbox[1]
    outline = 14
    for dx in range(-outline, outline + 1, 4):
        for dy in range(-outline, outline + 1, 4):
            if dx * dx + dy * dy <= outline * outline:
                draw.text((tx + dx, ty + dy), text, font=font, fill=(20, 30, 70))
    draw.text((tx, ty), text, font=font, fill=(255, 90, 70))
    draw.text((tx - 6, ty - 8), text, font=font, fill=(255, 200, 70))

    for x, y0, y1, w in [(SIZE * 0.2, SIZE * 0.52, SIZE * 0.64, 7), (SIZE * 0.5, SIZE * 0.56, SIZE * 0.7, 9),
                         (SIZE * 0.82, SIZE * 0.53, SIZE * 0.6, 6)]:
        drip(draw, x, y0, y1, w, (255, 90, 70))

    for x0, y0, x1, y1, w in [(SIZE * 0.05, SIZE * 0.75, SIZE * 0.3, SIZE * 0.9, 5),
                              (SIZE * 0.65, SIZE * 0.8, SIZE * 0.95, SIZE * 0.68, 4),
                              (SIZE * 0.35, SIZE * 0.95, SIZE * 0.55, SIZE * 0.8, 3)]:
        scratch(draw, x0, y0, x1, y1, w, (240, 240, 230))

    img = img.filter(ImageFilter.SMOOTH)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, quality=88, method=6)
    print(f'EXPORT {OUT.name} {OUT.stat().st_size // 1024}KB')


if __name__ == '__main__':
    main()
