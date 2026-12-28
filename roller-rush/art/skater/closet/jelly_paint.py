import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from designs import Figure, creases, edge, flat, line
from recipes import SkatePaint, fill_shell, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

PEARL, FOAM, AQUA, LILAC, VIOLET, DEEP = rgb(0xF4F1FC), rgb(0xCFF3EE), rgb(0x79E4DE), rgb(0xA98BE8), rgb(0x6C46C4), rgb(0x3C2470)
GLOW, PINK_SHEEN, AQUA_SHEEN, ROSE = rgb(0xBFF6FF), rgb(0xFCC9EE), rgb(0xA6F0E6), rgb(0xFF7FB0)
PINK_RIM = rgb(0xEFA6D8)
BELL_CENTRE = np.array([0.0, -0.026, 1.685])
# Three freckles over each cheekbone, mirrored.
CHEEK_FRECKLES = (
    (0.040, -0.108, 1.470), (0.052, -0.098, 1.462), (0.032, -0.092, 1.456),
    (-0.044, -0.106, 1.468), (-0.030, -0.095, 1.458), (-0.050, -0.100, 1.450),
)


def pearlescence(p: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Pale at the shoulders, through aqua, to a deep violet at the skates, with a soap-bubble sheen over it."""
    high = blend(np.broadcast_to(PEARL, p.shape), AQUA, step(1.28, 0.96, z))
    low = blend(high, DEEP, step(0.70, 0.12, z))
    sheen = fractal(p, 11, 3, 5)
    return blend(low, blend(np.broadcast_to(PINK_SHEEN, p.shape), AQUA_SHEEN, sheen), 0.16 + 0.07 * np.sin(z * 7))


def seg_dist(u: np.ndarray, v: np.ndarray, a: tuple[float, float], b: tuple[float, float]) -> np.ndarray:
    du, dv = b[0] - a[0], b[1] - a[1]
    t = np.clip(((u - a[0]) * du + (v - a[1]) * dv) / (du * du + dv * dv), 0, 1)
    return np.hypot(u - a[0] - t * du, v - a[1] - t * dv)


def branch_dist(u: np.ndarray, v: np.ndarray, segments: tuple[tuple[tuple[float, float], tuple[float, float]], ...]) -> np.ndarray:
    return np.min([seg_dist(u, v, a, b) for a, b in segments], axis=0)


# Canals of the suit: one trunk down the spine, forking at the hip and again at the knee, and one down each sleeve.
TORSO_CANAL = (((0.0, 1.300), (0.0, 1.140)), ((0.0, 1.140), (0.052, 0.990)), ((0.052, 0.990), (0.082, 0.86)))
LEG_CANAL = (((0.0, 0.84), (0.0, 0.560)), ((0.0, 0.560), (0.026, 0.40)), ((0.026, 0.40), (0.019, 0.20)), ((0.019, 0.20), (0.011, 0.10)))
ARM_CANAL = (((0.0, 0.015), (0.0, 0.175)), ((0.0, 0.175), (0.013, 0.245)))


def canals(f: Figure) -> np.ndarray:
    torso = branch_dist(f.ax, f.z, TORSO_CANAL)
    leg = branch_dist(np.abs(f.outseam), f.z, LEG_CANAL)
    arm = branch_dist(np.abs(f.seam), f.arm, ARM_CANAL)
    return np.where(f.sleeve, arm, np.where(f.leg, leg, torso))


def quatrefoil(x: np.ndarray, y: np.ndarray, size: float) -> np.ndarray:
    """Positive distance-like field of a four-petal ring, the sign of the moon jelly."""
    r, theta = np.hypot(x, y) / size, np.arctan2(x, y)
    return np.abs(np.cos(2 * theta)) ** 0.7 - r


def horseshoe(x: np.ndarray, y: np.ndarray, radius: float, width: float, gap: float) -> np.ndarray:
    """Ring with a gap facing -y, like one gonad of a real moon jelly."""
    r = np.hypot(x, y)
    band = np.minimum(r - (radius - width / 2), (radius + width / 2) - r)
    angle = np.arctan2(x, -y)
    return np.minimum(band, np.abs(angle) - gap / 2)


def gonad_rings(x: np.ndarray, y: np.ndarray) -> np.ndarray:
    """Four horseshoes in a pinwheel around the crown, like the real animal seen from above."""
    field = np.full(len(x), -1.0)
    for k in range(4):
        angle = np.pi / 2 * k
        c, s = np.cos(angle), np.sin(angle)
        lx, ly = x * c + y * s, -x * s + y * c
        field = np.maximum(field, horseshoe(lx, ly - 0.052, 0.027, 0.0075, 1.0))
    return field


def dots(p: np.ndarray, frequency: float, threshold: float) -> np.ndarray:
    return step(threshold, threshold + 0.05, fractal(p, frequency, 2, 11))


def cheek_freckles(p: np.ndarray) -> np.ndarray:
    """A handful of small round glowing freckles over each cheekbone."""
    mask = np.zeros(len(p))
    for cx, cy, cz in CHEEK_FRECKLES:
        mask = np.maximum(mask, edge(0.0030 - np.linalg.norm(p - [cx, cy, cz], axis=1), 0.0009))
    return mask


def radial_veins(q: np.ndarray, count: int) -> np.ndarray:
    """Fine lines running from the crown straight out to the rim, like the ribs of an umbrella."""
    local_a = np.arctan2(q[:, 0], q[:, 1])
    return line(np.sin(count * local_a) * np.hypot(q[:, 0], q[:, 1]), 0.0014, 0.0009)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = pearlescence(p, f.z)
    light = np.zeros(len(p))

    canal = canals(f)
    glow = line(canal, 0.0024, 0.0013)
    color = blend(color, GLOW, glow)
    light = np.maximum(light, glow)

    speck = dots(p, 170, 0.86) * (canal > 0.01)
    color = blend(color, GLOW, 0.8 * speck)
    light = np.maximum(light, 0.55 * speck)

    # Large enough that its left and right petals clear the ponytail hanging down the middle of her back.
    back = ~f.front & ~f.sleeve & (f.z > 0.92) & (f.z < 1.34)
    bx, bz = np.where(back, f.x, 9), f.z - 1.145
    emblem = quatrefoil(bx, bz, 0.118)
    ring = line(emblem, 0.017, 0.007)
    color = blend(color, GLOW, ring)
    light = np.maximum(light, ring)

    height = 0.0010 * glow + 0.0003 * speck + creases(p, f, 0.0010) + 0.0006 * ring
    wear.fill(at, color, height, 0.32 - 0.1 * glow, extra=0.82, light=light)

    at, p, _, c = wear.select('collar')
    top = c[:, 1] / max(c[:, 1].max(), 1e-6)
    lit = line(top - 0.88, 0.07, 0.02)
    color = blend(flat(np.broadcast_to(PEARL, p.shape), p, 0.04), GLOW, lit)
    wear.fill(at, color, 0.0003 * np.abs(np.sin(c[:, 0] * 700)), 0.3, extra=0.6, light=lit)

    at, p, n, _ = wear.select('glove')
    palm = step(0.1, 0.5, -n[:, 0])
    color = blend(np.broadcast_to(FOAM, p.shape), np.broadcast_to(AQUA * 0.9 + PEARL * 0.1, p.shape), palm) * (0.92 + 0.12 * fractal(p, 150, 3))[:, None]
    wear.fill(at, color, -0.0003 * palm, 0.22, extra=0.55)

    at, p, _, _ = wear.select('frill')
    color = blend(np.broadcast_to(FOAM, p.shape), np.broadcast_to(LILAC, p.shape), 0.4 + 0.3 * fractal(p, 90, 3))
    wear.fill(at, color, 0.0004 * fractal(p, 160, 2), 0.2, extra=0.7, light=np.full(len(p), 0.22))

    at, p, _, c = wear.select('skirt')
    color = pearlescence(p, p[:, 2] + 0.08)
    angle = np.arctan2(p[:, 0] - 0.0, p[:, 1] + 0.015)
    crest = np.cos(7 * angle) * 0.5 + 0.5
    down = (0.978 - p[:, 2]) / (0.978 - 0.70)
    hem_glow = line(down - 1.0, 0.07, 0.05) * (0.4 + 0.6 * crest)
    color = blend(color, GLOW, hem_glow)
    color *= (0.94 + 0.09 * crest * down)[:, None]
    wear.fill(at, color, 0.0006 * crest * down + 0.0004 * hem_glow, 0.3, extra=0.78, light=hem_glow)

    at, p, _, _ = wear.select('ribbon')
    span = np.linalg.norm(p - BELL_CENTRE, axis=1)
    reach = np.clip((span - 0.15) / 0.35, 0, 1)
    color = blend(np.broadcast_to(FOAM, p.shape), np.broadcast_to(VIOLET, p.shape), reach)
    tip_glow = reach ** 2.2
    wear.fill(at, color, 0.0002 * fractal(p, 220, 2), 0.24, extra=0.85, light=0.25 + 0.65 * tip_glow)

    at, p, n, _ = gear.select('bell')
    q = p - BELL_CENTRE
    height_frac = np.clip((BELL_CENTRE[2] - p[:, 2]) / 0.150, 0, 1)
    # Pearl at the crown, through aqua, to a lavender-pink rim.
    color = blend(np.broadcast_to(PEARL, p.shape), AQUA, step(0.22, 0.55, height_frac))
    color = blend(color, PINK_RIM, step(0.74, 1.0, height_frac))
    veins = radial_veins(q, 28) * step(0.06, 0.18, height_frac)
    color = blend(color, PEARL, 0.5 * veins)
    rosette = gonad_rings(q[:, 0] * 1.15, q[:, 1] * 1.15) * (q[:, 2] > -0.03)
    mark = line(rosette, 0.0, 0.0024)
    color = blend(color, ROSE, mark)
    scallop_edge = step(0.86, 1.0, height_frac) * (0.55 + 0.45 * np.sin(q[:, 0] * 72 + q[:, 1] * 58))
    color = blend(color, GLOW, 0.4 * scallop_edge)
    sheen = fractal(p, 10, 3, 3)
    color = blend(color, blend(np.broadcast_to(PINK_SHEEN, p.shape), AQUA_SHEEN, sheen), np.full(len(p), 0.12))
    light = np.maximum(mark, 0.4 * scallop_edge)
    gear.fill(at, color, -0.0006 * mark + 0.0002 * veins, 0.1 + 0.05 * fractal(p, 60, 2), 0.0, light=light)

    _, p, _, _ = gear.select('shell')
    color = np.broadcast_to(PEARL, p.shape) * (0.95 + 0.06 * fractal(p, 30, 2))[:, None]
    fill_shell(gear, color, 0.0, 0.14 + 0.05 * fractal(p, 40, 2))
    paint_helmet_lining(gear, LILAC * 0.6)

    paint_scrunchie(wear, VIOLET, LILAC)
    paint_skin(wear)
    at, p, _, _ = wear.select('skin')
    freckles = cheek_freckles(p)
    color = blend(wear.color[at], GLOW, freckles)
    wear.fill(at, color, wear.height[at] + 0.0006 * freckles, wear.rough[at], wear.metal[at], wear.extra[at], light=np.maximum(wear.light[at], freckles))
    paint_skate(gear, SkatePaint(leather=PEARL, crease=rgb(0xD8D2EE), counter=FOAM, stay=AQUA, thread=rgb(0xE6E0FA), badge=AQUA, badge_rim=PEARL, scuff=rgb(0xC8C2DE),
                                 label=VIOLET, tongue=PEARL, sole=rgb(0xE9E4F8), welt=GLOW, heel=rgb(0xB8AEDC), lace=PEARL, lace_shade=rgb(0xCFC8E8), metal=rgb(0xE4E0F2),
                                 wheel=AQUA, tread=rgb(0x3F8E88), ring=PEARL, hub=PEARL, stopper=VIOLET, gloss=0.18), lit_welt=True)
