"""Shared cut helpers for Mainstage and Mainstage After Dark: the mesh jersey and its bell sleeves, the
halter worn under the night shrug, the cargo shorts and the buckled hot pants, and the hip charm they share."""
import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import sewn_to
from outfits.shared.jewellery import star_charm
from outfits.shared.pockets import cargo_pocket
from outfits.shared.rave import halter_edge
from outfits.shared.suits import straps
from outfits.shared.uniform import remove_skin_under_shorts, shorts_panel
from sew import remove_skin, settle_waist

# Where the jersey's hem sits, and how far down the forearm its bell sleeve reaches.
JERSEY_HEM = 1.100
SLEEVE_END = 0.28
# Off the shoulder, with enough space on the back panel for the wings.
SHRUG_HEM = 1.102

# Cargo shorts: close at the waist, roomy below it, cut off above the knee.
SHORTS_TOP, SHORTS_HEM = tailor.WAIST + 0.006, 0.682
POCKET_BOTTOM = SHORTS_HEM + 0.045
# Hot pants: higher on the hip, cut off well above it.
HOT_TOP, HOT_HEM = tailor.WAIST - 0.009, 0.778
# Vertical limits of the buckled vents at the sides of the shorts.
SLIT_TOP, SLIT_BOTTOM = 0.942, 0.807
THIGH_STRAP_Z = 0.678


def crew_opening(co: np.ndarray) -> np.ndarray:
    """A round neckline sitting on the shoulders, with a short dip in front, and the bell sleeve's own cutoff."""
    neck = np.where(co[:, 1] < -0.03, np.abs(co[:, 0]) - np.minimum(0.58 * (co[:, 2] - 1.208), 0.050), 1.0)
    hem = np.where(tailor.armhole(co) < 0, tailor.sleeve_end(co, SLEEVE_END), co[:, 2] - JERSEY_HEM)
    return np.minimum(neck, hem)


