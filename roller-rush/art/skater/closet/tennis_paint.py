import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, rgb
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

WHITE, SHADE = rgb(0xF8F8F4), rgb(0xCCD2D4)
GREEN, GREEN_DEEP = rgb(0x1E8A56), rgb(0x0E5434)
BALL, SEAM, CORK, SILVER, STRING = rgb(0xD8F03A), rgb(0xFDFEEA), rgb(0xC08A54), rgb(0xD6DAE0), rgb(0xF4F4F0)
FOLDS = 26


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    pique = np.abs(np.sin(f.x * 1500)) * np.abs(np.sin(f.z * 1500))
    # Two stripes down each side.
    around = np.abs(np.arctan2(p[:, 0], -p[:, 1]) * 0.12)
    stripes = np.maximum(line(around - 0.172, 0.0060), line(around - 0.190, 0.0025))
    wear.fill(at, blend(flat(WHITE, p, 0.03, 60), GREEN, stripes), creases(p, f, 0.0008) + 0.00015 * pique, 0.72, extra=0.6)
    at, p, _, c = wear.select('skirt')
    rise = c[:, 1].max() - c[:, 1]
    fold = (c[:, 0] / c[:, 2] * FOLDS) % 1
    # Green shows inside the pleats whenever they open.
    color = blend(flat(WHITE, p, 0.03, 60), GREEN, edge(fold - 0.70, 0.02))
    color = blend(color, GREEN, np.maximum(line(rise - 0.020, 0.0065), line(rise - 0.035, 0.0022)))
    wear.fill(at, color, 0.0, 0.66, extra=0.7)
    plain(wear, 'collar', GREEN, 0.60)
    plain(wear, 'belt', GREEN, 0.50)
    at, p, _, _ = wear.select('sock')
    rings = np.maximum(line(p[:, 2] - 0.268, 0.0050), line(p[:, 2] - 0.252, 0.0050))
    wear.fill(at, blend(flat(WHITE, p, 0.03, 60), GREEN, rings), 0.0, 0.84, extra=0.7)
    at, p, _, _ = wear.select('lining')
    loops = fractal(p, 480, 2)
    wear.fill(at, flat(GREEN, p, 0.05, 60) * (0.86 + 0.24 * loops)[:, None], 0.0008 * loops, 0.92, extra=0.9)
    plain(wear, 'trousers', WHITE, 0.60)
    plain(wear, 'strap', GREEN_DEEP, 0.80)
    # The grip of the racket is wrapped in tape, the frame is lacquered.
    at, p, _, _ = gear.select('chain')
    grip = p[:, 2] > 1.262
    wound = line(((p[:, 2] + 0.35 * p[:, 0]) % 0.013) - 0.0065, 0.0009)
    frame = blend(flat(GREEN, p, 0.03), WHITE, edge(1.045 - p[:, 2]))
    gear.fill(at, np.where(grip[:, None], blend(flat(CORK, p, 0.10, 60), GREEN_DEEP, 0.6 * wound), frame), -0.0004 * wound * grip, np.where(grip, 0.75, 0.16))
    plain(gear, 'stud', STRING, 0.40)
    # The curved seam of a tennis ball.
    at, p, _, _ = gear.select('duck')
    q = (p - p.mean(0)) / 0.027
    fuzz = fractal(p, 700, 2)
    wave = line(q[:, 2] - 0.55 * np.cos(2 * np.arctan2(q[:, 1], q[:, 0])), 0.07, 0.03)
    gear.fill(at, blend(flat(BALL, p, 0.05, 90) * (0.88 + 0.18 * fuzz)[:, None], SEAM, wave), 0.0006 * fuzz, 0.92)
    plain(gear, 'peak', GREEN, 0.25)
    plain_helmet(gear, WHITE, GREEN, GREEN_DEEP)
    paint_gloves(wear, WHITE, SHADE)
    paint_scrunchie(wear, GREEN_DEEP, GREEN)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=WHITE, crease=SHADE, counter=WHITE, stay=GREEN, thread=SHADE, badge=GREEN, badge_rim=WHITE, scuff=SHADE, tongue=WHITE, label=GREEN, sole=GREEN_DEEP,
                                 welt=WHITE, heel=GREEN_DEEP, lace=WHITE, lace_shade=SHADE, metal=SILVER, wheel=BALL, tread=GREEN, ring=WHITE, hub=WHITE, stopper=GREEN, gloss=0.08))
