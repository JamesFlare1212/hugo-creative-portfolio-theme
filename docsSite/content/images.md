+++
title = "Images & galleries"
weight = 70
group = "Components"
icon = "image"
terms = "figure image gallery columns mobile captions photos lightbox responsive thumbnail zoom"
+++

Open any thumbnail to inspect the original. Use the arrow keys or swipe to browse, then press Escape to return to the thumbnail.

## Gallery

{{< sample "gallery" >}}
{{< gallery columns=3 mobile=2 ratio="1:1" >}}
  {{< figure src="img/portfolio/business-card-26.jpg" alt="Coral-edged cards on pink" >}}
  {{< figure src="img/portfolio/gravity-paper.jpg" alt="Blue lettering on a curling poster" >}}
  {{< figure src="img/portfolio/label-clothes.jpg" alt="Navy clothing label with a red cord" >}}
  {{< figure src="img/portfolio/a4-paper.jpg" alt="Pale green and grey letterhead" >}}
  {{< figure src="img/portfolio/paper-presentation.jpg" alt="Folded paper on a blue background" >}}
  {{< figure src="img/portfolio/trifold.jpg" alt="Open three-panel brochure" >}}
{{< /gallery >}}
{{< /sample >}}

| Option | Rule |
| --- | --- |
| `columns` | Set 1–6 columns. Without options, the selected theme layout determines the grid. |
| `mobile` | With `columns` set, choose a cap of 1–3 columns below 48rem. The default is two, then one below 30rem. |
| `layout` | Use `natural` for uncropped artwork or `grid` for equal tiles. |
| `ratio` | Sets the crop, such as `4:3`. Implies grid layout. The original file stays intact. |
| `dir` | Reads a directory inside `static/`. Set `thumb` for a suffix other than `-thumb`. |

## Single figure

{{< sample "figure" >}}
{{< figure src="img/portfolio/a4-paper.jpg" width=320 alt="A folded sheet with turquoise and grey shapes" caption="A4 letterhead mockup" >}}
{{< /sample >}}

Use a local filename for a page resource, or an asset path like the ones above. Hugo generates responsive sizes for supported files. For a remote image, supply intrinsic dimensions with `size="1200x800"`. Set `width` separately to cap its display size.

## Inline image

{{< sample "inline" >}}
The red loop on this {{< figure inline=true src="img/portfolio/label-clothes.jpg" width=80 alt="Clothing label with red cord" >}} tag picks up the accent colour.
{{< /sample >}}

Inline figures need `alt` text. Use `link` to point a thumbnail at another full-size file. A block figure also accepts `title`, `caption`, `attr` and `attrlink` for credits.
