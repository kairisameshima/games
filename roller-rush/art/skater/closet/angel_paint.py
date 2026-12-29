import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, rgb
from closet.uniform_paint import feathers, plain, plain_helmet
from designs import Figure, creases, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

WHITE, CLOUD, SKY = rgb(0xFAF8F4), rgb(0xD6D4E0), rgb(0xBFE4FA)
GOLD, LIGHT = rgb(0xE8C05A), rgb(0xFFE9A0)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    seam = np.maximum(line(f.ax - 0.046 - 0.14 * np.abs(f.z - 1.02), 0.0018), line(f.x, 0.0012) * f.front)
    wear.fill(at, blend(flat(WHITE, p, 0.03, 60), GOLD, seam), creases(p, f, 0.0007) + 0.0006 * seam, 0.32, metal=0.8 * seam, extra=0.3)
    feathers(wear, WHITE, SKY, 0.15)
    plain(wear, 'collar', GOLD, 0.28, 0.9)
    plain(wear, 'belt', GOLD, 0.30, 0.8)
    plain(wear, 'tights', WHITE, 0.45)
    plain(wear, 'strap', CLOUD, 0.80)
    plain(gear, 'clasp', GOLD, 0.18, 1.0)
    at, p, _, _ = gear.select('mask')
    gear.fill(at, flat(LIGHT, p, 0.02), 0.0, 0.15, light=0.8)
    plain_helmet(gear, WHITE, GOLD, CLOUD)
    paint_gloves(wear, WHITE, CLOUD)
    paint_scrunchie(wear, GOLD, LIGHT)
    paint_skin(wear, look=MakeUp(lips=rgb(0xD87078), lids=rgb(0xE8C890), ink=rgb(0x8A6430), polish=GOLD))
    paint_skate(gear, SkatePaint(leather=WHITE, crease=CLOUD, counter=WHITE, stay=GOLD, thread=GOLD, badge=GOLD, badge_rim=WHITE, scuff=CLOUD, tongue=WHITE, label=GOLD, sole=GOLD, welt=GOLD,
                                 heel=WHITE, lace=GOLD, lace_shade=rgb(0xA8842E), metal=GOLD, wheel=SKY, tread=CLOUD, ring=GOLD, hub=GOLD, stopper=GOLD, gloss=0.12))
