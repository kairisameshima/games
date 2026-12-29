import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from closet import devil_cut, tide_cut
from closet.frills import on_cone
from closet.uniform import covered_briefs, hanging_panel, skirt_cone, stockings
from outfits import Clothes, handwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist, slim_under_skirt

# The pleats end where the share SKIRT_SHORT of the longest panel does.
SKIRT_HEM, SKIRT_FLARE, SKIRT_SHORT = 0.470, 0.34, 0.50
PLEATS_HEM = 0.705
# Where around her each panel hangs, how far it reaches to both sides, and its share of the full length.
PANELS = ((90, 24, 1.0), (40, 24, 0.90), (140, 24, 0.90), (-2, 20, 0.74), (182, 20, 0.74))
HARNESS_HEIGHT = 1.095


def skirt(under: bpy.types.Object) -> tuple[bpy.types.Object, list[bpy.types.Object], tailor.Bones]:
    cone = skirt_cone(under, SKIRT_HEM, SKIRT_FLARE, 0.002)
    count = tailor.PLEATS
    turn = 2 * np.pi * (np.arange(count)[:, None] + tailor.PLEAT[None, :, 0]).ravel() / count
    fold = np.tile(tailor.PLEAT[:, 1], count)
    share = np.linspace(0, 1, 12)
    down = np.repeat(share[:, None] * SKIRT_SHORT, len(turn), 1)
    rows = on_cone(cone, turn, down)
    rows[..., :2] += ((0.0022 + 0.0138 * share)[:, None] * (fold[None, :] - 0.4))[..., None] * np.stack([np.cos(turn), np.sin(turn)], 1)
    pleats = parts.grid('skirt', 'skirt', rows, wrap=True)
    bones = tailor.swing(pleats, cone, np.tile(turn, len(share)), down.ravel())
    # Closer to her than the deepest fold, or the panels show through the pleats.
    inside = 0.005 + 0.014 * np.clip(np.linspace(0, 1, len(cone.z)) / SKIRT_SHORT, 0, 1)
    beneath = tailor.Cone(cone.z, cone.ways, cone.girth - inside[:, None])
    panels = []
    for middle, half, length in PANELS:
        panel, _ = hanging_panel(beneath, np.radians(middle), np.radians(half), length, 0.46)
        parts.label(panel, 'cape')
        panel.data.attributes.new('sheer', 'FLOAT', 'POINT').data.foreach_set('value', np.ones(len(panel.data.vertices), dtype=np.float32))
        panels.append(panel)
    return pleats, panels, bones


def strap(tree: BVHTree, points: list[tuple[float, float, float]], half: float) -> bpy.types.Object:
    """A flat strap along a line on the body."""
    path, normals = tide_cut.on_skin(tree, parts.spline(np.array(points), 48), 0.0042)
    for _ in range(6):
        path[1:-1] = path[1:-1] * 0.5 + 0.25 * (path[:-2] + path[2:])
        path = parts.clear(path, tree, 0.0042)
    return parts.tube('harness', 'belt', path, half, 0.0016, normals, 8)


