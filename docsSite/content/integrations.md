+++
title = "Integrations"
weight = 120
description = "Configure Artalk comments and choose how to collect analytics in production."
+++

Comment and analytics services are optional. This documentation site leaves them disabled.

## Artalk comments

Use an Artalk server that allows your site’s origin and serves its client at `/dist/Artalk.js` and `/dist/Artalk.css`. Replace both example values.

```toml
[params.artalk]
  enable = true
  server = "https://comments.example.org"
  site = "Studio North"
```

Regular pages get a comment section at the end. To place it elsewhere, add this shortcode once. The client loads when the section approaches the viewport.

```md
## Discussion

{{</* comments */>}}
```

Set `comments = false` in page front matter to opt out. The default thread key is the public pathname with its trailing slash. Set `artalkPageKey` to retain a historical path. Hugo’s `services.disqus.shortname` is an optional fallback when Artalk is unconfigured.

## Production analytics

Choose the block for your provider and replace its example values. These scripts are included in production builds.

```toml
[params.analytics.umami]
  src = "https://stats.example.org/script.js"
  websiteID = "your-website-id"
```

```toml
[params.analytics.matomo]
  url = "https://stats.example.org"
  id = "1"
```

```toml
[services.googleAnalytics]
  id = "G-XXXXXXXXXX"
```

Use `config/development/params.toml` to disable Artalk during local preview.

```toml
[artalk]
  enable = false
```

---

Previous · [Diagrams]({{< relref "/diagrams" >}}) · Next · [Migration]({{< relref "/migration" >}})
