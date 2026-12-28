import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import outfits
import parts
import rig
import trims
from sew import settle_waist

UP = np.array([0, 0, 1.0])
# How much the tank is squeezed front-to-back, so it stays flat enough for the ponytail.
TANK_FLATTEN = 0.36

# Corselet geometry: a parametric brass surface built fresh each time, not cut from cloth, so it never
# copies the suit's folds. NECK_RING is the standing collar at the top; RIM is one smooth closed curve
# over the ends of the shoulders, down to a round bib in front, down to the shoulder blades behind.
NECK_RING_CENTRE = np.array([0, -0.012, 1.322])
NECK_RING_RADIUS = 0.066
NECK_RING_TILT = np.radians(14)
CORSELET_COLUMNS = 80
CORSELET_ROWS = 18
CORSELET_BOLTS = 14

# Where the vent cutouts of the shared cycling helmet sit, so brass plates can close them from outside.
VENT_SLOTS = [(-90, 0.42, 0.017, 0.030, 0), (-52, 0.46, 0.0135, 0.029, 14), (-128, 0.46, 0.0135, 0.029, -14),
              (-8, 0.5, 0.0125, 0.027, 8), (188, 0.5, 0.0125, 0.027, -8), (38, 0.48, 0.0125, 0.03, -10), (142, 0.48, 0.0125, 0.03, 10),
              (90, 0.44, 0.015, 0.032, 0), (90, 0.76, 0.012, 0.024, 0), (58, 0.77, 0.0105, 0.022, 10), (122, 0.77, 0.0105, 0.022, -10)]
FRONT_WINDOW_RADIUS = 0.065
SIDE_WINDOW_RADIUS = 0.045


def canvas_suit() -> bpy.types.Object:
    """Loose, heavy canvas suit: wide legs and sleeves with room to fold, cut well clear of the skin."""
    return tailor.fitted('divesuit', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.030,
                         opening=lambda co: tailor.sleeve_end(co, 0.99), hips=0.046, legs=0.040, slack=0.034, bending=6.5, frames=32)


def suit_collar(suit: bpy.types.Object) -> bpy.types.Object:
    return trims.stand_collar(tailor.neckline(suit), 'collar', [(a * 1.1, b * 1.05) for a, b in trims.COLLAR])


def ankle_strap(suit: bpy.types.Object) -> list[bpy.types.Object]:
    """Leather strap and buckle gathering the loose leg tight above the left boot."""
    skin = parts.surface_tree(suit, bpy.data.objects['body'])
    ankle = np.array(rig.joints()['footL'][1])
    centre = ankle * np.array([1, 1, 0]) + np.array([0, 0, tailor.BOOT_TOP + 0.034])
    ring = trims.around(skin, centre, np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), 48, 0.07)
    strap = parts.band('ankleStrapL', 'strap', ring, UP,
                       [(-0.002, -0.015), (0.0036, -0.0138), (0.0048, -0.006), (0.0048, 0.006), (0.0036, 0.0138), (-0.002, 0.015)])
    angle = -0.3
    direction = np.array([np.cos(angle), np.sin(angle), 0])
    hit, _, _, _ = skin.ray_cast(Vector(centre), Vector(direction), 0.2)
    radius = np.linalg.norm(np.array(hit) - centre) + 0.008
    arc = np.array([centre + np.array([np.cos(b), np.sin(b), 0]) * radius for b in np.linspace(angle - 0.26, angle + 0.26, 7)])
    buckle = parts.tube('ankleBuckleL', 'buckle', arc, 0.0105, 0.0026, np.array([p - centre for p in arc]), 12, power=0.55)
    return [strap, buckle]


def corselet_rim_point(azimuth: np.ndarray) -> np.ndarray:
    """One smooth closed curve: over the ends of the shoulders, a round bib in front, the shoulder blades behind."""
    x = 0.182 * np.sin(azimuth)
    y = -0.018 - 0.128 * np.cos(azimuth)
    z = 1.258 - 0.150 * np.clip(np.cos(azimuth), 0, None) ** 1.6 - 0.105 * np.clip(-np.cos(azimuth), 0, None) ** 1.6
    return np.stack([x, y, z], axis=-1)