def harness(top: bpy.types.Object) -> list[bpy.types.Object]:
    """A strap below the bust, one over each shoulder, and a ring where they meet."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(top, body)
    around = tailor.wrap('harnessBand', 'belt', top, np.array([0, -0.012, HARNESS_HEIGHT]), tailor.UP, [(0.0004, -0.008), (0.0030, -0.007), (0.0034, 0.0), (0.0030, 0.007), (0.0004, 0.008)], 96, 0.12, 0.20)
    middle, out = tailor.front_of(top, 0.0, HARNESS_HEIGHT + 0.052)
    ring = tailor.torus('ring', 'clasp', middle + out * 0.007, out, 0.0165, 0.0028, 0.0028, 40, 10)
    lines = [strap(tree, [(0.0, middle[1], HARNESS_HEIGHT + 0.036), (0.0, middle[1], HARNESS_HEIGHT + 0.004)], 0.0056)]
    for sign in (1.0, -1.0):
        lines.append(strap(tree, [(sign * 0.013, middle[1], HARNESS_HEIGHT + 0.064), (sign * 0.050, -0.130, 1.215), (sign * 0.074, -0.075, 1.290), (sign * 0.080, 0.000, 1.318), (sign * 0.066, 0.075, 1.255), (sign * 0.030, 0.100, HARNESS_HEIGHT + 0.004)], 0.0058))
    return [*sewn_to(top, [around, ring], 2), *sewn_to(body, lines, 2)]


def studded(band: bpy.types.Object, count: int, radius: float, height: float) -> bpy.types.Object:
    """Spikes all around a band."""
    points = rig.positions(band.data)
    middle = points.mean(0)
    way = points - middle
    _, _, axes = np.linalg.svd(way, full_matrices=False)
    turn, reach = np.arctan2(way @ axes[1], way @ axes[0]), np.linalg.norm(way @ axes[:2].T, axis=1)
    spikes = []
    for angle in np.linspace(-np.pi, np.pi, count, endpoint=False):
        near = np.abs((turn - angle + np.pi) % (2 * np.pi) - np.pi) < np.pi / count
        out = axes[0] * np.cos(angle) + axes[1] * np.sin(angle)
        spikes.append(tailor.spike(middle + out * (reach[near].max() - 0.0012), out, radius, height))
    return parts.join('spikes', spikes)


def garter_straps(socks: bpy.types.Object) -> list[bpy.types.Object]:
    """Two straps from under the skirt to the stocking of the left leg."""
    tree = parts.surface_tree(bpy.data.objects['body'], socks)
    straps = [strap(tree, [(x, -0.12, 0.850), (x, -0.13, 0.740), (x + 0.004, -0.12, 0.628)], 0.0052) for x in (0.056, 0.112)]
    return sewn_to(bpy.data.objects['body'], straps, 1)


def bat_wing() -> list[bpy.types.Object]:
    """The left one of two small wings on the helmet."""
    root = gear.helmet_point(np.array(np.radians(8)), np.array(0.42), 0.006)
    side, up = np.array([0.94, 0.26, 0.10]), np.array([-0.06, 0.05, 1.0])
    share = np.linspace(0, 1, 34)
    # The arm rises to a claw and falls to the tip. The skin below hangs in three arcs between the fingers.
    upper = np.stack([share * 0.150, 0.020 + 0.088 * np.sin(np.pi * share ** 0.62) ** 0.9 - 0.012 * share], 1)
    arcs = np.abs(np.sin(np.pi * 3 * share)) ** 0.8
    lower = np.stack([share * 0.150, -0.018 + 0.014 * share + 0.030 * arcs * (1 - 0.35 * share)], 1)
    lower[-1] = upper[-1]
    face = np.cross(side, up)
    rows = [root + np.outer((upper[:, 0] * v + lower[:, 0] * (1 - v)), side) + np.outer(upper[:, 1] * v + lower[:, 1] * (1 - v), up) + np.outer(0.010 * np.sin(np.pi * share * 3) * (1 - v), face) for v in np.linspace(1, 0, 7)]
    thick = face * 0.0016
    skin = parts.grid('batWing', 'peak', np.array([*(row + thick for row in rows), *(row - thick for row in rows[::-1])]))
    arm = parts.tube('batArm', 'clasp', rows[0][::2], lambda t: 0.0050 * (1 - 0.7 * t), lambda t: 0.0050 * (1 - 0.7 * t), face, 8)
    return [parts.rigid(obj, 'head') for obj in (skin, arm)]


def moon() -> bpy.types.Object:
    """A silver crescent at the front of the helmet, lying on its back."""
    point = gear.helmet_point(np.array(-np.pi / 2), np.array(0.56), -0.002)
    out = (point - gear.HELMET) / np.linalg.norm(point - gear.HELMET)
    turn = np.radians(np.linspace(-222, 42, 49))
    outer = np.stack([np.cos(turn), np.sin(turn)], 1) * 0.036
    open_ = np.linspace(-1, 1, 49)
    width = 0.021 * np.cos(open_ * np.pi / 2) ** 0.8 + 0.0006
    inner = outer * (1 - width / 0.036)[:, None]
    rows = [np.column_stack([edge, np.full(49, depth)]) for edge, depth in ((outer, 0.0), ((outer + inner) / 2, 0.0085), (inner, 0.0), ((outer + inner) / 2, -0.004), (outer, 0.0))]
    crescent = parts.grid('moon', 'clasp', np.array(rows))
    return parts.rigid(tailor.aim(crescent, point + out * 0.007, out), 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('corset', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [tailor.above(0.962)], 0.0054, opening=devil_cut.sweetheart, hips=0.010, slack=0.004, bending=11.0, frames=16)
    edges = [tailor.tape('edge', 'collar', loop, np.array([0, -0.2, 0.98]), 0.010, 0.0034, 96) for loop in tailor.loops(top) if loop[:, 2].mean() > 1.05]
    pleats, panels, bones = skirt(top)
    sash = tailor.belt(top, width=0.036, ease=0.0035)
    buckle = tailor.aim(tailor.boss('buckle', 0.024, 0.020, 0.007, 0.45), *tailor.front_of(sash, 0.0, tailor.WAIST))
    chain = tailor.hip_chain(sash, pleats)
    straps = harness(top)
    for obj in (sash, buckle):
        sewn_to(top, [obj], 3)
        settle_waist(obj)
    settle_waist(top)
    sewn_to(top, edges)
    sewn_to(pleats, [chain], 0)
    band, pendant = tailor.choker()
    parts.label(band, 'belt')
    necklace = [parts.rigid(obj, 'neck') for obj in (band, pendant, studded(band, 15, 0.0046, 0.0150))]
    sleeves, bands = devil_cut.long_gloves()
    sewn_to(sleeves, bands)
    legs = stockings('belt')
    clothes = Clothes([top, *edges, *straps, pleats, *panels, sash, buckle, chain, *necklace, moon(), *covered_briefs('trousers')],
                      [*legs, *garter_straps(legs[0]), sleeves, *bands, *bat_wing(), *handwear(guards=False)], bones, swinging=[pleats, *panels, chain])
    slim_under_skirt(PLEATS_HEM)
    return clothes
