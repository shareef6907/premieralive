#!/usr/bin/env bash
#
# VERIFY THE PR #87 PAGE, THE WAY THE CONTENT GATE CANNOT.
#
# The content gate is a text check. This checks the things a text
# check cannot see:
#
#   1. the build is clean
#   2. the page renders on the preview, in both locales
#   3. the canonical and the hreflang are right in the rendered HTML
#   4. the sitemap carries the page
#
# Usage: bash scripts/dj/verify_pr87.sh [the preview url]

set -uo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/../.." || exit 1

PREVIEW="${1:-}"
if [ -z "$PREVIEW" ]; then
  PREVIEW="$(gh api repos/shareef6907/premieralive/deployments --jq '
    [ .[] | select(.environment == "Preview")
      | .statuses_url ] | .[0]' 2>/dev/null | xargs -I{} curl -s {} 2>/dev/null \
    | grep -o '"target":"[^"]*vercel\.app[^"]*"' | head -1 | cut -d'"' -f4)"
fi

echo "=== THE PREVIEW ==="
if [ -z "$PREVIEW" ]; then
  echo "  no preview url was given or found"
  echo "  the page checks are skipped, and the build check runs alone"
  PREVIEW=""
else
  echo "  $PREVIEW"
fi
echo ""

echo "=== 1. THE BUILD ==="
if [ -d node_modules ]; then
  npm run build > /tmp/pa_build.log 2>&1
  STATUS=$?
  if [ "$STATUS" = "0" ]; then
    echo "  the build PASSED"
    grep -E "Compiled successfully|Generating static|Finalizing" /tmp/pa_build.log | head -5
  else
    echo "  the build FAILED"
    tail -25 /tmp/pa_build.log
  fi
else
  echo "  node_modules is not here, so the build is SKIPPED"
fi
echo ""

if [ -n "$PREVIEW" ]; then
  echo "=== 2. THE PAGE, IN BOTH LOCALES ==="
  for path in "/en/event-coverage-film-production-saudi-arabia" \
              "/ar/event-coverage-film-production-saudi-arabia"; do
    CODE="$(curl -sS -o /tmp/pa_page.html -w '%{http_code}' "$PREVIEW$path" 2>/dev/null)"
    SIZE="$(wc -c < /tmp/pa_page.html | tr -d ' ')"
    printf "  %-56s HTTP %s  %s bytes\n" "$path" "$CODE" "$SIZE"
  done
  echo ""

  echo "=== 3. THE CANONICAL AND THE HREFLANG ==="
  curl -sS "$PREVIEW/en/event-coverage-film-production-saudi-arabia" \
    > /tmp/pa_page.html 2>/dev/null
  echo "  the canonical:"
  grep -o '<link rel="canonical"[^>]*>' /tmp/pa_page.html | head -2 | sed 's/^/    /'
  echo "  the hreflang:"
  grep -o '<link rel="alternate"[^>]*>' /tmp/pa_page.html | head -5 | sed 's/^/    /'
  echo ""

  echo "=== 4. THE SITEMAP ==="
  SITEMAP="$(curl -sS "$PREVIEW/sitemap.xml" 2>/dev/null)"
  COUNT="$(echo "$SITEMAP" | grep -c 'event-coverage-film-production-saudi-arabia' || true)"
  echo "  the sitemap mentions the page: $COUNT times"
  echo "$SITEMAP" | grep -o '<loc>[^<]*event-coverage-film-production-saudi-arabia[^<]*</loc>' \
    | head -4 | sed 's/^/    /'
  echo ""
fi
