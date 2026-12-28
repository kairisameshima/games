"""Paint for the outfits that are unlocked. Runs outside Blender, called by paint.py."""
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from atlas import CREAM, ELBOW, GOLD, HELMET, RED, SHOULDER, SKIN, WHITE, Atlas, bell, blend, fractal, heart, noise, rgb, seam_field, star, step, stitches
from recipes import (
    MakeUp, SkatePaint, fill_shell, paint_caps, paint_denim_trim, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin,
    paint_sock, paint_straps, paint_zip,
)

WRIST = np.array([0.3282, -0.0166, 0.953])
KNEE, SHIN_END = np.array([0.077, -0.024, 0.516]), np.array([0.069, -0.002, 0.094])


def flat(tint: np.ndarray, p: np.ndarray, wear: float = 0.06, grain: float = 40) -> np.ndarray:
    """An even colour with a little life in it."""
    return np.broadcast_to(tint, p.shape) * (1 - wear / 2 + wear * fractal(p, grain, 3))[:, None]


def line(distance: np.ndarray, half: float, soft: float = 0.0007) -> np.ndarray:
    return step(half + soft, half - soft, np.abs(distance))


def edge(distance: np.ndarray, soft: float = 0.0006) -> np.ndarray:
    """1 where `distance` is positive."""
    return step(-soft, soft, distance)


def capsule(u: np.ndarray, v: np.ndarray, a: np.ndarray, b: np.ndarray, r0: float, r1: float) -> np.ndarray:
    """Positive inside a capsule stroke from `a` to `b`, tapering from radius `r0` to `r1`."""
    ab = b - a
    t = np.clip(((u - a[0]) * ab[0] + (v - a[1]) * ab[1]) / (ab @ ab), 0, 1)
    px, pz = a[0] + t * ab[0], a[1] + t * ab[1]
    radius = r0 + (r1 - r0) * t
    return radius - np.hypot(u - px, v - pz)


def flames(u: np.ndarray, v: np.ndarray, pitch: float, height: float) -> np.ndarray:
    """Metres inside the nearest flame. They rise from v = 0, one per `pitch`, each with its own height, bent, and pointed."""
    best = np.full(len(u), -1.0)
    for shift in (-1, 0, 1):
        index = np.floor(u / pitch) + shift
        tall = height * (0.62 + 0.38 * np.abs(np.sin(index * 2.4 + 0.7)))
        share = np.clip(v / tall, 0, 1)
        centre = (index + 0.5) * pitch + 0.30 * pitch * np.sin(share * 3.4 + index * 2.1) * share
        half = 0.60 * pitch * (1 - share) ** 0.8 * (1 + 0.28 * np.sin(share * 5.5 + 0.6))
        best = np.maximum(best, np.where(v < tall, half - np.abs(u - centre), -1.0))
    return best


def rim_line(p: np.ndarray) -> np.ndarray:
    """Height of the helmet's lower edge all around, as in gear.py."""
    azimuth = np.arctan2(p[:, 1] - HELMET[1], p[:, 0] - HELMET[0]) + np.pi / 2
    front, side = np.cos(azimuth), np.abs(np.sin(azimuth))
    return HELMET[2] + 0.012 + 0.012 * front - 0.052 * side ** 2 - 0.036 * np.clip(-front, 0, 1) ** 1.5


