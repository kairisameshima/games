import numpy as np

from atlas import GOLD, Atlas, blend, rgb, step
from designs import Figure, creases, edge, flat, line
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_caps, paint_gloves, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin

SAGE, DEEP_SAGE = rgb(0x97AA8B), rgb(0x687C66)
PLUM, DEEP_PLUM = rgb(0x55293F), rgb(0x301B31)
CREAM, PIPING, LIME = rgb(0xFFF0D9), rgb(0xFFDC96), rgb(0xCCF459)


def paint_unitard(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    waist = 0.066 + 0.044 * np.sin((f.z - 1.04) * 9)**2
    torso = f.ax - waist
    side = 0.028 - np.abs(f.outseam)
    mix = step(0.91, 0.755, f.z)
    panel = torso + (side - torso) * mix
    amount = step(0.659, 0.743, f.z) * step(1.227, 1.135, f.z) * ~f.sleeve
    seam = line(panel, 0.0021) * amount
    color = blend(flat(SAGE, p, 0.05, 60), PLUM, edge(panel) * amount)
    color = blend(color, DEEP_SAGE, 0.35 * f.sleeve * line(f.seam, 0.004))
    color = blend(color, PIPING, seam)
    wear.fill(at, color, creases(p, f, 0.00065) + 0.0007 * seam, 0.53, extra=0.62)
    plain(wear, 'collar', DEEP_SAGE, 0.48)
    plain(wear, 'belt', DEEP_PLUM, 0.42)


def stripes(wear: Atlas, bands: tuple[tuple[float, float, np.ndarray], ...]) -> None:
    """Fitted socks have no circular UVs. Run ribs around the leg in rest space."""
    at, p, _, _ = wear.select('sock')
    z = p[:, 2]
    ribs = np.abs(np.sin(np.arctan2(p[:, 1] + 0.01, np.abs(p[:, 0]) - 0.073) * 28))
    color = flat(CREAM, p, 0.05, 100)
    for low, high, tint in bands:
        color = blend(color, tint, edge(np.minimum(z - low, high - z)))
    wear.fill(at, color * (0.9 + 0.1 * ribs)[:, None], 0.0005 * ribs, 0.8, extra=0.7)


def studio_kit(wear: Atlas, gear: Atlas) -> None:
    plain(wear, 'strap', DEEP_PLUM, 0.8)
    plain_helmet(gear, SAGE, DEEP_SAGE, DEEP_PLUM)
    paint_knee_sleeves(wear, PLUM, DEEP_PLUM)
    paint_caps(gear, DEEP_PLUM, PLUM, PIPING)
    paint_gloves(wear, DEEP_PLUM, PLUM)
    paint_scrunchie(wear, DEEP_PLUM, PLUM)
    paint_skin(wear, look=MakeUp(lips=rgb(0xC4566A), lids=rgb(0x8A6878), ink=rgb(0x241A2A), polish=PLUM))
    paint_skate(gear, SkatePaint(leather=CREAM, crease=rgb(0xE4D2B8), counter=SAGE, stay=CREAM, thread=GOLD, badge=PLUM, badge_rim=CREAM, scuff=rgb(0xD4C2A8), tongue=CREAM, label=PLUM,
                                 sole=DEEP_PLUM, welt=CREAM, heel=DEEP_PLUM, lace=PLUM, lace_shade=DEEP_PLUM, metal=GOLD, wheel=LIME, tread=DEEP_SAGE, ring=GOLD, hub=CREAM,
                                 stopper=DEEP_PLUM, gloss=0.24))


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_unitard(wear)
    plain(gear, 'sheath', PLUM, 0.52, extra=0.0)
    plain(gear, 'clasp', GOLD, 0.16, metal=0.9, extra=0.0)
    stripes(wear, ((0.268, 0.280, SAGE), (0.247, 0.254, DEEP_SAGE)))
    studio_kit(wear, gear)
