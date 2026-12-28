import sys
from pathlib import Path

import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

sys.path.insert(0, str(Path(__file__).parent))

from glb import ELEMENT_BUFFER, Writer, signed, unsigned  # noqa: E402
from hair import hair_pieces  # noqa: E402
from head import EXPRESSIONS, PAINTED_PARTS, SOLID_PARTS, Base, FaceMesh, paint_atlas  # noqa: E402
from outfit import BODY, Piece, dress, goggles  # noqa: E402
from shapes import Surface, unit  # noqa: E402
from skeleton import HEAD, Skeleton  # noqa: E402

OUTPUT = Path(__file__).parents[2] / "src/assets/yuki.glb"
WEBP_QUALITY = 88

INFLUENCES = 4
# Corners darken only this far, metres, and only this much, since her limbs will not stay where they were baked.
SHADE_REACH = 0.11
SHADE_RAYS = 40
SHADE_DEPTH = 0.62
# What is left of each channel in a fully closed corner: shadows keep their warmth.
SHADE_TINT = np.array([0.62, 0.42, 0.52])
# Moves smaller than this are left out of an expression, metres.
STILL = 1e-5
# Deeper than this inside another part is out of sight, metres.
BURIED = 0.004


def shade_corners(pieces: list[Piece]) -> None:
    """Darkens each point by how much of the sky the rest of her hides from it."""
    points = np.concatenate([part.surface.points for part in pieces])
    offsets = np.cumsum([0] + [len(part.surface.points) for part in pieces[:-1]])
    triangles = np.concatenate([part.surface.triangles + offset for part, offset in zip(pieces, offsets)])
    tree = BVHTree.FromPolygons(points.tolist(), triangles.tolist())
    random = np.random.default_rng(11)
    spread = unit(random.normal(size=(SHADE_RAYS, 3)))
    for part in pieces:
        hidden = np.zeros(len(part.surface.points))
        for index, (point, normal) in enumerate(zip(part.surface.points, part.surface.normals)):
            start = Vector(point + normal * 0.0025)
            for ray in unit(normal + spread * 0.98):
                distance = tree.ray_cast(start, Vector(ray), SHADE_REACH)[3]
                if distance is not None:
                    hidden[index] += 1 - distance / SHADE_REACH
        shadow = (np.clip(hidden / SHADE_RAYS * 1.35, 0, 1) * SHADE_DEPTH)[:, None]
        part.colors = part.colors * (1 - shadow + shadow * SHADE_TINT)


def drop_hidden(pieces: list[Piece]) -> int:
    """Removes triangles buried in another part that moves with the same bone, where no pose can uncover them."""
    dropped = 0
    bones = [only_bone(part) for part in pieces]
    for part, bone in zip(pieces, bones):
        points = part.surface.points
        buried = np.zeros(len(points), dtype=bool)
        for other, other_bone in zip(pieces, bones):
            if bone and other is not part and other_bone == bone and other.solid:
                buried |= other.solid(points) < -BURIED
        kept = ~buried[part.surface.triangles].all(axis=1)
        dropped += int((~kept).sum())
        part.surface.triangles = part.surface.triangles[kept]
        keep_used(part)
    return dropped


def only_bone(part: Piece) -> str | None:
    bones = [bone for bone, amount in part.weights.items() if amount.max() > 0]
    return bones[0] if len(bones) == 1 else None


def keep_used(part: Piece) -> None:
    """Drops points no triangle needs and numbers the rest in the order they are drawn, which also compresses better."""
    corners = part.surface.triangles.reshape(-1)
    _, first, inverse = np.unique(corners, return_index=True, return_inverse=True)
    order = np.argsort(first)
    used = corners[first[order]]
    rank = np.empty(len(order), dtype=np.int64)
    rank[order] = np.arange(len(order))
    part.surface = Surface(part.surface.points[used], part.surface.normals[used], rank[inverse].reshape(-1, 3))
    part.colors = part.colors[used]
    part.weights = {bone: amount[used] for bone, amount in part.weights.items()}


