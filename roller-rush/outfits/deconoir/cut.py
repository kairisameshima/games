"""Deco Noir: a longline bralette with a ladder back, satin tap shorts and a gilded fan."""
import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
import rig
import trims
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.suits import strap
from outfits.shared.uniform import remove_skin_under_shorts, tight_shorts
from sew import blend, borrow_weights

APEX_X = 0.062
BAND_BOTTOM, BAND_TOP = 0.995, 1.120
CUP_PEAK, BACK_TOP = 1.245, 1.170
WINDOW_HALF, WINDOW_LOW, WINDOW_HIGH = 0.040, 1.016, 1.150
RAIL_X = WINDOW_HALF - 0.003
SHORTS_TOP, SHORTS_HEM = 0.955, 0.780
CUFF_HEIGHT = 0.050


def cup_shape(ax: np.ndarray) -> np.ndarray:
    """0 at the centre, rising to 1 at the apex of a cup, and back to 0 beyond it."""
    return rig.smoothstep(0.0, APEX_X, ax) * rig.smoothstep(APEX_X * 2.1, APEX_X, ax)


def bra_opening(co: np.ndarray) -> np.ndarray:
    """A solid band from the waist to the bust, rising into two cups with a plunging gap between
    them, and a narrow window cut from the middle of the back for the laddered straps."""
    x, y, z = co.T
    ax = np.abs(x)
    front = rig.smoothstep(0.03, -0.035, y)
    upper_front = BAND_TOP + (CUP_PEAK - BAND_TOP) * cup_shape(ax)
    upper = upper_front * front + BACK_TOP * (1 - front)
    top_bottom = np.minimum(upper - z, z - BAND_BOTTOM)
    window = np.where(y > 0, np.maximum(np.maximum(ax - WINDOW_HALF, WINDOW_LOW - z), z - WINDOW_HIGH), 1.0)
    return np.minimum(top_bottom, window)


def bralette() -> bpy.types.Object:
    return tailor.fitted('bralette', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0040, opening=bra_opening, frames=0)


def bralette_edges(suit: bpy.types.Object) -> list[bpy.types.Object]:
    """Gold piping around the hem, the cups and the ladder window."""
    edges = []
    for loop in tailor.loops(suit):
        mean = loop.mean(0)
        axis = np.array([0, 1.0, 0]) if mean[1] > 0 and np.ptp(loop[:, 0]) < 0.110 else np.array([0, -0.32, 0.95])
        edges.append(tailor.tape('bandEdge', 'collar', loop, axis, 0.0062, 0.0026, 96))
    return sewn_to(suit, edges, 3)


def harness_straps(tree) -> list[bpy.types.Object]:
    """From the inner top of each cup, over the shoulder and down the back to the top of the ladder."""
    out = []
    for s in (-1, 1):
        points = [(s * APEX_X, -0.145, 1.220), (s * APEX_X, -0.11, 1.242), (s * 0.058, -0.06, 1.275),
                  (s * 0.052, -0.01, 1.298), (s * 0.052, 0.045, 1.302), (s * 0.047, 0.090, 1.248),
                  (s * RAIL_X, 0.082, WINDOW_HIGH - 0.006)]
        out.append(strap(tree, points, 0.0065))
    return out


def ladder_back(tree) -> list[bpy.types.Object]:
    """Two vertical rails bridging the window, crossed by five horizontal rungs."""
    out = []
    for s in (-1, 1):
        points = [(s * RAIL_X, 0.070, z) for z in np.linspace(WINDOW_LOW - 0.005, WINDOW_HIGH + 0.005, 5)]
        out.append(strap(tree, points, 0.005))
    # Shallow chevrons echo the lines embroidered along the waist.
    for z in np.linspace(WINDOW_LOW + 0.020, WINDOW_HIGH - 0.010, 5):
        points = [(-WINDOW_HALF, 0.070, z), (0.0, 0.077, z - 0.013), (WINDOW_HALF, 0.070, z)]
        out.append(strap(tree, points, 0.004))
    return out


def triangle(name: str, size: float, depth: float) -> bpy.types.Object:
    """Domed triangular hardware lying on z = 0, point toward -y."""
    corners = size * np.array([[0.0, -1.0], [-0.866, 0.5], [0.866, 0.5]])
    edge = np.linspace(corners, np.roll(corners, -1, 0), 6, endpoint=False, axis=1).reshape(-1, 2)
    rows = [np.column_stack([edge * scale, np.full(len(edge), depth * rise)]) for scale, rise in ((1.0, -0.5), (1.04, 0.0), (0.96, 0.45), (0.8, 0.75), (0.45, 0.96), (0.05, 1.0))]
    return parts.grid(name, 'clasp', np.array(rows), wrap=True, close_ends=True)


