import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb, step
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

BLACK, GRAPHITE, CHROME = rgb(0x12131C), rgb(0x2E3142), rgb(0xD8DCE6)
CYAN, MAGENTA = rgb(0x3AF0E0), rgb(0xFF3AC8)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    side = f.ax - 0.042 - 0.22 * np.abs(f.z - 1.01)
    seam = line(side, 0.0018)
    wear.fill(at, blend(blend(flat(BLACK, p, 0.05, 60), GRAPHITE, edge(side)), CYAN, seam), creases(p, f, 0.0006), 0.26, extra=0.2, light=0.7 * seam)
    # A coated jacket with a lit stripe down the sleeve and a chevron on the back.
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    stripe = line(np.abs(f.seam) - 0.007, 0.0016) * f.sleeve
    chevron = edge(0.0055 - np.abs((f.z - 1.215 + 0.75 * f.ax + 0.012) % 0.026 - 0.013)) * (f.z < 1.245 - 0.75 * f.ax) * (f.z > 1.160 - 0.75 * f.ax) * (f.ax < 0.075) * ~f.front * ~f.sleeve
    lit = np.maximum(stripe, chevron)
    wear.fill(at, blend(flat(rgb(0xE8D43A), p, 0.05, 60), BLACK, np.maximum(line(f.ax - 0.082, 0.010) * ~f.sleeve, edge(0.016 - np.abs(f.seam)) * f.sleeve)) * (1 - lit)[:, None] + MAGENTA * lit[:, None],
              creases(p, f, 0.0016), 0.30, extra=0.2, light=0.7 * lit)
    # Chrome plates with dark joints.
    at, p, n, _ = wear.select('trousers')
    f = Figure(p, n)
    joint = np.minimum(np.abs((f.arm % 0.052) - 0.026), np.abs(f.seam - 0.012 * np.sin(f.arm * 60)))
    gap = step(0.0024, 0.0012, joint)
    wear.fill(at, blend(flat(CHROME, p, 0.06, 90), BLACK, gap), -0.0012 * gap, 0.18 + 0.3 * gap, metal=1 - gap, light=0.35 * gap * (fractal(p, 30, 2) > 0.56))
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    circuit = np.maximum(line(f.outseam, 0.0016), line(f.outseam - 0.014, 0.0012) * (f.z > 0.34) * (f.z < 0.56))
    wear.fill(at, blend(flat(BLACK, p, 0.05, 80), CYAN, circuit), 0.0, 0.34, extra=0.2, light=0.7 * circuit)
    at, p, _, _ = wear.select('lining')
    wear.fill(at, flat(CYAN, p, 0.03), 0.0, 0.40, light=0.45)
    plain(wear, 'collar', GRAPHITE, 0.35)
    plain(wear, 'belt', GRAPHITE, 0.40)
    plain(wear, 'strap', BLACK, 0.80)
    plain(gear, 'clasp', CHROME, 0.16, 1.0)
    at, p, _, _ = gear.select('mask')
    across = np.clip(p[:, 0] / 0.11 * 0.5 + 0.5, 0, 1)
    gear.fill(at, blend(np.broadcast_to(CYAN, p.shape), MAGENTA, across), 0.0, 0.05, light=0.6)
    plain_helmet(gear, BLACK, GRAPHITE, BLACK)
    paint_gloves(wear, BLACK, GRAPHITE)
    paint_scrunchie(wear, BLACK, MAGENTA)
    paint_skin(wear, look=MakeUp(lips=rgb(0x9A2A88), lids=rgb(0x2A8A9A), ink=BLACK, polish=CYAN))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=GRAPHITE, counter=rgb(0xE8D43A), stay=GRAPHITE, thread=CYAN, badge=MAGENTA, badge_rim=BLACK, scuff=GRAPHITE, tongue=BLACK, label=MAGENTA,
                                 sole=BLACK, welt=CYAN, heel=GRAPHITE, lace=MAGENTA, lace_shade=rgb(0x8A1A68), metal=CHROME, wheel=CYAN, tread=GRAPHITE, ring=MAGENTA, hub=BLACK, stopper=MAGENTA, gloss=0.14), lit_welt=True)