class Figure:
    """Coordinates on a suit: which limb a point is on, and where along and around it."""

    def __init__(self, p: np.ndarray, n: np.ndarray) -> None:
        self.x, self.y, self.z = p.T
        self.ax = np.abs(self.x)
        self.side = np.where(self.x >= 0, 1.0, -1.0)
        self.front = n[:, 1] < 0
        self.sleeve = (self.ax - 0.121) * 0.93 + (self.z - 1.2) * 0.36 > 0
        self.leg = (self.z < 0.80) & ~self.sleeve
        q = np.stack([self.ax, self.y, self.z], 1)
        upper = (ELBOW - SHOULDER) / np.linalg.norm(ELBOW - SHOULDER)
        lower = (WRIST - ELBOW) / np.linalg.norm(WRIST - ELBOW)
        above_elbow = (q - ELBOW) @ upper < 0
        # Metres from the shoulder, straight through the elbow.
        self.arm = np.where(above_elbow, (q - SHOULDER) @ upper, np.linalg.norm(ELBOW - SHOULDER) + (q - ELBOW) @ lower)
        axis = np.where(above_elbow[:, None], upper, lower)
        out = np.cross(axis, [0, 1.0, 0])
        out /= np.linalg.norm(out, axis=1, keepdims=True)
        out *= np.sign(out[:, :1])
        off = q - np.where(above_elbow[:, None], SHOULDER, ELBOW)
        off -= axis * (off * axis).sum(1, keepdims=True)
        # Signed metres from the outer seam of the sleeve, positive toward the front.
        self.seam = np.arctan2(-off[:, 1], (off * out).sum(1)) * 0.042
        t = np.clip((KNEE[2] - self.z) / (KNEE[2] - SHIN_END[2]), -1, 1)
        centre = KNEE[:2] + np.outer(np.maximum(t, 0), SHIN_END[:2] - KNEE[:2])
        centre[:, 0] = np.where(self.z > KNEE[2], 0.078, centre[:, 0])
        centre[:, 1] = np.where(self.z > KNEE[2], -0.018, centre[:, 1])
        away = q[:, :2] - centre
        self.reach = np.linalg.norm(away, axis=1)
        self.turn = np.arctan2(-away[:, 1], away[:, 0])
        # Signed metres from the outer seam of the trousers, positive toward the front.
        self.outseam = self.turn * self.reach


def creases(p: np.ndarray, f: Figure, strength: float) -> np.ndarray:
    """Folds where a suit bends: elbows, knees, waist and hips."""
    fold = 1 - np.abs(noise(p * [1, 1, 1.8], 34, 9) * 2 - 1)
    fine = 1 - np.abs(noise(p * [1.4, 1.4, 1], 78, 4) * 2 - 1)
    bend = bell(f.arm - 0.205, 0.05) * f.sleeve + (~f.sleeve) * (0.8 * bell(f.z - 0.53, 0.05) + 0.7 * bell(f.z - 0.81, 0.04) + 0.6 * bell(f.z - 1.04, 0.05))
    return strength * bend * (fold ** 3 + 0.4 * fine ** 3)


def stars_field(u: np.ndarray, v: np.ndarray, pitch: float, radius: float) -> np.ndarray:
    """Rows of stars, every other row shifted by half a step."""
    row = np.floor(v / pitch)
    a = (u / pitch + 0.5 * (row % 2)) % 1 - 0.5
    return star(a * pitch, (v / pitch - row - 0.5) * pitch, radius)


# --- Sea Legs ---

SEA, SEA_DEEP, CORAL, DUCK, AQUA = rgb(0x24406F), rgb(0x1A2F57), rgb(0xFF6B2C), rgb(0xFFC91A), rgb(0x46C6D6)


def paint_sea(wear: Atlas, gear: Atlas) -> None:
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


# --- Glitterball ---

SILVER, PINK, TANGERINE, SUN, VIOLET = rgb(0xCFD5E4), rgb(0xF0418F), rgb(0xFF7B2E), rgb(0xFFC72E), rgb(0x7A3FD0)
RAINBOW = (SUN, TANGERINE, PINK, VIOLET)


def sequins(u: np.ndarray, v: np.ndarray, size: float) -> tuple[np.ndarray, np.ndarray]:
    """Overlapping discs in staggered rows. Returns a height and a random tone per disc."""
    row = np.floor(v / (size * 0.62))
    column = np.floor(u / size + 0.5 * (row % 2))
    a = (u / size + 0.5 * (row % 2)) % 1 - 0.5
    b = (v / (size * 0.62)) % 1
    disc = np.sqrt(np.clip(1 - (a * 1.9) ** 2, 0, 1)) * (1 - 0.75 * b)
    tone = np.modf(np.sin(row * 127.1 + column * 311.7) * 43758.5)[0] % 1
    return disc, tone


