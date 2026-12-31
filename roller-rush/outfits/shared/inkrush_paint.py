"""Shared paint for Ink Rush and its After Dark pair: the original peony-and-swallow linework
inked on the skin, and the swallow painted on the helmet."""
import numpy as np

from atlas import Atlas, blend, noise, rgb
from designs import Figure, capsule, edge, flat, rim_line
from recipes import paint_helmet_lining

CHARCOAL, CHARCOAL_FADE = rgb(0x18171C), rgb(0x3E3C44)


def charcoal_denim(p: np.ndarray, fade: np.ndarray, base: np.ndarray = CHARCOAL, light: np.ndarray = CHARCOAL_FADE) -> tuple[np.ndarray, np.ndarray]:
    """Black-wash denim, lighter where it is worn. Its own tint, since the shared `denim()` is always indigo blue."""
    slub = noise(p * [1100, 1100, 70], 1.0, 3) * 0.6 + noise(p * [90, 90, 900], 1.0, 4) * 0.4
    color = blend(np.broadcast_to(base, p.shape), light, fade)
    color = color * (0.86 + 0.28 * slub)[:, None]
    twill = np.sin((p[:, 0] * 0.8 + p[:, 1] * 0.8 + p[:, 2]) * 2 * np.pi / 0.0021)
    return color, 0.00012 * twill + 0.0002 * slub


def swallow(u: np.ndarray, v: np.ndarray, size: float) -> np.ndarray:
    """1 inside a swallow in flight, nose toward +u, `size` from tail to wingtip."""
    uu, vv = u / size, v / size
    body = capsule(uu, vv, np.array([-0.38, 0.02]), np.array([0.32, -0.02]), 0.050, 0.016)
    wing_up = capsule(uu, vv, np.array([-0.08, 0.015]), np.array([-0.64, 0.48]), 0.085, 0.010)
    wing_dn = capsule(uu, vv, np.array([-0.08, -0.015]), np.array([-0.64, -0.48]), 0.085, 0.010)
    tail_a = capsule(uu, vv, np.array([-0.34, 0.0]), np.array([-0.58, 0.17]), 0.026, 0.004)
    tail_b = capsule(uu, vv, np.array([-0.34, 0.0]), np.array([-0.58, -0.17]), 0.026, 0.004)
    return np.maximum.reduce([body, wing_up, wing_dn, tail_a, tail_b]) * size


def peony(u: np.ndarray, v: np.ndarray, size: float) -> tuple[np.ndarray, np.ndarray]:
    """1 inside a scalloped, five-petalled peony, and 1 on a pair of pointed leaves beside it."""
    uu, vv = u / size, v / size
    r, a = np.hypot(uu, vv), np.arctan2(vv, uu)
    outer = 0.64 + 0.19 * np.cos(6 * a)
    inner = 0.54 + 0.15 * np.cos(6 * a + np.pi)
    bud = np.full(len(u), 0.14)
    flower = (np.maximum(np.maximum(outer, inner), bud) - r) * size
    leaf_a = capsule(np.abs(uu), vv, np.array([0.48, -0.18]), np.array([1.21, -0.69]), 0.215, 0.004)
    leaf_b = capsule(np.abs(uu), vv, np.array([0.41, 0.23]), np.array([1.07, 0.66]), 0.180, 0.004)
    leaves = np.maximum(leaf_a, leaf_b) * size
    return flower, leaves


def paint_tattoo(wear: Atlas, ink: np.ndarray, rose: np.ndarray, rose_dark: np.ndarray, leaf: np.ndarray,
                 *, back: bool) -> None:
    """Peony petals and banking swallows, restricted to their actual skin patches."""
    at, p, n, _ = wear.select('skin')
    color = wear.color[at]

    def ink_on(u: np.ndarray, v: np.ndarray, on: np.ndarray, flowers: tuple, birds: tuple) -> None:
        patch = color[on]
        u, v = u[on], v[on]
        for cx, cy, size in flowers:
            x, y = u - cx, v - cy
            flower, leaves = peony(x, y, size)
            radius, angle = np.hypot(x, y) / size, np.arctan2(y, x)
            veins = np.cos(5 * angle + radius * 5.0)
            petal = np.cos(16 * radius + veins + 0.4 * np.sin(3 * angle))
            patch = blend(patch, ink, edge(leaves + 0.003))
            patch = blend(patch, leaf, edge(leaves))
            patch = blend(patch, ink, edge(flower + 0.0030))
            tint = blend(np.broadcast_to(rose_dark, patch.shape), rose, np.clip(0.5 + 0.68 * petal, 0, 1))
            patch = blend(patch, tint, edge(flower))
        for cx, cy, size in birds:
            bird = swallow((u - cx) * (-1 if cx > 0 else 1), v - cy, size)
            patch = blend(patch, ink, edge(bird + 0.0024))
        color[on] = patch

    f = Figure(p, n)
    on = f.sleeve & (f.x > 0.115) & (f.arm > 0.0) & (f.arm < 0.51)
    ink_on(f.arm, f.seam, on, ((0.072, 0.012, 0.065), (0.196, -0.014, 0.057), (0.338, 0.029, 0.058), (0.435, -0.013, 0.043)),
           ((0.137, 0.065, 0.063), (0.308, -0.033, 0.078), (0.448, 0.066, 0.051)))
    thighs = (n[:, 1] < -0.20) & (f.z > 0.58) & (f.z < 0.856) & (f.ax < 0.179)
    ink_on(f.ax, f.z, thighs, ((0.105, 0.708, 0.061),), ((0.115, 0.641, 0.069),))
    if back:
        rear = (n[:, 1] > 0.16) & (f.y > 0.020) & (f.z > 1.104) & (f.z < 1.329) & (f.ax < 0.158)
        ink_on(f.x, f.z, rear, ((0.0, 1.185, 0.086),), ((0.068, 1.266, 0.083), (-0.068, 1.266, 0.083)))
    wear.color[at] = color


def paint_inkrush_helmet(gear: Atlas, shell: np.ndarray, bird: np.ndarray, rim: np.ndarray, lining: np.ndarray) -> None:
    """A lacquered shell with one swallow banking over the brow, and a coloured rim."""
    at, p, _, _ = gear.select('shell')
    front = rim_line(p)
    mark = swallow(p[:, 0], (p[:, 2] - front - 0.055), 0.058)
    color = blend(flat(shell, p, 0.03), rim, edge(0.011 - (p[:, 2] - front)))
    color = blend(color, np.broadcast_to(bird, p.shape), edge(mark))
    gear.fill(at, color, 0.0012 * edge(mark), 0.16)
    paint_helmet_lining(gear, lining)
