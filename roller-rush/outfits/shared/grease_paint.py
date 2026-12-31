"""Shared paint for Grease Monkey and its After Dark pair: the winged-gear badge on the helmet,
the back of the coverall and the pockets of the mini."""
import numpy as np

from atlas import Atlas, blend, step
from designs import edge, flat, rim_line
from recipes import paint_helmet_lining


def winged_gear(u: np.ndarray, v: np.ndarray, size: float) -> np.ndarray:
    """1 on a small cog with a pair of swept wings, centred on the origin and `size` wide."""
    uu, vv = u / size, v / size
    r = np.hypot(uu, vv)
    theta = np.arctan2(vv, uu)
    teeth = 0.56 + 0.07 * step(-0.05, 0.05, np.cos(10 * theta))
    cog = edge(teeth - r) * edge(r - 0.13)
    au = np.abs(uu)
    share = np.clip((au - 0.55) / 0.85, 0, 1)
    span = 0.32 * (1 - share)**0.56
    sweep = vv - 0.52 * share
    wing = edge(span - np.abs(sweep)) * edge(au - 0.52) * edge(1.40 - au)
    wing *= 1 - 0.85 * edge(0.026 - np.abs(np.abs(sweep) - 0.105))
    return np.maximum(cog, wing)


def paint_grease_helmet(gear: Atlas, shell: np.ndarray, wing: np.ndarray, rim: np.ndarray, lining: np.ndarray) -> None:
    """A lacquered shell with the winged-gear badge over the brow and a coloured rim."""
    at, p, _, _ = gear.select('shell')
    front = rim_line(p)
    badge = winged_gear(p[:, 0], p[:, 2] - front - 0.049, 0.049) * (p[:, 1] < -0.065)
    color = blend(flat(shell, p, 0.03), rim, edge(0.011 - (p[:, 2] - front)))
    color = blend(color, np.broadcast_to(wing, p.shape), badge)
    gear.fill(at, color, 0.0012 * badge, 0.16 - 0.04 * badge)
    paint_helmet_lining(gear, lining)
