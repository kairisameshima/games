import numpy as np

from atlas import HELMET, WHITE, Atlas, bell, blend, fractal, heart, noise, rgb, star, step
from designs import Figure, creases, edge, flat, hoops, line
from outfits.shared.gusset import GUSSET_SEAM
from recipes import MakeUp, SkatePaint, fill_shell, paint_gloves, paint_helmet_lining, paint_scrunchie, paint_skate, paint_skin

BABY_BLUE, BABY_PINK = rgb(0x8AC8F6), rgb(0xFFA6CC)
COAL, WASHED, LILAC, GRAPE, BUBBLE, CANDY, MILK = rgb(0x1E1A26), rgb(0x4B435C), rgb(0xC6A6F4), rgb(0x7650C4), rgb(0xFF8AC4), rgb(0xFF4F9E), rgb(0xF6F1FA)
CHROME = rgb(0xD9DCE4)
PIXEL_HEART = np.array([[c == 'X' for c in row] for row in ('.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...')])
PIXEL_WORDS = np.array([[c == 'X' for c in row] for row in (
    'XXXX.X...X.XXXXX.XXXX...XXX....X.....X.XXXX.XXXX',
    'X.....X.X....X...X...X.X...X...X.....X.X....X...',
    'XXX....X.....X...XXXX..XXXXX...X.....X.XXX..XXX.',
    'X.....X.X....X...X..X..X...X...X.....X.X....X...',
    'XXXX.X...X...X...X...X.X...X...XXXXX.X.X....XXXX')])
# Share of a knife pleat that lies on top. The rest is hidden until the skirt swings.
PLEAT_FACE, PLEATS = 0.62, 26


