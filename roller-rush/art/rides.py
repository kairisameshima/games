"""Rides kit: wheel, coaster, drop_tower, carousel, amusement_pier, sailboat_a, sailboat_b, yacht, buoy."""
import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import bpy
import kit
from kit import Build, srgb, bake_occlusion, export, triangles, studio, render, ASSETS
from mathutils import Euler, Vector

OUT = ASSETS / 'rides.glb'
PREVIEW = '/tmp/rr-art/rides'
Path(PREVIEW).mkdir(parents=True, exist_ok=True)

STEEL = srgb(0xB9C0C6)
STEEL_DARK = srgb(0x7B848C)
CREAM = srgb(0xFFF1D8)
CORAL = srgb(0xFA674E)
ROSE = srgb(0xFF436A)
GOLD = srgb(0xFFB32D)
TEAL = srgb(0x21CDD0)
DEEP_TEAL = srgb(0x14808C)
NAVY = srgb(0x293055)
PLUM = srgb(0x5A3566)
TIMBER = srgb(0xB98A5E)
TIMBER_WEATHER = srgb(0x9A6B47)
WHITE = srgb(0xF4F2EC)


# ---------------------------------------------------------------- generic builders

def strut(b, finish, tint, p0, p1, w, h=None, bevel=0.02, dense=0.0, segments=1):
    """Bevelled box spanning two points; local long axis (X) is aligned to p1-p0."""
    p0, p1 = Vector(p0), Vector(p1)
    d = p1 - p0
    length = d.length
    if length < 1e-6:
        return
    quat = d.to_track_quat('X', 'Z')
    b.box(finish, tint, tuple((p0 + p1) / 2), (length, w, h if h is not None else w), bevel,
          rotate=tuple(quat.to_euler()), dense=dense, segments=segments)


def lerp(a, b_, t):
    return Vector(a) * (1 - t) + Vector(b_) * t


def warren(b, finish, tint, a0, a1, b0, b1, bays, w, h=None, bevel=0.02, rails=True, alt=True):
    """Warren-truss bracing between two chords a0->a1 and b0->b1 (need not be parallel)."""
    pa = [lerp(a0, a1, i / bays) for i in range(bays + 1)]
    pb = [lerp(b0, b1, i / bays) for i in range(bays + 1)]
    if rails:
        for i in range(bays):
            strut(b, finish, tint, pa[i], pa[i + 1], w, h, bevel)
            strut(b, finish, tint, pb[i], pb[i + 1], w, h, bevel)
    for i in range(bays):
        if alt and i % 2 == 0:
            strut(b, finish, tint, pa[i], pb[i + 1], w * 0.7, h, bevel)
        else:
            strut(b, finish, tint, pb[i], pa[i + 1], w * 0.7, h, bevel)


def ring_torus(b, finish, tint, radius, tube, y, n_small=8, n_big=48, center=(0, 0, 0)):
    """Closed torus around the local Y axis (rim/hoop), radius in XZ, y offset along Y."""
    profile = [(radius + tube * math.cos(2 * math.pi * k / n_small), y + tube * math.sin(2 * math.pi * k / n_small))
               for k in range(n_small + 1)]
    b.lathe(finish, tint, profile, center=center, steps=n_big, axis='Y', caps=False)


def ring_torus_z(b, finish, tint, radius, tube, z, n_small=8, n_big=48, center=(0, 0, 0)):
    """Closed torus around the local Z axis (horizontal hoop), for carousel/tower rings."""
    profile = [(radius + tube * math.cos(2 * math.pi * k / n_small), z + tube * math.sin(2 * math.pi * k / n_small))
               for k in range(n_small + 1)]
    b.lathe(finish, tint, profile, center=center, steps=n_big, axis='Z', caps=False)


def relight(dusk=False):
    """kit.studio() adds a new sun each call without removing the previous one; clear stale lights first."""
    for o in [o for o in list(bpy.data.objects) if o.type == 'LIGHT']:
        bpy.data.objects.remove(o, do_unlink=True)
    studio(dusk=dusk)


def bulbs(b, points, size=0.09, finish='lamp', tint=None):
    tint = tint if tint is not None else srgb(0xFFE3A0)
    for p in points:
        b.box(finish, tint, tuple(p), (size, size, size), bevel=size * 0.2, segments=1)


def sample(points, n):
    """Evenly resample a polyline of points to n points by arclength."""
    pts = [Vector(p) for p in points]
    lens = [0.0]
    for i in range(1, len(pts)):
        lens.append(lens[-1] + (pts[i] - pts[i - 1]).length)
    total = lens[-1]
    out = []
    for k in range(n):
        d = total * k / (n - 1)
        i = max(i for i in range(len(lens)) if lens[i] <= d)
        i = min(i, len(pts) - 2)
        t = 0 if lens[i + 1] == lens[i] else (d - lens[i]) / (lens[i + 1] - lens[i])
        out.append(lerp(pts[i], pts[i + 1], t))
    return out


# ---------------------------------------------------------------- wheel

WHEEL_R = 12.0
HUB_Z = 15.0
RIM_Y = 2.3
N_SPOKE = 16


