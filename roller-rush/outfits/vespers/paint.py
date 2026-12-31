import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import flat, line
from outfits.badhabit.paint import cross
from outfits.shared.uniform_paint import filigree, plain
from outfits.shared.velvet_paint import finish, insignia


BLACK, ASH, IVORY, PEWTER, FLAME = map(rgb, [0x161421, 0x40384D, 0xFFF9EE, 0xAEA8BE, 0xFFAD56])


def rose_window(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    a, r = np.arctan2(x, z), np.hypot(x, z)
    arch = line(r - 0.47 * np.abs(np.cos(a * 4)) - 0.17, 0.042, 0.019)
    ring = line(r - 0.77, 0.044, 0.018) + line(r - 0.18, 0.034, 0.020)
    return np.maximum(arch, ring)


def drapery(wear: Atlas, part: str) -> None:
    at, p, _, c = wear.select(part)
    u, v, span = c.T
    dist = np.minimum(u, span - u)
    edge_thread = line(dist - 0.0058, 0.0014) + line(dist - 0.011, 0.0009)
    border = step(0.027, 0.014, dist)
    web = filigree(p)
    if part == 'cape':
        glass = rose_window((u / span - 0.5) * 3.4, (0.58 - v / v.max()) * 3.8)
    else:
        glass = cross((u / span - 0.5) * 3.5, (0.81 - v / v.max()) * 8)
    color = blend(flat(BLACK, p), ASH, web * (0.19 + border * 0.47))
    color = blend(color, PEWTER, 0.72 * edge_thread + 0.58 * glass)
    wear.fill(at, color, 0.00045 * (edge_thread + glass + 0.23 * web), 0.44, 0.37 * glass, 0.51)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, BLACK, ASH, IVORY, FLAME, PEWTER)
    insignia(gear, BLACK, ASH, IVORY, PEWTER, rose_window)
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    crest = cross(x / 0.054, (z - 1.247) / 0.077) * step(0.0, -0.045, y)
    stitch = line(z - 1.141 - 1.16 * np.abs(x), 0.0058) * (y < -0.053)
    wear.fill(at, blend(flat(IVORY, p), BLACK, crest + stitch), 0.00082 * crest, 0.54, 0.07, 0.51)
    plain(wear, 'collar', IVORY, 0.49, extra=0.62)
    for name in ('lining', 'frill'):
        at, p, _, _ = wear.select(name)
        cuff = step(0.18, 0.23, np.abs(p[:, 0]))
        wear.fill(at, blend(IVORY, BLACK, cuff), 0, 0.49, extra=0.62)
    plain(wear, 'belt', BLACK, 0.22, 0.14)
    for name in ('sock', 'coat'):
        at, p, _, _ = wear.select(name)
        thread = filigree(p)
        wear.fill(at, blend(flat(BLACK, p), ASH, thread * 0.59), 0.00024 * thread, 0.47, extra=0.67)
    drapery(wear, 'skirt')
    drapery(wear, 'cape')
