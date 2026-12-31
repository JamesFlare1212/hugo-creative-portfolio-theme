+++
title = "Details & callouts"
weight = 100
description = "Fold away a materials list or highlight a tip and a warning."
image = "images/label-clothes.avif"
+++

Keep optional notes close to a project and make important instructions easy to spot.

## Details

{{< details summary="Materials and tools" >}}
- Two sheets of **uncoated paper**
- One cutting mat
- A bone folder
{{< /details >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* details summary="Materials and tools" */>}}
- Two sheets of **uncoated paper**
- One cutting mat
- A bone folder
{{</* /details */>}}
{{< /highlight >}}
{{< /details >}}

The summary can also be the first positional argument. The native disclosure works with a mouse, keyboard or touch, even with scripts disabled.

## Callouts

{{< callout >}}
The edition contains **twenty signed prints**.
{{< /callout >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* callout */>}}
The edition contains **twenty signed prints**.
{{</* /callout */>}}
{{< /highlight >}}
{{< /details >}}

{{< callout type="tip" title="Check the paper grain" >}}
Fold parallel to the grain for a cleaner edge.
{{< /callout >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* callout type="tip" title="Check the paper grain" */>}}
Fold parallel to the grain for a cleaner edge.
{{</* /callout */>}}
{{< /highlight >}}
{{< /details >}}

{{< callout type="warning" >}}
Let both layers dry before stacking the prints.
{{< /callout >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* callout type="warning" */>}}
Let both layers dry before stacking the prints.
{{</* /callout */>}}
{{< /highlight >}}
{{< /details >}}

Choose `note`, `tip` or `warning`. Set `title` to replace the default heading. Both details and callouts accept Markdown. Use `markdown=false` for trusted nested shortcode bodies.

---

Previous · [Tabs & columns]({{< relref "/tabs" >}}) · Next · [Diagrams]({{< relref "/diagrams" >}})
