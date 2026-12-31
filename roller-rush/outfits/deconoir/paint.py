import numpy as np

from atlas import Atlas, blend, rgb, step
from designs import Figure, creases, flat, line
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import MakeUp, SkatePaint, paint_scrunchie, paint_skate, paint_skin

BLACK, NAVY = rgb(0x14110D), rgb(0x131C38)
GOLD, AMBER = rgb(0xD8A94A), rgb(0xC9792C)


def fan(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """Seven gold ribs, framed by a pair of arcs."""
    radius = np.hypot(x, z)
    angle = np.arctan2(x, z)
    ribs = line(np.sin(7.0 * angle), 0.19, 0.06)
    edge = line(np.abs(radius - 0.065) - 0.006, 0.002)
    return np.maximum(ribs * step(0.061, 0.058, radius), edge) * step(1.44, 1.36, np.abs(angle))


def paint_fabric(wear: Atlas, coat: str) -> None:
    at, p, n, _ = wear.select(coat)
    f = Figure(p, n)
    if coat == 'suit':
        # Each fan springs from a narrow point above the fluted waist.
        panel = step(1.088, 1.115, f.z)
        motif = fan(f.ax - 0.062, (f.z - 1.125) * 0.72) * f.front
        waist = f.z - 1.026 - f.ax * 0.40
    else:
        # Echo the ribs and arcs around the hips, with the centre left black.
        panel = step(0.045, 0.134, f.ax)
        motif = fan(f.ax - 0.109, (f.z - 0.815) * 0.68) * step(0.045, 0.065, f.ax)
        waist = 0.925 - f.z + f.ax * 0.20
    chevron = line(np.abs(waist) - 0.008, 0.0025)
    gilding = np.maximum(motif, chevron)
    flute = np.abs(np.sin(f.ax * 180))
    base = blend(flat(BLACK, p, 0.05, 70), NAVY, panel * (0.88 + 0.1 * flute))
    satin = blend(base, GOLD, 0.26 * step(0.014, 0.003, np.abs(waist)))
    gilt = blend(AMBER, GOLD, 0.55 + 0.45 * flute)
    height = 0.0012 * gilding + 0.00018 * flute + creases(p, f, 0.0005)
    wear.fill(at, blend(satin, gilt, gilding), height, 0.38 - 0.15 * gilding, metal=0.52 * gilding, extra=0.30)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_fabric(wear, 'suit')
    paint_fabric(wear, 'trousers')
    plain(wear, 'collar', GOLD, 0.22, 0.68)
    plain(gear, 'clasp', GOLD, 0.20, 0.70)
    plain(gear, 'crest', NAVY, 0.22, 0.12)

    at, p, _, _ = wear.select('belt')
    z = p[:, 2]
    gilt = np.maximum.reduce((step(0.792, 0.786, z), line(np.abs(z - 0.955) - 0.010, 0.002), step(1.0, 1.01, z)))
    wear.fill(at, blend(NAVY, GOLD, gilt), gilt * 0.0003, 0.26, metal=0.60 * gilt)

    plain_helmet(gear, BLACK, GOLD, NAVY)
    paint_scrunchie(wear, shade=NAVY, light=GOLD)
    paint_skin(wear, look=MakeUp(lips=rgb(0x8C1C2E), lids=NAVY, ink=BLACK, polish=GOLD))
    paint_skate(gear, SkatePaint(leather=BLACK, crease=NAVY, counter=BLACK * 1.1, stay=GOLD, thread=GOLD, badge=GOLD, badge_rim=BLACK,
                                 scuff=NAVY, tongue=BLACK, label=GOLD, sole=BLACK, welt=GOLD, heel=BLACK, lace=GOLD,
                                 lace_shade=rgb(0x8C6A2E), metal=GOLD, wheel=NAVY, tread=BLACK, ring=GOLD, hub=GOLD, stopper=AMBER,
                                 gloss=0.18, shine=0.30))
