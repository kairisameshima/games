"""Lettering and pictures for the gallery of the aquarium and for what stands on the sea bed. Run with Pillow and numpy: `uv run --with pillow --with numpy python art/oceanarium_signs.py`, then `lite.py oceanarium_signs`."""
import math
import random
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'oceanarium_signs_c.webp'
SIZE = 2048

# Named regions in the atlas, pixel (x0, y0, x1, y1), origin top-left.
RECTS = {
    'mural':      (0, 0, 1024, 640),
    'shop':       (1024, 0, 2048, 160),
    'sushi':      (1024, 160, 2048, 320),
    'closed':     (1024, 320, 1536, 640),
    'penguins':   (1536, 320, 2048, 480),
    'feeding':    (1536, 480, 2048, 640),
    'edge':       (0, 640, 1248, 736),
    'not_food':   (1248, 640, 1568, 800),
    'no_fishing': (1568, 640, 1888, 960),
    'depth':      (1888, 640, 2048, 1152),
    'species_a':  (0, 736, 1248, 896),
    'species_b':  (0, 896, 1248, 1056),
    'ship':       (1248, 800, 1568, 880),
    'castle':     (1248, 880, 1568, 1040),
    'screen_a':   (0, 1056, 512, 1568),
    'screen_b':   (512, 1056, 1024, 1568),
    'photo':      (1024, 1056, 1536, 1312),
    'menu':       (1536, 1152, 2048, 1568),
    'poster_a':   (1024, 1312, 1280, 1568),
    'poster_b':   (1280, 1312, 1536, 1568),
    'poster_c':   (0, 1568, 256, 1824),
    'sub':        (256, 1568, 768, 1728),
    'bones':      (768, 1568, 1280, 1728),
    'route':      (1280, 1568, 1536, 1824),
    'cafe':       (256, 1728, 1280, 1888),
    'plush':      (0, 1888, 1280, 2048),
    'jar':        (1536, 1568, 2048, 2048),
}
INK = (14, 26, 54)
PAPER = (250, 248, 236)
SUN = (255, 206, 60)
CORAL = (255, 110, 104)
SEA = (22, 150, 172)
DEEP = (10, 52, 92)


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE, 1 - y1 / SIZE, x1 / SIZE, 1 - y0 / SIZE