def strongest(weights: dict[str, np.ndarray], names: list[str], count: int) -> tuple[np.ndarray, np.ndarray]:
    table = np.zeros((count, len(names)))
    for bone, amount in weights.items():
        table[:, names.index(bone)] = amount
    joints = np.argsort(-table, axis=1)[:, :INFLUENCES]
    kept = np.take_along_axis(table, joints, axis=1)
    kept /= kept.sum(axis=1, keepdims=True)
    whole = np.round(kept * 255).astype(np.int64)
    # Rounded shares still have to add up, or the point drifts toward the origin.
    whole[:, 0] += 255 - whole.sum(axis=1)
    return joints.astype(np.uint8), whole.astype(np.uint8)


def add_indices(writer: Writer, triangles: np.ndarray, points: int) -> int:
    kind = np.uint16 if points < 65536 else np.uint32
    return writer.accessor(triangles.reshape(-1).astype(kind), target=ELEMENT_BUFFER)


def packing(points: np.ndarray) -> np.ndarray:
    """The matrix that takes 16-bit positions, -1..1, back to metres. Every bone's own matrix absorbs it."""
    low, high = points.min(axis=0), points.max(axis=0)
    matrix = np.eye(4) * (high - low).max() / 2
    matrix[:3, 3] = (low + high) / 2
    matrix[3, 3] = 1
    return matrix


def add_body(writer: Writer, pieces: list[Piece], names: list[str], pack: np.ndarray) -> int:
    counts = [len(part.surface.points) for part in pieces]
    offsets = np.cumsum([0] + counts[:-1])
    points = (np.concatenate([part.surface.points for part in pieces]) - pack[:3, 3]) / pack[0, 0]
    colors = np.concatenate([part.colors for part in pieces])
    bound = [strongest(part.weights, names, count) for part, count in zip(pieces, counts)]
    triangles = np.concatenate([part.surface.triangles + offset for part, offset in zip(pieces, offsets)])
    attributes = {
        "POSITION": writer.accessor(signed(points, np.int16), normalized=True, bounds=True),
        "NORMAL": writer.accessor(signed(np.concatenate([part.surface.normals for part in pieces]), np.int8), normalized=True),
        "COLOR_0": writer.accessor(unsigned(colors, np.uint16), normalized=True),
        "JOINTS_0": writer.accessor(np.concatenate([joints for joints, _ in bound])),
        "WEIGHTS_0": writer.accessor(np.concatenate([weights for _, weights in bound]), normalized=True),
    }
    writer.json["meshes"].append({"name": "body", "primitives": [{"attributes": attributes, "indices": add_indices(writer, triangles, len(points)), "material": 0}]})
    print(f"body: {len(points)} points, {len(triangles)} triangles")
    return len(writer.json["meshes"]) - 1


def sparse_moves(writer: Writer, moves: np.ndarray) -> int:
    """An expression as the few points it moves."""
    moved = np.nonzero(np.abs(moves).max(axis=1) > STILL)[0]
    if len(moved) == 0:
        moved = np.array([0])
    values = moves[moved].astype(np.float32)
    writer.json["accessors"].append({
        "componentType": 5126,
        "count": len(moves),
        "type": "VEC3",
        "min": np.minimum(values.min(axis=0), 0).tolist(),
        "max": np.maximum(values.max(axis=0), 0).tolist(),
        "sparse": {
            "count": len(moved),
            "indices": {"bufferView": writer.view(moved.astype(np.uint16).tobytes()), "componentType": 5123},
            "values": {"bufferView": writer.view(values.tobytes())},
        },
    })
    return len(writer.json["accessors"]) - 1


