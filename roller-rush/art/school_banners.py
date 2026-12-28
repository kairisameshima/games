import sys
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'school_banners_signs_c.webp'
FONTS = Path('/tmp/rr-art/fonts')
SIZE = 2048

_TEXT_W = 300
RECTS = {
    'banner_bunka': (0, 0, _TEXT_W, SIZE), 'banner_engeki': (_TEXT_W, 0, _TEXT_W * 2, SIZE),
    'banner_suisou': (_TEXT_W * 2, 0, _TEXT_W * 3, SIZE), 'banner_obake': (_TEXT_W * 3, 0, _TEXT_W * 4, SIZE),
    'banner_kissa': (_TEXT_W * 4, 0, _TEXT_W * 5, SIZE),
    'icon_star': (1500, 0, 1774, 683), 'icon_cat': (1774, 0, 2048, 683),
    'icon_fox': (1500, 683, 1774, 1366), 'icon_fish': (1774, 683, 2048, 1366),
    'icon_flower': (1500, 1366, 1774, 2048), 'icon_sun': (1774, 1366, 2048, 2048),
}

# Each banner column rotates through this list of background colours, matching the pillar it hangs from.
BANNER_COLORS = [(210, 40, 40), (30, 60, 150), (235, 180, 30), (245, 245, 235), (30, 130, 90)]


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) for a region, V flipped so it matches Blender's bottom-left UV origin."""
    x0, y0, x1, y1 = RECTS[name]
    return x0 / SIZE, 1 - y1 / SIZE, x1 / SIZE, 1 - y0 / SIZE


