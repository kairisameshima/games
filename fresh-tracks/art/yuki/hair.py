from functools import partial

import numpy as np

from head import FRINGE, TAILS, Base, Strand, to_rider, turn_normals
from outfit import BODY, Piece, Weights, fleece, linear, rigid
from shapes import Profile, Surface, basis, share_along, smoothstep, surface, thin, unit, vector
from skeleton import HEAD, SIDES, TAIL_LINKS

# Colours from root to tip, with one bright band where light would catch the bend.
SHINE_AT = [0.0, 0.16, 0.34, 0.5, 0.78, 1.0]
SHINE = ["#f4749f", "#ff86ac", "#ffc2d5", "#ff98ba", "#ffabc6", "#ffcddd"]

# The tails leave the head below the hat, fuller and longer than the base model wears them.
TAIL_ROOT = vector((-0.034, 0.096, 0.136))
TAIL_GROWTH = vector((1.55, 1.3, 1.35))
TAIL_BASE_ROOT = vector((0.0644, 1.6019, 0.0223))
# Strands gather at the tie and close up again toward the tip, or the ends splay out like petals when seen from behind.
GATHER = Profile([0.0, 0.1, 0.3, 0.6, 0.85, 1.0], [0.3, 0.7, 1.0, 0.95, 0.62, 0.38], 0.05)
# A solid core under the strands, or the tails look like loose ribbons from behind. Radius from root to tip.
CORE_AT = [0.0, 0.12, 0.35, 0.6, 0.85, 1.0]
CORE_RADIUS = Profile(CORE_AT, [0.02, 0.034, 0.05, 0.044, 0.022, 0.004], 0.04)
CORE_FLATTEN = 0.72
CORE_LOBES = 5
# Fluffy ties cover the ends of the strands where the tails begin.
TIE_AT = 0.028
TIE_RADIUS = 0.027
TIE_BALL = 0.027

# The two longest strands in front of each ear swing on their own.
LOCKS = {"right": (15, 17, 19, 21), "left": (14, 16, 18, 20)}
LOCK_ROOT = vector((0.047, 0.105, 0.105))
LOCK_TIP = vector((0.052, -0.03, 0.095))

FRINGE_TRIANGLES = 1000
LOCK_TRIANGLES = 460
TAIL_TRIANGLES = 800
CORE_TRIANGLES = 420


def merge(strands: list[Strand]) -> Strand:
    offsets = np.cumsum([0] + [len(strand.points) for strand in strands[:-1]])
    return Strand(
        np.concatenate([strand.points for strand in strands]),
        np.concatenate([strand.normals for strand in strands]),
        np.concatenate([strand.triangles + offset for strand, offset in zip(strands, offsets)]),
        np.concatenate([strand.share for strand in strands]),
    )


def slim(strand: Strand, target: int) -> Strand:
    """Thins a strand, taking normals and root-to-tip shares from the nearest original points."""
    points, triangles = thin(strand.points, strand.triangles, target)
    nearest = np.empty(len(points), dtype=np.int64)
    for start in range(0, len(points), 256):
        block = points[start : start + 256]
        nearest[start : start + 256] = np.argmin(((block[:, None] - strand.points) ** 2).sum(axis=2), axis=1)
    return Strand(points, strand.normals[nearest], triangles, strand.share[nearest])


def shine(share: np.ndarray) -> np.ndarray:
    colors = np.stack([linear(code) for code in SHINE])
    return np.stack([np.interp(share, SHINE_AT, colors[:, channel]) for channel in range(3)], axis=1)


def in_place(strand: Strand) -> Strand:
    return Strand(to_rider(strand.points), turn_normals(strand.normals), strand.triangles, strand.share)


def grow_tail(strand: Strand, side: float) -> Strand:
    root = to_rider((TAIL_BASE_ROOT * vector((side, 1, 1)))[None])[0]
    points = HEAD + TAIL_ROOT * vector((1, 1, side)) + (strand.points - root) * TAIL_GROWTH
    return Strand(points, unit(strand.normals / TAIL_GROWTH), strand.triangles, strand.share)


def gather(strand: Strand, spine: np.ndarray) -> Strand:
    """Draws each point toward the middle of the tail by where it sits between root and tip."""
    line = smooth_spine(spine)
    knots = np.linspace(0, 1, len(line))
    middle = np.stack([np.interp(strand.share, knots, line[:, axis]) for axis in range(3)], axis=1)
    return Strand(middle + (strand.points - middle) * GATHER(strand.share)[:, None], strand.normals, strand.triangles, strand.share)


