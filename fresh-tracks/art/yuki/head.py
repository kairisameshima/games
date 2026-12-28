import tempfile
from dataclasses import dataclass, field
from pathlib import Path

import bpy
import numpy as np

from glb import Reader
from shapes import smoothstep, unit, vector
from skeleton import HEAD, LEFT, RIGHT

# The base model's own measurements, metres. She faces -z in the file, with her right side toward +x.
SKULL_BASE = vector((0.0003, 1.4219, 0.0079))
EYE_CENTRE = vector((0.0405, 1.4805, -0.072))
SCALE = 1.28

# Eyes a little larger than the base, so they still read when she is a few centimetres tall on screen.
EYE_WIDEN = 0.2
EYE_HEIGHTEN = 0.34
EYE_REACH = 0.024
EYE_FADE = 0.05

# The base model's face parts, in its own order. The glint is left out, because the irises are repainted with theirs.
MOUTH, EYE_WHITE, EYELINE, LASHES, BROWS, IRIS, _GLINT, SKIN, EARS, SQUEEZE = range(10)
SOLID_PARTS = (SKIN, EARS, EYE_WHITE, MOUTH)
# Drawn over the face in this order.
PAINTED_PARTS = (IRIS, EYELINE, LASHES, BROWS, SQUEEZE)

# Each expression the game uses, as a mix of the base model's face shapes.
EXPRESSIONS: dict[str, dict[str, float]] = {
    "blink": {"EYE_Close": 1.0},
    "happyEyes": {"EYE_Joy": 1.0, "BRW_Joy": 0.6},
    "wink": {"EYE_Joy_L": 1.0, "BRW_Joy": 0.4},
    "squeeze": {"EYE_Extra": 1.0, "EyeExtra_On": 1.0, "BRW_Sorrow": 0.8},
    "wide": {"EYE_Spread": 1.0, "EYE_Surprised": 0.35, "BRW_Surprised": 1.0},
    "focus": {"BRW_Angry": 0.8, "EYE_Angry": 0.5},
    "smile": {"MTH_Fun": 1.0},
    "grin": {"MTH_Joy": 1.0},
    "gasp": {"MTH_O": 1.0},
    "wobble": {"MTH_Sorrow": 1.0},
}

ATLAS_SIZE = 1024
# Left edge, top edge and width of each part in the atlas, pixels. The height follows from the part's shape.
ATLAS_LAYOUT = {
    SKIN: (0, 0, 660),
    EYE_WHITE: (668, 0, 352),
    IRIS: (668, 146, 352),
    BROWS: (668, 294, 352),
    SQUEEZE: (668, 400, 352),
    MOUTH: (668, 592, 200),
    EYELINE: (0, 668, 640),
    LASHES: (0, 816, 640),
}
# Compression drops the colour of fully clear pixels, which would leave pale fringes on the lashes.
CLEAREST = 2.5 / 255

LASH = "#4a2440"
BROW = "#b4577c"


@dataclass
class FaceMesh:
    points: np.ndarray
    normals: np.ndarray
    uvs: np.ndarray
    triangles: np.ndarray
    targets: dict[str, np.ndarray] = field(default_factory=dict)


@dataclass
class Strand:
    points: np.ndarray
    normals: np.ndarray
    triangles: np.ndarray
    # 0 at the root and 1 at the tip.
    share: np.ndarray


def rgb(code: str) -> np.ndarray:
    return np.array([int(code[at : at + 2], 16) / 255 for at in (1, 3, 5)])


def to_rider(points: np.ndarray) -> np.ndarray:
    """From the file's space to the game's rider space, with her head on the outfit's neck."""
    local = (points - SKULL_BASE) * SCALE
    return np.stack([-local[:, 2], local[:, 1], local[:, 0]], axis=1) + HEAD


def turn_normals(normals: np.ndarray) -> np.ndarray:
    return unit(np.stack([-normals[:, 2], normals[:, 1], normals[:, 0]], axis=1))


def enlarge_eyes(points: np.ndarray) -> np.ndarray:
    moved = points.copy()
    for side in (-1.0, 1.0):
        away = points - EYE_CENTRE * vector((side, 1.0, 1.0))
        reach = np.hypot(away[:, 0], away[:, 1])
        strength = (1.0 - smoothstep(EYE_REACH, EYE_FADE, reach)) * (points[:, 2] < 0.0)
        moved[:, 0] += away[:, 0] * EYE_WIDEN * strength
        moved[:, 1] += away[:, 1] * EYE_HEIGHTEN * strength
    return moved


