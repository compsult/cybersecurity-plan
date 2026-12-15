#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-4173}"
URL="http://127.0.0.1:${PORT}"

NO_OPEN=false
if [[ "${1:-}" == "--no-open" ]]; then
  NO_OPEN=true
fi

echo "Starting local Personal Cybersecurity Plan preview server..."
echo "URL: ${URL}"
echo "Press Ctrl+C to stop."
echo ""

if [[ "${NO_OPEN}" == false ]] && command -v xdg-open >/dev/null 2>&1 && [[ -n "${DISPLAY:-}${WAYLAND_DISPLAY:-}" ]]; then
  (sleep 0.6 && xdg-open "${URL}" >/dev/null 2>&1) &
fi

PORT="${PORT}" exec node "${SCRIPT_DIR}/tests/static-server.js"
