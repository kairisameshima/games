import math
import random
import sys
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'gadgets_school_signs_c.webp'
FONTS = Path('/tmp/rr-art/fonts')
SIZE_W, SIZE_H = 2048, 3072

# Named regions in the atlas, pixel (x0, y0, x1, y1), origin top-left.
RECTS = {
    'drum_skin':         (0, 0, 640, 640),
    'daruma_face':       (640, 0, 1152, 640),
    'vault_digits':      (1152, 0, 1952, 160),
    'crawl_sign':        (1152, 160, 1792, 544),
    'board_chalk':       (0, 640, 1152, 1536),
    'gate_a_sign':       (1152, 640, 1792, 1024),
    'bunkasai_banner':   (0, 1536, 1024, 1728),
    'gate_wide_banner':  (0, 1728, 1536, 1984),
    'start_sign':        (1536, 1728, 2048, 1984),
    'oni_demon':         (0, 1984, 980, 3072),
    'daruma_belly':      (980, 1984, 1380, 2384),
}


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE_W, 1 - y1 / SIZE_H, x1 / SIZE_W, 1 - y0 / SIZE_H


def uv_digit(i: int) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for digit `i` (1..5) inside the `vault_digits` strip."""
    x0, y0, x1, y1 = RECTS['vault_digits']
    cw = (x1 - x0) // 5
    cx0 = x0 + (i - 1) * cw
    return cx0 / SIZE_W, 1 - y1 / SIZE_H, (cx0 + cw) / SIZE_W, 1 - y0 / SIZE_H


def main() -> None:
    from PIL import Image, ImageDraw, ImageFont

    canvas = Image.new('RGB', (SIZE_W, SIZE_H), (40, 40, 40))
    draw = ImageDraw.Draw(canvas)

    def font(path: str, size: int):
        return ImageFont.truetype(str(FONTS / path), size)

    DISPLAY = 'DelaGothicOne-Regular.ttf'
    HAND = 'YuseiMagic-Regular.ttf'
    ROUND = 'PottaOne-Regular.ttf'

    def box(name: str) -> tuple[int, int, int, int]:
        return RECTS[name]

    def rect(x0, y0, x1, y1, fill, radius=0):
        if radius:
            draw.rounded_rectangle((x0, y0, x1, y1), radius=radius, fill=fill)
        else:
            draw.rectangle((x0, y0, x1, y1), fill=fill)

    def centered_text(cx, cy, text, f, fill, anchor='mm', stroke_width=0, stroke_fill=None):
        draw.text((cx, cy), text, font=f, fill=fill, anchor=anchor, stroke_width=stroke_width, stroke_fill=stroke_fill)

    def tape_mark(cx, cy, length, angle_deg, tint=(214, 206, 176, 160)):
        """A translucent strip of packing tape, for the handmade cardboard look."""
        overlay = Image.new('RGBA', canvas.size, (0, 0, 0, 0))
        od = ImageDraw.Draw(overlay)
        half = length / 2
        a = math.radians(angle_deg)
        dx, dy = math.cos(a) * half, math.sin(a) * half
        nx, ny = -dy / half * 16, dx / half * 16
        od.polygon([(cx - dx + nx, cy - dy + ny), (cx + dx + nx, cy + dy + ny),
                    (cx + dx - nx, cy + dy - ny), (cx - dx - nx, cy - dy - ny)], fill=tint)
        canvas.paste(Image.alpha_composite(canvas.convert('RGBA'), overlay).convert('RGB'), (0, 0))

    def wavy_border(x0, y0, x1, y1, color, width=6, wobble=5, step=26):
        """A hand-drawn, slightly wobbly rectangle outline."""
        rng = random.Random(int(x0 + y0))

        def wobble_line(a, b):
            ax, ay = a
            bx, by = b
            length = math.hypot(bx - ax, by - ay)
            n = max(2, int(length / step))
            pts = []
            for i in range(n + 1):
                t = i / n
                px = ax + (bx - ax) * t + rng.uniform(-wobble, wobble)
                py = ay + (by - ay) * t + rng.uniform(-wobble, wobble)
                pts.append((px, py))
            draw.line(pts, fill=color, width=width, joint='curve')

        wobble_line((x0, y0), (x1, y0))
        wobble_line((x1, y0), (x1, y1))
        wobble_line((x1, y1), (x0, y1))
        wobble_line((x0, y1), (x0, y0))

    # ------------------------------------------------------------ drum_skin

    def comma_poly(cx, cy, R, angle_deg, turn_deg=190, head_w_frac=0.5, tail_w_frac=0.03, steps=28, shrink=0.62):
        """One lobe of a mitsu-tomoe: a tapering blade spiralling inward from the rim."""
        a0 = math.radians(angle_deg)
        pos = [cx + math.cos(a0) * R, cy + math.sin(a0) * R]
        heading = a0 + math.pi / 2
        step_len = R / steps
        pts, dirs = [], []
        for i in range(steps + 1):
            t = i / steps
            pts.append(tuple(pos))
            dirs.append(heading)
            heading += math.radians(turn_deg) / steps * (0.3 + 1.8 * t)
            pos = [pos[0] + math.cos(heading) * step_len * (1 - 0.62 * t),
                   pos[1] + math.sin(heading) * step_len * (1 - 0.62 * t)]
        left, right = [], []
        for i, (p, h) in enumerate(zip(pts, dirs)):
            t = i / steps
            w = R * (head_w_frac * (1 - t) ** 1.5 + tail_w_frac * t)
            perp = (-math.sin(h), math.cos(h))
            left.append((p[0] + perp[0] * w, p[1] + perp[1] * w))
            right.append((p[0] - perp[0] * w, p[1] - perp[1] * w))
        return left + right[::-1]

    def drum_skin():
        x0, y0, x1, y1 = box('drum_skin')
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        hide = (221, 196, 150)
        rect(x0, y0, x1, y1, hide)
        rng = random.Random(4)
        for _ in range(500):
            px, py = rng.uniform(x0, x1), rng.uniform(y0, y1)
            shade = rng.randint(-10, 10)
            draw.point((px, py), fill=tuple(max(0, min(255, c + shade)) for c in hide))
        draw.ellipse((cx - 295, cy - 295, cx + 295, cy + 295), outline=(104, 76, 44), width=8)
        draw.ellipse((cx - 260, cy - 260, cx + 260, cy + 260), outline=(104, 76, 44), width=3)
        R = 175
        for k in range(3):
            poly = comma_poly(cx, cy, R, 90 + k * 120)
            draw.polygon(poly, fill=(168, 36, 30), outline=(58, 18, 14), width=4)
        draw.ellipse((cx - 9, cy - 9, cx + 9, cy + 9), fill=(58, 18, 14))
        for i in range(18):
            a = i * (2 * math.pi / 18)
            sx, sy = cx + math.cos(a) * 278, cy + math.sin(a) * 278
            draw.ellipse((sx - 6, sy - 6, sx + 6, sy + 6), fill=(70, 50, 30))

    # ---------------------------------------------------------- daruma_face

    def daruma_face():
        x0, y0, x1, y1 = box('daruma_face')
        w, h = x1 - x0, y1 - y0
        cx, _cy = x0 + w / 2, y0 + h / 2
        red = (190, 52, 40)
        rect(x0, y0, x1, y1, red)
        # white bushy beard filling the lower half, two tufted eyebrow puffs up top
        beard_top = y0 + h * 0.56
        draw.ellipse((x0 + w * 0.08, beard_top, x1 - w * 0.08, y1 - h * 0.02), fill=(248, 244, 232))
        for i in range(9):
            t = i / 8
            bx = x0 + w * (0.14 + 0.72 * t)
            by = beard_top + h * 0.02 * math.sin(t * math.pi * 3)
            r = w * 0.065
            draw.ellipse((bx - r, by - r * 1.3, bx + r, by + r * 1.3), fill=(248, 244, 232))
        for side in (-1, 1):
            bx = cx + side * w * 0.3
            draw.ellipse((bx - w * 0.14, y0 + h * 0.16, bx + w * 0.14, y0 + h * 0.3), fill=(248, 244, 232))
            draw.ellipse((bx - w * 0.1, y0 + h * 0.1, bx + w * 0.1, y0 + h * 0.22), fill=(248, 244, 232))
        # thick black brows sweeping down and in, like a scowl
        for side in (-1, 1):
            bx = cx + side * w * 0.26
            draw.line([(bx - side * w * 0.2, y0 + h * 0.2), (bx + side * w * 0.02, y0 + h * 0.3),
                       (bx - side * w * 0.05, y0 + h * 0.37)], fill=(20, 16, 14), width=int(w * 0.075), joint='curve')
        # white almond eyes with black pupils
        for side in (-1, 1):
            ex = cx + side * w * 0.2
            ey = y0 + h * 0.42
            draw.ellipse((ex - w * 0.1, ey - h * 0.06, ex + w * 0.1, ey + h * 0.06), fill=(250, 248, 240))
            draw.ellipse((ex - w * 0.035, ey - h * 0.035, ex + w * 0.035, ey + h * 0.035), fill=(15, 12, 10))
        # red cheeks (a touch darker than the body, for shape) and a round rosy nose
        for side in (-1, 1):
            draw.ellipse((cx + side * w * 0.3 - w * 0.07, y0 + h * 0.5, cx + side * w * 0.3 + w * 0.07, y0 + h * 0.58),
                         fill=(214, 96, 80))
        draw.ellipse((cx - w * 0.045, y0 + h * 0.46, cx + w * 0.045, y0 + h * 0.54), fill=(214, 96, 80))
        # small gold fortune character on the forehead
        f = font(DISPLAY, int(w * 0.16))
        centered_text(cx, y0 + h * 0.08, '福', f, (240, 200, 90), stroke_width=3, stroke_fill=(120, 30, 20))

    # --------------------------------------------------------- vault_digits

    def vault_digits():
        x0, y0, x1, y1 = box('vault_digits')
        cw = (x1 - x0) // 5
        f = font(ROUND, int(cw * 0.62))
        for i in range(1, 6):
            cx0 = x0 + (i - 1) * cw
            plate = (235, 223, 196)
            rect(cx0 + 10, y0 + 8, cx0 + cw - 10, y1 - 8, plate, radius=14)
            draw.rounded_rectangle((cx0 + 10, y0 + 8, cx0 + cw - 10, y1 - 8), radius=14, outline=(90, 68, 44), width=4)
            centered_text(cx0 + cw / 2, (y0 + y1) / 2 + 4, str(i), f, (40, 30, 22))

    # ---------------------------------------------------------- crawl_sign

    def crawl_sign():
        x0, y0, x1, y1 = box('crawl_sign')
        w, h = x1 - x0, y1 - y0
        board = (238, 226, 198)
        rect(x0, y0, x1, y1, board)
        rng = random.Random(9)
        for _ in range(80):
            sx, sy = rng.uniform(x0, x1), rng.uniform(y0, y1)
            shade = rng.randint(-8, 8)
            draw.ellipse((sx, sy, sx + 2, sy + 2), fill=tuple(max(0, min(255, c + shade)) for c in board))
        wavy_border(x0 + 14, y0 + 14, x1 - 14, y1 - 14, (70, 54, 38), width=7)
        f = font(HAND, int(h * 0.24))
        centered_text(x0 + w * 0.46, y0 + h * 0.36, 'しゃがめ！', f, (30, 24, 20), stroke_width=4, stroke_fill=(230, 60, 50))
        # a small crouching stick-figure doodle
        sx, sy = x0 + w * 0.82, y0 + h * 0.66
        s = h * 0.26
        draw.ellipse((sx - s * 0.22, sy - s * 0.7, sx + s * 0.22, sy - s * 0.26), outline=(30, 24, 20), width=5)
        draw.line([(sx, sy - s * 0.26), (sx - s * 0.3, sy + s * 0.1), (sx - s * 0.1, sy + s * 0.34)],
                   fill=(30, 24, 20), width=6, joint='curve')
        draw.line([(sx, sy - s * 0.26), (sx + s * 0.32, sy - s * 0.02)], fill=(30, 24, 20), width=6)
        draw.line([(sx - s * 0.1, sy + s * 0.34), (sx + s * 0.28, sy + s * 0.3)], fill=(30, 24, 20), width=6)
        tape_mark(x0 + 36, y0 + 20, 90, 42)
        tape_mark(x1 - 36, y0 + 20, 90, -42)

    # --------------------------------------------------------- gate_a_sign

    def gate_a_sign():
        x0, y0, x1, y1 = box('gate_a_sign')
        _w, h = x1 - x0, y1 - y0
        kraft = (196, 158, 108)
        rect(x0, y0, x1, y1, kraft)
        for i in range(0, h, 20):
            shade = 8 if (i // 20) % 2 == 0 else -6
            draw.line([(x0, y0 + i), (x1, y0 + i)], fill=tuple(max(0, min(255, c + shade)) for c in kraft), width=10)
        wavy_border(x0 + 12, y0 + 12, x1 - 12, y1 - 12, (90, 62, 34), width=7)
        f = font(HAND, int(h * 0.4))
        centered_text((x0 + x1) / 2, y0 + h * 0.4, 'くぐれ！', f, (34, 24, 16), stroke_width=4, stroke_fill=(250, 240, 220))
        # downward arrow doodle
        ax, ay = (x0 + x1) / 2, y0 + h * 0.72
        draw.line([(ax, ay - 40), (ax, ay + 30)], fill=(34, 24, 16), width=10)
        draw.polygon([(ax - 34, ay + 10), (ax + 34, ay + 10), (ax, ay + 56)], fill=(34, 24, 16))
        tape_mark(x0 + 30, y0 + 22, 86, -40)
        tape_mark(x1 - 30, y0 + 22, 86, 40)

    # ----------------------------------------------------- bunkasai_banner

    def bunkasai_banner():
        x0, y0, x1, y1 = box('bunkasai_banner')
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, (250, 244, 228))
        draw.rectangle((x0 + 6, y0 + 6, x1 - 6, y1 - 6), outline=(200, 48, 40), width=6)
        f = font(DISPLAY, int(h * 0.46))
        centered_text((x0 + x1) / 2, (y0 + y1) / 2, '祝 文化祭', f, (200, 48, 40))
        rng = random.Random(21)
        confetti = [(240, 180, 70), (90, 160, 150), (210, 90, 110)]
        for i in range(26):
            cx = x0 + 20 + (i % 13) * (w - 40) / 12
            cy = y0 + 16 if i < 13 else y1 - 16
            r = 7
            draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=rng.choice(confetti))

    # --------------------------------------------------------- gate_wide_banner

    def gate_wide_banner():
        x0, y0, x1, y1 = box('gate_wide_banner')
        w, h = x1 - x0, y1 - y0
        # The red and white curtain of every Japanese celebration, with a board for the title in its middle.
        stripes = 18
        for i in range(stripes):
            rect(x0 + w * i / stripes, y0, x0 + w * (i + 1) / stripes, y1, (206, 40, 38) if i % 2 == 0 else (252, 248, 238))
        rect(x0 + w * 0.29, y0 + h * 0.08, x1 - w * 0.29, y1 - h * 0.08, (255, 214, 74), radius=int(h * 0.12))
        rect(x0 + w * 0.30, y0 + h * 0.13, x1 - w * 0.30, y1 - h * 0.13, (32, 44, 92), radius=int(h * 0.09))
        f = font(DISPLAY, int(h * 0.56))
        centered_text((x0 + x1) / 2, (y0 + y1) / 2, '文化祭', f, (255, 246, 226), stroke_width=4, stroke_fill=(206, 40, 38))

        def flower(cx, cy, r, tint):
            for i in range(5):
                a = i * (2 * math.pi / 5)
                px, py = cx + math.cos(a) * r, cy + math.sin(a) * r
                draw.ellipse((px - r * 0.55, py - r * 0.55, px + r * 0.55, py + r * 0.55), fill=tint)
            draw.ellipse((cx - r * 0.45, cy - r * 0.45, cx + r * 0.45, cy + r * 0.45), fill=(250, 210, 90))

        for side in (x0 + w * 0.29, x1 - w * 0.29):
            flower(side, y0 + h * 0.22, h * 0.13, (255, 170, 190))
            flower(side, y0 + h * 0.80, h * 0.11, (255, 236, 170))

    # -------------------------------------------------------------- board_chalk

    def board_chalk():
        """Big, bright, no-text chalk mural: rainbow, wave, cats, flowers and stars, readable at speed."""
        x0, y0, x1, y1 = box('board_chalk')
        w, h = x1 - x0, y1 - y0
        cx = x0 + w / 2
        green = (28, 64, 46)
        rect(x0, y0, x1, y1, green)
        rng = random.Random(13)
        for _ in range(700):
            px, py = rng.uniform(x0, x1), rng.uniform(y0, y1)
            shade = rng.randint(-5, 9)
            draw.point((px, py), fill=tuple(max(0, min(255, c + shade)) for c in green))
        wavy_border(x0 + 22, y0 + 22, x1 - 22, y1 - 22, (236, 232, 220), width=6, wobble=8)

        rainbow = [(235, 70, 60), (240, 150, 50), (245, 215, 70), (110, 200, 110), (90, 170, 230), (170, 120, 220)]
        rcx, rcy, rr0 = cx, y0 + h * 0.95, h * 0.62
        for i, tint in enumerate(rainbow):
            r = rr0 - i * h * 0.045
            draw.arc((rcx - r, rcy - r, rcx + r, rcy + r), 200, 340, fill=tint, width=int(h * 0.045))

        def wave(wy, amp, tint, width, phase):
            pts = [(xx, wy + amp * math.sin(xx / (w * 0.09) + phase)) for xx in range(int(x0), int(x1) + 10, 8)]
            draw.line(pts, fill=tint, width=width, joint='curve')

        wave(y1 - h * 0.1, h * 0.035, (235, 245, 250), int(h * 0.028), 0.0)
        wave(y1 - h * 0.06, h * 0.04, (90, 170, 230), int(h * 0.03), 1.4)
        wave(y1 - h * 0.025, h * 0.03, (60, 130, 200), int(h * 0.026), 2.8)

        def blossom(bx, by, r, tint):
            for i in range(5):
                a = i * (2 * math.pi / 5)
                px, py = bx + math.cos(a) * r, by + math.sin(a) * r
                draw.ellipse((px - r * 0.68, py - r * 0.68, px + r * 0.68, py + r * 0.68), outline=tint, width=6)
            draw.ellipse((bx - r * 0.3, by - r * 0.3, bx + r * 0.3, by + r * 0.3), fill=(250, 220, 90))

        blossom_colors = [(255, 150, 190), (255, 230, 120), (190, 220, 255)]
        for i in range(5):
            blossom(x0 + w * (0.06 + 0.1 * i), y0 + h * 0.2, h * 0.055, blossom_colors[i % 3])

        def cat(kx, ky, s, tint):
            draw.ellipse((kx - s * 0.5, ky - s * 0.5, kx + s * 0.5, ky + s * 0.5), outline=tint, width=7)
            draw.polygon([(kx - s * 0.42, ky - s * 0.3), (kx - s * 0.18, ky - s * 0.3), (kx - s * 0.32, ky - s * 0.72)], outline=tint, width=6)
            draw.polygon([(kx + s * 0.42, ky - s * 0.3), (kx + s * 0.18, ky - s * 0.3), (kx + s * 0.32, ky - s * 0.72)], outline=tint, width=6)
            for sx in (-1, 1):
                draw.ellipse((kx + sx * s * 0.2 - s * 0.05, ky - s * 0.08, kx + sx * s * 0.2 + s * 0.05, ky + s * 0.02), fill=tint)
            for sx in (-1, 1):
                for i in range(3):
                    yy = ky + s * 0.14 + i * s * 0.08
                    draw.line([(kx + sx * s * 0.08, yy), (kx + sx * (s * 0.55 + i * s * 0.05), yy - s * 0.05)], fill=tint, width=4)
            draw.line([(kx + s * 0.4, ky + s * 0.45), (kx + s * 0.75, ky + s * 0.1), (kx + s * 0.85, ky - s * 0.35)], fill=tint, width=7, joint='curve')

        cat_colors = [(255, 220, 120), (255, 170, 190), (170, 225, 255), (235, 210, 255)]
        n_cats = 4
        cat_s = h * 0.2
        row_y = y0 + h * 0.6
        for i in range(n_cats):
            t = (i - (n_cats - 1) / 2) / ((n_cats - 1) / 2)
            cat(cx + t * w * 0.34, row_y, cat_s, cat_colors[i % len(cat_colors)])

        def star(sx, sy, r, tint):
            pts = []
            for i in range(10):
                rr = r if i % 2 == 0 else r * 0.42
                a = -math.pi / 2 + i * math.pi / 5
                pts.append((sx + math.cos(a) * rr, sy + math.sin(a) * rr))
            draw.polygon(pts, outline=tint, width=5)

        star_colors = [(250, 250, 240), (250, 215, 80), (255, 170, 195), (120, 190, 240)]
        star_spots = [(0.08, 0.38), (0.9, 0.35), (0.5, 0.1), (0.22, 0.55), (0.78, 0.58), (0.65, 0.3)]
        for i, (tx, ty) in enumerate(star_spots):
            star(x0 + w * tx, y0 + h * ty, h * 0.05, star_colors[i % len(star_colors)])

    def start_sign():
        x0, y0, x1, y1 = box('start_sign')
        w, h = x1 - x0, y1 - y0
        cx, cy = x0 + w / 2, y0 + h / 2
        for row in range(h):
            t = row / h
            c = tuple(int(a + (b - a) * t) for a, b in zip((255, 224, 140), (255, 180, 150)))
            draw.line([(x0, y0 + row), (x1, y0 + row)], fill=c)
        draw.ellipse((cx - h * 0.9, y1 - h * 0.1, cx + h * 0.9, y1 + h * 1.6), fill=(255, 150, 90))
        for i in range(9):
            a = math.pi * i / 8
            draw.line([(cx + math.cos(a) * h * 0.95, y1 - math.sin(a) * h * 0.95),
                       (cx + math.cos(a) * h * 1.25, y1 - math.sin(a) * h * 1.25)], fill=(255, 150, 90), width=6)
        f = font(DISPLAY, int(h * 0.4))
        centered_text(cx, cy, 'スタート', f, (210, 40, 40), stroke_width=6, stroke_fill=(255, 250, 235))

        def mini_star(sx, sy, r, tint):
            pts = []
            for i in range(10):
                rr = r if i % 2 == 0 else r * 0.42
                a = -math.pi / 2 + i * math.pi / 5
                pts.append((sx + math.cos(a) * rr, sy + math.sin(a) * rr))
            draw.polygon(pts, fill=tint, outline=(120, 40, 20), width=2)

        for sx, sy, tint in ((x0 + w * 0.08, y0 + h * 0.2, (255, 255, 255)), (x0 + w * 0.92, y0 + h * 0.2, (250, 220, 80)),
                              (x0 + w * 0.08, y1 - h * 0.18, (250, 220, 80)), (x0 + w * 0.92, y1 - h * 0.18, (255, 255, 255))):
            mini_star(sx, sy, h * 0.1, tint)
        rng = random.Random(31)
        confetti = [(240, 180, 70), (90, 160, 150), (210, 90, 110), (120, 150, 220)]
        for _ in range(28):
            px, py = rng.uniform(x0 + 10, x1 - 10), rng.uniform(y0 + 10, y1 - 10)
            draw.ellipse((px - 6, py - 6, px + 6, py + 6), fill=rng.choice(confetti))
        draw.rectangle((x0 + 6, y0 + 6, x1 - 6, y1 - 6), outline=(210, 40, 40), width=6)

    def oni_demon():
        """A painted cardboard stage-flat oni: red skin, yellow horns, bold black outlines,
        arms crossed barring the way. No left/right directional cues, so it reads from the front."""
        x0, y0, x1, y1 = box('oni_demon')
        w, h = x1 - x0, y1 - y0
        cx = x0 + w / 2
        rect(x0, y0, x1, y1, (238, 228, 200))
        ink = (20, 14, 12)
        skin = (200, 46, 38)
        skin_d = (160, 32, 28)

        def thick(pts, width):
            draw.line(pts, fill=ink, width=width, joint='curve')

        # head
        head_cy, head_r = y0 + h * 0.3, h * 0.16
        draw.ellipse((cx - head_r, head_cy - head_r * 1.05, cx + head_r, head_cy + head_r * 1.05), fill=skin, outline=ink, width=10)
        # horns
        for s in (-1, 1):
            hx = cx + s * head_r * 0.55
            draw.polygon([(hx, head_cy - head_r * 0.85), (hx + s * head_r * 0.35, head_cy - head_r * 1.9),
                          (hx + s * head_r * 0.7, head_cy - head_r * 0.75)], fill=(245, 210, 70), outline=ink, width=8)
        # bushy black brows, wide white eyes, fangs
        for s in (-1, 1):
            ex = cx + s * head_r * 0.42
            draw.line([(ex - s * head_r * 0.3, head_cy - head_r * 0.35), (ex + s * head_r * 0.25, head_cy - head_r * 0.55)],
                      fill=ink, width=14)
            draw.ellipse((ex - head_r * 0.22, head_cy - head_r * 0.15, ex + head_r * 0.22, head_cy + head_r * 0.15),
                         fill=(250, 248, 240), outline=ink, width=6)
            draw.ellipse((ex - head_r * 0.08, head_cy - head_r * 0.05, ex + head_r * 0.08, head_cy + head_r * 0.08), fill=ink)
        for s in (-1, 1):
            tx = cx + s * head_r * 0.22
            draw.polygon([(tx, head_cy + head_r * 0.55), (tx - head_r * 0.08, head_cy + head_r * 0.55), (tx, head_cy + head_r * 0.85)],
                        fill=(250, 248, 240), outline=ink, width=4)
        draw.line([(cx - head_r * 0.5, head_cy + head_r * 0.55), (cx + head_r * 0.5, head_cy + head_r * 0.55)], fill=ink, width=10)

        # torso, wide and squat
        torso_top, torso_bot = head_cy + head_r * 1.0, y1 - h * 0.12
        torso_w = w * 0.56
        draw.rounded_rectangle((cx - torso_w / 2, torso_top, cx + torso_w / 2, torso_bot), radius=int(h * 0.06),
                               fill=skin_d, outline=ink, width=12)
        belt_y = torso_bot - (torso_bot - torso_top) * 0.22
        draw.rectangle((cx - torso_w / 2, belt_y - h * 0.03, cx + torso_w / 2, belt_y + h * 0.03), fill=(245, 210, 70), outline=ink, width=6)
        # tiger-stripe loincloth pattern near the bottom
        for i in range(5):
            sx = cx - torso_w * 0.4 + i * torso_w * 0.2
            draw.polygon([(sx, torso_bot), (sx + torso_w * 0.09, torso_bot), (sx + torso_w * 0.045, belt_y + h * 0.05)],
                        fill=(235, 235, 225))

        # crossed arms barring the way, thick and bold
        arm_y = torso_top + (torso_bot - torso_top) * 0.28
        thick([(cx - torso_w * 0.75, arm_y + h * 0.1), (cx, arm_y - h * 0.03), (cx + torso_w * 0.75, arm_y + h * 0.1)], int(h * 0.09))
        thick([(cx - torso_w * 0.75, arm_y - h * 0.1), (cx, arm_y + h * 0.03), (cx + torso_w * 0.75, arm_y - h * 0.1)], int(h * 0.09))
        for s in (-1, 1):
            fx = cx + s * torso_w * 0.75
            draw.ellipse((fx - h * 0.045, arm_y - h * 0.08, fx + h * 0.045, arm_y + h * 0.08), fill=skin, outline=ink, width=6)
        draw.rectangle((x0 + 8, y0 + 8, x1 - 8, y1 - 8), outline=ink, width=8)

    def daruma_belly():
        """A small gold-on-red '福' badge for the daruma mascot's belly."""
        x0, y0, x1, y1 = box('daruma_belly')
        w, h = x1 - x0, y1 - y0
        cx, cy = x0 + w / 2, y0 + h / 2
        rect(x0, y0, x1, y1, (190, 52, 40))
        draw.ellipse((x0 + w * 0.06, y0 + h * 0.06, x1 - w * 0.06, y1 - h * 0.06), outline=(235, 195, 90), width=10)
        f = font(DISPLAY, int(h * 0.5))
        centered_text(cx, cy, '福', f, (235, 195, 90), stroke_width=4, stroke_fill=(120, 30, 20))

    for fn in (drum_skin, daruma_face, vault_digits, crawl_sign, gate_a_sign,
               bunkasai_banner, gate_wide_banner, board_chalk, start_sign, oni_demon, daruma_belly):
        fn()

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUTPUT, quality=92, method=6)
    print(f'ATLAS {OUTPUT.name} {OUTPUT.stat().st_size // 1024}KB', file=sys.stderr)


if __name__ == '__main__':
    main()
