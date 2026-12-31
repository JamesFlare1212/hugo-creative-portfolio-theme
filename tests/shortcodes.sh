set -eu
root=$(mktemp -d)
trap 'rm -rf "$root"' EXIT
mkdir -p "$root/content/media"
cp -r exampleSite/content/components "$root/content/"
touch "$root/content/media"/{film.mp4,interview.m4a,captions.vtt,book.pdf}
cat > "$root/content/media/index.md" <<'EOF'
+++
title = "Media"
+++

{{< video src="film.mp4" size="720x960" width=480 title="Portrait" poster="img/portfolio/a4-paper.jpg" track="captions.vtt" lang="fr" >}}

{{< audio src="interview.m4a" title="Interview" >}}

{{< pdf src="book.pdf" >}}

{{< columns >}}
  {{< column markdown=false >}}
    {{< figure src="img/portfolio/a4-paper.jpg" alt="Nested" >}}
  {{< /column >}}
  {{< column >}}A **proof**.{{< /column >}}
{{< /columns >}}

Inline {{< figure src="img/portfolio/a4-paper.jpg" alt="Paper" width=120 inline=true >}} image.

{{< youtube id="abcdefghijk" title="Presentation" loading="lazy" >}}

{{< vimeo id="123456" title="Process" loading="lazy" >}}
EOF

build() {
  "${HUGO:-hugo}" --source exampleSite --contentDir "$root/content" --destination "$root/out" \
    --baseURL https://example.org/studio/ --panicOnWarning --noBuildLock
}
for layout in grid classic; do
  HUGO_PARAMS_LAYOUTSTYLE=$layout build
  media="$root/out/media/index.html"
  gallery="$root/out/components/index.html"
  grep -q 'src="/studio/media/film.mp4"' "$media"
  grep -q 'max-width:480px' "$media"
  grep -q 'width="720" height="960"' "$media"
  grep -q 'src="/studio/media/captions.vtt" srclang="fr"' "$media"
  grep -q '<audio controls preload="none".*src="/studio/media/interview.m4a"' "$media"
  grep -q 'data-pdf-preview href="/studio/media/book.pdf"' "$media"
  grep -q 'alt="Nested"' "$media"
  grep -q '<strong>proof</strong>' "$media"
  grep -q 'style="width:120px"' "$media"
  grep -q 'youtube.com/embed/abcdefghijk' "$media"
  grep -q 'player.vimeo.com/video/123456' "$media"
  grep -q 'href="/studio/img/portfolio/a4-paper.jpg" download' "$gallery"
  grep -q -- '--gallery-mobile:2' "$gallery"
  grep -q -- '--gallery-ratio:4/3' "$gallery"
  test "$(grep -o 'id="work-tab-[0-9]*"' "$gallery" | sort -u | wc -l)" -eq 2
  for js in tabs carousel compare; do
    grep -q "/studio/js/$js\\." "$gallery"
    if grep -q "/js/$js\\." "$media"; then exit 1; fi
  done
  if grep -Eq 'ZgotmplZ|raw HTML omitted' "$media" "$gallery"; then exit 1; fi
done

printf '%s\n' '{{< video src="film.mp4" size="wide" >}}' >> "$root/content/media/index.md"
if build > "$root/log" 2>&1; then exit 1; fi
grep -q 'video requires size' "$root/log"