def paint_disco(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    around = np.where(f.sleeve, f.seam, np.where(f.leg, f.outseam, np.arctan2(f.x, -f.y - 0.02) * 0.14))
    along = np.where(f.sleeve, f.arm, f.z)
    disc, tone = sequins(around, along, 0.0078)
    # Darker than the evening sky behind her, with patches where the discs lie at another angle.
    color = np.broadcast_to(SILVER, p.shape) * (0.50 + 0.40 * tone + 0.22 * (fractal(p, 15, 3, 6) - 0.5))[:, None]
    # Four stripes run over the shoulders, meet in a V on the chest and the back, and fan out down the flares.
    # The one on the back is larger, because the ponytail hangs in front of it.
    chevron = f.z - np.where(f.front, 1.13, 1.112) - 1.05 * f.ax
    stripe = np.where(f.front, 0.0225, 0.032)
    fan = 0.0105 + 0.026 * step(0.50, 0.06, f.z)
    for i, tint in enumerate(RAINBOW):
        shade = tint * (0.78 + 0.36 * tone)[:, None]
        torso = line(chevron - (i - 1.5) * stripe, stripe / 2) * ~f.sleeve * (f.z > 1.03)
        # On the flares each stripe opens like a fan from the knee.
        flare = line(f.outseam - (i - 1.5) * fan * 1.02, fan / 2) * f.leg * step(0.50, 0.46, f.z)
        cuff = line(f.arm - 0.262 - i * 0.0245, 0.0122) * f.sleeve
        color = blend(color, shade, torso + flare + cuff)
    wear.fill(at, color, 0.0009 * disc + creases(p, f, 0.0006), 0.30 + 0.12 * tone, 0.82, extra=0.12)

    at, p, _, c = wear.select('collar')
    u, v, _ = c.T
    border = step(0.0085, 0.0075, v.max() - v)
    color = blend(flat(WHITE, p), PINK, border)
    wear.fill(at, color, 0.0003 * np.sin((u + v) * 3000) + 0.0008 * border, 0.38, extra=0.35)
    at, p, _, c = wear.select('belt')
    wear.fill(at, flat(rgb(0xE7B23A), p, 0.1), 0.0004 * np.abs(np.sin(c[:, 1] * 700)), 0.3, 0.9, extra=0.0)
    paint_buckle(gear)

    # Mirror tiles in rings around the helmet, each tilted a little its own way.
    _, p, _, _ = gear.select('shell')
    q = p - HELMET - [0, 0, 0.012]
    polar = np.arccos(np.clip(q[:, 2] / np.linalg.norm(q, axis=1), -1, 1))
    ring = np.floor(polar / 0.1)
    count = np.maximum(np.round(2 * np.pi * np.sin((ring + 0.5) * 0.1) / 0.105), 5)
    column = (np.arctan2(q[:, 1], q[:, 0]) / (2 * np.pi) + 0.5) * count
    a, b = column % 1 - 0.5, polar / 0.1 % 1 - 0.5
    cell = ring * 53.7 + np.floor(column) * 17.3
    r1, r2, r3 = (np.modf(np.sin(cell * k + k) * 43758.5)[0] % 1 for k in (1.0, 2.3, 3.7))
    grout = np.maximum(np.abs(a), np.abs(b))
    tile = step(0.47, 0.43, grout)
    hue = 0.5 + 0.5 * np.cos(2 * np.pi * (r3[:, None] + np.array([0.0, 0.33, 0.67])))
    color = blend(np.broadcast_to(rgb(0x4A4E60), p.shape), blend(np.broadcast_to(rgb(0xE9EDF6), p.shape), hue, np.full(len(p), 0.16)), tile)
    # A slope across the whole tile is what makes neighbours flash at different moments.
    height = tile * (0.0004 + (a * (r1 - 0.5) + b * (r2 - 0.5)) * 0.0042)
    fill_shell(gear, color, height, 0.09 + 0.4 * (1 - tile), tile)
    paint_helmet_lining(gear, rgb(0x3B3F52))

    paint_gloves(wear, rgb(0xEDEFF5), rgb(0xD9DCE6))
    paint_scrunchie(wear, rgb(0xC22C70), PINK)
    paint_skin(wear, socks=WHITE)
    paint_skate(gear, SkatePaint(leather=rgb(0xE8B94A), crease=rgb(0xA87A22), counter=rgb(0xF2CC66), stay=PINK, thread=rgb(0xFFE7A8), badge=PINK, badge_rim=WHITE, scuff=rgb(0xB88A35),
                                 label=PINK, tongue=WHITE, sole=rgb(0x5A2A6A), welt=WHITE, heel=rgb(0x5A2A6A), lace=WHITE, lace_shade=rgb(0xC9CCD8), wheel=PINK, tread=rgb(0x8A3A60),
                                 stopper=SUN, gloss=0.12, shine=0.75))


def paint_buckle(gear: Atlas) -> None:
    """Gold plates with a raised star."""
    at, p, _, _ = gear.select('clasp')
    waist = p[:, 2] < 1.15
    field = np.where(waist, star(p[:, 0], p[:, 2] - 1.004, 0.0185), star(np.abs(p[:, 0]) - 0.062, p[:, 2] - 1.302, 0.0082))
    raised = edge(field)
    color = blend(flat(rgb(0xD9A53A), p, 0.16, 180), rgb(0xFFE08A), raised)
    gear.fill(at, color, 0.0011 * raised + 0.0001 * fractal(p, 400, 2), 0.24 + 0.14 * fractal(p, 200, 2), 1.0)


# --- Rail Punk ---

LEATHER, LIME, HOT, TARTAN = rgb(0x1D1B22), rgb(0xB4F01E), rgb(0xFF2F7E), rgb(0xB3182B)


def skull(x: np.ndarray, y: np.ndarray, size: float) -> tuple[np.ndarray, np.ndarray]:
    """Signed fields of a cartoon skull and of the holes in it, positive inside. `y` points up."""
    x, y = np.abs(x) / size, y / size
    dome = 0.62 - np.hypot(x / 1.06, (y - 0.18) / 0.98)
    jaw = np.minimum(0.36 - x, np.minimum(y + 0.78, 0.2 - y))
    bone = np.maximum(dome, jaw)
    socket = 0.185 - np.hypot(x - 0.27, (y - 0.10) * 1.1)
    nose = np.minimum(0.10 - x - (y + 0.20) * 0.62, y + 0.27)
    teeth = np.minimum(np.maximum(0.028 - x, 0.024 - np.abs(x - 0.18)), np.minimum(-0.42 - y, y + 0.80))
    return bone * size, np.maximum(np.maximum(socket, nose), teeth) * size


def paint_punk(wear: Atlas, gear: Atlas) -> None:
    def leather(p: np.ndarray, tint: np.ndarray) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
        grain = fractal(p, 520, 2, 3)
        rub = step(0.55, 0.8, fractal(p, 26, 4, 5))
        return blend(flat(tint, p, 0.2, 60), rgb(0x6A6470), 0.35 * rub), 0.0004 * grain, 0.40 + 0.2 * rub

    at, p, n, _ = wear.select('jacket')
    x, z = p[:, 0], p[:, 2]
    color, height, rough = leather(p, LEATHER)
    distance, along = seam_field('vest', p)
    height += 0.0014 * step(0.007, 0.006, distance) - 0.0012 * bell(distance, 0.0012) + 0.0010 * (fractal(p, 48, 3, 2) - 0.5)
    for offset in (0.0045, 0.0095):
        color = blend(color, LIME * 0.9, stitches(distance - offset, along, 0.005, 0.0011))
    # Back patch: a skull with a star for an eye, crossed bones behind it, in a ring.
    back = n[:, 1] > 0.05
    cx, cz = np.where(back, x, 9), z - 1.182
    ring = np.hypot(cx, cz)
    color = blend(color, HOT, edge(0.088 - ring))
    color = blend(color, LEATHER, edge(0.079 - ring))
    for turn in (0.62, -0.62):
        u, v = cx * np.cos(turn) + cz * np.sin(turn), -cx * np.sin(turn) + cz * np.cos(turn)
        bone = np.maximum(0.0075 - np.hypot(np.maximum(np.abs(u) - 0.056, 0), v), 0.0095 - np.hypot(np.abs(u) - 0.060, np.abs(v) - 0.0068))
        color = blend(color, CREAM, edge(bone))
    outline, holes = skull(cx, cz - 0.002, 0.072)
    color = blend(color, LEATHER, edge(outline + 0.0045))
    color = blend(color, CREAM, edge(outline))
    color = blend(color, LEATHER, edge(holes) * edge(outline))
    color = blend(color, HOT, edge(star(cx - 0.0195, cz - 0.0095, 0.0125)))
    height += 0.0007 * edge(0.088 - ring)
    # Badges on the chest.
    front = n[:, 1] < -0.05
    bolt_x, bolt_z = np.where(front, x + 0.062, 9), z - 1.20
    slant = bolt_x + 0.55 * bolt_z
    bolt = np.maximum(np.minimum(0.0085 - np.abs(slant - 0.004), np.minimum(bolt_z + 0.002, 0.026 - bolt_z)), np.minimum(0.0085 - np.abs(slant + 0.006), np.minimum(0.004 - bolt_z, bolt_z + 0.026)))
    color = blend(color, LIME, edge(bolt))
    pin = np.hypot(np.where(front, x - 0.066, 9), z - 1.205)
    color = blend(color, HOT, edge(0.0165 - pin))
    color = blend(color, WHITE, edge(star(np.where(front, x - 0.066, 9), z - 1.205, 0.0115)))
    wear.fill(at, color, height, rough, extra=0.05)

    for coat in ('rib', 'collar'):
        at, p, _, c = wear.select(coat)
        color, height, rough = leather(p, LEATHER * 1.1)
        color = blend(color, LIME * 0.9, stitches(np.abs(c[:, 1] - 0.0045), c[:, 0], 0.005, 0.001))
        wear.fill(at, color, height, rough, extra=0.05)
    paint_zip(wear, rgb(0xD5D8DE), LEATHER, LIME)

    # Tartan, woven: every stripe is mixed half and half with whatever crosses it.
    at, p, n, _ = wear.select('denim')
    f = Figure(p, n)
    u = np.where(f.leg, f.outseam, np.arctan2(f.x, -f.y - 0.02) * 0.145)
    color = tartan(u, f.z, p)
    distance, along = seam_field('shorts', p)
    height = 0.0002 * np.sin((u + f.z) * 4200) + 0.0011 * step(0.0062, 0.0052, distance) - 0.001 * bell(distance, 0.0009) + 0.0012 * fractal(p, 34, 3, 11)
    for offset in (0.0022, 0.0049):
        color = blend(color, CREAM, stitches(distance - offset, along, 0.004, 0.0008))
    wear.fill(at, color, height, 0.85, extra=0.7)
    paint_denim_trim(wear, tartan)

    # One leg striped, the other torn.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    hoops = blend(flat(LEATHER, p, 0.1), HOT, edge(np.abs((f.z % 0.05) - 0.025) - 0.0125))
    tears = np.zeros(len(p))
    for angle, z, wide, tall in ((1.5, 0.655, 0.030, 0.020), (2.3, 0.615, 0.022, 0.013), (0.6, 0.685, 0.020, 0.012), (-1.7, 0.625, 0.034, 0.017), (-2.6, 0.675, 0.022, 0.014),
                                 (-1.2, 0.30, 0.026, 0.016), (1.4, 0.335, 0.028, 0.014), (2.7, 0.29, 0.02, 0.013), (-2.2, 0.375, 0.02, 0.011)):
        gap = np.abs(np.angle(np.exp(1j * (f.turn - angle)))) * 0.062
        tears = np.maximum(tears, edge(1 - np.hypot(gap / wide, (f.z - z) / tall) + 0.28 * (noise(p, 260, 6) - 0.5), 0.05))
    ladder = tears * line((f.z * 260) % 1 - 0.5, 0.13, 0.05)
    torn = blend(flat(LEATHER, p, 0.1), SKIN, tears * (1 - ladder))
    color = np.where((f.x > 0)[:, None], hoops, torn)
    mesh = np.abs(np.sin(f.turn * 90)) * np.abs(np.sin(f.z * 1500))
    wear.fill(at, color, 0.0003 * mesh - 0.0005 * tears * (f.x < 0), 0.82, extra=0.5)

    at, p, _, _ = gear.select('stud')
    gear.fill(at, flat(rgb(0xD9DDE6), p, 0.1, 200), 0.0001 * fractal(p, 300, 2), 0.2 + 0.1 * fractal(p, 150, 2), 1.0)
    at, p, _, c = gear.select('crest')
    strip = c[:, 1] > 0.2
    lift = np.clip(c[:, 1] / 0.085, 0, 1)
    bristle = noise(np.stack([c[:, 0] * 900, c[:, 1] * 30, np.zeros(len(p))], 1), 1.0, 3)
    color = blend(flat(rgb(0x8A0E48), p, 0.1), rgb(0xFF2A86), step(0.0, 0.45, lift))
    color = blend(color, rgb(0xFFC13A), step(0.55, 1.0, lift)) * (0.72 + 0.5 * bristle)[:, None]
    color = np.where(strip[:, None], flat(LEATHER, p, 0.2), color)
    gear.fill(at, color, 0.0008 * bristle, 0.72)

    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    color, height, rough = leather(p, rgb(0x232028))
    side = np.where(np.abs(x) > 0.05, 1, 0)
    rays = star((y + 0.036) * np.sign(x), z - 1.562, 0.038)
    color = blend(color, HOT, edge(np.where(side, rays, -1) + 0.0045))
    color = blend(color, LEATHER, edge(np.where(side, rays, -1)))
    color = blend(color, HOT, edge(np.where(side, rays, -1) - 0.0045))
    scratch = step(0.86, 0.96, noise(p * [240, 240, 28], 1.0, 5)) * step(0.45, 0.7, fractal(p, 22, 2, 8))
    color = blend(color, rgb(0x8E8A98), 0.6 * scratch)
    fill_shell(gear, color, -0.0002 * scratch, 0.34 + 0.25 * scratch)
    paint_helmet_lining(gear, LIME * 0.85)

    paint_sock(wear, HOT * 0.92, ((0.372, 0.396, LEATHER), (0.336, 0.360, LEATHER)))
    paint_knee_sleeves(wear, LEATHER, LIME)
    paint_caps(gear, rgb(0x2A2730), rgb(0x2A2730), LIME)
    paint_straps(wear, LEATHER, LIME)
    paint_gloves(wear, LEATHER, rgb(0x3A3540))
    paint_scrunchie(wear, rgb(0xB01850), HOT)
    paint_skin(wear, top=HOT * 0.92)
    paint_skate(gear, SkatePaint(leather=rgb(0x25222B), crease=rgb(0x5A5563), counter=rgb(0x322E3A), stay=HOT, thread=LIME, badge=LIME, badge_rim=LEATHER, scuff=rgb(0x7A7484),
                                 label=HOT, tongue=rgb(0x2D2934), sole=rgb(0xE9E4D8), welt=LIME, heel=LEATHER, lace=LIME, lace_shade=rgb(0x7DB010), wheel=rgb(0x9BE01A), tread=rgb(0x5C7A22),
                                 ring=LEATHER, stopper=HOT, gloss=0.08))


def tartan(u: np.ndarray, v: np.ndarray, p: np.ndarray) -> np.ndarray:
    sett = 0.062

    def thread(t: np.ndarray) -> np.ndarray:
        t = (t / sett) % 1
        color = np.broadcast_to(TARTAN, (len(t), 3))
        color = blend(color, rgb(0x15131A), edge(0.15 - np.abs(t - 0.28), 0.012))
        color = blend(color, rgb(0x15131A), edge(0.05 - np.abs(t - 0.55), 0.012))
        color = blend(color, rgb(0xF2C230), edge(0.018 - np.abs(t - 0.78), 0.008))
        return blend(color, CREAM, edge(0.014 - np.abs(t - 0.93), 0.008))

    weave = step(-0.2, 0.2, np.sin((u + v) * 2 * np.pi / 0.0022))
    return blend(thread(u), thread(v), 0.35 + 0.3 * weave) * (0.92 + 0.14 * noise(p, 600, 2))[:, None]


# --- Daredevil ---

ROYAL, SCARLET, BONE = rgb(0x1E3FA6), rgb(0xD0202E), rgb(0xF5F0E4)


def paint_stunt(wear: Atlas, gear: Atlas) -> None:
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


# --- Afterglow ---

NIGHT, INDIGO, CYAN, ICE = rgb(0x20243E), rgb(0x363E69), rgb(0x20E6F5), rgb(0xBFE9FF)
AMBER, ROSE, ORCHID = rgb(0xFF982C), rgb(0xFF3D8E), rgb(0xB85CFF)


def last_light(z: np.ndarray) -> np.ndarray:
    """The colours after sunset, from the horizon at her skates to the night at her shoulders."""
    low = blend(np.broadcast_to(AMBER, (len(z), 3)), ROSE, step(0.30, 0.82, z))
    return blend(low, ORCHID, step(0.98, 1.34, z))


def paint_neon(wear: Atlas, gear: Atlas) -> None:
    at, p, n, _ = wear.select('suit')
    f = Figure(p, n)
    torso = ~f.sleeve & (f.z > 0.99)
    back = ~f.sleeve & ~f.front
    # Two lines run down the body and turn out to the hips, further apart on the back to leave room for the arrows.
    lane = np.where(f.front, 0.052, 0.064)
    outward = (0.169 - lane) / 0.13
    # Darker panels with a hexagon weave between plain ones. On the body the panel fills the shape between the lines and tapers toward the crotch.
    a, b = p[:, 0] + p[:, 1], p[:, 2]
    hexes = np.abs(np.sin(a * 420)) * np.abs(np.sin((a * 0.5 + b * 0.866) * 420)) * np.abs(np.sin((a * 0.5 - b * 0.866) * 420))
    middle = (f.ax < lane + outward * np.maximum(1.03 - f.z, 0)) & (f.z - 0.80 > 0.55 * np.maximum(f.ax - 0.015, 0))
    panel = np.where(f.sleeve, np.abs(f.seam) < 0.026, middle | ((np.abs(f.outseam) < 0.034) & (f.z < 0.93)))
    color = blend(flat(NIGHT, p, 0.12), flat(INDIGO, p, 0.12), panel * 0.9)
    height = 0.0006 * hexes * panel + creases(p, f, 0.0012) + 0.0008 * panel

    def glowing(distance: np.ndarray, half: float, where: np.ndarray) -> np.ndarray:
        return line(np.where(where, distance, 1), half, 0.0012)

    yoke = f.z - 1.262 + 0.55 * f.ax
    arrows = (f.z + 0.62 * f.ax - 1.040) % 0.046 - 0.023
    warm = np.maximum.reduce([
        glowing(f.seam, 0.0052, f.sleeve & (f.arm > 0.03)),
        glowing(yoke, 0.0055, torso & (f.ax > lane)),
        glowing(f.ax - lane, 0.0052, torso & (yoke < 0) & (f.z > 1.03)),
        glowing(f.ax - lane - (1.03 - f.z) * outward, 0.0052, ~f.sleeve & (f.z <= 1.03) & (f.z > 0.90) & (f.ax < 0.17)),
        glowing(f.outseam, 0.0064, ~f.sleeve & (f.z < 0.905)),
        glowing(arrows, 0.0070, back & (f.ax < 0.050) & (f.z + 0.62 * f.ax > 1.040) & (f.z + 0.62 * f.ax < 1.270)),
    ])
    # A ring with a star on the chest, and bands around arms and legs.
    emblem_x, emblem_z = np.where(torso & f.front, f.x, 9), f.z - 1.165
    ring = line(np.hypot(emblem_x, emblem_z) - 0.036, 0.0026, 0.0010)
    warm = np.maximum(warm, edge(star(emblem_x, emblem_z, 0.024)))
    cool = np.maximum.reduce([
        glowing(f.arm - 0.118, 0.0040, f.sleeve), glowing(f.arm - 0.262, 0.0040, f.sleeve), glowing(f.z - 0.690, 0.0044, f.leg), glowing(f.z - 0.360, 0.0044, f.leg), ring,
    ])
    light = np.maximum(warm, cool)
    color = blend(color, last_light(f.z), warm)
    color = blend(color, CYAN, cool)
    wear.fill(at, color, height + 0.0006 * light, 0.46 - 0.12 * panel, extra=0.18, light=light)

    at, p, _, c = wear.select('collar')
    top = c[:, 1] / c[:, 1].max()
    lit = line(top - 0.52, 0.05, 0.012)
    wear.fill(at, blend(flat(NIGHT, p, 0.1), CYAN, lit), 0.0003 * np.abs(np.sin(c[:, 0] * 800)), 0.5, extra=0.2, light=lit)

    at, p, _, c = gear.select('headset')
    band = c[:, 1] > 0.09
    q = np.hypot(p[:, 1] + 0.016, p[:, 2] - 1.514)
    outer = np.abs(p[:, 0]) > 0.128
    ring = line(np.where(outer & ~band, q, 1) - 0.0315, 0.0036, 0.0008)
    hub = edge(star(np.where(outer & ~band, p[:, 1] + 0.016, 9), p[:, 2] - 1.514, 0.0145))
    arc = line(np.where(band, np.abs(p[:, 1] + 0.026), 1), 0.0030, 0.0008) * (np.abs(p[:, 0]) < 0.12)
    lit = np.maximum.reduce([ring, hub, arc])
    color = blend(flat(NIGHT, p, 0.06), CYAN, np.maximum(ring, arc))
    color = blend(color, ROSE, hub)
    gear.fill(at, color, 0.0002 * fractal(p, 300, 2), 0.28 + 0.1 * fractal(p, 90, 2), light=lit)

    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    angle = np.arctan2(y - HELMET[1], x)
    rim = line(z - 1.547 + 0.032 * np.cos(angle) ** 2 + 0.010 * np.sin(angle), 0.0036)
    stripes = line(np.abs(x) - 0.026, 0.0028) * (z > 1.565)
    chevrons = line(np.where((np.abs(x) < 0.022) & (y > 0.02), (z + np.abs(x) * 0.9) % 0.022 - 0.011, 1), 0.0032)
    warm = np.maximum(stripes, chevrons)
    color = blend(flat(rgb(0x1A1E36), p, 0.06), CYAN, rim)
    color = blend(color, blend(np.broadcast_to(AMBER, p.shape), ROSE, step(1.50, 1.64, z)), warm)
    fill_shell(gear, color, 0.0, 0.10 + 0.05 * fractal(p, 40, 2), light=np.maximum(rim, warm))
    paint_helmet_lining(gear, NIGHT)

    paint_knee_sleeves(wear, NIGHT, ROSE)
    paint_caps(gear, rgb(0x2C3356), rgb(0x2C3356), AMBER, lit=True)
    paint_straps(wear, NIGHT, ROSE)
    paint_gloves(wear, rgb(0x2C3356), INDIGO)
    paint_scrunchie(wear, rgb(0x0E8A98), CYAN)
    paint_skin(wear, socks=NIGHT)
    paint_skate(gear, SkatePaint(leather=rgb(0x232743), crease=rgb(0x454D78), counter=rgb(0x2E3558), stay=ROSE, thread=AMBER, badge=AMBER, badge_rim=NIGHT, scuff=rgb(0x4F5780), label=ROSE,
                                 tongue=rgb(0x2E3558), sole=NIGHT, welt=AMBER, heel=NIGHT, lace=ROSE, lace_shade=rgb(0xB02A66), metal=rgb(0x9AA2BC), wheel=rgb(0xFFD9A6), tread=rgb(0xB98A5A), ring=ROSE,
                                 hub=ICE, stopper=ROSE, gloss=0.12), lit_welt=True)


# --- Extra Life ---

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


def hoops(p: np.ndarray) -> np.ndarray:
    """Metres down a sleeve. Both halves of the arm share the turn at the elbow, so stripes go around it without a step."""
    q = np.stack([np.abs(p[:, 0]), p[:, 1], p[:, 2]], 1)
    upper = (ELBOW - SHOULDER) / np.linalg.norm(ELBOW - SHOULDER)
    lower = (WRIST - ELBOW) / np.linalg.norm(WRIST - ELBOW)
    past = step(-0.045, 0.045, (q - ELBOW) @ (upper + lower) / 2)
    return np.linalg.norm(ELBOW - SHOULDER) + (q - ELBOW) @ upper * (1 - past) + (q - ELBOW) @ lower * past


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


def paint_egirl(wear: Atlas, gear: Atlas) -> None:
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

    # Sleeves and socks in hoops. The shorts match the skirt, so that a raised thigh beside the belt still looks like part of it.
    at, p, n, _ = wear.select('tights')
    f = Figure(p, n)
    knit = np.abs(np.sin(np.where(f.sleeve, f.seam, f.outseam) * 900))
    hoop = np.where(f.sleeve, (hoops(p) % 0.040) - 0.020, ((f.z - 0.004) % 0.056) - 0.028)
    shorts = ~f.sleeve & (f.z > 0.70)
    white = edge(np.abs(hoop) - np.where(f.sleeve, 0.010, 0.014)) * ~shorts
    color = np.where(shorts[:, None], flat(GRAPE * 0.62, p, 0.1), blend(flat(COAL, p, 0.1), flat(MILK, p, 0.06), white)) * (0.92 + 0.08 * knit)[:, None]
    wear.fill(at, color, 0.0004 * knit, 0.86, extra=0.8)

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


DESIGNS = {'sea': paint_sea, 'disco': paint_disco, 'punk': paint_punk, 'stunt': paint_stunt, 'neon': paint_neon, 'egirl': paint_egirl}
