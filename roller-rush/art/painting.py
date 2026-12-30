"""Paints the atlases with the lettering and pictures of a place. It needs Pillow and numpy, which Blender does not have, so import it only where something is painted."""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont

FONTS = Path('/tmp/rr-art/fonts')
BLOCK, HEAVY, ROUND, BRUSH = 'Bungee-Regular.ttf', 'Poppins-ExtraBold.ttf', 'DelaGothicOne-Regular.ttf', 'PottaOne-Regular.ttf'
Tint = tuple[int, int, int]


def fitted(face: str, text: str, width: float, height: float) -> ImageFont.FreeTypeFont:
    """The largest size at which a line fits into a box."""
    size = int(height)
    while True:
        font = ImageFont.truetype(str(FONTS / face), size)
        left, top, right, bottom = font.getbbox(text)
        if size <= 8 or (right - left <= width and bottom - top <= height):
            return font
        size -= 2


class Board:
    """A square canvas with named regions, each given as the pixels (x0, y0, x1, y1) from the top left."""

    def __init__(self, rects: dict[str, tuple[int, int, int, int]], size: int, ground: Tint) -> None:
        self.rects = rects
        self.canvas = Image.new('RGB', (size, size), ground)
        self.draw = ImageDraw.Draw(self.canvas)

    def lettering(self, center, text: str, face: str, width: float, height: float, fill, edge=None, stroke: int = 0, shadow=None, on=None) -> None:
        """One line of text around a point. `shadow` is a colour and how many pixels it lies off, and `on` something else to draw on."""
        on = on or self.draw
        font = fitted(face, text, width, height)
        if shadow:
            on.text((center[0] + shadow[1], center[1] + shadow[1]), text, font=font, fill=shadow[0], anchor='mm', stroke_width=stroke, stroke_fill=shadow[0])
        on.text(center, text, font=font, fill=fill, anchor='mm', stroke_width=stroke, stroke_fill=edge)

    def ramp(self, name: str, top: Tint, bottom: Tint) -> tuple[int, int, int, int]:
        """Fills a region from one colour to another."""
        x0, y0, x1, y1 = self.rects[name]
        for y in range(y0, y1):
            t = (y - y0) / (y1 - y0)
            self.draw.line([(x0, y), (x1 - 1, y)], fill=tuple(round(a + (b - a) * t) for a, b in zip(top, bottom)))
        return x0, y0, x1, y1

    def wear(self, name: str, amount: float, seed: int) -> None:
        """Roughens a region, so that flat paint does not look printed."""
        x0, y0, x1, y1 = self.rects[name]
        region = np.asarray(self.canvas.crop((x0, y0, x1, y1)), dtype=np.float32)
        noise = np.random.default_rng(seed).normal(0, amount, (*region.shape[:2], 1))
        self.canvas.paste(Image.fromarray(np.clip(region + noise, 0, 255).astype(np.uint8)), (x0, y0))

    def paste(self, name: str, picture: Image.Image) -> None:
        """Puts a picture that was drawn larger into a region."""
        x0, y0, x1, y1 = self.rects[name]
        self.canvas.paste(picture.resize((x1 - x0, y1 - y0), Image.Resampling.LANCZOS), (x0, y0))

    def save(self, path: Path) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        self.canvas.save(path, quality=90, method=6)
        print(f'ATLAS {path.name} {path.stat().st_size // 1024}KB', file=sys.stderr)
