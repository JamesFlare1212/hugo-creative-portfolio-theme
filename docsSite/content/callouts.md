+++
title = "Details & callouts"
weight = 120
group = "Components"
icon = "note"
terms = "details summary disclosure expand accordion note warning tip callout aside markdown"
+++

Keep optional notes close to a project and make important instructions easy to spot.

## Details

{{< sample "details" >}}
{{< details summary="Materials and tools" >}}
- Two sheets of **uncoated paper**
- One cutting mat
- A bone folder
{{< /details >}}
{{< /sample >}}

The summary can also be the first positional argument. The native disclosure works with a mouse, keyboard or touch, even with scripts disabled.

## Callouts

{{< sample "note" >}}
{{< callout >}}
The edition contains **twenty signed prints**.
{{< /callout >}}
{{< /sample >}}

{{< sample "tip" >}}
{{< callout type="tip" title="Check the paper grain" >}}
Fold parallel to the grain for a cleaner edge.
{{< /callout >}}
{{< /sample >}}

{{< sample "warning" >}}
{{< callout type="warning" >}}
Let both layers dry before stacking the prints.
{{< /callout >}}
{{< /sample >}}

Choose `note`, `tip` or `warning`. Set `title` to replace the default heading. Both details and callouts accept Markdown. Use `markdown=false` for trusted nested shortcode bodies.
