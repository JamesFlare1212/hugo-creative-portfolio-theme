+++
title = "Migration"
weight = 20
group = "Getting started"
icon = "upgrade"
terms = "upgrade v1 v2 legacy photoswipe bootstrap template overrides css"
+++

Keep a working copy of the old site and record its theme revision. Build the new version separately before switching the public site.

## Keep the classic design

Choose the [classic preview]({{< relref "/" >}}?layout=classic) to see the packed grid, full descriptions, sliding menu and square gallery thumbnails. The old default palette was pink.

```toml
[params]
  layoutStyle = "classic"
  style = "pink"
```

## Remove obsolete overrides

1. Move old copies of `layouts/_default/`, `layouts/partials/` and `layouts/shortcodes/` out of Hugo’s lookup paths. Review their modern equivalents as well.
2. Remove Bootstrap, jQuery, Masonry and PhotoSwipe assets and loader calls. Keep existing `gallery`, `figure` and `details` content.
3. Replace trusted HTML media with [native players]({{< relref "/media" >}}), [PDF previews]({{< relref "/documents" >}}) and inline figures. If you still need legacy markup, see the [compatibility rules](https://github.com/JamesFlare1212/hugo-creative-portfolio-theme/blob/master/docs/v2.md#legacy-html-media).
4. Keep project URLs, dates, weights and the original Artalk site name. When a page moves, keep the old path as its `artalkPageKey` and add a redirect.

## Compare builds

```sh
hugo --destination public-v2 --panicOnWarning --minify
```

Check navigation, RSS entries, file links and the number of projects. Test a narrow screen, keyboard navigation, original image links and comments. For rollback, restore the matching site configuration, templates and theme revision together.
