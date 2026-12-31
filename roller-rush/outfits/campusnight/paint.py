import numpy as np

from atlas import Atlas, blend, fractal, rgb, star, step, stitches
from designs import Figure, creases, edge, flat, line
from outfits.shared.uniform_paint import plain, plain_helmet
from recipes import SkatePaint, paint_gloves, paint_scrunchie, paint_skate, paint_skin

VELVET, INK, SILK = rgb(0x991D3F), rgb(0x191323), rgb(0x382038)
CHECK, BERRY, CAP = rgb(0x7C1434), rgb(0xF03A58), rgb(0xB51C42)
GILT, THREAD, SHIRT = rgb(0xFFC456), rgb(0xFFDEA1), rgb(0xFFF4DB)
BOOT, SOLE, WHEEL = rgb(0x482231), rgb(0x231322), rgb(0xFFB747)


def owl(color: np.ndarray, x: np.ndarray, y: np.ndarray, scale: float) -> np.ndarray:
    """Winged owl in bullion thread, from the jacket back down to a sleeve patch."""
    window = (np.abs(x) < scale * 1.62) & (np.abs(y) < scale * 1.1)
    u, v = np.abs(x[window]) / scale, y[window] / scale
    face = np.minimum.reduce([v + 0.97 - u * (0.66 + 0.68 * u), 0.78 + 0.37 * v - u, 0.4 + 0.36 * u - v])
    feather = (v - 0.34 * u + 0.06) % 0.22 - 0.11
    span = np.minimum.reduce([1.04 + 0.73 * v - u, u - 0.51, 0.73 - v, v + 0.41])
    wings = line(feather, 0.067, 0.017) * edge(span, 0.02)
    rim = edge(face, 0.024)
    eye = np.hypot(u - 0.34, v + 0.018)
    brow = line(v - (0.075 + 0.42 * u), 0.064, 0.021) * rim
    beak = edge(0.14 - u - 0.48 * np.abs(v + 0.31), 0.018)
    thread = np.maximum.reduce([wings, line(face - 0.055, 0.055, 0.02), brow, beak, edge(star(u, v - 0.72, 0.204), 0.023)])
    border = line(feather, 0.104, 0.012) * edge(span + 0.046, 0.018)
    patch = blend(color[window], INK, np.maximum(edge(face + 0.06, 0.02), border))
    patch = blend(patch, BERRY, line(eye - 0.29, 0.052, 0.02) * rim)
    patch = blend(patch, SHIRT, edge(0.247 - eye, 0.022))
    patch = blend(patch, INK, edge(0.156 - np.hypot(u - 0.31, v + 0.01), 0.018))
    patch = blend(patch, THREAD, edge(0.054 - np.hypot(u - 0.26, v - 0.044), 0.015))
    color[window] = blend(patch, GILT, thread)
    relief = np.zeros_like(x)
    relief[window] = thread
    return relief


