"""The name over the entrance of the aquarium. Run with Pillow: `uv run --with pillow python art/aquarium_signs.py`. The signs inside are in `oceanarium_signs.py`."""
import random
import sys
from pathlib import Path

ART = Path(__file__).parent
OUTPUT = ART.parent / 'src' / 'assets' / 'tex' / 'aquarium_signs_c.webp'
FONTS = Path('/tmp/rr-art/fonts')
WIDE, TALL = 2048, 768


def uv(name: str) -> tuple[float, float, float, float]:
    """(u0, v0, u1, v1) of a region. There is only one, and it fills the picture."""
    assert name == 'facade_title'
    return 0.0, 0.0, 1.0, 1.0


def main() -> None:
    from PIL import Image, ImageDraw, ImageFilter, ImageFont

    canvas = Image.new('RGB', (WIDE, TALL))
    draw = ImageDraw.Draw(canvas)
    for row in range(TALL):
        t = row / TALL
        draw.line([(0, row), (WIDE, row)], fill=tuple(int(a + (b - a) * t) for a, b in zip((20, 150, 170), (4, 24, 48))))
    # A sweep of light shafts behind the lettering.
    for i in range(6):
        cx = WIDE * (0.08 + i * 0.17)
        draw.polygon([(cx - 40, 0), (cx + 40, 0), (cx + 140, TALL), (cx - 140, TALL)], fill=(34, 180, 190))
    canvas = canvas.filter(ImageFilter.GaussianBlur(6))
    draw = ImageDraw.Draw(canvas)
    rng = random.Random(101)
    for _ in range(46):
        cx, cy, r = rng.uniform(0, WIDE), rng.uniform(0, TALL), rng.uniform(2, 10)
        draw.ellipse((cx - r, cy - r, cx + r, cy + r), outline=(180, 235, 235), width=2)
    for text, face, size, y, fill, edge, stroke in (
        ('AQUARIUM', 'DelaGothicOne-Regular.ttf', 190, 0.36, (255, 255, 255), (10, 60, 80), 10), ('水族館', 'YuseiMagic-Regular.ttf', 118, 0.74, (255, 236, 150), (70, 40, 10), 8),
    ):
        draw.text((WIDE / 2, TALL * y), text, font=ImageFont.truetype(str(FONTS / face), size), fill=fill, anchor='mm', stroke_width=stroke, stroke_fill=edge)
    canvas.save(OUTPUT, quality=92, method=6)
    print(f'ATLAS {OUTPUT.name} {OUTPUT.stat().st_size // 1024}KB', file=sys.stderr)


if __name__ == '__main__':
    main()
