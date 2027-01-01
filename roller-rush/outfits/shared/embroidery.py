from functools import cache

import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

from outfits.shared.blackbox_pattern import curve

# Pixels for one repeat, and its height as a share of its width.
WIDE, TALL = 1024, 1.20
# One half of a repeat, from the middle of a fleur to the middle of the gap. Each line is mirrored.
SCROLLS = (
    ((0.0, 1.16), (0.045, 1.05), (0.068, 0.97), (0.048, 0.88), (0.0, 0.82)),
    ((0.030, 0.84), (0.085, 0.93), (0.150, 0.93), (0.172, 0.86), (0.128, 0.80), (0.060, 0.79)),
    ((0.0, 0.82), (0.030, 0.72), (0.085, 0.69), (0.090, 0.62), (0.035, 0.58), (0.0, 0.50)),
    ((0.0, 0.50), (0.050, 0.38), (0.046, 0.26), (0.0, 0.06)),
    ((0.060, 0.60), (0.150, 0.70), (0.250, 0.66), (0.280, 0.55), (0.220, 0.47), (0.150, 0.51), (0.170, 0.58), (0.210, 0.57)),
    ((0.040, 0.36), (0.120, 0.42), (0.200, 0.38), (0.235, 0.27), (0.180, 0.19), (0.110, 0.22), (0.125, 0.29), (0.165, 0.29)),
    ((0.270, 0.60), (0.330, 0.72), (0.410, 0.74), (0.435, 0.66), (0.385, 0.61), (0.350, 0.64)),
    ((0.235, 0.27), (0.300, 0.36), (0.380, 0.40), (0.450, 0.34), (0.440, 0.25), (0.380, 0.23), (0.360, 0.29)),
    ((0.500, 0.82), (0.458, 0.73), (0.470, 0.62), (0.500, 0.54)),
    ((0.500, 0.54), (0.452, 0.48), (0.462, 0.40), (0.500, 0.18)),
    ((0.215, 0.19), (0.300, 0.14), (0.400, 0.15), (0.500, 0.18)),
)


@cache
def tile(half: float) -> np.ndarray:
    """One repeat as 0 to 1, row 0 at the foot. `half` is half the width of a thread, as a share of the repeat."""
    picture = Image.new('L', (WIDE * 3, round(WIDE * TALL)))
    pen = ImageDraw.Draw(picture)
    for line in SCROLLS:
        path = curve(list(line), 90)
        for sign in (1, -1):
            for shift in (0, 1, 2, 3):
                for x, y in path:
                    u, v, r = (sign * x + shift) * WIDE, y * WIDE, half * WIDE
                    pen.ellipse((u - r, v - r, u + r, v + r), fill=255)
    return np.asarray(picture, dtype=float)[:, WIDE:2 * WIDE] / 255


def scrolls(u: np.ndarray, v: np.ndarray, repeat: float, half: float = 0.014) -> np.ndarray:
    """1 on the threads. `u` runs along the edge and `v` away from it, both in metres like `repeat`."""
    drawn = tile(half)
    rows, columns = v / repeat * WIDE, (u / repeat % 1) * WIDE
    inside = (rows >= 0) & (rows < len(drawn) - 1)
    return np.where(inside, ndimage.map_coordinates(drawn, [np.clip(rows, 0, len(drawn) - 1), columns], order=1, mode='grid-wrap'), 0.0)
