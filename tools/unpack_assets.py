"""Reconstruct the checked-in media. Validates integrity before extraction."""
from pathlib import Path
import hashlib, io, json, zipfile

root = Path(__file__).resolve().parents[1]
packs = root / "asset-packs"
manifest = json.loads((packs / "manifest.json").read_text())
pieces = []
for item in manifest["parts"]:
    piece = (packs / item["name"]).read_bytes()
    if len(piece) != item["size"] or hashlib.sha256(piece).hexdigest() != item["sha256"]:
        raise ValueError("Invalid asset part: " + item["name"])
    pieces.append(piece)
data = b"".join(pieces)
if hashlib.sha256(data).hexdigest() != manifest["sha256"]:
    raise ValueError("Asset pack checksum mismatch")
with zipfile.ZipFile(io.BytesIO(data)) as archive:
    for entry in archive.infolist():
        dest = (root / entry.filename).resolve()
        if not dest.is_relative_to(root) or not (entry.filename.startswith("game/") or entry.filename.startswith("app/src/main/res/")):
            raise ValueError("Unexpected path in asset archive")
    archive.extractall(root)
print(f"Verified and restored {len(archive.namelist())} media files.")