def main() -> None:
    from PIL import Image, ImageDraw

    from painting import BLOCK, BRUSH, HEAVY, ROUND, Board

    HAND, COMIC = 'YuseiMagic-Regular.ttf', 'ReggaeOne-Regular.ttf'
    board = Board(RECTS, SIZE, (8, 26, 44))
    draw, lettering, ramp = board.draw, board.lettering, board.ramp

    def fish(d, x, y, long, tint, way=1, eye=True, tall=0.5):
        """A plain fish that swims to the right, or to the left."""
        high = long * tall
        d.ellipse((x - long / 2, y - high / 2, x + long / 2, y + high / 2), fill=tint)
        d.polygon([(x - way * long * 0.38, y), (x - way * long * 0.74, y - high * 0.5), (x - way * long * 0.66, y), (x - way * long * 0.74, y + high * 0.5)], fill=tint)
        d.polygon([(x - long * 0.1, y - high * 0.42), (x + long * 0.12, y - high * 0.42), (x - way * long * 0.12, y - high * 0.78)], fill=tint)
        if eye:
            r = max(2, long * 0.05)
            d.ellipse((x + way * long * 0.3 - r, y - high * 0.12 - r, x + way * long * 0.3 + r, y - high * 0.12 + r), fill=PAPER)
            d.ellipse((x + way * long * 0.3 - r / 2, y - high * 0.12 - r / 2, x + way * long * 0.3 + r / 2, y - high * 0.12 + r / 2), fill=INK)

    def bubbles(d, box, count, seed, tint, largest):
        rng = random.Random(seed)
        x0, y0, x1, y1 = box
        for _ in range(count):
            r = rng.uniform(largest * 0.25, largest)
            x, y = rng.uniform(x0 + r, x1 - r), rng.uniform(y0 + r, y1 - r)
            d.ellipse((x - r, y - r, x + r, y + r), outline=tint, width=max(2, int(r * 0.16)))

    def mural():
        """An octopus on skates. One needs a lot of them."""
        W, H = 2048, 1280
        art = Image.new('RGB', (W, H), SEA)
        d = ImageDraw.Draw(art)
        cx, cy = W * 0.34, H * 0.42
        for i in range(24):
            a0, a1 = 2 * math.pi * i / 24, 2 * math.pi * (i + 0.5) / 24
            d.polygon([(cx, cy), (cx + math.cos(a0) * W, cy + math.sin(a0) * W), (cx + math.cos(a1) * W, cy + math.sin(a1) * W)], fill=(36, 178, 190))
        bubbles(d, (0, 0, W, H * 0.8), 34, 5, (150, 232, 232), 34)
        d.rectangle((0, H * 0.87, W, H), fill=(238, 206, 140))
        d.line([(0, H * 0.87), (W, H * 0.87)], fill=INK, width=14)
        skin, dark, pale = (255, 112, 120), (222, 70, 96), (255, 206, 196)
        feet = [(-600, 300, 0), (-470, 480, 0), (-280, 560, 0), (-90, 590, 0), (110, 590, 1), (300, 555, 1), (490, 470, 1), (620, 290, 1)]
        for k, (fx, fy, side) in enumerate(feet):
            # Every arm swings out from below the head and ends in a skate.
            sx = -170 + k * 48
            way = 1 if side else -1
            path = []
            for i in range(25):
                t = i / 24
                x = sx + (fx - sx) * (t ** 0.8) + way * 46 * math.sin(t * math.pi * 1.6)
                y = 130 + (fy - 130) * (t ** 1.5) + 36 * math.sin(t * math.pi * 2)
                path.append((cx + x, cy + y))
            for i, (x, y) in enumerate(path):
                r = 50 - 20 * i / 24
                d.ellipse((x - r - 10, y - r - 10, x + r + 10, y + r + 10), fill=INK)
            for i, (x, y) in enumerate(path):
                r = 50 - 20 * i / 24
                d.ellipse((x - r, y - r, x + r, y + r), fill=skin if k % 2 else dark)
            for i in range(5, 22, 3):
                x, y = path[i]
                d.ellipse((x - 13, y - 13 + 16, x + 13, y + 13 + 16), fill=pale)
            x, y = path[-1]
            boot = [(-58, -46), (30, -46), (42, -2), (100, 10), (100, 44), (-58, 44)]
            d.polygon([(x + p * way, y + q) for p, q in boot], fill=[(255, 214, 70), (90, 200, 250), (255, 255, 255), (150, 110, 240)][k % 4], outline=INK, width=10)
            for w in (-32, 74):
                d.ellipse((x + w * way - 30, y + 34, x + w * way + 30, y + 94), fill=(40, 214, 196), outline=INK, width=10)
        d.ellipse((cx - 310, cy - 410, cx + 310, cy + 210), fill=skin, outline=INK, width=18)
        d.ellipse((cx - 236, cy - 372, cx - 80, cy - 250), fill=(255, 158, 156))
        for gx in (-130, 130):
            d.rounded_rectangle((cx + gx - 118, cy - 120, cx + gx + 118, cy + 26), 54, fill=(20, 18, 44), outline=SUN, width=20)
            d.line([(cx + gx - 70, cy - 84), (cx + gx - 14, cy - 84)], fill=PAPER, width=14)
        d.line([(cx - 20, cy - 74), (cx + 20, cy - 74)], fill=SUN, width=22)
        d.arc((cx - 96, cy + 6, cx + 96, cy + 142), 15, 165, fill=INK, width=20)
        for gx in (-220, 220):
            d.ellipse((cx + gx - 40, cy + 44, cx + gx + 40, cy + 92), fill=dark)
        lettering((W * 0.79, H * 0.2), 'OCTO', BLOCK, W * 0.36, 250, SUN, INK, 20, (DEEP, 18), d)
        lettering((W * 0.79, H * 0.42), 'ROLL', BLOCK, W * 0.36, 250, PAPER, INK, 20, (DEEP, 18), d)
        lettering((W * 0.81, H * 0.6), 'EIGHT LEGS.', HEAVY, W * 0.3, 78, PAPER, INK, 9, on=d)
        lettering((W * 0.81, H * 0.68), 'FOUR PAIRS OF SKATES.', HEAVY, W * 0.33, 66, PAPER, INK, 9, on=d)
        board.paste('mural', art)

    def shops():
        x0, y0, x1, y1 = ramp('shop', (255, 122, 116), (232, 84, 102))
        for i in range(17):
            draw.ellipse((x0 + i * 64 - 32, y1 - 26, x0 + i * 64 + 32, y1 + 30), fill=PAPER)
        lettering((x0 + 512, y0 + 68), 'OCEAN FRIENDS', BLOCK, 880, 96, PAPER, INK, 7, ((150, 40, 70), 6))
        x0, y0, x1, y1 = ramp('sushi', (120, 70, 46), (92, 52, 38))
        for k in range(5):
            draw.line([(x0, y0 + 20 + k * 30), (x1, y0 + 24 + k * 30)], fill=(104, 60, 42), width=4)
        lettering((x0 + 190, y0 + 80), 'すし', BRUSH, 280, 130, PAPER, (180, 40, 40), 8)
        lettering((x0 + 660, y0 + 80), 'SUSHI BAR', BLOCK, 600, 96, SUN, INK, 6)
        x0, y0, x1, y1 = ramp('closed', PAPER, (236, 230, 206))
        draw.rectangle((x0 + 12, y0 + 12, x1 - 13, y1 - 13), outline=(206, 44, 44), width=9)
        lettering((x0 + 256, y0 + 96), 'CLOSED', BLOCK, 420, 110, (206, 44, 44))
        lettering((x0 + 256, y0 + 196), 'They can see us.', HAND, 430, 58, INK)
        lettering((x0 + 256, y0 + 262), '見られています', HAND, 330, 46, INK)
        x0, y0, x1, y1 = ramp('cafe', (18, 120, 150), (12, 84, 124))
        lettering((x0 + 450, y0 + 80), 'CAFÉ BLUB', BLOCK, 760, 108, PAPER, INK, 7, ((8, 46, 80), 6))
        bubbles(draw, (x0 + 850, y0, x1, y1), 11, 9, (180, 244, 240), 26)
        x0, y0, x1, y1 = ramp('menu', (26, 44, 52), (18, 32, 42))
        draw.rectangle((x0 + 7, y0 + 7, x1 - 8, y1 - 8), outline=(178, 124, 74), width=15)
        lettering((x0 + 256, y0 + 66), "TODAY'S MENU", HAND, 400, 58, SUN)
        for i, (dish, gone) in enumerate((('tuna', True), ('salmon', True), ('shrimp', True), ('salad', False), ('more salad', False))):
            y = y0 + 136 + i * 54
            lettering((x0 + 256, y), dish, HAND, 380, 46, (150, 160, 166) if gone else (170, 236, 160))
            if gone:
                draw.line([(x0 + 160, y + 4), (x0 + 352, y - 4)], fill=(255, 120, 110), width=6)
        # Two shelves of soft toys, seen from the front.
        x0, y0, x1, y1 = ramp('plush', (255, 236, 206), (248, 214, 176))
        rng = random.Random(8)
        for i in range(16):
            x, y, r = x0 + 42 + i * 80, y0 + 92, rng.uniform(30, 40)
            tint = rng.choice([(255, 122, 116), (90, 178, 240), (255, 206, 70), (160, 120, 230), (80, 206, 170), (250, 250, 250), (110, 124, 150)])
            kind = i % 4
            if kind == 0:
                fish(draw, x, y + 6, 76, tint, 1 if i % 8 else -1, tall=0.62)
            elif kind == 1:
                draw.ellipse((x - r, y - r, x + r, y + r * 0.7), fill=tint)
                for k in range(5):
                    a = x - r * 0.8 + k * r * 0.4
                    draw.ellipse((a - 9, y + 6, a + 9, y + 50), fill=tint)
            elif kind == 2:
                draw.ellipse((x - 27, y - 44, x + 27, y + 48), fill=(44, 52, 74))
                draw.ellipse((x - 18, y - 22, x + 18, y + 46), fill=PAPER)
                draw.polygon([(x - 8, y - 18), (x + 8, y - 18), (x, y - 6)], fill=(255, 160, 50))
            else:
                draw.ellipse((x - 38, y - 24, x + 38, y + 44), fill=tint)
                draw.polygon([(x - 6, y - 58), (x + 16, y - 18), (x - 20, y - 18)], fill=tint)
            if kind != 0:
                for e in (-10, 10):
                    draw.ellipse((x + e - 5, y - 28, x + e + 5, y - 18), fill=INK if kind != 2 else PAPER)
        draw.rectangle((x0, y1 - 18, x1, y1), fill=(176, 116, 70))

    def notices():
        x0, y0, x1, y1 = ramp('penguins', (240, 250, 255), (196, 228, 246))
        lettering((x0 + 300, y0 + 56), 'PENGUIN PARADE', HEAVY, 380, 62, DEEP)
        lettering((x0 + 300, y0 + 116), 'please keep in line', HAND, 330, 42, (228, 96, 60))
        draw.ellipse((x0 + 24, y0 + 20, x0 + 100, y0 + 146), fill=(28, 36, 56))
        draw.ellipse((x0 + 36, y0 + 56, x0 + 88, y0 + 142), fill=PAPER)
        for e in (48, 76):
            draw.ellipse((x0 + e - 5, y0 + 38, x0 + e + 5, y0 + 48), fill=PAPER)
        draw.polygon([(x0 + 54, y0 + 50), (x0 + 70, y0 + 50), (x0 + 62, y0 + 64)], fill=(255, 160, 50))
        x0, y0, x1, y1 = ramp('feeding', (206, 52, 58), (166, 34, 50))
        lettering((x0 + 256, y0 + 54), 'SHARK FEEDING 14:00', HEAVY, 470, 64, PAPER)
        lettering((x0 + 256, y0 + 116), 'bring a friend', HAND, 300, 50, SUN)
        x0, y0, x1, y1 = ramp('edge', (12, 60, 100), (8, 42, 78))
        for y in (y0 + 5, y1 - 11):
            draw.rectangle((x0, y, x1, y + 5), fill=(90, 240, 230))
        lettering((x0 + 420, y0 + 49), 'MIND THE GAP', BLOCK, 620, 60, SUN)
        lettering((x0 + 946, y0 + 49), 'IT BITES', BLOCK, 380, 60, CORAL)
        draw.polygon([(x0 + 40, y1 - 14), (x0 + 60, y0 + 16), (x0 + 100, y1 - 14)], fill=(150, 176, 196))
        draw.polygon([(x1 - 40, y1 - 14), (x1 - 60, y0 + 16), (x1 - 100, y1 - 14)], fill=(150, 176, 196))
        x0, y0, x1, y1 = ramp('not_food', PAPER, (240, 234, 214))
        draw.rectangle((x0 + 6, y0 + 6, x1 - 7, y1 - 7), outline=INK, width=7)
        lettering((x0 + 160, y0 + 56), 'NOT', BLOCK, 180, 70, (206, 44, 44))
        lettering((x0 + 160, y0 + 114), 'FOOD', BLOCK, 260, 70, (206, 44, 44))
        x0, y0, x1, y1 = RECTS['no_fishing']
        draw.rectangle((x0, y0, x1, y1), fill=(246, 242, 228))
        fish(draw, x0 + 160, y0 + 130, 150, (40, 110, 170))
        draw.line([(x0 + 232, y0 + 18), (x0 + 232, y0 + 122)], fill=INK, width=6)
        draw.arc((x0 + 196, y0 + 96, x0 + 234, y0 + 146), 0, 180, fill=INK, width=6)
        draw.ellipse((x0 + 26, y0 + 12, x0 + 294, y0 + 248), outline=(214, 40, 44), width=22)
        draw.line([(x0 + 70, y0 + 48), (x0 + 250, y0 + 214)], fill=(214, 40, 44), width=22)
        lettering((x0 + 160, y0 + 284), 'NO FISHING', HEAVY, 290, 52, (214, 40, 44))
        x0, y0, x1, y1 = ramp('depth', (236, 246, 246), (190, 220, 226))
        for i, (mark, tint) in enumerate((('1 m', INK), ('2 m', INK), ('3 m', INK), ('NOPE', (206, 44, 44)))):
            y = y0 + 70 + i * 124
            draw.line([(x0 + 14, y + 38), (x1 - 15, y + 38)], fill=tint, width=8)
            lettering((x0 + 80, y), mark, HEAVY, 130, 56, tint)
        x0, y0, x1, y1 = ramp('ship', (96, 66, 44), (72, 48, 36))
        lettering((x0 + 160, y0 + 40), 'UNSINKABLE II', ROUND, 290, 46, (240, 206, 120))
        x0, y0, x1, y1 = ramp('castle', (255, 214, 92), (250, 186, 60))
        draw.rectangle((x0 + 7, y0 + 7, x1 - 8, y1 - 8), outline=INK, width=6)
        lettering((x0 + 160, y0 + 56), 'TO LET', BLOCK, 260, 66, INK)
        lettering((x0 + 160, y0 + 116), 'sea view, all sides', HAND, 270, 42, INK)
        x0, y0, x1, y1 = ramp('photo', (255, 206, 60), (255, 170, 60))
        lettering((x0 + 256, y0 + 92), 'PHOTO SPOT', BLOCK, 440, 84, INK)
        lettering((x0 + 256, y0 + 180), 'he is smiling too', HAND, 390, 60, (150, 40, 50))
        x0, y0, x1, y1 = ramp('sub', (255, 206, 50), (244, 182, 40))
        lettering((x0 + 256, y0 + 80), 'NOT A WHALE', BLOCK, 460, 76, INK)
        x0, y0, x1, y1 = ramp('bones', (20, 40, 64), (14, 28, 50))
        lettering((x0 + 256, y0 + 54), 'WHALE, SLIGHTLY USED', HEAVY, 460, 50, PAPER)
        lettering((x0 + 256, y0 + 114), 'please do not feed', HAND, 330, 44, (120, 232, 226))
        x0, y0, x1, y1 = ramp('route', (16, 132, 150), (10, 96, 126))
        lettering((x0 + 128, y0 + 78), '順路', ROUND, 200, 104, PAPER)
        draw.polygon([(x0 + 34, y0 + 162), (x0 + 142, y0 + 162), (x0 + 142, y0 + 130), (x0 + 224, y0 + 190), (x0 + 142, y0 + 246), (x0 + 142, y0 + 216), (x0 + 34, y0 + 216)], fill=SUN)

    def species():
        """Panels that introduce the residents, four in a row."""
        rows = {
            'species_a': (('KEVIN', 'reef shark, vegetarian', (110, 130, 150), 0.34), ('SUSAN', 'turtle, 142, still swims', (90, 170, 110), 0.7), ('DAVE', 'also Dave', (255, 170, 60), 0.5), ('GUS', 'shy, probably here', (12, 60, 92), 0.5)),
            'species_b': (('PEARL', 'jellyfish, no plans', (240, 130, 220), 0.9), ('BRUNO', 'bites, but means well', (120, 140, 160), 0.36), ('THE TWINS', 'nobody knows which', (80, 190, 240), 0.55), ('OTTO', 'octopus, does your taxes', (255, 112, 120), 0.95)),
        }
        for name, residents in rows.items():
            x0, y0, x1, y1 = ramp(name, (16, 72, 104), (10, 48, 80))
            for i, (who, what, tint, tall) in enumerate(residents):
                a = x0 + i * 312
                draw.rounded_rectangle((a + 8, y0 + 10, a + 304, y1 - 11), 16, fill=(12, 60, 92), outline=(90, 226, 222), width=4)
                fish(draw, a + 66, y0 + 80, 74, tint, tall=tall)
                lettering((a + 208, y0 + 56), who, HEAVY, 176, 48, PAPER)
                lettering((a + 208, y0 + 108), what, HAND, 180, 32, (150, 236, 230))

    def screens():
        x0, y0, x1, y1 = ramp('screen_a', (18, 96, 130), (8, 40, 74))
        draw.rectangle((x0 + 7, y0 + 7, x1 - 8, y1 - 8), outline=(90, 240, 230), width=8)
        lettering((x0 + 256, y0 + 58), 'FISH OF THE MONTH', HEAVY, 430, 58, SUN)
        fish(draw, x0 + 270, y0 + 196, 270, (126, 146, 166), tall=0.4)
        draw.rounded_rectangle((x0 + 304, y0 + 168, x0 + 392, y0 + 200), 14, fill=INK, outline=SUN, width=5)
        lettering((x0 + 256, y0 + 320), 'KEVIN', BLOCK, 330, 84, PAPER)
        for i in range(5):
            cx = x0 + 146 + i * 55
            draw.polygon([(cx + math.cos(-math.pi / 2 + math.pi * k / 5) * (22 if k % 2 == 0 else 9), y0 + 390 + math.sin(-math.pi / 2 + math.pi * k / 5) * (22 if k % 2 == 0 else 9)) for k in range(10)], fill=SUN)
        lettering((x0 + 256, y0 + 456), 'employees only: 0 lost', HAND, 410, 46, (150, 236, 230))
        x0, y0, x1, y1 = ramp('screen_b', (110, 50, 140), (40, 22, 90))
        draw.rectangle((x0 + 7, y0 + 7, x1 - 8, y1 - 8), outline=(255, 150, 230), width=8)
        cx, cy = x0 + 256, y0 + 150
        draw.pieslice((cx - 110, cy - 100, cx + 110, cy + 110), 180, 360, fill=(255, 150, 224))
        for k in range(7):
            a = cx - 92 + k * 31
            draw.line([(a + 12 * math.sin(i * 0.9 + k), cy + 4 + i * 12) for i in range(12)], fill=(255, 196, 240), width=8, joint='curve')
        for e in (-34, 34):
            draw.ellipse((cx + e - 10, cy - 40, cx + e + 10, cy - 20), fill=(60, 20, 80))
        lettering((x0 + 256, y0 + 344), 'NO BRAIN', BLOCK, 420, 88, PAPER)
        lettering((x0 + 256, y0 + 436), 'NO PROBLEM', BLOCK, 440, 74, (255, 206, 90))
        x0, y0, x1, y1 = ramp('poster_a', (255, 236, 190), (250, 214, 150))
        lettering((x0 + 128, y0 + 44), 'LOST', BLOCK, 190, 62, (206, 44, 44))
        fish(draw, x0 + 132, y0 + 126, 110, (255, 130, 40), tall=0.6)
        for stripe in (-18, 22):
            draw.line([(x0 + 132 + stripe, y0 + 98), (x0 + 132 + stripe, y0 + 154)], fill=PAPER, width=11)
        lettering((x0 + 128, y0 + 208), 'small, orange,', HAND, 200, 32, INK)
        lettering((x0 + 128, y0 + 236), 'tells bad jokes', HAND, 200, 32, INK)
        x0, y0, x1, y1 = ramp('poster_b', (40, 176, 180), (24, 130, 156))
        lettering((x0 + 128, y0 + 62), 'TOUCH', BLOCK, 210, 62, PAPER)
        lettering((x0 + 128, y0 + 122), 'POOL', BLOCK, 180, 62, PAPER)
        lettering((x0 + 128, y0 + 204), 'it touches back', HAND, 220, 42, SUN)
        x0, y0, x1, y1 = ramp('poster_c', (30, 40, 90), (18, 24, 64))
        draw.rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), outline=(250, 230, 170), width=5)
        for i in range(8):
            draw.arc((x0 + 40 + i * 20, y0 + 60, x0 + 90 + i * 20, y0 + 150), 200, 340, fill=PAPER, width=6)
        draw.line([(x0 + 40, y0 + 76), (x0 + 220, y0 + 76)], fill=PAPER, width=11)
        lettering((x0 + 128, y0 + 196), 'BIG BONES', BLOCK, 200, 44, SUN)
        # What a jar of the shop is filled with.
        x0, y0, x1, y1 = ramp('jar', (120, 226, 232), (28, 140, 180))
        bubbles(draw, (x0, y0, x1, y1), 60, 21, (210, 250, 250), 26)
        rng = random.Random(3)
        for _ in range(15):
            fish(draw, rng.uniform(x0 + 60, x1 - 60), rng.uniform(y0 + 40, y1 - 40), rng.uniform(56, 96), rng.choice([(255, 122, 80), (255, 206, 70), (250, 250, 250), (180, 110, 240)]), rng.choice((-1, 1)))

    mural()
    shops()
    notices()
    species()
    screens()
    for i, name in enumerate(('mural', 'shop', 'sushi', 'closed', 'cafe', 'penguins', 'feeding', 'castle', 'photo', 'no_fishing', 'depth')):
        board.wear(name, 3.0, i)
    board.save(OUTPUT)


if __name__ == '__main__':
    main()