def build_wheel_static():
    b = Build('wheel')
    leg_x = 9.0
    plat_z = 1.05
    frames = (RIM_Y, -RIM_Y)
    # Hub bearing housing bridging the two leg frames.
    b.lathe('steel', STEEL_DARK, [(0, -RIM_Y - 0.35), (1.7, -RIM_Y - 0.35), (1.7, RIM_Y + 0.35), (0, RIM_Y + 0.35)],
            center=(0, 0, HUB_Z), steps=20, axis='Y', caps=True)
    for i in range(3):
        a = -0.35 + i * 0.35
        b.box('steel', STEEL, (0, a * (RIM_Y + 0.35), HUB_Z), (0.5, 0.12, 0.5), 0.03)

    for y in frames:
        apex = Vector((0, y, HUB_Z))
        left = Vector((-leg_x, y, 0))
        right = Vector((leg_x, y, 0))
        strut(b, 'steel', STEEL_DARK, left, apex, 0.62, 0.42, bevel=0.03, segments=1)
        strut(b, 'steel', STEEL_DARK, right, apex, 0.62, 0.42, bevel=0.03, segments=1)
        warren(b, 'steel', STEEL, left, apex, right, apex, 5, 0.18, 0.14, rails=False, bevel=0.015)
        mid = 0.52
        strut(b, 'steel', STEEL, lerp(left, apex, mid), lerp(right, apex, mid), 0.2, 0.14, bevel=0.02, segments=1)
        # Outrigger feet, splayed for a wider stable footprint.
        foot = Vector((0, y + (0.9 if y > 0 else -0.9), 0))
        strut(b, 'steel', STEEL_DARK, foot, lerp(left, apex, 0.14), 0.3, 0.28, bevel=0.03, segments=1)
        strut(b, 'steel', STEEL_DARK, foot, lerp(right, apex, 0.14), 0.3, 0.28, bevel=0.03, segments=1)

    # Depth bracing tying the front and back A-frames into one rigid tripod.
    f, k = frames
    for t in (0.06, 0.52, 0.86):
        strut(b, 'steel', STEEL, lerp((-leg_x, f, 0), (0, f, HUB_Z), t), lerp((-leg_x, k, 0), (0, k, HUB_Z), t),
              0.16, 0.12, bevel=0.018)
        strut(b, 'steel', STEEL, lerp((leg_x, f, 0), (0, f, HUB_Z), t), lerp((leg_x, k, 0), (0, k, HUB_Z), t),
              0.16, 0.12, bevel=0.018)
    strut(b, 'steel', STEEL, (-leg_x, f, 0.05), (leg_x, k, 0.05), 0.14, 0.1, bevel=0.015)
    strut(b, 'steel', STEEL, (leg_x, f, 0.05), (-leg_x, k, 0.05), 0.14, 0.1, bevel=0.015)

    # Loading platform deck between the leg frames.
    deck_y = RIM_Y + 1.0
    b.box('planks', TIMBER_WEATHER, (0, 0, plat_z), (9.6, deck_y * 2, 0.22), 0.015, dense=0.6)
    for x in (-8.9, -5.2, -1.6, 1.6, 5.2, 8.9):
        for y in (-deck_y + 0.3, deck_y - 0.3):
            strut(b, 'steel', STEEL_DARK, (x, y, 0), (x, y, plat_z - 0.1), 0.14, 0.14, bevel=0.015)

    # Perimeter railing, with a gap at the stair landing (+Y edge, x in [2.5, 6]).
    rail_h = 0.95
    posts = []
    edge = deck_y - 0.03
    for x in [-4.8 + i * 0.96 for i in range(11)]:
        posts.append((x, -edge, plat_z))
    for x in [-4.8 + i * 0.96 for i in range(11)]:
        if not (2.0 < x < 6.4):
            posts.append((x, edge, plat_z))
    for y in (-edge, edge):
        posts.append((-4.8, y, plat_z))
        posts.append((4.8, y, plat_z))
    for p in posts:
        strut(b, 'steel', NAVY, p, (p[0], p[1], p[2] + rail_h), 0.05, 0.05, bevel=0.012)
    for y in (-edge, edge):
        if y > 0:
            strut(b, 'steel', NAVY, (-4.8, y, plat_z + rail_h), (2.0, y, plat_z + rail_h), 0.045, 0.045, bevel=0.01)
            strut(b, 'steel', NAVY, (6.4, y, plat_z + rail_h), (4.8, y, plat_z + rail_h), 0.045, 0.045, bevel=0.01)
        else:
            strut(b, 'steel', NAVY, (-4.8, y, plat_z + rail_h), (4.8, y, plat_z + rail_h), 0.045, 0.045, bevel=0.01)
    strut(b, 'steel', NAVY, (-leg_x + 0.3, -edge, plat_z + rail_h), (-4.8, -edge, plat_z + rail_h), 0.045, 0.045, 0.01)
    strut(b, 'steel', NAVY, (leg_x - 0.3, -edge, plat_z + rail_h), (4.8, -edge, plat_z + rail_h), 0.045, 0.045, 0.01)

    # Stairs up to the platform at the gap in the railing.
    steps = 5
    for i in range(steps):
        z0 = plat_z * i / steps
        z1 = plat_z * (i + 1) / steps
        y0 = edge + 1.5 - i * 0.3
        b.box('planks', TIMBER, (4.2, y0, z1 - 0.05), (2.0, 0.3, 0.1), 0.012)
        strut(b, 'steel', STEEL_DARK, (3.3, y0, 0), (3.3, y0, z1), 0.05, 0.05, bevel=0.01)
        strut(b, 'steel', STEEL_DARK, (5.1, y0, 0), (5.1, y0, z1), 0.05, 0.05, bevel=0.01)
    for side in (3.15, 5.25):
        strut(b, 'steel', NAVY, (side, edge + 1.7, plat_z), (side, edge + 0.1, plat_z + rail_h), 0.045, 0.045, 0.01)

    # Ticket booth.
    bx, by = -6.6, -deck_y + 1.1
    b.box('siding', CORAL, (bx, by, plat_z + 1.2), (1.9, 1.5, 2.2), 0.03, dense=0.5)
    b.box('plaster', CREAM, (bx, by - 0.76, plat_z + 1.55), (1.7, 0.08, 1.0), 0.02)
    b.quad('glass', srgb(0xBFE8EA), [(bx - 0.75, by - 0.8, plat_z + 1.3), (bx + 0.75, by - 0.8, plat_z + 1.3),
                                      (bx + 0.75, by - 0.8, plat_z + 1.85), (bx - 0.75, by - 0.8, plat_z + 1.85)])
    b.box('metal', GOLD, (bx, by, plat_z + 2.5), (2.3, 1.9, 0.14), 0.02)
    for dx in (-1.0, 1.0):
        for dy in (-0.68, 0.68):
            strut(b, 'steel', NAVY, (bx + dx, by + dy, plat_z + 2.3), (bx + dx, by + dy, plat_z + 2.75), 0.05, 0.05, 0.01)
    b.box('paint', NAVY, (bx, by - 0.78, plat_z + 1.95), (1.5, 0.04, 0.42), 0.01)
    return b.finish()


