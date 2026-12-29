import numpy as np

from atlas import GOLD, Atlas, blend, fractal, rgb, star, step, stitches
from designs import Figure, creases, edge, flat, line, paint_buckle
from recipes import SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin, paint_straps

ROYAL, SCARLET, BONE = rgb(0x1E3FA6), rgb(0xD0202E), rgb(0xF5F0E4)


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    grain = fractal(p, 520, 2, 3)
    color = flat(BONE, p, 0.05)
    height = 0.0003 * grain + creases(p, f, 0.0016)
    # Star-spangled bands: a V over the chest and the back, and down the outside of every limb.
    chevron = (f.z - 1.055 - 1.30 * f.ax) * 0.61
    # The stars of the V stand upright instead of leaning with it.
    upright = np.max([star(f.ax - 0.037 * i, f.z - 1.055 - 1.30 * 0.037 * i, 0.0195) for i in range(5)], 0)
    bands = (
        (chevron, f.x * 1.64, ~f.sleeve & (f.z > 1.01), 0.030, upright),
        (f.seam, f.arm, f.sleeve, 0.019, star(f.seam, (f.arm % 0.052) - 0.026, 0.0118)),
        (f.outseam, f.z, f.leg | ((f.z < 0.99) & ~f.sleeve), 0.023, star(f.outseam, (f.z % 0.052) - 0.026, 0.0143)),
    )
    for across, along, where, half, marks in bands:
        blue = edge(half - np.abs(across)) * where
        red = edge(half + 0.0085 - np.abs(across)) * where
        color = blend(color, SCARLET, red)
        color = blend(color, ROYAL, blue)
        color = blend(color, BONE, edge(marks) * blue)
        height += 0.0006 * red + 0.0004 * blue
        color = blend(color, rgb(0xB9B1A0), stitches(np.where(where, np.abs(across) - half - 0.0115, 1), along, 0.0045, 0.0008))
    # Quilting on the shoulders.
    quilt = np.abs(np.sin(f.arm * np.pi / 0.0135)) * f.sleeve * step(0.115, 0.105, f.arm) * step(0.02, 0.03, f.arm)
    height += 0.0016 * quilt * (np.abs(f.seam) > 0.028)
    wear.fill(at, color, height, 0.40 + 0.1 * fractal(p, 60, 3), extra=0.12)

    at, p, _, c = wear.select('collar')
    top = c[:, 1] / c[:, 1].max()
    color = blend(flat(ROYAL, p), GOLD, line(top - 0.60, 0.055, 0.01))
    wear.fill(at, color, 0.0004 * np.abs(np.sin(c[:, 0] * 700)), 0.5, extra=0.3)

    # Satin. The outside carries one big star, the lining is red.
    at, p, _, c = wear.select('cape')
    outside = c[:, 2] > 0
    width = np.abs(c[:, 2])
    u, v = c[:, 0] - width / 2, c[:, 1]
    length = v.max()
    rim = np.minimum(width / 2 - np.abs(u), length - v)
    field = star(u, 0.292 - v, 0.150)
    shell = blend(flat(ROYAL, p, 0.08, 16), GOLD, edge(0.0475 - rim) * (v > 0.02))
    shell = blend(shell, SCARLET, edge(0.0425 - rim) * (v > 0.02))
    # Gold, because a white star would look like a hole in front of the white suit.
    shell = blend(shell, SCARLET, edge(field + 0.022))
    shell = blend(shell, BONE, edge(field + 0.013))
    shell = blend(shell, GOLD, edge(field + 0.006))
    color = np.where(outside[:, None], shell, flat(SCARLET, p, 0.08, 16))
    # Folds that deepen toward the hem.
    folds = np.sin(2 * np.pi * (u + 0.010 * np.sin(v * 8)) / 0.058) * step(0.03, 0.34, v)
    color *= (1 + 0.13 * folds)[:, None]
    thread = np.sin((u + v) * 2600) * 0.00006 + 0.0019 * folds
    wear.fill(at, color, thread + 0.0006 * edge(field + 0.021) * outside + 0.0010 * edge(0.0425 - rim), 0.40, extra=0.35)

    at, p, _, c = wear.select('belt')
    cuff = np.abs(p[:, 0]) > 0.2
    color = blend(flat(ROYAL, p, 0.08), GOLD, np.where(cuff, step(0.061, 0.063, c[:, 1]), line(np.abs(c[:, 1] - c[:, 1][~cuff].max() / 2) - 0.0165, 0.0016)))
    badge = np.where(cuff, star((c[:, 0] % 0.044) - 0.022, c[:, 1] - 0.036, 0.0135), star((c[:, 0] % 0.05) - 0.025, c[:, 1] - c[:, 1][~cuff].max() / 2, 0.0105))
    color = blend(color, BONE, edge(badge))
    wear.fill(at, color, 0.0004 * fractal(p, 400, 2) + 0.0004 * edge(badge), 0.42, extra=0.1)
    paint_buckle(gear)

    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    ax = np.abs(x)
    color = blend(flat(BONE, p, 0.03), SCARLET, edge(0.047 - ax))
    color = blend(color, BONE, edge(0.040 - ax))
    color = blend(color, ROYAL, edge(0.036 - ax))
    run = np.where(z > 1.6, y, np.where(y > 0, 0.17 - z + 1.55, z - 1.55 - 0.17))
    color = blend(color, BONE, edge(star(x, (run % 0.056) - 0.028, 0.0215)) * edge(0.034 - ax))
    side = np.where(ax > 0.07, star((y + 0.030) * -1.0, z - 1.556, 0.030), -1)
    color = blend(color, ROYAL, edge(side + 0.0055))
    color = blend(color, SCARLET, edge(side))
    fill_shell(gear, color, 0.0, 0.12 + 0.06 * fractal(p, 40, 2))
    # The stripes of the helmet run on over the visor.
    at, p, _, c = gear.select('peak')
    ax = np.abs(p[:, 0])
    color = blend(flat(ROYAL, p, 0.04), BONE, line(ax - 0.038, 0.002))
    color = blend(color, SCARLET, line(ax - 0.0435, 0.0035))
    gear.fill(at, color, 0.0, 0.16)
    paint_helmet_lining(gear, ROYAL * 0.8)

    paint_gloves(wear, SCARLET, rgb(0xB98A6A))
    paint_scrunchie(wear, ROYAL * 0.8, ROYAL * 1.2)
    paint_straps(wear, ROYAL, GOLD)
    paint_skin(wear, socks=ROYAL)
    paint_skate(gear, SkatePaint(leather=ROYAL, crease=rgb(0x122A78), counter=ROYAL * 0.85, stay=SCARLET, thread=BONE, badge=BONE, badge_rim=SCARLET, scuff=rgb(0x5A6CA8), label=SCARLET,
                                 tongue=BONE, sole=BONE, welt=SCARLET, heel=rgb(0x8A4A2E), lace=BONE, lace_shade=rgb(0xC9C2B2), wheel=BONE, tread=rgb(0xA79F8E), ring=SCARLET, stopper=SCARLET, gloss=0.1))