def add_face(writer: Writer, name: str, face: FaceMesh, material: int) -> int:
    attributes = {
        "POSITION": writer.accessor((face.points - HEAD).astype(np.float32), bounds=True),
        "NORMAL": writer.accessor(signed(face.normals, np.int8), normalized=True),
        "TEXCOORD_0": writer.accessor(unsigned(face.uvs, np.uint16), normalized=True),
    }
    primitive = {
        "attributes": attributes,
        "indices": add_indices(writer, face.triangles, len(face.points)),
        "material": material,
        "targets": [{"POSITION": sparse_moves(writer, face.targets[expression])} for expression in EXPRESSIONS],
    }
    writer.json["meshes"].append({"name": name, "primitives": [primitive], "extras": {"targetNames": list(EXPRESSIONS)}})
    print(f"{name}: {len(face.points)} points, {len(face.triangles)} triangles")
    return len(writer.json["meshes"]) - 1


def add_goggles(writer: Writer) -> int:
    lens = goggles()
    attributes = {
        "POSITION": writer.accessor((lens.points - HEAD).astype(np.float32), bounds=True),
        "NORMAL": writer.accessor(signed(lens.normals, np.int8), normalized=True),
    }
    primitive = {"attributes": attributes, "indices": add_indices(writer, lens.triangles, len(lens.points)), "material": 3}
    writer.json["meshes"].append({"name": "goggles", "primitives": [primitive]})
    return len(writer.json["meshes"]) - 1


def add_materials(writer: Writer, atlas: bytes) -> None:
    for listed in ("extensionsUsed", "extensionsRequired"):
        writer.json[listed].append("EXT_texture_webp")
    writer.json["images"] = [{"bufferView": writer.view(atlas), "mimeType": "image/webp", "name": "face"}]
    writer.json["textures"] = [{"extensions": {"EXT_texture_webp": {"source": 0}}}]
    textured = {"baseColorTexture": {"index": 0}}
    writer.json["materials"] = [
        {"name": "cloth"},
        {"name": "face", "pbrMetallicRoughness": textured},
        {"name": "paint", "pbrMetallicRoughness": textured, "alphaMode": "BLEND"},
        {"name": "lens"},
    ]


def add_skeleton(writer: Writer, body: Skeleton) -> dict[str, int]:
    nodes = writer.json["nodes"]
    index = {name: at for at, name in enumerate(body.names)}
    for name in body.names:
        node: dict = {"name": name, "matrix": body.local_matrix(name).T.reshape(-1).tolist()}
        children = [index[child] for child in body.names if body.parents[child] == name]
        if children:
            node["children"] = children
        nodes.append(node)
    return index


def main() -> None:
    base = Base(Path(sys.argv[sys.argv.index("--") + 1]))
    atlas = paint_atlas(base)
    pieces = dress() + hair_pieces(base)
    shade_corners(pieces)
    print(f"dropped {drop_hidden(pieces)} hidden triangles")

    writer = Writer()
    add_materials(writer, atlas.webp(WEBP_QUALITY))
    index = add_skeleton(writer, BODY)
    nodes = writer.json["nodes"]
    pack = packing(np.concatenate([part.surface.points for part in pieces]))
    inverse = np.stack([(np.linalg.inv(BODY.matrix(name)) @ pack).T.reshape(-1) for name in BODY.names]).astype(np.float32)
    writer.json["skins"] = [{"joints": list(index.values()), "inverseBindMatrices": writer.accessor(inverse, target=None)}]
    nodes.append({"name": "body", "mesh": add_body(writer, pieces, BODY.names, pack), "skin": 0})
    body_node = len(nodes) - 1
    for name, mesh in (
        ("face", add_face(writer, "face", base.face_mesh(SOLID_PARTS, atlas), 1)),
        ("paint", add_face(writer, "paint", base.face_mesh(PAINTED_PARTS, atlas), 2)),
        ("goggles", add_goggles(writer)),
    ):
        nodes.append({"name": name, "mesh": mesh})
        nodes[index["head"]].setdefault("children", []).append(len(nodes) - 1)
    roots = [index[name] for name in BODY.names if BODY.parents[name] is None]
    writer.json["scenes"] = [{"nodes": [*roots, body_node]}]
    writer.json["scene"] = 0
    OUTPUT.parent.mkdir(exist_ok=True)
    print(f"{OUTPUT.name}: {writer.save(OUTPUT) / 1024:.0f} KB")


main()
