import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import SKIN, Atlas, blend, rgb
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

NAVY, DEEP_NAVY, WHITE, SHADE = rgb(0x1C2C58), rgb(0x101A38), rgb(0xF8F6F0), rgb(0xCFCDD0)
RED, DEEP_RED, GOLD = rgb(0xD0202E), rgb(0x7E0E18), rgb(0xE8BC4E)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    seam = line(f.ax - 0.048 - 0.30 * (f.z - 1.10), 0.0014)
    wear.fill(at, blend(flat(NAVY, p, 0.06, 60), WHITE, seam), creases(p, f, 0.0006), 0.60, extra=0.6)
    # White shorts with a buttoned flap in front.
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    flap = np.maximum(line(f.ax - 0.062 + 0.10 * (0.99 - f.z), 0.0010) * (f.z > 0.905), line(f.z - 0.905, 0.0010) * (f.ax < 0.054)) * f.front
    wear.fill(at, blend(flat(WHITE, p, 0.03, 60), SHADE * 0.8, flap), creases(p, f, 0.0006) - 0.0004 * flap, 0.58, extra=0.6)
    # Nylons with a dark seam up the back.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    back = np.abs(np.abs(f.turn) - np.pi / 2) * f.reach
    seam = edge(0.0016 - back) * (n[:, 1] > 0)
    wear.fill(at, blend(np.broadcast_to(SKIN * 0.86, p.shape), DEEP_NAVY, seam), 0.0, 0.42, extra=0.3)
    plain(wear, 'frill', WHITE, 0.75, extra=0.8)
    plain(wear, 'collar', WHITE, 0.55)
    plain(wear, 'belt', NAVY, 0.55)
    plain(wear, 'ribbon', RED, 0.45)
    plain(wear, 'strap', DEEP_NAVY, 0.80)
    plain(gear, 'clasp', GOLD, 0.18, 1.0)
    plain_helmet(gear, NAVY, WHITE, DEEP_NAVY)
    paint_gloves(wear, WHITE, SHADE)
    paint_scrunchie(wear, DEEP_RED, RED)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC81424), lids=rgb(0xA88070), ink=rgb(0x18100E), polish=RED))
    paint_skate(gear, SkatePaint(leather=NAVY, crease=DEEP_NAVY, counter=WHITE, stay=WHITE, thread=WHITE, badge=GOLD, badge_rim=NAVY, scuff=rgb(0x3A4A78), tongue=WHITE, label=RED, sole=DEEP_NAVY,
                                 welt=WHITE, heel=RED, lace=RED, lace_shade=DEEP_RED, metal=GOLD, wheel=RED, tread=DEEP_RED, ring=WHITE, hub=GOLD, stopper=WHITE, gloss=0.14))