def corselet_neck_point(azimuth: np.ndarray) -> np.ndarray:
    """The standing neck ring, tilted forward."""
    x = NECK_RING_RADIUS * np.sin(azimuth)
    y = -NECK_RING_RADIUS * np.cos(azimuth) * np.cos(NECK_RING_TILT)
    z = -NECK_RING_RADIUS * np.cos(azimuth) * np.sin(NECK_RING_TILT)
    return NECK_RING_CENTRE + np.stack([x, y, z], axis=-1)


def laplacian_smooth(points: np.ndarray, rounds: int) -> np.ndarray:
    """Each interior point moves half way to the mean of its four neighbours; the first and last row stay fixed."""
    pts = points.copy()
    for _ in range(rounds):
        left, right = np.roll(pts, 1, axis=1), np.roll(pts, -1, axis=1)
        up = np.concatenate([pts[:1], pts[:-1]], axis=0)
        down = np.concatenate([pts[1:], pts[-1:]], axis=0)
        new = (pts + (left + right + up + down) / 4) / 2
        new[0], new[-1] = pts[0], pts[-1]
        pts = new
    return pts


def corselet_surface(suit: bpy.types.Object) -> tuple[bpy.types.Object, float]:
    """A parametric brass surface standing proud of the skin: built fresh, not cut from the suit's cloth."""
    body_tree = parts.surface_tree(bpy.data.objects['body'])
    azimuth = np.linspace(0, 2 * np.pi, CORSELET_COLUMNS, endpoint=False)
    ring, rim = corselet_neck_point(azimuth), corselet_rim_point(azimuth)
    share = np.linspace(0, 1, CORSELET_ROWS)[:, None, None]
    points = ring[None] * (1 - share) + rim[None] * share

    body_normals = np.tile(np.array([0.0, 0.0, 1.0]), (CORSELET_ROWS, CORSELET_COLUMNS, 1))
    for i in range(1, CORSELET_ROWS - 1):
        for j in range(CORSELET_COLUMNS):
            loc, normal, _, _ = body_tree.find_nearest(Vector(points[i, j]))
            if loc is not None:
                points[i, j] = np.array(loc) + np.array(normal) * 0.030
                body_normals[i, j] = normal
    points[0], points[-1] = ring, rim
    body_normals[0], body_normals[-1] = body_normals[1], body_normals[-2]

    points = laplacian_smooth(points, 60)
    points[0], points[-1] = ring, rim

    interior = parts.clear(points[1:-1].reshape(-1, 3), body_tree, 0.022)
    points[1:-1] = interior.reshape(points[1:-1].shape)
    points = laplacian_smooth(points, 10)
    points[0], points[-1] = ring, rim

    suit_tree = parts.surface_tree(suit)
    lift = 0.0
    for p in points.reshape(-1, 3):
        loc, normal, _, dist = suit_tree.find_nearest(Vector(p))
        if loc is not None and normal[2] > 0.15:
            lift = max(lift, (0.012 - dist) / normal[2])
    points[:, :, 2] += lift

    inner = points - body_normals * 0.003
    combined = np.concatenate([points, inner[::-1]], axis=0)
    yoke = parts.grid('corselet', 'brass', combined, wrap=True, flip=True)
    parts.rigid(yoke, 'chest')
    return yoke, lift


def round_profile(radius: float, steps: int) -> list[tuple[float, float]]:
    """A circular cross-section as a band profile, closed so the tube seals along its length."""
    a = np.linspace(0, 2 * np.pi, steps + 1)
    return list(zip(radius * np.cos(a), radius * np.sin(a)))


