import numpy as np

from atlas import Atlas, blend, fractal, noise, rgb, step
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


def feathers(wear: Atlas, foot: np.ndarray, tip: np.ndarray, glow: float = 0.0) -> None:
    """Every feather goes from one colour at its foot to another at its tip, with fine barbs and a pale shaft."""
    at, _, _, c = wear.select('fur')
    along, across = c[:, 0] / c[:, 2], c[:, 1] / c[:, 1].max() - 0.5
    barbs = np.abs(np.sin((along * 90 - np.abs(across) * 26) * np.pi / 2))
    color = foot + (tip - foot) * step(0.25, 0.95, along)[:, None]
    shaft = step(0.07, 0.03, np.abs(across))
    wear.fill(at, blend(color * (0.86 + 0.16 * barbs)[:, None], np.ones(3), 0.35 * shaft), 0.0004 * barbs + 0.0006 * shaft, 0.72, extra=0.8, light=glow * step(0.5, 1.0, along))


def net(p: np.ndarray, skin: np.ndarray, thread: np.ndarray, around: np.ndarray, along: np.ndarray, mesh: float = 0.011) -> np.ndarray:
    """Coarse net drawn on cloth in the colour of skin."""
    lines = np.minimum(np.abs(((along + around) / mesh) % 1 - 0.5), np.abs(((along - around) / mesh) % 1 - 0.5))
    return blend(np.broadcast_to(skin, p.shape), thread, step(0.13, 0.07, lines))


def fur(atlas: Atlas, color: np.ndarray, at: tuple, p: np.ndarray) -> None:
    """Fills fur in the given colours with fine strands."""
    strands = fractal(p * [1, 1, 0.5], 420, 2)
    atlas.fill(at, color * (0.80 + 0.32 * strands)[:, None], 0.0010 * strands, 0.92, extra=1.0)


def petals(wear: Atlas, foot: np.ndarray, tip: np.ndarray) -> None:
    """Roses: every petal is dark at its foot, and has a pale rim where it curls over."""
    at, p, _, c = wear.select('ribbon')
    along = c[:, 1] / c[:, 1].max()
    color = blend(flat(foot, p, 0.10, 90), tip, step(0.25, 0.85, along))
    wear.fill(at, blend(color, np.clip(tip * 1.25 + 0.06, 0, 1), 0.7 * step(0.84, 0.97, along)), 0.0, 0.48, extra=0.6)


def filigree(p: np.ndarray) -> np.ndarray:
    """1 on thin curling lines."""
    field = noise(p, 48, 6) + 0.35 * noise(p, 110, 2)
    return step(0.10, 0.04, np.abs((field * 5) % 1 - 0.5))
