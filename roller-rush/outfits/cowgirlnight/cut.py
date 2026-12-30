import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.jewellery import star_charm
from outfits.shared.suits import on_skin, straps, top_edges
from outfits.shared.uniform import curled_brim, remove_skin_under_shorts, tight_shorts

SHORTS_TOP, SHORTS_HEM = 0.990, 0.798
VEST_HEM = 1.040
CHAPS_TOP = 0.862
FRINGES = 20


def bikini_top() -> list[bpy.types.Object]:
    """Full rhinestone cups, tied behind the neck, with a turquoise and copper gem between them."""
    top = tailor.fitted('top', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0034, opening=top_edges, frames=0)
    edges = [tailor.tape('edge', 'collar', loop, tailor.UP if abs(loop[:, 0].mean()) < 0.03 else np.array([np.sign(loop[:, 0].mean()) * 0.75, 0.0, 0.66]), 0.0052, 0.0022, 96)
             for loop in tailor.loops(top)]
    point, out = tailor.front_of(top, 0.0, 1.148)
    gem = tailor.aim(tailor.boss('gem', 0.0120, 0.0095, 0.0055, power=0.6), point + out * 0.0035, out)
    parts.label(gem, 'stud')
    return [top, *sewn_to(top, edges), *straps(), *sewn_to(top, [gem], 0)]


def vest_opening(co: np.ndarray) -> np.ndarray:
    """Open down the centre front and sleeveless, cropped above the waist."""
    front = np.where(co[:, 1] < -0.02, np.abs(co[:, 0]) - 0.048, 1.0)
    sleeveless = tailor.armhole(co, 0.116, 0.078)
    hem = np.where(sleeveless > 0, co[:, 2] - VEST_HEM, 1.0)
    return np.minimum(np.minimum(front, sleeveless), hem)


def vest() -> list[bpy.types.Object]:
    """Open denim vest with piping and two rows of conchos down the front."""
    cloth = tailor.fitted('vest', 'jacket', tailor.TORSO, [], 0.0115, opening=vest_opening, hips=0.013, slack=0.05, bending=9.0, frames=22)
    tree = parts.surface_tree(cloth)
    edges, studs = [], []
    for loop in tailor.loops(cloth):
        side = loop[:, 0].mean()
        if abs(side) > 0.05:
            edges.append(tailor.tape('armhole', 'collar', loop, np.array([np.sign(side) * 0.93, 0, 0.36]), 0.010))
        else:
            # The same loop runs down both lapels and across the hem. A fixed
            # tape axis would turn edge-on where it follows the vertical cuts.
            seam, normals = on_skin(tree, parts.resample(loop, 200, 1), 0.0005)
            edges.append(parts.tube('piping', 'collar', np.vstack([seam, seam[0]]), 0.0036, 0.0026,
                                    np.vstack([normals, normals[0]]), 8, caps=False))
    for x in (-0.068, 0.068):
        for z in np.linspace(1.066, 1.266, 6):
            point, out, _, _ = tree.ray_cast(Vector((x, -0.5, z)), Vector((0, 1, 0)))
            obj = tailor.aim(tailor.boss('concho', 0.0062, 0.0062, 0.0025, power=0.65, steps=20), np.array(point) + np.array(out) * 0.0012, np.array(out))
            parts.label(obj, 'stud')
            studs.append(obj)
    return [cloth, *sewn_to(cloth, edges), *sewn_to(cloth, studs, 0)]


def chap_opening(co: np.ndarray) -> np.ndarray:
    """A strap down the outside of each leg, open at the front, the inner thigh and the back."""
    return np.minimum(co[:, 0] - 0.082, 0.026 + 0.45 * (co[:, 0] - 0.076) - np.abs(co[:, 1] + 0.012))


def fringe_strand(root: np.ndarray, out: np.ndarray, i: int) -> bpy.types.Object:
    length = 0.062 + 0.010 * np.sin(i * 2.3 + 1)
    path = np.array([root + out * (0.002 + 0.022 * np.sin(v * 1.4)) + [0, 0.034 * v, -length * v ** 1.2] for v in np.linspace(0, 1, 7)])
    return parts.tube('fringeStrand', 'coat', path, 0.0046, 0.0009, np.array([1., 0, 0]), 6)


