import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import SKIN, Atlas, blend, rgb
from closet.uniform_paint import feathers, net, plain, plain_helmet
from designs import Figure, line, sequins
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

RUBY, DEEP_RUBY, HOT, BLUSH = rgb(0xC01440), rgb(0x640A24), rgb(0xFF3A86), rgb(0xFFB8D4)
GOLD, BLACK = rgb(0xF0C45A), rgb(0x160C12)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Ruby sequins with gold swags over the front.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    around = np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.11
    disc, sparkle = sequins(around, p[:, 2], 0.0062)
    swag = np.minimum(np.abs((f.z - 1.02 - 1.6 * f.ax ** 1.3) % 0.050 - 0.025), 1.0)
    gold = line(swag, 0.0022)
    color = blend(np.broadcast_to(RUBY, p.shape) * (0.72 + 0.45 * np.clip(sparkle, 0, 1))[:, None], GOLD, gold)
    wear.fill(at, color, 0.0006 * disc + 0.0006 * gold, 0.26, metal=0.75, extra=0.1)
    feathers(wear, HOT, BLUSH, 0.12)
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    legs = net(p, SKIN, BLACK, f.outseam, f.z, 0.013)
    wear.fill(at, np.where(f.sleeve[:, None], RUBY * 0.8, legs), 0.0, np.where(f.sleeve, 0.30, 0.55), extra=0.3)
    plain(wear, 'collar', GOLD, 0.24, 1.0)
    plain(wear, 'belt', GOLD, 0.24, 1.0)
    plain(wear, 'strap', BLACK, 0.80)
    plain(gear, 'clasp', GOLD, 0.16, 1.0)
    plain_helmet(gear, RUBY, GOLD, DEEP_RUBY)
    paint_gloves(wear, DEEP_RUBY, RUBY)
    paint_scrunchie(wear, DEEP_RUBY, HOT)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC01838), lids=rgb(0xC04880), ink=BLACK, polish=RUBY))
    paint_skate(gear, SkatePaint(leather=RUBY, crease=DEEP_RUBY, counter=RUBY, stay=DEEP_RUBY, thread=GOLD, badge=GOLD, badge_rim=DEEP_RUBY, scuff=DEEP_RUBY, tongue=RUBY, label=GOLD, sole=BLACK,
                                 welt=GOLD, heel=GOLD, lace=GOLD, lace_shade=rgb(0xA8842E), metal=GOLD, wheel=HOT, tread=DEEP_RUBY, ring=GOLD, hub=GOLD, stopper=RUBY, gloss=0.18, shine=0.4))
