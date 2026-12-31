import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.rave_hair import braids
from outfits.shared.solarflare import plumed_helmet, sun_medallion
from outfits.shared.suits import brief_edges, remove_skin_under_briefs, straps, top_edges
from outfits.shared.uniform import feather
from sew import borrow_weights, hold_waist

BRIEF_TOP = 0.940


def back_of(surface: bpy.types.Object, x: float, z: float) -> tuple[np.ndarray, np.ndarray]:
    hit, normal, _, _ = parts.surface_tree(surface).ray_cast(Vector((x, 0.5, z)), Vector((0, -1, 0)))
    return np.array(hit), np.array(normal)


def jeweled_top() -> tuple[bpy.types.Object, list[bpy.types.Object], list[bpy.types.Object]]:
    """A gold cup bra set with a sunburst medallion and a ring of small rhinestones, tied behind the neck."""
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0038, opening=top_edges, frames=0)
    edges = []
    for loop in tailor.loops(top):
        middle = loop.mean(0)
        axis = tailor.UP if abs(middle[0]) < 0.03 else np.array([np.sign(middle[0]) * 0.75, 0.0, 0.66])
        edges += sewn_to(top, [tailor.tape('edge', 'collar', loop, axis, 0.0055, 0.0024, 96)])
    body = bpy.data.objects['body']
    centre, out = tailor.front_of(body, 0.0, 1.168)
    medallion = tailor.aim(sun_medallion('braSun', 0.044, 0.0095, 14), centre + out * 0.013, out)
    gems = []
    for k in range(10):
        a = 2 * np.pi * k / 10
        point, normal = tailor.front_of(body, 0.040 * np.cos(a), 1.168 + 0.040 * np.sin(a) * 0.80)
        gems.append(tailor.aim(tailor.boss('gem', 0.0040, 0.0040, 0.0024, steps=10), point + normal * 0.003, normal))
    jewels = sewn_to(top, [medallion, *gems], 1)
    return top, edges, jewels


def opaque_bottom() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A fully opaque gold-set brief, cut like the top with a small gem at the point of each hip."""
    hold_waist(BRIEF_TOP)
    brief = tailor.fitted('brief', 'suit', (rig.BELLY, rig.THIGH), [], 0.0034, opening=brief_edges, frames=0)
    edges = []
    for loop in tailor.loops(brief):
        middle = loop.mean(0)
        axis = tailor.UP if abs(middle[0]) < 0.03 else np.array([np.sign(middle[0]) * 0.75, 0.0, 0.66])
        edges += sewn_to(brief, [tailor.tape('edge', 'collar', loop, axis, 0.0055, 0.0024, 96)])
    gems = []
    for sign in (1.0, -1.0):
        point, normal = tailor.front_of(bpy.data.objects['body'], sign * 0.082, 0.900)
        gems.append(tailor.aim(tailor.boss('hipGem', 0.0048, 0.0048, 0.0028, steps=10), point + normal * 0.003, normal))
    return brief, [*edges, *sewn_to(brief, gems, 1)]


def hip_tuft(point: np.ndarray, side: float) -> list[bpy.types.Object]:
    """A small burst of orange and teal feathers at the point of a hip."""
    pieces = []
    for i in range(7):
        az = np.radians(14 + i * 19)
        way = np.array([side * np.sin(az), 0.21 * (i - 2), -np.cos(az)])
        pieces.append(feather(point, way, np.array([side * 0.4, -0.46, -1.0]), 0.151 - 0.006 * abs(i - 3), 0.022, 0.67))
    return pieces


def back_chain_swag(height: float = 0.905, half_angle: float = 66.0, sag: float = 0.042, points: int = 36) -> list[bpy.types.Object]:
    """A sagging double swag of gold chain across the small of her back, from hip to hip."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body)
    t = np.linspace(-1, 1, points)
    azimuth = np.radians(90) + t * np.radians(half_angle)
    direction = np.stack([np.cos(azimuth), np.sin(azimuth), np.zeros(points)], 1)
    path = []
    for d in direction:
        hit = tree.ray_cast(Vector((0, -0.02, height)), Vector(d), 0.22)[0]
        path.append(np.array(hit) if hit else np.array([0, -0.02, height]) + d * 0.13)
    path = np.array(path) + direction * 0.0028
    path[:, 2] -= sag * (1 - t ** 2)
    links = []
    for i in range(points - 1):
        along = path[i + 1] - path[i]
        along = along / np.linalg.norm(along)
        out_of = direction[i]
        links.append(tailor.chain_link(path[i], along, out_of if i % 2 else np.cross(along, out_of), 0.0046, 0.0029, 0.0009))
    chain = parts.join('backChain', links)
    borrow_weights(chain, [body], 2)
    mid = path[points // 2]
    drop = tailor.aim(tailor.boss('chainGem', 0.0052, 0.0072, 0.0030, steps=12), mid + np.array([0, -0.004, -0.014]), np.array([0, -0.5, -1.0]))
    return [chain, *sewn_to(body, [drop], 2)]


def build() -> Clothes:
    """Carnaval After Dark: a jewelled bikini over an opaque dance bottom, with a gold chain swag across her back."""
    without_jacket_and_shorts()
    top, top_edges_, jewels = jeweled_top()
    strap_pieces = straps()
    bottom, bottom_bits = opaque_bottom()
    back_point, back_out = back_of(bpy.data.objects['body'], 0.0, 1.235)
    back_sun = tailor.aim(sun_medallion('backSun', 0.069, 0.012, 12), back_point + back_out * 0.009, back_out)
    back_sun = sewn_to(bpy.data.objects['body'], [back_sun], 2)
    chain = back_chain_swag()
    tufts = []
    for sign in (1.0, -1.0):
        point, normal = tailor.front_of(bottom, sign * 0.104, 0.916)
        tufts += sewn_to(bottom, hip_tuft(point + normal * 0.010, sign), 2)
    remove_skin_under_briefs()
    kneepads = legwear(bpy.data.objects['body'], socks=False)
    shoulder, elbow = np.array(rig.joints()['armL'][1]), np.array(rig.joints()['foreL'][1])
    axis = (elbow - shoulder) / np.linalg.norm(elbow - shoulder)
    cuffs = [tailor.wrap('goldRing', 'clasp', bpy.data.objects['body'], shoulder + (elbow - shoulder) * t, axis,
                         [(0.001, -0.007), (0.004, -0.006), (0.005, 0.0), (0.004, 0.007), (0.001, 0.008)], 36, 0.048, 0.086) for t in (0.48, 0.58)]
    sewn_to(bpy.data.objects['body'], cuffs, 2)
    locks, bones = braids(False)
    return Clothes([top, *top_edges_, *jewels, *strap_pieces, bottom, *bottom_bits, *back_sun, *chain, *tufts, *plumed_helmet()],
                   [*kneepads, *cuffs, *handwear(guards=False)], bones, swinging=tufts, braids=locks)