class Base:
    """The parts of the base model that are kept."""

    def __init__(self, path: Path) -> None:
        self.file = Reader(path)
        meshes = self.file.json["meshes"]
        self.face = next(mesh for mesh in meshes if mesh["name"].startswith("Face"))
        self.hair = next(mesh for mesh in meshes if mesh["name"].startswith("Hair"))
        names = self.face["primitives"][0]["extras"]["targetNames"]
        self.shapes = {name.split("Fcl_")[-1].split("M_F00_000_00_")[-1]: index for index, name in enumerate(names)}

    def image(self, name: str) -> np.ndarray:
        """Pixels as rows from the top, RGBA 0..1."""
        entry = next(image for image in self.file.json["images"] if image["name"] == name)
        with tempfile.NamedTemporaryFile(suffix=".png") as file:
            file.write(self.file.view(entry["bufferView"]))
            file.flush()
            image = bpy.data.images.load(file.name)
            width, height = image.size
            pixels = np.empty(width * height * 4, dtype=np.float32)
            image.pixels.foreach_get(pixels)
            bpy.data.images.remove(image)
        return pixels.reshape(height, width, 4)[::-1].copy()

    def face_mesh(self, parts: tuple[int, ...], atlas: "Atlas") -> FaceMesh:
        primitives = self.face["primitives"]
        attributes = primitives[0]["attributes"]
        points = self.file.accessor(attributes["POSITION"]).astype(np.float64)
        normals = self.file.accessor(attributes["NORMAL"]).astype(np.float64)
        uvs = self.file.accessor(attributes["TEXCOORD_0"]).astype(np.float64)
        triangles = [self.file.accessor(primitives[part]["indices"]).reshape(-1, 3).astype(np.int64) for part in parts]
        for part, faces in zip(parts, triangles):
            used = np.unique(faces)
            uvs[used] = atlas.place(part, uvs[used])
        joined = np.concatenate(triangles)
        kept, compact = np.unique(joined, return_inverse=True)
        moved = to_rider(enlarge_eyes(points))
        targets: dict[str, np.ndarray] = {}
        for expression, mix in EXPRESSIONS.items():
            shaped = points.copy()
            for shape, amount in mix.items():
                shaped += self.file.accessor(primitives[0]["targets"][self.shapes[shape]]["POSITION"]) * amount
            targets[expression] = (to_rider(enlarge_eyes(shaped)) - moved)[kept]
        # Light rolls over the face as if it were one smooth egg, so the nose and lids never throw hard shading.
        middle = HEAD + vector((-0.03, 0.105, 0.0))
        egg = unit((moved - middle) * vector((1.0, 0.8, 1.15)))
        soft = unit(egg * 0.85 + turn_normals(normals) * 0.15)
        return FaceMesh(moved[kept], soft[kept], uvs[kept], compact.reshape(-1, 3), targets)

    def strand(self, index: int) -> Strand:
        primitive = self.hair["primitives"][index]
        attributes = primitive["attributes"]
        triangles = self.file.accessor(primitive["indices"]).reshape(-1, 3).astype(np.int64)
        kept, compact = np.unique(triangles, return_inverse=True)
        points = self.file.accessor(attributes["POSITION"]).astype(np.float64)[kept]
        normals = self.file.accessor(attributes["NORMAL"]).astype(np.float64)[kept]
        share = self.file.accessor(attributes["TEXCOORD_0"]).astype(np.float64)[kept, 1]
        return Strand(points, normals, compact.reshape(-1, 3), np.clip(share, 0.0, 1.0))


def resample(pixels: np.ndarray, width: int, height: int) -> np.ndarray:
    """Averages when shrinking and interpolates when growing."""
    rows, columns = pixels.shape[:2]
    supersample = max(1, int(np.ceil(max(rows / height, columns / width))) * 2)
    y = (np.arange(height * supersample) + 0.5) / (height * supersample) * rows - 0.5
    x = (np.arange(width * supersample) + 0.5) / (width * supersample) * columns - 0.5
    y0, x0 = np.clip(np.floor(y).astype(int), 0, rows - 1), np.clip(np.floor(x).astype(int), 0, columns - 1)
    y1, x1 = np.minimum(y0 + 1, rows - 1), np.minimum(x0 + 1, columns - 1)
    fy, fx = np.clip(y - y0, 0, 1)[:, None, None], np.clip(x - x0, 0, 1)[None, :, None]
    fine = (pixels[y0][:, x0] * (1 - fx) + pixels[y0][:, x1] * fx) * (1 - fy) + (pixels[y1][:, x0] * (1 - fx) + pixels[y1][:, x1] * fx) * fy
    return fine.reshape(height, supersample, width, supersample, -1).mean(axis=(1, 3))