def shrug_opening(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    # The back runs right out onto the sleeve caps; the front curves around the halter.
    front = np.maximum(y + 0.006, -tailor.armhole(co, 0.127, 0.108))
    upper = 1.272 - 0.050 * rig.smoothstep(0.065, 0.162, np.abs(x))
    edge = np.minimum(upper - z, front)
    return np.minimum(edge, np.where(tailor.armhole(co) < 0, tailor.sleeve_end(co, SLEEVE_END), z - SHRUG_HEM))


def sleeve_reshape(co: np.ndarray) -> np.ndarray:
    """Drop the sleeve from the upper arm, opening it into a bell above the elbow."""
    out = tailor.wide_sleeves(co)
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    for sign in (1, -1):
        mirror = [sign, 1, 1]
        local = co * mirror - shoulder
        along = local @ axis
        amount = 0.022 * rig.smoothstep(0.03, 0.235, along) * rig.smoothstep(0.135, 0.18, sign * co[:, 0])
        away = local - np.outer(along, axis)
        out += away * mirror * (amount / np.maximum(0.015, np.linalg.norm(away, axis=1)))[:, None]
    return out


def jersey(night: bool) -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """An oversized jersey with striped bell sleeves, cut down to an open shrug for the night set."""
    top = tailor.fitted('jersey', 'coat', (*tailor.TORSO, *tailor.ARMS), [], 0.010,
                        opening=shrug_opening if night else crew_opening, reshape=sleeve_reshape, hips=0.013, slack=0.05, frames=20)
    edges = []
    for loop in tailor.loops(top):
        axis = tailor.arm_axis(loop) if abs(loop[:, 0].mean()) > 0.16 else tailor.UP
        edges.append(tailor.tape('jerseyTrim', 'collar', loop, axis, 0.009, 0.0036))
    return top, sewn_to(top, edges)


def halter_top() -> list[bpy.types.Object]:
    """A metallic halter bra, tied at the nape, with a star charm at its point."""
    top = tailor.fitted('halterTop', 'suit', tailor.TORSO, [], 0.0036, opening=halter_edge, frames=0)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        axis = tailor.UP if abs(middle[0]) < 0.03 else np.array([np.sign(middle[0]) * 0.75, 0.0, 0.66])
        edges += sewn_to(top, [tailor.tape('edge', 'collar', loop, axis, 0.0055, 0.0024, 96)])
    point, out = tailor.front_of(top, 0.0, 1.119)
    charm = tailor.aim(star_charm(0.015, 0.0055), point + out * 0.004, out)
    return [top, *edges, *straps(), *sewn_to(top, [charm], 0)]


def _leg_hems(obj: bpy.types.Object, hem: float) -> list[bpy.types.Object]:
    """Only the legs need tape. The waistband already sits under the belt."""
    edges = [tailor.tape('edge', 'belt', loop, tailor.UP, 0.008, 0.0030)
             for loop in tailor.loops(obj) if loop[:, 2].mean() < hem + 0.05]
    return sewn_to(obj, edges)


def cargo_shorts() -> list[bpy.types.Object]:
    """Baggy cargo shorts with a flapped pocket standing out on each thigh."""
    shorts = shorts_panel('shorts', SHORTS_TOP, SHORTS_HEM, room=1.25)
    co = rig.positions(shorts.data)
    inner = rig.smoothstep(0.006, 0.068, np.abs(co[:, 0]))
    volume = inner * rig.smoothstep(0.936, SHORTS_HEM, co[:, 2])
    co[:, 0] += np.sign(co[:, 0]) * volume * 0.020
    co[:, 1] += (co[:, 1] + 0.018) * volume * 0.24
    rig.place(shorts.data, co)
    pockets = [*cargo_pocket(shorts, 1.0, POCKET_BOTTOM), *cargo_pocket(shorts, -1.0, POCKET_BOTTOM)]
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return [shorts, *_leg_hems(shorts, SHORTS_HEM), *pockets]


def _slit(co: np.ndarray) -> np.ndarray:
    """Negative in each side window. Keep the front, seat and inner leg intact."""
    x, y, z = co.T
    return np.maximum.reduce([0.102 - np.abs(x), np.abs(y + 0.040) - 0.039, z - SLIT_TOP, SLIT_BOTTOM - z])


def hot_pants() -> list[bpy.types.Object]:
    """Cut and bind the windows, then bridge each one with three buckled straps."""
    pants = shorts_panel('shorts', HOT_TOP, HOT_HEM, room=0.80)
    edges = _leg_hems(pants, HOT_HEM)
    fasteners = []
    tree = parts.surface_tree(pants)
    y = np.linspace(-0.088, 0.008, 20)
    for sign in (1.0, -1.0):
        for z in np.linspace(SLIT_BOTTOM + 0.023, SLIT_TOP - 0.023, 3):
            hits = [tree.ray_cast((0.28 * sign, v, z), (-sign, 0, 0)) for v in y]
            path = np.array([p for p, _, _, _ in hits if p is not None])
            normal = np.array([n for p, n, _, _ in hits if p is not None])
            path += normal * 0.002
            band = parts.tube('bridgeStrap', 'belt', path, 0.0085, 0.0024, normal, 8, power=0.45)
            i = len(path) // 4
            buckle = tailor.aim(tailor.boss('buckle', 0.011, 0.009, 0.0035, 0.3, 18), path[i] + normal[i] * 0.002, normal[i])
            fasteners.extend(sewn_to(pants, [band, buckle], 1))
    tailor.trim(pants, _slit)
    # Leave the skin below each opening and a margin under its binding, also in a crouch.
    remove_skin(lambda co: np.minimum.reduce([co[:, 2] - HOT_HEM, HOT_TOP - co[:, 2], _slit(co)]) - 0.030)
    return [pants, *edges, *fasteners]


def thigh_straps() -> list[bpy.types.Object]:
    """Twin garter on the right leg, over the fishnet."""
    body = bpy.data.objects['body']
    out = []
    for z in (THIGH_STRAP_Z, THIGH_STRAP_Z + 0.044):
        centre = np.array([-0.082, -0.018, z])
        band = tailor.wrap('thighStrap', 'belt', body, centre, tailor.UP,
                           [(0.0008, -0.013), (0.0040, -0.0115), (0.0052, 0), (0.0040, 0.0115), (0.0008, 0.013)], 64, 0.095, 0.13)
        out += sewn_to(body, [band], 2)
    point, normal = tailor.front_of(body, -0.114, THIGH_STRAP_Z + 0.020)
    plaque = tailor.aim(star_charm(0.022, 0.004), point + normal * 0.007, normal)
    out += sewn_to(body, [plaque], 2)
    return out


def fishnets() -> list[bpy.types.Object]:
    """One stocking, mirrored with the rest of the left leg."""
    return [tailor.fitted('fishnets', 'tights', tailor.LEGS, [tailor.below(HOT_HEM + 0.016), tailor.above(0.236)], 0.0018, frames=0)]


def belt_and_loops(shorts: bpy.types.Object, night: bool) -> list[bpy.types.Object]:
    """Two low loops of webbing from the star clip over the left hip to the back belt loop."""
    body = bpy.data.objects['body']
    sash = tailor.belt(body, width=0.034 if night else 0.040, ease=0.012)
    buckle = tailor.aim(tailor.boss('buckle', 0.021, 0.013, 0.006, 0.30), *tailor.front_of(sash, 0.0, tailor.WAIST))
    point, out = tailor.front_of(sash, 0.077, tailor.WAIST - 0.007)
    ring = tailor.chain_link(point + out * 0.006, tailor.UP, out, 0.012, 0.009, 0.0021)
    star = tailor.aim(star_charm(0.025, 0.005), point + out * 0.010 - [0, 0, 0.028], out)
    belt = sewn_to(body, [sash, buckle, ring, star], 3)
    for obj in belt:
        settle_waist(obj)
    guide = np.array([[0.077, point[1] - 0.01, 0.983], [0.136, -0.093, 0.913], [0.176, -0.026, 0.861],
                      [0.157, 0.049, 0.901], [0.072, 0.068, 0.99]])
    path = parts.spline(guide, 40)
    t = np.sin(np.linspace(0, np.pi, len(path)))
    normal = (path - [0, -0.013, 0]) * [1, 1, 0]
    normal /= np.linalg.norm(normal, axis=1, keepdims=True)
    tree = parts.surface_tree(shorts)
    # On the cargos both loops pass above the flap, not through the pocket.
    lift = 0 if night else 0.063
    for depth in (0.0, 0.039):
        line = path + np.outer(t, [depth * 0.25, 0, lift - depth])
        line = parts.clear(line, tree, 0.009)
        stripe = parts.tube('webbing', 'ribbon', line, 0.010, 0.0022, normal, 8, power=0.45)
        belt += sewn_to(shorts, [stripe], 3)
    return belt