def build_wheel_rotor(parent):
    """Local origin at the hub; object gets translated to world (0,0,HUB_Z) after finish()."""
    b = Build('wheel_rotor')
    hub_r, hub_half = 1.3, 2.0
    rim_tube = 0.22
    # Twin lattice rims.
    for y in (RIM_Y, -RIM_Y):
        ring_torus(b, 'steel', STEEL, WHEEL_R, rim_tube, y, n_small=8, n_big=42)
        ring_torus(b, 'neon', srgb(0x8FF9FF), WHEEL_R, 0.065, y + (0.16 if y > 0 else -0.16), n_small=5, n_big=42)

    # Hub drum.
    b.lathe('steel', STEEL_DARK, [(0, -hub_half), (hub_r, -hub_half), (hub_r, hub_half), (0, hub_half)],
            center=(0, 0, 0), steps=24, axis='Y', caps=True)

    # Sunburst on the front (−Y) face.
    n_ray = 16
    for i in range(n_ray):
        a = 2 * math.pi * i / n_ray
        dirv = Vector((math.cos(a), 0, math.sin(a)))
        inner = Vector((dirv.x * (hub_r - 0.1), -hub_half, dirv.z * (hub_r - 0.1)))
        outer = Vector((dirv.x * (hub_r + 1.15), -hub_half, dirv.z * (hub_r + 1.15)))
        tint = GOLD if i % 2 == 0 else CREAM
        strut(b, 'metal', tint, inner, outer, 0.22, 0.05, bevel=0.012)
    bulbs(b, [Vector((math.cos(2 * math.pi * i / n_ray) * (hub_r + 1.2), -hub_half - 0.02,
                       math.sin(2 * math.pi * i / n_ray) * (hub_r + 1.2))) for i in range(n_ray)],
          size=0.07, finish='lamp')

    # Truss spokes: one radiating beam per cabin position per rim, plus one sparse bracing ring.
    angles = [2 * math.pi * i / N_SPOKE - math.pi / 2 for i in range(N_SPOKE)]
    for y in (RIM_Y, -RIM_Y):
        outers = []
        for a in angles:
            dirv = Vector((math.cos(a), 0, math.sin(a)))
            inner = Vector((dirv.x * hub_r, y, dirv.z * hub_r))
            outer = Vector((dirv.x * WHEEL_R, y, dirv.z * WHEEL_R))
            strut(b, 'steel', STEEL, inner, outer, 0.24, 0.15, bevel=0.02)
            outers.append(outer)
            bulbs(b, [lerp(inner, outer, 0.78)], size=0.07, finish='lamp')
        frac = 0.6
        ring_pts = [Vector((math.cos(a) * (hub_r + (WHEEL_R - hub_r) * frac), y,
                            math.sin(a) * (hub_r + (WHEEL_R - hub_r) * frac))) for a in angles]
        for i in range(0, N_SPOKE, 2):
            strut(b, 'steel', STEEL_DARK, ring_pts[i], ring_pts[(i + 2) % N_SPOKE], 0.045, 0.045, bevel=0.01)

    # Depth struts joining the twin rims at every node.
    for i, a in enumerate(angles):
        dirv = Vector((math.cos(a), 0, math.sin(a)))
        pt = Vector((dirv.x * WHEEL_R, 0, dirv.z * WHEEL_R))
        strut(b, 'steel', STEEL_DARK, (pt.x, RIM_Y, pt.z), (pt.x, -RIM_Y, pt.z), 0.13, 0.13, bevel=0.018)
        if i % 8 == 0:
            na = angles[(i + 2) % N_SPOKE]
            ndir = Vector((math.cos(na), 0, math.sin(na)))
            nxt = Vector((ndir.x * WHEEL_R, 0, ndir.z * WHEEL_R))
            strut(b, 'steel', STEEL_DARK, (pt.x, RIM_Y, pt.z), (nxt.x, -RIM_Y, nxt.z), 0.08, 0.08, bevel=0.015)

    obj = b.finish(parent=parent)
    obj.location = (0, 0, HUB_Z)
    obj.rotation_mode = 'XYZ'
    obj['axis'] = 'Y'
    return obj


def dirv_from(a):
    return Vector((math.cos(a), 0, math.sin(a)))


CABIN_W = 1.9
CABIN_D = 1.3


def build_wheel_cabin(parent):
    """Local origin at the hanging pivot (top), tub hangs toward -Z, open side toward -Y."""
    b = Build('wheel_cabin')
    wall = 0.5
    rim_z = -1.05
    floor_z = -1.55
    outline = [(-CABIN_W / 2, floor_z), (CABIN_W / 2, floor_z), (CABIN_W / 2, rim_z),
               (CABIN_W / 2 - 0.09, rim_z), (CABIN_W / 2 - 0.09, floor_z + 0.09),
               (-CABIN_W / 2 + 0.09, floor_z + 0.09), (-CABIN_W / 2 + 0.09, rim_z),
               (-CABIN_W / 2, rim_z)]
    b.slab('metal', CORAL, outline, CABIN_D, center=(0, 0, 0), bevel=0.02)
    # Seat bench along the back wall.
    b.box('cloth', srgb(0xFFE3D0), (0, CABIN_D / 2 - 0.22, floor_z + 0.35), (CABIN_W - 0.3, 0.4, 0.42), 0.02)
    b.box('cloth', srgb(0xFFE3D0), (0, CABIN_D / 2 - 0.3, floor_z + 0.7), (CABIN_W - 0.3, 0.1, 0.5), 0.02, rotate=(-0.25, 0, 0))
    # Hanger rods from the pivot to the back rim corners.
    for x in (-0.75, 0.75):
        strut(b, 'steel', STEEL_DARK, (0, 0, 0), (x, CABIN_D / 2 - 0.1, rim_z), 0.07, 0.07, bevel=0.015)
    # Safety bar across the open (-Y) front.
    bar_z = floor_z + 0.75
    for x in (-CABIN_W / 2 + 0.12, CABIN_W / 2 - 0.12):
        strut(b, 'steel', STEEL, (x, -CABIN_D / 2 + 0.05, floor_z + 0.1), (x, -CABIN_D / 2 + 0.05, bar_z), 0.045, 0.045, bevel=0.01)
    b.tube('steel', STEEL, [(-CABIN_W / 2 + 0.12, -CABIN_D / 2 + 0.05, bar_z), (CABIN_W / 2 - 0.12, -CABIN_D / 2 + 0.05, bar_z)], 0.05, steps=8)
    # Canopy posts and roof, close above the tub rim like a real gondola parasol.
    posts = [(-CABIN_W / 2 + 0.15, -CABIN_D / 2 + 0.15), (CABIN_W / 2 - 0.15, -CABIN_D / 2 + 0.15),
             (-CABIN_W / 2 + 0.15, CABIN_D / 2 - 0.15), (CABIN_W / 2 - 0.15, CABIN_D / 2 - 0.15)]
    canopy_z = rim_z + 0.55
    for x, y in posts:
        strut(b, 'steel', STEEL_DARK, (x, y, rim_z - 0.05), (x, y, canopy_z - 0.06), 0.045, 0.045, bevel=0.01)
    stripe_w = (CABIN_W + 0.15) / 5
    for i in range(5):
        x0 = -(CABIN_W + 0.15) / 2 + stripe_w * i
        tint = CREAM if i % 2 == 0 else ROSE
        b.box('weave', tint, (x0 + stripe_w / 2, 0, canopy_z), (stripe_w, CABIN_D + 0.2, 0.08), 0.02, rotate=(0, 0, 0))
    b.box('metal', WHITE, (0, 0, canopy_z + 0.1), (CABIN_W + 0.2, CABIN_D + 0.25, 0.04), 0.012)
    strut(b, 'steel', STEEL_DARK, (0, 0, canopy_z), (0, 0, canopy_z + 0.22), 0.04, 0.04, bevel=0.01)
    obj = b.finish(parent=parent)
    obj['radius'] = WHEEL_R + 0.3
    obj['count'] = N_SPOKE
    return obj


# ---------------------------------------------------------------- coaster

