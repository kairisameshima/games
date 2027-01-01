import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import parts
import rig
from dressing import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from outfits.shared.pockets import cargo_pocket
from outfits.shared.sugarcircuit import heart_applique, heart_goggles, twintails
from outfits.shared.uniform import bind_edges, leg_warmers, remove_skin_under_shorts

# An oversized, round-quilted puffer vest, cropped just below the ribs so the pants can gather under it.
VEST_HEM = 1.020
VEST_EASE = 0.023

# Balloon-leg cargo pants: roomy from the hip down, cinched into a gathered cuff above the boot.
PANTS_TOP, PANTS_HEM = 1.015, 0.230
PANTS_EASE = 0.022
POCKET_BOTTOM = 0.560

LEG_WARMER_TOP, LEG_WARMER_EASE = 0.420, 0.0110


def cinched_cuff(co: np.ndarray) -> np.ndarray:
    """Draws the roomy balloon leg in to a soft gathered cuff right above the boot."""
    out = co.copy()
    for sign in (1.0, -1.0):
        leg = (co[:, 0] * sign > 0) & (co[:, 2] < 0.40)
        ankle = np.array(rig.joints()['footL'][1]) * [sign, 1, 1]
        z = co[leg, 2]
        pinch = rig.smoothstep(PANTS_HEM + 0.115, PANTS_HEM, z)
        centre = ankle[:2]
        xy = out[leg, :2]
        out[leg, :2] = centre + (xy - centre) * (1 - 0.72 * pinch[:, None])
    return out


def puffer_vest() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('quiltedGilet', 'coat', tailor.TORSO, [tailor.above(VEST_HEM)], VEST_EASE,
                        opening=lambda p: tailor.armhole(p, 0.141, 0.091), slack=0.022, bending=7.0, frames=10)
    co = rig.positions(top.data)
    channel = np.sin(np.pi * (co[:, 2] - VEST_HEM) / 0.072)**2
    parts.shell_mesh(top, 0.015 * channel)
    edges = bind_edges(top, 0.018)
    hit, normal, _, _ = parts.surface_tree(top).ray_cast(Vector((0, 0.5, 1.198)), Vector((0, -1, 0)))
    patch = tailor.aim(heart_applique(0.064, 0.014), np.array(hit) + np.array(normal) * 0.009, np.array(normal))
    return top, [*edges, *sewn_to(top, [patch])]


def zip_pull(top: bpy.types.Object) -> list[bpy.types.Object]:
    """A little gold tassel hanging from the vest's front zip."""
    hit, normal, _, _ = parts.surface_tree(top).ray_cast(Vector((0, -0.5, 1.185)), Vector((0, 1, 0)))
    root = np.array(hit) + np.array(normal) * 0.003
    cord = parts.tube('zipCord', 'belt', root + np.outer(np.linspace(0, 1, 8), [0, -0.010, -0.052]), 0.0017, 0.0017, np.array([1.0, 0, 0]), 6)
    drop = root + np.array([0, -0.010, -0.052])
    tip = tailor.aim(tailor.boss('zipTip', 0.0075, 0.011, 0.0048, 0.6, 18), drop + [0, -0.004, -0.009], np.array([0, -1.0, -0.3]))
    parts.label(tip, 'clasp')
    return sewn_to(top, [cord, tip])


def balloon_pants() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    pants = tailor.fitted('pants', 'trousers', (rig.BELLY, rig.THIGH, rig.SHIN), [tailor.below(PANTS_TOP), tailor.above(PANTS_HEM)],
                          PANTS_EASE, reshape=cinched_cuff, hips=0.026, legs=0.051, slack=0.046, bending=5.0, frames=14)
    bands = []
    for loop in tailor.loops(pants):
        top_loop = loop[:, 2].mean() > 0.6
        bands.append(tailor.tape('waistband' if top_loop else 'ankleCuff', 'belt', loop, tailor.UP, 0.030 if top_loop else 0.018, 0.0032))
    return pants, sewn_to(pants, bands)


def controller_pouch(pants: bpy.types.Object) -> list[bpy.types.Object]:
    """A flat little game-controller pouch on a cord at her right hip, with a drawn-on d-pad and buttons."""
    tree = parts.surface_tree(pants)
    hit, _, _, _ = tree.ray_cast(Vector((-0.100, -0.4, 0.869)), Vector((0, 1, 0)))
    out = np.array([-0.40, -np.sqrt(0.84), 0.0])
    across = np.cross(tailor.UP, out)
    root = np.array(hit) + out * 0.018
    pouch = tailor.boss('pouch', 0.073, 0.047, 0.020, 0.60, 36)
    rig.place(pouch.data, rig.positions(pouch.data) @ np.stack([across, tailor.UP, out]) + root)
    parts.label(pouch, 'lining')
    cords = []
    for sign in (-1, 1):
        tip = root + across * (0.044 * sign) + np.array([0, 0, 0.040])
        eye, normal = tailor.front_of(pants, -0.082 + 0.026 * sign, 0.982)
        path = np.stack([eye, eye + normal * 0.013 - tailor.UP * 0.018, tip + out * 0.008 + tailor.UP * 0.014, tip])
        cords.append(parts.tube('pouchCord', 'belt', path, 0.0034, 0.0034, out, 8))
        cords.append(tailor.aim(tailor.boss('clip', 0.006, 0.008, 0.005, steps=12), eye, normal))
    return sewn_to(pants, [pouch, *cords], 2)


def build() -> Clothes:
    without_jacket_and_shorts()
    top, top_trim = puffer_vest()
    pants, pants_trim = balloon_pants()
    pockets = [*cargo_pocket(pants, 1.0, POCKET_BOTTOM), *cargo_pocket(pants, -1.0, POCKET_BOTTOM)]
    twins, twin_bones = twintails()
    warmers = leg_warmers(LEG_WARMER_TOP, LEG_WARMER_EASE)
    # The gathered cuff lies close to the leg, so the knit under it has to lie closer.
    parts.shell_mesh(warmers, -0.0100 * rig.smoothstep(PANTS_HEM - 0.018, PANTS_HEM - 0.008, rig.positions(warmers.data)[:, 2]))
    clothes = Clothes([top, *top_trim, *zip_pull(top), pants, *pants_trim, *pockets, *controller_pouch(pants), *heart_goggles()],
                      [warmers, *legwear(pants, socks=False), *handwear(guards=False)], twin_bones, braids=twins)
    remove_skin_under_shorts(PANTS_TOP, PANTS_HEM)
    return clothes
