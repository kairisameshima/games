import numpy as np

from atlas import Atlas, blend, fractal, rgb, star, step
from designs import edge, line
from outfits.shared.uniform_paint import fur, plain
from outfits.shared.velvet_paint import crystal_mesh, finish, insignia


PINK, PLUM, BLUSH, CHROME = map(rgb, [0xFA2798, 0x5A0844, 0xFFD2EF, 0xC9DEFB])


def spotlight(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    return edge(star(x, y, 0.94), 0.02) - edge(star(x, y, 0.58), 0.02) + edge(star(x, y, 0.30), 0.02)


def liquid_metal(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    u, v, width = c.T
    angle = np.arctan2(p[:, 1] + 0.015, p[:, 0])
    ripple = 0.5 + 0.5 * np.sin(8 * angle + 4 * v)
    color = blend(PLUM * 0.6 + CHROME * 0.36, CHROME, 0.41 + ripple ** 2 * 0.58)
    # A crystal-set pink selvedge on the outside of the overlapping wrap.
    end = width - u
    color = blend(color, PINK, edge(0.026 - end))
    jewels = edge(star(end - 0.013, v % 0.028 - 0.014, 0.010))
    edge_light = line(end - 0.026, 0.0025) + jewels
    wear.fill(at, blend(color, BLUSH, edge_light), 0.00091 * edge_light, 0.21, 0.57 + 0.25 * jewels, 0.08)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, PINK, PLUM, CHROME, BLUSH, CHROME, gloss=0.17, shine=0.34, lit=True)
    insignia(gear, PLUM, PINK, BLUSH, CHROME, spotlight)
    plain(gear, 'mask', PINK, 0.11, 0.54, 0.0)
    crystal_mesh(wear, PLUM, CHROME, BLUSH)
    plain(wear, 'collar', BLUSH, 0.25, 0.52)
    at, p, _, _ = wear.select('fur')
    variation = fractal(p * [1, 1, 0.43], 77, 3)
    color = blend(PLUM, PINK, 0.57 + 0.73 * variation)
    fur(wear, blend(color, BLUSH, 0.46 * step(0.59, 0.78, variation)), at, p)
    plain(wear, 'belt', PINK, 0.24, 0.29)
    liquid_metal(wear)
