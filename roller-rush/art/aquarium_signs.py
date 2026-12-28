import math
import random
import sys
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'aquarium_signs_c.webp'
FONTS = Path('/tmp/rr-art/fonts')
SIZE = 2048

# Named regions in the atlas, pixel (x0, y0, x1, y1), origin top-left.
RECTS = {
    'facade_title':    (0, 0, 2048, 768),
    'great_tank':      (0, 768, 768, 1152),
    'jellyfish':       (768, 768, 1408, 1152),
    'feeding_time':    (1408, 768, 2048, 1152),
    'route_arrow':     (0, 1152, 512, 1536),
    'pillar_screen':   (512, 1152, 1024, 1664),
    'touch_pool_sign': (1024, 1152, 1536, 1472),
    'penguin_sign':    (1536, 1152, 2048, 1472),
    'cart_logo':       (0, 1536, 512, 2048),
    'floor_icons':     (1024, 1472, 2048, 1664),
    'banner_shark':    (512, 1536, 1024, 2048),
    'banner_ray':      (1024, 1664, 1536, 2048),
    'banner_jelly':    (1536, 1536, 2048, 1792),
    'banner_tank':     (1536, 1792, 2048, 2048),
}


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE, 1 - y1 / SIZE, x1 / SIZE, 1 - y0 / SIZE


