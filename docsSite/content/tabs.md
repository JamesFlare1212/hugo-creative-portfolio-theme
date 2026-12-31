+++
title = "Tabs & columns"
weight = 90
description = "Switch between stages of a print run or show notes beside an image."
image = "images/trifold.avif"
+++

Use tabs for alternate views and columns for material that readers should see together.

## Tabs

{{< tabs label="Print process" >}}
  {{< tab title="Design" >}}
  Lay out **two spot colours** on separate layers. Keep a margin for registration marks.
  {{< /tab >}}
  {{< tab title="Proof" >}}
  Inspect the ink overlap on the **final paper stock**.
  {{< /tab >}}
  {{< tab title="Edition" >}}
  Number each dry print in pencil before packing the edition.
  {{< /tab >}}
{{< /tabs >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* tabs label="Print process" */>}}
  {{</* tab title="Design" */>}}
  Lay out **two spot colours** on separate layers. Keep a margin for registration marks.
  {{</* /tab */>}}
  {{</* tab title="Proof" */>}}
  Inspect the ink overlap on the **final paper stock**.
  {{</* /tab */>}}
  {{</* tab title="Edition" */>}}
  Number each dry print in pencil before packing the edition.
  {{</* /tab */>}}
{{</* /tabs */>}}
{{< /highlight >}}
{{< /details >}}

Each `tab` belongs inside `tabs` and needs a title. Give the group a descriptive `label`. Use Left, Right, Home and End to switch panels. Fragment links keep the content available without scripts.

## Columns

{{< columns >}}
  {{< column >}}
  **Paper**

  Natural white, uncoated

  250 gsm
  {{< /column >}}
  {{< column >}}
  **Ink**

  Ultramarine and vermilion

  Two passes
  {{< /column >}}
{{< /columns >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* columns */>}}
  {{</* column */>}}
  **Paper**

  Natural white, uncoated

  250 gsm
  {{</* /column */>}}
  {{</* column */>}}
  **Ink**

  Ultramarine and vermilion

  Two passes
  {{</* /column */>}}
{{</* /columns */>}}
{{< /highlight >}}
{{< /details >}}

Columns wrap according to available space. For a body made of nested shortcodes, set `markdown=false` on the immediate container so Hugo renders the output once.

{{< columns >}}
  {{< column markdown=false >}}
    {{< figure src="images/paper-presentation.avif" alt="Folded paper with a red circle" width=260 >}}
  {{< /column >}}
  {{< column >}}
  **Fold study**

  The same printed circle appears to change shape as the paper folds over itself.
  {{< /column >}}
{{< /columns >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* columns */>}}
  {{</* column markdown=false */>}}
    {{</* figure src="images/paper-presentation.avif" alt="Folded paper with a red circle" width=260 */>}}
  {{</* /column */>}}
  {{</* column */>}}
  **Fold study**

  The same printed circle appears to change shape as the paper folds over itself.
  {{</* /column */>}}
{{</* /columns */>}}
{{< /highlight >}}
{{< /details >}}

---

Previous · [PDF & downloads]({{< relref "/documents" >}}) · Next · [Details & callouts]({{< relref "/callouts" >}})
