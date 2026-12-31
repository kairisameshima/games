"""Paint shared between `mirage` and `miragenight`, matched to the approved reference: a
warm sand and terracotta desert palette with bronze metalwork and turquoise beads."""
import numpy as np

from atlas import blend, fractal, rgb, step
from designs import flat

LINEN = rgb(0xD8B48C)
BRONZE = rgb(0xC08652)
DEEP_BROWN = rgb(0x2A1C14)
TURQUOISE = rgb(0x4FC9BE)


def sunburst(u: np.ndarray, v: np.ndarray) -> np.ndarray:
    """1 along rays spreading from the centre, for a stamped sun medallion."""
    a = np.arctan2(v, u)
    rays = np.abs(np.sin(a * 10)) ** 6
    return rays * step(0.90, 0.30, np.hypot(u, v))


def sand_linen(p: np.ndarray) -> np.ndarray:
    """Warm, loosely woven sand-coloured linen: the poncho and the harem pants."""
    weave = fractal(p * [1, 1, 0.6], 340, 2)
    return blend(flat(LINEN, p, 0.06, 60), LINEN * 0.82, step(0.46, 0.56, weave))
