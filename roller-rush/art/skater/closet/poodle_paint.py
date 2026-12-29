import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, noise, rgb
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, capsule, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

FELT, FELT_DEEP = rgb(0xFF7FB2), rgb(0xC83E78)
FUR, FUR_SHADE = rgb(0xFFFDF8), rgb(0xD9CCD6)
TRIM, TRIM_DOT = rgb(0x1C1820), rgb(0xFFF6FB)
WHITE, SHADE, INK, CHROME = rgb(0xFBF8F3), rgb(0xD4D0D6), rgb(0x141216), rgb(0xDCDFE6)
# Angles around her at which a poodle stands, from her left (0) over the back (90), and its height as a share of its drawing.
POODLES, SCALE = (82.0, -68.0), 1.42
# Places and radii of its pompoms: head, ear, mane, hip, tail and two paws.
POMPOMS = ((0.054, 0.137, 0.025), (0.036, 0.117, 0.018), (0.028, 0.086, 0.034), (-0.048, 0.074, 0.025), (-0.090, 0.127, 0.016), (0.037, 0.020, 0.014), (-0.057, 0.020, 0.014))
LIMBS = (((0.058, 0.123), (0.098, 0.115), 0.010, 0.0065), ((0.015, 0.076), (-0.045, 0.074), 0.019, 0.017), ((0.031, 0.060), (0.038, 0.008), 0.0085, 0.0062),
         ((-0.048, 0.060), (-0.057, 0.008), 0.0090, 0.0062), ((0.038, 0.006), (0.050, 0.005), 0.0065, 0.0045), ((-0.057, 0.006), (-0.045, 0.005), 0.0065, 0.0045), ((-0.064, 0.086), (-0.087, 0.122), 0.0050, 0.0040))