COASTER_CTRL = [(-22, 2.2), (-13, 2.6), (-7, 8.6), (-1, 14.0), (2, 13.6), (7, 9.2), (13, 2.6), (17, 3.3), (22, 5.6)]
GAUGE = 0.55


def coaster_z(x):
    for i in range(len(COASTER_CTRL) - 1):
        x0, z0 = COASTER_CTRL[i]
        x1, z1 = COASTER_CTRL[i + 1]
        if x <= x0:
            return z0
        if x0 <= x <= x1:
            t = (x - x0) / (x1 - x0)
            t = t * t * (3 - 2 * t)
            return z0 + (z1 - z0) * t
    return COASTER_CTRL[-1][1]


def coaster_path(step=1.0):
    n = int(44 / step) + 1
    return [(-22 + i * step, coaster_z(-22 + i * step)) for i in range(n)]


def build_bent(b, x, top_z, y_half=0.62):
    """A support tower under the track at x, from the ground to just under the rails."""
    if top_z < 1.6:
        for y in (-y_half, y_half):
            strut(b, 'timber', TIMBER_WEATHER, (x, y, 0), (x, y, top_z), 0.26, 0.22, bevel=0.02)
        strut(b, 'timber', TIMBER, (x, -y_half, top_z * 0.5), (x, y_half, top_z * 0.5), 0.14, 0.14, bevel=0.015)
        return
    bays = max(2, int(top_z / 3.2))
    for y in (-y_half, y_half):
        strut(b, 'timber', TIMBER_WEATHER, (x, y, 0), (x, y, top_z), 0.3, 0.26, bevel=0.025)
    for i in range(bays + 1):
        z = top_z * i / bays
        strut(b, 'timber', TIMBER, (x, -y_half, z), (x, y_half, z), 0.14, 0.12, bevel=0.015)
    for i in range(bays):
        z0, z1 = top_z * i / bays, top_z * (i + 1) / bays
        if i % 2 == 0:
            strut(b, 'timber', TIMBER, (x, -y_half, z0), (x, y_half, z1), 0.1, 0.08, bevel=0.012)
        else:
            strut(b, 'timber', TIMBER, (x, y_half, z0), (x, -y_half, z1), 0.1, 0.08, bevel=0.012)
    # Lateral bracing to the neighbouring bent plane, front and back.
    for sy in (-y_half, y_half):
        strut(b, 'timber', TIMBER_WEATHER, (x - 1.6, sy, 0), (x, sy, top_z * 0.3), 0.14, 0.12, bevel=0.015)


def build_coaster():
    b = Build('coaster')
    path = coaster_path(1.0)
    rail_r = 0.075
    for side in (-GAUGE, GAUGE):
        b.tube('steel', STEEL, [(x, side, z + 0.15) for x, z in path], rail_r, steps=7)
    for x, z in path[::3]:
        strut(b, 'steel', STEEL_DARK, (x, -GAUGE, z + 0.15), (x, GAUGE, z + 0.15), 0.06, 0.05, bevel=0.012)
    for x, z in path[1::6]:
        b.box('timber', TIMBER, (x, 0, z + 0.04), (0.9, GAUGE * 2 + 0.3, 0.1), 0.012)
    bent_xs = list(range(-20, 23, 4))
    for x in bent_xs:
        build_bent(b, float(x), coaster_z(x) + 0.05)
    bulbs(b, [(x, GAUGE + 0.12, z + 0.2) for x, z in path[::5]], size=0.08, finish='lamp', tint=srgb(0xFFE3A0))
    bulbs(b, [(x, -GAUGE - 0.12, z + 0.2) for x, z in path[2::5]], size=0.08, finish='lamp', tint=srgb(0xFFE3A0))
    obj = b.finish()
    obj['path'] = [[round(x, 2), round(z, 2)] for x, z in path]
    return obj


def build_coaster_train(parent):
    """Origin at the front car's rail contact point; cars extend in +X, facing -X."""
    b = Build('coaster_train')
    car_len, gap, cars = 1.55, 0.3, 4
    for c in range(cars):
        cx = -(c * (car_len + gap)) - car_len / 2
        tint = CORAL if c % 2 == 0 else TEAL
        b.box('metal', tint, (cx, 0, 0.42), (car_len, 1.0, 0.5), 0.03)
        b.box('gloss', srgb(0xFFF6E8), (cx, 0, 0.72), (car_len - 0.2, 0.86, 0.12), 0.02)
        for side in (-0.52, 0.52):
            strut(b, 'steel', STEEL, (cx - car_len / 2 + 0.1, side, 0.68), (cx + car_len / 2 - 0.1, side, 0.68), 0.03, 0.03, bevel=0.008)
        for dx in (-car_len / 2 + 0.18, car_len / 2 - 0.18):
            for dy in (-0.45, 0.45):
                b.box('rubber', srgb(0x1C1C1C), (cx + dx, dy, 0.14), (0.22, 0.12, 0.22), 0.02)
        if c < cars - 1:
            strut(b, 'steel', STEEL_DARK, (cx - car_len / 2, 0, 0.3), (cx - car_len / 2 - gap, 0, 0.3), 0.06, 0.06, bevel=0.012)
    nose_x = -car_len / 2
    b.box('metal', CORAL, (nose_x - 0.28, 0, 0.5), (0.4, 0.75, 0.42), 0.04, rotate=(0, -0.55, 0))
    obj = b.finish(parent=parent)
    start_x, start_z = coaster_path(1.0)[0]
    obj.location = (start_x, 0, start_z + 0.225)
    return obj


# ---------------------------------------------------------------- drop_tower

def build_drop_tower():
    b = Build('drop_tower')
    tower_h = 21.0
    for x in (-0.55, 0.55):
        for y in (-0.55, 0.55):
            strut(b, 'steel', STEEL_DARK, (x, y, 0), (x * 0.3, y * 0.3, tower_h), 0.22, 0.18, bevel=0.02)
    bays = 11
    for i in range(bays):
        z0, z1 = tower_h * i / bays, tower_h * (i + 1) / bays
        s0, s1 = 0.55 * (1 - 0.7 * i / bays), 0.55 * (1 - 0.7 * (i + 1) / bays)
        corners0 = [(-s0, -s0), (s0, -s0), (s0, s0), (-s0, s0)]
        corners1 = [(-s1, -s1), (s1, -s1), (s1, s1), (-s1, s1)]
        for k in range(4):
            x0, y0 = corners0[k]
            x1, y1 = corners1[k]
            if k == 0 or k == 2:
                strut(b, 'steel', STEEL, (x0, y0, z0), (corners1[(k + 1) % 4][0], corners1[(k + 1) % 4][1], z1),
                      0.05, 0.05, bevel=0.012)
            else:
                strut(b, 'steel', STEEL, (corners0[(k - 1) % 4][0], corners0[(k - 1) % 4][1], z0), (x1, y1, z1),
                      0.05, 0.05, bevel=0.012)
        strut(b, 'steel', STEEL_DARK, corners0[0] + (z0,), corners0[2] + (z0,), 0.045, 0.045, bevel=0.01)
    # Neon spine running the height of the tower.
    for a in range(2):
        ang = math.pi / 4 + a * math.pi
        b.tube('neon', srgb(0xFF5FA8), [(0.42 * math.cos(ang) * (1 - 0.55 * k / 20), 0.42 * math.sin(ang) * (1 - 0.55 * k / 20), tower_h * k / 20) for k in range(21)], 0.05, steps=6)
    bulbs(b, [(0, 0.5, z) for z in [tower_h * i / 7 for i in range(8)]], size=0.1, finish='lamp')
    # Base housing with queue and brake fins.
    b.box('metal', STEEL_DARK, (0, 0, 1.0), (1.9, 1.9, 2.0), 0.03, dense=0.5)
    for x in (-0.6, 0.6):
        b.box('steel', STEEL, (x, 0, 3.0), (0.1, 0.9, 1.2), 0.012)
    obj = b.finish()
    return obj


