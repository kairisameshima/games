import math
import random
import sys
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'school_signs_c.webp'
FONTS = Path('/tmp/rr-art/fonts')
SIZE = 2048

# Column of tall roof banners, left of the atlas, full height.
_BANNER_W = {'banner_bunkasai': 320, 'banner_ginnan': 440, 'banner_brass': 460}
_bx = 0
RECTS = {}
for _name, _w in _BANNER_W.items():
    RECTS[_name] = (_bx, 0, _bx + _w, 1600)
    _bx += _w
RECTS['lockers_graphic'] = (0, 1600, 610, 2048)
RECTS['window_stickers'] = (610, 1600, 1220, 2048)

# Grid of small signs and menus, right of the banners.
_GRID_NAMES = [
    'takoyaki_menu', 'yakisoba_menu', 'crepe_menu', 'goldfish_sign', 'shooting_sign', 'haunted_sign', 'cafe_board',
    'stage_backdrop', 'vending_front', 'notice_board', 'tateken_a', 'tateken_b', 'bin_labels', 'entrance_plate',
]
_gx0, _gw = 1220, (SIZE - 1220) // 2
_rows = 7
_rh = SIZE / _rows
for _i, _name in enumerate(_GRID_NAMES):
    _col, _row = divmod(_i, _rows)
    _x0 = _gx0 + _col * _gw
    _y0 = round(_row * _rh)
    _y1 = round((_row + 1) * _rh)
    RECTS[_name] = (_x0, _y0, _x0 + _gw, _y1)
