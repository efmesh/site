#!/usr/bin/env bash
# Build the whole efmesh.com site into one folder (default: dist/). Local only: no network, no deploy.
#
#   /            MkDocs (mkdocs build --strict)
#   /setup/      efmesh-setup web/ bundle: "Start here" (USB wizard, phone path, squad, checker) + card.html (printable)
#   /flash/      efmesh-flasher (branch ef27) static output, base path /flash/, firmware same-origin
#   /flash/ef27/ ef27-manifest.json + firmware files (FIRMWARE_DIR, default: ef27-local PLACEHOLDERS)
#   /talk/       efmesh-pages site/public/ ("Why can't I talk?"). Never site/organiser/.
#   /_headers    security headers per path (Cloudflare Pages format; see README "Hosting and headers")
#
# Env: OUT (default dist), BASE_PATH (default /), SETUP_MQTT_PWFILE (release login for /setup), SETUP_REPO, FLASHER_REPO, PAGES_REPO, FIRMWARE_DIR, MAX_LOAD (default 12)
set -euo pipefail

SITE="$(cd "$(dirname "$0")/.." && pwd)"
OUT="${OUT:-$SITE/dist}"
BUILD="$SITE/build"
SETUP_REPO="${SETUP_REPO:-$HOME/code/efmesh-setup}"
FLASHER_REPO="${FLASHER_REPO:-$HOME/code/efmesh-flasher}"
PAGES_REPO="${PAGES_REPO:-$HOME/code/efmesh-pages}"
FIRMWARE_DIR="${FIRMWARE_DIR:-$FLASHER_REPO/ef27-local}"
MAX_LOAD="${MAX_LOAD:-12}"
# BASE_PATH: where the site will be served (default /). A preview at /test/ builds the flasher for that path;
# scripts/make-preview.mjs then rewrites the rest of the links (see README "Preview at /test/").
BASE_PATH="${BASE_PATH:-/}"
case "$BASE_PATH" in /*/|/) ;; *) echo "BASE_PATH must start and end with / (got $BASE_PATH)" >&2; exit 1 ;; esac
MKDOCS="${MKDOCS:-$SITE/.venv/bin/mkdocs}"
[ -x "$MKDOCS" ] || MKDOCS=mkdocs

say() { printf '\n== %s\n' "$*"; }

# Shared Mac rule: wait for 1-minute load < MAX_LOAD before each heavy step; run builds under nice.
wait_load() {
  while :; do
    load=$(sysctl -n vm.loadavg 2>/dev/null | awk '{print $2}')
    [ -z "$load" ] && load=$(uptime | sed 's/.*load averages*: *//' | awk '{print $1}' | tr -d ,)
    awk -v l="$load" -v m="$MAX_LOAD" 'BEGIN { exit !(l < m) }' && return 0
    echo "load $load >= $MAX_LOAD, waiting 30 s..."
    sleep 30
  done
}