def build_drop_ring(parent):
    b = Build('drop_ring')
    ring_r = 0.95
    ring_torus_z(b, 'steel', STEEL, ring_r, 0.08, 0, n_small=8, n_big=24)
    for i in range(6):
        a = 2 * math.pi * i / 6
        p0 = (ring_r * math.cos(a), ring_r * math.sin(a), 0)
        p1 = (0.3 * math.cos(a), 0.3 * math.sin(a), -0.5)
        strut(b, 'steel', STEEL_DARK, p0, p1, 0.07, 0.07, bevel=0.015)
        seat_a = 2 * math.pi * (i + 0.5) / 6
        sx, sy = ring_r * 0.85 * math.cos(seat_a), ring_r * 0.85 * math.sin(seat_a)
        b.box('cloth', srgb(0xFFE3D0), (sx, sy, -0.75), (0.5, 0.5, 0.5), 0.03, rotate=(0, 0, seat_a))
    b.lathe('steel', STEEL_DARK, [(0.08, -0.55), (0.3, -0.55), (0.3, 0.1), (0.08, 0.1)], center=(0, 0, 0), axis='Z', steps=14)
    bulbs(b, [(ring_r * math.cos(2 * math.pi * i / 8), ring_r * math.sin(2 * math.pi * i / 8), 0.1) for i in range(8)],
          size=0.07, finish='lamp')
    obj = b.finish(parent=parent)
    obj.location = (0, 0, 16.0)
    return obj


def test_wheel(preview):
    wheel = build_wheel_static()
    rotor = build_wheel_rotor(wheel)
    cabin = build_wheel_cabin(wheel)
    print('TRIS wheel', triangles([wheel, rotor, cabin]), file=sys.stderr)

    # Preview-only instances of the cabin around the rim; not exported, and not baked (shared mesh data).
    if preview:
        radius = cabin['radius']
        for i in range(cabin['count']):
            a = 2 * math.pi * i / cabin['count'] - math.pi / 2
            for y in (RIM_Y, -RIM_Y):
                twin = cabin.copy()
                twin.name = f'wheel_cabin_preview_{i}_{y}'
                bpy.context.scene.collection.objects.link(twin)
                twin.location = (radius * math.cos(a), y, HUB_Z + radius * math.sin(a))
                twin.rotation_euler = (0, 0, 0)

    relight()
    render(f'{PREVIEW}/wheel_sunset_far.png', (0, 0, 13), 48, -45, 18, lens=35)
    render(f'{PREVIEW}/wheel_sunset_hero.png', (0, 0, 13), 30, -35, 14, lens=40)
    render(f'{PREVIEW}/wheel_sunset_near.png', (0, 2, 2), 9, -50, 10, lens=45)
    render(f'{PREVIEW}/wheel_cabin_close.png', (0, -RIM_Y, HUB_Z - WHEEL_R), 4.5, -20, 10, lens=50, ground=None)
    relight(dusk=True)
    render(f'{PREVIEW}/wheel_dusk_far.png', (0, 0, 13), 30, -35, 14, lens=40)
    render(f'{PREVIEW}/wheel_dusk_hero.png', (0, 0, 13), 22, -40, 16, lens=42)
    return [wheel]


def test_coaster(preview):
    coaster = build_coaster()
    train = build_coaster_train(coaster)
    print('TRIS coaster', triangles([coaster, train]), file=sys.stderr)
    relight()
    render(f'{PREVIEW}/coaster_sunset_far.png', (0, 0, 7), 40, -30, 16, lens=35)
    render(f'{PREVIEW}/coaster_sunset_near.png', (-22, 0, 2), 10, -40, 12, lens=45)
    render(f'{PREVIEW}/coaster_train_close.png', (-22, 0, coaster_z(-22) + 0.6), 6, -35, 12, lens=50)
    relight(dusk=True)
    render(f'{PREVIEW}/coaster_dusk_far.png', (0, 0, 7), 40, -30, 16, lens=35)
    return [coaster]


def test_drop_tower(preview):
    tower = build_drop_tower()
    ring = build_drop_ring(tower)
    print('TRIS drop_tower', triangles([tower, ring]), file=sys.stderr)
    relight()
    render(f'{PREVIEW}/drop_sunset_far.png', (0, 0, 9), 26, -30, 10, lens=35)
    render(f'{PREVIEW}/drop_sunset_near.png', (0, 0, 2), 8, -40, 8, lens=45)
    relight(dusk=True)
    render(f'{PREVIEW}/drop_dusk_far.png', (0, 0, 9), 26, -30, 10, lens=35)
    return [tower]


ASSET_TESTS = {
    'wheel': test_wheel,
    'coaster': test_coaster,
    'drop_tower': test_drop_tower,
}


# ---------------------------------------------------------------- carousel

CAROUSEL_R = 4.5


