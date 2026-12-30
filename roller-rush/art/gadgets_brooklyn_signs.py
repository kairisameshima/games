import math
import random
import sys
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'gadgets_brooklyn_signs_c.webp'
FONTS = Path('/tmp/rr-art/fonts')
SIZE = 2048

# Named regions in the atlas, pixel (x0, y0, x1, y1), origin top-left.
RECTS = {
    'wall_graffiti': (0, 0, 1024, 960),
    'truck':         (1024, 0, 1600, 960),
    'hoarding':      (0, 960, 576, 1920),
    'pad':           (1600, 0, 2048, 448),
    'pizza_top':     (1600, 448, 2048, 896),
    'gate_wide':     (576, 960, 1600, 1216),
    'gate_a':        (576, 1216, 1088, 1536),
    'crawl':         (1088, 1216, 1600, 1536),
    'start':         (576, 1536, 1600, 1856),
    'pizza_side':    (1600, 896, 2048, 992),
    'closed':        (1600, 992, 2048, 1216),
}


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE, 1 - y1 / SIZE, x1 / SIZE, 1 - y0 / SIZE


def main() -> None:
    from PIL import Image, ImageDraw, ImageFilter, ImageFont
    import numpy as np

    canvas = Image.new('RGB', (SIZE, SIZE), (40, 34, 46))
    BLOCK, HEAVY, ROUND, BRUSH = 'Bungee-Regular.ttf', 'Poppins-ExtraBold.ttf', 'DelaGothicOne-Regular.ttf', 'PottaOne-Regular.ttf'

    def fitted(face, text, width, height):
        size = int(height * 1.4)
        while size > 8:
            font = ImageFont.truetype(str(FONTS / face), size)
            left, top, right, bottom = font.getbbox(text)
            if right - left <= width and bottom - top <= height:
                return font
            size -= 2
        return font

    def lettering(d, center, text, face, width, height, fill, edge=None, stroke=0):
        d.text(center, text, font=fitted(face, text, width, height), fill=fill, anchor='mm', stroke_width=stroke, stroke_fill=edge)

    def piece(image, center, text, width, height, top, bottom, outline=(22, 14, 40), halo=(255, 255, 255), depth=(200, 30, 100), tilt=0.0):
        """A graffiti name: letters with a fade, a thick outline, a block shadow, a halo, and light spots."""
        w, h = image.size
        font = fitted(BRUSH, text, width, height)
        stroke = max(8, int(height * 0.055))

        def mask(grow, dx=0, dy=0):
            layer = Image.new('L', (w, h), 0)
            ImageDraw.Draw(layer).text((center[0] + dx, center[1] + dy), text, font=font, fill=255, anchor='mm', stroke_width=grow)
            return layer.rotate(tilt, center=center, resample=Image.BICUBIC)

        image.paste(halo, (0, 0), mask(stroke * 3, stroke, stroke))
        for i in range(stroke * 2, 0, -2):
            image.paste(outline if i > stroke * 2 - 3 else depth, (0, 0), mask(stroke, i, i))
        image.paste(outline, (0, 0), mask(stroke))
        fade = np.linspace(0, 1, h)[:, None, None]
        low, high = (center[1] - height / 2) / h, (center[1] + height / 2) / h
        fade = np.clip((fade - low) / (high - low), 0, 1)
        colors = np.asarray(top) * (1 - fade) + np.asarray(bottom) * fade
        image.paste(Image.fromarray(np.broadcast_to(colors, (h, w, 3)).astype(np.uint8)), (0, 0), mask(0))
        shine = Image.new('L', (w, h), 0)
        d = ImageDraw.Draw(shine)
        rng = random.Random(len(text) * 7)
        for _ in range(len(text) * 3):
            x, y, r = center[0] + (rng.random() - 0.5) * width, center[1] - rng.random() * height * 0.34, rng.randint(5, 13)
            d.ellipse((x - r, y - r, x + r, y + r), fill=235)
        inside = np.minimum(np.asarray(shine), np.asarray(mask(0)))
        image.paste((255, 255, 255), (0, 0), Image.fromarray(inside))

    def bricks(w, h, tint, seed):
        rng = np.random.default_rng(seed)
        image = Image.new('RGB', (w, h), tuple(int(c * 0.62) for c in tint))
        d = ImageDraw.Draw(image)
        for row, y in enumerate(range(0, h, 26)):
            for x in range(-30 * (row % 2), w, 60):
                shade = 0.86 + rng.random() * 0.26
                d.rectangle((x + 2, y + 2, x + 57, y + 23), fill=tuple(min(255, int(c * shade)) for c in tint))
        return image

    def splats(image, seed, tints, count):
        d, rng = ImageDraw.Draw(image), random.Random(seed)
        w, h = image.size
        for _ in range(count):
            x, y, r, tint = rng.uniform(0, w), rng.uniform(0, h * 0.8), rng.uniform(8, 34), rng.choice(tints)
            d.ellipse((x - r, y - r, x + r, y + r), fill=tint)
            d.line([(x, y), (x, y + r * rng.uniform(1.5, 5))], fill=tint, width=max(3, int(r * 0.3)))

    def paste(name, image):
        x0, y0, x1, y1 = RECTS[name]
        canvas.paste(image.resize((x1 - x0, y1 - y0), Image.LANCZOS), (x0, y0))

    def wall_graffiti():
        # Its left and right edges meet the next module, so both stay plain brick.
        image = bricks(1024, 960, (150, 66, 52), 1)
        blob = Image.new('L', image.size, 0)
        d = ImageDraw.Draw(blob)
        rng = random.Random(6)
        for i in range(26):
            x, y, r = 130 + i * 30, 470 + math.sin(i * 0.8) * 150, rng.uniform(110, 170)
            d.ellipse((x - r * 0.7, y - r, x + r * 0.7, y + r), fill=255)
        fill = Image.new('RGB', image.size, (32, 140, 176))
        d = ImageDraw.Draw(fill)
        for i in range(40):
            d.line([(i * 70 - 900, 960), (i * 70, 0)], fill=(44, 176, 190) if i % 2 else (26, 104, 168), width=26)
        image.paste(fill, (0, 0), blob.filter(ImageFilter.GaussianBlur(3)))
        splats(image, 9, [(255, 210, 70), (255, 110, 160), (120, 230, 160)], 16)
        piece(image, (512, 440), 'RUSH', 760, 330, (255, 232, 90), (255, 92, 60), depth=(110, 30, 130), tilt=3)
        piece(image, (430, 800), 'BKLYN', 420, 120, (150, 250, 220), (40, 150, 210), depth=(24, 40, 110), tilt=-3)
        paste('wall_graffiti', image)

    def truck():
        # A roll-up door: slats, a graffiti name, and the cross that every wall in the way carries.
        image = Image.new('RGB', (576, 960), (232, 226, 214))
        d = ImageDraw.Draw(image)
        for y in range(0, 960, 44):
            d.rectangle((0, y, 576, y + 5), fill=(168, 160, 152))
            d.rectangle((0, y + 6, 576, y + 11), fill=(250, 246, 238))
        splats(image, 3, [(255, 110, 160), (80, 200, 220), (255, 200, 60)], 12)
        piece(image, (288, 190), 'YO!', 380, 210, (255, 140, 200), (150, 60, 230), depth=(30, 20, 90), tilt=5)
        piece(image, (288, 800), 'FUHGEDDABOUDIT', 520, 110, (120, 240, 255), (30, 120, 230), depth=(20, 30, 90))
        d = ImageDraw.Draw(image)
        d.ellipse((124, 330, 452, 658), fill=(250, 248, 240), outline=(30, 26, 40), width=12)
        for a, b in (((206, 412), (370, 576)), ((370, 412), (206, 576))):
            d.line([a, b], fill=(222, 40, 44), width=54)
        paste('truck', image)

    def hoarding():
        # A giant pigeon in a hard hat holds the sign with the cross.
        image = Image.new('RGB', (576, 960), (250, 176, 60))
        d = ImageDraw.Draw(image)
        for i in range(24):
            a0, a1 = 2 * math.pi * i / 24, 2 * math.pi * (i + 1) / 24
            if i % 2:
                d.polygon([(288, 420), (288 + math.cos(a0) * 1100, 420 + math.sin(a0) * 1100), (288 + math.cos(a1) * 1100, 420 + math.sin(a1) * 1100)], fill=(255, 130, 74))
        ink = (28, 20, 48)
        d.polygon([(70, 960), (56, 690), (130, 470), (180, 330), (196, 190), (290, 130), (392, 190), (404, 330), (460, 480), (520, 700), (506, 960)], fill=(104, 128, 172), outline=ink, width=14)
        d.polygon([(182, 330), (404, 330), (440, 430), (148, 430)], fill=(44, 196, 172))
        d.polygon([(148, 430), (440, 430), (462, 490), (124, 490)], fill=(204, 84, 184))
        d.ellipse((204, 214, 278, 288), fill=(255, 250, 240), outline=ink, width=9)
        d.ellipse((310, 214, 384, 288), fill=(255, 250, 240), outline=ink, width=9)
        d.ellipse((232, 240, 262, 270), fill=ink)
        d.ellipse((326, 240, 356, 270), fill=ink)
        d.polygon([(262, 288), (328, 288), (295, 352)], fill=(255, 196, 70), outline=ink, width=9)
        d.pieslice((176, 50, 414, 300), 180, 360, fill=(255, 226, 60), outline=ink, width=12)
        d.rounded_rectangle((150, 164, 440, 196), 14, fill=(255, 226, 60), outline=ink, width=10)
        d.ellipse((128, 500, 448, 820), fill=(250, 248, 240), outline=ink, width=14)
        for a, b in (((210, 582), (366, 738)), ((366, 582), (210, 738))):
            d.line([a, b], fill=(222, 40, 44), width=54)
        for x in (106, 408):
            d.ellipse((x, 610, x + 64, 710), fill=(104, 128, 172), outline=ink, width=10)
        d.rectangle((0, 850, 576, 960), fill=(28, 20, 48))
        lettering(d, (288, 904), 'NO SKATING THRU', HEAVY, 520, 56, (255, 226, 60))
        paste('hoarding', image)

    def pad():
        image = Image.new('RGB', (448, 448), (30, 34, 60))
        d = ImageDraw.Draw(image)
        d.ellipse((4, 4, 444, 444), fill=(234, 176, 60), outline=(120, 76, 20), width=10)
        d.ellipse((44, 44, 404, 404), fill=(250, 206, 96), outline=(150, 96, 26), width=7)
        for i in range(48):
            a = 2 * math.pi * i / 48
            d.line([(224 + math.cos(a) * 186, 224 + math.sin(a) * 186), (224 + math.cos(a) * 212, 224 + math.sin(a) * 212)], fill=(120, 76, 20), width=6)
        # An arrow up in the middle, like on the pads of the other places.
        d.polygon([(224, 78), (340, 214), (270, 214), (270, 300), (178, 300), (178, 214), (108, 214)], fill=(26, 90, 180), outline=(20, 30, 70), width=8)
        lettering(d, (224, 344), 'BOING', BLOCK, 200, 52, (190, 40, 44))
        paste('pad', image)

    def pizza():
        image = Image.new('RGB', (448, 448), (242, 232, 212))
        d = ImageDraw.Draw(image)
        d.rectangle((14, 14, 434, 434), outline=(206, 44, 40), width=9)
        d.ellipse((94, 80, 354, 340), fill=(206, 130, 60))
        d.ellipse((112, 98, 336, 322), fill=(250, 200, 84))
        for k in range(9):
            a = k * 2.4
            x, y = 224 + math.cos(a) * 32 * math.sqrt(k), 210 + math.sin(a) * 32 * math.sqrt(k)
            d.ellipse((x - 17, y - 17, x + 17, y + 17), fill=(200, 46, 36))
        lettering(d, (224, 386), "NONNA'S", BLOCK, 330, 54, (206, 44, 40))
        paste('pizza_top', image)
        image = Image.new('RGB', (448, 96), (232, 220, 196))
        d = ImageDraw.Draw(image)
        d.rectangle((0, 0, 448, 9), fill=(206, 44, 40))
        lettering(d, (224, 54), 'PIZZA  PIZZA  PIZZA', BLOCK, 420, 40, (206, 44, 40))
        paste('pizza_side', image)

    def gates():
        image = Image.new('RGB', (1024, 256), (22, 20, 28))
        d = ImageDraw.Draw(image)
        d.rectangle((0, 14, 1024, 21), fill=(250, 250, 250))
        for i, (letter, tint) in enumerate([('R', (244, 196, 32)), ('U', (30, 92, 190)), ('S', (218, 52, 44)), ('H', (34, 142, 72))]):
            x = 82 + i * 116
            d.ellipse((x - 48, 86, x + 48, 182), fill=tint)
            lettering(d, (x, 134), letter, HEAVY, 60, 52, (24, 20, 28) if i == 0 else (255, 255, 255))
        lettering(d, (740, 104), 'MIND YOUR HEAD', HEAVY, 500, 58, (255, 255, 255))
        lettering(d, (740, 184), 'DOWNTOWN  &  THE BEACH', HEAVY, 500, 36, (255, 206, 90))
        paste('gate_wide', image)
        image = Image.new('RGB', (512, 320), (246, 132, 34))
        d = ImageDraw.Draw(image)
        d.rounded_rectangle((12, 12, 500, 308), 26, outline=(24, 18, 28), width=12)
        lettering(d, (256, 104), 'LOW', BLOCK, 380, 120, (24, 18, 28))
        lettering(d, (256, 226), 'BRIDGE', BLOCK, 420, 86, (24, 18, 28))
        paste('gate_a', image)
        image = Image.new('RGB', (512, 320), (20, 92, 64))
        d = ImageDraw.Draw(image)
        d.rectangle((14, 14, 498, 306), outline=(250, 246, 232), width=9)
        lettering(d, (256, 106), 'SIDEWALK', BLOCK, 440, 76, (250, 246, 232))
        lettering(d, (256, 206), 'SHED', BLOCK, 300, 84, (255, 200, 70))
        d.polygon([(226, 262), (286, 262), (256, 296)], fill=(255, 200, 70))
        paste('crawl', image)
        image = Image.new('RGB', (1024, 320), (196, 26, 34))
        d = ImageDraw.Draw(image)
        d.rectangle((16, 16, 1008, 304), outline=(255, 214, 110), width=12)
        lettering(d, (512, 128), 'BROOKLYN', BLOCK, 880, 130, (255, 246, 224), (110, 8, 20), 6)
        lettering(d, (512, 248), 'START HERE, GO ANYWHERE', HEAVY, 860, 50, (255, 214, 110))
        paste('start', image)
        image = Image.new('RGB', (448, 224), (250, 248, 240))
        d = ImageDraw.Draw(image)
        d.rectangle((8, 8, 440, 216), outline=(24, 18, 28), width=9)
        lettering(d, (224, 78), 'STREET', BLOCK, 360, 66, (24, 18, 28))
        lettering(d, (224, 158), 'CLOSED', BLOCK, 380, 70, (222, 40, 44))
        paste('closed', image)

    wall_graffiti()
    truck()
    hoarding()
    pad()
    pizza()
    gates()
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUTPUT, quality=88, method=6)
    print(f'ATLAS {OUTPUT.name} {OUTPUT.stat().st_size // 1024}KB', file=sys.stderr)


if __name__ == '__main__':
    main()