def corselet_rim_tube(lift: float) -> bpy.types.Object:
    """Rolled brass edge, 7 mm radius, around the one outer rim of the corselet."""
    azimuth = np.linspace(0, 2 * np.pi, 72, endpoint=False)
    loop = corselet_rim_point(azimuth) + np.array([0, 0, lift])
    tube = parts.band('yokeRim', 'brass', loop, UP, round_profile(0.007, 8))
    parts.face_outward(tube)
    return tube


def neck_ring(lift: float) -> bpy.types.Object:
    """Standing brass collar at the neck, 3 cm tall with a rolled bead at the top, tilted forward with the ring."""
    azimuth = np.linspace(0, 2 * np.pi, 28, endpoint=False)
    loop = corselet_neck_point(azimuth) + np.array([0, 0, lift])
    axis = np.array([0.0, -np.sin(NECK_RING_TILT), np.cos(NECK_RING_TILT)])
    profile = [(0.0, 0.0), (0.0, 0.026), (0.003, 0.0295), (0.005, 0.033), (0.002, 0.0365), (-0.001, 0.0375)]
    return parts.band('neckRing', 'brass', loop, axis, profile)


def dome_bolt(point: np.ndarray, normal: np.ndarray) -> bpy.types.Object:
    """Plain domed brass bolt, 2 cm across."""
    bolt = tailor.boss('bolt', 0.010, 0.010, 0.007, 1.0, 10)
    parts.label(bolt, 'brass')
    return tailor.aim(bolt, point, normal)


def corselet_bolts(yoke: bpy.types.Object, lift: float) -> list[bpy.types.Object]:
    """Fourteen domed bolts, evenly spaced along the rim and set back 2.2 cm from its edge."""
    dense = np.linspace(0, 2 * np.pi, 400, endpoint=False)
    anchors = parts.resample(corselet_rim_point(dense) + np.array([0, 0, lift]), CORSELET_BOLTS, 2)
    centre = NECK_RING_CENTRE + np.array([0, 0, lift])
    inward = centre - anchors
    inward /= np.linalg.norm(inward, axis=1, keepdims=True)
    tree = parts.surface_tree(yoke)
    out = []
    for anchor, direction in zip(anchors, inward):
        target = anchor + direction * 0.022
        loc, normal, _, _ = tree.find_nearest(Vector(target), 0.08)
        point = np.array(loc) if loc is not None else target
        n = np.array(normal) if loc is not None else direction
        out.append(dome_bolt(point, n))
    return out


def tank_anchor(suit: bpy.types.Object) -> np.ndarray:
    """A point flush with the back of the suit, so the tank never sinks into the cloth."""
    spine_tail = np.array(rig.joints()['spine'][2])
    chest_head = np.array(rig.joints()['chest'][1])
    guess = (spine_tail + chest_head) / 2
    tree = parts.surface_tree(suit)
    hit, _, _, _ = tree.ray_cast(Vector((guess[0], 0.5, guess[2])), Vector((0, -1.0, 0)), 0.5)
    surface = np.array(hit) if hit is not None else guess + [0, 0.11, 0]
    return surface + np.array([0, 0.004, 0])


def back_porthole_anchor(suit: bpy.types.Object, anchor: np.ndarray) -> np.ndarray:
    tree = parts.surface_tree(suit)
    hit, _, _, _ = tree.ray_cast(Vector((0, 0.5, anchor[2] + 0.115)), Vector((0, -1.0, 0)), 0.5)
    return (np.array(hit) if hit is not None else anchor + [0, 0, 0.115]) + np.array([0, 0.003, 0])


