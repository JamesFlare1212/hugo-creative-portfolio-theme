# Writing with shortcodes

This reference targets Hugo Extended 0.166.0. Run `hugo server --source exampleSite` from the theme checkout. Open [/components/](http://localhost:1313/components/) for the [interactive examples](../exampleSite/content/components/index.md). [Paper studies](../exampleSite/content/portfolio/work1.md) covers galleries, diagrams, details and comments.

Keep a blank line between block shortcodes and surrounding paragraphs. Put media beside the page's `index.md`. A local filename is the shortest reference. Use published paths to share files across bundles, or use assets and static paths relative to the site root. Keep deployment prefixes out of local paths. A leading slash may also refer to a file served outside Hugo. External HTTP(S) media stay remote. Only `pdf` requires a page resource.

All examples below work with Goldmark's default raw HTML policy. No separate gallery loader is needed. Use `hugo --panicOnWarning` before publishing. Invalid sizes, unsupported choices, missing required arguments and missing player files produce build errors. A leading-slash path or external URL still needs a link check.

For interactive examples of every component group, run `hugo server --source docsSite --themesDir .. --theme . --port 1314` from the theme root. The [documentation site](http://localhost:1314/) includes local video, audio and PDF samples and galleries with square and natural thumbnails. See the [docs guide](../docsSite/README.md) for build instructions.

## Images

```md
{{< figure src="proof.avif" alt="Blue ink on rough cream stock" width=640 caption="First proof" >}}

{{< gallery columns=3 mobile=2 ratio="4:3" >}}
  {{< figure src="front.avif" alt="Cover with a die-cut circle" >}}
  {{< figure src="back.avif" alt="Back cover with the printer’s mark" >}}
{{< /gallery >}}
```

| Shortcode | Parameters |
| --- | --- |
| `figure` | Use `src` and meaningful `alt`. Optional `link` targets a different full-size file. The legacy `link` plus `thumb` form inserts a thumbnail suffix when `src` is omitted. Use `size="1200x800"` for intrinsic dimensions when Hugo cannot read them. |
| Block figure | Optional `width` sets the maximum width, in pixels by default. `class`, `title`, `caption`, `attr` and `attrlink` set the figure class, heading, caption, credit and credit link. |
| Inline figure | Set `inline=true` and supply `alt`. Optional `width` accepts pixels. The linked thumbnail stays inside the paragraph. |
| `gallery` | Without options, thumbnails are square, with three columns on wide screens. `columns` accepts 1–6, capped at two under 48rem and one under 30rem. With explicit columns, set `mobile` to 1–3 to override the cap below 48rem. `layout="natural"` retains photo proportions. `ratio="4:3"` or `"4/3"` crops the thumbnails and cannot be combined with natural. |
| Directory gallery | `{{< gallery dir="photos" />}}` reads `static/photos/`. `thumb` defaults to `-thumb`. Use explicit figures for custom order and descriptions. |

An inline example is `{{< figure inline=true src="stamp.avif" alt="Printer’s mark" width=120 >}}`. Use a Markdown image for an unlinked illustration.

## Video and audio

```md
{{< video src="process.mp4" size="1080x1920" width=360 title="Binding the book" poster="cover.avif" track="captions.vtt" lang="en" >}}

{{< audio src="interview.m4a" title="Interview with the printer" >}}
```

Both players require `src`. Optional `width` limits the player in CSS pixels. Set `title` for the accessible name and `caption` for visible text. The name falls back to the caption, then the filename. `preload` accepts `none` (default), `metadata` or `auto`. Both use native controls and include a direct link for browsers without a player.

For video, use the displayed pixel dimensions as `size="WIDTHxHEIGHT"`. The default is 1280×720. The layout reserves the specified ratio and caps height at 80vh. Optional `poster` selects a still. Use `track` for WebVTT captions and `lang` for their language, defaulting to the site language. Keep transcripts near the player.

## PDF and downloads

```md
{{< pdf src="book.pdf" title="Exhibition book" page=2 >}}

{{< download src="patterns.zip" title="Download patterns" >}}
```

- `pdf` needs a bundle PDF. Optional `width` limits the inline preview in CSS pixels. `title` defaults to the humanized filename and `page` starts at 1. Store one image per page at `previews/book/page-0001.avif` and so on. Keep filenames zero-padded. Only the initial page is requested on first view. Without preview images, the original link remains available with an optional browser preview.
- The optional [preview generator](../scripts/pdf-previews.py) needs PyMuPDF and Pillow with AVIF encoding. Run `python3 themes/hugo-creative-portfolio-theme/scripts/pdf-previews.py content/portfolio/work/book.pdf` from an installed site. Commit the generated pages alongside the original. Reserve the matching preview directory for this document. Regeneration replaces its numbered pages and removes stale ones.
- `download` needs `src`. The optional `title` defaults to the filename. Browsers can ignore the download attribute for cross-origin files.

## Organizing text

```md
{{< details summary="Materials" >}}
Ink on **cotton paper**.
{{< /details >}}

{{< tabs label="Print process" >}}
  {{< tab title="Design" >}}Sketches and **type** studies.{{< /tab >}}
  {{< tab title="Proofs" markdown=false >}}
    {{< figure src="proof.avif" alt="Two-colour proof" >}}
  {{< /tab >}}
{{< /tabs >}}

{{< columns >}}
  {{< column >}}**Paper** — uncoated{{< /column >}}
  {{< column >}}**Ink** — two spot colours{{< /column >}}
{{< /columns >}}

{{< callout type="tip" title="Proofing" >}}
Use the same paper for the proof and the final print.
{{< /callout >}}
```

- `details` requires `summary` or a positional summary. `tab` needs `title` or a positional title. Only nest `tab` in `tabs`, and `column` in `columns`. The optional `label` names a tab group. Use Left, Right, Home and End to select tabs. With scripts off, the links select sections by fragment.
- Columns wrap according to available width. A callout accepts `type` of `note` (default), `tip` or `warning` and an optional `title`.
- `details`, `tab`, `column` and `callout` render Markdown by default. For a body made of nested shortcodes set `markdown=false` on that container to pass their rendered output through once. Use this mode only with trusted shortcode content.

## Comparing and browsing work

```md
{{< compare before="draft.avif" after="print.avif" beforeAlt="Pencil outlines" afterAlt="Finished two-colour print" >}}

{{< carousel label="Book spreads" >}}
  {{< figure src="intro.avif" alt="Introductory spread" >}}
  {{< figure src="credits.avif" alt="Colophon and credits" >}}
{{< /carousel >}}
```

- `compare` requires `before` and `after`. Use matching crops. Supply `beforeAlt` and `afterAlt`, optional `beforeLabel` and `afterLabel` for the original links, and `label` for the group. `ratio` overrides the first local image's proportions. The fallback is 4:3. Drag the divider or focus it and use the arrow keys. Without scripting, the images appear side by side.
- `carousel` takes at least two block figures and an optional `label`. The strip scrolls horizontally with touch or a keyboard. Buttons appear with scripting. There is no autoplay. The image viewer still links to the originals.

## Comments, diagrams and hosted video

```md
{{< mermaid >}}
flowchart LR
  Sketch --> Proof --> Print
{{< /mermaid >}}

{{< youtube id="VIDEO_ID" title="Studio tour" loading="lazy" >}}

{{< vimeo id="123456789" title="Binding demo" loading="lazy" >}}

{{< comments >}}
```

- `mermaid` takes diagram source. Mermaid fences use the same bundled Pele renderer. Unsupported diagrams retain their source.
- Use Hugo's built-in [YouTube](https://gohugo.io/shortcodes/youtube/) and [Vimeo](https://gohugo.io/shortcodes/vimeo/) shortcodes. Supply the video ID, a descriptive title and lazy loading. The theme supports responsive frames. Hugo's privacy settings, including `privacy.youtube.privacyEnhanced` and `privacy.vimeo.enableDNT`, still apply. Players contact their hosts when loaded.
- `comments` controls placement. Regular pages already append a section if omitted. Configure [Artalk](../README.md#artalk) once. Set `comments = false` on a page to opt out or `artalkPageKey` to keep a historical discussion.
