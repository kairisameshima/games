import numpy as np

from atlas import Atlas, blend, rgb
from designs import Figure, creases, edge, flat, line
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

BLACK, GRAPHITE, CHROME = rgb(0x12131C), rgb(0x2E3142), rgb(0xD8DCE6)
CYAN, MAGENTA = rgb(0x3AF0E0), rgb(0xFF3AC8)


def paint(wear: Atlas, gear: Atlas) -> None:
    # Black gloss, panelled at the real seams and lit cyan down her bare right side, magenta down her sleeved left.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    torso = ~f.sleeve & ~f.leg
    side = f.ax - 0.044 - 0.18 * np.abs(f.z - 1.01)
    panel = edge(side) * torso
    seam = np.maximum(line(side, 0.0018) * torso, np.maximum(line(f.outseam, 0.0016) * f.leg, line(f.seam, 0.0014) * f.sleeve))
    # Break up the reflective panels with matching light tracks on the chest and shins.
    track = f.z - 1.180 - 0.53 * f.ax
    emblem = line(np.abs(track) - 0.012, 0.0027) * torso * (f.ax < 0.086)
    cuffs = line(np.abs(f.z + 0.36 * f.ax - 0.375) - 0.010, 0.0038) * f.leg
    seam = np.maximum.reduce([seam, emblem, cuffs])
    accent = np.where((f.side > 0)[:, None], MAGENTA, CYAN)
    color = blend(flat(BLACK, p, 0.05, 70), GRAPHITE, panel)
    color = blend(color, accent, seam)
    wear.fill(at, color, creases(p, f, 0.0009) + 0.0006 * seam, 0.16 + 0.22 * panel, metal=0.08, extra=0.2, light=0.6 * seam)
    # The bare-rib window bound in cyan, the shoulder-blade window in magenta; everything else stays graphite trim.
    at, p, _, _ = wear.select('collar')
    window = p[:, 2] < 1.226
    accent = np.where((p[:, 0] < 0)[:, None], CYAN, MAGENTA)
    color = np.where(window[:, None], accent, GRAPHITE)
    wear.fill(at, color, 0.0, np.where(window, 0.14, 0.32), metal=np.where(window, 0.0, 0.25), light=0.55 * window)
    plain(wear, 'belt', CHROME, 0.18, 1.0)
    plain(gear, 'clasp', CHROME, 0.15, 1.0)
    plain(wear, 'lining', GRAPHITE, 0.32, 0.3)
    # The harness and the straps over the back window: cyan on her right, magenta on her left.
    at, p, _, _ = wear.select('strap')
    accent = np.where((p[:, 0] < 0)[:, None], CYAN, MAGENTA)
    wear.fill(at, 0.2 * flat(BLACK, p, 0.08, 60) + 0.8 * accent, 0.0006, 0.22, light=0.4)
    paint_knee_sleeves(wear, BLACK, CYAN)
    paint_caps(gear, GRAPHITE, CYAN, MAGENTA)
    paint_gloves(wear, BLACK, GRAPHITE)
    paint_scrunchie(wear, BLACK, MAGENTA)
    paint_skin(wear, look=MakeUp(lips=rgb(0x9A2A88), lids=rgb(0x2A8A9A), ink=BLACK, polish=CYAN))
    # Slim wraparound shades: a cyan-to-magenta gradient lens in a chrome frame.
    at, p, _, _ = gear.select('lens')
    gradient = np.clip(p[:, 0] / 0.082 * 0.5 + 0.5, 0, 1)
    gear.fill(at, blend(CYAN, MAGENTA, gradient), 0.0, 0.05, light=0.5)
    plain(gear, 'bell', CHROME, 0.16, 1.0)
    plain(gear, 'stud', CHROME, 0.14, 1.0)
    plain_helmet(gear, BLACK, GRAPHITE, BLACK)
    paint_skate(gear, SkatePaint(leather=BLACK, crease=GRAPHITE, counter=CHROME, stay=GRAPHITE, thread=CYAN, badge=MAGENTA, badge_rim=BLACK, scuff=GRAPHITE, tongue=BLACK, label=MAGENTA,
                                 sole=BLACK, welt=CYAN, heel=GRAPHITE, lace=MAGENTA, lace_shade=rgb(0x8A1A68), metal=CHROME, wheel=CYAN, tread=GRAPHITE, ring=MAGENTA, hub=BLACK, stopper=MAGENTA, gloss=0.16), lit_welt=True)
