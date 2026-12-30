"""Lettering and pictures for the school and the town across the river. Run with Pillow and numpy: `uv run --with pillow --with numpy python art/festival_signs.py`, then `lite.py festival_signs`."""
import math
import random
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'festival_signs_c.webp'
SIZE = 2048

# Named regions in the atlas, pixel (x0, y0, x1, y1), origin top-left.
RECTS = {
    'plate':     (0, 0, 1024, 160),
    'cloth_a':   (0, 160, 512, 320),
    'cloth_b':   (512, 160, 1024, 320),
    'cloth_c':   (0, 320, 512, 480),
    'cloth_d':   (512, 320, 1024, 480),
    'cloth_e':   (0, 480, 512, 640),
    'cloth_f':   (512, 480, 1024, 640),
    'mural':     (1024, 0, 2048, 640),
    'drop_a':    (0, 640, 160, 1664),
    'drop_b':    (160, 640, 320, 1664),
    'drop_c':    (320, 640, 480, 1664),
    'drop_d':    (480, 640, 640, 1664),
    'balloon':   (640, 640, 800, 1664),
    'edge':      (800, 640, 2048, 736),
    'crest':     (800, 736, 1056, 992),
    'bath':      (1056, 736, 1312, 992),
    'curtain_a': (1312, 736, 1824, 864),
    'curtain_b': (1312, 864, 1824, 992),
    'clock':     (1824, 736, 2048, 960),
    'train':     (1824, 960, 2048, 1024),
    'poster_a':  (800, 992, 1056, 1248),
    'poster_b':  (1056, 992, 1312, 1248),
    'poster_c':  (1312, 992, 1568, 1248),
    'drum':      (1568, 1024, 1792, 1248),
    'matsuri':   (1792, 1024, 2016, 1248),
    'gym':       (800, 1248, 1568, 1440),
    'art_a':     (1568, 1248, 1688, 1440),
    'art_b':     (1688, 1248, 1808, 1440),
    'art_c':     (1808, 1248, 1928, 1440),
    'art_d':     (1928, 1248, 2048, 1440),
    'letters':   (800, 1440, 1568, 1664),
    'map':       (0, 1664, 512, 2048),
    'program':   (512, 1664, 1024, 2048),
    'swans':     (1024, 1664, 2048, 1824),
}
INK = (38, 26, 48)
RED = (208, 48, 48)
PAPER = (252, 246, 230)
GOLD = (240, 178, 44)


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE, 1 - y1 / SIZE, x1 / SIZE, 1 - y0 / SIZE


