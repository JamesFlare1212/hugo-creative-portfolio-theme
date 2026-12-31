+++
title = "Installation"
weight = 10
description = "Set up Hugo, add the theme and publish your first project."
image = "images/gravity-paper.avif"
+++

Start with Hugo Extended 0.166.0 and Git. The theme builds its styles, scripts and responsive images with Hugo.

## Create a site

Run these commands in the folder that will contain your project. If you already have a Hugo site, add the submodule from its root.

```sh
hugo new site my-portfolio
cd my-portfolio
git init
git submodule add https://github.com/JamesFlare1212/hugo-creative-portfolio-theme.git themes/hugo-creative-portfolio-theme
```

## Set up hugo.toml

Replace the starter file with this configuration. Set `baseURL` to the public address of your site, including its trailing slash.

```toml
baseURL = "https://example.org/"
locale = "en-US"
title = "Studio North"
theme = "hugo-creative-portfolio-theme"

[params]
  style = "sea"
  sidebarAbout = ["Print, motion and illustration."]

[[params.navlinks]]
  name = "Work"
  url = "portfolio/"
  home = true
```

## Publish a first project

```sh
hugo new content --kind portfolio portfolio/first-print/index.md
hugo server --buildDrafts
```

Open [localhost:1313](http://localhost:1313/). Add your artwork to the [project folder]({{< relref "/projects" >}}), write a description and set `draft = false` when it is ready.

## Build and deploy

```sh
git submodule update --init --recursive
hugo --environment production --panicOnWarning --minify
```

Publish the contents of `public/`. Configure your host to fetch submodules. Projects under a URL prefix such as `/studio/` need that prefix in `baseURL`.

---

Next · [Layout & color]({{< relref "/appearance" >}})
