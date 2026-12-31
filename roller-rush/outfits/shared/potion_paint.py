import numpy as np

from atlas import Atlas, blend, fractal, heart as heart_sdf
from designs import edge
from outfits.shared.uniform_paint import plain


def paint_charms(gear: Atlas, liquid: np.ndarray, metal: np.ndarray) -> None:
    """The flasks are pale glass full of a coloured potion; the bubbles are almost clear."""
    at, p, _, _ = gear.select('porthole')
    if len(p):
        gear.fill(at, np.broadcast_to(liquid, p.shape) * (0.90 + 0.14 * fractal(p, 220, 2))[:, None], 0.0, 0.10, extra=0.85)
    plain(gear, 'float', np.array([0.93, 0.96, 0.95]), 0.08, extra=0.9)
    plain(gear, 'brass', metal, 0.24, metal=1.0)


def heart_knee_caps(gear: Atlas, cap: np.ndarray, plate: np.ndarray, emblem: np.ndarray) -> None:
    """Knee caps and wrist splints, with a small heart on the cap instead of a star."""
    for name, tint in (('cap', cap), ('plate', plate)):
        at, p, _, c = gear.select(name)
        if not len(p):
            continue
        u, v, around = c.T
        radial = np.hypot((u - around / 2) / (around / 2), (v - v.max() / 2) / (v.max() / 2))
        scuff = np.clip(fractal(p * [1, 1, 2.4], 85, 4, 6) - 0.52, 0, 1) * (radial < 0.9)
        color = np.broadcast_to(tint, p.shape) * (0.94 + 0.1 * fractal(p, 25, 2))[:, None]
        color = blend(color, blend(color, np.ones(3), np.full(len(p), 0.4)), 0.6 * scuff)
        mark = np.zeros(len(p))
        if name == 'cap':
            mark = edge(heart_sdf((u - around / 2) / 0.0150, -(v - v.max() / 2 + 0.003) / 0.0150) * 0.0150)
            color = blend(color, emblem, mark)
        gear.fill(at, color, 0.0009 * mark - 0.0003 * scuff, 0.20 + 0.3 * (1 - mark), mark, extra=0.3)
