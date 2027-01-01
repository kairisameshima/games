import numpy as np

from atlas import (
    AMBER, CREAM, CRIMSON, DEEP_TEAL, ELBOW, GOLD, NAVY, PALE_DENIM, RED, SHOULDER, TEAL, THREAD, WHITE, Atlas, bell, blend, fractal, noise, rgb, seam_field, star, step,
    stitches,
)
from designs import capsule, edge, hoops, line, rim_line
from recipes import (
    SkatePaint, denim, fill_shell, foot_space, paint_caps, paint_denim_trim, paint_gloves, paint_helmet_lining, paint_knee_sleeves, paint_scrunchie, paint_skate, paint_skin,
    paint_sock, paint_straps, paint_zip,
)

SUN, CORAL, BERRY = rgb(0xFFCE41), rgb(0xFF5C3D), rgb(0xCA1857)
BRASS = rgb(0xFFD178)


def racing_letters(x: np.ndarray, z: np.ndarray) -> np.ndarray:
    """A pair of forward-leaning varsity Rs. Distances in metres at chest size."""
    u = x - 0.23 * z
    u -= np.where(u > 0, 0.016, -0.016)
    stem = np.minimum(0.0048 - np.abs(u + 0.009), 0.021 - np.abs(z))
    bowl = np.hypot(np.maximum(u - 0.001, 0), z - 0.0085)
    loop = np.minimum(0.0036 - np.abs(bowl - 0.0089), u + 0.006)
    leg = np.minimum(0.0057 - np.abs(u + 0.58 * z + 0.002), 0.010 - np.abs(z + 0.011))
    return np.maximum(np.maximum(stem, loop), leg)


