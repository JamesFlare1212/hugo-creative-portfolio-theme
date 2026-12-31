+++
title = "Project pages"
weight = 50
group = "Configuration"
icon = "projects"
terms = "front matter portfolio order weights cover slug draft image page bundle card writing text summary"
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
| `image` | Sets the card cover. Omit it for a [writing project]({{< preview-url "grid" "portfolio/work4/" >}}). |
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

To reveal the controls on a real project, [open Paper studies]({{< preview-url "grid" "portfolio/work1/" >}}).
