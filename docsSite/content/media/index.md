+++
title = "Video & audio"
weight = 70
description = "Watch a short animation and listen to a sound study with native players."
image = "poster.avif"
+++

Use local page resources for built-in browser playback. The theme reserves space before the first frame loads.

## Video

{{< video src="crossing.mp4" poster="poster.avif" title="The crossing" caption="The crossing · Silent animation, 8 seconds" size="864x540" width=720 >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* video src="crossing.mp4" poster="poster.avif" title="The crossing" caption="The crossing · Silent animation, 8 seconds" size="864x540" width=720 */>}}
{{< /highlight >}}
{{< /details >}}

Set `size` to the displayed frame dimensions, including orientation. It defaults to 1280×720. A `poster` supplies the cover. For captions use `track="subtitles.vtt" lang="en"`. The language defaults to the site language.

## Audio

{{< audio src="shore.wav" title="Waves along the shore" caption="Synthesized surf · 8 seconds" width=540 >}}

{{< details summary="View Markdown" markdown=false >}}
{{< highlight md >}}
{{</* audio src="shore.wav" title="Waves along the shore" caption="Synthesized surf · 8 seconds" width=540 */>}}
{{< /highlight >}}
{{< /details >}}

Both players require `src`. Give each one a descriptive `title`. The optional `caption` is visible, and `width` caps the player in pixels. Both default to `preload="none"`. Use `metadata` or `auto` only when earlier loading is useful.

## YouTube and Vimeo

Use Hugo’s embedded shortcodes for remote players. Replace the IDs with your own. These examples show source only so opening this page makes no requests to video providers.

```md
{{</* youtube id="VIDEO_ID" title="Studio tour" loading="lazy" */>}}

{{</* vimeo id="123456789" title="Binding demo" loading="lazy" */>}}
```

Hugo respects `privacy.youtube.privacyEnhanced` and `privacy.vimeo.enableDNT` in your site configuration.

---

Previous · [Compare & carousel]({{< relref "/comparison" >}}) · Next · [PDF & downloads]({{< relref "/documents" >}})
