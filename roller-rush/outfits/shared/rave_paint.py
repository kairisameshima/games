"""Festival accessories. The two palettes also drive the clothes, wheels and plaits."""
import numpy as np

from atlas import Atlas, bell, blend, fractal, noise, rgb, step, stitches
from designs import flat, line, rim_line
from outfits.shared.uniform_paint import plain
from recipes import (
    MakeUp, SkatePaint, fill_shell, paint_caps, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_skate, paint_skin, paint_straps,
)

BLACK, SILVER = rgb(0x21192F), rgb(0xE9E7FF)


def lacquer(gear: Atlas, bloom: bool, main: np.ndarray, trim: np.ndarray, light: np.ndarray) -> None:
    _, p, n, _ = gear.select('shell')
    x, y, z = p.T
    # Bands of interference colour follow the curvature, not the texture islands.
    shift = 0.5 + 0.5 * np.sin(5 * n[:, 0] + 6 * n[:, 1] - 3.1 * n[:, 2] + np.cos(z * 36 + x * 14))
    pearl = bell(z - 1.562 + 0.42 * x - 0.10 * np.sin(y * 16), 0.038)
    if bloom:
        tint = blend(main, trim, 0.40 * shift)
        tint = blend(tint, SILVER, 0.18 + 0.40 * pearl + 0.15 * shift)
    else:
        tint = blend(BLACK * 1.12, main, 0.24 + 0.47 * shift)
        tint = blend(tint, light, 0.66 * (1 - shift) ** 2 * (0.25 + 0.75 * pearl))
        tint = blend(tint, trim, 0.28 * pearl * shift)
    fleck = step(0.80, 0.91, noise(p, 600, 13))
    rim = z - rim_line(p)
    tint = blend(tint, SILVER, 0.45 * fleck + 0.64 * line(rim - 0.014, 0.0014))
    fill_shell(gear, blend(tint, BLACK, step(0.011, 0.009, rim)), 0.0001 * fleck, 0.21 - 0.11 * fleck, 0.42 + 0.45 * fleck)
    paint_helmet_lining(gear, BLACK)
    if bloom:
        at, p, n, _ = gear.select('crest')
        gear.fill(at, blend(light * 0.66, light, 0.65 + 0.45 * n[:, 2]), 0.0, 0.28, 0.21, light=0.28)
    else:
        # Smoked over the eyes, bright interference colour at the swept tips.
        at, p, _, _ = gear.select('lens')
        x, _, z = p.T
        across = np.abs(x) - 0.38 * (z - 1.511)
        wing = step(0.050, 0.083, across)
        tint = blend(BLACK * 0.45, main, 0.31 + 0.32 * step(1.524, 1.490, z) + 0.44 * wing)
        tint = blend(tint, trim, 0.79 * bell(across - 0.068, 0.005))
        tint = blend(tint, light, 0.50 * bell(across - 0.078, 0.003))
        gear.fill(at, tint, 0, 0.067, 0.46, light=0.12 * wing)
        at, p, _, _ = gear.select('bell')
        rail = step(1.512, 1.522, p[:, 2])
        frame = blend(main * 0.75, 0.46 * trim + 0.54 * SILVER, rail)
        gear.fill(at, frame, 0, 0.16, 0.72)


def sparkle(wear: Atlas, main: np.ndarray, trim: np.ndarray) -> None:
    paint_skin(wear, look=MakeUp(rgb(0xC74D64), 0.55 * main + 0.45 * rgb(0xBF6176), BLACK, trim))
    # Cheek crystals lie in the skin atlas so they follow facial expressions.
    at, p, _, _ = wear.select('skin')
    cheek = (p[:, 1] < -0.065) & (p[:, 2] > 1.45) & (p[:, 2] < 1.493)
    at = tuple(index[cheek] for index in at)
    x, _, z = p[cheek].T
    for u, v, r, dye in ((0.067, 1.483, 0.0067, SILVER), (0.065, 1.466, 0.0039, trim), (0.046, 1.472, 0.0033, SILVER)):
        # Four long points with a bright facet in the middle.
        dx, dz = np.abs(np.abs(x) - u), np.abs(z - v)
        star = step(r + 0.0007, r - 0.0007, (np.sqrt(dx) + np.sqrt(dz * 0.76)) ** 2)
        wear.color[at] = blend(wear.color[at], dye, star)
        wear.height[at] += 0.0006 * star
        wear.rough[at] *= 1 - 0.78 * star


