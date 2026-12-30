"""Lettering and pictures for the houses along the boardwalk. Run with Pillow and numpy: `uv run --with pillow --with numpy python art/resort_signs.py`, then `lite.py resort_signs`."""
import math
import random
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'resort_signs_c.webp'
SIZE = 2048

# Named regions in the atlas, pixel (x0, y0, x1, y1), origin top-left.
RECTS = {
    'blade':         (0, 0, 224, 1152),
    'roof_hotel':    (224, 0, 1248, 192),
    'sign_motel':    (224, 192, 1248, 384),
    'sign_donut':    (224, 384, 1248, 576),
    'sign_skates':   (224, 576, 1248, 768),
    'sign_crab':     (224, 768, 1248, 960),
    'sign_candy':    (224, 960, 1248, 1152),
    'palace':        (1248, 0, 2048, 192),
    'window_donut':  (1248, 192, 1760, 576),
    'window_skates': (1248, 576, 1760, 960),
    'flag':          (1760, 192, 2048, 768),
    'tide_board':    (1760, 768, 2048, 1152),
    'sky_ride':      (1248, 960, 1760, 1152),
    'mural':         (0, 1152, 1024, 1792),
    'window_crab':   (1024, 1152, 1536, 1536),
    'window_candy':  (1536, 1152, 2048, 1536),
    'poster_a':      (1024, 1536, 1280, 1792),
    'poster_b':      (1280, 1536, 1536, 1792),
    'no_diving':     (1536, 1536, 1792, 1792),
    'photo':         (1792, 1536, 2048, 1792),
    'plane_banner':  (0, 1792, 1536, 1952),
    'pier_name':     (0, 1952, 1536, 2048),
    'menu':          (1536, 1792, 2048, 2048),
}
INK = (30, 22, 58)


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE, 1 - y1 / SIZE, x1 / SIZE, 1 - y0 / SIZE


