import numpy as np

from atlas import GOLD, Atlas, blend, step
from designs import flat
from outfits.heatwave.paint import CORAL, IVORY, LAGOON, MINT, SUN, beach_kit
from outfits.shared.uniform_paint import petals, plain


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, _, _ = wear.select('skirt')
    x, y, z = p.T
    surf = 0.32 + 0.035 * np.sin(x * 21 + y * 17)
    wash = 0.36 * step(0.98, 0.33, z) + 0.32 * step(surf + 0.22, surf, z)
    color = blend(flat(MINT, p, 0.04, 60), LAGOON, wash)
    color = blend(color, IVORY, 0.45 * step(0.89, 0.96, z))
    weave = np.sin(z * 2100) * np.sin((x + y) * 2100)
    wear.fill(at, color * (1 + 0.03 * weave)[:, None], 0.00005 * weave, 0.58, extra=0.8)
    plain(wear, 'suit', IVORY, 0.35, extra=0.5)
    plain(wear, 'collar', IVORY, 0.42, extra=0.7)
    plain(gear, 'chain', GOLD, 0.14, metal=0.9, extra=0.0)
    petals(wear, CORAL, SUN)
    plain(wear, 'frill', GOLD, 0.50)
    beach_kit(wear, gear)
