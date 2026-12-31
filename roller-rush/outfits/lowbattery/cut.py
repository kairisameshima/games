import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
import trims
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bob import bob
from outfits.shared.lowbattery import drawstring
from outfits.shared.pockets import cargo_pocket
from outfits.shared.uniform import remove_skin_under_sleeves
from sew import borrow_weights, settle_waist

# Ribbed hem and cuff profile: (outward, along the axis), from the body out to the free edge.
RIB = [(-0.003, -0.012), (0.002, -0.003), (0.0055, 0.004), (0.0065, 0.014), (0.006, 0.026), (0.0045, 0.036), (0.001, 0.0405), (-0.003, 0.036)]
# A roomy drop below the natural waist, like a real pullover hoodie.
HEM = 0.950
JOG_TOP = 0.964


def unit(v: np.ndarray) -> np.ndarray:
    return v / np.linalg.norm(v)


def ribbed_edge(name: str, loop: np.ndarray, axis: np.ndarray, skin, depth: float = 0.0035):
    return parts.band(name, 'rib', parts.resample(loop, 56, 5), axis, RIB, lambda row, i: parts.clear(row, skin, depth))


def kangaroo_pocket(top: bpy.types.Object) -> bpy.types.Object:
    """A patch pocket on the belly, open at the top, holding her hands."""
    surface = parts.surface_tree(top)
    rows = []
    for v in np.linspace(0, 1, 11):
        row = []
        half = 0.060 + 0.033 * min(v * 1.6, 1.0)
        z = 1.087 - v * 0.106
        for u in np.linspace(-1, 1, 25):
            x = u * half
            hit, normal, _, _ = surface.ray_cast(Vector((x, -0.5, z)), Vector((0, 1, 0)))
            edge = min(1 - abs(u), v, 1 - v)
            lift = 0.0012 + 0.0034 * min(1, edge * 6)
            row.append(np.array(hit) + np.array(normal) * lift)
        rows.append(row)
    return parts.grid('pocket', 'suit', np.array(rows))


def hood() -> list[bpy.types.Object]:
    """Fleece folded open at the nape, with a rolled lip over the shoulders."""
    rows = []
    turn = np.linspace(-1.58, 1.58, 53)
    for v in np.linspace(0, 1, 15):
        spread = 0.086 + 0.022 * np.sin(np.pi * v) - 0.024 * v
        x = np.sin(turn) * spread
        y = -0.010 + (0.115 + 0.045 * np.sin(v * np.pi)) * np.cos(turn)
        z = 1.359 - (0.128 + 0.009 * np.cos(9 * turn)) * v * np.cos(turn * 0.71)**2 - 0.029 * np.abs(turn)
        rows.append(np.stack([x, y, z], 1))
    lip = parts.tube('hoodLip', 'rib', rows[0], 0.010, 0.009, tailor.UP, 10)
    return [parts.grid('hood', 'suit', np.array(rows)), lip]


def hoodie() -> tuple:
    """A loose pullover: ribbed hem and cuffs, a soft crew collar and a kangaroo pocket."""
    def opening(co: np.ndarray) -> np.ndarray:
        hem = np.where(np.abs(co[:, 0]) > 0.19, 1.0, co[:, 2] - HEM)
        return np.minimum(hem, tailor.sleeve_end(co, 0.94))

    top = tailor.fitted('hoodie', 'suit', (*tailor.TORSO, *tailor.ARMS), [], 0.024,
                        opening=opening, hips=0.032, slack=0.040, bending=5.5, frames=14)
    co = rig.positions(top.data)
    blousing = rig.smoothstep(1.195, 1.048, co[:, 2]) * rig.smoothstep(0.200, 0.157, np.abs(co[:, 0]))
    co[:, :2] += (co[:, :2] + [0, 0.02]) * (0.23 * blousing[:, None])
    rig.place(top.data, co)
    bones = rig.joints()
    skin = parts.surface_tree(bpy.data.objects['body'])
    out = []
    hem_loop = min((p for p in tailor.loops(top) if abs(p[:, 0].mean()) < 0.10), key=lambda p: p[:, 2].mean())
    out.append(ribbed_edge('hem', hem_loop, -tailor.UP, skin, 0.004))
    for loop in tailor.loops(top):
        if abs(loop[:, 0].mean()) < 0.18:
            continue
        side = 'L' if loop[:, 0].mean() > 0 else 'R'
        axis = unit(np.array(bones['foreTwist' + side][2]) - np.array(bones['foreTwist' + side][1]))
        out.append(ribbed_edge('cuff' + side, loop, axis, skin, 0.003))
    out.append(trims.stand_collar(tailor.neckline(top), 'rib', [(a * 0.50, b * 0.76) for a, b in trims.COLLAR]))
    out.append(kangaroo_pocket(top))
    out.extend(hood())
    for obj in out:
        borrow_weights(obj, [top], 2)
        settle_waist(obj)
    settle_waist(top)
    return top, out


