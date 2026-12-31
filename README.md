# Creative Portfolio v2

A Hugo theme for artwork, process journals and writing. The example uses the Sea palette. Projects follow Hugo’s page order. Choose the default grid or the classic card layout. The sidebar becomes a menu on small screens.

![Example portfolio](images/screenshot.png)

## Interactive documentation

From this checkout, run `bash scripts/docs.sh serve` and open [the documentation site](http://localhost:1314/). Try both layouts and six palettes in the playground, adjust the [gallery](http://localhost:1314/images/), and copy working examples. The [documentation guide](docsSite/README.md) covers production builds, hosting under a path prefix and adding examples. The documentation and the example portfolio use separate ports.

## Quick start

Use Hugo Extended **0.166.0**, the version pinned in [CI](.github/workflows/example.yml). Run the included example directly from the checkout.

```sh
hugo server --source exampleSite
```

For an existing site, place this checkout at `themes/hugo-creative-portfolio-theme` and set `theme = "hugo-creative-portfolio-theme"` in `hugo.toml`. If copying the [example configuration](exampleSite/hugo.toml), remove its checkout-only `themesDir` and replace `theme = "."` with your installed theme name. Hugo Pipes builds the CSS and JavaScript. No Node installation or CDN is required for a normal build.

Read the [upgrade and verification guide](docs/v2.md) before switching an existing installation.

## Layout

Leave `params.layoutStyle` unset for the default grid. To keep the original Creative Portfolio appearance when upgrading, add these keys to the site's existing parameters.

```toml
[params]
  layoutStyle = "classic"
  style = "sea"
```

The layout and color palette are independent. Classic uses white cards, full descriptions, uppercase headings, a sliding mobile menu and square gallery thumbnails. Original images open at their own aspect ratio. A small inline script packs cards into the shortest column as the page arrives. With scripts disabled, cards flow in reading order and the mobile navigation stays visible.

Preview classic mode from this checkout with `HUGO_PARAMS_LAYOUTSTYLE=classic hugo server --source exampleSite`.

## Site settings

- Set `locale`, `title` and `baseURL` at the top level. Set `description`, `copyright`, `sidebarAbout` and `style` under `[params]`. Styles include `sea`, `blue`, `green`, `pink`, `default`, `red` and `violet`.
- Give each `[[params.navlinks]]` entry a name and URL. Set `home = true` on one internal collection to use it as the homepage. A custom body in `content/_index.md` takes precedence. Without either, the homepage lists all regular pages. Missing internal pages are omitted. Use `external = true` for a local URL outside Hugo's content tree.
- Set profile URLs and an email address under `[params.social]`. Use `params.formAction` for a contact form endpoint. The legacy `params.email` Formspree setting is also accepted. Leave both unset for a contact page with no form.
- Put a favicon at `static/img/favicon.png`. Add CSS at `assets/css/custom.css` to include it in the fingerprinted stylesheet. A legacy `static/css/custom.css` is linked separately. Add site-only head elements in `layouts/_partials/head-extra.html`.
- Production analytics support Hugo's `services.googleAnalytics.id`, `params.analytics.matomo` (`url`, `id`, optional `domain` and `hash`), and `params.analytics.umami` (`src` and `websiteID`). Keep tracking identifiers in the site's configuration.

## Shortcodes

See the [shortcode reference](docs/shortcodes.md) for images, players, PDF previews, downloads, tabs, columns, callouts, before-and-after comparisons, carousels, hosted video, diagrams and comments. The [component examples](exampleSite/content/components/index.md) are available at `/components/` when running the example site. Use `bash tests/shortcodes.sh` to exercise both layouts.

## Projects and media

Use page bundles such as `content/portfolio/poster/index.md`. Keep existing slugs, weights, dates and paths. Set `image` to a bundle filename or site-relative asset path. Omit it for writing. Cards use `description` or the Hugo summary. Set `showonlyimage = true` to reveal the text on hover or keyboard focus on devices with hover.

Use assets or page resources for responsive images. The theme also resolves other bundles by published URL. External images are never fetched at build time. Files under `static/` are served directly. For external images, pass the intrinsic size as `size="1200x800"` on a figure. Supply meaningful alternative text.

```md
{{< gallery >}}
  {{< figure src="sketch.avif" alt="Pencil study of an arch" caption="First study" >}}
  {{< figure src="proof.webp" alt="Two-colour print" caption="Proof" >}}
{{< /gallery >}}

{{< details "Materials" >}}
Ink on **cotton paper**.
{{< /details >}}
```

An optional `link` on a figure selects the full-size image. `gallery dir="photos"` reads a static directory. The viewer loads automatically. Figures link to originals even with JavaScript disabled. Inside the viewer, use the arrow buttons, arrow keys or a horizontal swipe to change images. Zoom lets you pan the image. Escape closes the viewer and focuses the thumbnail.

For a linked inline image, use `{{< figure inline=true src="certificate.avif" width=150 alt="Printmaking workshop certificate" >}}`. Native `video`, `audio` and `pdf` shortcodes also work with raw HTML disabled. For older pages with trusted HTML embeds, see [legacy media migration](docs/v2.md#legacy-html-media).

## PDF previews

Put the PDF in the article's page bundle. For an inline preview, store one AVIF per page in a sibling directory named `previews/<filename without extension>/`. Use zero-padded names in reading order, such as `page-0001.avif` and `page-0002.avif`.

```md
{{< pdf src="process.pdf" title="Process booklet" >}}
```

The optional `page` parameter selects the initial page, starting at 1. Visitors can use the previous and next buttons or the arrow keys while the pager has focus. The preview and title open the original at the selected page. The download link always targets the complete PDF. Without scripts the initial page and original links remain available. If no preview images exist, the shortcode provides a link and an optional browser preview.

## Artalk

```toml
[params.artalk]
  enable = true
  server = "https://comments.example.org"
  site = "Portfolio"
```

The server must provide the Artalk API and `/dist/Artalk.js` and `/dist/Artalk.css`. The integration was tested with Artalk 2.11.0. Configure allowed origins on the server. The client loads when the comments section approaches the viewport.

Regular pages get a comments section automatically. Use `{{< comments >}}` to place it explicitly. Set `comments = false` in front matter to disable it, including the shortcode. The default page key is `location.pathname`, including any base path and trailing slash. Use `artalkPageKey` in front matter to retain a historical key after a move. Preserve the original Artalk site name. Hugo's `services.disqus.shortname` remains an optional fallback when Artalk is unconfigured.

## Mermaid syntax with Pele

Use a fenced block or the shortcode. Both render with [Obsidian Pele](https://github.com/obsidianmd/pele). Source remains readable without scripts and when Pele rejects a diagram. See [Paper studies](exampleSite/content/portfolio/work1.md) for a page with both forms.

````md
```mermaid
flowchart LR
  Sketch --> Proof --> Print
```

{{< mermaid >}}
sequenceDiagram
  Studio->>Printer: Artwork
  Printer-->>Studio: Proof
{{< /mermaid >}}
````

The checked-in browser module is the unmodified `dist/pele.js` from npm package `pele@1.13.0`. It has no runtime dependencies. Update it and [its license](assets/lib/pele/LICENSE) together. Hugo bundles it only on pages with diagrams and publishes the accompanying notice at `js/pele-LICENSE.txt`.

## Credits

Based on [Creative Portfolio by Bootstrapious](https://bootstrapious.com/p/creative-portfolio), ported to Hugo by [Kishan B](https://github.com/kishaningithub/hugo-creative-portfolio-theme). Keep the original footer attribution and the [MIT notice](LICENSE). Pele is MIT licensed and its Lucide reset icon carries an ISC notice.
