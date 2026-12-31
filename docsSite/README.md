# Creative Portfolio documentation

The documentation runs on the theme in this checkout, using its default grid and Sea palette. Its homepage and chapters use the shared base template, sidebar, article, attribution and mobile menu. It is separate from the [example portfolio](../exampleSite/) and does not install templates or assets into a consumer site.

## Preview and build

From the theme repository root, use Hugo Extended 0.166.0 and Bash.

```sh
bash scripts/docs.sh serve
```

Open [the playground](http://localhost:1314/). Set `DOCS_PORT` to choose another port. The script builds the real example portfolio twice, once per layout. It then starts the docs server in memory. Restart it after editing the embedded example content, the preview layout override or shared theme code used in the two embedded sites. Documentation pages and their component examples reload on edit.

```sh
DOCS_BASE_URL=https://example.org/theme-docs/ bash scripts/docs.sh build
python3 tests/docs.py
```

The smoke test uses the URL above to catch links that escape a deployment prefix. Python is only needed for that check. For publication, replace the example URL with the actual public address and build again. Serve the entire `docsSite/public/` directory at that address. The docs and both previews must share an origin. A production build never starts a server or publishes to a hosting provider.

## Authoring

- Keep documentation pages under `content/`. Set `title`, `weight`, `group` and `terms`. Keep each navigation group together in weight order. Search uses the page title and terms.
- Wrap each working example in `{{< sample "unique-name" >}}` and `{{< /sample >}}`. Use one unique lowercase name per page. Keep the shortcode in the page itself. Hugo renders it with the theme and the wrapper extracts its source for copying.
- Use a regular code fence for configuration. For source-only shortcode examples, use Hugo’s escaped delimiters as in [Integrations](content/integrations.md). Avoid embedding third-party scripts, personal data or live analytics.
- The docs mount the example portfolio’s image directory under `assets/img/`. The [comparison](content/comparison/), [players](content/media/) and [booklet](content/documents/) use local demo files. The film is silent and the sound example is synthesized surf. Regenerate PDF pages with `python3 scripts/pdf-previews.py docsSite/content/documents/harbour.pdf` when replacing the booklet.
- The homepage is [regular Markdown](content/_index.md) with a [playground shortcode](layouts/_shortcodes/playground.html). Keep the theme’s base, sidebar, home and page templates inherited.
- Leave `params.navlinks` unset. [Section links](layouts/_partials/section-links.html) fill the theme’s navigation with grouped chapters and a search button. [Main end](layouts/_partials/main-end.html) provides chapter links, the search dialog and docs scripts. Scope extra styles to documentation controls and examples.
- The preview-only head override carries the selected palette into the standalone demo. Playground settings affect the example inside the frame. The documentation site follows its own `hugo.toml` settings.