case "$OUT" in "$SITE"/*) ;; *) echo "OUT must be inside $SITE" >&2; exit 1 ;; esac
rm -rf "$OUT" "$BUILD/mkdocs"
mkdir -p "$OUT" "$BUILD"

say "1/5 MkDocs (strict)"
# The by-hand settings list and ef27.yaml must match efmesh-setup src/profile.js (one source, no drift).
SETUP_REPO="$SETUP_REPO" node "$SITE/scripts/gen-by-hand.mjs" --check
wait_load
(cd "$SITE" && nice -n 10 "$MKDOCS" build --strict --site-dir "$BUILD/mkdocs")
cp -R "$BUILD/mkdocs/." "$OUT/"

say "2/5 Setup page (efmesh-setup)"
wait_load
# The setup page carries the shared EF gateway login (EF-3). SETUP_MQTT_PWFILE (a file outside every repo,
# mode 600) makes a release build; without it the page gets the obvious test placeholder and says so.
if [ -n "${SETUP_MQTT_PWFILE:-}" ]; then
  (cd "$SETUP_REPO" && nice -n 10 node scripts/build.mjs --release "$SETUP_MQTT_PWFILE")
else
  (cd "$SETUP_REPO" && nice -n 10 node scripts/build.mjs)
fi
mkdir -p "$OUT/setup"
cp "$SETUP_REPO/web/index.html" "$SETUP_REPO/web/card.html" "$SETUP_REPO/web/app.js" "$OUT/setup/"

say "3/5 Flasher (efmesh-flasher, nuxt generate under /flash/)"
manifest="$FLASHER_REPO/ef27-manifest.json"
sha_before=$(shasum -a 256 "$manifest" | awk '{print $1}')
rm -rf "$BUILD/flash-output"
wait_load
(cd "$FLASHER_REPO" && \
  NUXT_APP_BASE_URL="${BASE_PATH}flash/" EF_BASE_URL="${BASE_PATH}flash/ef27" EF_SETUP_URL="${BASE_PATH}setup/" \
  EF_NUXT_BUILD_DIR=.nuxt-efsite EF_NUXT_OUTPUT_DIR="$BUILD/flash-output" \
  nice -n 10 npx --no-install nuxt generate)
mkdir -p "$OUT/flash/ef27"
cp -R "$BUILD/flash-output/public/." "$OUT/flash/"
cp "$manifest" "$OUT/flash/ef27/ef27-manifest.json"
# The build pins the manifest's sha256; it must be the exact bytes we ship (another agent may edit it).
sha_after=$(shasum -a 256 "$OUT/flash/ef27/ef27-manifest.json" | awk '{print $1}')
if [ "$sha_before" != "$sha_after" ]; then
  echo "ef27-manifest.json changed during the flasher build; run again." >&2; exit 1
fi
if [ -d "$FIRMWARE_DIR" ]; then
  cp -R "$FIRMWARE_DIR/." "$OUT/flash/ef27/"
  case "$FIRMWARE_DIR" in
    */ef27-local) echo "WARNING: /flash/ef27/ holds PLACEHOLDER files from ef27-local (not firmware). Set FIRMWARE_DIR for a release." ;;
  esac
else
  echo "WARNING: FIRMWARE_DIR $FIRMWARE_DIR not found; /flash/ef27/ has the manifest only." >&2
fi

say "4/5 Talk page (efmesh-pages site/public only)"
mkdir -p "$OUT/talk"
cp -R "$PAGES_REPO/site/public/." "$OUT/talk/"
mv "$OUT/talk/talk.html" "$OUT/talk/index.html"
# "Is my radio working?" lives at the short address /check/ (easy to type off a flyer); /talk/check.html forwards.
if [ -f "$OUT/talk/check.html" ]; then
  mkdir -p "$OUT/check/assets"
  mv "$OUT/talk/check.html" "$OUT/check/index.html"
  cp "$OUT/talk/assets/ef.css" "$OUT/talk/assets/common.js" "$OUT/talk/assets/check.css" "$OUT/talk/assets/check.js" "$OUT/check/assets/"
  rm -f "$OUT/talk/assets/check.css" "$OUT/talk/assets/check.js"
  printf '%s\n' '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex">' \
    '<meta http-equiv="refresh" content="0; url=../check/"><title>Moved</title></head>' \
    '<body><p>This page has moved: <a href="../check/">Is my radio working?</a></p></body></html>' > "$OUT/talk/check.html"
fi
# Organiser pages and data must never be in the public build.
if find "$OUT" \( -iname '*organiser*' -o -iname '*organizer*' -o -name 'flow.html' -o -name 'flow.json' -o -name 'busy.json' \
     -o -iname 'heat*.html' -o -iname 'heat*.json' \) | grep -q .; then
  echo "organiser/busy/heat files found in $OUT; refusing." >&2; exit 1
fi

say "5/5 Security headers (meta CSP in each tool page + _headers)"
node "$SITE/scripts/csp.mjs" "$OUT"
touch "$OUT/.nojekyll"

# Last gate on the whole public build: organiser pages/data by name AND by content marker (the organiser
# heat page's efmesh-scope meta, the ingest heat export's "kind": "efmesh-heat", the busy JSON shape).
node "$PAGES_REPO/test/public-guard.mjs" "$OUT" || { echo "public-guard refused $OUT (organiser or crowd data)." >&2; exit 1; }

say "Done: $OUT"
echo "Check it: node scripts/verify-site.mjs   (or: make verify)"
