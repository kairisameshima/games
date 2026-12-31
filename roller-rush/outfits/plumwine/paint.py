import numpy as np

from atlas import SKIN, Atlas, blend, fractal, rgb, step
from designs import edge, flat, line
from outfits.shared.uniform_paint import filigree, petals, plain
from outfits.shared.velvet_paint import finish, insignia


LACE, WINE, VELVET, GOLD, JADE = map(rgb, [0x260F26, 0x771831, 0xB73251, 0xE3BC72, 0x60CDBF])


def knot(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    outer = np.abs(0.61 * np.sin(np.arctan2(y, x) * 2)) + 0.13
    loops = line(np.hypot(x, y) - outer, 0.074, 0.021)
    return np.maximum(loops, edge(0.132 - np.hypot(x, y), 0.012))


def flock(wear: Atlas, cloth: str) -> None:
    at, p, n, _ = wear.select(cloth)
    x, y, z = p.T
    nap = 0.52 * np.abs(n[:, 2]) + 0.26 * np.sin(29 * x + 12 * z) ** 2 + 0.22 * fractal(p, 280, 2)
    color = blend(WINE, VELVET, nap)
    relief = 0.00017 * nap
    if cloth == 'suit':
        scallop = z - 1.139 - 6.1 * (np.abs(x) - 0.033) ** 2 - 0.0045 * np.cos(260 * x)
        cup = np.minimum.reduce([scallop, -y - 0.043, 0.088 - np.abs(x)])
        u, v = np.abs(x) - 0.058, z - 1.185
        petal = np.hypot(u, v) - 0.022 - 0.008 * np.cos(6 * np.arctan2(v, u))
        mesh = np.maximum(0.84 * filigree(p), line(petal, 0.0037))
        panel = blend(LACE, SKIN, 0.45 * (1 - mesh))
        color = blend(color, panel, edge(cup))
        welt = line(cup, 0.0023)
        color = blend(color, LACE, welt)
        relief += 0.00083 * (mesh * edge(cup) + welt)
    wear.fill(at, color, relief, 0.65, extra=0.95)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, WINE, LACE, VELVET, JADE, GOLD)
    insignia(gear, WINE, LACE, GOLD, JADE, knot)
    plain(gear, 'mask', JADE, 0.14, 0.34)
    for cloth in ('suit', 'coat', 'collar', 'frill'):
        flock(wear, cloth)
    for cloth in ('lining', 'belt'):
        plain(wear, cloth, LACE, 0.29, 0.26)
    petals(wear, WINE, VELVET)
    at, p, _, _ = wear.select('rib')
    lace = filigree(p)
    wear.fill(at, blend(LACE, SKIN, 0.24 * lace), 0.00065 * lace, 0.63, extra=0.87)
    at, p, _, _ = wear.select('tights')
    x, y, z = p.T
    band = step(0.591, 0.595, z + 0.006 * np.cos(12 * np.arctan2(x - 0.082, -y)))
    web = filigree(p) * band
    color = blend(flat(LACE, p), SKIN, 0.44 - 0.12 * web)
    wear.fill(at, blend(color, LACE, band * (1 - web)), 0.00048 * web, 0.49, extra=0.61)
