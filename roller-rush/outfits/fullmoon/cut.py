import bpy
import numpy as np

import garments as tailor
import parts
import rig
from dressing import Clothes, sewn_to, without_jacket_and_shorts
from outfits.kitsune.cut import fox_ear
from outfits.shared.bob import bob
from outfits.shared.chains import chain_bones, chain_weights
from outfits.shared.hoods import front_zip, raised_hood
from outfits.shared.jewellery import star_charm
from outfits.shared.suits import straps
from outfits.shared.uniform import covered_briefs, fluff, stockings
from sew import settle_waist


def plume_radius(t: float) -> float:
    return float(np.interp(t, [0, 0.12, 0.38, 0.55, 0.72, 0.87, 0.97, 1],
                              [0.026, 0.046, 0.079, 0.084, 0.067, 0.038, 0.013, 0.001]))


def tail() -> tuple[bpy.types.Object, tailor.Bones]:
    path = parts.spline([[0, 0.062, 0.982], [0.002, 0.143, 0.964], [0.034, 0.238, 0.881],
                         [0.087, 0.305, 0.795], [0.178, 0.376, 0.758], [0.254, 0.419, 0.771],
                         [0.294, 0.458, 0.821]], 49)
    # The pointed locks follow the same bones as the central volume. Their roots
    # finish inside it to keep the silhouette continuous when the tail curls.
    tangent = np.gradient(path, axis=0)
    tangent /= np.linalg.norm(tangent, axis=1, keepdims=True)
    side = np.cross(tangent, tailor.UP)
    side /= np.linalg.norm(side, axis=1, keepdims=True)
    normal = np.cross(side, tangent)
    core = parts.tube('brush', 'cape', path, plume_radius, plume_radius, normal, 20)
    pieces = [core]
    for row, start in enumerate((3, 12, 22, 30)):
        t = np.arange(start, start + 15)
        fall = np.linspace(0, 1, len(t))
        radii = np.array([plume_radius(i / (len(path) - 1)) for i in t])
        for j in range(10):
            theta = 2 * np.pi * (j + 0.5 * row) / 10
            out = np.sin(theta) * normal[t] + np.cos(theta) * side[t]
            edge = path[t] + out * (radii * (0.50 + 0.81 * fall))[:, None]
            scale = radii[4] * 0.31
            lock = parts.tube('tuft', 'cape', edge, lambda u: scale * (1 - u ** 2),
                              lambda u: scale * 0.79 * (1 - u ** 2), out, 6)
            pieces.append(lock)
    plume = parts.join('brush', pieces)
    names = [f'tailHips_wolf_{i}' for i in range(1, 7)]
    chain_weights(plume, path, names)
    return plume, chain_bones(names, 'hips', path)


def wolf_ear() -> bpy.types.Object:
    ear = fox_ear()
    co = rig.positions(ear.data)
    co = (co - co.mean(0)) * [1.24, 1.28, 0.93] + co.mean(0) + [0.027, -0.021, 0.011]
    co[:, 0] += 0.024 * rig.smoothstep(1.685, 1.777, co[:, 2])
    rig.place(ear.data, co)
    parts.label(ear, 'sock')
    return parts.rigid(ear, 'head')


def sleeves() -> list[bpy.types.Object]:
    cover = tailor.fitted('sleeve', 'coat', tailor.ARMS, [], 0.013, frames=0,
                          opening=lambda p: np.minimum(tailor.sleeve_end(p, 0.91), -tailor.short_sleeves(p, 0.37)))
    rolls = [fluff('cuff', edge, tailor.arm_axis(edge), 0.019) for edge in tailor.loops(cover)]
    return [cover, *sewn_to(cover, rolls)]


def neckline(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    front = rig.smoothstep(0.012, -0.064, y)
    valley = 0.127 * rig.smoothstep(0.060, 0.0, np.abs(x))
    edge = 1.179 + (0.092 - valley - 0.058 * rig.smoothstep(0.072, 0.116, np.abs(x))) * front
    return edge - z


def shoulders(co: np.ndarray) -> np.ndarray:
    x, _, z = co.T
    return np.minimum(z - 1.308 + 1.88 * x ** 2, tailor.short_sleeves(co, 0.14))


def build() -> Clothes:
    without_jacket_and_shorts()
    top = tailor.fitted('wolf', 'suit', tailor.TORSO, [tailor.above(0.966)], 0.0055, opening=neckline, frames=0)
    settle_waist(top)
    zip_line = front_zip(top, 1.136, 0.982, star_charm(0.016, 0.004))
    mantle = tailor.fitted('bolero', 'suit', (*tailor.TORSO, *tailor.ARMS), [], 0.011, opening=shoulders, frames=0)
    plume, bones = tail()
    socks = stockings('rib')
    fur = [fluff('warmers', loop, tailor.UP, 0.011) for loop in tailor.loops(socks[0]) if loop[:, 2].mean() > 0.5]
    return Clothes([top, mantle, *straps(), *zip_line, *raised_hood('fur', 0.030), plume, *covered_briefs('trousers')],
                   [wolf_ear(), *sleeves(), *socks, *sewn_to(socks[0], fur)],
                   bones, swinging=[plume], braids=bob(-0.008))
