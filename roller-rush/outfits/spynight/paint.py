import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, edge, flat, line
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

BLACK, GRAPHITE, STEEL = rgb(0x121318), rgb(0x2A2D38), rgb(0xD6DAE2)
BLUE = rgb(0x2E6FF0)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Graphite patent panels at the sides, the sleeves and the legs, lit blue along the real seams and the zip.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    torso = ~f.sleeve & ~f.leg
    side = f.ax - 0.056 - 0.15 * np.abs(f.z - 1.01)
    panel = np.maximum(edge(side) * torso, np.maximum(edge(0.013 - np.abs(f.outseam)) * f.leg, edge(0.010 - np.abs(f.seam)) * f.sleeve))
    seam = np.maximum(line(side, 0.0011) * torso, np.maximum(line(np.abs(f.outseam) - 0.013, 0.0010) * f.leg, line(np.abs(f.seam) - 0.010, 0.0010) * f.sleeve))
    zipper = line(f.ax - np.clip(0.34 * (f.z - 1.085), 0, 0.043) - 0.004, 0.0018) * f.front * torso * (f.z > 1.01)
    color = blend(flat(BLACK, p, 0.05, 60), GRAPHITE, panel)
    color = blend(blend(color, BLUE, seam), STEEL, zipper)
    wear.fill(at, color, creases(p, f, 0.0011) + 0.0008 * zipper, 0.14 + 0.38 * panel, metal=0.85 * zipper, extra=0.1, light=0.28 * seam)
    plain(wear, 'collar', GRAPHITE, 0.30, 0.2)
    plain(wear, 'belt', GRAPHITE, 0.45)
    plain(gear, 'clasp', STEEL, 0.18, 1.0)
    plain(gear, 'sheath', GRAPHITE, 0.50)
    # Tactical straps at the ribs and across the open back.
    paint_straps(wear, BLACK, BLUE)
    at, p, _, _ = gear.select('mask')
    gear.fill(at, blend(BLACK, BLUE, 0.45 * np.clip((p[:, 2] - p[:, 2].min()) / np.ptp(p[:, 2]), 0, 1)), 0.0, 0.04, light=0.16)
    paint_knee_sleeves(wear, BLACK, BLUE)
    paint_caps(gear, GRAPHITE, GRAPHITE, BLUE)
    plain_helmet(gear, BLACK, GRAPHITE, BLACK)
    paint_gloves(wear, BLACK, GRAPHITE)
    paint_scrunchie(wear, BLACK, GRAPHITE)
    paint_skin(wear, look=MakeUp(lips=rgb(0x9A2838), lids=rgb(0x343A48), ink=BLACK, polish=BLACK))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=GRAPHITE, counter=BLACK, stay=GRAPHITE, thread=BLUE, badge=STEEL, badge_rim=BLACK, scuff=GRAPHITE, tongue=BLACK, label=BLUE, sole=BLACK,
                                 welt=GRAPHITE, heel=BLACK, lace=GRAPHITE, lace_shade=BLACK, metal=STEEL, wheel=GRAPHITE, tread=BLACK, ring=BLUE, hub=STEEL, stopper=GRAPHITE, gloss=0.20))
