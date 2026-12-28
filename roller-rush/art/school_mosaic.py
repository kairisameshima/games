import sys
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'school_mosaic_signs_c.webp'
FONTS = Path('/tmp/rr-art/fonts')
SIZE = 2048

RECTS = {
    'mosaic_mural': (0, 0, 1536, 1382),
    'letter_gin': (1536, 0, 2048, 512),
    'letter_an': (1536, 512, 2048, 1024),
    'letter_sai': (1536, 1024, 2048, 1536),
    'class_1a': (0, 1382, 512, 1570),
    'class_2b': (512, 1382, 1024, 1570),
    'class_3c': (1024, 1382, 1536, 1570),
    'class_4d': (1536, 1536, 2048, 1724),
    'letter_s': (0, 1570, 256, 1858),
    'letter_c': (256, 1570, 512, 1858),
    'letter_h': (512, 1570, 768, 1858),
    'letter_o1': (768, 1570, 1024, 1858),
    'letter_o2': (1024, 1570, 1280, 1858),
    'letter_l': (1280, 1570, 1536, 1858),
    'lantern_matsuri': (1536, 1724, 1792, 1980),
}


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE, 1 - y1 / SIZE, x1 / SIZE, 1 - y0 / SIZE


def main() -> None:
    import random
    from PIL import Image, ImageDraw, ImageFont

    canvas = Image.new('RGB', (SIZE, SIZE), (235, 229, 212))
    draw = ImageDraw.Draw(canvas)

    def font(name: str, size: int):
        return ImageFont.truetype(str(FONTS / name), size)

    IMPACT = 'DelaGothicOne-Regular.ttf'
    CONDENSED = 'RocknRollOne-Regular.ttf'

    def box(name: str) -> tuple[int, int, int, int]:
        return RECTS[name]

    def mosaic_mural() -> None:
        """Thousands of small coloured paper squares (origami tsumugi mosaic): a gold ginkgo
        tree silhouette before a red sun, over blue waves, bordered like a sewn tapestry."""
        x0, y0, x1, y1 = box('mosaic_mural')
        w, h = x1 - x0, y1 - y0
        cell = 14
        rng = random.Random(77)
        sky_top, sky_bottom = (255, 205, 150), (255, 150, 120)
        sun_cx, sun_cy, sun_r = x0 + w * 0.5, y0 + h * 0.36, h * 0.22
        wave_y = y0 + h * 0.66
        trunk_x, trunk_top, trunk_bottom = x0 + w * 0.5, y0 + h * 0.62, y0 + h * 0.92
        # Ginkgo fan-shaped crown as a cloud of offset discs, so its silhouette is organic.
        blobs = [(trunk_x + rng.uniform(-w * 0.32, w * 0.32), y0 + h * (0.18 + 0.4 * rng.random()), w * rng.uniform(0.07, 0.16))
                 for _ in range(26)]
        for gy in range(0, h, cell):
            for gx in range(0, w, cell):
                px, py = x0 + gx, y0 + gy
                cx, cy = px + cell / 2, py + cell / 2
                t = (cy - y0) / h
                if cy < wave_y:
                    base = tuple(int(a + (b - a) * t / 0.66) for a, b in zip(sky_top, sky_bottom))
                else:
                    wt = (cy - wave_y) / (y1 - wave_y)
                    base = tuple(int(a + (b - a) * wt) for a, b in zip((60, 110, 200), (30, 70, 150)))
                    base = tuple(min(255, c + int(20 * abs(((cx - x0) / 24 + wt * 10) % 2 - 1))) for c in base)
                if (cx - sun_cx) ** 2 + (cy - sun_cy) ** 2 < sun_r ** 2:
                    base = (235, 70, 70)
                elif cy < trunk_bottom and abs(cx - trunk_x) < cell * 1.2 and cy > trunk_top:
                    base = (120, 80, 40)
                elif any((cx - bx) ** 2 + (cy - by) ** 2 < br ** 2 for bx, by, br in blobs):
                    base = (230, 180, 40) if rng.random() < 0.8 else (250, 210, 90)
                shade = rng.randint(-14, 14)
                tone = tuple(max(0, min(255, c + shade)) for c in base)
                draw.rectangle((px + 1, py + 1, px + cell - 1, py + cell - 1), fill=tone)
        draw.rectangle((x0, y0, x1, y1), outline=(90, 60, 40), width=10)
        for i in range(int(w / 40)):
            gx = x0 + 20 + i * 40
            draw.ellipse((gx - 5, y0 - 5, gx + 5, y0 + 5), outline=(120, 90, 60), width=3)

    def letter(name: str, ch: str, bg, fg) -> None:
        x0, y0, x1, y1 = box(name)
        draw.rectangle((x0, y0, x1, y1), fill=bg)
        f = font(IMPACT, int((y1 - y0) * 0.72))
        draw.text(((x0 + x1) / 2, (y0 + y1) / 2), ch, font=f, fill=fg, anchor='mm')
        draw.rectangle((x0 + 8, y0 + 8, x1 - 8, y1 - 8), outline=fg, width=6)

    def class_plaque(name: str, text: str) -> None:
        x0, y0, x1, y1 = box(name)
        draw.rectangle((x0, y0, x1, y1), fill=(250, 247, 236))
        f = font(CONDENSED, int((y1 - y0) * 0.56))
        draw.text(((x0 + x1) / 2, (y0 + y1) / 2), text, font=f, fill=(40, 60, 90), anchor='mm')
        draw.rectangle((x0 + 4, y0 + 4, x1 - 4, y1 - 4), outline=(40, 60, 90), width=3)

    mosaic_mural()
    letter('letter_gin', '銀', (205, 40, 40), (255, 250, 235))
    letter('letter_an', '杏', (40, 70, 150), (255, 250, 235))
    letter('letter_sai', '祭', (230, 170, 30), (40, 30, 20))
    class_plaque('class_1a', '1年A組')
    class_plaque('class_2b', '2年B組')
    class_plaque('class_3c', '3年C組')
    class_plaque('class_4d', '4年D組')
    for name, ch in [('letter_s', 'S'), ('letter_c', 'C'), ('letter_h', 'H'), ('letter_o1', 'O'), ('letter_o2', 'O'), ('letter_l', 'L')]:
        letter(name, ch, (40, 60, 95), (255, 250, 235))

    x0, y0, x1, y1 = box('lantern_matsuri')
    draw.rectangle((x0, y0, x1, y1), fill=(225, 55, 45))
    f = font(IMPACT, int((y1 - y0) * 0.68))
    draw.text(((x0 + x1) / 2, (y0 + y1) / 2), '祭', font=f, fill=(20, 15, 10), anchor='mm')
    draw.rectangle((x0 + 6, y0 + 6, x1 - 6, y1 - 6), outline=(20, 15, 10), width=5)

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUTPUT, quality=90, method=6)
    print(f'ATLAS {OUTPUT.name} {OUTPUT.stat().st_size // 1024}KB', file=sys.stderr)


if __name__ == '__main__':
    main()
