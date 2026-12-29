import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import fur, plain
from designs import edge, flat, rim_line
from recipes import MakeUp, SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

MILK, INK, PINK, ROSE = rgb(0xFBF7F0), rgb(0x1A1618), rgb(0xF7A8BC), rgb(0xD8587A)
GOLD, IVORY, CREAM = rgb(0xE8B840), rgb(0xE8DCC4), rgb(0xD4CCC4)


def cowhide(p: np.ndarray, frequency: float = 22) -> np.ndarray:
    """Large black patches with soft outlines on white."""
    return blend(flat(MILK, p, 0.03, 60), INK, step(0.53, 0.55, fractal(p, frequency, 2, 31)))


def paint(wear: Atlas, gear: Atlas) -> None:
    for coat in ('suit', 'trousers', 'tights'):
        at, p, _, _ = wear.select(coat)
        wear.fill(at, cowhide(p), 0.0002 * fractal(p, 260, 2), 0.62, extra=0.7)
    at, p, n, _ = wear.select('fur')
    tail = p[:, 2] < 1.2
    inner = (n[:, 1] < -0.3) & ~tail
    tuft = step(0.66, 0.62, p[:, 2]) * tail
    color = np.where(inner[:, None], PINK, np.where(tail[:, None], MILK, INK))
    fur(wear, blend(color, INK, tuft), at, p)
    plain(wear, 'lining', PINK, 0.35)
    plain(wear, 'collar', PINK, 0.45)
    plain(wear, 'belt', PINK, 0.50)
    plain(wear, 'strap', INK, 0.80)
    plain(gear, 'clasp', GOLD, 0.18, 1.0)
    plain(gear, 'horn', IVORY, 0.30)
    _, p, _, _ = gear.select('shell')
    fill_shell(gear, blend(cowhide(p, 15), PINK, edge(0.010 - (p[:, 2] - rim_line(p)))), 0.0, 0.18)
    paint_helmet_lining(gear, INK)
    paint_gloves(wear, INK, PINK)
    paint_scrunchie(wear, ROSE, PINK)
    paint_skin(wear, look=MakeUp(lips=rgb(0xD06078), lids=rgb(0xD898A4), ink=INK, polish=PINK))
    paint_skate(gear, SkatePaint(leather=MILK, crease=CREAM, counter=INK, stay=INK, thread=PINK, badge=PINK, badge_rim=INK, scuff=CREAM, tongue=MILK, label=ROSE, sole=INK, welt=PINK, heel=INK, lace=PINK,
                                 lace_shade=ROSE, metal=GOLD, wheel=PINK, tread=ROSE, ring=MILK, hub=GOLD, stopper=ROSE))
