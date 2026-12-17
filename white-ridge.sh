#!/bin/bash
# Open White Ridge in its own window. Works offline.
here="$(dirname "$(readlink -f "$0")")"
for b in brave-browser google-chrome chromium chromium-browser; do
  command -v "$b" >/dev/null && exec "$b" --app="file://$here/index.html" --window-size=1400,860
done
exec xdg-open "$here/index.html"
