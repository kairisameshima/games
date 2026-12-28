import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, heart, rgb
from designs import Figure, creases, edge, flat, line, rim_line
from recipes import SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

WHITE, SHADE = rgb(0xF8F4F5), rgb(0xD9CBD2)
PINK, ROSE = rgb(0xF58BB0), rgb(0xD9487E)
SILVER = rgb(0xDCDFE6)
SKIRT_HEM = 0.745


def paint_dress(wear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    color, height = flat(WHITE, p, 0.03, 60), creases(p, f, 0.0010)
    body = ~f.sleeve
    # The button strip down the front, and curved seams that shape the waist.
    placket = line(f.ax - 0.013, 0.0008) * f.front * body
    seam = line(f.ax - 0.046 - 0.020 * np.clip((f.z - 1.03) / 0.18, 0, 1), 0.0016) * body
    color = blend(color, SHADE, 0.8 * placket)
    color = blend(color, PINK, seam)
    wear.fill(at, color, height - 0.0005 * placket + 0.0006 * seam, 0.42, extra=0.35)


def paint_skirt(wear: Atlas) -> None:
    at, p, _, _ = wear.select('skirt')
    rise = p[:, 2] - SKIRT_HEM
    front = p[:, 1] < -0.03
    placket = line(np.abs(p[:, 0]) - 0.013, 0.0008) * front
    hem = edge(0.011 - rise)
    thread = line(rise - 0.018, 0.0010)
    color = blend(flat(WHITE, p, 0.03, 60), SHADE, 0.8 * placket)
    color = blend(color, PINK, np.maximum(hem, thread))
    wear.fill(at, color, 0.0006 * hem - 0.0005 * placket, 0.42, extra=0.35)


def paint_cap(wear: Atlas) -> None:
    """White, with a pink line under the fold and a heart in front."""
    at, p, _, c = wear.select('frill')
    v = c[:, 1]
    wall = p[:, 1] < -0.03
    mark = np.where(wall, heart(p[:, 0] / 0.024, (p[:, 2] - 1.672) / 0.024) * 0.024, -1.0)
    color = blend(flat(WHITE, p, 0.03, 60), PINK, line(v - 0.012, 0.0030) * (c[:, 2] > 0))
    color = blend(color, ROSE, edge(mark))
    wear.fill(at, color, 0.0006 * edge(mark), 0.45, extra=0.4)


def paint_trims(wear: Atlas) -> None:
    for coat, tint, rough in (('collar', PINK, 0.42), ('belt', PINK, 0.26), ('ribbon', ROSE, 0.40)):
        at, p, _, _ = wear.select(coat)
        wear.fill(at, flat(tint, p, 0.05, 70), 0.0002 * fractal(p, 260, 2), rough, extra=0.4)
    at, p, _, _ = wear.select('tights')
    rib = np.abs(np.sin(np.arctan2(p[:, 1] + 0.02, np.abs(p[:, 0]) - 0.075) * 40))
    wear.fill(at, flat(WHITE, p, 0.03, 80) * (0.93 + 0.07 * rib)[:, None], 0.00015 * rib, 0.52, extra=0.6)


def paint_helmet(gear: Atlas) -> None:
    """White lacquer with a pink rim."""
    _, p, _, _ = gear.select('shell')
    rim = p[:, 2] - rim_line(p)
    color = blend(flat(WHITE, p, 0.03), PINK, edge(0.013 - rim))
    fill_shell(gear, color, 0.0, 0.14)
    paint_helmet_lining(gear, ROSE)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_dress(wear)
    paint_skirt(wear)
    paint_cap(wear)
    paint_trims(wear)
    paint_gloves(wear, WHITE, SHADE)
    paint_scrunchie(wear, ROSE, PINK)
    paint_skin(wear)
    at, p, _, _ = gear.select('clasp')
    buckle = (p[:, 2] < 1.04) & (p[:, 2] > 0.95)
    gear.fill(at, np.where(buckle[:, None], flat(ROSE, p, 0.05, 160), flat(SILVER, p, 0.06, 160)), 0.0, 0.16, np.where(buckle, 0.0, 1.0))
    paint_helmet(gear)
    paint_skate(gear, SkatePaint(leather=WHITE, crease=SHADE, counter=WHITE * 0.97, stay=PINK, thread=PINK, badge=ROSE, badge_rim=WHITE, scuff=SHADE,
                                 tongue=WHITE, label=ROSE, sole=ROSE, welt=PINK, heel=PINK, lace=PINK, lace_shade=ROSE, metal=SILVER,
                                 wheel=PINK, tread=ROSE, ring=WHITE, hub=WHITE, stopper=ROSE, gloss=0.12))
