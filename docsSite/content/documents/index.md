+++
title = "PDF & downloads"
weight = 100
group = "Components"
icon = "file"
terms = "document pdf pagination brochure pages previews avif download attachment link"
+++

Page through the booklet below. The image and title open the selected page in the original PDF. Download saves the whole document.

## Inline PDF

{{< sample "pdf" >}}
{{< pdf src="harbour.pdf" title="The harbour" width=660 >}}
{{< /sample >}}

Keep the PDF next to `index.md`. Use `page=2` to start on the second page and `width` to limit the preview width. With the pager focused, use the left and right arrow keys.

## Generate previews

Install PyMuPDF and Pillow with AVIF encoding in a Python environment. From the root of a site with the theme installed, run the generator whenever the document changes.

```sh
python3 -m pip install PyMuPDF Pillow
python3 themes/hugo-creative-portfolio-theme/scripts/pdf-previews.py content/portfolio/field-notes/harbour.pdf
```

```text
field-notes/
  index.md
  harbour.pdf
  previews/
    harbour/
      page-0001.avif
      page-0002.avif
      page-0003.avif
```

Commit the numbered images with the PDF. Normal builds only need Hugo. Without preview images, the shortcode links to the original with an optional browser preview.

## Direct download

{{< sample "download" >}}
{{< download src="harbour.pdf" title="Download the three-page booklet (PDF)" >}}
{{< /sample >}}

Use `download` for any file. The link text defaults to the filename. Browsers may open files on other domains instead of downloading them.
