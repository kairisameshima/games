import numpy as np

from atlas import SKIN, Atlas, blend, fractal, heart, rgb, step
from designs import edge, flat, line
from outfits.shared.uniform_paint import fur, plain
from outfits.shared.velvet_paint import finish, insignia


INK, SATIN, PEARL, ROSE, SILVER = map(rgb, [0x100F1B, 0x372B44, 0xFFF7EF, 0xFF669F, 0xC2CBDF])


def net(wear: Atlas, cloth: str) -> None:
    at, p, n, _ = wear.select(cloth)
    x, y, z = p.T
    a = np.arctan2(n[:, 0], -n[:, 1])
    u = 0.061 * a
    cross = np.minimum(np.abs((u + z) % 0.009 - 0.0045), np.abs((u - z) % 0.009 - 0.0045))
    strand = line(cross, 0.00096, 0.00071)
    color = blend(SATIN * 1.26, INK, strand * 0.85 + 0.14 * fractal(p, 165, 2))
    if cloth == 'tights':
        seam = line(x - 0.082, 0.0023) * step(0.7, 0.92, n[:, 1])
        color = blend(INK, SKIN, (0.195 + 0.08 * n[:, 1] ** 2) * (1 - 0.57 * strand) * (1 - seam))
    wear.fill(at, color, 0.00023 * strand, 0.54, extra=0.48)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, INK, SATIN, PEARL, ROSE, SILVER, gloss=0.16, shine=0.16)
    insignia(gear, INK, SATIN, ROSE, PEARL, lambda x, y: edge(heart(x / 1.48, y / 1.48), 0.019))
    at, p, _, _ = wear.select('suit')
    x, y, z = p.T
    field = heart((np.abs(x) - 0.056) / 0.058, (z - 1.189) / 0.061) * 0.058
    panel = edge(field) * (y < 0)
    welt = line(field, 0.0019) * (y < 0)
    silk = blend(flat(PEARL, p), ROSE, 0.21 + 0.07 * np.sin(71 * x + 22 * z))
    color = blend(silk, INK, panel)
    wear.fill(at, blend(color, SATIN, welt), 0.0011 * panel + 0.0006 * welt, 0.43 - 0.31 * panel, 0.21 * panel)
    at, p, _, _ = wear.select('fur')
    fur(wear, PEARL, at, p)
    net(wear, 'coat')
    net(wear, 'tights')
    for cloth in ('belt', 'ribbon', 'rib'):
        plain(wear, cloth, INK, 0.13, 0.16)
    for cloth in ('collar', 'lining', 'frill'):
        plain(wear, cloth, PEARL, 0.44, extra=0.48)
