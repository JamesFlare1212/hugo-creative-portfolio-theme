+++
title = "Navigation"
weight = 40
group = "Configuration"
icon = "navigation"
terms = "home sidebar navlinks links logo copyright social contact about email formAction formspree"
+++

The sidebar uses your site title, a short introduction and the links you choose. Open the [demo]({{< preview-url "grid" >}}) and try Work, About and Get in touch.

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

## Profiles and contact

Create `content/about/_index.md` and `content/contact/_index.md` as standalone sections. With no form endpoint, the contact page shows its text and [profile links]({{< preview-url "grid" "contact/" >}}).

```toml
[params.social]
  email = "studio@example.org"
  instagram = "https://www.instagram.com/example/"
  linkedin = "https://www.linkedin.com/in/example/"
```

To enable a contact form, set `formAction` under your existing `[params]` table to an endpoint that accepts form submissions. The legacy `params.email` setting is reserved for Formspree.