class Atlas:
    """One picture holding every part of the face."""

    def __init__(self) -> None:
        self.pixels = np.zeros((ATLAS_SIZE, ATLAS_SIZE, 4))
        self.boxes: dict[int, tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray]] = {}

    def add(self, part: int, picture: np.ndarray, uvs: np.ndarray) -> None:
        rows, columns = picture.shape[:2]
        margin = 6 / np.array([columns, rows])
        low, high = np.clip(uvs.min(axis=0) - margin, 0, 1), np.clip(uvs.max(axis=0) + margin, 0, 1)
        first, last = np.floor(low * [columns, rows]).astype(int), np.ceil(high * [columns, rows]).astype(int)
        crop = picture[first[1] : last[1], first[0] : last[0]]
        left, top, width = ATLAS_LAYOUT[part]
        height = round(width * crop.shape[0] / crop.shape[1])
        room = self.pixels[top : top + height, left : left + width]
        if room.shape[0] < height or room.any():
            raise ValueError(f"Part {part} needs {height} rows at {top}, which are taken")
        room[:] = resample(crop, width, height)
        self.boxes[part] = (first / [columns, rows], (last - first) / [columns, rows], np.array([left, top]) / ATLAS_SIZE, np.array([width, height]) / ATLAS_SIZE)

    def place(self, part: int, uvs: np.ndarray) -> np.ndarray:
        first, span, corner, size = self.boxes[SKIN if part == EARS else part]
        return corner + (uvs - first) / span * size

    def webp(self, quality: int) -> bytes:
        image = bpy.data.images.new("atlas", ATLAS_SIZE, ATLAS_SIZE, alpha=True)
        image.alpha_mode = "CHANNEL_PACKED"
        image.pixels.foreach_set(self.pixels[::-1].astype(np.float32).ravel())
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / "atlas.webp"
            image.filepath_raw = str(path)
            image.file_format = "WEBP"
            image.save(quality=quality)
            data = path.read_bytes()
        bpy.data.images.remove(image)
        return data


def paint_iris(picture: np.ndarray) -> np.ndarray:
    """Sea-green eyes, dark under the lid and glowing at the bottom, inside the base model's outline."""
    painted = picture.copy()
    rows, columns = picture.shape[:2]
    half = columns // 2
    for start in (0, half):
        cover = picture[:, start : start + half, 3]
        lines, lanes = np.nonzero(cover > 0.5)
        middle_x, middle_y = (lanes.min() + lanes.max()) / 2, (lines.min() + lines.max()) / 2
        radius_x, radius_y = (lanes.max() - lanes.min()) / 2, (lines.max() - lines.min()) / 2
        y, x = np.mgrid[0:rows, 0:half]
        x, y = (x - middle_x) / radius_x, (middle_y - y) / radius_y
        reach = np.hypot(x, y)
        angle = np.arctan2(y, x)
        height = (y + 1) / 2
        color = np.empty((rows, half, 3))
        stops = np.array([0.0, 0.3, 0.6, 1.0])
        shades = np.stack([rgb("#b4fff0"), rgb("#3fd8cf"), rgb("#1a8fb0"), rgb("#1c3f74")])
        for channel in range(3):
            color[..., channel] = np.interp(height, stops, shades[:, channel])
        rays = 0.5 + 0.5 * np.cos(angle * 17 + np.sin(angle * 5) * 2)
        color += (rays * smoothstep(0.3, 0.5, reach) * (1 - smoothstep(0.7, 0.86, reach)) * 0.1)[..., None]
        glow = np.exp(-((x / 0.5) ** 2 + ((y + 0.62) / 0.24) ** 2))
        color = color * (1 - 0.65 * glow[..., None]) + rgb("#eafff6") * 0.65 * glow[..., None]
        pupil = 1 - smoothstep(0.8, 1.0, np.hypot(x / 0.36, (y - 0.02) / 0.46))
        color = color * (1 - pupil[..., None]) + rgb("#12304f") * pupil[..., None]
        rim = smoothstep(0.82, 0.93, reach)
        color = color * (1 - rim[..., None]) + rgb("#143257") * rim[..., None]
        lid = smoothstep(0.35, 0.95, y) * 0.55
        color = color * (1 - lid[..., None]) + rgb("#12264a") * lid[..., None]
        # Both eyes catch the light on the same side, so the glints are not mirrored.
        for across, up, wide, tall in ((-0.3, 0.3, 0.3, 0.27), (0.36, -0.42, 0.15, 0.13)):
            spark = 1 - smoothstep(0.8, 1.0, np.hypot((x - across) / wide, (y - up) / tall))
            color = color * (1 - spark[..., None]) + spark[..., None]
        painted[:, start : start + half, :3] = np.clip(color, 0, 1)
    return painted


