import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, rgb, step
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_straps

BLACK, GRAPHITE, STEEL = rgb(0x101116), rgb(0x2C2F3A), rgb(0xC8CED8)
CYAN = rgb(0x3AC8F0)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Patent black with matte panels at the sides, and a silver zip.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    torso = ~f.sleeve & ~f.leg
    side = f.ax - 0.058 - 0.16 * np.abs(f.z - 1.01)
    panel = np.maximum(edge(side) * torso, np.maximum(edge(0.013 - np.abs(f.outseam)) * f.leg, edge(0.010 - np.abs(f.seam)) * f.sleeve))
    seam = np.maximum(line(side, 0.0011) * torso, np.maximum(line(np.abs(f.outseam) - 0.013, 0.0010) * f.leg, line(np.abs(f.seam) - 0.010, 0.0010) * f.sleeve))
    zipper = line(f.x, 0.0026) * f.front * torso * (f.z > 0.90)
    # Matte between the legs, where gloss would draw every crease.
    matte = step(0.060, 0.030, f.ax) * step(0.72, 0.78, f.z) * step(0.92, 0.87, f.z)
    color = blend(flat(BLACK, p, 0.05, 60), GRAPHITE, panel)
    color = blend(blend(color, CYAN, seam), STEEL, zipper)
    wear.fill(at, color, creases(p, f, 0.0011) + 0.0008 * zipper, 0.16 + 0.40 * np.maximum(panel, matte), metal=0.9 * zipper, extra=0.1, light=0.25 * seam)
    plain(wear, 'collar', GRAPHITE, 0.35)
    plain(wear, 'belt', GRAPHITE, 0.45)
    plain(gear, 'clasp', STEEL, 0.20, 1.0)
    plain(gear, 'sheath', GRAPHITE, 0.55)
    at, p, _, _ = gear.select('mask')
    gear.fill(at, blend(np.broadcast_to(BLACK, p.shape), CYAN, 0.5 * np.clip((p[:, 2] - p[:, 2].min()) / np.ptp(p[:, 2]), 0, 1)), 0.0, 0.04, light=0.15)
    paint_knee_sleeves(wear, BLACK, CYAN)
    paint_caps(gear, GRAPHITE, GRAPHITE, CYAN)
    paint_straps(wear, BLACK, CYAN)
    plain_helmet(gear, BLACK, GRAPHITE, BLACK)
    paint_gloves(wear, BLACK, GRAPHITE)
    paint_scrunchie(wear, BLACK, GRAPHITE)
    paint_skin(wear, look=MakeUp(lips=rgb(0xA82838), lids=rgb(0x4A3A44), ink=BLACK, polish=BLACK))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=GRAPHITE, counter=BLACK, stay=GRAPHITE, thread=CYAN, badge=STEEL, badge_rim=BLACK, scuff=GRAPHITE, tongue=BLACK, label=CYAN, sole=BLACK,
                                 welt=GRAPHITE, heel=BLACK, lace=GRAPHITE, lace_shade=BLACK, metal=STEEL, wheel=GRAPHITE, tread=BLACK, ring=CYAN, hub=STEEL, stopper=GRAPHITE, gloss=0.18))
