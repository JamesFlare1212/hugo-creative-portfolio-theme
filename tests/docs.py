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
        self.examples = 0
        self.sources = 0
        self.classes = set()
        self.scripts = set()
        self.feed(file.read_text())
        self.close()
        assert self.examples == self.sources, file

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = attrs.get("class", "").split()
        self.classes.update(classes)
        if tag == "script" and "src" in attrs:
            self.scripts.add(Path(attrs["src"]).name.split(".")[0])
        self.examples += "example" in classes
        self.sources += "source" in classes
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


for page in root.rglob("*.html"):
    document = Document(page)
    if root / "preview" not in page.parents and page.name == "index.html":
        assert {"sidebar", "menu-toggle", "brand", "work"} <= document.classes, page
        assert {"menu", "docs"} <= document.scripts, page

for mode in ("grid", "classic"):
    preview = (root / "preview" / mode / "index.html").read_text()
    assert f"/theme-docs/preview/{mode}/css/" in preview
    assert ("class=drawer " in preview) == (mode == "classic")

for slug in ("images", "comparison", "media", "documents", "tabs", "callouts", "diagrams"):
    document = Document(root / slug / "index.html")
    assert document.examples, slug
