import numpy as np

from atlas import Atlas, blend, fractal, rgb, step, stitches
from designs import flat, line
from outfits.shared.uniform_paint import plain
from outfits.shared.velvet_paint import finish, insignia


BLUE, IVORY, NAVY, WINE, GOLD = map(rgb, [0x9AC6DB, 0xFFFBF8, 0x153964, 0x912643, 0xFFDA85])
INK = rgb(0x171323)


def checks(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    field = np.maximum(np.abs(x), np.abs(y))
    tiles = (x * y > 0).astype(float)
    return line(field - 0.71, 0.057, 0.016) + tiles * step(0.65, 0.61, field)


def tartan(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    u, v, span = c.T
    # Keep each vertical pinstripe on its own pleat as the hem fans out.
    warp = (u / span * 8 + 0.21) % 1
    weft = ((v.max() - v) / 0.123 + 0.029) % 1
    plaid = flat(BLUE, p, 0.067, 72)
    for coordinate in (warp, weft):
        shadow = line(coordinate - 0.30, 0.050, 0.009)
        plaid = blend(plaid, NAVY, 0.35 * shadow + 0.88 * line(coordinate - 0.35, 0.013, 0.008))
        plaid = blend(plaid, IVORY, line(coordinate - 0.21, 0.033, 0.007))
        plaid = blend(plaid, WINE, line(coordinate - 0.73, 0.017, 0.006))
    hem = stitches(v.max() - v - 0.006, u)
    relief = 0.00025 * np.cos((u + v) * 960) + 0.0004 * hem
    wear.fill(at, blend(plaid, IVORY, hem * 0.4), relief, 0.69, extra=0.62)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, INK, NAVY, BLUE, WINE, GOLD, gloss=0.16, shine=0.09)
    insignia(gear, BLUE, NAVY, IVORY, GOLD, checks)
    tartan(wear)
    for name in ('frill', 'collar', 'suit'):
        at, p, _, _ = wear.select(name)
        x, y, z = p.T
        placket = line(np.abs(x) - 0.011, 0.0012) * step(-0.044, -0.088, y)
        weave = fractal(p, 255, 2)
        wear.fill(at, blend(flat(IVORY, p), BLUE, 0.075 * weave + 0.38 * placket), 0.00032 * weave - 0.00065 * placket, 0.53, extra=0.57)
    at, p, _, _ = wear.select('ribbon')
    x, y, z = p.T
    twill = 0.5 + 0.5 * np.cos(1370 * (z - x))
    wear.fill(at, blend(flat(NAVY, p), BLUE, 0.044 * twill), 0.00014 * twill, 0.39, extra=0.46)
    plain(wear, 'sock', INK, 0.72, extra=0.75)
    plain(wear, 'belt', INK, 0.24, 0.17)
