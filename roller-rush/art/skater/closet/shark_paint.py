import sys
from pathlib import Path

import numpy as np
from scipy.interpolate import PchipInterpolator

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import HELMET, Atlas, blend, fractal, rgb, step
from designs import Figure, creases, edge, flat
from recipes import SkatePaint, fill_shell, foot_space, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

SLATE, DEEP_SLATE, BELLY = rgb(0x6C8598), rgb(0x34475A), rgb(0xF4F2EC)
CORAL, DEEP_CORAL = rgb(0xFF6E4C), rgb(0xC94C34)
ICE, GUM, TEETH_TINT, INK = rgb(0x9FE8FF), rgb(0xB23A4A), rgb(0xFCFAF4), rgb(0x14161E)

# Where the white belly ends, as an angle around her that starts in front, from the hem up to the collar.
BORDER = PchipInterpolator([0.88, 0.98, 1.08, 1.18, 1.26, 1.34], [1.02, 0.94, 0.98, 0.94, 0.74, 0.60])
# Heights of the stripes on the body and distances from the shoulder of those on the sleeves.
BARS = (1.262, 1.208, 1.154, 1.100, 1.046, 0.996)
RINGS = (0.085, 0.135, 0.185, 0.240, 0.295, 0.350)
GILLS = (1.214, 1.186, 1.158)
# The eyes on the hood: angle to the side of the nose, and upward.
EYE = np.radians([50.0, 24.0])


def shark_eye(color: np.ndarray, p: np.ndarray) -> np.ndarray:
    """A big round eye on each side of the hood, under a grim brow, and two nostrils."""
    x, y, z = (p - HELMET).T
    aside, up = np.arctan2(np.abs(x), -y), np.arctan2(z, np.hypot(x, y))
    u, v = (aside - EYE[0]) * np.cos(EYE[1]), up - EYE[1]
    color = blend(color, BELLY, edge(0.245 - np.hypot(u, v), 0.006))
    color = blend(color, INK, edge(0.200 - np.hypot(u, v), 0.006))
    color = blend(color, BELLY, edge(0.056 - np.hypot(u + 0.065, v - 0.075), 0.005))
    brow = edge(v - 0.095 - 0.42 * u, 0.006) * edge(0.27 - np.hypot(u, v), 0.006)
    color = blend(color, DEEP_SLATE, brow)
    return blend(color, INK, edge(0.036 - np.hypot((aside - 0.24) * 0.7, (up - 0.50) * 1.3), 0.004))


