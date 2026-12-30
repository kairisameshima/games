import bpy
import numpy as np
from mathutils import Vector

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, without_jacket_and_shorts
from outfits.shared.bodice import ankle_sock, close_waist
from outfits.shared.bow import knot, puffed
from outfits.shared.uniform import covered_briefs, slim_under_sleeves


def sailor_collar(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Run the braid unbroken from the square back, over the shoulder and down to the knot."""
    tree = parts.surface_tree(top)
    across = np.linspace(0, 1, 17)
    rows = []

    def fold(inside: float, outside: float, z: float, turn: float) -> None:
        # The rays fan over the shoulder. The square corners hang straight past the sides of the blouse.
        out = Vector((0, np.cos(turn), np.sin(turn)))
        x = outside + (inside - outside) * across
        depth = []
        for u in x:
            origin = Vector((u, 0, z))
            # Stop at the centre plane: rays through the neck opening must not hit the opposite wall.
            hit, _, _, _ = tree.ray_cast(origin + 0.28 * out, -out, 0.28)
            depth.append((hit - origin).dot(out) if hit else np.nan)
        valid = np.isfinite(depth)
        distance = np.interp(across, across[valid], np.array(depth)[valid])
        if turn == 0:
            distance = np.maximum(distance, 0.032)
        distance += 0.007 + 0.002 * np.cos(across * np.pi)
        rows.append(np.column_stack([x, np.zeros_like(x), np.full_like(x, z)]) + np.outer(distance, out))

    for t in np.linspace(0, 1, 15, endpoint=False):
        fold(0.0, 0.116 + 0.010 * t, 1.167 + 0.134 * t, 0.0)
    for t in np.linspace(0, 1, 21):
        fold(0.056 * rig.smoothstep(0.07, 0.48, t), 0.126 + 0.012 * np.sin(np.pi * t), 1.301, np.pi * t)
    for t in np.linspace(0, 1, 16)[1:]:
        fold(0.056 * (1 - t), 0.126 - 0.101 * t, 1.301 - 0.116 * t, np.pi)
    flap = parts.grid('sailorCollarL', 'collar', np.array(rows))
    return [flap, parts.mirrored(flap, 'sailorCollarR')]


def scarf(top: bpy.types.Object) -> list[bpy.types.Object]:
    """Two folded strips drawn through a slide, with unequal, pointed ends."""
    front = np.array([0.0, -1.0, 0.0])
    centre = np.array([0.0, -0.020, 1.206])
    pieces = []
    for sign, length in ((1, 0.147), (-1, 0.119)):
        path = parts.spline([(sign * 0.064, -0.002, 1.321), (sign * 0.041, -0.013, 1.274),
                             (sign * 0.023, -0.017, 1.234), centre], 19)
        pieces.append(parts.tube('neckerchief', 'ribbon', path, lambda t: 0.006 + 0.010 * np.sin(t * 2.9), 0.005, front, power=0.65))
        tail = puffed('scarfEnd', 'ribbon', centre, np.array([sign * 0.28, 0, -1.0]), np.array([sign, 0.0, 0.0]),
                      length, 0.026, 0.006, lambda t: np.minimum(0.39 + t, 3.45 * (1 - t)))
        pieces.append(tail)
    pieces.append(knot('lining', centre + front * 0.007, front, 0.021, 0.010))
    pieces.append(tailor.aim(tailor.boss('scarfPin', 0.008, 0.008, 0.004, steps=16), centre + front * 0.016, front))
    tree = parts.surface_tree(top)
    for obj in pieces:
        co = rig.positions(obj.data)
        co[:, 1] += [tree.ray_cast(Vector((x, -0.5, z)), -front)[0].y for x, _, z in co]
        rig.place(obj.data, co)
    return pieces


def sakura() -> list[bpy.types.Object]:
    """Enamel blossom with a notch at each petal tip and a brass centre."""
    root = gear.helmet_point(np.radians(-46), np.array(0.748), -0.002)
    normal = root - gear.HELMET
    normal /= np.linalg.norm(normal)
    side = np.cross(tailor.UP, normal)
    side /= np.linalg.norm(side)
    up = np.cross(normal, side)
    angle = np.linspace(0, 2 * np.pi, 80, endpoint=False)
    phase = np.cos(5 * angle)
    radius = 0.016 + 0.016 * np.sqrt(0.5 + 0.5 * phase) - 0.005 * np.maximum(phase, 0) ** 12
    petals = np.outer(radius * np.cos(angle), up) + np.outer(radius * np.sin(angle), side)
    rows = [root + petals * size + normal * height for size, height in ((0.75, -0.006), (1, -0.001), (1, 0.002), (0.94, 0.004), (0.28, 0.006))]
    flower = parts.grid('sakura', 'mask', np.array(rows), wrap=True, close_ends=True)
    parts.face_outward(flower)
    stud = tailor.aim(tailor.boss('centre', 0.007, 0.007, 0.006, steps=16), root + normal * 0.006, normal)
    return [parts.rigid(obj, 'head') for obj in (flower, stud)]


def build() -> Clothes:
    without_jacket_and_shorts()
    blouse = tailor.fitted('blouse', 'suit', (*tailor.TORSO, rig.UPPER_ARM), [tailor.above(0.967)], 0.010,
                           opening=tailor.short_sleeves, reshape=tailor.wide_sleeves, hips=0.014, slack=0.046, bending=5.0, frames=22)
    pleats, bones = tailor.skirt(blouse, hem=0.598, flare=0.275)
    waist = tailor.belt(blouse, width=0.045, ease=0.003)
    # Tuck the lower seam in after measuring the skirt, so it stays inside the moving pleats.
    co = rig.positions(blouse.data)
    co[:, :2] *= 1 - 0.12 * rig.smoothstep(0.998, 0.975, co[:, 2])[:, None]
    rig.place(blouse.data, co)
    edges = [*sailor_collar(blouse), *scarf(blouse), tailor.tape('neck', 'lining', tailor.neckline(blouse), np.array([0, -0.35, 0.94]), 0.012)]
    for loop in tailor.loops(blouse):
        if abs(loop[:, 0].mean()) > 0.1:
            edges.append(tailor.tape('cuff', 'lining', loop, tailor.arm_axis(loop), 0.013, 0.0036))
    close_waist(blouse, [waist], edges)
    slim_under_sleeves(0.56)
    return Clothes([blouse, *edges, waist, pleats, *sakura(), *covered_briefs('trousers')],
                   [*ankle_sock(0.422, False), *handwear(guards=False)], bones, swinging=[pleats])
