import numpy as np

from atlas import Atlas, blend, rgb, step, stitches
from designs import edge, flat, line
from outfits.shared.inkrush_paint import peony
from outfits.shared.uniform_paint import filigree, petals, plain
from outfits.shared.velvet_paint import finish, insignia


PINE, JADE, CREAM, PEACH, GOLD = map(rgb, [0x073638, 0x0D7772, 0xFFCEA2, 0xF08D62, 0xE7BD67])


def silk(wear: Atlas, coat: str, sprays: list[tuple[float, float, float]]) -> None:
    at, p, _, c = wear.select(coat)
    x, y, z = p.T
    x = np.where(y > 0, -x, x)
    u, v, span = c.T
    folds = 0.44 + 0.23 * np.sin(35 * x + 22 * z + 1.6 * np.cos(18 * x - 30 * z))
    damask = filigree(p)
    color = blend(flat(PINE, p), JADE, 0.11 + folds * 0.62 + 0.20 * damask)
    border = np.zeros(len(x))
    if coat == 'skirt':
        d = np.minimum(u, span - u)
        border = line(d - 0.006, 0.0014) + 0.64 * stitches(d - 0.012, v)
    stem = np.zeros(len(x))
    relief = 0.0003 * damask
    for cx, cz, size in sprays:
        dx, dy = x - cx, z - cz
        reach = np.hypot(dx, dy) / size
        thick = dy - 0.42 * dx - 0.009 * np.sin(70 * dx)
        twig = line(thick, 0.0011) * step(2.50, 1.35, reach)
        buds = edge(0.0029 - np.hypot((dx % 0.014) - 0.007, thick - 0.006 * np.sin(192 * dx)))
        twig += buds * step(2.65, 1.35, reach)
        angle = np.arctan2(dy, dx)
        bloom, foliage = peony(dx, dy, size)
        veins = 0.45 + 0.38 * np.cos(16 * reach + 1.8 * np.sin(5 * angle + reach * 4))
        rose = blend(PEACH, CREAM, veins + 0.36 * reach)
        leaves = blend(PINE, GOLD, 0.37 + 0.24 * np.cos(11 * angle))
        color = blend(color, GOLD, twig)
        color = blend(color, leaves, edge(foliage))
        color = blend(color, rose, edge(bloom, 0.0009))
        stamen = edge((0.16 + 0.031 * np.sin(8 * angle) - reach) * size)
        stem = np.maximum(stem, stamen + 0.76 * line(bloom, 0.001) + line(foliage, 0.0007))
        relief += 0.00094 * edge(bloom) * veins + 0.00033 * edge(foliage)
    foil = np.maximum(border, stem)
    wear.fill(at, blend(color, GOLD, foil), relief + 0.00063 * foil, 0.31, 0.16 + 0.48 * foil, 0.41)


def paint(wear: Atlas, gear: Atlas) -> None:
    finish(wear, gear, PINE, JADE, CREAM, PEACH, GOLD, gloss=0.23, shine=0.13)
    insignia(gear, JADE, PINE, CREAM, GOLD, lambda x, y: edge(peony(x, y, 0.94)[0], 0.021))
    silk(wear, 'suit', [(-0.029, 1.108, 0.056), (0.021, 1.075, 0.042), (-0.052, 1.062, 0.029),
                        (0.075, 1.205, 0.026), (0.068, 1.013, 0.030), (-0.049, 1.038, 0.014)])
    silk(wear, 'skirt', [(-0.063, 0.791, 0.053), (0.005, 0.759, 0.049), (0.041, 0.798, 0.021),
                         (0.092, 0.912, 0.052), (0.053, 0.891, 0.020), (-0.093, 0.945, 0.012)])
    plain(wear, 'collar', JADE, 0.27, 0.24)
    plain(wear, 'belt', PINE, 0.34, 0.19)
    plain(gear, 'mask', JADE, 0.14, 0.33)
    petals(wear, PEACH, CREAM)
