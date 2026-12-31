import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, edge, flat, line
from outfits.shared.jackpot_paint import CREAM, GOLD, GOLD_BRIGHT, INK, brocade, suit_strip
from outfits.shared.jackpot_motif import BOW_TAG
from outfits.shared.uniform_paint import plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_skate, paint_skin, paint_straps

MAROON = rgb(0x4A0B1C)
MAROON_DEEP = rgb(0x2E0712)


def paint(wear: Atlas, gear: Atlas) -> None:
    # The shirt: crisp white poplin with a faint woven stripe.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    weave = np.abs(np.sin(f.x * 2400)) * 0.5 + 0.5
    color = flat(CREAM, p, 0.05, 90) * (0.94 + 0.06 * weave)[:, None]
    wear.fill(at, color, creases(p, f, 0.5) * 0.0006, 0.30, extra=0.5)

    # The waistcoat: dark maroon brocade, with the four suits stitched in gold down the spine and a gold edge.
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    color = brocade(np.broadcast_to(MAROON, p.shape), p)
    back = ~f.front
    icon = np.where(back & (np.abs(p[:, 2] - 1.168) < 0.140), suit_strip(1.308 - p[:, 2], p[:, 0], 0.070, 0.040), -1.0)
    color = blend(color, GOLD, 0.85 * edge(icon, 0.0012))
    color = blend(color, GOLD_BRIGHT, line(icon, 0.0006))
    wear.fill(at, color, creases(p, f, 0.6) * 0.0007 + 0.0004 * edge(icon, 0.0012), 0.24, extra=0.6)

    # Collar and cuffs in the shirt's white, the vest's gold piping, and the black bow tie at the throat.
    at, p, n, c = wear.select('collar')
    cuff = (np.abs(p[:, 0]) > 0.15) & (p[:, 2] < 1.05)
    color = np.where(cuff[:, None], np.broadcast_to(CREAM, p.shape), np.broadcast_to(GOLD, p.shape))
    color = np.where((p[:, 2] > 1.26)[:, None], np.broadcast_to(CREAM, p.shape), color)
    color = blend(color, INK, c[:, 2] == BOW_TAG)
    wear.fill(at, color, 0.0003 * np.abs(np.sin(c[:, 0] * 700)), 0.30, extra=0.5)

    # Trousers: black with a thin gold outseam stripe and a gold-bound cuff.
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    stripe = line(f.outseam, 0.0042)
    color = blend(np.broadcast_to(INK, p.shape), GOLD, stripe)
    wear.fill(at, color, creases(p, f, 0.5) * 0.0006 + 0.0008 * stripe, 0.34, extra=0.4)

    # Buttons and the watch chain, in gold.
    at, p, _, _ = gear.select('clasp')
    gear.fill(at, flat(GOLD, p, 0.06, 180), 0.0, 0.18, 1.0)

    # The gold band around the helmet.
    at, p, _, _ = wear.select('belt')
    wear.fill(at, flat(GOLD, p, 0.05, 140), 0.0, 0.16, 1.0)

    paint_knee_sleeves(wear, INK, GOLD)
    paint_caps(gear, cap=INK, plate=INK, emblem=GOLD)
    paint_straps(wear, INK, GOLD)
    plain_helmet(gear, INK, INK, INK)
    paint_gloves(wear, INK, MAROON_DEEP)
    paint_skin(wear, look=MakeUp(lips=rgb(0xA3294A), lids=rgb(0x5C2A38), ink=INK, polish=rgb(0x7A1428)))
    paint_skate(gear, SkatePaint(leather=INK, crease=rgb(0x2A2430), counter=INK, stay=GOLD, thread=GOLD, badge=GOLD, badge_rim=INK,
                                 scuff=rgb(0x3A3440), label=GOLD, tongue=INK, sole=INK, welt=GOLD, heel=INK, lace=GOLD, lace_shade=MAROON_DEEP,
                                 wheel=rgb(0xD3223C), tread=rgb(0x6E1024), ring=GOLD, hub=GOLD, stopper=INK, gloss=0.35))
