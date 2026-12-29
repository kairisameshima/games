import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import fur, plain, plain_helmet
from designs import Figure, flat
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

RED, DEEP_RED, SNOW, SHADE = rgb(0xC81828), rgb(0x74101A), rgb(0xFBF8F4), rgb(0xD4D0D4)
GREEN, GOLD, BLACK = rgb(0x1E7A44), rgb(0xECC056), rgb(0x17131A)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Crushed velvet.
    for coat in ('suit', 'skirt', 'coat'):
        at, p, _, _ = wear.select(coat)
        nap = fractal(p, 70, 3)
        wear.fill(at, blend(np.broadcast_to(DEEP_RED, p.shape), RED, 0.45 + 0.75 * nap), 0.0004 * nap, 0.82, extra=1.0)
    at, p, _, _ = wear.select('fur')
    fur(wear, flat(SNOW, p, 0.03, 60), at, p)
    # Candy canes.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    stripes = step(-0.1, 0.1, np.sin((f.z + 0.5 * f.outseam) * 2 * np.pi / 0.052))
    color = np.where(f.sleeve[:, None], flat(RED, p, 0.05, 60), blend(flat(SNOW, p, 0.03, 60), RED, stripes))
    wear.fill(at, color, 0.0, 0.50, extra=0.6)
    plain(wear, 'collar', GREEN, 0.50)
    plain(wear, 'ribbon', GREEN, 0.45)
    plain(wear, 'belt', BLACK, 0.26)
    plain(wear, 'trousers', RED, 0.55)
    plain(wear, 'strap', BLACK, 0.80)
    plain(gear, 'clasp', GOLD, 0.16, 1.0)
    plain_helmet(gear, RED, SNOW, DEEP_RED)
    paint_gloves(wear, RED, DEEP_RED)
    paint_scrunchie(wear, GREEN * 0.6, GREEN)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC02030), lids=rgb(0xC89A58), ink=rgb(0x2A1A14), polish=GREEN))
    paint_skate(gear, SkatePaint(leather=SNOW, crease=SHADE, counter=RED, stay=RED, thread=GOLD, badge=GREEN, badge_rim=GOLD, scuff=SHADE, tongue=SNOW, label=GREEN, sole=BLACK, welt=RED, heel=BLACK,
                                 lace=RED, lace_shade=DEEP_RED, metal=GOLD, wheel=GREEN, tread=rgb(0x0E4024), ring=SNOW, hub=GOLD, stopper=RED, gloss=0.12))
