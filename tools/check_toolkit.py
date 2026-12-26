"""Check the exact local PWA declarations and icon dimensions used by Quai 13."""
from types import ModuleType

import json
import os
from pathlib import Path
import subprocess
import sys
import unittest

PIN = "523e0e49f1f8b31658f267d4bbf9733318e4a02c"
ROOT = Path(__file__).resolve().parents[1]
TOOLKIT = os.environ.get("AGENT_TOOLKIT_DIR")


def blob(path):
    return subprocess.check_output(
        ["git", "--no-replace-objects", "-C", TOOLKIT, "cat-file", "blob", PIN + ":" + path],
        env={**os.environ, "GIT_ALLOW_PROTOCOL": "", "GIT_NO_LAZY_FETCH": "1"},
    )


def entry(capability, path):
    catalog = json.loads(blob("catalog/capabilities.json"))
    if not any(item["id"] == capability and item["status"] == "available"
               and path in item["entrypoints"] for item in catalog["capabilities"]):
        raise ValueError(f"Missing pinned entry: {capability}")
    return blob(path)


DIST = ROOT / "dist"
ICONS = {"./station-192.png": 192, "./station-512.png": 512, "./station-mask.png": 512}


@unittest.skipUnless(TOOLKIT, "local toolkit needed")
class ManifestParity(unittest.TestCase):
    def test_manifest(self):
        checker = ModuleType("checker")
        path = "tools/web-qa/pwa-manifest/pwa_manifest.py"
        exec(compile(entry("web-pwa-manifest-contract", path), path, "exec"), checker.__dict__)
        data = json.loads((DIST / "manifest.webmanifest").read_text(encoding="utf-8"))
        profile = dict(theme_color="#153b37", background_color="#f8f4e8",
                       required_icons=[(name, f"{size}x{size}") for name, size in ICONS.items()])
        checker.manifest_contract(data, **profile)
        for name, size in ICONS.items():
            checker.check_png(DIST / name, size, size)
        with self.assertRaises(ValueError):
            checker.manifest_contract(dict(data, icons=data["icons"][:2]), **profile)
        with self.assertRaises(ValueError):
            checker.manifest_contract(dict(data, theme_color="#000000"), **profile)
        with self.assertRaises(ValueError):
            checker.check_png(DIST / "station-192.png", 512, 512)


if __name__ == "__main__":
    if not TOOLKIT:
        sys.exit("Set AGENT_TOOLKIT_DIR to a trusted local clone")
    unittest.main(verbosity=2)