def air_tank(anchor: np.ndarray) -> list[bpy.types.Object]:
    """Short riveted copper tank on the back, flattened so the ponytail still falls free."""
    body_profile = [(0.0, -0.058), (0.030, -0.053), (0.041, -0.032), (0.043, 0.026), (0.038, 0.047), (0.024, 0.056), (0.0, 0.058)]
    body = gear.revolve('tankBody', 'brass', body_profile, tuple(anchor), 'Z', 26)
    co = rig.positions(body.data)
    co[:, 1] = anchor[1] + (co[:, 1] - anchor[1]) * TANK_FLATTEN
    rig.place(body.data, co)
    neck = gear.revolve('tankNeck', 'brass', [(0.009, 0.0), (0.012, 0.002), (0.012, 0.011), (0.006, 0.016), (0.0, 0.017)], tuple(anchor + [0, 0, 0.058]), 'Z', 16)
    co = rig.positions(neck.data)
    co[:, 1] = anchor[1] + (co[:, 1] - anchor[1]) * TANK_FLATTEN
    rig.place(neck.data, co)
    gauge = tailor.boss('gauge', 0.012, 0.012, 0.0055, 1.0, 22)
    parts.label(gauge, 'brass')
    gauge = tailor.aim(gauge, anchor + np.array([0.019, 0.038 * TANK_FLATTEN, 0.014]), np.array([0, 1.0, 0]))
    return [body, neck, gauge]


def tank_straps(anchor: np.ndarray) -> list[bpy.types.Object]:
    """Leather straps crossing the tank from the corselet to the belt."""
    skin = parts.surface_tree(bpy.data.objects['body'])
    out = []
    for x in (0.018, -0.018):
        path = parts.clear(parts.spline([anchor + [x, -0.004, 0.068], anchor + [x * 0.7, 0.025, 0.01], anchor + [x, -0.006, -0.072]], 18), skin, 0.004)
        out.append(parts.tube('tankStrap', 'strap', path, 0.0085, 0.0022, np.array([0, 1.0, 0]), 10))
    return out


def back_porthole(anchor: np.ndarray) -> list[bpy.types.Object]:
    """Round brass window in the middle of the back, glowing amber after dark."""
    normal = np.array([0, 1.0, 0])
    rim_profile = [(0.0, -0.006), (0.021, -0.005), (0.026, 0.0), (0.027, 0.006), (0.023, 0.012), (0.016, 0.0155), (0.0, 0.015)]
    rim = tailor.aim(gear.revolve('backPorthole', 'brass', rim_profile, (0, 0, 0), 'Z', 18), anchor, normal)
    glass_profile = [(0.0, 0.0095), (0.017, 0.010), (0.020, 0.0135), (0.017, 0.017), (0.0, 0.0175)]
    glass = tailor.aim(gear.revolve('backGlass', 'porthole', glass_profile, (0, 0, 0), 'Z', 12), anchor, normal)
    return [rim, glass]


def hose(anchor: np.ndarray) -> list[bpy.types.Object]:
    """Red corrugated rubber air hose from the back-left of the helmet to the corselet, over the left shoulder.

    Built as two rigid halves with generous overlap near the shoulder, so turning the head never opens a gap.
    """
    shoulder = np.array(rig.joints()['armL'][1])
    over_shoulder = shoulder + np.array([0.028, 0.012, 0.040])
    valve_point = gear.helmet_point(np.array(np.pi / 4), np.array(0.80)) + np.array([0, 0.01, 0.0])
    skin = parts.surface_tree(bpy.data.objects['body'])

    def radius(t: float) -> float:
        return 0.015 + 0.0012 * np.sin(t * 42)

    chest_path = parts.clear(parts.spline([anchor + [0, 0.012, 0.055], anchor + [0.01, -0.01, 0.070], over_shoulder + [-0.012, 0.012, -0.03], over_shoulder + [-0.004, 0.006, 0.018]], 24), skin, 0.008)
    head_path = parts.clear(parts.spline([over_shoulder + [-0.004, 0.006, 0.006], over_shoulder + [0.01, -0.006, 0.035], valve_point + [-0.03, 0.020, -0.03], valve_point], 24), skin, 0.008)
    chest = parts.tube('hoseChest', 'hose', chest_path, radius, radius, np.array([0, 0, 1.0]), 14)
    head = parts.tube('hoseHead', 'hose', head_path, radius, radius, np.array([0, 0, 1.0]), 14)
    return [chest, head]


