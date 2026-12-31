import argparse
from pathlib import Path

import pymupdf
from PIL import Image


def render(source):
    folder = source.parent / "previews" / source.stem
    folder.mkdir(parents=True, exist_ok=True)
    with pymupdf.open(source) as document:
        for page in document:
            scale = 1440 / page.rect.width
            pixmap = page.get_pixmap(matrix=pymupdf.Matrix(scale, scale), alpha=False)
            image = Image.frombytes("RGB", (pixmap.width, pixmap.height), pixmap.samples)
            image.save(folder / f"page-{page.number + 1:04}.avif", quality=76, speed=6, subsampling="4:4:4")
        for file in folder.glob("page-[0-9][0-9][0-9][0-9].avif"):
            if int(file.stem[5:]) > len(document):
                file.unlink()
        print(f"{source} — {len(document)} pages")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Generate AVIF previews for portfolio PDFs.")
    parser.add_argument("files", type=Path, nargs="+")
    for source in parser.parse_args().files:
        render(source)
