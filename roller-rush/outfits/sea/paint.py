import numpy as np

from atlas import CREAM, HELMET, RED, WHITE, Atlas, bell, blend, fractal, rgb, star, step
from designs import Figure, creases, edge, flat, line
from recipes import SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin, paint_sock, paint_straps

SEA, SEA_DEEP, CORAL, DUCK, AQUA = rgb(0x24406F), rgb(0x1A2F57), rgb(0xFF6B2C), rgb(0xFFC91A), rgb(0x46C6D6)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    # Hoops all the way down, level around the body.
    hoop = (f.z - 0.742) % 0.076 - 0.038
    knit = np.abs(np.sin(np.arctan2(p[:, 1], p[:, 0]) * 95))
    color = blend(flat(CREAM, p, 0.05), flat(SEA, p, 0.1), edge(np.abs(hoop) - 0.019))
    color *= (0.92 + 0.08 * knit)[:, None]
    badge = np.where(f.front, star(f.x - 0.048, f.z - 1.178, 0.024), -1)
    color = blend(color, CREAM, edge(badge + 0.006))
    color = blend(color, RED, edge(badge))
    wear.fill(at, color, 0.0005 * knit + creases(p, f, 0.0011) + 0.0006 * edge(badge + 0.006), 0.9, extra=0.85)
    at, p, _, c = wear.select('collar')
    wear.fill(at, flat(RED, p), 0.0004 * np.abs(np.sin(c[:, 0] * 900)), 0.85, extra=0.7)

    # Vinyl, shinier where it is stretched and puckered along the welds.
    at, p, _, c = gear.select('float')
    around, across, _ = c.T
    seam = np.minimum(np.abs(across / across.max() - 0.25), np.abs(across / across.max() - 0.75)) * across.max()
    color = blend(flat(CORAL, p, 0.04), rgb(0xE2511A), 0.8 * line(seam, 0.0042))
    band = line(np.abs(across / across.max() % 1 - 0.0) * across.max(), 0.010) + line((1 - across / across.max()) * across.max(), 0.010)
    color = blend(color, WHITE, band)
    gear.fill(at, color, 0.0007 * line(seam, 0.0042), 0.2 + 0.12 * fractal(p, 60, 3) + 0.2 * line(seam, 0.0042))

    at, p, _, c = gear.select('duck')
    kind = np.round(c[:, 0])
    q = p - np.array([0, -0.034, 1.654])
    wing = bell(q[:, 2] - 0.05, 0.05)
    color = blend(flat(DUCK, p, 0.03), rgb(0xF59E12), 0.5 * step(0.035, 0.0, q[:, 2]) + 0.12 * wing)
    color = np.where((kind == 1)[:, None], flat(rgb(0xFF7415), p, 0.03), color)
    lit = np.hypot(np.abs(q[:, 0]) - 0.0245, q[:, 2] - 0.137) < 0.0034
    color = np.where((kind == 2)[:, None], np.where(lit[:, None], WHITE, rgb(0x15131C)), color)
    gear.fill(at, color, 0.0002 * fractal(p, 120, 2), np.where(kind == 2, 0.08, 0.3))

    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    angle = np.arctan2(p[:, 1] - HELMET[1], p[:, 0])
    wave = 1.533 + 0.012 * np.sin(angle * 11) - 0.03 * np.abs(np.cos(angle)) ** 2
    color = blend(flat(AQUA, p, 0.05), WHITE, step(0.004, -0.002, z - wave - 0.011))
    color = blend(color, SEA, step(0.001, -0.001, z - wave))
    bubble = np.minimum(np.hypot(np.abs(x) - 0.074, z - 1.612), np.hypot(np.abs(x) - 0.052, z - 1.632) + 0.003)
    color = blend(color, WHITE, line(np.where(y > -0.2, bubble, 1) - 0.0095, 0.0013))
    fill_shell(gear, color, 0.0, 0.14 + 0.06 * fractal(p, 40, 2))
    paint_helmet_lining(gear, SEA_DEEP)

    paint_sock(wear, stripes=((0.372, 0.396, SEA), (0.336, 0.360, SEA), (0.300, 0.324, SEA)))
    paint_knee_sleeves(wear, SEA_DEEP, CORAL)
    paint_caps(gear, CORAL, CORAL, WHITE)
    paint_straps(wear, SEA_DEEP, CORAL)
    paint_gloves(wear, SEA, rgb(0xB98A6A))
    paint_scrunchie(wear, rgb(0xD8481C), CORAL)
    paint_skin(wear, zinc=rgb(0xF7F4EC))
    paint_skate(gear, SkatePaint(leather=WHITE, stay=SEA, badge=CORAL, badge_rim=SEA, label=SEA, sole=SEA_DEEP, heel=rgb(0x9A5B38), lace=CORAL, lace_shade=rgb(0xC9481A),
                                 wheel=rgb(0x2FB4C8), tread=rgb(0x2A6673), stopper=CORAL))
