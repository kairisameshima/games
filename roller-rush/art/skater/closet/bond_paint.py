import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, rgb
from closet.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

IVORY, SAND, KHAKI, DARK = rgb(0xF8F4EA), rgb(0xD8CCB4), rgb(0xB8A47C), rgb(0x2A241E)
BRASS, SEA = rgb(0xD8B25A), rgb(0x1E7E94)


def paint(wear: Atlas, gear: Atlas) -> None:
    plain(wear, 'suit', IVORY, 0.55, extra=0.5)
    plain(wear, 'collar', IVORY, 0.50)
    plain(wear, 'belt', KHAKI, 0.75, extra=0.7)
    plain(wear, 'strap', DARK, 0.80)
    plain(gear, 'clasp', BRASS, 0.20, 1.0)
    plain(gear, 'sheath', DARK, 0.50)
    plain(gear, 'hose', DARK, 0.60)
    at, p, _, _ = gear.select('mask')
    rise = np.clip((p[:, 2] - p[:, 2].min()) / np.ptp(p[:, 2]), 0, 1)
    gear.fill(at, blend(np.broadcast_to(SEA * 0.4, p.shape), SEA, rise), 0.0, 0.04)
    plain_helmet(gear, IVORY, KHAKI, DARK)
    paint_gloves(wear, IVORY, SAND)
    paint_scrunchie(wear, KHAKI, SAND)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC85A54), lids=rgb(0xA8805C), ink=DARK, polish=rgb(0xD04A44)))
    paint_skate(gear, SkatePaint(leather=IVORY, crease=SAND, counter=IVORY, stay=KHAKI, thread=KHAKI, badge=BRASS, badge_rim=KHAKI, scuff=SAND, tongue=IVORY, label=KHAKI, sole=KHAKI, welt=KHAKI,
                                 heel=KHAKI, lace=IVORY, lace_shade=SAND, metal=BRASS, wheel=SEA, tread=rgb(0x0E4A58), ring=IVORY, hub=BRASS, stopper=KHAKI))