def belt_weights(sash: bpy.types.Object) -> list[bpy.types.Object]:
    """Six dark lead blocks threaded on the weight belt, skipping the front where the buckle sits."""
    tree = parts.surface_tree(sash)
    centre = np.array([0, -0.03, tailor.WAIST])
    ring = trims.around(tree, centre, np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), 48, 0.12)
    out = []
    for i in (7, 14, 22, 32, 40, 42):
        point = ring[i % 48]
        normal = (point - centre) * np.array([1, 1, 0])
        normal /= np.linalg.norm(normal)
        block = tailor.boss('weight', 0.025, 0.020, 0.020, 0.2, 10)
        parts.label(block, 'metal')
        out.append(tailor.aim(block, point, normal))
    return out


def rope_coil(anchor: np.ndarray) -> bpy.types.Object:
    """Coiled rope clipped to the back beside the tank."""
    centre = anchor + np.array([-0.072, -0.006, 0.01])
    normal = np.array([-0.94, 0.22, 0.0])
    normal /= np.linalg.norm(normal)
    side = np.cross(normal, UP)
    side /= np.linalg.norm(side)
    up = np.cross(side, normal)
    samples = 68
    path = np.empty((samples, 3))
    for i in range(samples):
        t = i / (samples - 1)
        radius = 0.016 + 0.021 * t
        angle = t * 2 * np.pi * 3.0
        path[i] = centre + normal * 0.004 * np.sin(angle * 0.5) + side * np.cos(angle) * radius + up * np.sin(angle) * radius
    return parts.tube('rope', 'rope', path, 0.0055, 0.0055, normal, 6, caps=True)


def knife_and_sheath() -> list[bpy.types.Object]:
    """Sheathed dive knife strapped to the outside of her right shin."""
    knee = np.array(rig.joints()['shinR'][1])
    ankle = np.array(rig.joints()['shinR'][2])
    along = (ankle - knee) / np.linalg.norm(ankle - knee)
    mid = knee + (ankle - knee) * 0.40
    skin = parts.surface_tree(bpy.data.objects['body'])
    hit, normal, _, _ = skin.ray_cast(Vector(mid), Vector((-1.0, 0.2, 0)), 0.2)
    point, normal = np.array(hit), np.array(normal)
    length = 0.160

    def sheath_width(t: float) -> float:
        return 0.018 * (1 - 0.32 * t)

    def sheath_thick(t: float) -> float:
        return 0.0115 * (1 - 0.32 * t)

    sheath = parts.tube('sheath', 'sheath', np.array([point - along * 0.01, point + along * length * 0.4, point + along * length]), sheath_width, sheath_thick, normal, 10)
    hilt_profile = [(0.005, 0.0), (0.0110, 0.004), (0.0110, 0.015), (0.014, 0.018), (0.014, 0.026), (0.0, 0.028)]
    hilt = tailor.aim(gear.revolve('hilt', 'metal', hilt_profile, (0, 0, 0), 'Z', 16), point - along * 0.028, -along)
    across = np.cross(normal, along)
    across /= np.linalg.norm(across)
    straps = []
    for t in (0.16, 0.70):
        strap_centre = point + along * length * t
        ring = trims.around(skin, strap_centre, across, UP, 40, 0.05)
        straps.append(parts.band('shinStrapR', 'strap', ring, along, [(-0.002, -0.0105), (0.0035, -0.0098), (0.0046, 0.0), (0.0035, 0.0098), (-0.002, 0.0105)]))
    return [sheath, hilt, *straps]


