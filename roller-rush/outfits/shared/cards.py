import bpy
import numpy as np

import parts
import rig

CARD_W, CARD_H, CARD_THICK = 0.050, 0.075, 0.0010


# --- Garter and fanned cards. ---


def card_outline(w: float, h: float, radius: float, n: int = 6) -> np.ndarray:
    corners = [(w / 2 - radius, radius), (w / 2 - radius, h - radius), (-w / 2 + radius, h - radius), (-w / 2 + radius, radius)]
    spans = [(-90, 0), (0, 90), (90, 180), (180, 270)]
    out = []
    for (cx, cy), (a0, a1) in zip(corners, spans):
        for a in np.linspace(a0, a1, n, endpoint=False):
            rad = np.radians(a)
            out.append((cx + radius * np.cos(rad), cy + radius * np.sin(rad)))
    return np.array(out)


def tag_local(obj: bpy.types.Object, base: np.ndarray, side: np.ndarray, up: np.ndarray, tag: float, scale_side: float, scale_up: float) -> None:
    """Overwrites the `coat` corner attribute with local (u, v, tag) so the painter knows which card it is."""
    co = rig.positions(obj.data)
    u = (co - base) @ side / scale_side
    v = (co - base) @ up / scale_up
    values = np.stack([u, v, np.full(len(co), tag)], 1).astype(np.float32)
    per_loop = values[[loop.vertex_index for loop in obj.data.loops]]
    obj.data.attributes['coat'].data.foreach_set('vector', per_loop.ravel())


def playing_card(name: str, base: np.ndarray, side: np.ndarray, up: np.ndarray, out: np.ndarray, fan_deg: float, tag: float) -> bpy.types.Object:
    angle = np.radians(fan_deg)
    rs = side * np.cos(angle) + up * np.sin(angle)
    ru = -side * np.sin(angle) + up * np.cos(angle)
    outline = card_outline(CARD_W, CARD_H, 0.004)
    rows = [base + np.outer(outline[:, 0], rs) + np.outer(outline[:, 1], ru) + out * rise for rise in (-CARD_THICK / 2, CARD_THICK / 2)]
    obj = parts.grid(name, 'collar', np.array(rows), wrap=True, close_ends=True)
    tag_local(obj, base, rs, ru, tag, CARD_W / 2, CARD_H)
    return obj
