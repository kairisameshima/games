import math
import random
import sys
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'brooklyn_signs_c.webp'
FONTS = Path('/tmp/rr-art/fonts')
SIZE = 2048

# Named regions in the atlas, pixel (x0, y0, x1, y1), origin top-left.
RECTS = {
    'blade':          (0, 0, 256, 1536),
    'marquee':        (256, 0, 1280, 256),
    'marquee_side':   (1280, 0, 1792, 256),
    'banner':         (1792, 0, 2048, 512),
    'sign_deli':      (256, 256, 1280, 448),
    'sign_pizza':     (256, 448, 1280, 640),
    'sign_records':   (256, 640, 1280, 832),
    'sign_coffee':    (256, 832, 1280, 1024),
    'mural':          (256, 1024, 1024, 1536),
    'ghost_ad':       (1024, 1024, 1536, 1536),
    'window_deli':    (1280, 256, 1792, 640),
    'window_pizza':   (1280, 640, 1792, 1024),
    'window_records': (1536, 1024, 2048, 1408),
    'window_coffee':  (1536, 1408, 2048, 1792),
    'posters':        (0, 1536, 1024, 1792),
    'station_sign':   (0, 1792, 1024, 1920),
    'name_plate':     (0, 1920, 512, 2048),
    'street_a':       (512, 1920, 1024, 1984),
    'street_b':       (512, 1984, 1024, 2048),
    'shed_sign':      (1024, 1536, 1536, 1792),
    'ticket_machine': (1792, 512, 2048, 1024),
    'taxi':           (1024, 1792, 1280, 1856),
    'bus_sign':       (1280, 1792, 1792, 1856),
    'cart_sign':      (1024, 1856, 1536, 2048),
    'news':           (1536, 1856, 1792, 2048),
    'hours':          (1792, 1792, 2048, 2048),
}
# The four letters of the subway lines, with their colours.
LINES = [('R', (244, 196, 32)), ('U', (30, 92, 190)), ('S', (218, 52, 44)), ('H', (34, 142, 72))]


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE, 1 - y1 / SIZE, x1 / SIZE, 1 - y0 / SIZE


