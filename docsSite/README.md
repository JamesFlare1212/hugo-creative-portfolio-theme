# Creative Portfolio guides

The documentation is a regular Hugo site. Its inputs are [hugo.toml](hugo.toml), Markdown, and the [media in each page bundle](content/). Every template, stylesheet, script and shortcode comes from Hugo or the installed theme. The site has no build step of its own.

## Preview the checkout

Run Hugo Extended 0.166.0 from the root of the theme repository.

```sh
hugo server --source docsSite --themesDir .. --theme . --port 1314
```

Open [the guide index](http://localhost:1314/). The two theme flags point Hugo at this checkout instead of an installed copy.

## Use a normal installation

Copy `hugo.toml` and `content/` into an empty directory. Install the theme there and start Hugo.

```sh
git init
git submodule add https://github.com/JamesFlare1212/hugo-creative-portfolio-theme.git themes/hugo-creative-portfolio-theme
hugo server
```

Set `baseURL` to the publishing address and run `hugo --minify --panicOnWarning`. Publish the complete `public/` directory.

## Write a guide

- Set `title`, `description` and `weight` in the page front matter. Add `image` for a cover or omit it for a text-only card. The homepage automatically lists all regular pages in the masonry layout.
- Add the guide to `params.navlinks` and update the Markdown links at the ends of adjacent guides. Keep existing URLs stable.
- Use the same [shortcodes](../docs/shortcodes.md) available to a portfolio author. Follow each live example with a `details` block containing Hugo’s `highlight` shortcode. Set `markdown=false` on the disclosure and escape the sample delimiters as in [Images & galleries](content/images/index.md). Check that the displayed source matches the live example.
- Use local media for interactive examples. The short film is silent and the audio sample is synthesized surf. When replacing the PDF, regenerate its AVIF previews with the [optional theme utility](../scripts/pdf-previews.py) and commit them with the booklet.