def front_triangle(suit: bpy.types.Object) -> bpy.types.Object:
    """The gold connector where the two cups meet at the foot of the plunge."""
    point, normal = tailor.front_of(suit, 0.0, BAND_TOP - 0.006)
    tri = tailor.aim(triangle('triFront', 0.017, 0.0062), point + normal * 0.0008, normal)
    return sewn_to(suit, [tri], 0)[0]


def hip_triangles(shorts: bpy.types.Object) -> list[bpy.types.Object]:
    """Gold clips at the hip, as if closing the side seam of the tap shorts."""
    tree = parts.surface_tree(shorts)
    out = []
    for tag, sign in (('L', 1), ('R', -1)):
        point, normal, _, _ = tree.ray_cast(Vector((sign * 0.5, -0.010, SHORTS_TOP - 0.035)), Vector((-sign, 0, 0)))
        tri = tailor.aim(triangle(f'triHip{tag}', 0.014, 0.0055), np.array(point) + np.array(normal) * 0.0008, np.array(normal))
        out.append(tri)
    return sewn_to(shorts, out, 0)


def arm_cuffs() -> list[bpy.types.Object]:
    """A polished metal cuff at each wrist, with a triangular clasp."""
    body = bpy.data.objects['body']
    skin = parts.surface_tree(body)
    out = []
    bones = rig.joints()
    for side in ('L', 'R'):
        wrist, knuckle = np.array(bones['hand' + side][1]), np.array(bones['hand' + side][2])
        axis = (knuckle - wrist) / np.linalg.norm(knuckle - wrist)
        palm = np.cross(axis, np.array([0, 1.0, 0]))
        palm /= np.linalg.norm(palm)
        across = np.cross(palm, axis)
        ring = trims.around(skin, wrist - axis * 0.010, across, palm, 48, 0.03)
        half = CUFF_HEIGHT / 2
        cuff = parts.band('cuff' + side, 'clasp', ring, axis,
                          [(-0.002, -half), (0.0016, -half + 0.003), (0.0020, 0.0), (0.0016, half - 0.003), (-0.002, half)])
        blend(cuff, {'foreTwist' + side: 0.3, 'hand' + side: 0.7})
        out.append(cuff)
        centre = ring[np.argmax(ring @ palm)] + palm * 0.0025
        ornament = tailor.aim(triangle('cuffTri' + side, 0.012, 0.0042), centre, palm)
        parts.label(ornament, 'crest')
        blend(ornament, {'foreTwist' + side: 0.3, 'hand' + side: 0.7})
        out.append(ornament)
    return out


def deco_crest() -> list[bpy.types.Object]:
    """Seven stepped blades rising from a gold pin, with a stripe of enamel in each."""
    root = gear.helmet_point(np.radians(-47), 0.665, -0.005)
    out = root - gear.HELMET
    out /= np.linalg.norm(out)
    side = np.cross(tailor.UP, out)
    side /= np.linalg.norm(side)
    up = np.cross(out, side)
    blades, enamel = [], []
    for i in range(-3, 4):
        angle = np.radians(15 * i)
        way = up * np.cos(angle) + side * np.sin(angle)
        length = 0.111 - 0.012 * abs(i)
        for pieces, coat, foot, width, height in ((blades, 'clasp', 0.012, 0.121, 0.0), (enamel, 'crest', 0.036, 0.061, 0.003)):
            path = np.linspace(foot, length - 2 * height, 7)
            centre = root + np.outer(path, way) + np.outer(height + path * 0.13, out)
            pieces.append(parts.tube('fanBlade', coat, centre, lambda t: width * (foot + t * (length - foot)), 0.002, out, 8))
    pin = tailor.aim(tailor.boss('fanPin', 0.019, 0.019, 0.0085, 0.8, 24), root + out * 0.005, out)
    return [parts.rigid(parts.join('giltFan', [*blades, pin]), 'head'), parts.rigid(parts.join('enamel', enamel), 'head')]


def headband() -> bpy.types.Object:
    turn = np.linspace(0, 2 * np.pi, 96, endpoint=False)
    rows = [gear.helmet_point(turn, t, inset) for t, inset in ((0.685, 0.002), (0.665, -0.004), (0.645, 0.002))]
    return parts.rigid(parts.grid('decoBand', 'clasp', np.array(rows), wrap=True), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body)

    suit = bralette()
    edges = bralette_edges(suit)
    harness = harness_straps(tree)
    ladder = ladder_back(tree)
    for piece in (*harness, *ladder):
        borrow_weights(piece, [body], 2)
    connector = front_triangle(suit)

    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM)
    hips = hip_triangles(shorts[0])
    cuffs = arm_cuffs()
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return Clothes([suit, *edges, *harness, *ladder, connector, *shorts, *hips, *cuffs, *deco_crest(), headband()], [], {})