def boot_straps(boots: list[bpy.types.Object]) -> list[bpy.types.Object]:
    """Two brass-buckled straps around the shaft of the left boot."""
    tree = parts.surface_tree(*boots)
    ankle = np.array(rig.joints()['footL'][1])
    out = []
    for z in (0.085, 0.140):
        centre = ankle * np.array([1, 1, 0]) + np.array([0, 0, z])
        ring = trims.around(tree, centre, np.array([1.0, 0, 0]), np.array([0, 1.0, 0]), 32, 0.05)
        out.append(parts.band('bootStrapL', 'strap', ring, UP,
                              [(-0.002, -0.013), (0.003, -0.012), (0.004, -0.004), (0.004, 0.004), (0.003, 0.012), (-0.002, 0.013)]))
        hit, _, _, _ = tree.ray_cast(Vector(centre), Vector((-1.0, 0.3, 0)), 0.15)
        radius = (np.linalg.norm(np.array(hit) - centre) if hit is not None else 0.05) + 0.006
        arc = np.array([centre + np.array([np.cos(b), np.sin(b), 0]) * radius for b in np.linspace(-0.45, 0.15, 7)])
        out.append(parts.tube('bootBuckleL', 'buckle', arc, 0.008, 0.0022, np.array([p - centre for p in arc]), 12, power=0.55))
    return out


def boot_toe_cap(boots: list[bpy.types.Object]) -> bpy.types.Object:
    """Polished brass cap over the toe of the left boot."""
    tree = parts.surface_tree(*boots)
    ankle = np.array(rig.joints()['footL'][1])
    guess = ankle + np.array([0, -0.17, -0.09])
    hit, normal, _, _ = tree.ray_cast(Vector(guess + [0, 0.06, 0.05]), Vector((0, -1.0, -0.35)), 0.25)
    point = np.array(hit) if hit is not None else guess
    normal = np.array(normal) if hit is not None else np.array([0, -0.9, -0.3]) / np.linalg.norm([0, -0.9, -0.3])
    cap = tailor.boss('toeCap', 0.034, 0.027, 0.017, 0.45, 16)
    parts.label(cap, 'brass')
    return tailor.aim(cap, point, normal)


def cross_bars(point: np.ndarray, normal: np.ndarray, radius: float) -> list[bpy.types.Object]:
    """Two brass bars crossing a round window."""
    side = np.cross(normal, UP)
    side = side / np.linalg.norm(side) if np.linalg.norm(side) > 1e-6 else np.array([1.0, 0, 0])
    up = np.cross(side, normal)
    out = []
    for direction in (side, up):
        a, b = point + normal * 0.011 - direction * radius * 0.82, point + normal * 0.011 + direction * radius * 0.82
        out.append(parts.tube('bar', 'brass', np.array([a, b]), 0.0018, 0.0009, normal, 6))
    return out


def porthole(azimuth: float) -> list[bpy.types.Object]:
    """Round brass side window, 9 cm across, with a grille of crossed bars."""
    point = gear.helmet_point(np.array(azimuth), np.array(0.52))
    normal = (point - gear.HELMET) / np.linalg.norm(point - gear.HELMET)
    r = SIDE_WINDOW_RADIUS
    rim_profile = [(0.0, -0.008), (r * 0.8, -0.007), (r * 0.96, 0.0), (r, 0.008), (r * 0.86, 0.014), (r * 0.6, 0.017), (0.0, 0.016)]
    rim = tailor.aim(gear.revolve('porthole', 'brass', rim_profile, (0, 0, 0), 'Z', 16), point, normal)
    glass_profile = [(0.0, 0.010), (r * 0.74, 0.0105), (r * 0.86, 0.014), (r * 0.74, 0.0175), (0.0, 0.018)]
    glass = tailor.aim(gear.revolve('glass', 'porthole', glass_profile, (0, 0, 0), 'Z', 12), point, normal)
    return [rim, glass, *cross_bars(point, normal, r)]


