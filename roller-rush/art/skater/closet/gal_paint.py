import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb
from closet.uniform_paint import fur, leopard, plain
from designs import edge, flat, line, rim_line
from recipes import Complexion, MakeUp, SkatePaint, denim, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

WHITE, HOT_PINK, DEEP_PINK = rgb(0xFBF6F2), rgb(0xFF4FA0), rgb(0xB01E66)
GOLD, COCOA, POLLEN = rgb(0xF0C050), rgb(0x2C1A14), rgb(0xFFD23C)
FAIR = Complexion(base=rgb(0xDCAE94), shade=rgb(0xB27E68), blush=rgb(0xE0857C), bright=rgb(0xF2CDB6), lids=rgb(0xC87C80), freckle=rgb(0xC08E74), sheen=rgb(0xFFE6D6), rouge=rgb(0xE87888))


def paint_shorts(wear: Atlas) -> None:
    """Washed denim with gold stitching at the sides and the fly."""
    at, p, n, _ = wear.select('trousers')
    color, height = denim(p, np.clip(0.55 + 0.5 * (fractal(p, 20, 3) - 0.5), 0, 1))
    front = n[:, 1] < 0
    stitch = np.maximum(line(p[:, 0] - 0.012, 0.0008) * front, line(p[:, 1] + 0.010, 0.0010) * (np.abs(p[:, 0]) > 0.09))
    wear.fill(at, blend(color, GOLD, stitch), height + 0.0004 * stitch, 0.82, extra=0.8)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, _, _ = wear.select('suit')
    wear.fill(at, leopard(p), 0.0002 * fractal(p, 300, 2), 0.50, extra=0.5)
    paint_shorts(wear)
    at, p, _, _ = wear.select('lining')
    knit = np.abs(np.sin(np.arctan2(p[:, 1] + 0.01, np.abs(p[:, 0]) - 0.073) * 24))
    choker = p[:, 2] > 1.2
    wear.fill(at, np.where(choker[:, None], HOT_PINK, flat(WHITE, p, 0.04, 60) * (0.82 + 0.18 * knit)[:, None]), 0.0012 * knit * ~choker, 0.90, extra=0.9)
    at, p, _, _ = wear.select('fur')
    fur(wear, flat(WHITE, p, 0.04, 60), at, p)
    at, p, _, _ = wear.select('ribbon')
    wear.fill(at, flat(HOT_PINK, p, 0.10, 120), 0.0003 * fractal(p, 200, 2), 0.50, extra=0.5)
    plain(wear, 'frill', POLLEN, 0.60)
    plain(wear, 'collar', HOT_PINK, 0.36)
    plain(wear, 'belt', rgb(0xC4D4EA), 0.80)
    plain(wear, 'strap', COCOA, 0.80)
    for coat in ('clasp', 'chain'):
        plain(gear, coat, GOLD, 0.16, 1.0)

    # Hot pink with a leopard band around the rim.
    _, p, _, _ = gear.select('shell')
    rim = p[:, 2] - rim_line(p)
    band = edge(0.032 - rim)
    color = blend(flat(HOT_PINK, p, 0.03), leopard(p), band)
    color = blend(color, GOLD, line(rim - 0.034, 0.0020))
    fill_shell(gear, color, 0.0, 0.14, metal=line(rim - 0.034, 0.0020))
    paint_helmet_lining(gear, COCOA)

    paint_gloves(wear, HOT_PINK, WHITE)
    paint_scrunchie(wear, DEEP_PINK, HOT_PINK)
    paint_skin(wear, look=MakeUp(lips=rgb(0xE0607C), lids=rgb(0xE8A0A8), ink=COCOA, polish=HOT_PINK), tone=FAIR)
    paint_skate(gear, SkatePaint(leather=WHITE, crease=rgb(0xDCCFC4), counter=HOT_PINK, stay=HOT_PINK, thread=GOLD, badge=GOLD, badge_rim=DEEP_PINK, scuff=rgb(0xD0C2B8), tongue=WHITE, label=HOT_PINK,
                                 sole=COCOA, welt=GOLD, heel=HOT_PINK, lace=HOT_PINK, lace_shade=DEEP_PINK, metal=GOLD, wheel=HOT_PINK, tread=DEEP_PINK, ring=WHITE, hub=GOLD, stopper=GOLD, gloss=0.10))