def main() -> None:
    from PIL import Image, ImageDraw, ImageFilter, ImageFont
    import numpy as np

    canvas = Image.new('RGB', (SIZE, SIZE), (6, 22, 30))
    draw = ImageDraw.Draw(canvas)

    def font(path: str, size: int):
        return ImageFont.truetype(str(FONTS / path), size)

    TITLE = 'DelaGothicOne-Regular.ttf'
    ROUND = 'YuseiMagic-Regular.ttf'
    BODY = 'Poppins-ExtraBold.ttf'
    PLAY = 'PottaOne-Regular.ttf'

    def box(name: str) -> tuple[int, int, int, int]:
        return RECTS[name]

    def rect(x0, y0, x1, y1, fill, radius=0):
        if radius:
            draw.rounded_rectangle((x0, y0, x1, y1), radius=radius, fill=fill)
        else:
            draw.rectangle((x0, y0, x1, y1), fill=fill)

    def centered_text(cx, cy, text, f, fill, anchor='mm', stroke_width=0, stroke_fill=None):
        draw.text((cx, cy), text, font=f, fill=fill, anchor=anchor, stroke_width=stroke_width, stroke_fill=stroke_fill)

    def noise_tile(x0, y0, x1, y1, amount, seed):
        rng = np.random.default_rng(seed)
        w, h = x1 - x0, y1 - y0
        speckle = rng.normal(0, amount, (h, w, 1)).astype(np.float32)
        region = np.asarray(canvas.crop((x0, y0, x1, y1)), dtype=np.float32)
        region = np.clip(region + speckle, 0, 255).astype(np.uint8)
        canvas.paste(Image.fromarray(region), (x0, y0))

    def bubbles(x0, y0, x1, y1, n, seed, color=(140, 220, 230), rmax=14):
        rng = random.Random(seed)
        for _ in range(n):
            cx, cy = rng.uniform(x0, x1), rng.uniform(y0, y1)
            r = rng.uniform(2, rmax)
            draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=color, width=2)

    def facade_title():
        x0, y0, x1, y1 = box('facade_title')
        w, h = x1 - x0, y1 - y0
        top = Image.new('RGB', (w, h))
        td = ImageDraw.Draw(top)
        for row in range(h):
            t = row / h
            c = tuple(int(a + (b - a) * t) for a, b in zip((20, 150, 170), (4, 24, 48)))
            td.line([(0, row), (w, row)], fill=c)
        # A sweep of light shafts behind the lettering.
        for i in range(6):
            cx = w * (0.08 + i * 0.17)
            td.polygon([(cx - 40, 0), (cx + 40, 0), (cx + 140, h), (cx - 140, h)], fill=(34, 180, 190))
        top = top.filter(ImageFilter.GaussianBlur(6))
        canvas.paste(top, (x0, y0))
        bubbles(x0, y0, x1, y1, 46, 101, color=(180, 235, 235), rmax=10)
        f1 = font(TITLE, 190)
        f2 = font(ROUND, 118)
        centered_text(x0 + w / 2, y0 + h * 0.36, 'AQUARIUM', f1, (255, 255, 255),
                      stroke_width=10, stroke_fill=(10, 60, 80))
        centered_text(x0 + w / 2, y0 + h * 0.74, '\u6c34\u65cf\u9928', f2, (255, 236, 150),
                      stroke_width=8, stroke_fill=(70, 40, 10))

    def plaque(name, kanji, romaji, accent, seed):
        x0, y0, x1, y1 = box(name)
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, (10, 28, 36))
        rect(x0 + 14, y0 + 14, x1 - 14, y1 - 14, (16, 40, 50), radius=18)
        draw.rounded_rectangle((x0 + 14, y0 + 14, x1 - 14, y1 - 14), radius=18, outline=accent, width=6)
        noise_tile(x0 + 14, y0 + 14, x1 - 14, y1 - 14, 4, seed)
        bubbles(x0, y0, x1, y1, 10, seed + 3, color=accent, rmax=8)
        f1 = font(TITLE, int(h * 0.26))
        f2 = font(BODY, int(h * 0.1))
        centered_text(x0 + w / 2, y0 + h * 0.4, kanji, f1, accent, stroke_width=4, stroke_fill=(6, 16, 20))
        centered_text(x0 + w / 2, y0 + h * 0.72, romaji, f2, (235, 248, 250))

    def route_arrow():
        x0, y0, x1, y1 = box('route_arrow')
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, (8, 24, 32))
        cx, cy = x0 + w / 2, y0 + h * 0.38
        f = font(TITLE, int(w * 0.3))
        centered_text(cx, cy, '\u9806\u8def', f, (255, 255, 255), stroke_width=6, stroke_fill=(10, 60, 70))
        ay = y0 + h * 0.72
        draw.polygon([(cx - w * 0.22, ay - h * 0.05), (cx + w * 0.1, ay - h * 0.05), (cx + w * 0.1, ay - h * 0.12),
                      (cx + w * 0.26, ay), (cx + w * 0.1, ay + h * 0.12), (cx + w * 0.1, ay + h * 0.05),
                      (cx - w * 0.22, ay + h * 0.05)], fill=(130, 240, 230))

    def pillar_screen():
        x0, y0, x1, y1 = box('pillar_screen')
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, (4, 10, 16))
        rect(x0 + 10, y0 + 10, x1 - 10, y1 - 10, (10, 30, 46))
        rng = random.Random(55)
        # A stylised sonar / migration chart: a grid, a depth curve, and a school of blips.
        for gy in range(y0 + 30, y1 - 30, 36):
            draw.line([(x0 + 20, gy), (x1 - 20, gy)], fill=(20, 60, 74), width=2)
        pts = []
        for i in range(24):
            t = i / 23
            px = x0 + 20 + t * (w - 40)
            py = y0 + h * 0.5 + math.sin(t * 9 + 1.3) * h * 0.18 + math.sin(t * 2.3) * h * 0.08
            pts.append((px, py))
        draw.line(pts, fill=(120, 240, 220), width=5)
        for _ in range(16):
            bx = rng.uniform(x0 + 30, x1 - 30)
            by = rng.uniform(y0 + 40, y1 - 90)
            r = rng.uniform(4, 9)
            draw.ellipse((bx - r, by - r, bx + r, by + r), fill=(255, 200, 90))
        f = font(ROUND, 36)
        centered_text(x0 + w / 2, y1 - 44, '\u56de\u6e38\u30eb\u30fc\u30c8', f, (190, 240, 235))

    def touch_pool_sign():
        x0, y0, x1, y1 = box('touch_pool_sign')
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, (8, 46, 48))
        rect(x0 + 12, y0 + 12, x1 - 12, y1 - 12, (14, 70, 70), radius=16)
        bubbles(x0, y0, x1, y1, 14, 4, color=(190, 245, 235), rmax=10)
        f1 = font(ROUND, int(h * 0.3))
        f2 = font(BODY, int(h * 0.14))
        centered_text(x0 + w / 2, y0 + h * 0.38, '\u30bf\u30c3\u30c1\u30d7\u30fc\u30eb', f1, (255, 255, 255))
        centered_text(x0 + w / 2, y0 + h * 0.74, 'TOUCH POOL', f2, (255, 232, 150))

    def penguin_sign():
        x0, y0, x1, y1 = box('penguin_sign')
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, (18, 34, 52))
        rect(x0 + 12, y0 + 12, x1 - 12, y1 - 12, (28, 50, 72), radius=16)
        cx, cy = x0 + w * 0.22, y0 + h * 0.52
        s = h * 0.3
        draw.ellipse((cx - s * 0.6, cy - s, cx + s * 0.6, cy + s), fill=(20, 20, 26))
        draw.ellipse((cx - s * 0.36, cy - s * 0.2, cx + s * 0.36, cy + s), fill=(240, 240, 235))
        draw.ellipse((cx - s * 0.18, cy - s * 0.75, cx + s * 0.18, cy - s * 0.3), fill=(240, 240, 235))
        draw.polygon([(cx - s * 0.1, cy - s * 0.55), (cx + s * 0.1, cy - s * 0.55), (cx, cy - s * 0.35)], fill=(240, 150, 60))
        f1 = font(ROUND, int(h * 0.28))
        f2 = font(BODY, int(h * 0.13))
        centered_text(x0 + w * 0.64, y0 + h * 0.4, '\u30da\u30f3\u30ae\u30f3', f1, (255, 255, 255))
        centered_text(x0 + w * 0.64, y0 + h * 0.74, 'PENGUINS', f2, (180, 225, 255))

    def cart_logo():
        x0, y0, x1, y1 = box('cart_logo')
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, (250, 244, 228))
        f = font(PLAY, int(h * 0.16))
        centered_text(x0 + w / 2, y0 + h * 0.18, 'OCEAN FRIENDS', f, (30, 110, 160))
        colors = [(255, 150, 90), (90, 170, 255), (255, 210, 60), (170, 120, 220), (90, 200, 160)]
        for i in range(5):
            cx = x0 + w * (0.14 + i * 0.18)
            cy = y0 + h * 0.56
            c = colors[i]
            draw.ellipse((cx - 70, cy - 55, cx + 70, cy + 55), fill=c)
            draw.ellipse((cx - 30, cy - 85, cx + 30, cy - 25), fill=c)
            draw.ellipse((cx - 14, cy - 66, cx - 4, cy - 56), fill=(30, 20, 20))
            draw.ellipse((cx + 4, cy - 66, cx + 14, cy - 56), fill=(30, 20, 20))
        centered_text(x0 + w / 2, y1 - h * 0.1, 'PLUSH \u2022 GOODS \u2022 SNACKS', font(BODY, int(h * 0.07)), (60, 60, 60))

    def floor_icons():
        x0, y0, x1, y1 = box('floor_icons')
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, (0, 0, 0))
        cells = 4
        cw = w / cells
        defs = [('fish', (90, 210, 230)), ('jelly', (230, 140, 230)), ('ray', (140, 180, 230)), ('shell', (240, 200, 120))]
        for i, (kind, c) in enumerate(defs):
            cx, cy = x0 + cw * (i + 0.5), y0 + h / 2
            r = min(cw, h) * 0.34
            draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=c, width=5)
            if kind == 'fish':
                draw.polygon([(cx - r * 0.5, cy), (cx + r * 0.35, cy - r * 0.35), (cx + r * 0.35, cy + r * 0.35)], fill=c)
                draw.polygon([(cx + r * 0.3, cy), (cx + r * 0.65, cy - r * 0.25), (cx + r * 0.65, cy + r * 0.25)], fill=c)
            elif kind == 'jelly':
                draw.ellipse((cx - r * 0.45, cy - r * 0.5, cx + r * 0.45, cy + r * 0.05), fill=c)
                for k in range(5):
                    ox = cx - r * 0.36 + k * r * 0.18
                    draw.line([(ox, cy), (ox + r * 0.05, cy + r * 0.5)], fill=c, width=4)
            elif kind == 'ray':
                draw.polygon([(cx, cy - r * 0.45), (cx + r * 0.55, cy + r * 0.25), (cx, cy + r * 0.1), (cx - r * 0.55, cy + r * 0.25)], fill=c)
            else:
                for k in range(5):
                    a0 = math.pi * (0.15 + k * 0.17)
                    draw.line([(cx, cy + r * 0.3), (cx + math.cos(a0) * r * 0.5, cy + r * 0.3 - math.sin(a0) * r * 0.65)], fill=c, width=4)

    for fn in (facade_title, route_arrow, pillar_screen, touch_pool_sign, penguin_sign, cart_logo, floor_icons):
        fn()

    def banner(name, kanji, romaji, bg, accent, seed):
        x0, y0, x1, y1 = box(name)
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, bg)
        draw.polygon([(x0, y1), (x0 + w * 0.5, y1 - h * 0.08), (x0 + w, y1)], fill=tuple(max(0, c - 30) for c in bg))
        noise_tile(x0, y0, x1, y1, 5, seed)
        f1 = font(TITLE, int(h * 0.22))
        f2 = font(BODY, int(h * 0.09))
        centered_text(x0 + w / 2, y0 + h * 0.36, kanji, f1, accent, stroke_width=4, stroke_fill=(20, 10, 10))
        centered_text(x0 + w / 2, y0 + h * 0.6, romaji, f2, (255, 250, 240))

    banner('banner_shark', '\u30b5\u30e1', 'SHARKS', (230, 90, 55), (255, 224, 90), 31)
    banner('banner_ray', '\u30a8\u30a4', 'RAYS', (255, 190, 40), (230, 60, 60), 37)
    banner('banner_jelly', '\u30af\u30e9\u30b2', 'JELLYFISH', (230, 90, 55), (255, 224, 90), 43)
    banner('banner_tank', '\u5927\u6c34\u69fd', 'GREAT TANK', (255, 190, 40), (230, 60, 60), 49)
    plaque('great_tank', '\u5927\u6c34\u69fd', 'THE GREAT TANK', (120, 240, 225), 11)
    plaque('jellyfish', '\u30af\u30e9\u30b2', 'JELLYFISH', (230, 150, 235), 17)
    plaque('feeding_time', '\u3048\u3055\u306e\u6642\u9593', 'FEEDING 14:00', (255, 205, 110), 23)

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUTPUT, quality=92, method=6)
    print(f'ATLAS {OUTPUT.name} {OUTPUT.stat().st_size // 1024}KB', file=sys.stderr)


if __name__ == '__main__':
    main()
