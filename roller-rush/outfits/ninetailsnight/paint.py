import numpy as np

from atlas import Atlas, blend, step
from designs import flat, line
from outfits.ninetails.paint import GOLD, IVORY, RED, RED_DEEP, regalia
from outfits.shared.uniform_paint import filigree, plain


def paint(wear: Atlas, gear: Atlas) -> None:
    regalia(wear, gear)
    plain(wear, 'trousers', RED_DEEP, 0.5)
    at, p, _, _ = wear.select('skirt')
    turn = np.arctan2(p[:, 1] + 0.015, p[:, 0])
    point = np.maximum(0, np.cos(turn + 0.28))**7
    rise = p[:, 2] - 0.990 + 0.385 * (0.635 + 0.365 * point)
    lattice = filigree(p * [1, 1, 1.3])
    braid = np.maximum(line(rise - 0.035, 0.004), line(rise - 0.008, 0.002))
    silk = blend(flat(IVORY, p, 0.05, 60), GOLD, 0.46 * lattice)
    color = blend(silk, RED, step(0.036, 0.030, rise))
    wear.fill(at, blend(color, GOLD, braid), 0.0004 * lattice + 0.0006 * braid, 0.38, metal=0.63 * braid, extra=0.5)