def front_window() -> list[bpy.types.Object]:
    """Flipped-up round window on the forehead, 13 cm across, brass with six bolts and dark glass."""
    point = gear.helmet_point(np.array(-np.pi / 2), np.array(0.74))
    normal = (point - gear.HELMET) / np.linalg.norm(point - gear.HELMET)
    r = FRONT_WINDOW_RADIUS
    rim_profile = [(0.0, -0.011), (r * 0.78, -0.009), (r * 0.94, 0.0), (r, 0.011), (r * 0.86, 0.020), (r * 0.6, 0.024), (0.0, 0.023)]
    rim = tailor.aim(gear.revolve('frontWindow', 'brass', rim_profile, (0, 0, 0), 'Z', 18), point, normal)
    glass_profile = [(0.0, 0.016), (r * 0.72, 0.017), (r * 0.84, 0.0215), (r * 0.72, 0.026), (0.0, 0.027)]
    glass = tailor.aim(gear.revolve('frontGlass', 'porthole', glass_profile, (0, 0, 0), 'Z', 14), point, normal)
    side = np.cross(normal, UP)
    side = side / np.linalg.norm(side) if np.linalg.norm(side) > 1e-6 else np.array([1.0, 0, 0])
    up = np.cross(side, normal)
    bolts = []
    for i in range(6):
        a = 2 * np.pi * i / 6
        bp = point + normal * 0.016 + (side * np.cos(a) + up * np.sin(a)) * r * 0.9
        bolts.append(dome_bolt(bp, normal))
    return [rim, glass, *bolts]


def helmet_valve() -> bpy.types.Object:
    point = gear.helmet_point(np.array(np.pi / 2), np.array(0.10))
    normal = (point - gear.HELMET) / np.linalg.norm(point - gear.HELMET)
    profile = [(0.0, -0.002), (0.0105, 0.0), (0.0115, 0.007), (0.0105, 0.015), (0.007, 0.020), (0.007, 0.025), (0.011, 0.0265), (0.0, 0.025)]
    return tailor.aim(gear.revolve('valve', 'brass', profile, (0, 0, 0), 'Z', 10), point, normal)


def crown_band() -> bpy.types.Object:
    """Brass band arching ear to ear over the crown."""
    left = [gear.helmet_point(np.array(0.0), np.array(t)) for t in np.linspace(0.68, 0.02, 10)]
    right = [gear.helmet_point(np.array(np.pi), np.array(t)) for t in np.linspace(0.02, 0.68, 10)]
    path = parts.spline([*left, *right], 36)
    face = path - gear.HELMET
    return parts.tube('crownBand', 'brass', path, 0.0085, 0.0042, face, 6, power=0.6)


def vent_plug(azimuth: float, t: float, wide: float, tall: float, skew: float) -> bpy.types.Object:
    """A brass plug filling one vent from outside, flush with the shell and shaped to its own curvature."""
    a = np.radians(azimuth)
    point = gear.helmet_point(a, np.array(t))
    ahead = gear.helmet_point(a, np.array(t + 0.03)) - gear.helmet_point(a, np.array(t - 0.03))
    side = gear.helmet_point(a + 0.05, np.array(t)) - gear.helmet_point(a - 0.05, np.array(t))
    ahead, side = ahead / np.linalg.norm(ahead), side / np.linalg.norm(side)
    out = np.cross(ahead, side)
    out *= np.sign(out @ (point - gear.HELMET))
    turn = np.radians(skew)
    u, v = side * np.cos(turn) + ahead * np.sin(turn), ahead * np.cos(turn) - side * np.sin(turn)
    angles = np.linspace(0, 2 * np.pi, 6, endpoint=False)
    c, s = np.cos(angles), np.sin(angles)
    c, s = np.sign(c) * np.abs(c) ** 0.8, np.sign(s) * np.abs(s) ** 0.8
    rows = [point + out * depth + np.outer(c * wide * grow, u) + np.outer(s * tall * grow, v)
            for depth, grow in ((-0.006, 0.92), (0.0, 1.05), (0.0013, 0.5), (0.0010, 0.0))]
    plug = parts.grid('ventPlug', 'brass', np.array(rows), wrap=True, close_ends=True)
    parts.face_outward(plug)
    return plug


