import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import knot, puffed
from outfits.shared.uniform import covered_briefs, right_only, stockings
from outfits.shared.velvet import FRONT, cuffs, drape, drape_front, lined_top, mini, open_coat


def shirt_edge(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    # The torso narrows below the arms. Measure the opening around it so
    # the placket never turns the corner and cuts a hole in the side seam.
    turn = np.arctan2(np.abs(x), -y - 0.015)
    edge = np.interp(z, [0.98, 1.13, 1.21, 1.31], [0.59, 0.85, 0.75, 0.41])
    hem = np.maximum(z - 0.975, np.abs(x) - 0.204)
    return np.minimum.reduce([hem, 0.1 * (turn - edge), tailor.sleeve_end(co, 0.70)])


def blousing(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    sleeve = rig.smoothstep(0.176, 0.235, np.abs(x))
    folds = 0.012 * np.cos(71 * z + 4 * x) * sleeve
    loose = rig.smoothstep(1.20, 1.095, z) * (1 - sleeve)
    out = co.copy()
    out[:, 0] += 0.012 * loose * np.sign(x)
    out[:, 1] += (folds + 0.023 * loose) * np.tanh((y + 0.012) * 30)
    return out


def tie_and_points(shirt: bpy.types.Object, lining: bpy.types.Object) -> list[bpy.types.Object]:
    points = [puffed('point', 'lining', np.array([side * 0.031, -0.005, 1.321]), np.array([side * 0.43, 0, -1.0]),
                     np.array([side, 0, 0.0]), 0.106, 0.032, 0.004, lambda t: np.minimum(0.85 + t, 1.7 * (1 - t) + 0.04))
              for side in (-1, 1)]
    centre = np.array([-0.003, -0.016, 1.260])
    for side in (-1, 1):
        path = parts.spline([centre, [side * 0.025, -0.014, 1.290], [side * 0.039, -0.009, 1.314]], 22)
        points.append(parts.tube('tieBand', 'ribbon', path, 0.010, 0.0022, FRONT, 8))
    points.append(knot('ribbon', centre + FRONT * 0.002, FRONT, 0.0165, 0.009))
    # Bias-cut blade drifts sideways from the undone knot.
    fall = np.linspace(0, 1, 60)
    width = np.interp(fall, [0, 0.08, 0.91, 1], [0.008, 0.011, 0.023, 0.0005])
    centreline = np.stack([-0.003 - 0.046 * fall ** 1.4, -0.015 - 0.010 * fall ** 2, 1.261 - 0.245 * fall], 1)
    rows = np.array([centreline + np.stack([width * t, np.full_like(fall, 0.002 * t * t), -0.16 * t * width], 1)
                     for t in np.linspace(-1, 1, 9)])
    points.append(parts.grid('blade', 'ribbon', rows, flip=True))
    return drape_front(points, [shirt, lining])


def build() -> Clothes:
    without_jacket_and_shorts()
    camisole = lined_top(ties=False)
    shirt = open_coat(shirt_edge, 0.018, blousing)
    shirt_parts = [shirt, *cuffs(shirt, 'lining', 0.043), *tie_and_points(shirt, camisole[0])]
    tree = parts.surface_tree(shirt)
    for z in (1.084, 1.044, 1.004):
        angle = np.interp(z, [0.98, 1.13], [0.68, 0.94])
        out = np.array([-np.sin(angle), -np.cos(angle), 0])
        point, normal, _, _ = tree.ray_cast([0, -0.015, z] + 0.18 * out, -out)
        button = tailor.aim(tailor.boss('button', 0.0055, 0.0055, 0.0025, steps=16), np.array(point), np.array(normal))
        shirt_parts.extend(sewn_to(shirt, [button]))
    cone = mini(0.771, 0.22)
    turn = np.linspace(0, 2 * np.pi, 144, endpoint=False)
    fall = np.linspace(0, 1, 18)[:, None]
    skirt, bones = drape(cone, turn, fall * (1 - 0.09 * np.cos(turn) ** 4), 0.004 * fall * np.cos(10 * turn))
    turn = np.linspace(-1.02, np.pi + 1.02, 112)
    length = 0.33 + 0.28 * np.sin(turn) ** 2 - 0.20 * np.clip(-np.sin(turn), 0, 1) ** 4
    tails, _ = drape(cone, turn, fall * length, 0.014 + 0.005 * np.sin(12 * turn) * fall, 'coat', False)
    odd_pair = [*stockings('rib'), *right_only(stockings('rib'))]
    return Clothes([*camisole, *shirt_parts, skirt, tails, *odd_pair, *covered_briefs('trousers')], [], bones,
                   swinging=[skirt, tails], sealed=(rig.UPPER_ARM,))