# The front and the flank of the drinks machine share one place.
_x0, _y0, _x1, _y1 = RECTS['vending_front']
RECTS['vending_front'] = (_x0, _y0, (_x0 + _x1) // 2, _y1)
RECTS['vending_side'] = ((_x0 + _x1) // 2, _y0, _x1, _y1)


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE, 1 - y1 / SIZE, x1 / SIZE, 1 - y0 / SIZE


def main() -> None:
    import numpy as np
    from PIL import Image, ImageDraw, ImageFont

    canvas = Image.new('RGB', (SIZE, SIZE), (236, 230, 214))
    draw = ImageDraw.Draw(canvas)

    def font(name: str, size: int):
        return ImageFont.truetype(str(FONTS / name), size)

    IMPACT = 'DelaGothicOne-Regular.ttf'
    ROUND = 'PottaOne-Regular.ttf'
    QUIRKY = 'ReggaeOne-Regular.ttf'
    BRUSH = 'YuseiMagic-Regular.ttf'
    CONDENSED = 'RocknRollOne-Regular.ttf'

    def box(name: str) -> tuple[int, int, int, int]:
        return RECTS[name]

    def rect(x0, y0, x1, y1, fill, radius=0):
        if radius:
            draw.rounded_rectangle((x0, y0, x1, y1), radius=radius, fill=fill)
        else:
            draw.rectangle((x0, y0, x1, y1), fill=fill)

    def centered(cx, cy, text, f, fill, anchor='mm', stroke_width=0, stroke_fill=None):
        draw.text((cx, cy), text, font=f, fill=fill, anchor=anchor, stroke_width=stroke_width, stroke_fill=stroke_fill)

    def noise(x0, y0, x1, y1, amount, seed):
        rng = np.random.default_rng(seed)
        w, h = x1 - x0, y1 - y0
        speckle = rng.normal(0, amount, (h, w, 1)).astype(np.float32)
        region = np.asarray(canvas.crop((x0, y0, x1, y1)), dtype=np.float32)
        region = np.clip(region + speckle, 0, 255).astype(np.uint8)
        canvas.paste(Image.fromarray(region), (x0, y0))

    def fold_shading(x0, y0, x1, y1, count, strength):
        """Vertical soft bands of light and shade, as if the cloth hangs in loose pleats."""
        w = x1 - x0
        band = w / count
        for i in range(count):
            bx0 = x0 + i * band
            shade = strength * math.sin(i / count * math.pi * 2.3 + 0.6)
            tuple(max(0, min(255, int(192 + 192 * shade))) for _ in range(1))
            alpha = Image.new('L', (max(1, int(band)), y1 - y0), int(abs(shade) * 40))
            tint = (0, 0, 0) if shade < 0 else (255, 255, 255)
            layer = Image.new('RGB', (max(1, int(band)), y1 - y0), tint)
            canvas.paste(layer, (int(bx0), y0), alpha)

    def stitched_border(x0, y0, x1, y1, color, inset=10, dash=14):
        draw.rectangle((x0 + inset, y0 + inset, x1 - inset, y1 - inset), outline=color, width=3)
        for x in range(x0 + inset, x1 - inset, dash * 2):
            draw.line([(x, y0 + inset), (x + dash, y0 + inset)], fill=color, width=2)
            draw.line([(x, y1 - inset), (x + dash, y1 - inset)], fill=color, width=2)

    def vertical_banner(name: str, columns: list[tuple[str, tuple]], bg, border, tie_color):
        """Each column is (text, color); characters stack top to bottom, columns read right to left."""
        x0, y0, x1, y1 = box(name)
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, bg)
        fold_shading(x0, y0, x1, y1, 7, 0.08)
        # Grommet ties along the top edge.
        for i in range(5):
            tx = x0 + w * (i + 0.5) / 5
            draw.ellipse((tx - 10, y0 + 14, tx + 10, y0 + 34), outline=tie_color, width=4)
        col_w = w / len(columns)
        for i, (text, color) in enumerate(reversed(columns)):
            cx = x0 + w - col_w * (i + 0.5)
            size = int(col_w * (0.78 if len(text) <= 4 else 0.56))
            f = font(IMPACT, size)
            n = len(text)
            row_h = (h - 80) / max(n, 1)
            for j, ch in enumerate(text):
                cy = y0 + 70 + row_h * (j + 0.5)
                centered(cx, cy, ch, f, color, stroke_width=max(2, size // 18), stroke_fill=(255, 255, 255))
        stitched_border(x0, y0, x1, y1, border)
        noise(x0, y0, x1, y1, 4, hash(name) % 1000)

    def banner_bunkasai():
        vertical_banner('banner_bunkasai', [('文化祭', (205, 40, 40))], (255, 250, 238), (170, 30, 30), (120, 90, 50))

    def banner_ginnan():
        vertical_banner('banner_ginnan', [('第42回', (40, 70, 150)), ('銀杏祭', (205, 40, 40))],
                         (255, 250, 238), (40, 70, 150), (120, 90, 50))

    def banner_brass():
        vertical_banner('banner_brass', [('祝', (205, 40, 40)), ('全国大会出場', (30, 30, 36)), ('吹奏楽部', (40, 70, 150))],
                         (255, 250, 238), (205, 40, 40), (120, 90, 50))

    def lockers_graphic():
        x0, y0, x1, y1 = box('lockers_graphic')
        rect(x0, y0, x1, y1, (223, 214, 196))
        f = font(CONDENSED, 64)
        centered((x0 + x1) / 2, y0 + 56, '昇降口', f, (40, 60, 70))
        cols, rows = 8, 5
        cw, ch = (x1 - x0 - 40) / cols, (y1 - y0 - 140) / rows
        rng = random.Random(3)
        for r in range(rows):
            for c in range(cols):
                bx0 = x0 + 20 + c * cw
                by0 = y0 + 110 + r * ch
                shade = rng.randint(-10, 10)
                tone = (168 + shade, 196 + shade, 190 + shade) if (r + c) % 2 == 0 else (150 + shade, 178 + shade, 174 + shade)
                rect(bx0 + 3, by0 + 3, bx0 + cw - 3, by0 + ch - 3, tone, radius=3)
                draw.rectangle((bx0 + 8, by0 + 8, bx0 + cw - 8, by0 + 18), fill=(235, 230, 210))
                if rng.random() < 0.3:
                    draw.ellipse((bx0 + cw - 20, by0 + 10, bx0 + cw - 10, by0 + 20), fill=(210, 60, 60))

    def window_stickers():
        x0, y0, x1, y1 = box('window_stickers')
        rect(x0, y0, x1, y1, (250, 248, 240))
        rng = random.Random(9)
        glyphs = ['祭', '☆', '夢', '輝', '笑']
        colors = [(230, 90, 70), (70, 140, 210), (240, 180, 40), (90, 170, 90), (190, 90, 180)]
        cols, rows = 5, 4
        cw, ch = (x1 - x0) / cols, (y1 - y0) / rows
        for r in range(rows):
            for c in range(cols):
                cx, cy = x0 + cw * (c + 0.5), y0 + ch * (r + 0.5)
                color = colors[(r + c) % len(colors)]
                paper = tuple(min(255, v + 35) for v in (250, 248, 238))
                size = min(cw, ch) * 0.8
                draw.rectangle((cx - size / 2, cy - size / 2, cx + size / 2, cy + size / 2), fill=paper, outline=(200, 195, 180), width=2)
                glyph = glyphs[(r * cols + c) % len(glyphs)]
                f = font(ROUND if glyph == '☆' else BRUSH, int(size * 0.6))
                centered(cx, cy, glyph, f, color)
                if rng.random() < 0.4:
                    draw.line((cx - size * 0.3, cy - size / 2 - 6, cx, cy - size / 2 + 4), fill=(210, 205, 190), width=3)

    def _stall_menu(name: str, title: str, title_color, items: list[tuple[str, str]], accent):
        x0, y0, x1, y1 = box(name)
        rect(x0, y0, x1, y1, (250, 243, 224))
        rect(x0, y0, x1, y0 + 58, accent)
        f_title = font(ROUND, 42)
        centered((x0 + x1) / 2, y0 + 29, title, f_title, (255, 255, 255))
        f_item = font(BRUSH, 28)
        f_price = font(CONDENSED, 26)
        for i, (item, price) in enumerate(items):
            yy = y0 + 92 + i * 46
            draw.text((x0 + 18, yy), item, font=f_item, fill=(50, 40, 30), anchor='lm')
            draw.text((x1 - 18, yy), price, font=f_price, fill=(170, 50, 40), anchor='rm')
        draw.rectangle((x0 + 8, y0 + 8, x1 - 8, y1 - 8), outline=accent, width=3)
        noise(x0, y0, x1, y1, 4, hash(name) % 1000)

    def takoyaki_menu():
        _stall_menu('takoyaki_menu', 'たこ焼き', (210, 90, 40), [
            ('8個入り', '400円'), ('12個入り', '550円'), ('ねぎ増し', '+50円'), ('チーズ', '+50円')], (210, 90, 40))

    def yakisoba_menu():
        _stall_menu('yakisoba_menu', 'やきそば', (60, 140, 70), [
            ('やきそば', '350円'), ('大盛り', '450円'), ('紅しょうが', '+0円'), ('割り箸', '+0円')], (60, 140, 70))

    def crepe_menu():
        _stall_menu('crepe_menu', 'クレープ', (220, 100, 160), [
            ('いちご生クリーム', '400円'), ('チョコバナナ', '400円'), ('カスタード', '350円')], (220, 100, 160))

    def goldfish_sign():
        x0, y0, x1, y1 = box('goldfish_sign')
        rect(x0, y0, x1, y1, (60, 130, 200))
        for i in range(5):
            cx = x0 + (i + 0.5) * (x1 - x0) / 5
            cy = y0 + 90 + 20 * math.sin(i * 1.7)
            fish_color = [(230, 120, 60), (235, 150, 90), (250, 200, 80)][i % 3]
            draw.ellipse((cx - 26, cy - 16, cx + 26, cy + 16), fill=fish_color)
            draw.polygon([(cx - 26, cy), (cx - 44, cy - 16), (cx - 44, cy + 16)], fill=fish_color)
        f = font(ROUND, 56)
        centered((x0 + x1) / 2, y0 + 190, '金魚すくい', f, (255, 255, 255), stroke_width=4, stroke_fill=(40, 80, 140))
        f2 = font(CONDENSED, 30)
        centered((x0 + x1) / 2, y1 - 40, '1回 200円', f2, (255, 230, 150))
        noise(x0, y0, x1, y1, 5, 11)

    def shooting_sign():
        x0, y0, x1, y1 = box('shooting_sign')
        rect(x0, y0, x1, y1, (40, 40, 46))
        f = font(IMPACT, 50)
        centered((x0 + x1) / 2, y0 + 56, '射的', f, (240, 210, 70), stroke_width=4, stroke_fill=(120, 20, 20))
        rng = random.Random(5)
        prizes = [(230, 190, 90), (230, 230, 230), (210, 90, 90), (120, 180, 230)]
        cols = 5
        cw = (x1 - x0 - 40) / cols
        for c in range(cols):
            bx = x0 + 20 + c * cw + cw / 2
            by = y0 + 108 + rng.randint(-10, 10)
            draw.rounded_rectangle((bx - cw * 0.35, by, bx + cw * 0.35, by + 90), radius=8, fill=rng.choice(prizes))
        f2 = font(CONDENSED, 28)
        centered((x0 + x1) / 2, y1 - 40, '3発 300円', f2, (255, 255, 255))

    def haunted_sign():
        x0, y0, x1, y1 = box('haunted_sign')
        rect(x0, y0, x1, y1, (18, 16, 22))
        rng = random.Random(21)
        for _ in range(26):
            sx, sy = rng.uniform(x0, x1), rng.uniform(y0, y1)
            draw.line((sx, sy, sx + rng.uniform(-14, 14), sy + rng.uniform(10, 40)), fill=(60, 58, 70), width=2)
        for cx, cy, s in [(x0 + 90, y0 + 260, 1.0), (x1 - 110, y0 + 300, 0.75), (x0 + (x1 - x0) / 2, y0 + 340, 0.55)]:
            body = [(cx - 44 * s, cy), (cx - 44 * s, cy - 70 * s), (cx, cy - 110 * s), (cx + 44 * s, cy - 70 * s), (cx + 44 * s, cy)]
            scallop = []
            n = 6
            for i in range(n + 1):
                t = i / n
                scallop.append((cx - 44 * s + t * 88 * s, cy + (8 if i % 2 == 0 else -4) * s))
            draw.polygon(body + list(reversed(scallop)), fill=(238, 238, 232))
            draw.ellipse((cx - 16 * s, cy - 60 * s, cx - 4 * s, cy - 44 * s), fill=(20, 20, 24))
            draw.ellipse((cx + 4 * s, cy - 60 * s, cx + 16 * s, cy - 44 * s), fill=(20, 20, 24))
            draw.arc((cx - 14 * s, cy - 42 * s, cx + 14 * s, cy - 24 * s), 0, 180, fill=(20, 20, 24), width=int(4 * s))
        f = font(QUIRKY, 60)
        centered((x0 + x1) / 2, y1 - 48, 'お化け屋敷', f, (210, 40, 40), stroke_width=3, stroke_fill=(238, 238, 232))

    def cafe_board():
        x0, y0, x1, y1 = box('cafe_board')
        rect(x0, y0, x1, y1, (42, 46, 40))
        rect(x0 + 14, y0 + 14, x1 - 14, y1 - 14, (54, 58, 50))
        f = font(BRUSH, 46)
        centered((x0 + x1) / 2, y0 + 58, '3年C組カフェ', f, (255, 250, 240))
        items = ['ホットケーキ 300円', 'アイスティー 150円', 'クッキー 100円', 'オレンジジュース 150円']
        fi = font(BRUSH, 28)
        for i, t in enumerate(items):
            draw.text((x0 + 30, y0 + 110 + i * 42), '・ ' + t, font=fi, fill=(240, 230, 210), anchor='lm')
        rng = random.Random(8)
        for _ in range(10):
            sx, sy = rng.uniform(x0 + 20, x1 - 20), rng.uniform(y1 - 90, y1 - 20)
            draw.ellipse((sx, sy, sx + 3, sy + 3), fill=(220, 215, 200))

    def stage_backdrop():
        x0, y0, x1, y1 = box('stage_backdrop')
        for row in range(y1 - y0):
            t = row / (y1 - y0)
            c = tuple(int(a + (b - a) * t) for a, b in zip((60, 30, 90), (15, 10, 30)))
            draw.line([(x0, y0 + row), (x1, y0 + row)], fill=c)
        rng = random.Random(14)
        for _ in range(60):
            sx, sy = rng.uniform(x0, x1), rng.uniform(y0, y1 * 0.6 + y0 * 0.4)
            r = rng.uniform(1, 3)
            draw.ellipse((sx - r, sy - r, sx + r, sy + r), fill=(255, 255, 255))
        f = font(IMPACT, 86)
        centered((x0 + x1) / 2, y0 + 76, 'LIVE', f, (255, 70, 110), stroke_width=5, stroke_fill=(255, 245, 255))
        f2 = font(CONDENSED, 30)
        centered((x0 + x1) / 2, y0 + 148, '軽音部', f2, (255, 215, 90))
        for i in range(5):
            cx = x0 + (i + 0.5) * (x1 - x0) / 5
            draw.polygon([(cx - 4, y1 - 14), (cx + 4, y1 - 14), (cx + 16, y1), (cx - 16, y1)], fill=(20, 16, 30))

    machine_red = (200, 28, 40)

    def vending_front():
        """Three shelves of cans behind glass with a button under each, and the slots below them."""
        x0, y0, x1, y1 = box('vending_front')
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, machine_red)
        left, top, right, bottom = x0 + 12, y0 + 12, x1 - 12, y0 + h * 0.66
        rect(left, top, right, bottom, (226, 242, 250))
        drinks = [(214, 44, 52), (38, 116, 204), (240, 184, 40), (44, 156, 96), (30, 32, 40), (232, 120, 160), (120, 72, 172)]
        rows, columns = 3, 5
        cell_w, cell_h = (right - left) / columns, (bottom - top) / rows
        for row in range(rows):
            for column in range(columns):
                cx, shelf = left + (column + 0.5) * cell_w, top + (row + 1) * cell_h
                rect(cx - cell_w * 0.3, shelf - cell_h * 0.86, cx + cell_w * 0.3, shelf - cell_h * 0.27, drinks[(row * 3 + column) % len(drinks)], radius=4)
                rect(cx - cell_w * 0.3, shelf - cell_h * 0.64, cx + cell_w * 0.3, shelf - cell_h * 0.47, (250, 250, 250))
                rect(cx - cell_w * 0.37, shelf - cell_h * 0.2, cx + cell_w * 0.37, shelf - cell_h * 0.06, (30, 108, 206) if row < 2 else (222, 62, 48), radius=3)
        rect(x0 + w * 0.1, y0 + h * 0.71, x0 + w * 0.52, y0 + h * 0.78, (34, 38, 48), radius=4)
        rect(x0 + w * 0.62, y0 + h * 0.7, x1 - w * 0.1, y0 + h * 0.81, (214, 218, 224), radius=4)
        rect(x0 + w * 0.1, y0 + h * 0.85, x1 - w * 0.1, y0 + h * 0.95, (24, 26, 34), radius=6)

    def vending_side():
        """The print on the flank, which is most of what she sees of it."""
        x0, y0, x1, y1 = box('vending_side')
        w, h = x1 - x0, y1 - y0
        rect(x0, y0, x1, y1, machine_red)
        steps = 24
        for low, high, tint in ((0.62, 0.86, (252, 250, 246)), (0.77, 0.90, (30, 108, 206))):
            edge = [(x0 + w * i / steps, y0 + h * (low + 0.07 * math.sin(i / steps * 6.0))) for i in range(steps + 1)]
            back = [(x0 + w * i / steps, y0 + h * (high + 0.07 * math.sin(i / steps * 6.0 + 0.5))) for i in range(steps, -1, -1)]
            draw.polygon(edge + back, fill=tint)
        for i, letter in enumerate('つめたい'):
            centered(x0 + w * 0.76, y0 + h * (0.09 + 0.125 * i), letter, font(ROUND, 42), (255, 255, 255))
        cx = x0 + w * 0.33
        rect(cx - w * 0.05, y0 + h * 0.07, cx + w * 0.05, y0 + h * 0.13, (30, 108, 206), radius=3)
        rect(cx - w * 0.17, y0 + h * 0.18, cx + w * 0.17, y0 + h * 0.62, (190, 228, 248), radius=26)
        draw.polygon([(cx - w * 0.06, y0 + h * 0.12), (cx + w * 0.06, y0 + h * 0.12), (cx + w * 0.15, y0 + h * 0.23), (cx - w * 0.15, y0 + h * 0.23)], fill=(190, 228, 248))
        rect(cx - w * 0.17, y0 + h * 0.31, cx + w * 0.17, y0 + h * 0.47, (255, 206, 60))

    def notice_board():
        x0, y0, x1, y1 = box('notice_board')
        rect(x0, y0, x1, y1, (170, 128, 80))
        rng = random.Random(4)
        papers = [(255, 250, 235), (255, 240, 200), (230, 245, 255)]
        for i in range(6):
            w, h = rng.randint(90, 128), rng.randint(66, 92)
            bx = x0 + 20 + (i % 3) * ((x1 - x0 - 40) / 3)
            by = y0 + 62 + (i // 3) * 112
            angle = rng.uniform(-6, 6)
            paper = Image.new('RGB', (w, h), rng.choice(papers))
            pd = ImageDraw.Draw(paper)
            for ln in range(4):
                pd.line((8, 14 + ln * 14, w - 8, 14 + ln * 14), fill=(120, 120, 120), width=2)
            rot = paper.rotate(angle, expand=True, fillcolor=(170, 128, 80))
            canvas.paste(rot, (int(bx), int(by)))
        rect(x0, y0, x1, y0 + 48, (60, 92, 70))
        centered((x0 + x1) / 2, y0 + 23, '掲示板', font(CONDENSED, 34), (255, 250, 235))

    def _tateken(name: str, lines: list[str], accent):
        x0, y0, x1, y1 = box(name)
        rect(x0, y0, x1, y1, (255, 252, 240))
        rect(x0, y0, x1, y0 + 20, accent)
        rect(x0, y1 - 20, x1, y1, accent)
        f = font(BRUSH, 46)
        n = len(lines)
        for i, line in enumerate(lines):
            cy = y0 + (y1 - y0) * (i + 1) / (n + 1)
            centered((x0 + x1) / 2, cy, line, f, (40, 30, 24))
        draw.rectangle((x0 + 10, y0 + 10, x1 - 10, y1 - 10), outline=accent, width=4)

    def tateken_a():
        _tateken('tateken_a', ['順路', '→'], (40, 70, 150))

    def tateken_b():
        _tateken('tateken_b', ['駐輪', '禁止'], (205, 40, 40))

    def bin_labels():
        x0, y0, x1, y1 = box('bin_labels')
        rect(x0, y0, x1, y1, (245, 243, 236))
        labels = [('もえるごみ', (210, 90, 60)), ('プラ', (60, 140, 200)), ('かん・びん', (60, 160, 90))]
        cw = (x1 - x0) / 3
        f = font(CONDENSED, 24)
        for i, (text, color) in enumerate(labels):
            cx = x0 + cw * (i + 0.5)
            rect(x0 + i * cw + 6, y0 + 6, x0 + (i + 1) * cw - 6, y1 - 6, color, radius=8)
            centered(cx, (y0 + y1) / 2, text, f, (255, 255, 255))

    def entrance_plate():
        x0, y0, x1, y1 = box('entrance_plate')
        rect(x0, y0, x1, y1, (250, 247, 236))
        f = font(IMPACT, 40)
        centered((x0 + x1) / 2, (y0 + y1) / 2 - 20, 'ようこそ', f, (205, 40, 40))
        f2 = font(CONDENSED, 30)
        centered((x0 + x1) / 2, (y0 + y1) / 2 + 30, '銀杏祭へ', f2, (40, 60, 90))
        draw.rectangle((x0 + 10, y0 + 10, x1 - 10, y1 - 10), outline=(205, 40, 40), width=3)

    for fn in (banner_bunkasai, banner_ginnan, banner_brass, lockers_graphic, window_stickers, takoyaki_menu,
               yakisoba_menu, crepe_menu, goldfish_sign, shooting_sign, haunted_sign, cafe_board, stage_backdrop,
               vending_front, vending_side, notice_board, tateken_a, tateken_b, bin_labels, entrance_plate):
        fn()

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUTPUT, quality=92, method=6)
    print(f'ATLAS {OUTPUT.name} {OUTPUT.stat().st_size // 1024}KB', file=sys.stderr)


if __name__ == '__main__':
    main()
