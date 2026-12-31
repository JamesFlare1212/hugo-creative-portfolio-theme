+++
title = "Project pages"
weight = 40
description = "Keep artwork and writing together in a page bundle. Set the cover, description and order of each card."
image = "images/business-card-26.avif"
+++

Each project gets a folder. Keep the Markdown file, its cover and its attachments together so the project can move as a unit.

```text
content/
  portfolio/
    tide-study/
      index.md
      cover.avif
      proof.avif
```

## Project metadata

Place this front matter at the beginning of `index.md`.

```toml
+++
title = "Tide study"
date = 2026-04-12T12:00:00-04:00
description = "A two-colour print of a harbour at dusk."
image = "cover.avif"
showonlyimage = false
weight = 10
draft = false
+++
```

| Setting | Effect |
| --- | --- |
| `image` | Sets the card cover. Omit it for a [text-only card]({{< relref "/navigation" >}}). |
| `description` | Appears below the title. Falls back to Hugo’s summary. |
| `showonlyimage` | On hover-capable screens, reveals text on hover or keyboard focus. |
| `weight` | Smaller positive weights come first. Unweighted pages follow in Hugo’s default order. |
| `slug` | Overrides the last part of the published path. Preserve it when moving a published project. |

## Project body

Use Markdown after the front matter. A [figure]({{< relref "/images" >}}) links to its original. Ordinary Markdown images also use the theme’s responsive image pipeline.

```md
## First proof

The second pass brings out the lights across the water.

{{</* figure src="proof.avif" alt="Orange lights reflected in blue water" */>}}
```

For a working project with several kinds of media, open [Video & audio]({{< relref "/media" >}}).

---

Previous · [Navigation]({{< relref "/navigation" >}}) · Next · [Images & galleries]({{< relref "/images" >}})
