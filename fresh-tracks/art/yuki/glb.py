import json
import struct
from pathlib import Path

import numpy as np

MAGIC = 0x46546C67
JSON_CHUNK = 0x4E4F534A
BINARY_CHUNK = 0x004E4942
ARRAY_BUFFER = 34962
ELEMENT_BUFFER = 34963

COMPONENTS = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
CODES = {np.dtype(kind): code for code, kind in COMPONENTS.items()}
WIDTHS = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}
SHAPES = {width: name for name, width in WIDTHS.items()}


class Reader:
    def __init__(self, path: Path) -> None:
        data = path.read_bytes()
        length = struct.unpack_from("<I", data, 12)[0]
        self.json: dict = json.loads(data[20 : 20 + length])
        self.binary = data[20 + length + 8 :]

    def view(self, index: int) -> bytes:
        view = self.json["bufferViews"][index]
        start = view.get("byteOffset", 0)
        return self.binary[start : start + view["byteLength"]]

    def accessor(self, index: int) -> np.ndarray:
        accessor = self.json["accessors"][index]
        view = self.json["bufferViews"][accessor["bufferView"]]
        kind = np.dtype(COMPONENTS[accessor["componentType"]])
        width = WIDTHS[accessor["type"]]
        start = view.get("byteOffset", 0) + accessor.get("byteOffset", 0)
        stride = view.get("byteStride", kind.itemsize * width)
        rows = np.ndarray((accessor["count"], width), kind, self.binary, start, (stride, kind.itemsize))
        return rows[:, 0].copy() if width == 1 else rows.copy()


class Writer:
    def __init__(self) -> None:
        self.json: dict = {
            "asset": {"version": "2.0", "copyright": "CC0 1.0. Face and hair from HairSample_Female by pixiv Inc."},
            "extensionsUsed": ["KHR_mesh_quantization"],
            "extensionsRequired": ["KHR_mesh_quantization"],
            "buffers": [],
            "bufferViews": [],
            "accessors": [],
            "nodes": [],
            "meshes": [],
        }
        self.binary = bytearray()

    def view(self, data: bytes, target: int | None = None, stride: int | None = None) -> int:
        self.binary.extend(b"\0" * (-len(self.binary) % 4))
        view: dict = {"buffer": 0, "byteOffset": len(self.binary), "byteLength": len(data)}
        if target:
            view["target"] = target
        if stride:
            view["byteStride"] = stride
        self.binary.extend(data)
        self.json["bufferViews"].append(view)
        return len(self.json["bufferViews"]) - 1

    def accessor(self, values: np.ndarray, normalized: bool = False, target: int | None = ARRAY_BUFFER, bounds: bool = False) -> int:
        rows = values.reshape(len(values), -1)
        width = rows.shape[1]
        size = rows.dtype.itemsize * width
        # Vertex data has to start each row on a multiple of four bytes.
        stride = size + (-size % 4)
        data = rows.tobytes()
        if target == ARRAY_BUFFER and stride != size:
            padded = np.zeros((len(rows), stride), dtype=np.uint8)
            padded[:, :size] = np.frombuffer(data, dtype=np.uint8).reshape(len(rows), size)
            data = padded.tobytes()
        accessor: dict = {
            "bufferView": self.view(data, target, stride if target == ARRAY_BUFFER else None),
            "componentType": CODES[rows.dtype],
            "count": len(rows),
            "type": SHAPES[width],
        }
        if normalized:
            accessor["normalized"] = True
        if bounds:
            accessor["min"] = [value.item() for value in rows.min(axis=0)]
            accessor["max"] = [value.item() for value in rows.max(axis=0)]
        self.json["accessors"].append(accessor)
        return len(self.json["accessors"]) - 1

    def save(self, path: Path) -> int:
        self.binary.extend(b"\0" * (-len(self.binary) % 4))
        self.json["buffers"] = [{"byteLength": len(self.binary)}]
        header = json.dumps(self.json, separators=(",", ":")).encode()
        header += b" " * (-len(header) % 4)
        total = 12 + 8 + len(header) + 8 + len(self.binary)
        path.write_bytes(
            struct.pack("<III", MAGIC, 2, total)
            + struct.pack("<II", len(header), JSON_CHUNK)
            + header
            + struct.pack("<II", len(self.binary), BINARY_CHUNK)
            + bytes(self.binary)
        )
        return total


def signed(values: np.ndarray, kind: type) -> np.ndarray:
    limit = np.iinfo(kind).max
    return np.round(np.clip(values, -1.0, 1.0) * limit).astype(kind)


def unsigned(values: np.ndarray, kind: type) -> np.ndarray:
    limit = np.iinfo(kind).max
    return np.round(np.clip(values, 0.0, 1.0) * limit).astype(kind)
