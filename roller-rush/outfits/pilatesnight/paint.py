from atlas import Atlas, blend, fractal, step
from designs import Figure, creases, flat
from outfits.pilates.paint import DEEP_PLUM, PIPING, PLUM, SAGE, stripes, studio_kit
from outfits.shared.uniform_paint import plain


def paint(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('coat')
    wear.fill(at, flat(SAGE, p, 0.05, 50), creases(p, Figure(p, n), 0.0006), 0.46, extra=0.65)
    at, p, _, c = wear.select('skirt')
    weave = fractal(p, 240, 2)
    over = c[:, 2] > 10
    plum = blend(flat(PLUM, p, 0.05, 50), DEEP_PLUM, 0.45 * over)
    color = blend(plum, PIPING, step(0.756, 0.754, p[:, 2]))
    wear.fill(at, color, 0.0003 * weave, 0.44, extra=0.6)
    plain(wear, 'suit', PLUM, 0.42)
    plain(wear, 'lining', DEEP_PLUM, 0.44)
    plain(wear, 'collar', PIPING, 0.32, metal=0.25)
    plain(wear, 'belt', DEEP_PLUM, 0.44)
    plain(wear, 'trousers', PLUM, 0.40)
    stripes(wear, ((0.635, 0.665, PLUM), (0.675, 0.683, DEEP_PLUM)))
    studio_kit(wear, gear)
