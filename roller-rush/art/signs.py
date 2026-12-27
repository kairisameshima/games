"""Graphics atlas for shop signage, menu boards, interior stock and the Venice mural.

Run with the Pillow/numpy env: /tmp/rr-art/py/bin/python art/signs.py
`RECTS` (pixel boxes in a 2048x2048 canvas) is also imported by shops.py for UV lookup,
so this module must stay import-safe without Pillow/numpy at module load time.
"""
import math
import random
import sys
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'signs_c.webp'
FONTS = Path('/tmp/rr-art/fonts')
SIZE = 2048

# Named regions in the atlas, pixel (x0, y0, x1, y1), origin top-left.
RECTS = {
    'surf_back':      (0, 0, 1024, 576),
    'taco_back':       (1024, 0, 2048, 576),
    'arcade_back':     (0, 576, 1536, 1024),
    'cream_back':      (1536, 576, 2048, 1024),
    'mural':           (0, 1024, 1024, 1792),
    'taco_menu':       (1024, 1024, 1536, 1536),
    'kiosk_display':   (1536, 1024, 2048, 1536),
    'ghost_ad':        (1024, 1536, 1536, 1792),
    'hotel_deco':      (1536, 1536, 2048, 1792),
    'surf_ext_sign':   (0, 1792, 512, 2048),
    'open_sign':       (512, 1792, 768, 2048),
    'poster_surf':     (768, 1792, 1024, 1984),
    'poster_taco':     (1024, 1792, 1280, 1984),
    'poster_arcade':   (1280, 1792, 1536, 1984),
    'poster_cream':    (1536, 1792, 1792, 1984),
    'poster_hotel':    (1792, 1792, 2048, 1984),
}


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE, 1 - y1 / SIZE, x1 / SIZE, 1 - y0 / SIZE


