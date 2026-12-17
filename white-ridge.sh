#!/bin/bash
# Open White Ridge in its own window. Works offline.
# ./white-ridge.sh test   start at Lantern House (level 9), with a separate save
here="$(dirname "$(readlink -f "$0")")"
url="file://$here/index.html"; [ "${1:-}" = test ] && url="$url?test"
for b in brave-browser google-chrome chromium chromium-browser; do
  command -v "$b" >/dev/null && exec "$b" --app="$url" --window-size=1400,860
done
exec xdg-open "$url"
