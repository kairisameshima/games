import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import HELMET, Atlas, blend, fractal, rgb
from designs import Figure, creases, edge, flat, line, rim_line
from recipes import SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

WHITE, SHADE = rgb(0xF6F5F7), rgb(0xCFCBD4)
RED, DEEP_RED = rgb(0xE01F36), rgb(0x9C1024)
BLACK = rgb(0x15141A)
CHROME = rgb(0xDCDFE6)
SKIRT_HEM = 0.768
CHECK = 0.013
# Enamel cloth shines more than cotton.
GLOSS = 0.24


def checkers(u: np.ndarray, v: np.ndarray, size: float = CHECK) -> np.ndarray:
    """1 on the black fields of a chequered flag."""
    return ((np.floor(u / size) + np.floor(v / size)) % 2).astype(float)


def paint_top(wear: Atlas) -> None:
    """The cropped top with red sides, and the arm covers with a chequered stripe."""
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    color, height = flat(WHITE, p, 0.02, 60), creases(p, f, 0.0007)
    side = edge(f.ax - 0.070 + 0.10 * (f.z - 1.10)) * ~f.sleeve
    color = blend(color, RED, side)
    color = blend(color, BLACK, line(f.ax - 0.068 + 0.10 * (f.z - 1.10), 0.0022) * ~f.sleeve)
    zip_line = line(f.x, 0.0024) * f.front * ~f.sleeve
    color = blend(color, BLACK, zip_line)
    stripe = edge(CHECK - np.abs(f.seam)) * f.sleeve
    color = blend(color, blend(np.broadcast_to(WHITE, p.shape), BLACK, checkers(f.seam, f.arm)), stripe)
    border = line(np.abs(f.seam) - CHECK - 0.0024, 0.0024) * f.sleeve
    color = blend(color, RED, border)
    wear.fill(at, color, height + 0.0006 * zip_line, GLOSS, extra=0.15)


def paint_skirt(wear: Atlas) -> None:
    """Red at the hips, white in front and behind, and a chequered hem."""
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
    for coat, tint in (('collar', RED), ('belt', BLACK), ('ribbon', RED), ('trousers', RED)):
        at, p, _, _ = wear.select(coat)
        wear.fill(at, flat(tint, p, 0.05, 70), 0.0002 * fractal(p, 260, 2), 0.30, extra=0.2)
    # White boots up to the thigh, with a red and black stripe on the outside.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    color = blend(flat(WHITE, p, 0.02, 60), RED, line(f.outseam, 0.0085))
    color = blend(color, BLACK, line(np.abs(f.outseam) - 0.0110, 0.0016))
    wear.fill(at, color, creases(p, f, 0.0006), GLOSS, extra=0.15)


def paint_helmet(gear: Atlas) -> None:
    """White lacquer with two red racing stripes, a chequered band above a red rim, and a black visor."""
    _, p, _, _ = gear.select('shell')
    rim = p[:, 2] - rim_line(p)
    around = np.arctan2(p[:, 0], p[:, 1] - HELMET[1]) * 0.125
    color = blend(flat(WHITE, p, 0.02), RED, line(np.abs(p[:, 0]) - 0.019, 0.0095))
    band = edge(rim - 0.010) * edge(0.010 + 2 * CHECK - rim)
    color = blend(color, blend(np.broadcast_to(WHITE, p.shape), BLACK, checkers(around, rim - 0.010)), band)
    color = blend(color, RED, edge(0.010 - rim))
    fill_shell(gear, color, 0.0, 0.12)
    paint_helmet_lining(gear, BLACK)
    at, p, _, _ = gear.select('peak')
    gear.fill(at, flat(BLACK, p, 0.04, 80), 0.0, 0.10)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_top(wear)
    paint_skirt(wear)
    paint_trims(wear)
    paint_gloves(wear, BLACK, SHADE)
    paint_scrunchie(wear, DEEP_RED, RED)
    paint_skin(wear)
    at, p, _, _ = gear.select('clasp')
    gear.fill(at, flat(CHROME, p, 0.05, 160), 0.0, 0.16, 1.0)
    paint_helmet(gear)
    paint_skate(gear, SkatePaint(leather=WHITE, crease=SHADE, counter=RED, stay=RED, thread=BLACK, badge=RED, badge_rim=BLACK, scuff=SHADE,
                                 tongue=WHITE, label=RED, sole=BLACK, welt=RED, heel=BLACK, lace=BLACK, lace_shade=BLACK, metal=CHROME,
                                 wheel=RED, tread=DEEP_RED, ring=WHITE, hub=CHROME, stopper=BLACK, gloss=0.18))
