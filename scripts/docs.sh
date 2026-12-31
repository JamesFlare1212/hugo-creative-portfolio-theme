set -euo pipefail

cd "$(dirname "$0")/.."
hugo=${HUGO:-hugo}
port=${DOCS_PORT:-1314}
mode=${1:-build}
case "$mode" in
  build)
    base=${DOCS_BASE_URL:-https://example.org/}
    "$hugo" --source docsSite --baseURL "$base" --cleanDestinationDir --minify --panicOnWarning
    preview="$PWD/docsSite/public/preview"
    ;;
  serve)
    base="http://localhost:$port/"
    preview="$PWD/docsSite/static/preview"
    ;;
  *) echo "Usage: bash scripts/docs.sh [build|serve]" >&2; exit 2 ;;
esac

for layout in grid classic; do
  HUGO_PARAMS_LAYOUTSTYLE=$layout "$hugo" --source exampleSite \
    --layoutDir "$PWD/docsSite/preview" --destination "$preview/$layout" \
    --baseURL "${base%/}/preview/$layout/" --cleanDestinationDir --minify --panicOnWarning
done

if [ "$mode" = serve ]; then
  exec "$hugo" server --source docsSite --bind 127.0.0.1 --port "$port" --disableFastRender --renderToMemory
fi