def main() -> None:
    from PIL import Image, ImageDraw, ImageFont

    canvas = Image.new('RGB', (SIZE, SIZE), (235, 229, 212))
    draw = ImageDraw.Draw(canvas)
    IMPACT = 'DelaGothicOne-Regular.ttf'

    def font(size: int):
        return ImageFont.truetype(str(FONTS / IMPACT), size)

    def box(name: str) -> tuple[int, int, int, int]:
        return RECTS[name]

    def ink_for(bg: tuple[int, int, int]) -> tuple[int, int, int]:
        return (255, 250, 235) if sum(bg) < 420 else (30, 25, 20)

    def text_banner(name: str, text: str, bg: tuple[int, int, int]) -> None:
        x0, y0, x1, y1 = box(name)
        w, h = x1 - x0, y1 - y0
        draw.rectangle((x0, y0, x1, y1), fill=bg)
        ink = ink_for(bg)
        n = len(text)
        size = int(w * 0.78)
        f = font(size)
        row_h = (h - 60) / n
        for i, ch in enumerate(text):
            cy = y0 + 30 + row_h * (i + 0.5)
            draw.text(((x0 + x1) / 2, cy), ch, font=f, fill=ink, anchor='mm', stroke_width=max(2, size // 20),
                       stroke_fill=(255, 250, 235) if ink != (255, 250, 235) else (30, 25, 20))
        draw.rectangle((x0 + 10, y0 + 10, x1 - 10, y1 - 10), outline=ink, width=4)
        for gy in (y0 + 24, y1 - 24):
            draw.ellipse(((x0 + x1) / 2 - 12, gy - 12, (x0 + x1) / 2 + 12, gy + 12), outline=ink, width=4)

    def icon(name: str, draw_shape) -> None:
        x0, y0, x1, y1 = box(name)
        draw.rectangle((x0, y0, x1, y1), fill=(248, 244, 232))
        draw_shape(x0, y0, x1, y1)
        draw.rectangle((x0 + 6, y0 + 6, x1 - 6, y1 - 6), outline=(60, 50, 40), width=4)

    def star_shape(x0, y0, x1, y1):
        import math
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        r1, r2 = (x1 - x0) * 0.42, (x1 - x0) * 0.17
        pts = []
        for i in range(10):
            a = -math.pi / 2 + i * math.pi / 5
            r = r1 if i % 2 == 0 else r2
            pts.append((cx + math.cos(a) * r, cy + math.sin(a) * r))
        draw.polygon(pts, fill=(235, 180, 30))

    def cat_shape(x0, y0, x1, y1):
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        r = (x1 - x0) * 0.32
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(60, 55, 60))
        draw.polygon([(cx - r * 0.8, cy - r * 0.6), (cx - r * 1.3, cy - r * 1.7), (cx - r * 0.1, cy - r * 0.9)], fill=(60, 55, 60))
        draw.polygon([(cx + r * 0.8, cy - r * 0.6), (cx + r * 1.3, cy - r * 1.7), (cx + r * 0.1, cy - r * 0.9)], fill=(60, 55, 60))
        for sx in (-1, 1):
            draw.polygon([(cx + sx * r * 0.65, cy - r * 0.9), (cx + sx * r * 1.0, cy - r * 1.5), (cx + sx * r * 0.2, cy - r * 1.1)], fill=(235, 180, 30))
        for sx in (-1, 1):
            draw.ellipse((cx + sx * r * 0.42 - r * 0.12, cy - r * 0.08, cx + sx * r * 0.42 + r * 0.12, cy + r * 0.16), fill=(248, 244, 232))

    def fox_shape(x0, y0, x1, y1):
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        r = (x1 - x0) * 0.34
        draw.polygon([(cx - r, cy + r * 0.3), (cx, cy - r), (cx + r, cy + r * 0.3), (cx + r * 0.6, cy + r), (cx - r * 0.6, cy + r)], fill=(225, 110, 40))
        draw.polygon([(cx - r * 0.3, cy - r * 0.1), (cx, cy - r * 0.7), (cx + r * 0.3, cy - r * 0.1)], fill=(248, 244, 232))
        for sx in (-1, 1):
            draw.ellipse((cx + sx * r * 0.38 - r * 0.1, cy - r * 0.05, cx + sx * r * 0.38 + r * 0.1, cy + r * 0.18), fill=(30, 25, 20))

    def fish_shape(x0, y0, x1, y1):
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        r = (x1 - x0) * 0.34
        draw.ellipse((cx - r, cy - r * 0.55, cx + r * 0.6, cy + r * 0.55), fill=(70, 150, 210))
        draw.polygon([(cx + r * 0.55, cy - r * 0.5), (cx + r * 1.2, cy), (cx + r * 0.55, cy + r * 0.5)], fill=(70, 150, 210))
        draw.ellipse((cx - r * 0.75, cy - r * 0.15, cx - r * 0.55, cy + r * 0.05), fill=(30, 25, 20))

    def flower_shape(x0, y0, x1, y1):
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        r = (x1 - x0) * 0.3
        import math
        for i in range(6):
            a = i * math.pi / 3
            px, py = cx + r * 0.75 * __import__('math').cos(a), cy + r * 0.75 * __import__('math').sin(a)
            draw.ellipse((px - r * 0.42, py - r * 0.42, px + r * 0.42, py + r * 0.42), fill=(230, 110, 150))
        draw.ellipse((cx - r * 0.38, cy - r * 0.38, cx + r * 0.38, cy + r * 0.38), fill=(235, 180, 30))

    def sun_shape(x0, y0, x1, y1):
        cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
        r = (x1 - x0) * 0.26
        import math
        for i in range(12):
            a = i * math.pi / 6
            x2, y2 = cx + math.cos(a) * r * 1.55, cy + math.sin(a) * r * 1.55
            draw.line((cx, cy, x2, y2), fill=(235, 150, 30), width=int(r * 0.22))
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=(245, 190, 40))

    text_banner('banner_bunka', '文化祭', BANNER_COLORS[0])
    text_banner('banner_engeki', '演劇部', BANNER_COLORS[1])
    text_banner('banner_suisou', '吹奏楽', BANNER_COLORS[2])
    text_banner('banner_obake', 'お化け屋敷', BANNER_COLORS[3])
    text_banner('banner_kissa', '喫茶店', BANNER_COLORS[4])
    icon('icon_star', star_shape)
    icon('icon_cat', cat_shape)
    icon('icon_fox', fox_shape)
    icon('icon_fish', fish_shape)
    icon('icon_flower', flower_shape)
    icon('icon_sun', sun_shape)

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(OUTPUT, quality=90, method=6)
    print(f'ATLAS {OUTPUT.name} {OUTPUT.stat().st_size // 1024}KB', file=sys.stderr)


if __name__ == '__main__':
    main()
