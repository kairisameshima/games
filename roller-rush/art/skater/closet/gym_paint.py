import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_sock, paint_straps

CHARCOAL, SLATE, WHITE = rgb(0x23262E), rgb(0x434856), rgb(0xF4F6F8)
MINT, DEEP_MINT, CORAL = rgb(0x3FE0B4), rgb(0x1A8E74), rgb(0xFF6A5A)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    knit = np.abs(np.sin(p[:, 2] * 2400))
    swoop = f.ax - 0.062 - 0.35 * (f.z - 1.12)
    color = blend(flat(MINT, p, 0.04, 60), CHARCOAL, edge(swoop))
    wear.fill(at, blend(color, WHITE, line(swoop, 0.0022)), creases(p, f, 0.0005) + 0.0001 * knit, 0.58, extra=0.5)

    # Charcoal with a mint panel down the outside of each thigh.
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    side = 0.024 - np.abs(p[:, 1] + 0.012)
    panel = edge(side) * (f.ax > 0.09)
    color = blend(flat(CHARCOAL, p, 0.06, 60), MINT, panel)
    color = blend(color, WHITE, line(side, 0.0020) * (f.ax > 0.09))
    wear.fill(at, color, creases(p, f, 0.0006), 0.56, extra=0.5)

    plain(wear, 'collar', CHARCOAL, 0.60)
    plain(wear, 'belt', SLATE, 0.62)
    at, p, _, _ = wear.select('towel')
    loops = fractal(p, 500, 2)
    middle = np.abs(p[:, 2] - p[:, 2].mean()) < 0.004
    wear.fill(at, np.where(middle[:, None], CORAL, WHITE) * (0.82 + 0.25 * loops)[:, None], 0.0012 * loops, 0.95, extra=1.0)

    paint_sock(wear, WHITE, ((0.372, 0.394, MINT), (0.340, 0.362, CORAL)))
    paint_knee_sleeves(wear, CHARCOAL, MINT)
    paint_caps(gear, CORAL, CORAL, WHITE)
    paint_straps(wear, CHARCOAL, MINT)
    paint_gloves(wear, CHARCOAL, SLATE)
    paint_scrunchie(wear, DEEP_MINT, MINT)
    plain_helmet(gear, MINT, CHARCOAL, CHARCOAL)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=WHITE, crease=rgb(0xC8CED4), counter=MINT, stay=CHARCOAL, thread=MINT, badge=CORAL, badge_rim=CHARCOAL, scuff=rgb(0xB8C0C6), tongue=WHITE, label=CORAL,
                                 sole=CHARCOAL, welt=MINT, heel=CHARCOAL, lace=CORAL, lace_shade=rgb(0xB03C30), wheel=CORAL, tread=rgb(0x9A3A30), ring=WHITE, hub=WHITE, stopper=MINT))
