import bpy
import numpy as np

import garments as tailor
import gear
import parts
import rig
from dressing import Clothes, handwear, sewn_to, without_jacket_and_shorts
from outfits.shared.bow import loop_outline, puffed
from outfits.shared.headwear import forehead_gem
from outfits.shared.suits import leg_line, on_skin, strap, straps
from outfits.shared.uniform import stockings
from sew import hold_waist, join_thighs

# --- Balconette bra: a flat scalloped top edge over full round cups, cropped high to bare the midriff. ---
CUP_INNER, CUP_OUTER = 0.010, 0.118
CUP_BASE, CUP_RISE = 1.206, 0.020
CUP_SCALLOPS, CUP_AMP = 3, 0.0130
BAND_TOP_SIDE, BAND_BOTTOM = 1.188, 1.146

# --- High-waisted full briefs: opaque seat and hip coverage, no skirt. ---
WAIST_TOP = 0.995
HIP = 0.915

# --- Suspenders from the brief's hem to the stocking top, on the left leg. ---
FRONT_GARTER = [(0.106, -0.085, 0.928), (0.101, -0.100, 0.760), (0.099, -0.090, 0.630)]
BACK_GARTER = [(0.100, 0.083, 0.908), (0.092, 0.082, 0.745), (0.092, 0.072, 0.630)]

# --- Fan-shell head ornament at the left temple. ---
FAN_AZIMUTH, FAN_T = np.radians(-43), 0.70


def bra_edge(co: np.ndarray) -> np.ndarray:
    """Balconette top edge: a flat band at the sides and back, three soft scallops rising over each round cup in front."""
    x, y, z = co.T
    ax = np.abs(x)
    front = rig.smoothstep(0.03, -0.035, y)
    in_cup = rig.smoothstep(CUP_INNER - 0.006, CUP_INNER + 0.006, ax) * rig.smoothstep(CUP_OUTER + 0.006, CUP_OUTER - 0.006, ax)
    envelope = CUP_BASE + CUP_RISE * rig.smoothstep(CUP_INNER, CUP_INNER + 0.03, ax) * rig.smoothstep(CUP_OUTER, CUP_OUTER - 0.03, ax)
    pitch = (CUP_OUTER - CUP_INNER) / CUP_SCALLOPS
    phase = (ax - CUP_INNER) / pitch
    wave = 0.5 - 0.5 * np.cos(2 * np.pi * np.clip(phase, 0, CUP_SCALLOPS))
    cup_line = envelope + CUP_AMP * wave * in_cup
    upper = cup_line * front + BAND_TOP_SIDE * (1 - front)
    return np.minimum(upper - z, z - BAND_BOTTOM)


def edge_tapes(cloth: bpy.types.Object, width: float, high_width: float | None = None, high_above: float = 0.95) -> list[bpy.types.Object]:
    """Piping around every open edge of a fitted cup or brief panel."""
    edges = []
    for loop in tailor.loops(cloth):
        middle = loop.mean(0)
        w = high_width if high_width is not None and middle[2] > high_above else width
        axis = tailor.UP if abs(middle[0]) < 0.03 else np.array([np.sign(middle[0]) * 0.75, 0.0, 0.66])
        edges += sewn_to(cloth, [tailor.tape('edge', 'collar', loop, axis, w, 0.0024, 96)])
    return edges


def balconette_bra() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    top = tailor.fitted('balconette', 'suit', (rig.CHEST, rig.BELLY, rig.SHOULDER), [], 0.0036, opening=bra_edge, frames=0)
    return top, edge_tapes(top, 0.008)


def bottom_edge(co: np.ndarray) -> np.ndarray:
    x, y, z = co.T
    return np.minimum(WAIST_TOP - z, z - leg_line(x, y, hip=HIP))


