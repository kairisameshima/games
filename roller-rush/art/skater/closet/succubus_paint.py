import sys
from pathlib import Path

import numpy as np
from scipy.spatial import cKDTree

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, heart, rgb, step
from closet import devil_wing
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

NIGHT, VIOLET, MAGENTA, PINK = rgb(0x1A1024), rgb(0x5A2A86), rgb(0xD0288C), rgb(0xFF86CE)
SILVER = rgb(0xE2DCE8)
# As in succubus_cut.py.
WING_SIZE = 0.62


def paint_suit(wear: Atlas) -> None:
    """Dark satin with violet sides and magenta seams."""
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    side = f.ax - 0.052 - 0.10 * np.abs(f.z - 1.02)
    seam = line(side, 0.0016)
    color = blend(flat(NIGHT, p, 0.06, 60), VIOLET, edge(side))
    color = blend(color, MAGENTA, seam)
    wear.fill(at, color, creases(p, f, 0.0007) + 0.0006 * seam, 0.22, extra=0.15)


def paint_wings(wear: Atlas) -> None:
    at, p, _, _ = wear.select('cape')
    flat_p = devil_wing.flatten(p) / WING_SIZE
    reach = np.hypot(*(flat_p - devil_wing.WRIST).T)
    near = cKDTree(np.vstack([*devil_wing.FINGERS, devil_wing.ARM])).query(flat_p)[0]
    color = blend(np.broadcast_to(VIOLET * 0.7, p.shape), MAGENTA, step(0.05, 0.36, reach))
    color = blend(color, NIGHT, 0.85 * step(0.018, 0.006, near))
    wear.fill(at, color * (0.88 + 0.24 * fractal(p, 60, 3))[:, None], 0.0, 0.40, extra=0.6, light=0.25 * step(0.18, 0.36, reach))


def paint_legs_and_arms(wear: Atlas) -> None:
    """Dark at the hands and feet, violet at the top, with a heart on the outside of each stocking."""
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    rise = np.where(f.sleeve, step(0.30, 0.08, f.arm), step(0.20, 0.62, f.z))
    color = blend(flat(NIGHT, p, 0.05, 80), VIOLET, rise)
    mark = np.where(f.sleeve, -1.0, heart(f.outseam / 0.040, (f.z - 0.560) / 0.040) * 0.040)
    color = blend(color, PINK, edge(mark))
    wear.fill(at, color, 0.0002 * edge(mark), 0.26, extra=0.2, light=0.4 * edge(mark))


def paint_horns_and_tail(gear: Atlas) -> None:
    at, p, _, c = gear.select('horn')
    along = c[:, 1] / c[:, 1].max()
    ring = 0.5 + 0.5 * np.sin(along * 110)
    gear.fill(at, blend(np.broadcast_to(NIGHT, p.shape), VIOLET * 1.3, step(0.35, 1.0, along)) * (0.80 + 0.20 * ring)[:, None], 0.0008 * ring, 0.16)
    at, p, _, _ = gear.select('whip')
    # The heart at the end of the tail hangs to her right, below the wings.
    tip = (p[:, 0] < -0.15) & (p[:, 2] < 0.90) & (p[:, 2] > 0.79)
    gear.fill(at, np.where(tip[:, None], MAGENTA * 1.1, NIGHT), 0.0, 0.14, light=0.35 * tip)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_suit(wear)
    paint_wings(wear)
    paint_legs_and_arms(wear)
    paint_horns_and_tail(gear)
    plain(wear, 'collar', MAGENTA, 0.28)
    plain(wear, 'ribbon', NIGHT, 0.32)
    plain(wear, 'strap', NIGHT, 0.80)
    plain(gear, 'clasp', SILVER, 0.16, 1.0)
    plain_helmet(gear, VIOLET * 0.55, MAGENTA, NIGHT)
    paint_gloves(wear, NIGHT, VIOLET)
    paint_scrunchie(wear, VIOLET, MAGENTA)
    paint_skin(wear, look=MakeUp(lips=rgb(0xB01E70), lids=rgb(0x7A2C86), ink=rgb(0x3A0F3A), polish=MAGENTA))
    paint_skate(gear, SkatePaint(leather=NIGHT, crease=VIOLET * 0.7, counter=NIGHT, stay=VIOLET, thread=MAGENTA, badge=PINK, badge_rim=NIGHT, scuff=VIOLET * 0.6,
                                 tongue=NIGHT, label=MAGENTA, sole=NIGHT, welt=MAGENTA, heel=NIGHT, lace=MAGENTA, lace_shade=VIOLET, metal=SILVER,
                                 wheel=MAGENTA, tread=VIOLET, ring=PINK, hub=NIGHT, stopper=VIOLET, gloss=0.18, shine=0.3))