def main() -> None:
    from PIL import Image, ImageDraw, ImageFilter, ImageFont
    import numpy as np

    canvas = Image.new('RGB', (SIZE, SIZE), (40, 34, 46))
    draw = ImageDraw.Draw(canvas)
    BLOCK, HEAVY, ROUND, BRUSH = 'Bungee-Regular.ttf', 'Poppins-ExtraBold.ttf', 'DelaGothicOne-Regular.ttf', 'PottaOne-Regular.ttf'

    def fitted(face: str, text: str, width: float, height: float):
        size = int(height)
        while size > 8:
            font = ImageFont.truetype(str(FONTS / face), size)
            left, top, right, bottom = font.getbbox(text)
            if right - left <= width and bottom - top <= height:
                return font
            size -= 2
        return font

    def lettering(center, text, face, width, height, fill, edge=None, stroke=0, shadow=None, on=draw):
        font = fitted(face, text, width, height)
        if shadow:
            on.text((center[0] + shadow[1], center[1] + shadow[1]), text, font=font, fill=shadow[0], anchor='mm', stroke_width=stroke, stroke_fill=shadow[0])
        on.text(center, text, font=font, fill=fill, anchor='mm', stroke_width=stroke, stroke_fill=edge)

    def ramp(name, top, bottom):
        x0, y0, x1, y1 = RECTS[name]
        for y in range(y0, y1):
            t = (y - y0) / (y1 - y0)
            draw.line([(x0, y), (x1 - 1, y)], fill=tuple(round(a + (b - a) * t) for a, b in zip(top, bottom)))
        return x0, y0, x1, y1

    def wear(name, amount, seed):
        x0, y0, x1, y1 = RECTS[name]
        rng = np.random.default_rng(seed)
        region = np.asarray(canvas.crop((x0, y0, x1, y1)), dtype=np.float32)
        noise = rng.normal(0, amount, (*region.shape[:2], 1))
        canvas.paste(Image.fromarray(np.clip(region + noise, 0, 255).astype(np.uint8)), (x0, y0))

    def bullet(cx, cy, r, letter, tint):
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=tint)
        lettering((cx, cy), letter, HEAVY, r * 1.3, r * 1.15, (28, 24, 30) if letter == 'R' else (255, 255, 255))

    def blade():
        x0, y0, x1, y1 = ramp('blade', (196, 26, 34), (150, 14, 30))
        draw.rectangle((x0 + 10, y0 + 10, x1 - 11, y1 - 11), outline=(255, 214, 110), width=8)
        for i, letter in enumerate('BROOKLYN'):
            lettering(((x0 + x1) / 2, y0 + 128 + i * 183), letter, BLOCK, 190, 128, (255, 246, 224), (110, 8, 20), 6)

    def marquee():
        x0, y0, x1, y1 = ramp('marquee', (255, 250, 232), (250, 236, 200))
        for y in range(y0 + 86, y1, 85):
            draw.line([(x0, y), (x1, y)], fill=(196, 180, 150), width=4)
        lettering(((x0 + x1) / 2, y0 + 44), 'TONIGHT ONLY', HEAVY, 700, 46, (190, 30, 40))
        lettering(((x0 + x1) / 2, y0 + 129), 'ROLLER RUSH', BLOCK, 930, 68, (26, 22, 34))
        lettering(((x0 + x1) / 2, y0 + 213), 'LIVE ON EIGHT WHEELS', HEAVY, 860, 44, (40, 34, 60))
        x0, y0, x1, y1 = ramp('marquee_side', (255, 250, 232), (250, 236, 200))
        lettering(((x0 + x1) / 2, y0 + 76), 'STARLIGHT', BLOCK, 460, 74, (190, 30, 40))
        lettering(((x0 + x1) / 2, y0 + 178), 'THEATRE', BLOCK, 420, 64, (26, 22, 34))

    def banner():
        x0, y0, x1, y1 = ramp('banner', (116, 48, 170), (74, 26, 128))
        draw.polygon([(x0, y1 - 150), (x1, y0 + 190), (x1, y0 + 290), (x0, y1 - 50)], fill=(252, 232, 206))
        draw.polygon([(x0, y1 - 30), (x1, y0 + 310), (x1, y0 + 346), (x0, y1)], fill=(255, 150, 60))
        lettering(((x0 + x1) / 2, y0 + 104), 'BK', BLOCK, 200, 120, (255, 246, 226))

    def shop_sign(name, title, small, ground, ink, accent):
        x0, y0, x1, y1 = ramp(name, ground, tuple(int(c * 0.82) for c in ground))
        draw.rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), outline=accent, width=7)
        lettering(((x0 + x1) / 2, y0 + 78), title, BLOCK, 900, 88, ink, accent if ink != accent else None, 0, (tuple(int(c * 0.4) for c in ground), 6))
        lettering(((x0 + x1) / 2, y0 + 152), small, HEAVY, 840, 32, accent)

    def mural():
        x0, y0, x1, y1 = RECTS['mural']
        w, h = x1 - x0, y1 - y0
        art = Image.new('RGB', (w * 2, h * 2), (30, 60, 130))
        d = ImageDraw.Draw(art)
        W, H = w * 2, h * 2
        for i in range(18):
            a0, a1 = math.pi + math.pi * i / 18, math.pi + math.pi * (i + 1) / 18
            tint = (255, 176, 72) if i % 2 else (255, 118, 86)
            d.polygon([(W * 0.62, H * 0.72), (W * 0.62 + math.cos(a0) * W * 1.2, H * 0.72 + math.sin(a0) * W * 1.2), (W * 0.62 + math.cos(a1) * W * 1.2, H * 0.72 + math.sin(a1) * W * 1.2)], fill=tint)
        d.ellipse((W * 0.62 - 250, H * 0.72 - 250, W * 0.62 + 250, H * 0.72 + 250), fill=(255, 226, 130))
        # Rooftops with water towers, and a pigeon with sunglasses in front of them.
        rng = random.Random(4)
        x = 0
        while x < W:
            step, top = rng.randint(80, 170), H * (0.62 + rng.random() * 0.16)
            d.rectangle((x, top, x + step, H), fill=rng.choice([(62, 28, 92), (84, 34, 104), (44, 26, 80)]))
            for wy in range(int(top) + 26, H - 20, 54):
                for wx in range(x + 16, x + step - 24, 40):
                    if rng.random() < 0.55:
                        d.rectangle((wx, wy, wx + 18, wy + 28), fill=(255, 208, 110))
            x += step
        for tx, ty in ((W * 0.86, H * 0.52), (W * 0.93, H * 0.6)):
            d.rectangle((tx - 44, ty, tx + 44, ty + 84), fill=(150, 70, 60))
            d.polygon([(tx - 54, ty), (tx, ty - 46), (tx + 54, ty)], fill=(104, 40, 60))
            for leg in (-34, 34):
                d.line([(tx + leg, ty + 84), (tx + leg, ty + 150)], fill=(60, 26, 60), width=9)
        body = [(W * 0.10, H), (W * 0.09, H * 0.72), (W * 0.17, H * 0.52), (W * 0.24, H * 0.40), (W * 0.25, H * 0.22), (W * 0.34, H * 0.13), (W * 0.44, H * 0.20), (W * 0.46, H * 0.34), (W * 0.50, H * 0.55), (W * 0.51, H * 0.80), (W * 0.46, H)]
        d.polygon(body, fill=(96, 120, 160), outline=(24, 20, 44), width=16)
        d.polygon([(W * 0.25, H * 0.36), (W * 0.45, H * 0.32), (W * 0.48, H * 0.47), (W * 0.22, H * 0.52)], fill=(40, 190, 170))
        d.polygon([(W * 0.22, H * 0.52), (W * 0.48, H * 0.47), (W * 0.49, H * 0.55), (W * 0.19, H * 0.60)], fill=(196, 76, 178))
        d.polygon([(W * 0.44, H * 0.22), (W * 0.54, H * 0.27), (W * 0.44, H * 0.30)], fill=(255, 176, 60), outline=(24, 20, 44), width=10)
        for gx in (W * 0.30, W * 0.395):
            d.rounded_rectangle((gx - 66, H * 0.185, gx + 60, H * 0.275), 30, fill=(20, 16, 36), outline=(255, 90, 140), width=10)
            d.line([(gx - 36, H * 0.205), (gx - 8, H * 0.205)], fill=(255, 255, 255), width=9)
        lettering((W * 0.74, H * 0.24), 'BROOKLYN', BRUSH, W * 0.46, 190, (255, 255, 255), (30, 20, 60), 16, ((214, 40, 110), 14), d)
        lettering((W * 0.74, H * 0.42), 'ROLLS ON', BRUSH, W * 0.36, 130, (255, 232, 120), (30, 20, 60), 12, ((214, 40, 110), 10), d)
        canvas.paste(art.resize((w, h), Image.LANCZOS), (x0, y0))

    def ghost_ad():
        x0, y0, x1, y1 = ramp('ghost_ad', (150, 74, 56), (132, 62, 48))
        for row in range(y0, y1, 16):
            draw.line([(x0, row), (x1, row)], fill=(110, 52, 42), width=2)
            for col in range(x0 + (row // 16 % 2) * 20, x1, 40):
                draw.line([(col, row), (col, row + 16)], fill=(110, 52, 42), width=2)
        layer = Image.new('L', (x1 - x0, y1 - y0), 0)
        d = ImageDraw.Draw(layer)
        d.rectangle((26, 40, 486, 470), outline=200, width=12)
        lettering((256, 130), 'EAST RIVER', BLOCK, 420, 70, 225, on=d)
        lettering((256, 236), 'BREAD', BLOCK, 420, 130, 235, on=d)
        lettering((256, 338), 'BAKED DAILY', HEAVY, 380, 54, 215, on=d)
        lettering((256, 416), 'SINCE 1898', HEAVY, 260, 40, 200, on=d)
        rng = np.random.default_rng(8)
        fade = np.asarray(Image.fromarray((rng.random((64, 64)) * 255).astype(np.uint8)).resize(layer.size, Image.BICUBIC), dtype=np.float32) / 255
        mask = Image.fromarray((np.asarray(layer, dtype=np.float32) * (0.35 + 0.6 * fade)).clip(0, 255).astype(np.uint8))
        canvas.paste((238, 222, 190), (x0, y0, x1, y1), mask)

    def shelves(name, back, rows, seed, tints):
        x0, y0, x1, y1 = ramp(name, back, tuple(int(c * 0.6) for c in back))
        rng = random.Random(seed)
        depth = (y1 - y0 - 40) / rows
        for row in range(rows):
            base = y0 + 30 + (row + 1) * depth
            x = x0 + 14
            while x < x1 - 40:
                width, height = rng.randint(20, 44), rng.uniform(0.45, 0.85) * depth
                draw.rounded_rectangle((x, base - height, x + width, base), 5, fill=rng.choice(tints))
                draw.rectangle((x + 4, base - height * 0.62, x + width - 4, base - height * 0.3), fill=(250, 244, 226))
                x += width + rng.randint(3, 9)
            draw.rectangle((x0, base, x1, base + 7), fill=(92, 62, 44))
        return x0, y0, x1, y1

    def windows():
        x0, y0, x1, y1 = shelves('window_deli', (255, 214, 140), 4, 3, [(214, 50, 44), (244, 170, 40), (54, 140, 76), (40, 110, 190), (240, 120, 60), (150, 60, 150)])
        for cx, text, tint in ((x0 + 130, 'COLD BEER', (40, 220, 255)), (x0 + 380, 'EGG & CHEESE', (255, 90, 80))):
            draw.rounded_rectangle((cx - 112, y0 + 22, cx + 112, y0 + 84), 14, fill=(26, 18, 34), outline=tint, width=6)
            lettering((cx, y0 + 53), text, HEAVY, 196, 30, tint)
        x0, y0, x1, y1 = ramp('window_pizza', (255, 206, 130), (190, 100, 50))
        for i in range(3):
            cx, cy = x0 + 96 + i * 160, y0 + 226
            draw.ellipse((cx - 74, cy - 46, cx + 74, cy + 46), fill=(204, 130, 56))
            draw.ellipse((cx - 64, cy - 38, cx + 64, cy + 38), fill=(250, 200, 84))
            for k in range(7):
                a = k * 2.4 + i
                px, py = cx + math.cos(a) * 14 * math.sqrt(k + 1) * 1.4, cy + math.sin(a) * 8 * math.sqrt(k + 1) * 1.4
                draw.ellipse((px - 9, py - 6, px + 9, py + 6), fill=(196, 44, 34))
        draw.rectangle((x0, y0 + 280, x1, y1), fill=(228, 222, 210))
        for x in range(x0, x1, 32):
            draw.rectangle((x, y0 + 296, x + 15, y0 + 312), fill=(198, 40, 36))
            draw.rectangle((x + 16, y0 + 312, x + 31, y0 + 328), fill=(198, 40, 36))
        lettering((x0 + 256, y0 + 76), 'HOT SLICE $3', BLOCK, 440, 62, (255, 246, 220), (180, 30, 26), 6)
        x0, y0, x1, y1 = ramp('window_records', (92, 40, 130), (40, 20, 74))
        rng = random.Random(12)
        for row in range(3):
            for col in range(5):
                a, b = x0 + 18 + col * 98, y0 + 22 + row * 118
                tint = rng.choice([(250, 180, 60), (240, 80, 110), (60, 190, 190), (250, 240, 220), (110, 90, 220)])
                draw.rectangle((a, b, a + 84, b + 84), fill=tint)
                r = rng.choice([18, 26, 34])
                draw.ellipse((a + 42 - r, b + 42 - r, a + 42 + r, b + 42 + r), fill=rng.choice([(30, 24, 44), (255, 255, 255), (220, 50, 60)]))
            draw.rectangle((x0, y0 + 112 + row * 118, x1, y0 + 118 + row * 118), fill=(28, 16, 48))
        x0, y0, x1, y1 = shelves('window_coffee', (250, 224, 186), 3, 21, [(120, 72, 48), (240, 234, 220), (70, 120, 110), (214, 150, 90)])
        lettering((x0 + 256, y0 + 60), 'POUR OVER', BRUSH, 380, 70, (70, 38, 28), (255, 246, 226), 6)

    def posters():
        x0, y0, _, _ = RECTS['posters']
        for i, (title, small, ground, ink) in enumerate([('JAZZ', 'IN THE PARK', (28, 60, 110), (255, 206, 90)), ('DERBY', 'BK VS QNS', (214, 48, 70), (255, 250, 236)),
                                                         ('8 WHEELS', 'ALL NIGHT', (250, 190, 60), (60, 24, 80)), ('LOST CAT', 'ANSWERS TO MOE', (244, 240, 228), (36, 30, 44))]):
            a = x0 + i * 256
            draw.rectangle((a, y0, a + 255, y0 + 255), fill=ground)
            draw.rectangle((a + 8, y0 + 8, a + 247, y0 + 247), outline=ink, width=5)
            if i == 3:
                draw.ellipse((a + 84, y0 + 86, a + 172, y0 + 166), fill=(80, 70, 80))
                for ear in (96, 142):
                    draw.polygon([(a + ear, y0 + 104), (a + ear + 8, y0 + 66), (a + ear + 24, y0 + 96)], fill=(80, 70, 80))
                for eye in (112, 144):
                    draw.ellipse((a + eye - 7, y0 + 114, a + eye + 7, y0 + 128), fill=(250, 220, 90))
            else:
                for k in range(4):
                    draw.arc((a + 60 + k * 14, y0 + 84 + k * 10, a + 196 - k * 14, y0 + 180 - k * 6), 0, 360, fill=ink, width=5)
            lettering((a + 128, y0 + 48), title, BLOCK, 214, 44, ink)
            lettering((a + 128, y0 + 214), small, HEAVY, 210, 26, ink)

    def station():
        x0, y0, x1, y1 = RECTS['station_sign']
        draw.rectangle((x0, y0, x1, y1), fill=(22, 20, 26))
        draw.rectangle((x0, y0 + 10, x1, y0 + 15), fill=(250, 250, 250))
        for i, (letter, tint) in enumerate(LINES):
            bullet(x0 + 70 + i * 104, y0 + 72, 43, letter, tint)
        lettering((x0 + 730, y0 + 72), 'Brooklyn Skate St', HEAVY, 540, 56, (255, 255, 255))
        x0, y0, x1, y1 = RECTS['name_plate']
        draw.rectangle((x0, y0, x1, y1), fill=(20, 74, 104))
        for x in range(x0, x1, 16):
            for y in (y0, y1 - 16):
                draw.rectangle((x + 1, y + 1, x + 14, y + 14), fill=(226, 172, 66) if (x // 16) % 2 else (120, 44, 60))
        lettering(((x0 + x1) / 2, (y0 + y1) / 2), 'BROOKLYN', ROUND, 440, 62, (246, 238, 214))

    def small():
        for name, text in (('street_a', 'FLATBUSH AV'), ('street_b', 'SKATE ST')):
            x0, y0, x1, y1 = RECTS[name]
            draw.rectangle((x0, y0, x1, y1), fill=(16, 104, 66))
            draw.rectangle((x0 + 4, y0 + 4, x1 - 5, y1 - 5), outline=(240, 246, 240), width=3)
            lettering(((x0 + x1) / 2, (y0 + y1) / 2), text, HEAVY, 460, 40, (255, 255, 255))
        x0, y0, x1, y1 = RECTS['shed_sign']
        draw.rectangle((x0, y0, x1, y1), fill=(246, 244, 236))
        lettering((x0 + 256, y0 + 74), 'POST NO BILLS', BLOCK, 450, 62, (24, 90, 62))
        lettering((x0 + 256, y0 + 172), 'SHOPS OPEN BELOW', HEAVY, 450, 46, (206, 60, 40))
        x0, y0, x1, y1 = RECTS['ticket_machine']
        draw.rectangle((x0, y0, x1, y1), fill=(206, 206, 212))
        draw.rectangle((x0 + 10, y0 + 10, x1 - 10, y0 + 92), fill=(30, 92, 190))
        lettering((x0 + 128, y0 + 52), 'TICKETS', HEAVY, 200, 44, (255, 255, 255))
        draw.rectangle((x0 + 30, y0 + 118, x1 - 30, y0 + 250), fill=(20, 60, 110), outline=(60, 62, 72), width=7)
        for i, tint in enumerate([(244, 196, 32), (218, 52, 44), (34, 142, 72)]):
            draw.rounded_rectangle((x0 + 48, y0 + 134 + i * 36, x1 - 48, y0 + 160 + i * 36), 8, fill=tint)
        for i in range(3):
            draw.rectangle((x0 + 34 + i * 68, y0 + 280, x0 + 86 + i * 68, y0 + 336), fill=[(218, 52, 44), (34, 142, 72), (244, 196, 32)][i])
        draw.rectangle((x0 + 50, y0 + 390, x1 - 50, y0 + 460), fill=(34, 32, 40))
        x0, y0, x1, y1 = RECTS['taxi']
        draw.rectangle((x0, y0, x1, y1), fill=(255, 240, 190))
        lettering(((x0 + x1) / 2, (y0 + y1) / 2), 'TAXI', BLOCK, 220, 46, (30, 24, 26))
        x0, y0, x1, y1 = RECTS['bus_sign']
        draw.rectangle((x0, y0, x1, y1), fill=(16, 14, 18))
        lettering(((x0 + x1) / 2, (y0 + y1) / 2), 'B41 DOWNTOWN', HEAVY, 470, 42, (255, 170, 40))
        x0, y0, x1, y1 = RECTS['cart_sign']
        draw.rectangle((x0, y0, x1, y1), fill=(250, 206, 60))
        lettering((x0 + 256, y0 + 60), 'HOT DOGS', BLOCK, 450, 74, (206, 40, 36))
        lettering((x0 + 256, y0 + 140), 'PRETZELS & SODA', HEAVY, 440, 42, (60, 30, 40))
        x0, y0, x1, y1 = RECTS['news']
        draw.rectangle((x0, y0, x1, y1), fill=(246, 244, 236))
        lettering((x0 + 128, y0 + 34), 'BK DAILY', ROUND, 220, 38, (24, 22, 30))
        draw.rectangle((x0 + 22, y0 + 64, x1 - 22, y0 + 130), fill=(90, 96, 120))
        for i in range(4):
            draw.line([(x0 + 22, y0 + 144 + i * 12), (x1 - 22, y0 + 144 + i * 12)], fill=(120, 116, 124), width=4)
        x0, y0, x1, y1 = RECTS['hours']
        draw.rectangle((x0, y0, x1, y1), fill=(30, 24, 36))
        lettering((x0 + 128, y0 + 72), 'OPEN', BLOCK, 210, 80, (255, 96, 86))
        lettering((x0 + 128, y0 + 176), '24 HOURS', HEAVY, 210, 50, (90, 226, 255))

    blade()
    marquee()
    banner()
    shop_sign('sign_deli', 'SUNNY SIDE DELI', 'GROCERY  -  FLOWERS  -  COFFEE  -  ATM', (250, 190, 40), (190, 26, 32), (120, 14, 26))
    shop_sign('sign_pizza', "NONNA'S PIZZA", 'BY THE SLICE  -  OPEN LATE', (176, 26, 32), (255, 246, 222), (255, 214, 110))
    shop_sign('sign_records', 'VINYL HILL', 'RECORDS  -  TAPES  -  STEREO', (58, 24, 98), (255, 214, 84), (255, 110, 170))
    shop_sign('sign_coffee', 'STOOP COFFEE', 'ROASTED ON THE CORNER', (20, 84, 84), (255, 244, 224), (246, 178, 108))
    mural()
    ghost_ad()
    windows()
    posters()
    station()
    small()
    for i, name in enumerate(('sign_deli', 'sign_pizza', 'sign_records', 'sign_coffee', 'mural', 'posters', 'shed_sign')):
        wear(name, 3.5, i)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUTPUT, quality=90, method=6)
    print(f'ATLAS {OUTPUT.name} {OUTPUT.stat().st_size // 1024}KB', file=sys.stderr)


if __name__ == '__main__':
    main()
