+++
title = "Images & galleries"
weight = 50
description = "Open a gallery, zoom in and compare different thumbnail crops."
image = "a4-paper.avif"
+++

Open any thumbnail to inspect the original. Use the arrow keys or swipe to browse, then press Escape to return to the thumbnail.

## Gallery

{{< gallery columns=3 mobile=2 ratio="1:1" >}}
  {{< figure src="business-card-26.avif" alt="Coral-edged cards on pink" >}}
  {{< figure src="gravity-paper.avif" alt="Blue lettering on a curling poster" >}}
  {{< figure src="label-clothes.avif" alt="Navy clothing label with a red cord" >}}
  {{< figure src="a4-paper.avif" alt="Pale green and grey letterhead" >}}
  {{< figure src="paper-presentation.avif" alt="Folded paper on a blue background" >}}
  {{< figure src="trifold.avif" alt="Open three-panel brochure" >}}
{{< /gallery >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* gallery columns=3 mobile=2 ratio="1:1" */>}}
  {{</* figure src="business-card-26.avif" alt="Coral-edged cards on pink" */>}}
  {{</* figure src="gravity-paper.avif" alt="Blue lettering on a curling poster" */>}}
  {{</* figure src="label-clothes.avif" alt="Navy clothing label with a red cord" */>}}
  {{</* figure src="a4-paper.avif" alt="Pale green and grey letterhead" */>}}
  {{</* figure src="paper-presentation.avif" alt="Folded paper on a blue background" */>}}
  {{</* figure src="trifold.avif" alt="Open three-panel brochure" */>}}
{{</* /gallery */>}}
{{< /highlight >}}
{{< /details >}}

| Option | Rule |
| --- | --- |
| `columns` | Set 1–6 columns. With no options, galleries use three columns on wide screens. |
| `mobile` | With `columns` set, choose a cap of 1–3 columns below 48rem. The default is two, then one below 30rem. |
| `layout` | Use `natural` for uncropped artwork. The default tiles are square. |
| `ratio` | Sets the crop, such as `4:3`. The original file stays intact. |
| `dir` | Reads a directory inside `static/`. Set `thumb` for a suffix other than `-thumb`. |

## Keep the original proportions

Use natural thumbnails to compare prints of different shapes. Both images below use the same files as the square gallery above.

{{< gallery columns=2 mobile=2 layout="natural" >}}
  {{< figure src="a4-paper.avif" alt="Folded A4 sheet" >}}
  {{< figure src="trifold.avif" alt="Three-panel brochure" >}}
{{< /gallery >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* gallery columns=2 mobile=2 layout="natural" */>}}
  {{</* figure src="a4-paper.avif" alt="Folded A4 sheet" */>}}
  {{</* figure src="trifold.avif" alt="Three-panel brochure" */>}}
{{</* /gallery */>}}
{{< /highlight >}}
{{< /details >}}

## Single figure

{{< figure src="a4-paper.avif" width=320 alt="A folded sheet with turquoise and grey shapes" caption="A4 letterhead mockup" >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* figure src="a4-paper.avif" width=320 alt="A folded sheet with turquoise and grey shapes" caption="A4 letterhead mockup" */>}}
{{< /highlight >}}
{{< /details >}}

The examples use filenames relative to this page’s `index.md`. You can also use paths inside `assets/`. Hugo generates responsive sizes for supported files. For a remote image, supply intrinsic dimensions with `size="1200x800"`. Set `width` separately to cap its display size.

## Inline image

The red loop on this {{< figure inline=true src="label-clothes.avif" width=80 alt="Clothing label with red cord" >}} tag picks up the accent colour.

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
The red loop on this {{</* figure inline=true src="label-clothes.avif" width=80 alt="Clothing label with red cord" */>}} tag picks up the accent colour.
{{< /highlight >}}
{{< /details >}}

Inline figures need `alt` text. Use `link` to point a thumbnail at another full-size file. A block figure also accepts `title`, `caption`, `attr` and `attrlink` for credits.

---

Previous · [Project pages]({{< relref "/projects" >}}) · Next · [Compare & carousel]({{< relref "/comparison" >}})
