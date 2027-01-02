"""Offline checks. Run from any directory with Python 3.9+ and Node.js 20+."""
from html.parser import HTMLParser
import base64
import hashlib
import json
from pathlib import Path
import struct
import subprocess
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


def local(path):
    file = (ROOT / unquote(urlsplit(path).path)).resolve()
    assert ROOT in file.parents and file.is_file(), f"Missing local file: {path}"
    return file


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.manifests = []

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        assert not any(name.startswith("on") for name in data), f"Inline listener on {tag}"
        if data.get("id"):
            assert data["id"] not in self.ids, f"Duplicate id: {data['id']}"
            self.ids.add(data["id"])
        src = data.get("href" if tag == "link" else "src")
        if tag == "script" and not src and data.get("type", "") in ("", "module", "text/javascript"):
            raise AssertionError("Use a local script file")
        if not src or tag not in ("script", "img", "link"):
            return
        assert not urlsplit(src).scheme and not src.startswith("//"), "Only local assets are allowed"
        file = local(src)
        if tag == "script" and src.startswith("vendor/"):
            digest = base64.b64encode(hashlib.sha512(file.read_bytes()).digest()).decode()
            assert data.get("integrity") == "sha512-" + digest, f"Vendor checksum mismatch: {src}"
        if data.get("rel") == "manifest":
            self.manifests.append(json.loads(file.read_text(encoding="utf-8-sig")))


def main():
    for html in ROOT.glob("*.html"):
        page = Page()
        page.feed(html.read_text(encoding="utf-8-sig"))
        page.close()
        if html.name == "index.html":
            assert len(page.manifests) == 1
            source = html.read_text(encoding="utf-8-sig")
            assert 'Content-Security-Policy' in source and "script-src 'self';" in source
            manifest = page.manifests[0]
            assert local(manifest["start_url"]) == html
            sizes = set()
            for icon in manifest["icons"]:
                raw = local(icon["src"]).read_bytes()
                if icon["type"] == "image/png":
                    assert raw.startswith(b"\x89PNG\r\n\x1a\n")
                    width, height = struct.unpack(">II", raw[16:24])
                    assert icon["sizes"] == f"{width}x{height}"
                    sizes.add(width)
            assert {192, 512} <= sizes
            assert "lang=" in html.read_text() and page.ids
            check_page(page)
    for script in ROOT.rglob("*.js"):
        if not {"node_modules", ".git"}.intersection(script.relative_to(ROOT).parts):
            subprocess.run(["node", "--check", str(script)], check=True)
    print("Page, manifest, icons and JavaScript checks passed.")


def check_page(page):
    required = {"exportButton", "importInput", "memberForm", "memberModal", "memberStack", "openMemberModal", "resetButton"}
    assert required <= page.ids, f"Missing controls: {required - page.ids}"


if __name__ == "__main__":
    main()