def chaps() -> list[bpy.types.Object]:
    """A fringed leather strap down the outside of each leg, open everywhere else, with turquoise and copper conchos."""
    leather = tailor.fitted('chapStrap', 'coat', tailor.LEGS, [tailor.below(CHAPS_TOP), tailor.above(tailor.BOOT_TOP - 0.004)], 0.009, opening=chap_opening, frames=0)
    tree = parts.surface_tree(leather)
    strips, studs = [], []
    for i, z in enumerate(np.linspace(CHAPS_TOP - 0.018, tailor.BOOT_TOP + 0.045, FRINGES)):
        hit, normal, _, _ = tree.ray_cast(Vector((0.30, -0.012, z)), Vector((-1, 0, 0)))
        if hit is None:
            continue
        root, out = np.array(hit), np.array(normal)
        strips.append(fringe_strand(root, out, i))
        if i % 6 == 2:
            studs.append(tailor.aim(tailor.boss('concho', 0.0075, 0.0075, 0.0030, power=0.65), root + out * 0.0030, out))
    for obj in studs:
        parts.label(obj, 'stud')
    return [leather, *sewn_to(leather, [parts.join('fringe', strips), *studs], 0)]


def hat() -> list[bpy.types.Object]:
    """A black felt crown and a wide curled brim, with a turquoise and copper concho band."""
    # A sloping cattleman's crown with two pressed valleys. The band follows the base of the felt.
    theta = np.linspace(0, 2 * np.pi, 84, endpoint=False)
    foot = gear.helmet_point(theta, 0.77, -0.007)
    outward = np.c_[np.cos(theta), np.sin(theta), np.zeros_like(theta)]
    rows = [gear.helmet_point(theta, 0.91, -0.005), foot]
    for scale, height, dent in ((1.02, 1.611, 0), (0.96, 1.663, 0.003), (0.88, 1.707, 0.013),
                                (0.76, 1.720, 0.023), (0.61, 1.717, 0.036), (0.28, 1.700, 0.024)):
        row = gear.HELMET + (foot - gear.HELMET) * scale
        row[:, 2] = height + 0.012 * np.sin(theta) - dent * np.exp(-((np.abs(row[:, 0]) - 0.036) / 0.025) ** 2)
        rows.append(row)
    crown = parts.grid('hat', 'coat', np.array(rows), wrap=True, close_ends=True)
    band_line = (foot + rows[2]) / 2 + outward * 0.003
    band = parts.band('hatBand', 'belt', band_line, tailor.UP, [(-0.003, -0.012), (0.002, -0.011), (0.002, 0.011), (-0.003, 0.012)])
    conchos = [tailor.aim(tailor.boss('hatConcho', 0.008, 0.008, 0.003, power=0.65), point + out * 0.002, out)
               for point, out in zip(band_line[3::6], outward[3::6])]
    for obj in conchos:
        parts.label(obj, 'stud')
    return [curled_brim(0.102, 0.068), *(parts.rigid(obj, 'head') for obj in (crown, band, parts.join('hatConchos', conchos)))]


def hardware_belt() -> list[bpy.types.Object]:
    """Belt and buckle in turquoise and copper."""
    body = bpy.data.objects['body']
    belt = tailor.belt(body, width=0.034, ease=0.0045)
    buckle = tailor.aim(tailor.boss('buckle', 0.026, 0.020, 0.0075, power=0.62), *tailor.front_of(belt, 0.0, tailor.WAIST))
    parts.label(buckle, 'stud')
    return sewn_to(body, [belt, buckle], 3)


def spur() -> list[bpy.types.Object]:
    """A turquoise and copper star spur behind the heel of the left boot."""
    heel = np.array([0.056, 0.036, 0.108])
    arm = parts.tube('spurArm', 'stud', np.array([heel + [0, 0.034 * v, 0.006 * v] for v in np.linspace(0, 1, 6)]), 0.0038, 0.0038, np.array([0, 0, 1.0]), 8)
    wheel = star_charm(0.0175, 0.0028)
    parts.label(wheel, 'stud')
    rig.place(wheel.data, rig.positions(wheel.data) @ np.array([[0, 1.0, 0], [0, 0, 1.0], [1.0, 0, 0]]) + heel + [0, 0.040, 0.007])
    return [parts.rigid(obj, 'footL') for obj in (arm, wheel)]


def hoop_earring() -> bpy.types.Object:
    """A small turquoise and copper hoop, below the left side of the helmet."""
    hoop = tailor.torus('hoop', 'stud', np.array([0.099, -0.036, 1.424]), np.array([0.97, -0.24, 0]), 0.0150, 0.0021, 0.0021, 32, 10)
    return parts.rigid(hoop, 'head')


def build() -> Clothes:
    """Rhinestone bikini top, open denim vest, denim cutoffs, fringed outer-leg chaps and a black felt hat, in turquoise and copper hardware."""
    without_jacket_and_shorts()
    top = bikini_top()
    shorts = tight_shorts(SHORTS_TOP, SHORTS_HEM)
    belt_pieces = hardware_belt()
    clothes = Clothes([*top, *vest(), *shorts, *belt_pieces, *hat()],
                      [*chaps(), *spur(), hoop_earring(), *handwear(guards=False)])
    remove_skin_under_shorts(SHORTS_TOP, SHORTS_HEM)
    return clothes
