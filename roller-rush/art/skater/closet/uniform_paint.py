import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from designs import edge, flat, rim_line
from recipes import fill_shell, paint_helmet_lining


def plain(atlas: Atlas, coat: str, tint: np.ndarray, rough: float, metal: float = 0.0, extra: float = 0.4) -> None:
    """One colour with a little life in it."""
    at, p, _, _ = atlas.select(coat)
    atlas.fill(at, flat(tint, p, 0.06, 80), 0.0002 * fractal(p, 260, 2), rough, metal, extra)


def plain_helmet(gear: Atlas, shell: np.ndarray, rim: np.ndarray, lining: np.ndarray) -> None:
    """Lacquer in one colour with a coloured rim."""
    _, p, _, _ = gear.select('shell')
    fill_shell(gear, blend(flat(shell, p, 0.03), rim, edge(0.011 - (p[:, 2] - rim_line(p)))), 0.0, 0.14)
    paint_helmet_lining(gear, lining)


def leopard(p: np.ndarray) -> np.ndarray:
    """Dark broken rings around brown spots on gold."""
    spots, gaps = fractal(p, 125, 1, 4), fractal(p, 190, 1, 9)
    color = blend(flat(rgb(0xE3AE62), p, 0.08, 60), rgb(0xB5702E), step(0.60, 0.66, spots))
    ring = step(0.54, 0.58, spots) * step(0.74, 0.69, spots) * step(0.28, 0.36, gaps)
    return blend(color, rgb(0x24140E), ring)


def fur(atlas: Atlas, color: np.ndarray, at: tuple, p: np.ndarray) -> None:
    """Fills fur in the given colours with fine strands."""
    strands = fractal(p * [1, 1, 0.5], 420, 2)
    atlas.fill(at, color * (0.80 + 0.32 * strands)[:, None], 0.0010 * strands, 0.92, extra=1.0)