def joggers() -> tuple:
    """Loose cargo joggers, ribbed at the ankle, with a patch pocket on each thigh."""
    pants = tailor.fitted('joggers', 'trousers', (rig.BELLY, *tailor.LEGS), [tailor.below(JOG_TOP), tailor.above(tailor.BOOT_TOP)], 0.0140,
                          hips=0.025, legs=0.037, slack=0.050, bending=5.5, frames=15)
    skin = parts.surface_tree(bpy.data.objects['body'])
    edges = []
    for loop in tailor.loops(pants):
        if loop[:, 2].mean() > 0.9:
            edges.append(tailor.tape('waistband', 'trousers', loop, tailor.UP, 0.018, 0.0034))
        else:
            edges.append(ribbed_edge('cuff' + ('L' if loop[:, 0].mean() > 0 else 'R'), loop, tailor.UP, skin, 0.0035))
    pockets = [*cargo_pocket(pants, 1.0), *cargo_pocket(pants, -1.0)]
    return pants, sewn_to(pants, edges), pockets


def controller_charm(pants: bpy.types.Object) -> list:
    """A little enamel game controller, swinging from a cord clipped to the waistband."""
    point, out = tailor.front_of(pants, 0.092, JOG_TOP - 0.009)
    point += out * 0.041
    hang = point + np.array([0.008, -0.014, -0.103])
    cord_path = parts.spline([point, point + out * 0.010 + [0, 0, -0.040], hang + [0, 0, 0.012]], 10)
    cord = parts.tube('charmCord', 'rope', cord_path, 0.0016, 0.0016, tailor.UP, 8)
    plate = tailor.aim(tailor.boss('controller', 0.032, 0.018, 0.009, 0.5, 24), hang, out)
    parts.label(plate, 'clasp')
    buttons = []
    for dx in (-0.012, 0.012):
        button = tailor.aim(tailor.boss('button', 0.0045, 0.0045, 0.003, steps=12), hang + out * 0.010 + np.array([dx, 0, 0.0]), out)
        parts.label(button, 'stud')
        buttons.append(button)
    return sewn_to(pants, [cord, plate, *buttons], 1)


def build() -> Clothes:
    """A loose gamer hoodie with a battery gauge on the back over cargo joggers, a controller charm
    on the drawstring, and a headset with a lit equalizer on the cup."""
    without_jacket_and_shorts()
    top, trim = hoodie()
    pants, pant_edges, pockets = joggers()
    # The free cuffs lift away from the boots at full ankle flexion.
    lining = tailor.fitted('ankleRib', 'rib', tailor.LEGS, [tailor.above(tailor.BOOT_TOP - 0.055), tailor.below(tailor.BOOT_TOP + 0.038)], 0.0020, frames=0)
    charm = controller_charm(pants)
    strings = drawstring(*tailor.front_of(top, 0.0, 1.299), 0.146, 0.025)
    tree = parts.surface_tree(top)
    for string in strings:
        co = rig.positions(string.data)
        co[:, 1] = [tree.ray_cast((x, -0.5, z), (0, 1, 0))[0].y for x, _, z in co] + 0.4 * (co[:, 1] - co[:, 1].mean()) - 0.007
        rig.place(string.data, co)
    sewn_to(top, strings, 2)
    band, cup = tailor.headset()
    for obj in (*band, *cup):
        parts.rigid(obj, 'head')
    clothes = Clothes([top, *trim, *strings, pants, lining, *pant_edges, *pockets, *charm, *band],
                      [*cup, *legwear(pants, socks=False), *handwear(guards=False)], sealed=(rig.BELLY, rig.THIGH, rig.SHIN), braids=bob(0.018))
    remove_skin_under_sleeves()
    return clothes