def main() -> None:
    from PIL import Image, ImageDraw, ImageFilter, ImageFont
    import numpy as np

    canvas = Image.new('RGB', (SIZE, SIZE), (30, 30, 34))
    draw = ImageDraw.Draw(canvas)

    def font(path: str, size: int):
        return ImageFont.truetype(str(FONTS / path), size)

    DISPLAY = 'Bungee-Regular.ttf'
    BODY = 'Poppins-ExtraBold.ttf'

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

    def surfboard(cx, cy, length, width, tint, stripe):
        """A pointed-oval surfboard silhouette, nose up, with a stripe and a stringer line."""
        pts = []
        steps = 24
        for i in range(steps + 1):
            t = i / steps
            y = cy - length / 2 + t * length
            # Width profile: pointed nose, round-pin tail.
            w = width * (0.22 + 0.78 * math.sin(math.pi * (0.12 + 0.76 * t)) ** 0.7)
            if t < 0.08:
                w *= t / 0.08
            pts.append((cx - w / 2, y))
        for i in range(steps, -1, -1):
            t = i / steps
            y = cy - length / 2 + t * length
            w = width * (0.22 + 0.78 * math.sin(math.pi * (0.12 + 0.76 * t)) ** 0.7)
            if t < 0.08:
                w *= t / 0.08
            pts.append((cx + w / 2, y))
        draw.polygon(pts, fill=tint)
        draw.line([(cx, cy - length / 2 + 2), (cx, cy + length / 2 - 2)], fill=tuple(min(255, c + 30) for c in tint), width=3)
        sy = cy - length * 0.08
        draw.rounded_rectangle((cx - width * 0.32, sy - length * 0.1, cx + width * 0.32, sy + length * 0.1), radius=6, fill=stripe)

    def surf_back():
        x0, y0, x1, y1 = box('surf_back')
        rect(x0, y0, x1, y1, (176, 150, 112))
        plank_w = (x1 - x0) // 10
        for i in range(10):
            shade = 8 if i % 2 else 0
            rect(x0 + i * plank_w, y0, x0 + (i + 1) * plank_w, y1, (176 - shade, 150 - shade, 112 - shade))
            draw.line([(x0 + i * plank_w, y0), (x0 + i * plank_w, y1)], fill=(120, 98, 70), width=3)
        noise_tile(x0, y0, x1, y1, 5, 1)
        shelf_h = 26
        shelf_ys = [y0 + 150, y0 + 300, y0 + 440]
        for sy in shelf_ys:
            rect(x0 + 20, sy, x1 - 20, sy + shelf_h, (90, 64, 44))
            rect(x0 + 20, sy + shelf_h, x0 + 34, y1, (70, 48, 32))
            rect(x1 - 34, sy + shelf_h, x1 - 20, y1, (70, 48, 32))
        colors = [((250, 120, 90), (255, 220, 120)), ((40, 190, 190), (255, 255, 255)),
                  ((250, 90, 130), (255, 230, 150)), ((255, 200, 60), (40, 60, 90)), ((90, 150, 230), (255, 255, 255))]
        for i in range(5):
            cx = x0 + 110 + i * 170
            tint, stripe = colors[i % len(colors)]
            surfboard(cx, y0 + 115, 260, 62, tint, stripe)
        rng = random.Random(7)
        for i in range(8):
            bx = x0 + 60 + i * 110
            w, h = rng.randint(70, 95), rng.randint(46, 60)
            bc = rng.choice([(230, 210, 170), (210, 160, 110), (235, 235, 235)])
            rect(bx, shelf_ys[1] - h, bx + w, shelf_ys[1], bc, radius=4)
            draw.rectangle((bx, shelf_ys[1] - h, bx + w, shelf_ys[1] - h + 14), fill=(60, 110, 120))
        for i in range(6):
            bx = x0 + 40 + i * 155
            w, h = 120, 150
            bc = rng.choice([(70, 130, 140), (200, 90, 70), (230, 200, 90), (90, 90, 150)])
            draw.rounded_rectangle((bx, shelf_ys[2] - h, bx + w, shelf_ys[2]), radius=10, fill=bc)
            draw.rounded_rectangle((bx + 10, shelf_ys[2] - h + 14, bx + w - 10, shelf_ys[2] - h + 48), radius=6, fill=(255, 255, 255, 255))
        rect(x0, y1 - 10, x1, y1, (60, 44, 30))

    def taco_back():
        x0, y0, x1, y1 = box('taco_back')
        rect(x0, y0, x1, y1, (236, 214, 178))
        tile = 48
        for ty in range(y0, y0 + 360, tile):
            for tx in range(x0, x1, tile):
                shade = 10 if ((tx // tile) + (ty // tile)) % 2 == 0 else -6
                rect(tx, ty, tx + tile - 3, ty + tile - 3, (210 + shade, 150 + shade, 110 + shade))
        rect(x0, y0 + 360, x1, y1, (178, 128, 96))
        noise_tile(x0, y0 + 360, x1, y1, 6, 2)
        rng = random.Random(11)
        pepper_colors = [(220, 60, 50), (240, 160, 30), (90, 160, 60)]
        for i in range(10):
            px = x0 + 60 + i * ((x1 - x0 - 120) / 9)
            py = y0 + 60 + 24 * math.sin(i * 1.3)
            draw.line([(px, py), (px + 18, py + 60)], fill=(120, 90, 60), width=4)
            c = pepper_colors[i % 3]
            draw.ellipse((px - 2, py + 50, px + 38, py + 108), fill=c)
        counter_y = y0 + 420
        rect(x0 + 24, counter_y, x1 - 24, counter_y + 100, (250, 250, 248), radius=10)
        for i, c in enumerate([(230, 230, 60), (230, 120, 60), (120, 200, 90), (90, 150, 220)]):
            jx = x0 + 70 + i * 220
            draw.rounded_rectangle((jx, counter_y + 14, jx + 60, counter_y + 86), radius=10, fill=c)
            draw.rectangle((jx + 20, counter_y, jx + 40, counter_y + 20), fill=(200, 200, 200))

    def arcade_back():
        x0, y0, x1, y1 = box('arcade_back')
        rect(x0, y0, x1, y1, (18, 16, 30))
        for i in range(0, (x1 - x0), 24):
            draw.line([(x0 + i, y0), (x0 + i, y1)], fill=(26, 22, 40), width=2)
        names = ['STAR BLASTER', 'MOON RALLY', 'DEEP DIVE', 'TURBO FIST', 'SKY DUEL']
        glows = [(90, 220, 255), (255, 120, 220), (120, 255, 150), (255, 210, 60), (255, 90, 90)]
        n = len(names)
        cab_w = (x1 - x0) / n
        f = font(DISPLAY, 30)
        for i in range(n):
            cx0 = x0 + i * cab_w + 10
            cx1 = x0 + (i + 1) * cab_w - 10
            cab_top = y0 + 30
            body = (46, 42, 70) if i % 2 == 0 else (40, 46, 72)
            draw.rounded_rectangle((cx0, cab_top, cx1, y1), radius=14, fill=body)
            draw.rounded_rectangle((cx0 + 10, cab_top + 10, cx1 - 10, cab_top + 70), radius=8, fill=glows[i])
            mid = (cx0 + cx1) / 2
            centered_text(mid, cab_top + 40, names[i], f, (15, 12, 25))
            screen_top = cab_top + 95
            screen_bot = y1 - 70
            draw.rounded_rectangle((cx0 + 16, screen_top, cx1 - 16, screen_bot), radius=6, fill=(8, 8, 12))
            draw.rectangle((cx0 + 22, screen_bot + 14, cx1 - 22, screen_bot + 34), fill=(70, 66, 90))
            for k in range(3):
                bx = cx0 + 24 + k * 30
                draw.ellipse((bx, screen_bot + 44, bx + 20, screen_bot + 64), fill=(200, 40, 60))

    def cream_back():
        x0, y0, x1, y1 = box('cream_back')
        rect(x0, y0, x1, y1, (250, 236, 222))
        case_top = y0 + 220
        rect(x0 + 10, case_top, x1 - 10, y1 - 10, (210, 225, 232), radius=14)
        rect(x0 + 10, case_top, x1 - 10, case_top + 18, (150, 190, 200))
        tubs = [(255, 210, 220), (255, 236, 180), (210, 180, 140), (240, 230, 225), (200, 230, 200), (230, 200, 230)]
        n = len(tubs)
        tw = (x1 - x0 - 20) / n
        for i, c in enumerate(tubs):
            tx0 = x0 + 10 + i * tw + 4
            tx1 = x0 + 10 + (i + 1) * tw - 4
            draw.ellipse((tx0, case_top + 30, tx1, case_top + 70), fill=c)
            rect(tx0, case_top + 50, tx1, y1 - 20, tuple(max(0, v - 18) for v in c))
            draw.ellipse((tx0, case_top + 30, tx1, case_top + 60), fill=c)
        f = font(DISPLAY, 46)
        centered_text((x0 + x1) / 2, y0 + 70, 'FLAVORS', f, (235, 110, 140), stroke_width=4, stroke_fill=(255, 255, 255))
        rng = random.Random(3)
        for _ in range(40):
            sx, sy = rng.uniform(x0 + 20, x1 - 20), rng.uniform(y0 + 110, case_top - 10)
            draw.ellipse((sx, sy, sx + 5, sy + 5), fill=rng.choice([(255, 120, 150), (120, 200, 255), (255, 210, 90)]))

    def mural():
        x0, y0, x1, y1 = box('mural')
        w, h = x1 - x0, y1 - y0
        top = Image.new('RGB', (w, h))
        td = ImageDraw.Draw(top)
        for row in range(h):
            t = row / h
            c = tuple(int(a + (b - a) * t) for a, b in zip((255, 150, 120), (120, 80, 170)))
            td.line([(0, row), (w, row)], fill=c)
        cx, cy, r = w * 0.5, h * 0.42, h * 0.22
        for i in range(14):
            rr = r * (1 + i * 0.09)
            a0 = i * (2 * math.pi / 14)
            a1 = a0 + math.pi / 14
            td.pieslice((cx - rr, cy - rr, cx + rr, cy + rr), math.degrees(a0), math.degrees(a1),
                        fill=(255, 150 + (i % 2) * 40, 90))
        td.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(255, 225, 140))
        waterline = h * 0.62
        td.rectangle((0, waterline, w, h), fill=(40, 60, 110))
        for i in range(6):
            yy = waterline + 14 + i * 20
            amp = 10 + i * 2
            pts = [(xx, yy + amp * math.sin(xx / 46 + i)) for xx in range(0, w + 20, 10)]
            td.line(pts, fill=(80 + i * 12, 150 + i * 8, 200), width=5)
        for px, s in [(w * 0.1, 1.0), (w * 0.86, 0.8), (w * 0.95, 0.5)]:
            trunk_h = h * 0.3 * s
            bx = px
            by = waterline
            for seg in range(10):
                t = seg / 10
                sway = math.sin(t * 2.2) * 14 * s
                td.line([(bx + sway * t, by - trunk_h * t), (bx + sway * (t + 0.1), by - trunk_h * (t + 0.1))],
                        fill=(70, 45, 40), width=int(10 * s * (1 - 0.5 * t)))
            tipx, tipy = bx + sway, by - trunk_h
            for k in range(7):
                ang = k * (2 * math.pi / 7) + 0.3
                lx = tipx + math.cos(ang) * 60 * s
                ly = tipy + math.sin(ang) * 36 * s - 20 * s
                td.line([(tipx, tipy), (lx, ly)], fill=(40, 120, 70), width=int(14 * s))
        skx = w * 0.62
        sky = waterline - 2
        td.ellipse((skx - 10, sky - 54, skx + 10, sky - 34), fill=(30, 20, 25))
        td.line([(skx, sky - 34), (skx, sky)], fill=(30, 20, 25), width=8)
        td.line([(skx - 24, sky - 16), (skx + 2, sky - 26)], fill=(30, 20, 25), width=7)
        td.line([(skx + 24, sky - 10), (skx - 2, sky - 22)], fill=(30, 20, 25), width=7)
        f = font(DISPLAY, int(h * 0.1))
        tdctx = ImageDraw.Draw(top)
        tdctx.text((w * 0.5, h * 0.86), 'VENICE', font=f, fill=(255, 250, 235), anchor='mm',
                   stroke_width=int(h * 0.012), stroke_fill=(210, 70, 90))
        top = top.filter(ImageFilter.GaussianBlur(0.6))
        arr = np.asarray(top, dtype=np.float32)
        rng = np.random.default_rng(42)
        grain = rng.normal(0, 4.0, arr.shape[:2] + (1,))
        arr = np.clip(arr + grain, 0, 255).astype(np.uint8)
        canvas.paste(Image.fromarray(arr), (x0, y0))

    def taco_menu():
        x0, y0, x1, y1 = box('taco_menu')
        rect(x0, y0, x1, y1, (40, 30, 26))
        rect(x0 + 14, y0 + 14, x1 - 14, y1 - 14, (54, 40, 34))
        f1 = font(DISPLAY, 54)
        f2 = font(BODY, 30)
        centered_text((x0 + x1) / 2, y0 + 70, 'SUNRISE', f1, (255, 210, 90))
        centered_text((x0 + x1) / 2, y0 + 128, 'TACOS & JUICE', f2, (255, 230, 190))
        draw.line([(x0 + 40, y0 + 168), (x1 - 40, y0 + 168)], fill=(255, 210, 90), width=3)
        items = [('TACOS', '3 / $7'), ('BURRITO', '$8'), ('QUESADILLA', '$6'), ('AGUA FRESCA', '$4'), ('PALETA', '$3')]
        fy = font(BODY, 32)
        for i, (name, price) in enumerate(items):
            yy = y0 + 210 + i * 54
            draw.text((x0 + 36, yy), name, font=fy, fill=(255, 245, 230), anchor='lm')
            draw.text((x1 - 36, yy), price, font=fy, fill=(120, 230, 160), anchor='rm')
        cx, cy = (x0 + x1) / 2, y1 - 70
        draw.ellipse((cx - 44, cy - 20, cx + 44, cy + 24), fill=(230, 200, 120))
        draw.pieslice((cx - 44, cy - 50, cx + 44, cy + 18), 180, 360, fill=(235, 150, 120))

    def kiosk_display():
        x0, y0, x1, y1 = box('kiosk_display')
        rect(x0, y0, x1, y1, (235, 225, 210))
        for hx in range(x0 + 40, x1 - 20, 48):
            for hy in range(y0 + 40, y0 + 260, 60):
                draw.ellipse((hx, hy, hx + 8, hy + 8), fill=(190, 180, 164))
        colors = [(40, 40, 46), (120, 70, 50), (210, 60, 90), (40, 110, 150), (230, 160, 40)]
        for i, c in enumerate(colors):
            cx = x0 + 70 + i * 90
            cy = y0 + 140
            draw.rounded_rectangle((cx - 34, cy - 14, cx + 34, cy + 14), radius=12, fill=c)
            draw.ellipse((cx - 34, cy - 22, cx + 2, cy + 14), fill=c)
            draw.ellipse((cx + 2, cy - 22, cx + 38, cy + 14), fill=c)
            draw.line([(cx - 2, cy - 4), (cx + 2, cy - 4)], fill=(230, 230, 230), width=3)
        shelf_y = y0 + 300
        rect(x0 + 16, shelf_y, x1 - 16, shelf_y + 20, (150, 110, 70))
        hat_colors = [(220, 200, 160), (200, 80, 70), (90, 120, 150), (230, 230, 220)]
        for i, c in enumerate(hat_colors):
            cx = x0 + 90 + i * 110
            cy = shelf_y - 10
            draw.ellipse((cx - 56, cy - 10, cx + 56, cy + 16), fill=tuple(max(0, v - 30) for v in c))
            draw.ellipse((cx - 32, cy - 44, cx + 32, cy + 6), fill=c)
        f = font(DISPLAY, 36)
        centered_text((x0 + x1) / 2, y1 - 40, 'SUN & SHADE', f, (60, 50, 40))

    def ghost_ad():
        x0, y0, x1, y1 = box('ghost_ad')
        rect(x0, y0, x1, y1, (176, 160, 140))
        noise_tile(x0, y0, x1, y1, 10, 5)
        f1 = font(DISPLAY, 56)
        f2 = font(BODY, 30)
        fade = (150, 128, 108)
        centered_text((x0 + x1) / 2, y0 + 90, 'ICE COLD', f1, fade)
        centered_text((x0 + x1) / 2, y0 + 150, 'DRINKS', f1, fade)
        centered_text((x0 + x1) / 2, y0 + 210, '* since 1962 *', f2, fade)
        arr = np.asarray(canvas.crop((x0, y0, x1, y1))).astype(np.float32)
        rng = np.random.default_rng(9)
        streaks = (rng.random((y1 - y0, x1 - x0)) > 0.985).astype(np.float32)[:, :, None] * 40
        arr = np.clip(arr - streaks, 0, 255).astype(np.uint8)
        canvas.paste(Image.fromarray(arr), (x0, y0))

    def hotel_deco():
        x0, y0, x1, y1 = box('hotel_deco')
        rect(x0, y0, x1, y1, (255, 225, 190))
        for i in range(4):
            sx = x0 + i * (x1 - x0) / 4
            draw.rectangle((sx, y0, sx + (x1 - x0) / 4 - 8, y1), fill=(255, 225, 190) if i % 2 == 0 else (235, 110, 110))
        f = font(DISPLAY, 34)
        centered_text((x0 + x1) / 2, y1 - 30, 'OCEANVIEW ROOMS', f, (60, 40, 70))

    def surf_ext_sign():
        x0, y0, x1, y1 = box('surf_ext_sign')
        rect(x0, y0, x1, y1, (210, 170, 120))
        noise_tile(x0, y0, x1, y1, 8, 13)
        f1 = font(DISPLAY, 46)
        f2 = font(BODY, 26)
        centered_text((x0 + x1) / 2, y0 + 70, 'BOARD RENTALS', f1, (40, 70, 70))
        centered_text((x0 + x1) / 2, y0 + 130, '\u2022 REPAIRS \u2022 WAX \u2022 WETSUITS \u2022', f2, (60, 44, 34))
        draw.rectangle((x0 + 20, y0 + 20, x1 - 20, y1 - 20), outline=(40, 70, 70), width=6)

    def open_sign():
        x0, y0, x1, y1 = box('open_sign')
        rect(x0, y0, x1, y1, (0, 0, 0, 0))
        draw.rounded_rectangle((x0 + 20, y0 + 50, x1 - 20, y1 - 20), radius=10, fill=(230, 60, 60))
        f = font(DISPLAY, 46)
        centered_text((x0 + x1) / 2, (y0 + y1) / 2 + 20, 'OPEN', f, (255, 255, 255))
        draw.line([((x0 + x1) / 2, y0 + 6), ((x0 + x1) / 2, y0 + 50)], fill=(80, 60, 40), width=4)

    def poster_surf():
        x0, y0, x1, y1 = box('poster_surf')
        rect(x0, y0, x1, y1, (120, 150, 130))
        noise_tile(x0, y0, x1, y1, 6, 21)
        draw.rectangle((x0 + 10, y0 + 10, x1 - 10, y1 - 10), fill=(235, 220, 190))
        f1, f2 = font(DISPLAY, 26), font(BODY, 16)
        centered_text((x0 + x1) / 2, y0 + 45, 'SUMMER', f1, (235, 100, 80))
        centered_text((x0 + x1) / 2, y0 + 75, 'SURF JAM', f1, (30, 130, 130))
        centered_text((x0 + x1) / 2, y0 + 102, 'SAT 9AM \u2022 PIER', f2, (60, 50, 40))
        cx = (x0 + x1) / 2
        for i, c in enumerate([(235, 100, 80), (30, 130, 130), (250, 190, 60)]):
            draw.ellipse((cx - 55 + i * 55, y1 - 55, cx - 15 + i * 55, y1 - 20), fill=c)
        draw.rectangle((x0 + 10, y0 + 10, x1 - 10, y1 - 10), outline=(80, 60, 40), width=3)

    def poster_taco():
        x0, y0, x1, y1 = box('poster_taco')
        rect(x0, y0, x1, y1, (210, 70, 70))
        f1, f2 = font(DISPLAY, 30), font(BODY, 16)
        centered_text((x0 + x1) / 2, y0 + 55, 'FIESTA', f1, (255, 225, 90), stroke_width=3, stroke_fill=(90, 20, 20))
        centered_text((x0 + x1) / 2, y0 + 95, 'FRESH SALSA DAILY', f2, (255, 245, 230))
        cx = (x0 + x1) / 2
        for i, c in enumerate([(230, 60, 50), (90, 160, 60), (240, 170, 30)]):
            draw.ellipse((cx - 50 + i * 50, y1 - 50, cx - 14 + i * 50, y1 - 18), fill=c)
        draw.rectangle((x0 + 8, y0 + 8, x1 - 8, y1 - 8), outline=(255, 225, 90), width=4)

    def poster_arcade():
        x0, y0, x1, y1 = box('poster_arcade')
        rect(x0, y0, x1, y1, (18, 16, 32))
        f1, f2 = font(DISPLAY, 26), font(BODY, 16)
        centered_text((x0 + x1) / 2, y0 + 45, 'HIGH', f1, (90, 220, 255))
        centered_text((x0 + x1) / 2, y0 + 78, 'SCORE', f1, (255, 90, 220))
        cx = (x0 + x1) / 2
        names = ['AAA', 'BMX', 'ZZZ']
        fy = font(BODY, 15)
        for i, n in enumerate(names):
            draw.text((cx - 60, y0 + 110 + i * 20), n, font=fy, fill=(120, 255, 170), anchor='lm')
            draw.text((cx + 60, y0 + 110 + i * 20), str(9990 - i * 1200), font=fy, fill=(255, 230, 120), anchor='rm')
        draw.rectangle((x0 + 8, y0 + 8, x1 - 8, y1 - 8), outline=(90, 220, 255), width=3)

    def poster_cream():
        x0, y0, x1, y1 = box('poster_cream')
        rect(x0, y0, x1, y1, (255, 235, 240))
        f1, f2 = font(DISPLAY, 24), font(BODY, 15)
        centered_text((x0 + x1) / 2, y0 + 45, 'HAPPY HOUR', f1, (235, 110, 140))
        centered_text((x0 + x1) / 2, y0 + 75, 'SUNDAES $4', f2, (90, 70, 60))
        cx = (x0 + x1) / 2
        for i, c in enumerate([(255, 210, 220), (210, 230, 200), (255, 236, 180)]):
            draw.ellipse((cx - 55 + i * 55, y1 - 60, cx - 15 + i * 55, y1 - 20), fill=c)
            draw.polygon([(cx - 35 + i * 55, y1 - 20), (cx - 15 + i * 55, y1 - 20), (cx - 25 + i * 55, y1)], fill=(220, 185, 140))
        draw.rectangle((x0 + 8, y0 + 8, x1 - 8, y1 - 8), outline=(235, 110, 140), width=3)

    def poster_hotel():
        x0, y0, x1, y1 = box('poster_hotel')
        w, h = x1 - x0, y1 - y0
        for row in range(h):
            t = row / h
            c = tuple(int(a + (b - a) * t) for a, b in zip((255, 170, 140), (150, 100, 180)))
            draw.line([(x0, y0 + row), (x1, y0 + row)], fill=c)
        cx, cy, r = x0 + w * 0.5, y0 + h * 0.4, h * 0.3
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(255, 225, 150))
        draw.rectangle((x0, y0 + h * 0.68, x1, y1), fill=(30, 60, 110))
        f1, f2 = font(DISPLAY, 30), font(BODY, 16)
        centered_text(cx, y0 + h * 0.8, 'VENICE BEACH', f1, (255, 250, 235), stroke_width=3, stroke_fill=(200, 70, 90))
        centered_text(cx, y1 - 22, 'GREETINGS FROM', f2, (255, 235, 210))
        draw.rectangle((x0 + 10, y0 + 10, x1 - 10, y1 - 10), outline=(255, 250, 235), width=4)

    for fn in (surf_back, taco_back, arcade_back, cream_back, mural, taco_menu, kiosk_display, ghost_ad,
               hotel_deco, surf_ext_sign, open_sign, poster_surf, poster_taco, poster_arcade, poster_cream,
               poster_hotel):
        fn()

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUTPUT, quality=92, method=6)
    print(f'ATLAS {OUTPUT.name} {OUTPUT.stat().st_size // 1024}KB', file=sys.stderr)


if __name__ == '__main__':
    main()
