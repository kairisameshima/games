import numpy as np

from atlas import Atlas, blend
from designs import Figure, creases, edge, flat, line
from outfits.shared.acidrain_paint import CYAN, DARK, INK, LIME, SILVER, wet_kit


def paint(wear: Atlas, gear: Atlas) -> None:
    wet_kit(wear, gear, night=False)
    for coat in ('suit', 'trousers'):
        at, p, n, _ = wear.select(coat)
        f = Figure(p, n)
        distance = np.abs(p[:, 0]) - (0.093 + (p[:, 2] - 1.115) * 0.12) if coat == 'suit' else f.outseam
        seam = line(distance, 0.007)
        color = blend(flat(DARK, p, 0.05, 50), CYAN, seam)
        wear.fill(at, color, creases(p, f, 0.0006) + 0.0006 * seam, 0.42, extra=0.3)

    at, p, _, _ = wear.select('lining')
    x, z = p[:, 0], p[:, 2] - 1.169
    cloud = np.maximum(0.030 - np.hypot(np.abs(x) - 0.038, z - 0.013), 0.042 - np.hypot(x, z - 0.023))
    strike = np.minimum(0.047 - np.abs(z + 0.015), 0.013 - np.abs(x - 0.48 * (z + 0.015) + np.sign(z + 0.015) * 0.012))
    color = blend(flat(INK, p, 0.02, 60), SILVER, edge(cloud + 0.004))
    color = blend(color, CYAN, edge(cloud))
    color = blend(color, LIME, edge(strike))
    wear.fill(at, color, 0.0008 * edge(np.maximum(strike, cloud)), 0.23, metal=0.22, light=0.34 * edge(strike))
