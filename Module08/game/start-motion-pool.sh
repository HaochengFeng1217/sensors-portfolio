#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
command -v node >/dev/null || { echo 'Install Node.js 22 LTS first.'; exit 1; }
if [[ ! -f dist/index.html ]]; then npm ci; npm run build; fi
exec node server/serve.mjs --open