def vent_covers() -> list[bpy.types.Object]:
    """Flush brass plugs filling every vent of the shared cycling helmet from outside, level with the shell."""
    return [vent_plug(*slot) for slot in VENT_SLOTS]


def glove_cuff(glove: bpy.types.Object) -> bpy.types.Object:
    """Wide brass ring flaring over the cuff of the left glove."""
    skin = parts.surface_tree(glove, bpy.data.objects['body'])
    wrist, knuckle = np.array(rig.joints()['handL'][1]), np.array(rig.joints()['handL'][2])
    axis = (knuckle - wrist) / np.linalg.norm(knuckle - wrist)
    across = np.cross(axis, np.array([0, 1.0, 0]))
    across /= np.linalg.norm(across)
    palm = np.cross(across, axis)
    ring = trims.around(skin, wrist - axis * 0.008, across, palm, 40, 0.03)
    return parts.band('cuffL', 'brass', ring, axis,
                      [(-0.001, -0.009), (0.005, -0.0082), (0.008, -0.002), (0.008, 0.008), (0.005, 0.0135), (-0.001, 0.0145)])


def build() -> outfits.Clothes:
    outfits.without_jacket_and_shorts()
    suit = canvas_suit()
    collar = suit_collar(suit)
    strap_parts = ankle_strap(suit)
    gauntlets = [tailor.gauntlet(suit)]
    outfits.sewn_to(suit, [*strap_parts, *gauntlets], 2)

    yoke, lift = corselet_surface(suit)
    edge = corselet_rim_tube(lift)
    bolts = corselet_bolts(yoke, lift)
    ring = neck_ring(lift)
    for obj in (edge, *bolts, ring):
        parts.rigid(obj, 'chest')

    boots = gear.skate()
    boot_trim = boot_straps(boots)
    toe_cap = boot_toe_cap(boots)
    for obj in (*boot_trim, toe_cap):
        parts.rigid(obj, 'footL')

    anchor = tank_anchor(suit)
    tank_parts = air_tank(anchor)
    strap_bands = tank_straps(anchor)
    window = back_porthole(back_porthole_anchor(suit, anchor))
    hose_parts = hose(anchor)
    for obj in (*tank_parts, *strap_bands, *window, hose_parts[0]):
        parts.rigid(obj, 'chest')
    parts.rigid(hose_parts[1], 'head')

    sash = tailor.belt(suit, width=0.052, ease=0.002)
    buckle = tailor.aim(tailor.boss('buckle', 0.032, 0.023, 0.009, 0.65), *tailor.front_of(sash, 0.0, tailor.WAIST))
    weights = belt_weights(sash)
    for obj in (sash, buckle, *weights):
        outfits.sewn_to(suit, [obj], 3)
        settle_waist(obj)

    rope = rope_coil(anchor)
    parts.rigid(rope, 'chest')
    knife_parts = knife_and_sheath()
    for obj in knife_parts:
        parts.rigid(obj, 'shinR')

    porthole_parts = [*porthole(0.0), *porthole(np.pi)]
    window_parts = front_window()
    valve = helmet_valve()
    band = crown_band()
    vents = vent_covers()
    for obj in (*porthole_parts, *window_parts, valve, band, *vents):
        parts.rigid(obj, 'head')

    glove = outfits.handwear(guards=False)[0]
    cuff = glove_cuff(glove)
    parts.rigid(cuff, 'handL')

    whole = [suit, *outfits.sewn_to(suit, [collar]), sash, buckle, *weights, yoke, edge, *bolts, ring,
             *tank_parts, *strap_bands, *window, *hose_parts, rope, *knife_parts, *porthole_parts, *window_parts, valve, band, *vents]
    left = [*strap_parts, *gauntlets, *boot_trim, toe_cap, glove, cuff]
    return outfits.Clothes(whole, left, boots=boots, sealed=outfits.SUITED)