def build_carousel():
    b = Build('carousel')
    deck_r = CAROUSEL_R
    roof_r = deck_r + 0.9
    eave_z = 4.6
    peak_z = 6.6
    n_post = 8

    # Low kerb around the deck.
    b.lathe('plaster', CREAM, [(deck_r - 0.1, 0), (deck_r + 0.15, 0), (deck_r + 0.15, 0.22), (deck_r - 0.1, 0.22)],
            center=(0, 0, 0), steps=36, axis='Z')

    # Posts, leaning in slightly like a pavilion tent.
    for i in range(n_post):
        a = 2 * math.pi * i / n_post
        base = (roof_r * 0.92 * math.cos(a), roof_r * 0.92 * math.sin(a), 0.22)
        top = (roof_r * 0.8 * math.cos(a), roof_r * 0.8 * math.sin(a), eave_z)
        tint = GOLD if i % 2 == 0 else CREAM
        strut(b, 'metal', tint, base, top, 0.16, 0.16, bevel=0.02)
        b.lathe('gloss', GOLD, [(0.02, 0), (0.1, 0), (0.1, 0.1), (0.02, 0.18)], center=top, steps=10, axis='Z')

    # Scalloped striped canopy: conical roof plus a valance ring with alternating triangular flaps.
    ring_torus_z(b, 'metal', STEEL_DARK, roof_r * 0.82, 0.1, eave_z, n_small=6, n_big=n_post * 3)
    n_panel = n_post * 2
    for i in range(n_panel):
        a0 = 2 * math.pi * i / n_panel
        a1 = 2 * math.pi * (i + 1) / n_panel
        am = (a0 + a1) / 2
        rim0 = Vector((roof_r * 0.8 * math.cos(a0), roof_r * 0.8 * math.sin(a0), eave_z))
        rim1 = Vector((roof_r * 0.8 * math.cos(a1), roof_r * 0.8 * math.sin(a1), eave_z))
        apex = Vector((0, 0, peak_z))
        tint = CORAL if i % 2 == 0 else CREAM
        b.quad('weave', tint, [rim0, rim1, apex])
        # Scalloped valance flap hanging just below the eave.
        tip = Vector((roof_r * 0.84 * math.cos(am), roof_r * 0.84 * math.sin(am), eave_z - 0.35))
        b.quad('weave', ROSE if i % 2 == 0 else TEAL, [rim0, rim1, tip])
    b.lathe('gloss', GOLD, [(0.0, peak_z), (0.22, peak_z - 0.05), (0.06, peak_z + 0.55)], center=(0, 0, 0), steps=12, axis='Z')
    bulbs(b, [(roof_r * 0.83 * math.cos(2 * math.pi * i / 24), roof_r * 0.83 * math.sin(2 * math.pi * i / 24), eave_z - 0.05)
              for i in range(24)], size=0.09, finish='lamp')

    # Mirrored centre drum (stationary machine housing behind the horses).
    b.lathe('chrome', WHITE, [(0, 0.1), (1.1, 0.1), (1.1, 2.6), (0, 2.6)], center=(0, 0, 0.22), steps=28, axis='Z', caps=True)
    for i in range(10):
        a = 2 * math.pi * i / 10
        b.box('paint', PLUM if i % 2 == 0 else GOLD, (1.12 * math.cos(a), 1.12 * math.sin(a), 1.4), (0.08, 0.5, 1.4), 0.015,
              rotate=(0, 0, a))
    obj = b.finish()
    return obj


def build_horse(b, center, a, tint):
    """A simplified galloping-pose horse. `a` is the carousel angle; F is the direction of travel."""
    F = Vector((math.cos(a + math.pi / 2), math.sin(a + math.pi / 2), 0))
    S = Vector((math.cos(a), math.sin(a), 0))

    def p(f, s, z):
        return tuple(center + F * f + S * s + Vector((0, 0, z)))

    hide = srgb(0xF4EADD)
    dark = srgb(0x3A2A24)
    hip, shoulder = p(-0.46, 0, 0), p(0.42, 0, 0.1)
    strut(b, 'gloss', tint, hip, shoulder, 0.4, 0.44, bevel=0.05)
    neck_base = p(0.46, 0, 0.26)
    neck_top = p(0.68, 0, 0.78)
    strut(b, 'gloss', tint, neck_base, neck_top, 0.26, 0.3, bevel=0.04)
    snout = p(1.02, 0, 0.9)
    strut(b, 'gloss', hide, neck_top, snout, 0.2, 0.22, bevel=0.03)
    strut(b, 'cloth', dark, p(0.5, 0, 0.5), p(0.68, 0, 0.98), 0.05, 0.1, bevel=0.015)
    strut(b, 'cloth', dark, p(-0.4, 0, 0.18), p(-0.62, 0, -0.3), 0.07, 0.07, bevel=0.015)
    b.box('weave', srgb(0xF2F0EC), p(-0.02, 0, 0.38), (0.5, 0.48, 0.1), 0.02, rotate=(0, 0, a + math.pi / 2))
    for fx, fz0, fz1 in ((0.32, -0.1, -0.95), (-0.34, -0.1, -0.95)):
        for s in (-0.14, 0.14):
            strut(b, 'gloss', hide, p(fx, s, fz0), p(fx * 1.35, s, fz1), 0.08, 0.07, bevel=0.014)


def build_carousel_ring(parent):
    b = Build('carousel_ring')
    deck_r = CAROUSEL_R
    b.lathe('planks', TIMBER, [(0, 0), (deck_r, 0), (deck_r, 0.2), (0, 0.2)], center=(0, 0, 0), steps=32, axis='Z', caps=True)
    n_horse = 12
    pole_r = deck_r * 0.68
    for i in range(n_horse):
        a = 2 * math.pi * i / n_horse
        px, py = pole_r * math.cos(a), pole_r * math.sin(a)
        bob = 0.3 * math.sin(a * 2)
        pole_top = 3.3 + bob
        b.tube('chrome', WHITE, [(px, py, 0.2), (px, py, pole_top)], 0.05, steps=8)
        tint = CORAL if i % 3 == 0 else (TEAL if i % 3 == 1 else GOLD)
        body_z = 1.15 + bob * 0.6
        build_horse(b, Vector((px, py, body_z)), a, tint)
    obj = b.finish(parent=parent)
    return obj


def test_carousel(preview):
    carousel = build_carousel()
    ring = build_carousel_ring(carousel)
    print('TRIS carousel', triangles([carousel, ring]), file=sys.stderr)
    relight()
    render(f'{PREVIEW}/carousel_sunset_far.png', (0, 0, 2.8), 16, -30, 14, lens=35)
    render(f'{PREVIEW}/carousel_sunset_near.png', (3, -2, 1.6), 6, -40, 10, lens=45)
    relight(dusk=True)
    render(f'{PREVIEW}/carousel_dusk_far.png', (0, 0, 2.8), 16, -30, 14, lens=35)
    return [carousel]


# ---------------------------------------------------------------- amusement_pier

