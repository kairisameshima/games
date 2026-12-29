import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import HELMET, Atlas, blend, rgb
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, capsule, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

NAVY, NAVY_DEEP = rgb(0x1E3A9A), rgb(0x14276E)
COLLAR_WHITE = rgb(0xFAF8F4)
EDGE_GOLD, BUTTON_GOLD = rgb(0xE8BC4E), rgb(0xE8BD4E)
BELT_WHITE, STRIPE_BLUE = rgb(0xFCFAF6), rgb(0x2C52B8)
CAP_WHITE, CAP_ANCHOR = rgb(0xF6F4EE), rgb(0x16296E)
SKATE_WHITE, SKATE_NAVY = rgb(0xFDFBF8), rgb(0x182C7E)
STRIPE_GROUND, STOCKING_BLUE = rgb(0xFBF8F3), rgb(0xA9C6F2)
ANCHOR_SCALE = 1.75


def anchor(p: np.ndarray) -> np.ndarray:
    """1 where a small anchor sits on the brim, once in front and once behind."""
    dx, dy = p[:, 0] - HELMET[0], p[:, 1] - HELMET[1]
    angle = np.arctan2(dx, -dy)
    reach = np.hypot(dx, dy)
    marks = np.zeros(len(p))
    for centre in (0.0, np.pi):
        # The outside of the brim, which stands higher on one side since the cap is tilted.
        near = (np.abs(((angle - centre + np.pi) % (2 * np.pi)) - np.pi) < 0.40) & (reach > 0.80 * reach.max())
        mid = (p[near, 2].min() + p[near, 2].max()) / 2
        u, v = dx / ANCHOR_SCALE, (p[:, 2] - mid) / ANCHOR_SCALE
        shape = np.max([
            capsule(u, v, np.array([0.0, -0.0095]), np.array([0.0, 0.0075]), 0.0022, 0.0022),
            capsule(u, v, np.array([-0.0075, 0.0010]), np.array([0.0075, 0.0010]), 0.0020, 0.0020),
            0.0018 - np.abs(np.hypot(u, v - 0.0120) - 0.0040),
            capsule(u, v, np.array([0.0, -0.0095]), np.array([-0.0075, -0.0040]), 0.0018, 0.0009),
            capsule(u, v, np.array([0.0, -0.0095]), np.array([0.0075, -0.0040]), 0.0018, 0.0009),
        ], axis=0)
        marks = np.where(near, np.maximum(marks, edge(shape)), marks)
    return marks


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    # Princess seams run straight up from the waist, front and back alike.
    piping = np.maximum(line(f.ax - 0.056, 0.0022), line(f.ax - 0.098, 0.0022) * (f.z < 1.05))
    wear.fill(at, blend(flat(NAVY, p, 0.05, 50), COLLAR_WHITE, piping), 0.0006 * (1 - piping), 0.58, extra=0.6)
    at, p, n, c = wear.select('skirt')
    height = c[:, 1].max() - c[:, 1]
    color = flat(NAVY, p, 0.05, 45)
    gold_band = edge(0.014 - height)
    white_band = line(height - 0.023, 0.009) * (1 - gold_band)
    color = blend(color, EDGE_GOLD, gold_band)
    color = blend(color, COLLAR_WHITE, white_band)
    wear.fill(at, color, 0.0006 * gold_band, 0.55, extra=0.6)
    at, p, n, _ = wear.select('tights')
    stripe = edge(0.25 - np.abs((p[:, 2] / 0.036) % 1 - 0.5), 0.02)
    wear.fill(at, blend(flat(STRIPE_GROUND, p, 0.03, 60), STOCKING_BLUE, stripe), 0.0003 * stripe, 0.46, extra=0.4)
    at, p, n, _ = wear.select('ribbon')
    stripe = edge(0.25 - np.abs((p[:, 2] / 0.022) % 1 - 0.5), 0.02)
    wear.fill(at, blend(flat(STRIPE_GROUND, p, 0.03, 50), STRIPE_BLUE, stripe), 0.0003 * stripe, 0.50, extra=0.4)
    at, p, n, _ = wear.select('frill')
    mark = anchor(p)
    wear.fill(at, blend(flat(CAP_WHITE, p, 0.04, 60), CAP_ANCHOR, mark), 0.0008 * mark, 0.40, extra=0.5)
    plain(wear, 'collar', COLLAR_WHITE, 0.55)
    plain(wear, 'rope', BELT_WHITE, 0.55, extra=0.5)
    plain(wear, 'trousers', NAVY, 0.55)
    plain(gear, 'clasp', EDGE_GOLD, 0.18, 1.0)
    plain(gear, 'crest', BUTTON_GOLD, 0.30, 0.55)
    plain_helmet(gear, NAVY, COLLAR_WHITE, NAVY_DEEP)
    paint_gloves(wear, COLLAR_WHITE, rgb(0xCFCDD0))
    paint_scrunchie(wear, NAVY_DEEP, NAVY)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC81424), lids=rgb(0xA88070), ink=rgb(0x18100E), polish=rgb(0xC81424)))
    paint_skate(gear, SkatePaint(leather=SKATE_WHITE, crease=rgb(0xD4D0D6), counter=SKATE_NAVY, stay=SKATE_NAVY, thread=rgb(0xD4D0D6), badge=EDGE_GOLD, badge_rim=SKATE_NAVY,
                                 scuff=rgb(0xA8A2A8), tongue=SKATE_WHITE, label=SKATE_NAVY, sole=SKATE_NAVY, welt=SKATE_WHITE, heel=SKATE_NAVY, lace=SKATE_NAVY,
                                 lace_shade=rgb(0x0E1A4A), metal=EDGE_GOLD, wheel=SKATE_WHITE, tread=rgb(0xC9C5C2), ring=SKATE_WHITE, hub=EDGE_GOLD, stopper=SKATE_NAVY, gloss=0.18))
