import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent.parent))
from atlas import Atlas, blend, fractal, noise, rgb, step
from closet.darkelf_paint import filigree
from closet.uniform_paint import plain, plain_helmet
from designs import Figure, creases, edge, flat, line
from recipes import MakeUp, SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

STEEL, DARK_STEEL, GOLD = rgb(0xCED6E2), rgb(0x5A6478), rgb(0xE6BC58)
BLUE, DEEP_BLUE, LEATHER, SNOW = rgb(0x2A58B0), rgb(0x142A5C), rgb(0x4A2E20), rgb(0xF6F4F0)


def paint(wear: Atlas, gear: Atlas) -> None:
    # A steel breastplate with a gold ridge that follows the bust and engraved sides.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    ridge = np.maximum(line(f.x, 0.0022) * f.front, line(f.z - 1.128 - 0.30 * f.ax, 0.0024) * f.front)
    engraved = filigree(p) * edge(f.ax - 0.074)
    color = blend(blend(flat(STEEL, p, 0.08, 40), DARK_STEEL, 0.8 * engraved), GOLD, ridge)
    wear.fill(at, color, 0.0010 * ridge - 0.0004 * engraved, 0.24, metal=1.0, extra=0.0)
    # Leather straps edged in steel, with a rivet near each end.
    at, p, _, c = wear.select('skirt')
    u, v, total = c.T
    rim = np.minimum(np.minimum(u, total - u), v.max() - v)
    rivet = edge(0.0065 - np.hypot(u - total / 2, v.max() - v - 0.045))
    steel = np.maximum(edge(0.0050 - rim), rivet)
    wear.fill(at, blend(flat(LEATHER, p, 0.18, 50), STEEL, steel), 0.0010 * steel, 0.50 - 0.24 * steel, metal=steel, extra=0.3 * (1 - steel))
    at, p, _, c = wear.select('cape')
    fold = fractal(p * [1, 1, 0.3], 40, 3)
    wear.fill(at, np.where((c[:, 2] < 0)[:, None], DEEP_BLUE, BLUE) * (0.84 + 0.28 * fold)[:, None], 0.0005 * fold, 0.70, extra=0.7)
    # White for the wings of the helmet and for the fur around the neck.
    at, p, _, _ = wear.select('fur')
    strands = fractal(p * [1, 1, 0.5], 420, 2)
    wear.fill(at, flat(SNOW, p, 0.04, 60) * (0.82 + 0.28 * strands)[:, None], 0.0008 * strands, 0.90, extra=0.9)
    for coat in ('coat', 'tights'):
        at, p, n, _ = wear.select(coat)
        f = Figure(p, n)
        lames = np.abs(((f.arm if coat == 'coat' else f.z) % 0.040) - 0.020)
        gap = step(0.0022, 0.0010, lames)
        plated = 1.0 if coat == 'coat' else step(0.435, 0.430, f.z)
        base = blend(flat(LEATHER * 0.7, p, 0.12, 50), STEEL, plated * np.ones(len(p)))
        wear.fill(at, blend(base, DARK_STEEL * 0.6, gap * plated), creases(p, f, 0.0004) - 0.0010 * gap * plated, 0.50 - 0.24 * plated * np.ones(len(p)), metal=plated * (1 - gap), extra=0.2)
    plain(wear, 'collar', GOLD, 0.26, 0.9)
    plain(wear, 'belt', LEATHER, 0.45)
    plain(wear, 'trousers', DEEP_BLUE, 0.55)
    plain(wear, 'strap', LEATHER, 0.80)
    at, p, _, _ = gear.select('clasp')
    gear.fill(at, blend(flat(STEEL, p, 0.06, 120), GOLD, step(0.5, 0.6, noise(p, 60))), 0.0, 0.22, 1.0)
    plain_helmet(gear, STEEL, GOLD, DEEP_BLUE)
    paint_gloves(wear, LEATHER, LEATHER * 0.7)
    paint_scrunchie(wear, DEEP_BLUE, BLUE)
    paint_skin(wear, look=MakeUp(lips=rgb(0xB84A50), lids=rgb(0x4A6AA8), ink=DEEP_BLUE, polish=BLUE))
    paint_skate(gear, SkatePaint(leather=LEATHER, crease=rgb(0x2E1C14), counter=STEEL, stay=DEEP_BLUE, thread=GOLD, badge=GOLD, badge_rim=DEEP_BLUE, scuff=rgb(0x6E4A34), tongue=LEATHER, label=BLUE,
                                 sole=rgb(0x241810), welt=GOLD, heel=rgb(0x241810), lace=SNOW, lace_shade=DARK_STEEL, metal=STEEL, wheel=BLUE, tread=DEEP_BLUE, ring=GOLD, hub=STEEL, stopper=DEEP_BLUE))