def solid_ink(picture: np.ndarray, code: str, strength: float) -> np.ndarray:
    inked = picture.copy()
    inked[..., :3] = rgb(code)
    inked[..., 3] = np.clip(picture[..., 3] * strength, 0.0, 1.0)
    return inked


def blush(picture: np.ndarray, uvs: np.ndarray, points: np.ndarray) -> np.ndarray:
    """Cold cheeks: soft pink below each eye with two short strokes across it."""
    warmed = picture.copy()
    rows, columns = picture.shape[:2]
    y, x = np.mgrid[0:rows, 0:columns]
    nearest = np.argmin(np.hypot(points[:, 0] - 0.05, points[:, 1] - 1.45) + (points[:, 2] > 0) * 10)
    # The skin is laid out symmetrically, so one cheek gives the other.
    for u in (uvs[nearest, 0], 1 - uvs[nearest, 0]):
        across, down = x / columns - u, y / rows - uvs[nearest, 1]
        soft = np.exp(-((across / 0.062) ** 2 + (down / 0.036) ** 2)) * 0.62
        strokes = np.zeros_like(soft)
        for shift in (-0.016, 0.016):
            slanted = across + down * 0.5 - shift
            strokes = np.maximum(strokes, np.exp(-((slanted / 0.0045) ** 2)) * (1 - smoothstep(0.012, 0.018, np.abs(down))))
        for amount, code in ((soft, "#ff8f94"), (strokes * 0.6, "#f0616f")):
            warmed[..., :3] = warmed[..., :3] * (1 - amount[..., None]) + rgb(code) * amount[..., None]
    return warmed


def paint_atlas(base: Base) -> Atlas:
    primitives = base.face["primitives"]
    attributes = primitives[0]["attributes"]
    uvs = base.file.accessor(attributes["TEXCOORD_0"]).astype(np.float64)
    points = base.file.accessor(attributes["POSITION"]).astype(np.float64)
    used = [np.unique(base.file.accessor(primitive["indices"])) for primitive in primitives]
    pictures = {
        SKIN: blush(base.image("F00_000_00_Face_00"), uvs[used[SKIN]], points[used[SKIN]]),
        MOUTH: base.image("F00_000_00_FaceMouth_00"),
        EYE_WHITE: base.image("F00_000_00_EyeWhite_00"),
        IRIS: paint_iris(base.image("F00_000_00_EyeIris_00")),
        EYELINE: solid_ink(base.image("F00_000_00_FaceEyeline_00"), LASH, 1.15),
        LASHES: solid_ink(base.image("F00_000_00_FaceEyelash_00"), LASH, 1.1),
        BROWS: solid_ink(base.image("F00_000_00_FaceBrow_00"), BROW, 1.6),
        SQUEEZE: solid_ink(base.image("F00_000_00_EyeExtra_01"), LASH, 1.2),
    }
    white = pictures[EYE_WHITE]
    white[..., :3] = white[..., :3] * 0.35 + rgb("#fdf4f2") * 0.65
    atlas = Atlas()
    for part, picture in pictures.items():
        atlas.add(part, picture, uvs[np.union1d(used[SKIN], used[EARS])] if part == SKIN else uvs[used[part]])
    atlas.pixels[..., 3] = np.maximum(atlas.pixels[..., 3], CLEAREST)
    return atlas


# Strands of the base model's hair by the job they do here.
FRINGE = tuple(range(6, 22))
TAILS = {RIGHT: (54, 55, 56, 57, 62, 63, 64, 65), LEFT: (50, 51, 52, 53, 58, 59, 60, 61)}