def draw_poodle(color: np.ndarray, u: np.ndarray, v: np.ndarray, top: float) -> tuple[np.ndarray, np.ndarray]:
    """A poodle seen from the side, facing right, `v` metres above its paws, on a leash that winds up to the height `top`. Returns the paint and where it is raised."""
    # The leash leaves the collar and swings from side to side on its way up.
    climb = np.clip((v - 0.150) / (top - 0.150), 0, 1)
    way = 0.060 - 0.075 * np.sin(climb * np.pi * 2.3) * (1 - 0.45 * climb)
    slope = np.gradient(0.060 - 0.075 * np.sin(np.linspace(0, 1, 200) * np.pi * 2.3) * (1 - 0.45 * np.linspace(0, 1, 200)), (top - 0.150) / 199)
    leash = line((u - way) / np.hypot(1, np.interp(climb, np.linspace(0, 1, 200), slope)), 0.0024) * (v > 0.150) * (v < top)
    color = blend(color, TRIM, leash)
    a, b = u / SCALE, v / SCALE
    limbs = np.max([capsule(a, b, np.array(start), np.array(end), r0, r1) for start, end, r0, r1 in LIMBS], axis=0)
    curls, best = np.full(len(u), -1.0), np.zeros(len(u))
    for x, y, radius in POMPOMS:
        turn, far = np.arctan2(b - y, a - x), np.hypot(a - x, b - y)
        inside = radius * (1 + 0.075 * np.cos(9 * turn)) - far
        # Every pompom is a spiral of wool.
        spiral = 0.5 + 0.5 * np.cos(2 * np.pi * (far / 0.0088 - turn / (2 * np.pi)))
        best = np.where(inside > curls, spiral, best)
        curls = np.maximum(curls, inside)
    whole = np.maximum(limbs, curls)
    color = blend(color, FELT_DEEP * 0.6, 0.55 * edge(whole + 0.0022))
    color = blend(color, FUR, edge(whole))
    color = blend(color, FUR_SHADE, 0.75 * edge(curls) * best ** 2)
    collar = capsule(a, b, np.array([0.030, 0.116]), np.array([0.056, 0.108]), 0.0042, 0.0042)
    color = blend(color, TRIM, edge(collar))
    marks = np.maximum(0.0036 - np.hypot(a - 0.066, b - 0.129), 0.0052 - np.hypot(a - 0.1015, b - 0.1165))
    return blend(color, INK, edge(marks)), edge(whole)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    f = Figure(p, n)
    tuck = line(f.ax - 0.040, 0.0009) * ~f.sleeve * f.front
    wear.fill(at, blend(flat(WHITE, p, 0.03, 60), SHADE, tuck), creases(p, f, 0.0009) - 0.0004 * tuck, 0.62, extra=0.6)
    at, p, _, c = wear.select('skirt')
    rise = c[:, 1].max() - c[:, 1]
    around, reach = np.arctan2(p[:, 1], p[:, 0]), np.hypot(p[:, 0], p[:, 1])
    wool = noise(p, 420, 3)
    color = flat(FELT, p, 0.05, 40) * (0.95 + 0.07 * wool)[:, None]
    raised = np.zeros(len(p))
    for degrees in POODLES:
        u = ((around - np.radians(degrees) + np.pi) % (2 * np.pi) - np.pi) * reach
        color, here = draw_poodle(color, u, rise - 0.056, float(rise.max()) - 0.066)
        raised = np.maximum(raised, here)
    # Two rows of zigzag braid along the hem.
    for height in (0.020, 0.036):
        color = blend(color, TRIM, line(rise - height - 0.0040 * np.abs((c[:, 0] / 0.018) % 2 - 1), 0.0020))
    wear.fill(at, color, 0.0004 * wool + 0.0012 * raised, 0.86, extra=0.8)
    at, p, _, c = wear.select('cape')
    u, v = c[:, 0], c[:, 1]
    row = np.floor(v / 0.021)
    dots = edge(0.0044 - np.hypot(((u / 0.021 + 0.5 * (row % 2)) % 1 - 0.5) * 0.021, v - (row + 0.5) * 0.021))
    wear.fill(at, blend(flat(TRIM, p, 0.05, 60), TRIM_DOT, dots), 0.0, 0.42, extra=0.5)
    for coat in ('frill', 'lining'):
        at, p, _, _ = wear.select(coat)
        fold = fractal(p * [1, 1, 0.3], 50, 3)
        wear.fill(at, flat(WHITE, p, 0.03, 60) * (0.88 + 0.14 * fold)[:, None], 0.0005 * fold, 0.62, extra=0.7)
    plain(wear, 'ribbon', TRIM, 0.42)
    plain(wear, 'collar', FELT, 0.55)
    plain(wear, 'belt', TRIM, 0.24)
    plain(wear, 'sock', WHITE, 0.80)
    plain(wear, 'trousers', WHITE, 0.60)
    plain(wear, 'strap', INK, 0.80)
    plain(gear, 'clasp', CHROME, 0.16, 1.0)
    plain_helmet(gear, FELT, WHITE, FELT_DEEP)
    paint_gloves(wear, WHITE, SHADE)
    paint_scrunchie(wear, FELT_DEEP, FELT)
    paint_skin(wear, look=MakeUp(lips=rgb(0xE0486E), lids=rgb(0xE2A0B4), ink=rgb(0x1E1618), polish=rgb(0xE0486E)))
    # Saddle shoes: white, with a dark saddle over the laces.
    paint_skate(gear, SkatePaint(leather=WHITE, crease=SHADE, counter=INK, stay=INK, thread=SHADE, badge=FELT, badge_rim=WHITE, scuff=SHADE, tongue=WHITE, label=FELT, sole=FELT_DEEP,
                                 welt=WHITE, heel=INK, lace=WHITE, lace_shade=SHADE, metal=CHROME, wheel=FELT, tread=FELT_DEEP, ring=WHITE, hub=CHROME, stopper=FELT, gloss=0.16))
