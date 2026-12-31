import numpy as np

from atlas import SKIN, Atlas, blend, fractal, rgb, step, stitches
from designs import edge, flat, line
from outfits.shared.uniform_paint import filigree, plain
from outfits.shared.velvet_paint import finish, insignia


INK, SILK, LINEN, PEARL, ROSE = map(rgb, [0x141320, 0x332E46, 0xFFFBF3, 0xC7CCE3, 0xDD3157])


def moon(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    crescent = np.minimum(0.66 - np.hypot(x + 0.05, z), np.hypot(x - 0.23, z - 0.21) - 0.56)
    glint = 0.25 - np.abs(x - 0.36) - 0.75 * np.abs(z - 0.16)
    return edge(np.maximum(crescent, glint), 0.024)


def dress(wear: Atlas) -> None:
    at, p, _, _ = wear.select('coat')
    x, y, z = p.T
    waist = (np.abs(x) < 0.18) * step(1.093, 1.090, z)
    panels = np.abs(x) - 0.070 - 0.025 * step(1.07, 1.20, z)
    piping = line(panels, 0.0017) * step(0.02, 0.06, y) * step(1.29, 1.27, z)
    silk = flat(INK, p, 0.08, 120)
    silk = blend(silk, SILK, 0.28 + 0.13 * np.cos(100 * z + 12 * x))
    tucks = line(np.abs(x) - 0.048, 0.001) * waist
    color = blend(silk, LINEN, waist)
    color = blend(color, PEARL, tucks + piping)
    wear.fill(at, color, 0.0004 * (piping - tucks), 0.38 + 0.15 * waist, extra=0.55)


def gathered_front(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    u, v, width = c.T
    side = np.minimum(u, width - u)
    hem = v.max() - v
    seam = np.minimum(side, hem)
    along = np.where(side < hem, v, u)
    ruching = step(0.044, 0.032, seam)
    eyelet = edge(0.0024 - np.hypot((along % 0.012) - 0.006, seam - 0.025))
    thread = line(seam - 0.033, 0.0014) + stitches(seam - 0.038, along)
    color = blend(flat(LINEN, p, 0.035), PEARL, 0.25 * ruching + 0.86 * thread)
    color = blend(color, SILK, 0.60 * eyelet)
    wear.fill(at, color, 0.0006 * (thread - eyelet), 0.57, extra=0.65)


def silk_stockings(wear: Atlas) -> None:
    at, p, _, _ = wear.select('tights')
    x, y, z = p.T
    back = step(0.022, 0.046, y)
    seam = line(np.abs(x) - 0.080, 0.0014) * back
    point = moon((np.abs(x) - 0.080) / 0.024, (z - 0.589) / 0.024) * back
    lace = step(0.60, 0.626, z) * filigree(p)
    tint = blend(SKIN, LINEN, 0.097 + 0.39 * lace)
    wear.fill(at, blend(tint, PEARL, point + 0.6 * seam), 0.0003 * (lace + seam), 0.56, extra=0.55)
    at, p, _, _ = wear.select('rib')
    border = line(p[:, 2] - 0.629, 0.0032)
    wear.fill(at, blend(PEARL, LINEN, 0.38 * filigree(p) + 0.83 * border), 0.00045 * border, 0.45, extra=0.46)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, INK, INK, LINEN, ROSE, PEARL)
    insignia(gear, INK, SILK, LINEN, PEARL, moon)
    dress(wear)
    gathered_front(wear)
    silk_stockings(wear)
    for cloth in ('lining', 'frill', 'collar', 'belt'):
        at, p, _, _ = wear.select(cloth)
        fold = fractal(p * [1, 1, 0.43], 72, 3)
        wear.fill(at, blend(PEARL, LINEN, 0.72 + 0.43 * fold), 0.00026 * fold, 0.44, extra=0.52)
    plain(wear, 'ribbon', INK, 0.27, 0.09)
