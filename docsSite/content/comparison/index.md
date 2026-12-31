+++
title = "Compare & carousel"
weight = 80
group = "Components"
icon = "compare"
terms = "compare before after slider drag carousel swipe slides scroll photos"
+++

Compare two versions of a piece or let visitors browse a sequence at their own pace.

## Image comparison

Drag the divider or focus it and use the arrow keys. Each label opens the corresponding image.

{{< sample "compare" >}}
{{< compare before="dawn.webp" after="dusk.webp" beforeLabel="Dawn" afterLabel="Dusk" beforeAlt="A sailboat under an orange sun" afterAlt="A sailboat passing a violet headland at dusk" label="Harbour light" >}}
{{< /sample >}}

Use images with matching proportions. `ratio="16:9"` overrides the first image’s aspect ratio. The fallback is 4:3. Without scripting, the images sit side by side.

## Carousel

{{< sample "carousel" >}}
{{< carousel label="Light across the harbour" >}}
  {{< figure src="dawn.webp" alt="A boat sailing in warm daylight" caption="First light" >}}
  {{< figure src="evening.webp" alt="A small boat midway across the bay" caption="The crossing" >}}
  {{< figure src="dusk.webp" alt="A pale sail against a dark shore" caption="Last light" >}}
{{< /carousel >}}
{{< /sample >}}

Use at least two block figures. Choose the next image with the controls, arrow keys or a swipe. The strip keeps native horizontal scrolling when scripting is off.
