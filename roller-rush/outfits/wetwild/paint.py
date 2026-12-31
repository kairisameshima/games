import numpy as np

from atlas import Atlas, blend, fractal, rgb, step
from designs import edge, flat, line
from outfits.shared.uniform_paint import plain
from outfits.shared.velvet_paint import finish, insignia


AQUA, LIME, INK, ICE = map(rgb, [0x12DCDB, 0xE6FF35, 0x063650, 0xB2FCFF])


def squall(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    drop = np.where(y < -0.12, 0.66 - np.hypot(x, y + 0.12), 0.66 - np.abs(x) - 0.62 * (y + 0.12))
    bolt = np.where(y > 0, np.abs(x + 0.092 - 0.59 * y), np.abs(x - 0.09 - 0.59 * y))
    return edge(drop, 0.028) * (1 - edge(0.18 - np.abs(y) * 0.32 - bolt, 0.025))


def rain(wear: Atlas, coat: str) -> None:
    at, p, _, _ = wear.select(coat)
    x, y, z = p.T
    u = y * 0.63 + x + z * 0.24
    drops = np.hypot((u % 0.033 - 0.0165) * 1.52, (z + 0.027 * np.floor(u / 0.033)) % 0.058 - 0.029)
    beads = line(drops - 0.0047, 0.0009) + 0.36 * line(drops, 0.002)
    tape = line(z - 0.824, 0.009) + line(z - 0.805, 0.0023)
    body = blend(AQUA, ICE, 0.12 + 0.56 * beads + 0.24 * step(0.86, 1.29, z))
    wear.fill(at, blend(body, LIME, tape), 0.00065 * beads, 0.14, 0.14, light=tape * 0.38)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, ICE, INK, AQUA, LIME, ICE, gloss=0.20, shine=0.18, lit=True)
    insignia(gear, AQUA, INK, LIME, ICE, squall)
    at, p, _, _ = wear.select('suit')
    x, _, z = p.T
    chevron = (z + 0.68 * np.abs(x)) % 0.067
    cloth = blend(flat(LIME, p), INK, edge(0.016 - chevron))
    wear.fill(at, blend(cloth, AQUA, line(chevron - 0.022, 0.0025)), 0.00013 * fractal(p, 200, 2), 0.29, 0.13)
    plain(wear, 'collar', INK, 0.28)
    rain(wear, 'coat')
    rain(wear, 'skirt')
    plain(wear, 'lining', LIME, 0.23, 0.16)
    plain(wear, 'cape', AQUA, 0.19, 0.09, 0.0)
    at, p, _, c = wear.select('zip')
    teeth = edge(0.0023 - c[:, 1] % 0.0045)
    wear.fill(at, blend(INK, LIME, teeth), 0.0007 * teeth, 0.23, 0.37)
    plain(wear, 'sock', LIME, 0.72)
    at, p, _, _ = wear.select('neoprene')
    z = p[:, 2]
    rim = line(z - 0.174, 0.004) + line(z - 0.055, 0.002)
    wear.fill(at, blend(ICE, AQUA, step(0.008, 0.110, z) - rim), 0.00054 * rim, 0.13, 0.08, light=0.13 * rim)
