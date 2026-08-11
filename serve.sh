#!/usr/bin/env bash

set -euo pipefail

PORT="${1:-8000}"
SITE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

if ! command -v python3 >/dev/null 2>&1; then
  echo "Error: Python 3 is required to run the local server." >&2
  exit 1
fi

echo "Serving the website at http://localhost:${PORT}"
echo "Press Ctrl+C to stop."

cd "$SITE_DIR"
exec python3 -m http.server "$PORT" --bind 127.0.0.1