def build_amusement_pier():
    b = Build('amusement_pier')
    half_len = 45.0
    deck_z = 3.2
    half_w = 4.0

    b.box('planks', TIMBER_WEATHER, (0, 0, deck_z), (half_len * 2, half_w * 2, 0.35), 0.015, dense=5.0)
    pile_xs = list(range(int(-half_len + 2), int(half_len - 1), 4))
    for x in pile_xs:
        for y in (-half_w + 0.4, half_w - 0.4):
            strut(b, 'timber', TIMBER_WEATHER, (x, y, -3.2), (x, y, deck_z - 0.1), 0.22, 0.22, bevel=0.02)
        strut(b, 'timber', TIMBER, (x, -half_w + 0.4, 0.4), (x, half_w - 0.4, 0.4), 0.1, 0.08, bevel=0.012)

    # Railings along both edges.
    for y in (-half_w + 0.05, half_w - 0.05):
        for x in range(int(-half_len + 1), int(half_len), 5):
            strut(b, 'steel', STEEL_DARK, (x, y, deck_z + 0.18), (x, y, deck_z + 0.85), 0.03, 0.03, bevel=0.008)
        strut(b, 'steel', STEEL_DARK, (-half_len + 1, y, deck_z + 0.85), (half_len - 1, y, deck_z + 0.85), 0.025, 0.025, bevel=0.008)

    # A scatter of small sheds and tents along the deck.
    shed_specs = [(-36, CORAL, 'siding'), (-26, TEAL, 'siding'), (-6, CREAM, 'weave'), (14, ROSE, 'weave'), (32, GOLD, 'siding')]
    for x, tint, finish in shed_specs:
        w, d, h = 2.6, 2.2, 1.8
        b.box(finish, tint, (x, -half_w + 1.4, deck_z + 0.2 + h / 2), (w, d, h), 0.03)
        if finish == 'weave':
            b.lathe('weave', tint, [(0, 0), (1.7, 0), (0, 1.1)], center=(x, -half_w + 1.4, deck_z + 0.2 + h), steps=10, axis='Z')
        else:
            b.box('metal', STEEL_DARK, (x, -half_w + 1.4, deck_z + 0.2 + h + 0.12), (w + 0.3, d + 0.3, 0.12), 0.02)

    # Tiny ferris wheel silhouette near one end.
    wx, wr = -half_len + 7, 3.2
    strut(b, 'steel', STEEL_DARK, (wx, 0, deck_z), (wx, 0, deck_z + wr + 0.6), 0.16, 0.16, bevel=0.02)
    ring_torus(b, 'steel', STEEL, wr, 0.06, 0, n_small=5, n_big=20, center=(wx, 0, deck_z + wr + 0.6))
    for i in range(8):
        aa = 2 * math.pi * i / 8
        strut(b, 'steel', STEEL_DARK, (wx, 0, deck_z + wr + 0.6), (wx, wr * math.sin(aa), deck_z + wr + 0.6 + wr * math.cos(aa)),
              0.03, 0.03, bevel=0.008)
    bulbs(b, [(wx, wr * math.sin(2 * math.pi * i / 12), deck_z + wr + 0.6 + wr * math.cos(2 * math.pi * i / 12)) for i in range(12)],
          size=0.1, finish='lamp')

    # Tiny coaster outline near the other end.
    cx0 = half_len - 22
    coaster_pts = [(cx0, deck_z + 0.3), (cx0 + 4, deck_z + 3.2), (cx0 + 8, deck_z + 0.6), (cx0 + 12, deck_z + 2.4),
                   (cx0 + 16, deck_z + 0.3)]
    b.tube('steel', STEEL, [(x, 1.0, z) for x, z in coaster_pts], 0.06, steps=5)
    for x, z in coaster_pts:
        strut(b, 'timber', TIMBER_WEATHER, (x, 1.0, deck_z), (x, 1.0, z), 0.12, 0.12, bevel=0.015)
    bulbs(b, [(x, 1.0, z + 0.15) for x, z in coaster_pts], size=0.1, finish='lamp')

    bulbs(b, [(x, -half_w + 0.05, deck_z + 0.85) for x in range(int(-half_len + 1), int(half_len), 6)], size=0.09, finish='lamp')
    obj = b.finish()
    return obj


def test_pier(preview):
    pier = build_amusement_pier()
    print('TRIS pier', triangles([pier]), file=sys.stderr)
    relight()
    render(f'{PREVIEW}/pier_sunset_far.png', (0, 0, 2), 90, -20, 8, lens=40)
    render(f'{PREVIEW}/pier_sunset_mid.png', (-30, -8, 4), 40, -35, 10, lens=45)
    relight(dusk=True)
    render(f'{PREVIEW}/pier_dusk_far.png', (0, 0, 2), 90, -20, 8, lens=40)
    return [pier]


# ---------------------------------------------------------------- boats

def build_hull(b, length, beam, draft, deck_z, tint, finish='gloss'):
    """A simple symmetric hull: bow pointed toward -Y, stern flat, lofted from keel to deck."""
    bow, stern = -length * 0.55, length * 0.45
    stations = [bow, bow + length * 0.14, bow + length * 0.4, 0.0, stern * 0.6, stern]
    widths = [0.02, 0.55, 0.95, 1.0, 0.85, 0.3]
    rings = []
    for sx, w in zip(stations, widths):
        half_b = beam / 2 * w
        rings.append([(-half_b, sx, deck_z), (-half_b * 0.75, sx, deck_z - draft), (0, sx, deck_z - draft * 1.12),
                      (half_b * 0.75, sx, deck_z - draft), (half_b, sx, deck_z)])
    # loft() sweeps rings in the order given; reinterpret (x,y,z) tuples directly as points.
    pts_rings = [[(p[0], p[1], p[2]) for p in ring] for ring in rings]
    b.loft(finish, tint, pts_rings, caps=True, closed=False)


def build_sailboat_a():
    b = Build('sailboat_a')
    length, beam = 7.0, 2.2
    build_hull(b, length, beam, 0.85, 0.35, srgb(0xF4EADD))
    b.box('timber', TIMBER, (0, -0.3, 0.5), (0.5, length * 0.85, 0.06), 0.012)
    mast_h = 9.0
    b.tube('metal', WHITE, [(0, -0.2, 0.45), (0, -0.2, mast_h)], 0.08, steps=8)
    boom_len = 2.6
    b.tube('metal', WHITE, [(0, -0.2, 1.1), (0, -0.2 + boom_len, 1.1)], 0.05, steps=6)
    # Mainsail with real camber: bulge the mid control points to leeward (+X).
    camber = 0.55
    main_pts = [(0, -0.2, 1.1), (0, -0.2, mast_h - 0.3), (0, -0.2 + boom_len, 1.1)]
    steps_s = 10
    luff = [lerp(main_pts[0], main_pts[1], t / steps_s) for t in range(steps_s + 1)]
    leech_target = main_pts[2]
    verts_top, verts_bot = [], []
    for i, p in enumerate(luff):
        t = i / steps_s
        tip = lerp(p, leech_target, 1.0)
        bow_pt = lerp(p, tip, 0.5) + Vector((camber * math.sin(math.pi * (1 - t) ** 0.6), 0, 0))
        verts_top.append(p)
        verts_bot.append(bow_pt if i < steps_s else tip)
    quad_strip = []
    for i in range(steps_s):
        quad_strip.append((verts_top[i], verts_top[i + 1], verts_bot[i + 1] if i + 1 < steps_s else leech_target, verts_bot[i]))
    for q in quad_strip:
        b.quad('cloth', srgb(0xFFF8EE), [tuple(v) for v in q])
    # Jib (foresail), flat triangle from bow to mast.
    jib_tip = (0, -0.2, mast_h * 0.55)
    jib_bow = (0, bow_tip_y(length), 0.6)
    b.quad('cloth', srgb(0xFFF8EE), [(0, -0.2, 0.5), jib_tip, jib_bow])
    for y0, y1 in [(-0.2, bow_tip_y(length))]:
        b.tube('steel', STEEL, [(0, y0, mast_h - 0.2), (0, y1, 0.55)], 0.015, steps=4)
    for side in (-0.9, 0.9):
        b.tube('steel', STEEL, [(0, -0.2, mast_h - 0.3), (side, length * 0.25, 0.4)], 0.015, steps=4)
    obj = b.finish()
    return obj


