"""Losslessly recompress the four PWA PNGs, preserving every non-IDAT chunk."""
import argparse
import pathlib
import struct
import zlib

SIGNATURE = b"\x89PNG\r\n\x1a\n"
ICONS = ("icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png")


def chunks(data):
    if not data.startswith(SIGNATURE):
        raise ValueError("Invalid PNG signature")
    pos = len(SIGNATURE)
    result = []
    while pos < len(data):
        if pos + 12 > len(data):
            raise ValueError("Truncated PNG")
        size = struct.unpack_from(">I", data, pos)[0]
        end = pos + 12 + size
        if end > len(data):
            raise ValueError("Truncated chunk")
        kind = data[pos + 4:pos + 8]
        payload = data[pos + 8:end - 4]
        crc = struct.unpack_from(">I", data, end - 4)[0]
        if zlib.crc32(kind + payload) != crc:
            raise ValueError("Invalid PNG CRC")
        result.append((kind, payload))
        pos = end
    if not result or result[0][0] != b"IHDR" or result[-1] != (b"IEND", b""):
        raise ValueError("Invalid PNG structure")
    return result


def encode(parts):
    return SIGNATURE + b"".join(
        struct.pack(">I", len(payload)) + kind + payload +
        struct.pack(">I", zlib.crc32(kind + payload))
        for kind, payload in parts
    )


def optimize(data):
    parts = chunks(data)
    positions = [i for i, (kind, _) in enumerate(parts) if kind == b"IDAT"]
    if not positions or positions != list(range(positions[0], positions[-1] + 1)):
        raise ValueError("Missing or non-contiguous IDAT")
    # Animated PNGs require a different strategy.
    if any(kind in (b"acTL", b"fcTL", b"fdAT") for kind, _ in parts):
        raise ValueError("Animated PNG unsupported")
    raw = zlib.decompress(b"".join(parts[i][1] for i in positions))
    compressed = min(
        (zlib.compress(raw, level) for level in (6, 9)), key=len
    )
    candidate = encode(parts[:positions[0]] + [(b"IDAT", compressed)] + parts[positions[-1] + 1:])
    verified = chunks(candidate)
    assert zlib.decompress(b"".join(p for k, p in verified if k == b"IDAT")) == raw
    assert [(k, p) for k, p in verified if k != b"IDAT"] == [(k, p) for k, p in parts if k != b"IDAT"]
    return candidate if len(candidate) < len(data) else data


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--directory", type=pathlib.Path, default=pathlib.Path("static/img"))
    parser.add_argument("--write", action="store_true", help="Apply only verified smaller PNGs")
    args = parser.parse_args()
    for name in ICONS:
        file = args.directory / name
        before = file.read_bytes()
        after = optimize(before)
        print(f"{name}: {len(before)} -> {len(after)} bytes; saved {len(before)-len(after)}")
        if args.write and after != before:
            file.write_bytes(after)


if __name__ == "__main__":
    main()