def pixels(art: np.ndarray, x: np.ndarray, y: np.ndarray, cell: float) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Which squares of a drawing are set, with the row and column of every point."""
    height, width = art.shape
    column, row = np.floor(x / cell + width / 2).astype(int), np.floor(height / 2 - y / cell).astype(int)
    valid = (column >= 0) & (column < width) & (row >= 0) & (row < height)
    return art[np.where(valid, row, 0), np.where(valid, column, 0)] & valid, row, column


def draw_life(color: np.ndarray, x: np.ndarray, y: np.ndarray, cell: float, full: bool = True) -> tuple[np.ndarray, np.ndarray]:
    """The heart that stands for a life in old games, or the outline that is left when it is spent. Returns the paint and where it is."""
    shape, row, column = pixels(PIXEL_HEART, x, y, cell)
    padded = np.pad(PIXEL_HEART, 1)
    if not full:
        core = PIXEL_HEART & padded[2:, 1:-1] & padded[:-2, 1:-1] & padded[1:-1, 2:] & padded[1:-1, :-2]
        shape &= ~core[np.clip(row, 0, 5), np.clip(column, 0, 6)]
        return blend(color, BUBBLE, shape.astype(float)), shape.astype(float)
    shaded = PIXEL_HEART & ~(padded[2:, 1:-1] & padded[1:-1, 2:])
    color = blend(color, BUBBLE, shape.astype(float))
    color = blend(color, CANDY, (shape & shaded[np.clip(row, 0, 5), np.clip(column, 0, 6)]).astype(float))
    return blend(color, MILK, (shape & (row == 1) & ((column == 1) | (column == 2))).astype(float)), shape.astype(float)


def stickers(p: np.ndarray, color: np.ndarray) -> np.ndarray:
    """Vinyl stickers between the vents of the helmet, each with a white edge."""
    for azimuth, height, turn, size, kind, tint in (
        (-92, 0.046, 0.12, 0.0165, 'life', CANDY), (-66, 0.036, -0.25, 0.016, 'heart', CANDY), (-117, 0.038, 0.3, 0.017, 'star', LILAC), (-30, 0.034, 0.25, 0.0165, 'bolt', COAL),
        (-150, 0.034, -0.2, 0.017, 'heart', COAL), (64, 0.080, 0.25, 0.019, 'heart', CANDY), (116, 0.080, -0.25, 0.021, 'star', LILAC), (28, 0.012, -0.3, 0.018, 'life', CANDY),
        (152, 0.012, 0.2, 0.017, 'heart', COAL), (96, 0.119, 0.1, 0.017, 'star', COAL),
    ):
        a, flat_part = np.radians(azimuth), np.sqrt(1 - (height / 0.128) ** 2)
        out = np.array([np.cos(a) * flat_part, np.sin(a) * flat_part, height / 0.128])
        at = HELMET + out * [0.121, 0.139, 0.128]
        side = np.array([-np.sin(a), np.cos(a), 0])
        up = np.cross(out, side)
        q = p - at
        near = (np.abs(q @ out) < 0.02) & (np.linalg.norm(q, axis=1) < 0.05)
        u, v = q @ side * np.cos(turn) + q @ up * np.sin(turn), -(q @ side) * np.sin(turn) + q @ up * np.cos(turn)
        if kind == 'heart':
            field = heart(u / size, v / size) * size
        elif kind == 'star':
            field = star(u, v, size)
        elif kind == 'bolt':
            slant = u + 0.55 * v
            field = np.maximum(np.minimum(0.0055 - np.abs(slant - 0.003), np.minimum(v + 0.002, 0.019 - v)), np.minimum(0.0055 - np.abs(slant + 0.004), np.minimum(0.003 - v, v + 0.019)))
        else:
            field = np.minimum(size * 0.72 - np.abs(u), size * 0.66 - np.abs(v))
        field = np.where(near, field, -1)
        color = blend(color, WHITE, edge(field + 0.0024))
        if kind == 'life':
            color = blend(color, draw_life(np.broadcast_to(COAL, p.shape), np.where(near, u, 9), v, size * 0.17)[0], edge(field))
        else:
            color = blend(color, tint, edge(field))
    return color


def paint(wear: Atlas, gear: Atlas) -> None:
    # A washed black tee: three lives on the chest, one of them spent, and a large one on the back that lights up at night.
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    jersey = np.abs(np.sin(f.x * 2600)) * 0.5 + 0.5
    # Loose cloth hangs in soft folds that run down from the shoulders and gather at the belt.
    drape = 1 - np.abs(noise(p * [1.0, 1.0, 0.32], 26, 12) * 2 - 1)
    folds = creases(p, f, 1.0) + 0.55 * drape ** 4 * step(1.30, 1.10, f.z)
    cloud = step(0.32, 0.70, fractal(p, 17, 4))
    color = flat(COAL, p, 0.10, 60) * (1 - cloud)[:, None] + WASHED * cloud[:, None]
    color = color * (0.92 + 0.10 * jersey + 0.5 * np.clip(folds, 0, 1))[:, None]
    front, back = f.front & ~f.sleeve, ~f.front & ~f.sleeve
    light = np.zeros(len(p))
    for i, full in enumerate((True, True, False)):
        color, mark = draw_life(color, np.where(front, f.x - 0.058 * (i - 1), 9), f.z - 1.232, 0.0070, full)
        light = np.maximum(light, 0.22 * mark)
    color = blend(color, MILK, 0.92 * pixels(PIXEL_WORDS, np.where(front, f.x, 9), f.z - 1.186, 0.0033)[0])
    color, mark = draw_life(color, np.where(back, -f.x, 9), f.z - 1.093, 0.0202)
    light = np.maximum(light, 0.26 * mark)
    print_wear = 1 - 0.35 * step(0.62, 0.8, fractal(p, 260, 2)) * (light > 0)
    wear.fill(at, color * print_wear[:, None], 0.00012 * jersey + 0.0019 * folds, 0.88, extra=0.8, light=light)

    at, p, _, c = wear.select('collar')
    ribs = np.abs(np.sin(c[:, 0] * 900))
    cuff = p[:, 2] < 0.8
    color = np.where(cuff[:, None], LILAC, BUBBLE) * (0.88 + 0.14 * ribs)[:, None]
    # A small heart on the outside of each sock.
    mark = np.where(cuff & (np.abs(p[:, 1] + 0.03) < 0.05) & (np.abs(p[:, 0]) > 0.1), heart((p[:, 1] + 0.03) / 0.017, (p[:, 2] - 0.669) / 0.017) * 0.017, -1)
    color = blend(color, CANDY, edge(mark))
    wear.fill(at, color, 0.0005 * ribs * cuff, 0.85, extra=0.7, light=np.full(len(p), 0.26))

    # The gusset uses a smoother knit and a raised seam at each end.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    knit = np.abs(np.sin(np.where(f.sleeve, f.seam, f.outseam) * 900))
    hoop = np.where(f.sleeve, (hoops(p) % 0.040) - 0.020, ((f.z - 0.004) % 0.056) - 0.028)
    panties = ~f.sleeve & (f.z > 0.70)
    pink = np.where(panties, 1.0, edge(np.abs(hoop) - np.where(f.sleeve, 0.010, 0.014)))
    insert = panties * edge(GUSSET_SEAM - f.z)
    seam = panties * edge(0.0025 - np.abs(f.z - GUSSET_SEAM))
    knit *= 1 - 0.75 * insert
    color = blend(flat(BABY_BLUE, p, 0.05), flat(BABY_PINK, p, 0.05), pink) * (0.92 + 0.08 * knit)[:, None]
    color = blend(blend(color, MILK, 0.28 * insert), BUBBLE, 0.85 * seam)
    wear.fill(at, color, 0.0004 * knit + 0.0008 * seam, 0.86, extra=0.8)

    # Plaid on top of the pleats, plain violet inside them.
    at, p, _, c = wear.select('skirt')
    u, v, around = c.T
    pleat = (u / around * PLEATS) % 1
    low = v.max() - v
    face = step(PLEAT_FACE + 0.015, PLEAT_FACE - 0.015, pleat)

    def check(t: np.ndarray, wide: float, thin: float, ground: np.ndarray = LILAC) -> np.ndarray:
        cloth = np.broadcast_to(ground, p.shape)
        cloth = blend(cloth, GRAPE, 0.72 * edge(wide - np.abs(t), thin * 0.3))
        cloth = blend(cloth, COAL, 0.85 * edge(thin - np.abs(np.abs(t) - wide * 1.55), thin * 0.3))
        return blend(cloth, MILK, edge(thin * 0.8 - np.abs(np.abs(t) - wide * 2.3), thin * 0.3))

    weave = step(-0.2, 0.2, np.sin((u + v) * 2 * np.pi / 0.0024))
    bands = np.where(low < 0.075, low - 0.034, low - 0.150)
    plaid = blend(check(pleat - 0.31, 0.075, 0.018), check(bands, 0.0095, 0.0022), 0.42 + 0.2 * weave)
    # The bands go on through the folds, a shade darker.
    inside = (0.4 * flat(GRAPE, p, 0.1) + 0.6 * check(bands, 0.0095, 0.0022, GRAPE * 1.25)) * 0.78
    color = blend(inside, plaid, face) * (0.95 + 0.07 * noise(p, 500, 2))[:, None]
    # The ribbon on the hem lights up at night and draws every swing of the skirt.
    hem = edge(0.0075 - low)
    color = blend(color, BUBBLE, hem)
    crisp = bell(pleat - PLEAT_FACE, 0.02)
    wear.fill(at, color * (1 + 0.12 * crisp)[:, None], 0.0002 * weave + 0.0006 * hem, 0.80, extra=0.7, light=0.4 * hem)

    # Eyelets all around the belt. The choker is made of the same leather and has none.
    at, p, _, c = wear.select('belt')
    ring = np.where(p[:, 2] < 1.2, np.hypot((c[:, 0] % 0.028) - 0.014, c[:, 1] - c[:, 1].max() / 2), 1)
    grommet = line(ring - 0.0058, 0.0017)
    color = blend(flat(COAL, p, 0.2, 60), CHROME, grommet)
    color = blend(color, rgb(0x08070B), edge(0.0041 - ring))
    wear.fill(at, color, 0.0009 * grommet - 0.0006 * edge(0.0041 - ring) + 0.0003 * fractal(p, 420, 2), 0.42 - 0.2 * grommet, grommet, extra=0.05)
    at, p, _, c = gear.select('clasp')
    enamel = step(0.0075, 0.0085, c[:, 1])
    gear.fill(at, blend(flat(CHROME, p, 0.08, 200), CANDY, enamel), 0.0, 0.2 - 0.1 * enamel, 1 - enamel)
    at, p, _, _ = gear.select('chain')
    gear.fill(at, flat(CHROME, p, 0.1, 200), 0.0, 0.2 + 0.08 * fractal(p, 300, 2), 1.0)

    # Headset in black, with light in the ears, around the cups and along the band.
    at, p, n, c = gear.select('headset')
    ax, y, z = np.abs(p[:, 0]), p[:, 1], p[:, 2]
    ear = (z > 1.600) & (c[:, 1] < 0.12) & (c[:, 2] > 0.02) & (ax > 0.045)
    mic = (y < -0.045) & (z < 1.60)
    band = (c[:, 1] > 0.09) & ~ear & ~mic
    turn = c[:, 0] / np.maximum(c[:, 2], 1e-6) * 2 * np.pi
    hollow = ear * step(0.06, 0.16, -np.sin(turn) - 0.52) * step(0.022, 0.030, c[:, 1])
    rim = ear * step(0.93, 0.965, np.abs(np.cos(turn))) * step(0.018, 0.024, c[:, 1])
    cup = ~ear & ~mic & ~band & (ax > 0.128)
    away = np.hypot(y + 0.016, z - 1.514)
    circle = line(np.where(cup, away, 1) - 0.0315, 0.0034, 0.0008)
    hub = edge(np.where(cup, heart((y + 0.016) / 0.024, (z - 1.514) / 0.024) * 0.024, -1))
    arc = line(np.where(band, np.abs(y + 0.026), 1), 0.0030, 0.0008) * (ax < 0.12)
    foam = mic & (np.linalg.norm(p - [0.072, -0.137, 1.437], axis=1) < 0.0125)
    lit = np.maximum.reduce([0.75 * hollow, rim, circle, hub, arc])
    color = blend(flat(COAL * 1.15, p, 0.06), BUBBLE, np.maximum.reduce([hollow, rim, circle, hub, arc]))
    color = np.where(foam[:, None], flat(CANDY, p, 0.3, 300), color)
    gear.fill(at, color, np.where(foam, 0.0006 * fractal(p, 500, 2), 0.0002 * fractal(p, 300, 2)), np.where(foam, 0.95, 0.26 + 0.1 * fractal(p, 90, 2)), light=lit)

    _, p, _, _ = gear.select('shell')
    fill_shell(gear, stickers(p, flat(rgb(0xFFB4D6), p, 0.03)), 0.0, 0.13 + 0.06 * fractal(p, 40, 2))
    paint_helmet_lining(gear, COAL)

    paint_gloves(wear, COAL * 1.15, rgb(0x5A4266))
    paint_scrunchie(wear, GRAPE, LILAC)
    paint_skin(wear, look=MakeUp(lips=rgb(0x8C2748), lids=rgb(0x5C2F58), ink=rgb(0x17121C), polish=rgb(0x1B1522)))
    paint_skate(gear, SkatePaint(leather=LILAC, crease=rgb(0x9C7CD0), counter=rgb(0xD8C2FA), stay=MILK, thread=MILK, badge=CANDY, badge_rim=MILK, scuff=rgb(0xA08CC4), label=CANDY, tongue=MILK,
                                 sole=MILK, welt=BUBBLE, heel=COAL, lace=COAL, lace_shade=rgb(0x35303F), wheel=BUBBLE, tread=rgb(0xB0557F), ring=MILK, hub=MILK, stopper=CANDY, gloss=0.1))
