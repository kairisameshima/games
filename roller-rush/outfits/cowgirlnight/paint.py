import numpy as np

from atlas import Atlas, blend, fractal, rgb
from designs import flat, line, sequins
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, denim, paint_gloves, paint_scrunchie, paint_skate, paint_skin

TURQUOISE, COPPER, DEEP_COPPER = rgb(0x2AA9A0), rgb(0xB5652D), rgb(0x7A3D1C)
BLACK, CREAM = rgb(0x171218), rgb(0xEDE3D2)
CRIMSON, DEEP_CRIMSON = rgb(0xB01030), rgb(0x5C0818)
SADDLE, TAN = rgb(0x6B4226), rgb(0x9C6B3E)


def paint_shorts(wear: Atlas) -> None:
    """Dark wash denim with copper stitching down the sides and the fly."""
    at, p, n, _ = wear.select('trousers')
    color, height = denim(p, np.clip(0.38 + 0.5 * (fractal(p, 20, 3) - 0.5), 0, 1))
    front = n[:, 1] < 0
    stitch = np.maximum(line(p[:, 0] - 0.012, 0.0008) * front, line(p[:, 1] + 0.010, 0.0010) * (np.abs(p[:, 0]) > 0.09))
    wear.fill(at, blend(color, COPPER, stitch), height + 0.0004 * stitch, 0.82, extra=0.8)


def paint_vest(wear: Atlas) -> None:
    """Lighter wash denim than the cutoffs, with copper topstitch down the open front."""
    at, p, n, _ = wear.select('jacket')
    color, height = denim(p, np.clip(0.64 + 0.4 * (fractal(p, 24, 3) - 0.5), 0, 1))
    edge_stitch = line(np.abs(p[:, 0]) - 0.050, 0.0032) * (p[:, 1] < -0.01)
    wear.fill(at, blend(color, COPPER, edge_stitch), height, 0.80, extra=0.75)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Rhinestone cups, sparkling all over.
    at, p, _, _ = wear.select('suit')
    around = np.arctan2(p[:, 0], -p[:, 1] - 0.02) * 0.11
    disc, tone = sequins(around, p[:, 2], 0.0062)
    color = blend(flat(CRIMSON, p, 0.06, 70), np.ones(3), 0.14 * np.clip(tone, 0, 1))
    wear.fill(at, color, 0.0006 * disc, 0.22 + 0.08 * np.clip(tone, 0, 1), metal=0.55, extra=0.15)

    paint_vest(wear)
    paint_shorts(wear)

    # Dark saddle suede for the chap strap and its fringe.
    at, p, _, _ = wear.select('coat')
    nap = fractal(p, 130, 3)
    color = blend(np.broadcast_to(SADDLE, p.shape), TAN, 0.40 * nap)
    color[p[:, 2] > 1.38] = BLACK
    wear.fill(at, color * (0.85 + 0.25 * nap)[:, None], 0.0006 * nap, 0.88, extra=0.85)

    plain(wear, 'collar', BLACK, 0.34, 0.10)
    at, p, _, _ = wear.select('belt')
    wear.fill(at, np.where((p[:, 2] > 1.38)[:, None], SADDLE, BLACK), 0.0, 0.40, 0.10)
    plain(wear, 'strap', BLACK, 0.80)

    # Turquoise stone set in a copper rim, on every gem, concho, buckle and spur.
    at, p, _, c = gear.select('stud')
    centre = (c[:, 2] > 0) & (c[:, 1] > 0.004)
    color = np.where(centre[:, None], np.broadcast_to(TURQUOISE, p.shape), np.broadcast_to(COPPER, p.shape))
    gear.fill(at, color, 0.0002 * fractal(p, 260, 2), 0.24, metal=np.where(centre, 0.10, 0.85))

    plain_helmet(gear, BLACK, TURQUOISE, SADDLE)
    paint_gloves(wear, SADDLE, TAN)
    paint_scrunchie(wear, DEEP_CRIMSON, CRIMSON)
    paint_skin(wear, look=MakeUp(lips=rgb(0xB0143C), lids=rgb(0x5C1E2E), ink=BLACK, polish=CRIMSON))
    paint_skate(gear, SkatePaint(leather=SADDLE, crease=DEEP_COPPER, counter=SADDLE, stay=COPPER, thread=CREAM, badge=COPPER, badge_rim=DEEP_COPPER, scuff=rgb(0x4A2E18),
                                 tongue=SADDLE, label=TURQUOISE, sole=BLACK, welt=CREAM, heel=BLACK, lace=CREAM, lace_shade=TAN, metal=COPPER, wheel=TURQUOISE,
                                 tread=DEEP_COPPER, ring=CREAM, hub=COPPER, stopper=SADDLE, gloss=0.12))
