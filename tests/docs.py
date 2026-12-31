from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

root = Path("docsSite/public")
base = "https://example.org/theme-docs/"


class Document(HTMLParser):
    def __init__(self, file):
        super().__init__()
        self.file = file
        self.url = urljoin(base, file.relative_to(root).as_posix())
        self.in_code = False
        self.tags = set()
        self.classes = set()
        self.scripts = set()
        self.feed(file.read_text())
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = attrs.get("class", "").split()
        self.classes.update(classes)
        if tag == "script" and "src" in attrs:
            self.scripts.add(Path(attrs["src"]).name.split(".")[0])
        if self.in_code:
            assert tag in ("code", "span", "br"), (self.file, "Rendered HTML inside a code sample", tag)
        if tag == "pre":
            self.in_code = True
        self.tags.add(tag)
        links = [attrs[key] for key in ("href", "src", "poster", "data-module") if key in attrs]
        if "data-pages" in attrs:
            links.extend(json.loads(attrs["data-pages"]))
        if "srcset" in attrs:
            links.extend(item.split()[0] for item in attrs["srcset"].split(","))
        for link in links:
            target = urljoin(self.url, link)
            if urlsplit(target).netloc != urlsplit(base).netloc:
                continue
            assert target.startswith(base), (self.file, link)
            path = root / unquote(urlsplit(target.removeprefix(base)).path)
            if path.is_dir():
                path /= "index.html"
            assert path.is_file(), (self.file, link)

    def handle_endtag(self, tag):
        if tag == "pre":
            self.in_code = False


for directory in ("layouts", "assets", "preview", "static"):
    folder = Path("docsSite", directory)
    assert not any(p.suffix in {".html", ".js", ".css"} for p in folder.rglob("*")), folder

pages = {}
for file in root.rglob("*.html"):
    document = Document(file)
    assert {"sidebar", "menu-toggle", "drawer", "brand"} <= document.classes, file
    assert "menu" in document.scripts and "docs" not in document.scripts, file
    if file.name == "index.html":
        if file == root / "index.html":
            assert {"portfolio", "project", "cover", "writing"} <= document.classes
            assert "ResizeObserver" in file.read_text()
        else:
            assert "work" in document.classes, file
            pages[file.parent.name] = document

for slug, component in {
    "images": "gallery",
    "comparison": "compare",
    "media": "media-player",
    "documents": "pdf-document",
    "tabs": "tabs",
    "callouts": "callout",
    "diagrams": "diagram",
}.items():
    assert component in pages[slug].classes, slug
    assert {"details", "pre"} <= pages[slug].tags, slug

assert {"video", "audio"} <= pages["media"].tags
assert "carousel" in pages["comparison"].classes
