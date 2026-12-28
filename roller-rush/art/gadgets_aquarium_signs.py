import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

OUT = Path(__file__).parent.parent / 'src' / 'assets' / 'tex' / 'gadgets_aquarium_signs_c.webp'
FONT = Path('/tmp/rr-art/fonts/Bungee-Regular.ttf')
SIZE = 1024


def lerp(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


def background(draw):
    top, bottom = (0x3FE8DC), (0x0A2A52)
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


def orca(draw, cx, cy, scale, flip=False):
    """A leaping killer whale: black back, white belly patch, a dorsal fin and a tail fluke."""
    s = -1 if flip else 1
    body = [(cx - 0.52 * scale * s, cy + 0.05 * scale), (cx - 0.3 * scale * s, cy - 0.32 * scale),
            (cx + 0.1 * scale * s, cy - 0.38 * scale), (cx + 0.42 * scale * s, cy - 0.12 * scale),
            (cx + 0.5 * scale * s, cy + 0.14 * scale), (cx + 0.2 * scale * s, cy + 0.3 * scale),
            (cx - 0.22 * scale * s, cy + 0.26 * scale)]
    draw.polygon(body, fill=(18, 22, 32))
    belly = [(cx - 0.3 * scale * s, cy + 0.12 * scale), (cx - 0.1 * scale * s, cy + 0.02 * scale),
             (cx + 0.22 * scale * s, cy + 0.1 * scale), (cx + 0.1 * scale * s, cy + 0.26 * scale),
             (cx - 0.18 * scale * s, cy + 0.24 * scale)]
    draw.polygon(belly, fill=(244, 248, 250))
    fin = [(cx - 0.02 * scale * s, cy - 0.3 * scale), (cx + 0.1 * scale * s, cy - 0.62 * scale),
           (cx + 0.14 * scale * s, cy - 0.28 * scale)]
    draw.polygon(fin, fill=(18, 22, 32))
    fluke = [(cx - 0.5 * scale * s, cy + 0.08 * scale), (cx - 0.72 * scale * s, cy - 0.1 * scale),
             (cx - 0.68 * scale * s, cy + 0.22 * scale), (cx - 0.5 * scale * s, cy + 0.2 * scale)]
    draw.polygon(fluke, fill=(18, 22, 32))
    eye_x = cx + 0.3 * scale * s
    draw.ellipse((eye_x - 0.03 * scale, cy - 0.16 * scale, eye_x + 0.03 * scale, cy - 0.1 * scale), fill=(255, 255, 255))


def clown_fish(draw, cx, cy, r, flip=False):
    s = -1 if flip else 1
    body = [(cx - r * s, cy), (cx - r * 0.4 * s, cy - r * 0.62), (cx + r * 0.5 * s, cy - r * 0.42),
            (cx + r * 0.9 * s, cy), (cx + r * 0.5 * s, cy + r * 0.42), (cx - r * 0.4 * s, cy + r * 0.62)]
    draw.polygon(body, fill=(255, 130, 30))
    tail = [(cx - r * s, cy), (cx - r * 1.5 * s, cy - r * 0.5), (cx - r * 1.5 * s, cy + r * 0.5)]
    draw.polygon(tail, fill=(255, 130, 30))
    for frac in (-0.15, 0.35):
        bx = cx + r * frac * s
        draw.polygon([(bx, cy - r * 0.7), (bx + r * 0.16 * s, cy), (bx, cy + r * 0.7)], fill=(252, 252, 248))
    draw.ellipse((cx + r * 0.45 * s - r * 0.1, cy - r * 0.14, cx + r * 0.45 * s + r * 0.1, cy + r * 0.06), fill=(20, 20, 20))


def bubble(draw, cx, cy, r, fill=(235, 252, 250)):
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=fill, width=max(2, int(r * 0.18)))
    draw.ellipse((cx - r * 0.35, cy - r * 0.55, cx - r * 0.05, cy - r * 0.3), fill=fill)


def main():
    img = Image.new('RGB', (SIZE, SIZE), (20, 60, 90))
    draw = ImageDraw.Draw(img)
    background(draw)

    deep = (8, 70, 95)
    mid = (20, 130, 150)
    foam = (232, 250, 248)
    wave_band(draw, SIZE * 0.88, 34, SIZE / 2, deep, (16, 70, 90), 42)
    wave_band(draw, SIZE * 0.68, 46, SIZE / 1.1, mid, foam, 58)
    wave_band(draw, SIZE * 0.5, 54, SIZE, (36, 168, 176), foam, 66)

    orca(draw, SIZE * 0.76, SIZE * 0.3, 260, flip=False)
    for i, (fx, fy, r) in enumerate([(SIZE * 0.12, SIZE * 0.22, 26), (SIZE * 0.22, SIZE * 0.14, 20),
                                      (SIZE * 0.08, SIZE * 0.36, 18), (SIZE * 0.3, SIZE * 0.3, 22),
                                      (SIZE * 0.18, SIZE * 0.42, 16), (SIZE * 0.36, SIZE * 0.18, 17)]):
        clown_fish(draw, fx, fy, r, flip=(i % 2 == 0))

    for bx, by, br in [(SIZE * 0.55, SIZE * 0.08, 16), (SIZE * 0.6, SIZE * 0.18, 10), (SIZE * 0.5, SIZE * 0.14, 8),
                       (SIZE * 0.9, SIZE * 0.5, 22), (SIZE * 0.86, SIZE * 0.6, 14), (SIZE * 0.95, SIZE * 0.42, 11)]:
        bubble(draw, bx, by, br)

    font = ImageFont.truetype(str(FONT), 200)
    text = 'OCEAN'
    bbox = draw.textbbox((0, 0), text, font=font)
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx, ty = (SIZE - tw) / 2 - bbox[0], SIZE * 0.44 - th / 2 - bbox[1]
    outline = 16
    for dx in range(-outline, outline + 1, 4):
        for dy in range(-outline, outline + 1, 4):
            if dx * dx + dy * dy <= outline * outline:
                draw.text((tx + dx, ty + dy), text, font=font, fill=(15, 30, 60))
    draw.text((tx, ty), text, font=font, fill=(255, 250, 245))
    draw.text((tx - 6, ty - 7), text, font=font, fill=(255, 120, 95))

    img = img.filter(ImageFilter.SMOOTH)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, quality=88, method=6)
    print(f'EXPORT {OUT.name} {OUT.stat().st_size // 1024}KB')


if __name__ == '__main__':
    main()
