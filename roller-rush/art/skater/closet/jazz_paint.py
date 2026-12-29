import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import feathers, plain, plain_helmet
from designs import Figure, flat, line, sequins
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

CHAMPAGNE, GOLD, BRONZE = rgb(0xF4DCA8), rgb(0xE2AE52), rgb(0x8A5C24)
BLACK, ONYX, PEARL = rgb(0x18151A), rgb(0x34303A), rgb(0xF6EEE6)
# The fringe changes with the second colourway, the gold trim does not.
FRINGE = rgb(0xE0AC50)


def fans(u: np.ndarray, v: np.ndarray, pitch: float) -> np.ndarray:
    """The rays and arcs of stacked fans, as on old cinema fronts."""
    row = np.floor(v / (pitch * 0.5))
    a, b = ((u / pitch + 0.5 * (row % 2)) % 1 - 0.5) * pitch, v - row * pitch * 0.5
    reach, turn = np.hypot(a, b) / pitch, np.arctan2(a, b)
    rays = step(0.10, 0.05, np.abs((turn / 0.42 + 0.5) % 1 - 0.5)) * step(0.16, 0.18, reach) * step(0.42, 0.40, reach)
    arcs = np.maximum(step(0.030, 0.018, np.abs(reach - 0.46)), step(0.026, 0.014, np.abs(reach - 0.15)))
    return np.maximum(rays, arcs)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    around = np.arctan2(p[:, 0], -p[:, 1]) * 0.12
    disc, tone = sequins(around, f.z, 0.0070)
    ornament = fans(around, f.z, 0.056)
    color = blend(flat(BLACK, p, 0.05), GOLD, ornament) * (0.85 + 0.30 * tone)[:, None]
    wear.fill(at, color, 0.0009 * disc, 0.22 + 0.12 * tone, metal=0.25 + 0.65 * ornament, extra=0.2)
    plain(wear, 'skirt', BLACK, 0.50)
    # Every strand is dark where it is sewn on and gold at its tip.
    at, p, _, c = wear.select('frill')
    down = c[:, 1] / c[:, 1].max()
    thread = 0.86 + 0.20 * np.abs(np.sin(c[:, 0] * 2600))
    color = blend(blend(flat(BRONZE, p, 0.10, 90), FRINGE, step(0.0, 0.35, down)), CHAMPAGNE, step(0.45, 1.0, down))
    wear.fill(at, color * thread[:, None], 0.0, 0.34, metal=0.25, extra=0.6)
    feathers(wear, BLACK, CHAMPAGNE)
    at, p, _, c = wear.select('belt')
    beads = line((c[:, 0] % 0.0075) - 0.00375, 0.0022) * line(c[:, 1] - c[:, 1].max() / 2, 0.0060)
    wear.fill(at, blend(flat(GOLD, p, 0.05, 90), PEARL, beads * (p[:, 2] > 1.4)), 0.0007 * beads, 0.26, metal=0.8 * (1 - beads), extra=0.2)
    plain(wear, 'collar', GOLD, 0.26, 0.8)
    plain(wear, 'tights', BLACK, 0.34)
    plain(wear, 'trousers', BLACK, 0.55)
    plain(wear, 'strap', BLACK, 0.80)
    at, p, _, _ = gear.select('clasp')
    jewel = p[:, 2] > 1.4
    gear.fill(at, np.where(jewel[:, None], GOLD, PEARL) * np.ones(p.shape), 0.0, np.where(jewel, 0.12, 0.18), jewel.astype(float))
    plain_helmet(gear, BLACK, GOLD, BRONZE)
    paint_gloves(wear, BLACK, ONYX)
    paint_scrunchie(wear, BRONZE, GOLD)
    paint_skin(wear, look=MakeUp(lips=rgb(0x8E1428), lids=rgb(0x4A3428), ink=rgb(0x100C10), polish=GOLD))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=ONYX, counter=BLACK, stay=GOLD, thread=GOLD, badge=GOLD, badge_rim=BLACK, scuff=ONYX, tongue=BLACK, label=GOLD, sole=BLACK,
                                 welt=GOLD, heel=BLACK, lace=CHAMPAGNE, lace_shade=BRONZE, metal=GOLD, wheel=CHAMPAGNE, tread=BRONZE, ring=BLACK, hub=GOLD, stopper=GOLD, gloss=0.22))
