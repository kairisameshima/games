import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import parts
import rig
from closet.bodice import bodice
from closet.diver_cut import vent_covers
from closet.pinup_cut import white_hat
from closet.uniform import covered_briefs, smooth_skirt, stockings
from outfits import Clothes, sewn_to, without_jacket_and_shorts
from sew import settle_waist, slim_under_skirt

SKIRT_HEM, SKIRT_FLARE = 0.755, 0.40
BELT_Z = 0.945
# Below the collar's point, so they are not hidden under it.
BUTTON_HEIGHTS = (1.135, 1.090, 1.045)
BUTTON_OFFSET = 0.026
# Sideways, ahead and up, from the smaller hat that it is made of.
CAP_SCALE = np.array([1.20, 1.16, 1.55])
# The collar's two front points, from the shoulder (inner, outer width, height) down to the knot, tapering evenly so no point bulges.
FRONT_CONTROL = ((0.072, 0.120, 1.335), (0.054, 0.100, 1.300), (0.036, 0.078, 1.245), (0.018, 0.054, 1.190), (0.000, 0.026, 1.148))
# Its square back flap, from the shoulder (half width, height) down to the hem.
BACK_CONTROL = ((0.120, 1.335), (0.121, 1.275), (0.121, 1.215), (0.120, 1.175))
# The striped insert under the collar, a touch wider than its two points so no gap shows between them.
INSERT_CONTROL = ((0.050, 1.262), (0.044, 1.240), (0.026, 1.190), (0.006, 1.148))


def filled(control: tuple[tuple[float, ...], ...], count: int) -> np.ndarray:
    """The same outline with `count` rows, or the dress would come through between them."""
    table = np.array(control)
    return np.stack([np.interp(np.linspace(0, len(table) - 1, count), np.arange(len(table)), column) for column in table.T], 1)


def drape(tree, x: np.ndarray, z: np.ndarray, forward: bool, gap: float) -> np.ndarray:
    """Finds where the body or dress lies in front of (or behind) each (x, z), pushed clear of it by `gap`."""
    origin, toward = (-0.5, 1.0) if forward else (0.5, -1.0)
    hits = [tree.ray_cast(Vector((a, origin, b)), Vector((0, toward, 0)))[0] for a, b in zip(x, z)]
    found = np.array([h.y if h else np.nan for h in hits])
    known = ~np.isnan(found)
    if known.any() and not known.all():
        found[~known] = np.interp(x[~known], x[known], found[known])
    return np.stack([x, found - toward * gap, z], 1)


def front_point(tree, x: float, z: float) -> tuple[np.ndarray, np.ndarray]:
    hit, normal, _, _ = tree.ray_cast(Vector((x, -0.5, z)), Vector((0, 1, 0)))
    return np.array(hit), np.array(normal)


def collar_front_half(tree) -> tuple[bpy.types.Object, np.ndarray]:
    """One point of the collar, lying over the right shoulder and down to the knot. Mirror it for the left."""
    across = np.linspace(0, 1, 6)
    rows = np.array([drape(tree, inner + (outer - inner) * across, np.full(len(across), z), True, 0.011) for inner, outer, z in filled(FRONT_CONTROL, 14)])
    return parts.grid('collarFrontR', 'collar', rows, flip=True), rows


def collar_back(tree) -> tuple[bpy.types.Object, np.ndarray]:
    """The square flap, lying over both shoulders and hanging down her back."""
    across = np.linspace(-1, 1, 21)
    # Further from her toward its lower edge, since the dress moves below it when she bends.
    rows = np.array([drape(tree, half * across, np.full(len(across), z), False, 0.012 + 0.010 * (BACK_CONTROL[0][1] - z) / (BACK_CONTROL[0][1] - BACK_CONTROL[-1][1])) for half, z in filled(BACK_CONTROL, 14)])
    return parts.grid('collarBack', 'collar', rows), rows


def collar_insert(tree) -> bpy.types.Object:
    """A striped panel under the collar, filling the open neckline between its two points."""
    across = np.linspace(-1, 1, 9)
    rows = np.array([drape(tree, half * across, np.full(len(across), z), True, 0.005) for half, z in filled(INSERT_CONTROL, 10)])
    return parts.grid('collarInsert', 'ribbon', rows, flip=True)


