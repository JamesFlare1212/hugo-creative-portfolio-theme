+++
title = "Layout & color"
weight = 30
group = "Configuration"
icon = "palette"
terms = "settings style colors sea blue red violet pink green layoutstyle classic grid default favicon typography palette styling"
+++

Use the [theme playground]({{< relref "/" >}}) to change the layout, preview a phone viewport and copy the resulting configuration.

## Layouts

| `layoutStyle` | How the collection is displayed |
| --- | --- |
| [`grid`]({{< relref "/" >}}?layout=grid) | Default. Cards share a baseline at the start of each row and follow Hugo’s page order. |
| [`classic`]({{< relref "/" >}}?layout=classic) | Cards fill the shortest column. The navigation opens in a drawer on phones. |

Classic uses one column below 768px, two from 768px, three from 992px and four from 1200px. With scripts off, its projects appear in rows.

## Palette

{{< palettes >}}

Choose a `style` independently of the layout. `sea` is the default. The legacy value `default` selects pink.

```toml
[params]
  layoutStyle = "classic"
  style = "violet"
```

## Custom styling

Put site-specific styles in `assets/css/custom.css`. Hugo combines this file with the selected layout and fingerprints the result. Use `layouts/_partials/head-extra.html` for additional head elements and `static/img/favicon.png` for your site icon.

```css
[data-style=sea] {
  --accent: #17675b;
  --sea: #38a891;
}
```