def main() -> None:
    from PIL import Image, ImageDraw, ImageFilter

    from painting import BLOCK, BRUSH, HEAVY, ROUND, Board

    board = Board(RECTS, SIZE, (34, 26, 60))
    canvas, draw, lettering, ramp = board.canvas, board.draw, board.lettering, board.ramp

    def middle(name):
        x0, y0, x1, y1 = RECTS[name]
        return (x0 + x1) / 2, (y0 + y1) / 2

    def neon(name, lines, ground, seed_rects=()):
        """Glowing tubes on a dark board. `lines` holds (centre, text, face, width, height, colour)."""
        x0, y0, x1, y1 = ramp(name, ground, tuple(int(c * 0.6) for c in ground))
        size = (x1 - x0, y1 - y0)
        light = Image.new('RGB', size)
        pen = ImageDraw.Draw(light)
        for box, tint in seed_rects:
            pen.rounded_rectangle(box, 22, outline=tint, width=7)
        for center, text, face, width, height, tint in lines:
            lettering(center, text, face, width, height, (255, 252, 246), tint, 6 if height > 60 else 3, on=pen)
        halo = light.filter(ImageFilter.GaussianBlur(14)).point(lambda v: min(255, int(v * 1.5)))
        base = canvas.crop((x0, y0, x1, y1))
        pixels = Image.merge('RGB', [Image.frombytes('L', size, bytes(min(255, a + b) for a, b in zip(p.tobytes(), q.tobytes()))) for p, q in zip(base.split(), halo.split())])
        mask = light.convert('L').point(lambda v: 255 if v > 24 else 0)
        pixels.paste(light, (0, 0), mask)
        canvas.paste(pixels, (x0, y0))

    def shop_sign(name, title, small, ground, ink, accent):
        x0, y0, x1, y1 = ramp(name, ground, tuple(int(c * 0.84) for c in ground))
        draw.rounded_rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), 26, outline=accent, width=8)
        lettering(((x0 + x1) / 2, y0 + 80), title, BRUSH, 880, 104, ink, INK, 5, (tuple(int(c * 0.45) for c in ground), 7))
        lettering(((x0 + x1) / 2, y0 + 158), small, HEAVY, 820, 30, accent)

    def rays(d, W, H, cx, cy, a, b):
        for i in range(18):
            a0, a1 = math.pi + math.pi * i / 18, math.pi + math.pi * (i + 1) / 18
            d.polygon([(cx, cy), (cx + math.cos(a0) * W * 1.3, cy + math.sin(a0) * W * 1.3), (cx + math.cos(a1) * W * 1.3, cy + math.sin(a1) * W * 1.3)], fill=a if i % 2 else b)

    def mural():
        """The pelican of the pier, on skates and in sunglasses, in front of the setting sun."""
        W, H = 2048, 1280
        art = Image.new('RGB', (W, H), (255, 140, 110))
        d = ImageDraw.Draw(art)
        rays(d, W, H, W * 0.62, H * 0.66, (255, 186, 96), (255, 122, 104))
        d.ellipse((W * 0.62 - 270, H * 0.66 - 270, W * 0.62 + 270, H * 0.66 + 270), fill=(255, 232, 150))
        for row, tint in enumerate(((36, 160, 170), (24, 128, 152), (18, 92, 128))):
            base = H * (0.70 + row * 0.1)
            crest = [(x, base + 26 * math.sin(x / 92 + row * 1.7) - 14 * math.sin(x / 41 + row)) for x in range(0, W + 20, 20)]
            d.polygon([(0, H), *crest, (W, H)], fill=tint)
            d.line(crest, fill=(214, 246, 240), width=9)
        edge = {'outline': INK, 'width': 16}
        # Tail, body and wing.
        d.polygon([(150, 800), (330, 690), (400, 830)], fill=(226, 220, 214), **edge)
        d.ellipse((270, 560, 830, 960), fill=(250, 244, 232), **edge)
        d.polygon([(330, 700), (600, 600), (720, 730), (560, 880), (250, 900)], fill=(196, 200, 214), **edge)
        for k in range(3):
            d.line([(360 + k * 66, 850 - k * 26), (560 + k * 40, 750 - k * 22)], fill=INK, width=9)
        # The neck is a bent stroke with a dark one below it.
        neck = [(742, 740), (846, 640), (850, 520), (796, 420), (812, 330), (884, 286)]
        for width, tint in ((172, INK), (140, (250, 244, 232))):
            d.line(neck, fill=tint, width=width, joint='curve')
            for x, y in (neck[0], neck[-1]):
                d.ellipse((x - width / 2, y - width / 2, x + width / 2, y + width / 2), fill=tint)
        d.ellipse((790, 190, 1000, 392), fill=(250, 244, 232), **edge)
        # Bill with its pouch, full of fish.
        d.polygon([(970, 330), (1330, 372), (1240, 470), (1080, 500), (960, 420)], fill=(255, 150, 60), **edge)
        d.polygon([(960, 268), (1420, 352), (1404, 384), (960, 344)], fill=(255, 196, 70), **edge)
        d.polygon([(1150, 330), (1186, 230), (1240, 216), (1226, 300), (1196, 344)], fill=(96, 200, 220), outline=INK, width=10)
        for gx in (862, 960):
            d.rounded_rectangle((gx - 58, 236, gx + 46, 316), 30, fill=(24, 18, 46), outline=(255, 70, 130), width=12)
            d.line([(gx - 32, 256), (gx - 6, 256)], fill=(255, 255, 255), width=9)
        # Legs on skates.
        for lx, foot in ((470, 1110), (640, 1140)):
            d.line([(lx, 930), (lx + 20, foot - 70)], fill=(255, 150, 60), width=34)
            d.polygon([(lx - 40, foot - 110), (lx + 50, foot - 110), (lx + 62, foot - 56), (lx + 140, foot - 40), (lx + 140, foot), (lx - 40, foot)], fill=(255, 84, 120), outline=INK, width=12)
            for w in (-14, 104):
                d.ellipse((lx + w - 34, foot - 8, lx + w + 34, foot + 60), fill=(64, 214, 208), outline=INK, width=12)
        lettering((W * 0.755, H * 0.13), 'CATCH THE', BRUSH, W * 0.42, 150, (255, 255, 255), INK, 14, ((214, 40, 110), 12), d)
        lettering((W * 0.80, H * 0.52), 'LAST', BRUSH, W * 0.3, 190, (255, 236, 130), INK, 16, ((214, 40, 110), 14), d)
        lettering((W * 0.80, H * 0.71), 'SUN', BRUSH, W * 0.3, 210, (255, 255, 255), INK, 16, ((214, 40, 110), 14), d)
        board.paste('mural', art)

    def windows():
        x0, y0, x1, y1 = ramp('window_donut', (255, 226, 190), (214, 128, 120))
        glazes = [(255, 120, 170), (120, 70, 50), (255, 236, 214), (110, 214, 214), (255, 190, 70)]
        for row in range(3):
            shelf = y0 + 128 + row * 116
            draw.rectangle((x0, shelf, x1, shelf + 10), fill=(150, 90, 70))
            for col in range(6):
                cx, cy = x0 + 48 + col * 84, shelf - 40
                draw.ellipse((cx - 37, cy - 35, cx + 37, cy + 35), fill=(222, 158, 88))
                draw.ellipse((cx - 33, cy - 31, cx + 33, cy + 27), fill=glazes[(col + row * 2) % 5])
                draw.ellipse((cx - 11, cy - 11, cx + 11, cy + 9), fill=(150, 90, 70))
                rng = random.Random(row * 9 + col)
                for _ in range(7):
                    a, r = rng.random() * 6.28, rng.uniform(17, 27)
                    px, py = cx + math.cos(a) * r, cy + math.sin(a) * r * 0.9
                    draw.line([(px, py), (px + rng.randint(-6, 6), py + rng.randint(-5, 5))], fill=rng.choice([(255, 255, 255), (255, 240, 90), (90, 220, 255)]), width=4)
        lettering((x0 + 256, y0 + 36), 'HOT NOW', BLOCK, 360, 44, (255, 70, 110), (255, 250, 240), 5)
        x0, y0, x1, y1 = ramp('window_skates', (90, 214, 214), (34, 110, 150))
        for row in range(3):
            shelf = y0 + 112 + row * 122
            for col in range(4):
                a = x0 + 24 + col * 122
                tint = [(255, 90, 120), (255, 206, 74), (250, 250, 250), (130, 90, 220)][(col + row) % 4]
                draw.polygon([(a, shelf - 84), (a + 40, shelf - 84), (a + 46, shelf - 48), (a + 86, shelf - 38), (a + 86, shelf - 22), (a, shelf - 22)], fill=tint, outline=INK, width=5)
                for w in (14, 72):
                    draw.ellipse((a + w - 13, shelf - 26, a + w + 13, shelf), fill=(255, 120, 60), outline=INK, width=4)
            draw.rectangle((x0, shelf, x1, shelf + 9), fill=(24, 60, 90))
        x0, y0, x1, y1 = ramp('window_crab', (255, 214, 150), (96, 70, 80))
        draw.rectangle((x0, y0 + 210, x1, y1), fill=(226, 240, 244))
        rng = random.Random(6)
        for _ in range(150):
            px, py = rng.randint(x0, x1 - 26), rng.randint(y0 + 214, y1 - 20)
            draw.polygon([(px, py), (px + 22, py - 6), (px + 26, py + 12), (px + 6, py + 16)], fill=rng.choice([(250, 254, 255), (196, 220, 232), (224, 240, 246)]))
        for i in range(5):
            px, py = x0 + 80 + i * 88, y0 + 286 + (i % 2) * 34
            tint = [(224, 70, 50), (120, 150, 180), (240, 130, 80)][i % 3]
            if i % 3 == 0:
                draw.ellipse((px - 40, py - 26, px + 40, py + 26), fill=tint, outline=INK, width=5)
                for side in (-1, 1):
                    draw.ellipse((px + side * 50 - 18, py - 44, px + side * 50 + 18, py - 12), fill=tint, outline=INK, width=5)
            else:
                draw.ellipse((px - 48, py - 18, px + 34, py + 18), fill=tint, outline=INK, width=5)
                draw.polygon([(px + 30, py), (px + 56, py - 20), (px + 56, py + 20)], fill=tint, outline=INK, width=5)
        lettering((x0 + 256, y0 + 66), 'FRESH TODAY', BLOCK, 430, 58, (28, 70, 110), (255, 250, 236), 5)
        lettering((x0 + 256, y0 + 150), 'FRESH-ISH YESTERDAY', HEAVY, 430, 36, (150, 50, 46))
        x0, y0, x1, y1 = ramp('window_candy', (255, 238, 246), (250, 170, 206))
        for col in range(6):
            a = x0 + 12 + col * 84
            draw.rounded_rectangle((a, y0 + 96, a + 68, y0 + 340), 16, fill=(250, 252, 255), outline=(170, 120, 170), width=5)
            draw.rectangle((a + 4, y0 + 78, a + 64, y0 + 100), fill=(255, 90, 140))
            rng = random.Random(col)
            tints = [[(255, 90, 120), (255, 210, 80)], [(90, 210, 220), (250, 250, 250)], [(140, 220, 110), (255, 240, 120)], [(180, 110, 230), (255, 150, 200)], [(255, 150, 60), (255, 230, 150)], [(240, 60, 80), (255, 255, 255)]][col]
            for k in range(64):
                px, py = a + 9 + (k % 4) * 14 + rng.randint(-2, 2), y0 + 326 - (k // 4) * 13
                draw.ellipse((px - 7, py - 7, px + 7, py + 7), fill=tints[rng.randrange(2)])
        lettering((x0 + 256, y0 + 40), 'PICK & MIX', BLOCK, 420, 50, (214, 40, 120), (255, 255, 255), 5)

    def small():
        x0, y0, x1, y1 = ramp('flag', (24, 160, 170), (18, 104, 140))
        draw.polygon([(x0, y1 - 200), (x1, y0 + 270), (x1, y0 + 370), (x0, y1 - 100)], fill=(255, 238, 206))
        draw.polygon([(x0, y1 - 80), (x1, y0 + 392), (x1, y0 + 432), (x0, y1 - 40)], fill=(255, 100, 110))
        draw.ellipse((x0 + 74, y0 + 34, x1 - 74, y0 + 174), fill=(255, 206, 90))
        for k in range(3):
            draw.line([(x0 + 34 + i * 10, y0 + 186 + k * 22 + 7 * math.sin(i * 0.8 + k)) for i in range(23)], fill=(255, 250, 236), width=8)
        x0, y0, x1, y1 = ramp('tide_board', (38, 44, 72), (24, 28, 52))
        draw.rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), outline=(226, 178, 120), width=12)
        lettering((x0 + 144, y0 + 52), 'SURF REPORT', BLOCK, 236, 38, (255, 214, 110))
        for i, (what, value) in enumerate((('WAVES', 'YES'), ('WATER', 'WET'), ('SUN', 'LOW'), ('GULLS', 'RUDE'))):
            y = y0 + 122 + i * 66
            lettering((x0 + 88, y), what, HEAVY, 116, 32, (236, 240, 246))
            lettering((x0 + 208, y), value, BLOCK, 104, 38, (110, 236, 226))
        x0, y0, x1, y1 = ramp('sky_ride', (255, 206, 74), (250, 168, 60))
        draw.rounded_rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), 24, outline=(214, 50, 90), width=9)
        lettering((x0 + 256, y0 + 72), 'SKY RIDE', BRUSH, 430, 104, (214, 40, 90), (255, 255, 255), 6)
        lettering((x0 + 256, y0 + 150), 'FEET UP, HATS OFF', HEAVY, 400, 34, (60, 30, 90))
        for name, title, text, ground, ink in (('poster_a', 'SUNSET', 'ROLLER DISCO', (120, 40, 150), (255, 220, 100)), ('poster_b', 'SAND', 'CASTLE CUP', (30, 150, 170), (255, 246, 214))):
            x0, y0, x1, y1 = ramp(name, ground, tuple(int(c * 0.7) for c in ground))
            draw.rectangle((x0 + 7, y0 + 7, x1 - 8, y1 - 8), outline=ink, width=6)
            if name == 'poster_a':
                draw.ellipse((x0 + 74, y0 + 78, x1 - 74, y0 + 186), fill=(236, 236, 250))
                for k in range(1, 5):
                    draw.line([(x0 + 74, y0 + 78 + k * 22), (x1 - 74, y0 + 78 + k * 22)], fill=(150, 130, 200), width=3)
                    draw.line([(x0 + 74 + k * 22, y0 + 78), (x0 + 74 + k * 22, y0 + 186)], fill=(150, 130, 200), width=3)
            else:
                for k, (a, h) in enumerate(((64, 60), (104, 96), (144, 60))):
                    draw.rectangle((x0 + a, y0 + 186 - h, x0 + a + 44, y0 + 190), fill=(240, 200, 130))
                    draw.polygon([(x0 + a - 4, y0 + 186 - h), (x0 + a + 22, y0 + 160 - h), (x0 + a + 48, y0 + 186 - h)], fill=(214, 90, 80))
            lettering((x0 + 128, y0 + 46), title, BLOCK, 206, 46, ink)
            lettering((x0 + 128, y0 + 220), text, HEAVY, 206, 32, ink)
        x0, y0, x1, y1 = RECTS['no_diving']
        draw.rectangle((x0, y0, x1, y1), fill=(250, 248, 240))
        draw.rectangle((x0 + 6, y0 + 6, x1 - 7, y1 - 7), outline=(30, 40, 80), width=6)
        cx, cy = x0 + 128, y0 + 104
        draw.ellipse((cx - 22, cy - 62, cx + 14, cy - 26), fill=(30, 40, 80))
        draw.line([(cx - 60, cy + 30), (cx - 4, cy - 14), (cx + 52, cy - 44)], fill=(30, 40, 80), width=20)
        draw.line([(cx - 74 + i * 8, cy + 50 + 8 * math.sin(i * 0.9)) for i in range(19)], fill=(40, 150, 200), width=9)
        draw.ellipse((cx - 88, cy - 88, cx + 88, cy + 88), outline=(214, 40, 50), width=17)
        draw.line([(cx - 60, cy - 60), (cx + 60, cy + 60)], fill=(214, 40, 50), width=17)
        lettering((x0 + 128, y0 + 222), 'NO CANNONBALLS', HEAVY, 226, 36, (30, 40, 80))
        # Two bodies without faces, for whoever wants a picture.
        x0, y0, x1, y1 = ramp('photo', (120, 214, 236), (250, 224, 160))
        draw.polygon([(x0 + 34, y0 + 116), (x0 + 110, y0 + 116), (x0 + 98, y0 + 190), (x0 + 110, y1), (x0 + 34, y1), (x0 + 46, y0 + 190)], fill=(232, 164, 120), outline=INK, width=5)
        draw.rectangle((x0 + 36, y0 + 186, x0 + 108, y0 + 224), fill=(214, 50, 70), outline=INK, width=5)
        draw.polygon([(x0 + 150, y0 + 116), (x0 + 214, y0 + 116), (x0 + 206, y0 + 172), (x0 + 226, y0 + 224), (x0 + 196, y0 + 250), (x0 + 168, y0 + 250), (x0 + 142, y0 + 180)], fill=(50, 190, 160), outline=INK, width=5)
        draw.polygon([(x0 + 150, y0 + 116), (x0 + 214, y0 + 116), (x0 + 208, y0 + 160), (x0 + 156, y0 + 160)], fill=(236, 180, 140), outline=INK, width=5)
        for hx, hair in ((x0 + 72, (90, 50, 30)), (x0 + 182, (230, 70, 60))):
            draw.ellipse((hx - 44, y0 + 24, hx + 44, y0 + 122), fill=hair, outline=INK, width=5)
            draw.ellipse((hx - 27, y0 + 48, hx + 27, y0 + 112), fill=(18, 14, 30))
        x0, y0, x1, y1 = ramp('plane_banner', (255, 250, 236), (255, 236, 200))
        draw.rectangle((x0 + 6, y0 + 6, x1 - 7, y1 - 7), outline=(255, 84, 110), width=12)
        lettering((x0 + 470, y0 + 82), 'ROLLER RUSH', BLOCK, 800, 110, (214, 40, 100), (60, 24, 90), 5)
        lettering((x0 + 1190, y0 + 82), 'SKATE THE SUNSET', HEAVY, 600, 66, (30, 110, 150))
        x0, y0, x1, y1 = ramp('pier_name', (30, 110, 126), (22, 82, 104))
        draw.rectangle((x0, y0 + 4, x1, y0 + 11), fill=(255, 214, 120))
        draw.rectangle((x0, y1 - 12, x1, y1 - 5), fill=(255, 214, 120))
        lettering((x0 + 768, y0 + 49), 'SUNSET PIER', ROUND, 760, 62, (255, 246, 222))
        for side in (x0 + 210, x0 + 1326):
            lettering((side, y0 + 49), 'EST 1907', HEAVY, 260, 38, (255, 214, 120))
        x0, y0, x1, y1 = ramp('menu', (40, 34, 58), (28, 22, 44))
        draw.rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), outline=(236, 180, 100), width=9)
        lettering((x0 + 256, y0 + 48), 'TODAY', BRUSH, 300, 58, (255, 150, 120))
        for i, (dish, price) in enumerate((('FISH & CHIPS', '7'), ('CRAB ROLL', '9'), ('LEMONADE', '3'))):
            y = y0 + 108 + i * 50
            lettering((x0 + 196, y), dish, HEAVY, 300, 36, (246, 242, 230))
            lettering((x0 + 434, y), price, BLOCK, 60, 40, (110, 236, 226))

    x0, y0, x1, y1 = RECTS['blade']
    neon('blade', [((112, 122 + i * 226), letter, BLOCK, 160, 168, (255, 70, 140)) for i, letter in enumerate('OCEAN')], (20, 74, 96), [((10, 10, 214, 1142), (90, 236, 240))])
    neon('roof_hotel', [((512, 100), 'OCEAN HOTEL', BLOCK, 930, 116, (255, 80, 140))], (24, 60, 92), [((10, 10, 1014, 182), (90, 236, 240))])
    neon('sign_motel', [((430, 78), 'SURF MOTEL', BLOCK, 780, 96, (60, 226, 226)), ((330, 154), 'POOL - TV - WAVES', HEAVY, 560, 32, (255, 200, 90)), ((880, 120), 'VACANCY', HEAVY, 210, 48, (255, 90, 110))], (62, 24, 86), [((10, 10, 1014, 182), (255, 120, 160))])
    neon('palace', [((400, 82), 'PALACE', ROUND, 620, 116, (255, 170, 70)), ((400, 160), 'BALLROOM - ARCADE - SINCE 1907', HEAVY, 700, 30, (255, 220, 140))], (120, 26, 60))
    shop_sign('sign_donut', 'DONUT DOCK', 'GLAZED  -  FILLED  -  HOLES HALF PRICE', (255, 150, 186), (255, 250, 240), (140, 40, 84))
    shop_sign('sign_skates', 'WHEEL LOVE', 'SKATES AND BOARDS FOR RENT', (28, 150, 164), (255, 236, 130), (255, 250, 236))
    shop_sign('sign_crab', "CRABBY'S", 'FISH  -  CHIPS  -  BIBS ARE FREE', (214, 60, 48), (255, 246, 222), (255, 214, 110))
    shop_sign('sign_candy', 'SWEET TIDE', 'TAFFY  -  FLOSS  -  LOLLIPOPS', (250, 210, 232), (232, 50, 130), (150, 50, 140))
    mural()
    windows()
    small()
    for i, name in enumerate(('sign_donut', 'sign_skates', 'sign_crab', 'sign_candy', 'mural', 'poster_a', 'poster_b', 'plane_banner')):
        board.wear(name, 3.5, i)
    board.save(OUTPUT)


if __name__ == '__main__':
    main()