def collar_edge(front_rows: np.ndarray, back_rows: np.ndarray) -> bpy.types.Object:
    """One gold cord along the collar's whole free edge: left point, left shoulder, round the back flap, right shoulder, right point."""
    out = 0.0035  # clear of the collar's own surface, so the cord does not sink into it
    right = front_rows[:, -1, :] + [0, -out, 0]
    left = right * [-1.0, 1.0, 1.0]
    back_left = back_rows[:, 0, :] + [0, out, 0]
    back_bottom = back_rows[-1] + [0, out, 0]
    back_right = back_rows[::-1, -1, :] + [0, out, 0]
    path = np.concatenate([left[::-1], back_left, back_bottom, back_right, right])
    return parts.tube('collarEdge', 'clasp', path, 0.0028, 0.0028, tailor.UP, 10, caps=False)


def collar_tie(front_rows: np.ndarray) -> bpy.types.Object:
    """The white knot where the collar's two points meet in front."""
    tip = front_rows[-1].mean(0) * [0.0, 1.0, 1.0]
    return tailor.torus('collarTie', 'collar', tip + [0, -0.006, 0.004], np.array([1.0, 0, 0]), 0.013, 0.013, 0.010, 18, 10)


def buttons(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Six gold buttons in two columns down the front, in a coat of their own, since the second version has red ones."""
    rows = []
    for sign in (1.0, -1.0):
        for height in BUTTON_HEIGHTS:
            stud = tailor.aim(tailor.boss('button', 0.0092, 0.0092, 0.0048, steps=22), *tailor.front_of(top, sign * BUTTON_OFFSET, height))
            parts.label(stud, 'crest')
            rows.append(stud)
    return sewn_to(top, rows, 0)


def rope_belt(skirt: bpy.types.Object, tree) -> tuple[bpy.types.Object, bpy.types.Object, list[bpy.types.Object]]:
    """A white rope low on the hips, tied with a knot and two hanging ends."""
    radius = 0.0135
    turn = np.linspace(0, 2 * np.pi, 10, endpoint=False)
    profile = [(radius * np.cos(a), radius * np.sin(a)) for a in turn]
    ring = tailor.wrap('ropeBelt', 'rope', skirt, np.array([0, -0.03, BELT_Z]), tailor.UP, profile, 72, 0.16)
    point, normal = front_point(tree, 0.0, BELT_Z)
    knot = tailor.torus('ropeKnot', 'rope', point + normal * 0.011, np.array([1.0, 0, 0]), 0.020, 0.019, 0.013, 20, 10)
    ends = []
    for sign in (1.0, -1.0):
        path = parts.spline([point + normal * 0.014, point + normal * 0.022 + [sign * 0.022, -0.006, -0.075], point + normal * 0.012 + [sign * 0.032, -0.010, -0.150]], 16)
        ends.append(parts.tube('ropeEnd', 'rope', path, lambda t: 0.0120 * (1 - 0.30 * t), lambda t: 0.0120 * (1 - 0.30 * t), normal, 8))
    return ring, knot, ends


def sailor_cap() -> bpy.types.Object:
    """The round cap of the navy, as wide as the helmet, with a brim tall enough for an anchor."""
    cap = white_hat()
    co = rig.positions(cap.data)
    foot = np.array([co[:, 0].mean(), co[:, 1].mean(), co[:, 2].min()])
    rig.place(cap.data, foot + (co - foot) * CAP_SCALE)
    return cap


def build() -> Clothes:
    without_jacket_and_shorts()
    top, edges = bodice()
    skirt, bones = smooth_skirt(top, SKIRT_HEM, SKIRT_FLARE)
    settle_waist(top)
    sewn_to(top, edges)
    tree = parts.surface_tree(top, skirt, bpy.data.objects['body'])
    front_right, front_rows = collar_front_half(tree)
    front_left = parts.mirrored(front_right, 'collarFrontL')
    back, back_rows = collar_back(tree)
    insert = collar_insert(tree)
    edge = collar_edge(front_rows, back_rows)
    tie = collar_tie(front_rows)
    collar = [parts.rigid(obj, 'chest') for obj in (front_right, front_left, back, insert, edge, tie)]
    ring, knot, ends = rope_belt(skirt, tree)
    sewn_to(skirt, [ring], 2)
    sewn_to(ring, [knot, *ends], 0)
    studs = buttons(top)
    covers = vent_covers()
    for obj in covers:
        parts.label(obj, 'trousers')
        parts.rigid(obj, 'head')
    clothes = Clothes([top, *edges, skirt, *collar, ring, knot, *ends, *studs, sailor_cap(), *covers, *covered_briefs('trousers')],
                      [*stockings('collar')], bones, swinging=[skirt])
    slim_under_skirt(SKIRT_HEM)
    return clothes