def paint_hoodie(wear: Atlas) -> None:
    """Coloured like a tiger shark: slate above with darker stripes that run out to a point, and a white belly."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    x, y, z = p.T
    hood = z > 1.34
    torso = ~f.sleeve & ~hood
    angle = np.abs(np.arctan2(x, -y - 0.02))
    thick = 0.0125 * step(1.45, 2.05, angle) * step(3.12, 2.75, angle)
    bars = np.max([edge(thick - np.abs(z - bar - 0.022 * (angle - 2.2))) for bar in BARS], axis=0) * torso
    around = np.abs(f.seam) / 0.042
    rings = np.max([edge(0.0105 * step(2.3, 0.9, around) - np.abs(f.arm - ring - 0.010 * around)) for ring in RINGS], axis=0) * f.sleeve
    belly = edge(BORDER(np.clip(z, 0.88, 1.34)) - angle, 0.008) * torso
    slit = np.max([edge(0.0034 - np.abs(z - gill + 0.030 * (angle - 1.2))) for gill in GILLS], axis=0) * edge(0.17 - np.abs(angle - 1.24), 0.01) * torso

    fleece = fractal(p, 420, 2)
    color = np.broadcast_to(SLATE, p.shape)
    color = blend(color, DEEP_SLATE, np.maximum(bars, rings))
    color = blend(color, BELLY, belly)
    color = blend(color, INK, slit) * (0.93 + 0.10 * fleece)[:, None]
    color = np.where(hood[:, None], shark_eye(color, p), color)
    height = creases(p, f, 0.0011) * ~hood + 0.00012 * fleece - 0.0010 * slit
    wear.fill(at, color, height, np.where(hood, 0.46, 0.74), extra=0.5)


def paint_rib(wear: Atlas) -> None:
    at, p, _, c = wear.select('rib')
    u, _, around = c.T
    knit = np.abs(np.sin(np.pi * u / (around / np.round(around / 0.0052))))
    color = blend(np.broadcast_to(DEEP_SLATE, p.shape), SLATE, 0.6 * knit)
    color *= (0.94 + 0.06 * fractal(p, 20, 2))[:, None]
    wear.fill(at, color, 0.0012 * knit ** 0.8, 0.82, extra=0.6)


def paint_boardshorts(wear: Atlas) -> None:
    """Coral, with a white side stripe and the print of a bite on the back of her right leg."""
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    x, y, z = p.T
    weave = np.sin(z * 1700) * np.sin((x + y) * 1700)
    color = flat(CORAL, p, 0.05, 30) * (1 + 0.03 * weave)[:, None]
    stripe = edge(0.011 - np.abs(f.outseam))
    u, v = x + 0.074, z - 0.735
    radius, turn = np.hypot(u, v * 1.15), np.arctan2(v, u)
    tooth = np.abs((turn / (2 * np.pi) * 14) % 1 - 0.5) * 2
    bite = edge(0.049 - radius) * edge(radius - 0.033 - 0.014 * tooth) * (y > 0.0)
    white = np.maximum(stripe, bite)
    color = blend(color, BELLY, white)
    wear.fill(at, color, creases(p, f, 0.0012) + 0.0003 * white, 0.66, extra=0.6)


def paint_shorts_trim(wear: Atlas) -> None:
    """A clean hem with a white stripe at the leg openings."""
    at, p, _, c = wear.select('denim_trim')
    u, v, _ = c.T
    color = flat(CORAL, p, 0.03, 16)
    stripe = step(0.014, 0.017, v) * step(0.021, 0.018, v)
    color = blend(color, rgb(0xF4F1E8), stripe)
    wear.fill(at, color, 0.0006 * stripe, 0.5, extra=0.6)


def paint_sock(wear: Atlas) -> None:
    at, p, _, c = wear.select('sock')
    u, _, around = c.T
    z = p[:, 2]
    knit = np.abs(np.sin(np.pi * u / (around / np.round(around / 0.0056))))
    stripes = np.maximum(step(0.334, 0.336, z) * step(0.352, 0.350, z), step(0.364, 0.366, z) * step(0.382, 0.380, z))
    color = blend(np.broadcast_to(BELLY, p.shape), CORAL, stripes) * (0.88 + 0.12 * knit)[:, None]
    wear.fill(at, color, 0.0010 * knit, 0.9, extra=0.8)


def paint_fin(wear: Atlas) -> None:
    """Slate above, white below. A world-height split, stable on the flat crescent where normals cannot help."""
    at, p, n, _ = wear.select('fin')
    underside = step(0.66, 0.74, p[:, 2])
    color = blend(flat(BELLY, p, 0.025, 12), flat(SLATE, p, 0.03, 12), underside)
    ridge = np.abs(np.sin(p[:, 1] * 50 + p[:, 2] * 18))
    color *= (0.95 + 0.06 * ridge)[:, None]
    wear.fill(at, color, 0.0004 * (ridge - 0.5), 0.34, extra=0.2)


def paint_teeth(gear: Atlas) -> None:
    at, p, n, c = gear.select('teeth')
    v = c[:, 1]
    color = blend(np.broadcast_to(GUM, p.shape), TEETH_TINT, step(0.004, 0.011, v))
    color *= (0.95 + 0.08 * fractal(p, 60, 2))[:, None]
    gear.fill(at, color, 0.0004 * fractal(p, 60, 2), 0.28)


def paint_tooth_marks(gear: Atlas) -> None:
    """A tooth row painted on each toe cap, carved into the already-painted leather."""
    at, p, n, c = gear.select('leather')
    before_color, before_h, before_r = gear.color[at].copy(), gear.height[at].copy(), gear.rough[at].copy()
    q = foot_space(p)
    x, y, z = q.T
    toe = np.hypot(x * 1.15, y + 0.108) - 0.047 - 0.004 * np.cos(x * 90)
    band = edge(0.010 - np.abs(toe)) * step(0.07, 0.03, z) * step(-0.08, -0.1, y)
    cusp = np.abs(((x * 110) % 1) - 0.5) * 2
    tooth = edge(0.5 - cusp) * band
    color = blend(before_color, TEETH_TINT, tooth)
    height = before_h + 0.0007 * tooth
    rough = before_r * (1 - tooth) + 0.3 * tooth
    gear.fill(at, color, height, rough, gear.metal[at], gear.extra[at], gear.light[at])


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_hoodie(wear)
    paint_rib(wear)
    paint_boardshorts(wear)
    paint_shorts_trim(wear)
    paint_sock(wear)
    paint_fin(wear)
    paint_gloves(wear, DEEP_SLATE, rgb(0xC9926E))
    paint_scrunchie(wear, DEEP_SLATE, SLATE)
    paint_skin(wear)
    paint_helmet_lining(gear, DEEP_SLATE)
    _, shell_p, _, _ = gear.select('shell')
    fill_shell(gear, np.broadcast_to(rgb(0x2B2838), shell_p.shape), 0.0, 0.9)
    paint_teeth(gear)
    paint_skate(gear, SkatePaint(leather=SLATE, crease=DEEP_SLATE, counter=BELLY, stay=CORAL, thread=rgb(0xDDD6C4), badge=CORAL, badge_rim=DEEP_SLATE, scuff=rgb(0x8E7A6C),
                                 tongue=BELLY, label=CORAL, sole=BELLY, welt=DEEP_SLATE, heel=rgb(0x2A2A30), lace=CORAL, lace_shade=DEEP_CORAL, metal=rgb(0xCBD0D6),
                                 wheel=ICE, tread=rgb(0x5A98A8), hub=BELLY, stopper=CORAL))
    paint_tooth_marks(gear)
