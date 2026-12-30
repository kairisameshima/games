import numpy as np

from atlas import Atlas, blend, fractal, rgb
from designs import Figure, creases, edge, flat, line
from outfits.shared.rave_paint import lacquer
from outfits.shared.uniform_paint import plain
from recipes import SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

WHITE, SHADE = rgb(0xF5F3F6), rgb(0xCDC9D2)
RED, DEEP_RED = rgb(0xE31E3D), rgb(0xA5112B)
BLACK = rgb(0x17151C)
CHROME = rgb(0xE7EAF1)
SKIRT_HEM = 0.776
CHECK = 0.013
GLOSS = 0.22


def checkers(u: np.ndarray, v: np.ndarray, size: float = CHECK) -> np.ndarray:
    """1 on the black fields of a chequered flag."""
    return ((np.floor(u / size) + np.floor(v / size)) % 2).astype(float)


def paint_top(wear: Atlas) -> None:
    """White cups, a red side panel with a black pinstripe, and a chequered sponsor flash on the band."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color, height = flat(WHITE, p, 0.02, 60), creases(p, f, 0.0007)
    side = edge(f.ax - 0.044 + 0.16 * (f.z - 1.16))
    color = blend(color, RED, side)
    color = blend(color, BLACK, line(f.ax - 0.042 + 0.16 * (f.z - 1.16), 0.0020))
    patch = edge(f.z - 1.112) * edge(1.142 - f.z) * edge(f.ax - 0.012) * edge(0.066 - f.ax)
    flash = checkers(f.ax, f.z)
    color = blend(color, blend(np.broadcast_to(WHITE, p.shape), BLACK, flash), patch)
    color = blend(color, DEEP_RED, line(f.z - 1.142, 0.0018) * edge(f.ax - 0.010) * edge(0.068 - f.ax))
    wear.fill(at, color, height, GLOSS, extra=0.18)


def paint_tie(wear: Atlas) -> None:
    """The jacket's empty sleeves, knotted at her hip: black shell with a red cuff stripe and a white piped edge."""
    at, p, _, _ = wear.select('coat')
    z = p[:, 2]
    color = flat(BLACK, p, 0.05, 90)
    height = z - np.where(p[:, 0] > 0.10, 0.796, 0.841)
    stripe = np.maximum(line(z - 1.014, 0.004), line(height - 0.041, 0.003))
    color = blend(color, RED, edge(0.033 - height))
    color = blend(color, WHITE, np.maximum(stripe, line(height - 0.009, 0.0025)))
    wear.fill(at, color, 0.0004 * fractal(p, 240, 2), 0.30, extra=0.3)


def paint_skirt(wear: Atlas) -> None:
    """Red at the hips, white in front and behind, with a chequered hem."""
    at, p, _, _ = wear.select('skirt')
    rise = p[:, 2] - SKIRT_HEM
    around = np.arctan2(p[:, 0], p[:, 1] + 0.015) * 0.2
    hip = np.abs(p[:, 0]) - 0.098 - 0.25 * (0.990 - p[:, 2])
    color = blend(flat(WHITE, p, 0.02, 60), RED, edge(hip))
    color = blend(color, BLACK, line(hip, 0.0022))
    hem = edge(2 * CHECK - rise)
    color = blend(color, blend(np.broadcast_to(WHITE, p.shape), BLACK, checkers(around, rise)), hem)
    color = blend(color, RED, line(rise - 2 * CHECK - 0.002, 0.0020))
    wear.fill(at, color, 0.0, GLOSS, extra=0.15)


def paint_trims(wear: Atlas) -> None:
    for coat, tint in (('collar', WHITE), ('ribbon', RED), ('trousers', RED)):
        at, p, _, _ = wear.select(coat)
        wear.fill(at, flat(tint, p, 0.05, 70), 0.0002 * fractal(p, 260, 2), 0.30, extra=0.2)
    # White boots up to the thigh, with a red and black stripe on the outside.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    color = blend(flat(WHITE, p, 0.02, 60), RED, line(f.outseam, 0.0085))
    color = blend(color, BLACK, line(np.abs(f.outseam) - 0.0110, 0.0016))
    wear.fill(at, color, creases(p, f, 0.0006), GLOSS, extra=0.15)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_tie(wear)
    paint_skirt(wear)
    paint_trims(wear)
    plain(wear, 'strap', BLACK, 0.80)
    paint_gloves(wear, BLACK, SHADE)
    paint_scrunchie(wear, DEEP_RED, RED)
    paint_skin(wear)
    plain(gear, 'clasp', CHROME, 0.16, 1.0)
    plain(gear, 'stud', CHROME, 0.24, 0.77, 0)
    lacquer(gear, False, RED, WHITE, CHROME)
    paint_skate(gear, SkatePaint(leather=WHITE, crease=SHADE, counter=RED, stay=RED, thread=BLACK, badge=RED, badge_rim=BLACK, scuff=SHADE,
                                 tongue=WHITE, label=RED, sole=BLACK, welt=RED, heel=BLACK, lace=BLACK, lace_shade=BLACK, metal=CHROME,
                                 wheel=RED, tread=DEEP_RED, ring=WHITE, hub=CHROME, stopper=BLACK, gloss=0.18))
