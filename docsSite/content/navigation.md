+++
title = "Navigation"
weight = 30
description = "Choose a homepage, write a sidebar introduction and add links to your work."
+++

The sidebar uses your site title, a short introduction and the links you choose. On a phone, open **Menu** to see the same links in a drawer.

## Choose a homepage

```toml
title = "Studio North"

[params]
  description = "A portfolio of editions and moving images."
  sidebarAbout = [
    "Independent illustrator and printmaker.",
    "Based in Montréal."
  ]
  copyright = "© Studio North"

[[params.navlinks]]
  name = "Work"
  url = "portfolio/"
  home = true

[[params.navlinks]]
  name = "About"
  url = "about/"

[[params.navlinks]]
  name = "Get in touch"
  url = "contact/"
```

A body in `content/_index.md` takes priority over `home = true`. Without either, the homepage lists all regular pages. Internal links use published paths. Missing pages are omitted. Use `external = true` for site-relative files outside Hugo’s content tree.

## Link to individual pages

This site lists all guides on the homepage and links to each one through `params.navlinks`. The order of these entries sets the menu order. The `weight` of each page sets its position in the collection.

```toml
[[params.navlinks]]
  name = "All guides"
  url = "/"

[[params.navlinks]]
  name = "Installation"
  url = "installation/"
```

## Profiles and contact

Create `content/about/_index.md` and `content/contact/_index.md` as standalone sections. With no form endpoint, the contact page shows its text and profile links.

```toml
[params.social]
  email = "studio@example.org"
  instagram = "https://www.instagram.com/example/"
  linkedin = "https://www.linkedin.com/in/example/"
```

To enable a contact form, set `formAction` under your existing `[params]` table to an endpoint that accepts form submissions. The legacy `params.email` setting is reserved for Formspree.

---

Previous · [Layout & color]({{< relref "/appearance" >}}) · Next · [Project pages]({{< relref "/projects" >}})