def bow_tip_y(length):
    return -length * 0.55 + 0.1


def build_sailboat_b():
    b = Build('sailboat_b')
    length, beam = 5.0, 1.7
    build_hull(b, length, beam, 0.5, 0.3, TEAL)
    mast_h = 5.6
    b.tube('metal', WHITE, [(0, -0.1, 0.35), (0, -0.1, mast_h)], 0.05, steps=6)
    tip = (0, -0.1, mast_h - 0.15)
    foot_a = (0, -0.1 + 2.2, 0.55)
    pole = (0.1, -0.1 + 1.0, mast_h * 0.55)
    n_stripe = 6
    for i in range(n_stripe):
        t0, t1 = i / n_stripe, (i + 1) / n_stripe
        tint = ROSE if i % 2 == 0 else CREAM
        p0 = lerp(tip, foot_a, t0) + Vector((math.sin(math.pi * t0) * 0.7, 0, 0))
        p1 = lerp(tip, foot_a, t1) + Vector((math.sin(math.pi * t1) * 0.7, 0, 0))
        b.quad('weave', tint, [tip, p1, p0] if i == 0 else [p0, p1, foot_a] if i == n_stripe - 1 else [tip, p1, p0])
    for side in (-0.6, 0.6):
        b.tube('steel', STEEL, [(0, -0.1, mast_h - 0.1), (side, 1.0, 0.4)], 0.012, steps=4)
    b.box('timber', TIMBER, (0, 0.3, 0.42), (0.35, length * 0.6, 0.04), 0.01)
    obj = b.finish()
    return obj


def build_yacht():
    b = Build('yacht')
    length, beam = 14.0, 3.6
    build_hull(b, length, beam, 1.3, 0.9, WHITE, finish='gloss')
    b.box('gloss', WHITE, (0, -1.2, 1.55), (beam * 0.82, length * 0.42, 1.3), 0.05, dense=0.6)
    b.box('window', srgb(0xFFE8B0), (0, -1.2, 1.95), (beam * 0.7, length * 0.4, 0.4), 0.02)
    b.box('gloss', srgb(0xE7E2D8), (0, -2.6, 2.3), (beam * 0.6, length * 0.2, 0.6), 0.04)
    b.box('window', srgb(0xFFE8B0), (0, -2.6, 2.5), (beam * 0.5, length * 0.18, 0.25), 0.015)
    for x in (-beam * 0.35, beam * 0.35):
        strut(b, 'steel', STEEL, (x, -3.6, 1.35), (x, 1.0, 1.35), 0.02, 0.02, bevel=0.006)
    b.tube('steel', STEEL, [(0, -0.4, 2.9), (0, -0.4, 4.2)], 0.09, steps=8)
    b.box('metal', NAVY, (0, -0.4, 4.35), (0.5, 0.9, 0.12), 0.02)
    obj = b.finish()
    return obj


def build_buoy():
    b = Build('buoy')
    b.lathe('plaster', srgb(0xFF4F3A), [(0, -0.5), (0.35, -0.45), (0.4, -0.05), (0.3, 0.3), (0.08, 0.55), (0.08, 0.72)],
            center=(0, 0, 0), steps=16, axis='Z', caps=True)
    for i in range(6):
        a = 2 * math.pi * i / 6
        if i % 2 == 0:
            b.box('plaster', WHITE, (0.33 * math.cos(a), 0.33 * math.sin(a), 0.05), (0.1, 0.1, 0.5), 0.01, rotate=(0, 0, a))
    b.lathe('chrome', WHITE, [(0.0, 0.72), (0.06, 0.72), (0.06, 0.78), (0.0, 0.8)], center=(0, 0, 0), steps=10, axis='Z')
    bulbs(b, [(0, 0, 0.86)], size=0.12, finish='lamp')
    obj = b.finish()
    return obj


def test_boats(preview):
    a = build_sailboat_a()
    bb = build_sailboat_b()
    y = build_yacht()
    buoy = build_buoy()
    print('TRIS boats', triangles([a, bb, y, buoy]), file=sys.stderr)
    # Layout offsets are for this contact-sheet render only; each root keeps an identity
    # transform for export (origin at its own waterline centre).
    if preview:
        bb.location = (6, 0, 0)
        y.location = (-10, 0, 0)
        buoy.location = (0, 6, 0)
    relight()
    render(f'{PREVIEW}/boats_sunset_far.png', (-2, 3, 1), 22, -30, 12, lens=35)
    render(f'{PREVIEW}/sailboat_a_near.png', (0, 0, 2), 9, -35, 10, lens=45)
    render(f'{PREVIEW}/yacht_near.png', (-10 if preview else 0, 0, 1.5), 11, -40, 10, lens=40)
    relight(dusk=True)
    render(f'{PREVIEW}/boats_dusk_far.png', (-2, 3, 1), 22, -30, 12, lens=35)
    if preview:
        bb.location = (0, 0, 0)
        y.location = (0, 0, 0)
        buoy.location = (0, 0, 0)
    return [a, bb, y, buoy]


ASSET_TESTS['boats'] = test_boats
ASSET_TESTS['pier'] = test_pier
ASSET_TESTS['carousel'] = test_carousel


def main():
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    preview = 'preview' in args
    names = [a for a in args if a in ASSET_TESTS] or list(ASSET_TESTS)
    kit.reset()
    objs = []
    for name in names:
        objs += ASSET_TESTS[name](preview)
    if not preview:
        # Assets share the origin, so hide the others or they occlude each other.
        families = {obj: {obj, *obj.children_recursive} for obj in objs}
        for obj, family in families.items():
            for other in families:
                for item in families[other]:
                    item.hide_render = item not in family
            bake_occlusion([obj, *obj.children_recursive], floor=obj.name not in ('sailboat_a', 'sailboat_b', 'yacht', 'buoy', 'amusement_pier'))
        for family in families.values():
            for item in family:
                item.hide_render = False
        export(OUT, objs)


if __name__ == '__main__':
    main()
