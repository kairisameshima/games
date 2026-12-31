"""Paint shared between `primeval` and `primevalnight`, matched to the approved reference:
an olive-green safari jacket with gold and ochre accents, and jaguar-rosette leopard print."""
import numpy as np

from atlas import blend, fractal, rgb, step
from designs import flat

KHAKI = rgb(0x9E7F52)
OLIVE = rgb(0x4A4A2C)
JUNGLE_GREEN = rgb(0x35503E)
LEOPARD_BASE = rgb(0xB9774D)
LEOPARD_SPOT = rgb(0x4A2415)


def jaguar_print(p: np.ndarray) -> np.ndarray:
    """Dark broken rings around deep-gold spots on tan, like a jaguar's rosettes."""
    spots, gaps = fractal(p, 130, 1, 4), fractal(p, 190, 1, 9)
    color = blend(flat(LEOPARD_BASE, p, 0.08, 60), LEOPARD_BASE * 0.72, step(0.58, 0.64, spots))
    ring = step(0.52, 0.56, spots) * step(0.72, 0.67, spots) * step(0.30, 0.38, gaps)
    return blend(color, LEOPARD_SPOT, ring)


def jungle_canvas(p: np.ndarray) -> np.ndarray:
    """Khaki canvas, a little mottled in the hollows."""
    color = flat(KHAKI, p, 0.05, 60)
    return blend(color, KHAKI * 0.72, step(0.46, 0.56, fractal(p, 10, 2, 17)))


def leaf_lining(p: np.ndarray) -> np.ndarray:
    """Broad fronds in jungle green and khaki: the jacket's turned-back lining."""
    frond = np.maximum(np.sin(p[:, 2] * 220 + np.sin(p[:, 0] * 90) * 3), np.sin(p[:, 0] * 160 - p[:, 2] * 40))
    color = blend(flat(KHAKI, p, 0.06, 70), JUNGLE_GREEN, step(0.25, 0.40, frond))
    return blend(color, JUNGLE_GREEN * 0.6, step(0.80, 0.90, frond))