def sunset(color: np.ndarray, x: np.ndarray, z: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Winged sun low on the back, clear of the ponytail when she leans into a turn."""
    ax = np.abs(x)
    wing = np.full_like(x, -1)
    for i, reach in enumerate((0.112, 0.107, 0.098)):
        field = capsule(ax, z, np.array([0.035, 0.014 - i * 0.021]), np.array([reach, 0.066 - i * 0.038]), 0.015, 0.0025)
        wing = np.maximum(wing, field)
    radius = np.hypot(x, z)
    patch = np.maximum(0.071 - radius, wing + 0.004)
    color = blend(color, NAVY, edge(patch))
    color = blend(color, CREAM, edge(wing))
    color = blend(color, RED, edge(wing - 0.005) * edge(z - 0.42 * ax + 0.049))
    color = blend(color, NAVY, edge(0.071 - radius))
    color = blend(color, CREAM, edge(0.065 - radius))
    sky = blend(BERRY, CORAL, step(-0.01, 0.025, z))
    sky = blend(sky, SUN, step(0.018, 0.061, z))
    horizon = z + 0.015 - 0.007 * np.sin(x * 75)
    sky = blend(sky, CREAM, line((z + 0.002) % 0.012 - 0.006, 0.0015) * edge(0.023 - z))
    sky = blend(sky, NAVY, edge(-horizon))
    sky = blend(sky, TEAL, line(horizon + 0.011, 0.0045))
    sky = blend(sky, CREAM, line(horizon + 0.023, 0.002))
    color = blend(color, sky, edge(0.059 - radius))
    mark = star(x, z - 0.013, 0.034)
    color = blend(color, NAVY, edge(mark + 0.004))
    color = blend(color, WHITE, edge(mark))
    return color, patch


def paint_jacket(atlas: Atlas) -> None:
    at, p, _, c = atlas.select('jacket')
    x, y, z = p.T
    ax = np.abs(x)
    # Measured on the cut, because the loose sleeve lies against the side of the jacket.
    armhole = c[:, 0]
    sleeve = armhole > 0
    arm = hoops(p)
    front = (y < -0.020) & ~sleeve
    shade = np.where(sleeve, step(0.08, 0.38, arm), step(1.21, 1.01, z))
    color = blend(GOLD, AMBER, 0.85 * shade)
    color = blend(color, SUN, 0.60 * step(1.18, 1.34, z))
    # The yoke rises at the shoulders and turns into a racing band around the arm.
    yoke = z - 1.191 - 0.38 * ax
    band = np.where(sleeve, 0.076 - arm, yoke)
    stripe = sleeve | front
    color = blend(color, NAVY, line(band + 0.007, 0.054) * stripe)
    color = blend(color, RED, line(band + 0.007, 0.050) * stripe)
    color = blend(color, CREAM, line(band, 0.033) * stripe)
    color = blend(color, CORAL, line(band + 0.048, 0.004) * stripe)
    color = blend(color, TEAL, line(band + 0.070, 0.003) * stripe)
    arm_seam = line(armhole, 0.0025)
    color = blend(color, NAVY, arm_seam)
    height = 0.0006 * arm_seam + 0.00045 * line(np.abs(band) - 0.033, 0.0018) * stripe

    # Wrap whole checks around the arm rather than projecting squares onto its curved sides.
    flag = sleeve & (np.abs(band) < 0.019)
    axis = ELBOW - SHOULDER
    side = np.cross(axis, [0, 1, 0])
    side /= np.linalg.norm(side)
    offset = np.stack([ax[flag], y[flag], z[flag]], 1) - SHOULDER
    angle = np.arctan2(offset[:, 1], offset @ side)
    check = np.cos(12 * angle) * np.sin(band[flag] * np.pi / 0.018)
    color[flag] = blend(color[flag], NAVY, edge(check, 0.09) * line(band[flag], 0.018))
    badge = front & (x > 0.015) & (x < 0.112) & (z > 1.176) & (z < 1.260)
    letters = racing_letters(x[badge] - 0.062, z[badge] - 1.215)
    ink = edge(letters + 0.0023)
    color[badge] = blend(blend(color[badge], NAVY, ink), RED, edge(letters))
    height[badge] += 0.001 * ink
    patch = front & (x < -0.020) & (x > -0.117) & (z > 1.17) & (z < 1.26)
    crest = star(x[patch] + 0.065, z[patch] - 1.216, 0.028)
    color[patch] = blend(blend(color[patch], NAVY, edge(crest + 0.004)), RED, edge(crest))
    height[patch] += 0.001 * edge(crest + 0.004)
    back = (y > 0) & ~sleeve & (z < 1.205) & (z > 1.024)
    color[back], emblem = sunset(color[back], x[back], z[back] - 1.105)
    height[back] += edge(emblem) * (0.001 + 0.00018 * np.sin((x[back] + z[back]) * 2900))
    color *= (0.95 + 0.1 * fractal(p, 14, 3))[:, None]
    distance, along = seam_field('jacket', p)
    height -= 0.0011 * bell(distance, 0.0013)
    height += 0.0011 * (fractal(p, 95, 2, 5) - 0.5) * bell(distance, 0.013)
    for offset in (0.0048, 0.0082):
        thread = stitches(distance - offset, along)
        color = blend(color, GOLD * 0.8, 0.75 * thread)
        height += thread * 0.00025 - 0.00022 * bell(distance - offset, 0.0014)
    # Slanted welt pockets.
    slit = capsule(ax, z, np.array([0.064, 1.115]), np.array([0.105, 1.046]), 0.008, 0.008)
    gap = np.where(front, 0.008 - slit, 1)
    height += 0.0012 * edge(slit) * front - 0.0022 * bell(gap, 0.0018)
    color = blend(color, RED, edge(0.008 - gap))
    color = blend(color, NAVY, edge(0.003 - gap))
    color = blend(color, CREAM, stitches(gap - 0.0062, z))
    # Creases gather where the arm bends and above the waistband.
    bend = bell(arm - 0.2, 0.05) * sleeve + 0.6 * bell(z - 1.03, 0.025) * ~sleeve
    crease = 1 - np.abs(noise(p * [1, 1, 1.9], 38, 9) * 2 - 1)
    height += 0.0011 * bend * crease ** 2 + 0.0004 * (fractal(p, 48, 2, 2) - 0.5)
    atlas.fill(at, color, height, 0.46 + 0.12 * (fractal(p, 30, 3, 4) - 0.5) + 0.12 * bell(distance, 0.004), extra=0.4)


def paint_ribs(atlas: Atlas) -> None:
    at, p, _, c = atlas.select('rib')
    u, v, around = c.T
    knit = np.abs(np.sin(np.pi * u / (around / np.round(around / 0.0052))))
    center = np.where(around > 0.55, 0.044, np.where(around > 0.3, 0.033, 0.024))
    stripe = np.abs(v - center)
    color = blend(RED, CRIMSON, 0.4 * (1 - knit))
    color = blend(color, NAVY, edge(0.013 - stripe))
    color = blend(color, CREAM, edge(0.010 - stripe))
    color = blend(color, RED, edge(0.004 - stripe))
    color *= (0.84 + 0.16 * knit)[:, None]
    row = np.abs(np.sin(np.pi * v / 0.0024))
    color *= (0.93 + 0.12 * fractal(p, 260, 2))[:, None]
    atlas.fill(at, color, 0.0013 * knit ** 0.8 + 0.00018 * row, 0.86, extra=0.7)


def paint_denim(atlas: Atlas) -> None:
    at, p, n, _ = atlas.select('denim')
    x, y, z = p.T
    side = np.abs(np.abs(x) - 0.082)
    fade = 0.5 * bell(side, 0.05) * bell(z - 0.79, 0.09) * (n[:, 1] < 0) + 0.55 * bell(side, 0.055) * bell(z - 0.885, 0.06) * (n[:, 1] > 0)
    whisker = np.sin((z + np.abs(x) * 0.55) * 260 + 2.5 * noise(p, 30)) * 0.5 + 0.5
    fade += 0.22 * whisker ** 3 * bell(z - 0.87, 0.045) * bell(np.abs(x) - 0.095, 0.05) * (n[:, 1] < 0.2)
    fade += 0.3 * (fractal(p, 22, 4, 7) - 0.45)
    color, height = denim(p, np.clip(fade, 0, 0.9))
    # Inset front pockets, with a copper tack at the turn of each opening.
    ax = np.abs(x)
    mouth = z - 0.908 - 10 * np.maximum(0.15 - ax, 0) ** 2
    front = (y < -0.035) & (ax > 0.05)
    color = blend(color, NAVY, 0.65 * edge(mouth) * front)
    height -= front * 0.002 * bell(mouth, 0.002)
    for offset in (0.003, 0.007):
        thread = stitches(mouth + offset, ax - z, 0.0038) * front
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    rivet = np.hypot(ax - 0.088, z - 0.936)
    color = blend(color, AMBER, edge(0.005 - rivet) * front)
    color = blend(color, BRASS, edge(0.0035 - rivet) * front)
    height += front * 0.0016 * bell(rivet, 0.0035)
    tape = np.where(ax > 0.128, y + 0.022, 1)
    color = blend(color, NAVY, line(tape, 0.014))
    color = blend(color, CREAM, line(tape, 0.009))
    color = blend(color, RED, line(tape, 0.005))
    distance, along = seam_field('shorts', p)
    height += 0.0011 * step(0.0062, 0.0052, distance) - 0.001 * bell(distance, 0.0009)
    rub = step(0.0085, 0.004, distance) * noise(p, 420, 2)
    color = blend(color, PALE_DENIM, 0.5 * rub)
    # Four seams meet at the inseam, where the cut follows the mesh in a zigzag. Leave the thread out there.
    clear = step(0.052, 0.078, np.linalg.norm(p - [0, -0.02, 0.785], axis=1))
    for offset in (0.0022, 0.0049):
        thread = stitches(distance - offset, along, 0.0036, 0.00075) * clear
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    # Centre seam and fly topstitching.
    for offset in (0.0022, 0.0049):
        thread = stitches(np.abs(x) - offset, z, 0.0036, 0.00075) * (z > 0.8) * clear
        color = blend(color, THREAD, thread)
        height += 0.0004 * thread
    height -= 0.0012 * bell(x, 0.0009) * (z > 0.8)
    height += 0.0012 * fractal(p, 34, 3, 11)
    atlas.fill(at, color, height, 0.82 - 0.06 * fade, extra=0.75)

    paint_denim_trim(atlas)
    at, _, _, c = atlas.select('denim_trim')
    u, v, around = c.T
    pocket = around < 0.2
    mark = star(u - around / 2, 0.034 - v, 0.016)
    color = blend(atlas.color[at], THREAD, edge(mark) * pocket)
    color = blend(color, WHITE, edge(mark - 0.003) * pocket)
    selvedge = line(v - 0.013, 0.0045) * ~pocket
    color = blend(color, CREAM, selvedge)
    atlas.color[at] = blend(color, RED, line(v - 0.013, 0.0019) * ~pocket)
    atlas.height[at] += 0.0006 * edge(mark) * pocket + 0.0003 * selvedge


def paint_helmet(gear: Atlas) -> None:
    _, p, _, _ = gear.select('shell')
    x, y, z = p.T
    ax = np.abs(x)
    rim = z - rim_line(p)
    color = blend(CRIMSON, RED, step(0.005, 0.069, rim))
    color = blend(color, CORAL, 0.45 * step(1.58, 1.67, z))
    color = blend(color, CREAM, line(x, 0.019))
    color = blend(color, GOLD, line(ax - 0.026, 0.0032))
    color = blend(color, NAVY, line(rim - 0.008, 0.003))
    color = blend(color, SUN, line(rim - 0.012, 0.0015))
    # The monogram fits below the front air intake.
    front = (y < -0.125) & (z < 1.61)
    plate = np.hypot(x[front] * 0.72, z[front] - 1.585)
    badge = blend(color[front], NAVY, edge(0.021 - plate))
    badge = blend(badge, BRASS, line(plate - 0.018, 0.0013))
    letters = racing_letters(x[front] * 1.87, (z[front] - 1.585) * 1.96)
    color[front] = blend(badge, CREAM, edge(letters, 0.001))
    sweep = capsule(y, z, np.array([-0.050, 1.535]), np.array([0.079, 1.572]), 0.014, 0.001)
    side = ax > 0.057
    color = blend(color, GOLD, edge(sweep + 0.004) * side)
    color = blend(color, CREAM, edge(sweep) * side)
    scratch = step(0.9, 0.97, noise(p * [260, 260, 30], 1.0, 5)) * step(0.55, 0.75, fractal(p, 22, 2, 8))
    color = blend(color, WHITE, 0.25 * scratch)
    fill_shell(gear, color, -0.0001 * scratch, 0.16 + 0.35 * scratch + 0.05 * fractal(p, 40, 2))

    at, p, n, _ = gear.select('peak')
    # The fan crosses the stripe at three different heights.
    stripe = p[:, 2] - 0.47 * p[:, 1] - 1.553
    color = blend(CORAL, SUN, edge(stripe + 0.012))
    color = blend(color, CREAM, edge(stripe - 0.003))
    color = blend(color, BRASS, step(0.65, 0.12, np.abs(n[:, 0])))
    gear.fill(at, color, 0.0, 0.21, 0.19)
    at, p, _, _ = gear.select('brass')
    _, y, z = p.T
    u, v = y - (y.min() + y.max()) / 2, z - (z.min() + z.max()) / 2
    r = np.hypot(u, v)
    color = blend(NAVY, BRASS, line(r - 0.026, 0.0026))
    mark = edge(star(u, v, 0.019))
    color = blend(color, SUN, mark)
    gear.fill(at, color, 0.0008 * mark, 0.22, 0.55 * line(r - 0.026, 0.003))
    at, _, _, _ = gear.select('clasp')
    gear.fill(at, BRASS, 0.0, 0.22, 0.52)


def paint_quads(gear: Atlas) -> None:
    paint_skate(gear, SkatePaint(counter=GOLD, stay=NAVY, tongue=CREAM, label=TEAL, heel=NAVY, welt=BRASS, metal=BRASS,
                                 wheel=RED, tread=BERRY, ring=SUN, hub=TEAL, stopper=TEAL, gloss=0.06))
    at, p, _, c = gear.select('leather')
    x, y, z = foot_space(p).T
    # A tapered speed stripe from the toe box to the ankle badge.
    side = (c[:, 2] > 0.06) & (np.abs(x) > 0.013)
    field = capsule(y, z, np.array([-0.143, 0.015]), np.array([0.012, 0.118]), 0.002, 0.025)
    color = blend(gear.color[at], NAVY, edge(field + 0.003) * side)
    color = blend(color, RED, edge(field) * side)
    color = blend(color, GOLD, edge(field - 0.007) * side)
    radius = np.hypot(y - 0.012, z - 0.118)
    color = blend(color, NAVY, edge(0.026 - radius) * side)
    color = blend(color, CREAM, edge(star(y - 0.012, z - 0.118, 0.019)) * side)
    cuff = z - 0.008 * (y / 0.060) ** 2
    color = blend(color, RED, edge(cuff - 0.162))
    color = blend(color, CREAM, line(cuff - 0.171, 0.002))
    gear.color[at] = blend(color, GOLD, edge(cuff - 0.180))
    gear.height[at] += 0.0007 * edge(field + 0.003) * side + 0.0006 * line(cuff - 0.161, 0.002)


def paint_pads(gear: Atlas) -> None:
    paint_caps(gear, plate=DEEP_TEAL)
    at, _, _, c = gear.select('cap')
    u, v, around = c.T
    u, v = u - around / 2, v.max() / 2 - v
    radius = np.hypot(u, v)
    field = np.minimum(radius - 0.024, 0.031 - radius)
    color = blend(gear.color[at], CREAM, line(v, 0.005))
    color = blend(color, NAVY, edge(0.027 - radius))
    color = blend(color, SUN, line(radius - 0.027, 0.0024))
    gear.color[at] = blend(color, CREAM, edge(star(u, v, 0.019)))
    gear.height[at] += 0.0005 * edge(field)


def paint(wear: Atlas, gear: Atlas) -> None:
    paint_jacket(wear)
    paint_ribs(wear)
    paint_zip(wear, metal=BRASS)
    paint_denim(wear)
    paint_sock(wear, stripes=((0.370, 0.394, RED), (0.350, 0.362, GOLD), (0.328, 0.342, TEAL)))
    paint_knee_sleeves(wear)
    paint_pads(gear)
    paint_straps(wear)
    paint_gloves(wear, back=NAVY)
    paint_scrunchie(wear)
    paint_skin(wear)
    paint_helmet(gear)
    paint_helmet_lining(gear)
    paint_quads(gear)