def spine_of(strand: Strand) -> np.ndarray:
    """Points down the middle of a tail, root first."""
    knots = np.linspace(0, 1, TAIL_LINKS + 1)
    middle = [strand.points[np.argsort(np.abs(strand.share - knot))[:24]].mean(axis=0) for knot in knots]
    return np.array(middle)


def along_spine(spine: np.ndarray, points: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """The nearest place on a tail's middle line, as a root-to-tip share and a position."""
    links = len(spine) - 1
    nearest = np.full(len(points), np.inf)
    share, place = np.zeros(len(points)), np.zeros_like(points)
    for link in range(links):
        along = np.clip(share_along(points, spine[link], spine[link + 1]), 0, 1)
        here = spine[link] + along[:, None] * (spine[link + 1] - spine[link])
        away = np.linalg.norm(points - here, axis=1)
        closer = away < nearest
        nearest[closer], share[closer], place[closer] = away[closer], (link + along[closer]) / links, here[closer]
    return share, place


def smooth_spine(spine: np.ndarray) -> np.ndarray:
    knots = np.linspace(0, 1, len(spine))
    fine = np.linspace(0, 1, 17)
    return np.stack([Profile(list(knots), list(spine[:, axis]), 0.09)(fine) for axis in range(3)], axis=1)


def core(spine: np.ndarray, points: np.ndarray) -> np.ndarray:
    share, place = along_spine(spine, points)
    away = points - place
    turn = np.arctan2(away[:, 2], away[:, 0])
    # Shallow twisting furrows split the surface into locks.
    furrow = 1 - 0.16 * (0.5 + 0.5 * np.cos(turn * CORE_LOBES + share * 5)) * smoothstep(0.03, 0.2, share)
    return (np.hypot(away[:, 0] * CORE_FLATTEN, away[:, 2]) - CORE_RADIUS(share) * furrow) * 0.8


def tail_core(name: str, spine: np.ndarray) -> Piece:
    line = smooth_spine(spine)
    skin = surface(partial(core, line), line.min(axis=0) - 0.08, line.max(axis=0) + 0.08, 0.008, CORE_TRIANGLES)
    share, _ = along_spine(line, skin.points)
    return Piece(skin, shine(share) * 0.86, tail_weights(name, share))


def tail_weights(name: str, share: np.ndarray) -> Weights:
    at = np.clip(share * TAIL_LINKS - 0.5, 0, TAIL_LINKS - 1)
    return {f"{name}Tail{link}": np.maximum(0.0, 1 - np.abs(at - link)) for link in range(TAIL_LINKS)}


def finish(strand: Strand, weights: Weights) -> Piece:
    return Piece(Surface(strand.points, strand.normals, strand.triangles), shine(strand.share), weights)


def hair_pieces(base: Base) -> list[Piece]:
    pieces: list[Piece] = []
    locks = {index for strands in LOCKS.values() for index in strands}
    fringe = slim(merge([in_place(base.strand(index)) for index in FRINGE if index not in locks]), FRINGE_TRIANGLES)
    pieces.append(finish(fringe, rigid("head", fringe.points)))
    for side, name in SIDES:
        mirror = vector((1, 1, side))
        BODY.add_chain(f"{name}Lock", HEAD + np.stack([LOCK_ROOT * mirror, LOCK_TIP * mirror]), "head")
        lock = slim(merge([in_place(base.strand(index)) for index in LOCKS[name]]), LOCK_TRIANGLES)
        loose = smoothstep(0.35, 0.9, lock.share)
        pieces.append(finish(lock, {"head": 1 - loose, f"{name}Lock0": loose}))

        tail = slim(merge([grow_tail(in_place(base.strand(index)), side) for index in TAILS[side]]), TAIL_TRIANGLES)
        spine = spine_of(tail)
        tail = gather(tail, spine)
        BODY.add_chain(f"{name}Tail", spine, "head")
        pieces.append(finish(tail, tail_weights(name, tail.share)))
        pieces.append(tail_core(name, spine))
        along = unit(spine[1] - spine[0])
        # `fleece` wraps its ring round the frame's y.
        frame = basis(np.cross(along, vector((1, 0, 0))), along)
        pieces.append(fleece(spine[0] + along * TIE_AT, frame, TIE_RADIUS, TIE_BALL, 7, 9, 280, partial(rigid, f"{name}Tail0")))
    return pieces