def high_waist_bottom() -> tuple[bpy.types.Object, list[bpy.types.Object]]:
    """A custom high-waisted bottom cut straight from the body, not the swappable runtime briefs."""
    body = bpy.data.objects['body']
    join_thighs(body)
    hold_waist(WAIST_TOP)
    bottom = tailor.fitted('highBrief', 'suit', (rig.BELLY, rig.THIGH), [], 0.0036, opening=bottom_edge,
                           hips=0.009, legs=0.008, slack=0.008, bending=9.0, frames=14)
    return bottom, edge_tapes(bottom, 0.006, high_width=0.012)


def pearl(name: str, radius: float, centre: np.ndarray, steps: int = 6) -> bpy.types.Object:
    """A small lustrous bead, lathed from a half circle."""
    theta = np.linspace(0, np.pi, steps)
    profile = [(radius * np.sin(t), -radius * np.cos(t)) for t in theta]
    return gear.revolve(name, 'clasp', profile, tuple(centre), 'Z', steps=10)


def pearl_swag(name: str, panel: bpy.types.Object, width: float, z: float, sag: float, count: int) -> bpy.types.Object:
    """Drape across the sewn panel, not the skin behind it. The middle beads hang lowest."""
    tree = parts.surface_tree(panel, bpy.data.objects['body'])
    beads = []
    for t in np.linspace(-1, 1, count):
        point, normal, _, _ = tree.ray_cast((t * width, -0.5, z - sag * (1 - t * t)), (0, 1, 0))
        radius = 0.0062 - 0.0024 * t * t
        beads.append(pearl(name, radius, np.array(point) + np.array(normal) * radius * 0.65))
    return sewn_to(panel, [parts.join(name, beads)], 1)[0]


def suspenders(socks: bpy.types.Object, bottom: bpy.types.Object) -> list[bpy.types.Object]:
    """Two straps from the brief's hem to the stocking top of the left leg, each ending in a pearl clip."""
    body = bpy.data.objects['body']
    tree = parts.surface_tree(body, socks, bottom)
    front = strap(tree, FRONT_GARTER, 0.0055)
    back = strap(tree, BACK_GARTER, 0.0055)
    clips = []
    for end in (FRONT_GARTER[-1], BACK_GARTER[-1]):
        point, _ = on_skin(tree, np.array([end]), 0.008)
        clips.append(pearl('garterClip', 0.006, point[0]))
    return sewn_to(body, [front, back, *clips], 1)


def shell_fan() -> list[bpy.types.Object]:
    """A fan of five lacquered shell blades at the left temple, tallest in the middle, with a pearl at its hinge."""
    mount = gear.helmet_point(FAN_AZIMUTH, FAN_T, -0.003)
    out = mount - gear.HELMET
    out /= np.linalg.norm(out)
    up = tailor.UP - out * out[2]
    up /= np.linalg.norm(up)
    side = np.cross(up, out)
    blades = []
    for i in range(-2, 3):
        axis = up + side * (0.38 * i + 0.34) + out * 0.35
        blades.append(puffed('shellBlade', 'fan', mount, axis, side, 0.092 - 0.006 * i ** 2, 0.016, 0.004, loop_outline))
    hinge = tailor.torus('fanHinge', 'brass', mount, out, 0.013, 0.003, 0.003, 24, 8)
    centre = pearl('fanPearl', 0.010, mount + out * 0.006)
    return [parts.rigid(obj, 'head') for obj in (*blades, hinge, centre)]


def build() -> Clothes:
    without_jacket_and_shorts()
    top, top_edges = balconette_bra()
    bottom, bottom_edges = high_waist_bottom()
    socks = stockings('collar')
    chest = pearl_swag('chestSwag', top, 0.094, 1.182, 0.022, 17)
    hip = pearl_swag('hipSwag', bottom, 0.105, 0.981, 0.026, 19)
    point, out = tailor.front_of(top, 0.0, 1.193)
    clasp = sewn_to(top, [pearl('gorePearl', 0.010, point + out * 0.005)], 1)[0]
    return Clothes(
        [top, *top_edges, bottom, *bottom_edges, *straps(), hip, chest, clasp, *forehead_gem()],
        [*socks, *suspenders(socks[0], bottom), *shell_fan(), *handwear(guards=False)],
    )