def blazer(wear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    color = flat(VELVET, p, 0.11, 94)
    front = (f.y < -0.025) & ~f.sleeve
    bib = (f.z - 1.145) * 0.33 - f.ax
    color = blend(color, SHIRT, edge(bib) * front)
    seam = line(f.x + 0.055, 0.0018) * (f.z < 1.141) * front
    pocket = line(f.z - 1.067 - 0.29 * (f.ax - 0.062), 0.006) * (f.ax > 0.060) * front
    color = blend(color, SILK, seam + pocket)
    cuff = edge(f.arm - 0.299) * f.sleeve
    braid = line(np.abs(f.arm - 0.327) - 0.013, 0.0035) * f.sleeve
    color = blend(blend(color, INK, cuff), GILT, braid)
    color = blend(color, BERRY, line(f.arm - 0.327, 0.004) * f.sleeve)
    embroidery = owl(color, f.x, np.where((f.y > 0.005) & ~f.sleeve, f.z - 1.143, 1), 0.078)
    embroidery += owl(color, f.seam, np.where(f.sleeve, 0.104 - f.arm, 1), 0.038)
    height = creases(p, f, 0.0009) + 0.0008 * (braid + embroidery + pocket) - 0.0004 * seam
    wear.fill(at, color, height, 0.87 - 0.4 * embroidery, 0.32 * embroidery, extra=0.95, light=0.24 * embroidery)
    at, p, _, c = wear.select('collar')
    u, v, width = c.T
    border = line(np.minimum(u, width - u) - 0.0033, 0.0018)
    stitch = stitches(u - 0.007, v, 0.005)
    color = blend(blend(flat(INK, p), GILT, border), THREAD, 0.65 * stitch)
    wear.fill(at, color, 0.0006 * (border + stitch), 0.39, 0.24 * border, extra=0.55)
    at, p, _, _ = wear.select('ribbon')
    stripe = (p[:, 2] - 0.45 * p[:, 0]) % 0.032 - 0.016
    color = blend(blend(flat(BERRY, p), CHECK, line(stripe, 0.006)), THREAD, line(stripe - 0.004, 0.0019))
    wear.fill(at, color, 0.00016 * np.cos(stripe * 1190), 0.36, extra=0.52)
    plain(wear, 'frill', SHIRT, 0.74)
    plain(wear, 'lining', SHIRT, 0.68)
    plain(wear, 'rope', INK, 0.29)
    at, p, _, c = wear.select('coat')
    border = line(c[:, 1] - 0.019, 0.0018) * (c[:, 2] > 0)
    wear.fill(at, blend(flat(CAP, p, 0.13, 116), CHECK, border), 0.0004 * fractal(p, 360, 2) - 0.0004 * border, 0.91, extra=1.0)


def checks(wear: Atlas) -> None:
    at, p, _, c = wear.select('skirt')
    u, v, around = c.T
    rise = v.max() - v
    turn = u / around * 13
    x = np.abs((turn + 0.12) % 1 - 0.5)
    y = np.abs((rise / 0.127 + 0.17) % 1 - 0.5)
    weave = step(0.195, 0.18, x) + step(0.195, 0.18, y)
    color = blend(flat(CHECK, p, 0.10, 80), SILK, weave)
    color = blend(color, INK, weave - 1)
    red = np.minimum(np.abs(x - 0.25), np.abs(y - 0.25))
    color = blend(color, BERRY, line(red, 0.023, 0.007))
    threads = line(np.minimum(np.abs(x - 0.063), np.abs(y - 0.063)), 0.012, 0.006)
    color = blend(color, GILT, 0.84 * threads)
    color = blend(color, THREAD, 0.62 * line(np.minimum(x, y), 0.008, 0.005))
    hem = edge(0.035 - rise)
    braid = line(np.abs(rise - 0.0175) - 0.009, 0.0021)
    color = blend(blend(color, INK, hem), GILT, braid)
    color *= (1 - 0.27 * step(0.68, 0.8, (turn * 2) % 1))[:, None]
    wear.fill(at, color, 0.0005 * (hem + braid) + 0.00018 * np.cos((u - v) * 1650), 0.76, 0.22 * braid, extra=0.85, light=0.23 * braid)
    at, p, _, _ = wear.select('belt')
    z = np.abs(p[:, 2] - 1.004)
    braid = line(z - 0.016, 0.0019)
    color = blend(blend(flat(INK, p), BERRY, line(z, 0.005)), GILT, braid)
    wear.fill(at, color, 0.0007 * braid, 0.42, 0.32 * braid)
    at, p, n, _ = wear.select('sock')
    f = Figure(p, n)
    x, y = f.turn * 3 / np.pi, (f.z - 0.22) / 0.079
    diamonds = np.abs(x % 1 - 0.5) + np.abs(y % 1 - 0.5)
    # Keep the diamonds on the calf so the pattern doesn't stretch across the knee.
    field = edge(0.457 - f.z)
    color = blend(flat(INK, p), CHECK, field * edge(0.47 - diamonds, 0.025))
    stitch = line(np.minimum(np.abs((x - y) % 1 - 0.5), np.abs((x + y) % 1 - 0.5)), 0.017, 0.012)
    color = blend(color, THREAD, 0.63 * field * stitch)
    cuff = f.z.max() - f.z
    color = blend(color, GILT, line(cuff - 0.041, 0.0038))
    color = blend(color, BERRY, line(cuff - 0.022, 0.008))
    rib = np.cos(f.turn * 60)
    wear.fill(at, color * (0.96 + 0.04 * rib)[:, None], 0.00028 * rib, 0.85, extra=0.92)


def paint(wear: Atlas, gear: Atlas) -> None:
    blazer(wear)
    checks(wear)
    plain(wear, 'trousers', INK, 0.8)
    plain(wear, 'strap', INK, 0.71)
    plain(gear, 'clasp', GILT, 0.24, 0.72)
    plain(gear, 'mask', INK, 0.19)
    plain_helmet(gear, INK, GILT, INK)
    paint_scrunchie(wear, CHECK, GILT)
    paint_gloves(wear, BOOT, INK)
    paint_skin(wear)
    paint_skate(gear, SkatePaint(leather=BOOT, crease=SOLE, counter=CHECK, stay=BOOT, thread=THREAD, badge=BERRY, badge_rim=GILT,
                                 scuff=SOLE, tongue=INK, label=GILT, sole=SOLE, welt=GILT, heel=BOOT, lace=THREAD, lace_shade=GILT,
                                 metal=GILT, wheel=WHEEL, tread=CHECK, ring=INK, hub=THREAD, stopper=CAP, gloss=0.24), lit_welt=True)
