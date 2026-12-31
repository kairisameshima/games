import numpy as np

from atlas import Atlas, blend
from designs import edge, flat, line
from outfits.shared.acidrain_paint import CYAN, DARK, INK, LIME, SILVER, vinyl, wet_kit
from outfits.shared.uniform_paint import plain


def paint(wear: Atlas, gear: Atlas) -> None:
    wet_kit(wear, gear, night=True)
    vinyl(wear, 'skirt')
    plain(wear, 'trousers', DARK, 0.42)
    at, p, _, _ = wear.select('suit')
    binding = edge(1.125 - p[:, 2])
    wear.fill(at, blend(flat(LIME, p, 0.04, 80), INK, binding), 0.00065 * binding, 0.27, extra=0.35)

    at, p, _, _ = wear.select('lining')
    x, z = np.abs(p[:, 0]), p[:, 2]
    tape = line(x - 1.08 * np.abs(z - 1.210), 0.013)
    patch = blend(flat(DARK, p, 0.05, 55), SILVER, tape)
    pouch = blend(flat(LIME, p, 0.04, 60), CYAN, line(z - 0.95, 0.006))
    wear.fill(at, np.where((z > 1.0)[:, None], patch, pouch), 0.0007 * tape, 0.24, metal=0.28, light=0.25 * tape)
