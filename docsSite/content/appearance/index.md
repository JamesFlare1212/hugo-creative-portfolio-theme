+++
title = "Layout & color"
weight = 20
description = "See how the masonry layout adapts to the screen and choose one of six palettes."
image = "palette.avif"
+++

The [guide index]({{< relref "/" >}}) is a standard collection. Hugo orders the cards by weight, and the theme places the next one in the shortest column.

## Masonry

The theme uses masonry for all collections. No layout setting or plugin is required. Use a mix of landscape covers, portraits and text-only cards to vary their heights.

| Browser width | Columns |
| --- | --- |
| Below 768px | 1 |
| 768–991px | 2 |
| 992–1199px | 3 |
| 1200px and above | 4 |

Resize the [index]({{< relref "/" >}}) to see the columns change. The markup keeps Hugo’s reading order. Without JavaScript the same cards flow in rows.

## Choose a palette

{{< figure src="palette.avif" alt="Sea, blue, green, pink, red and violet accent colours" width=720 >}}

Set `style` in the existing `[params]` table in `hugo.toml`. The links on this site use `sea`, the default. The legacy name `default` selects pink.

```toml
[params]
  style = "violet"
```

Preview a temporary choice from the root of your site.

```sh
HUGO_PARAMS_STYLE=violet hugo server
```

## Site icon

Place a PNG at `static/img/favicon.png`. Hugo includes the icon when the file is present.

---

Previous · [Installation]({{< relref "/installation" >}}) · Next · [Navigation]({{< relref "/navigation" >}})