def main() -> None:
    from PIL import Image, ImageDraw

    from painting import BRUSH, HEAVY, ROUND, Board

    COMIC, HAND = 'ReggaeOne-Regular.ttf', 'YuseiMagic-Regular.ttf'
    board = Board(RECTS, SIZE, (60, 48, 70))
    draw, lettering, ramp = board.draw, board.lettering, board.ramp

    def ginkgo(d, cx, cy, r, tint, edge=None, width=0):
        """A leaf like a fan with a notch, on a stem."""
        d.line([(cx, cy + r * 0.25), (cx - r * 0.1, cy + r * 1.05)], fill=edge or tint, width=max(3, int(r * 0.12)))
        rim = [(cx + math.cos(a) * r * (1 + 0.05 * math.cos(9 * a)), cy + r * 0.25 - math.sin(a) * r) for a in (math.radians(8 + 164 * k / 28) for k in range(29))]
        notch = [(cx + r * 0.05, cy - r * 0.72), (cx, cy - r * 0.2), (cx - r * 0.05, cy - r * 0.72)]
        d.polygon([(cx, cy + r * 0.32), *rim[:14], *notch, *rim[15:]], fill=tint, outline=edge, width=width)

    def cloth(name, tag, title, ground, ink, accent):
        """A sheet that a class painted for its balcony."""
        x0, y0, x1, y1 = ramp(name, ground, tuple(int(c * 0.9) for c in ground))
        draw.ellipse((x0 + 14, y0 + 18, x0 + 138, y0 + 142), fill=accent)
        lettering((x0 + 76, y0 + 80), tag, HEAVY, 98, 48, PAPER)
        lettering((x0 + 322, y0 + 80), title, HAND, 340, 104, ink, PAPER, 4)
        for k in range(5):
            a = x0 + 160 + k * 78
            draw.arc((a, y0 + 128, a + 60, y0 + 156), 0, 180, fill=accent, width=6)

    def drop(name, text, small, ground, ink):
        """A long sheet that hangs down the front, to be read from top to bottom."""
        x0, y0, x1, y1 = ramp(name, ground, tuple(int(c * 0.93) for c in ground))
        draw.rectangle((x0 + 7, y0 + 7, x1 - 8, y1 - 8), outline=ink, width=5)
        step = min(150, 780 / len(text))
        for i, letter in enumerate(text):
            lettering(((x0 + x1) / 2, y0 + 96 + i * step), letter, ROUND, 124, step * 0.8, ink)
        # The small line ends a little above the lower edge.
        gap = min(62, (y1 - 60 - (y0 + 96 + (len(text) - 0.4) * step)) / len(small))
        for i, letter in enumerate(small):
            lettering(((x0 + x1) / 2, y1 - 56 - (len(small) - 1 - i) * gap), letter, HAND, 70, min(50, gap * 0.92), ink)

    def mural():
        """A tanuki with the leaf that it needs for its tricks, on skates and late for everything."""
        W, H = 2048, 1280
        art = Image.new('RGB', (W, H), (255, 214, 120))
        d = ImageDraw.Draw(art)
        cx, cy = W * 0.33, H * 0.62
        for i in range(28):
            a0, a1 = 2 * math.pi * i / 28, 2 * math.pi * (i + 0.5) / 28
            d.polygon([(cx, cy), (cx + math.cos(a0) * W, cy + math.sin(a0) * W), (cx + math.cos(a1) * W, cy + math.sin(a1) * W)], fill=(255, 190, 70))
        rng = random.Random(3)
        for _ in range(26):
            ginkgo(d, rng.uniform(0, W), rng.uniform(0, H), rng.uniform(26, 60), rng.choice([(250, 158, 30), (236, 110, 40), (255, 236, 160)]))
        d.polygon([(0, H), (0, H * 0.86), (W, H * 0.78), (W, H)], fill=(190, 110, 62))
        for k in range(7):
            d.line([(k * W / 6 - 200, H), (k * W / 6 + 130, H * 0.8)], fill=(150, 82, 48), width=8)
        edge = {'outline': INK, 'width': 16}
        fur, dark, pale = (156, 98, 62), (84, 52, 44), (244, 216, 170)
        # Tail, body, belly.
        d.polygon([(150, 760), (96, 560), (210, 470), (330, 600), (360, 800)], fill=fur, **edge)
        d.polygon([(112, 590), (208, 474), (262, 560), (150, 660)], fill=dark)
        d.ellipse((290, 520, 830, 1040), fill=fur, **edge)
        d.ellipse((400, 600, 800, 1020), fill=pale, outline=INK, width=10)
        # Arms swing, legs stride.
        d.line([(330, 700), (200, 640), (150, 730)], fill=INK, width=104, joint='curve')
        d.line([(330, 700), (200, 640), (150, 730)], fill=fur, width=74, joint='curve')
        d.line([(780, 700), (930, 740), (1010, 640)], fill=INK, width=104, joint='curve')
        d.line([(780, 700), (930, 740), (1010, 640)], fill=fur, width=74, joint='curve')
        for x, y in ((150, 730), (1010, 640)):
            d.ellipse((x - 54, y - 54, x + 54, y + 54), fill=dark, **edge)
        for lx, ly, fx, fy in ((420, 1000, 250, 1080), (700, 1000, 850, 1110)):
            d.line([(lx, ly), (fx, fy - 40)], fill=INK, width=112)
            d.line([(lx, ly), (fx, fy - 40)], fill=dark, width=82)
            d.polygon([(fx - 70, fy - 80), (fx + 50, fy - 80), (fx + 70, fy - 20), (fx + 150, fy), (fx + 150, fy + 40), (fx - 70, fy + 40)], fill=(228, 60, 60), **edge)
            for w in (-36, 112):
                d.ellipse((fx + w - 40, fy + 24, fx + w + 40, fy + 104), fill=(70, 196, 206), **edge)
        # Head with its mask, sunglasses, a headband, and the leaf on top.
        d.ellipse((350, 160, 440, 280), fill=dark, **edge)
        d.ellipse((690, 160, 780, 280), fill=dark, **edge)
        d.ellipse((330, 190, 800, 600), fill=fur, **edge)
        d.ellipse((400, 400, 730, 610), fill=pale)
        d.polygon([(350, 400), (520, 340), (540, 460), (420, 520)], fill=dark)
        d.polygon([(780, 400), (610, 340), (590, 460), (710, 520)], fill=dark)
        d.polygon([(338, 316), (790, 316), (800, 372), (332, 372)], fill=PAPER, outline=INK, width=12)
        d.ellipse((536, 316, 594, 372), fill=RED)
        d.polygon([(800, 330), (930, 280), (900, 350), (960, 400), (804, 366)], fill=PAPER, outline=INK, width=12)
        for gx in (462, 662):
            d.rounded_rectangle((gx - 92, 392, gx + 92, 492), 40, fill=(24, 18, 40), outline=(255, 206, 60), width=14)
            d.line([(gx - 52, 420), (gx - 12, 420)], fill=(255, 255, 255), width=12)
        d.line([(550, 430), (576, 430)], fill=(255, 206, 60), width=16)
        d.ellipse((530, 500, 600, 548), fill=INK)
        d.arc((480, 500, 566, 590), 10, 150, fill=INK, width=12)
        d.arc((564, 500, 650, 590), 30, 170, fill=INK, width=12)
        ginkgo(d, 566, 130, 104, (120, 190, 70), INK, 12)
        lettering((W * 0.73, H * 0.22), '駆けぬけろ！', COMIC, W * 0.47, 190, (255, 255, 255), INK, 20, ((208, 48, 48), 16), d)
        lettering((W * 0.75, H * 0.55), '青春', COMIC, W * 0.42, 390, (228, 50, 54), (255, 255, 255), 26, (INK, 18), d)
        lettering((W * 0.76, H * 0.83), 'GINKGO HIGH', HEAVY, W * 0.36, 84, INK, (255, 244, 210), 8, on=d)
        board.paste('mural', art)

    def boards():
        x0, y0, x1, y1 = ramp('plate', (94, 62, 44), (72, 46, 34))
        draw.rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), outline=(222, 184, 110), width=7)
        ginkgo(draw, x0 + 92, y0 + 78, 52, GOLD)
        lettering((x0 + 570, y0 + 80), '私立 銀杏高等学校', ROUND, 800, 96, (250, 232, 190))
        x0, y0, x1, y1 = ramp('edge', (150, 34, 40), (120, 24, 34))
        for y in (y0 + 6, y1 - 13):
            draw.rectangle((x0, y, x1, y + 6), fill=(244, 200, 96))
        lettering((x0 + 624, y0 + 49), 'ぎんなんばし', ROUND, 560, 62, (255, 244, 214))
        for side in (x0 + 170, x0 + 1078):
            lettering((side, y0 + 49), '銀杏祭', HAND, 200, 54, (250, 210, 110))
        x0, y0, x1, y1 = RECTS['crest']
        draw.rectangle((x0, y0, x1, y1), fill=(30, 48, 96))
        draw.ellipse((x0 + 14, y0 + 14, x1 - 14, y1 - 14), fill=PAPER, outline=GOLD, width=12)
        ginkgo(draw, x0 + 128, y0 + 104, 76, GOLD, (150, 90, 20), 5)
        lettering((x0 + 128, y0 + 206), '高', ROUND, 60, 44, (30, 48, 96))
        x0, y0, x1, y1 = ramp('bath', (30, 66, 140), (22, 48, 110))
        lettering((x0 + 128, y0 + 128), 'ゆ', BRUSH, 190, 170, PAPER)
        for name, text, ground in (('curtain_a', 'たい焼き', (186, 52, 44)), ('curtain_b', 'お茶', (44, 96, 70))):
            x0, y0, x1, y1 = ramp(name, ground, tuple(int(c * 0.8) for c in ground))
            count = len(text)
            for i, letter in enumerate(text):
                lettering((x0 + 512 * (i + 0.5) / count, y0 + 62), letter, BRUSH, 100, 90, PAPER)
            for i in range(1, 4):
                draw.line([(x0 + 128 * i, y0 + 24), (x0 + 128 * i, y1)], fill=tuple(int(c * 0.5) for c in ground), width=5)
        x0, y0, x1, y1 = RECTS['clock']
        draw.rectangle((x0, y0, x1, y1), fill=(226, 214, 190))
        draw.ellipse((x0 + 6, y0 + 6, x1 - 7, y1 - 7), fill=(252, 250, 242), outline=(50, 44, 60), width=10)
        for i in range(12):
            a = 2 * math.pi * i / 12
            inner = 78 if i % 3 else 68
            draw.line([(x0 + 112 + math.sin(a) * inner, y0 + 112 - math.cos(a) * inner), (x0 + 112 + math.sin(a) * 92, y0 + 112 - math.cos(a) * 92)], fill=(50, 44, 60), width=8 if i % 3 else 13)
        draw.line([(x0 + 112, y0 + 112), (x0 + 112 + 44, y0 + 112 - 26)], fill=(50, 44, 60), width=13)
        draw.line([(x0 + 112, y0 + 112), (x0 + 112 - 20, y0 + 112 - 74)], fill=(50, 44, 60), width=9)
        draw.ellipse((x0 + 102, y0 + 102, x0 + 122, y0 + 122), fill=RED)
        x0, y0, x1, y1 = RECTS['train']
        draw.rectangle((x0, y0, x1, y1), fill=(18, 16, 22))
        lettering((x0 + 112, y0 + 32), '銀杏海岸', ROUND, 196, 42, (255, 176, 60))
        for name, title, small, ground, ink in (('poster_a', '合唱', '講堂 十時', (54, 120, 190), PAPER), ('poster_b', '将棋', '三年 二組', (250, 214, 110), INK), ('poster_c', '茶会', '和室 十三時', (110, 160, 90), PAPER)):
            x0, y0, x1, y1 = ramp(name, ground, tuple(int(c * 0.82) for c in ground))
            draw.rectangle((x0 + 9, y0 + 9, x1 - 10, y1 - 10), outline=ink, width=6)
            lettering((x0 + 128, y0 + 100), title, BRUSH, 200, 116, ink)
            lettering((x0 + 128, y0 + 206), small, HAND, 200, 44, ink)
        # The skin of a drum with its three commas.
        x0, y0, x1, y1 = RECTS['drum']
        draw.rectangle((x0, y0, x1, y1), fill=(120, 40, 34))
        draw.ellipse((x0 + 5, y0 + 5, x1 - 6, y1 - 6), fill=(244, 230, 200), outline=INK, width=9)
        for i in range(3):
            a = 2 * math.pi * i / 3
            for k in range(26):
                t = k / 25
                b, r, size = a + t * 1.75, 38 + 26 * t, 21 * (1 - t) ** 0.75 + 2
                px, py = x0 + 112 + math.cos(b) * r, y0 + 112 + math.sin(b) * r
                draw.ellipse((px - size, py - size, px + size, py + size), fill=INK)
        x0, y0, x1, y1 = ramp('matsuri', (226, 58, 48), (190, 36, 40))
        lettering((x0 + 112, y0 + 112), '祭', BRUSH, 190, 176, PAPER)
        x0, y0, x1, y1 = ramp('gym', (32, 58, 110), (24, 42, 84))
        draw.rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), outline=GOLD, width=8)
        lettering((x0 + 300, y0 + 96), '体育館', ROUND, 420, 120, PAPER)
        lettering((x0 + 630, y0 + 96), 'GYM', HEAVY, 200, 84, GOLD)
        x0, y0, x1, y1 = ramp('swans', (250, 246, 238), (226, 236, 244))
        draw.rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), outline=(232, 106, 138), width=9)
        lettering((x0 + 430, y0 + 80), 'スワンボート', ROUND, 640, 104, (40, 104, 170))
        draw.rounded_rectangle((x0 + 780, y0 + 34, x0 + 984, y0 + 126), 46, fill=(232, 106, 138))
        lettering((x0 + 882, y0 + 80), 'のりば', ROUND, 170, 62, PAPER)
        x0, y0, x1, y1 = ramp('letters', (246, 190, 60), (232, 150, 40))
        lettering((x0 + 384, y0 + 112), '銀杏祭', COMIC, 680, 180, (206, 40, 44), PAPER, 12, ((120, 50, 20), 9))

    def cuttings():
        """Paper cut out for the windows."""
        for name, ground in (('art_a', (250, 200, 212)), ('art_b', (196, 226, 246)), ('art_c', (252, 232, 170)), ('art_d', (204, 236, 200))):
            ramp(name, ground, ground)
        x0, y0, _, _ = RECTS['art_a']
        for k in range(5):
            a = 2 * math.pi * k / 5 - math.pi / 2
            px, py = x0 + 60 + math.cos(a) * 26, y0 + 96 + math.sin(a) * 26
            draw.ellipse((px - 20, py - 20, px + 20, py + 20), fill=(236, 76, 120))
        draw.ellipse((x0 + 46, y0 + 82, x0 + 74, y0 + 110), fill=(255, 226, 90))
        x0, y0, _, _ = RECTS['art_b']
        draw.polygon([(x0 + 60 + math.cos(-math.pi / 2 + math.pi * k / 5) * (50 if k % 2 == 0 else 21), y0 + 96 + math.sin(-math.pi / 2 + math.pi * k / 5) * (50 if k % 2 == 0 else 21)) for k in range(10)], fill=(255, 206, 60))
        x0, y0, _, _ = RECTS['art_c']
        draw.ellipse((x0 + 18, y0 + 72, x0 + 88, y0 + 120), fill=(230, 80, 60))
        draw.polygon([(x0 + 82, y0 + 96), (x0 + 110, y0 + 70), (x0 + 110, y0 + 122)], fill=(230, 80, 60))
        draw.ellipse((x0 + 32, y0 + 84, x0 + 44, y0 + 96), fill=(255, 255, 255))
        x0, y0, _, _ = RECTS['art_d']
        draw.ellipse((x0 + 20, y0 + 64, x0 + 100, y0 + 136), fill=(70, 62, 84))
        for ear in (22, 70):
            draw.polygon([(x0 + ear, y0 + 86), (x0 + ear + 6, y0 + 42), (x0 + ear + 30, y0 + 70)], fill=(70, 62, 84))
        for eye in (42, 68):
            draw.ellipse((x0 + eye, y0 + 88, x0 + eye + 12, y0 + 104), fill=(255, 226, 90))

    def notices():
        x0, y0, x1, y1 = ramp('map', (250, 240, 214), (240, 226, 190))
        draw.rectangle((x0 + 8, y0 + 8, x1 - 9, y1 - 9), outline=(120, 80, 50), width=10)
        lettering((x0 + 256, y0 + 52), '銀杏祭 案内図', ROUND, 420, 54, RED)
        draw.polygon([(x0 + 30, y0 + 300), (x0 + 480, y0 + 250), (x0 + 480, y0 + 350), (x0 + 30, y1 - 22)], fill=(110, 180, 214))
        draw.line([(x0 + 40, y0 + 270), (x0 + 480, y0 + 214)], fill=(230, 90, 60), width=20)
        rng = random.Random(2)
        for i in range(9):
            a, b = x0 + 44 + (i % 5) * 88, y0 + 100 + (i // 5) * 66
            draw.rounded_rectangle((a, b, a + 70, b + 44), 8, fill=rng.choice([(250, 180, 70), (240, 120, 130), (120, 190, 130), (130, 160, 220)]), outline=INK, width=4)
            lettering((a + 35, b + 22), str(i + 1), HEAVY, 40, 26, INK)
        x0, y0, x1, y1 = ramp('program', (34, 72, 60), (26, 56, 48))
        draw.rectangle((x0 + 7, y0 + 7, x1 - 8, y1 - 8), outline=(170, 120, 70), width=14)
        lettering((x0 + 256, y0 + 54), '本日の予定', HAND, 340, 58, (252, 240, 160))
        for i, (hour, what) in enumerate((('10:00', '開会式'), ('11:30', '吹奏楽部'), ('13:00', '仮装レース'), ('15:00', 'バンド大会'), ('18:00', '花火'))):
            y = y0 + 122 + i * 52
            lettering((x0 + 110, y), hour, HAND, 130, 40, (240, 244, 236))
            lettering((x0 + 330, y), what, HAND, 270, 44, [(250, 250, 244), (255, 200, 210)][i % 2])

    cloth('cloth_a', '1-A', 'おばけ屋敷', (98, 76, 150), (255, 226, 110), (54, 36, 92))
    cloth('cloth_b', '1-C', 'たこ焼き', (252, 206, 90), (196, 44, 40), (196, 44, 40))
    cloth('cloth_c', '2-A', 'ねこ喫茶', (250, 186, 206), (130, 44, 90), (214, 80, 130))
    cloth('cloth_d', '2-B', 'わなげ', (140, 212, 226), (26, 74, 130), (32, 110, 170))
    cloth('cloth_e', '3-A', '占いの館', (52, 60, 120), (255, 214, 120), (140, 80, 170))
    cloth('cloth_f', '3-D', 'クレープ', (252, 240, 214), (222, 84, 60), (110, 170, 90))
    drop('drop_a', '銀杏祭', '第四十二回', PAPER, RED)
    drop('drop_b', '祝全国大会', '吹奏楽部', (214, 52, 50), PAPER)
    drop('drop_c', '花火大会', '十八時より', (36, 62, 124), (255, 226, 130))
    drop('drop_d', '書道部', '大筆で書く', (250, 214, 90), INK)
    drop('balloon', '銀杏祭開催中', 'ようこそ', PAPER, RED)
    mural()
    boards()
    cuttings()
    notices()
    for i, name in enumerate(('mural', 'plate', 'cloth_a', 'cloth_b', 'cloth_c', 'cloth_d', 'cloth_e', 'cloth_f', 'map', 'letters')):
        board.wear(name, 3.5, i)
    board.save(OUTPUT)


if __name__ == '__main__':
    main()