def warmers(wear: Atlas, bloom: bool, main: np.ndarray, trim: np.ndarray) -> None:
    if bloom:
        at, p, _, _ = wear.select('fur')
        # Combed, slightly kinked fibres and clumps at different scales.
        grain = p * [1, 1, 0.13]
        grain[:, 0] += np.sin(p[:, 2] * 61 + p[:, 1] * 52) * 0.003
        fibre = fractal(grain, 425, 2, 11)
        tufts = fractal(grain, 96, 3, 8)
        tint = blend(main * 0.65, main * 1.1 + SILVER * 0.24, 0.56 * tufts + 0.56 * fibre)
        wear.fill(at, tint, 0.0016 * fibre + 0.0023 * tufts, 0.90, extra=1.0)
    else:
        at, p, _, c = wear.select('sock')
        u, v, length = c.T
        # Retroreflective piping sewn down the folds of the front of the gaiter.
        across = u - 0.78 * length
        end = np.minimum(p[:, 2] - 0.121, 0.340 - p[:, 2])
        tape = line(across, 0.009) * step(0.021, 0.024, end)
        ribs = (1 - step(0.018, 0.022, end)) * np.abs(np.sin(u * 680))
        thread = stitches(np.abs(across) - 0.007, v) * tape
        base = flat(BLACK * 1.35, p, 0.18, 170) * (1 - ribs * 0.25)[:, None]
        tint = blend(base, 0.65 * trim + 0.35 * main, tape)
        wear.fill(at, blend(tint, SILVER, thread), 0.0011 * ribs + 0.0006 * tape + 0.0003 * thread, 0.63 - 0.34 * tape, 0.43 * tape, 0.48, 0.26 * tape)


def accessories(wear: Atlas, gear: Atlas, *, bloom: bool) -> None:
    main, trim, light = (rgb(0xFA287C), rgb(0xFF7929), rgb(0xCAFF25)) if bloom else (rgb(0xA052F4), rgb(0xDBABFF), rgb(0x48F4F8))
    sparkle(wear, main, trim)
    lacquer(gear, bloom, main, trim, light)
    warmers(wear, bloom, main, trim)
    paint_knee_sleeves(wear, BLACK, BLACK * 1.6)
    paint_caps(gear, BLACK * 1.5, emblem=main * 0.50)
    paint_straps(wear, BLACK, main)
    paint_gloves(wear, BLACK * 1.4, BLACK)
    plain(gear, 'stud', SILVER, 0.24, 0.77, 0)
    plain(wear, 'scrunchie', 0.78 * SILVER + 0.22 * main, 0.26, 0.64, 0)
    at, _, _, c = gear.select('float')
    row = np.rint(c[:, 2]).astype(int)
    candy = np.array([main, SILVER, trim, rgb(0x60DCF7), light, rgb(0xFF76B4), SILVER])
    index = (np.floor(c[:, 1]).astype(int) + 3 * row) % len(candy)
    gear.fill(at, candy[index], 0, 0.23, 0.17, light=0.20)
    paint_skate(gear, SkatePaint(leather=BLACK, crease=BLACK * 2.2, counter=BLACK * 1.4, stay=main, thread=trim, badge=light, badge_rim=BLACK,
                                 scuff=BLACK * 2, tongue=BLACK, label=light, sole=BLACK * 0.55, welt=main, heel=BLACK, lace=0.6 * main + 0.4 * SILVER,
                                 lace_shade=main * 0.7, wheel=light, tread=light * 0.74, hub=light, ring=SILVER, stopper=BLACK, gloss=0.14), lit_welt=True)
