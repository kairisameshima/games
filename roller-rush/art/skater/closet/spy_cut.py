import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

sys.path.insert(0, str(Path(__file__).parent.parent))
import garments as tailor
import gear
import parts
import rig
from outfits import Clothes, handwear, legwear, sewn_to, without_jacket_and_shorts
from sew import settle_waist, stiffen

HOLSTER_AT = 0.690


def suit_opening(co: np.ndarray) -> np.ndarray:
    """The zip is open to below the collarbones."""
    neck = np.where((co[:, 1] < -0.02) & (np.abs(co[:, 0]) < 0.1), np.abs(co[:, 0]) - np.clip(0.42 * (co[:, 2] - 1.170), -0.05, 0.046), 1.0)
    return np.minimum(neck, tailor.sleeve_end(co, 0.985))


def holster(suit: bpy.types.Object) -> list[bpy.types.Object]:
    """Two straps around the right thigh, and a flat pouch on its outside."""
    centre = np.array([-0.078, -0.018, HOLSTER_AT])
    straps = [tailor.wrap('holsterStrap', 'belt', suit, centre + [0, 0, z], tailor.UP, [(0.0005, -0.009), (0.0036, -0.008), (0.0042, 0), (0.0036, 0.008), (0.0005, 0.009)], 60, 0.085, 0.13) for z in (0.034, -0.034)]
    hit, normal, _, _ = parts.surface_tree(suit).ray_cast(Vector((-0.4, -0.012, HOLSTER_AT)), Vector((1, 0, 0)))
    pouch = tailor.boss('pouch', 0.024, 0.052, 0.022, 0.35)
    out, up = np.array(normal), np.array([0, 0, 1.0])
    side = np.cross(up, out)
    side /= np.linalg.norm(side)
    rig.place(pouch.data, rig.positions(pouch.data) @ np.stack([side, np.cross(out, side), out]) + np.array(hit) + out * 0.004)
    parts.label(pouch, 'sheath')
    sewn_to(suit, [*straps, pouch], 0)
    stiffen(pouch)
    return [*straps, pouch]


def visor() -> bpy.types.Object:
    """One dark lens across the front of the helmet, pushed up from her eyes."""
    across, down = np.linspace(-1.15, 1.15, 41), np.linspace(0, 1, 9)
    rows = []
    for v in down:
        shape = np.sqrt(np.clip(1 - (across / 1.2) ** 4, 0, 1))
        t = 0.76 + (v - 0.5) * 0.24 * shape
        bulge = 0.004 + 0.010 * np.sin(np.pi * np.clip(v, 0.02, 0.98)) ** 0.5 * shape
        rows.append([gear.helmet_point(np.array(-np.pi / 2 + a), np.array(height), -float(b)) for a, height, b in zip(across, t, bulge)])
    lens = parts.grid('visor', 'mask', np.array(rows))
    return parts.rigid(lens, 'head')


def build() -> Clothes:
    without_jacket_and_shorts()
    suit = tailor.fitted('catsuit', 'suit', (*tailor.TORSO, *tailor.ARMS, *tailor.LEGS), [tailor.above(tailor.BOOT_TOP)], 0.0046, opening=suit_opening, hips=0.008, legs=0.007, slack=0.010, bending=9.0, frames=20)
    neck = sewn_to(suit, [tailor.tape('neckEdge', 'collar', tailor.neckline(suit), np.array([0, -0.35, 0.94]), 0.012)])
    belt = tailor.belt(suit, width=0.040, ease=0.0010)
    buckle = tailor.aim(tailor.boss('buckle', 0.026, 0.018, 0.007, 0.5), *tailor.front_of(belt, 0.0, tailor.WAIST))
    for obj in (belt, buckle):
        sewn_to(suit, [obj], 3)
        settle_waist(obj)
    pull = tailor.aim(tailor.boss('zipPull', 0.0055, 0.0120, 0.004), *tailor.front_of(suit, 0.0, 1.150))
    sewn_to(suit, [pull], 0)
    return Clothes([suit, *neck, belt, buckle, pull, *holster(suit), visor()], [*legwear(suit, socks=False), *handwear()], sealed=(rig.BELLY, rig.THIGH, rig.UPPER_ARM))
