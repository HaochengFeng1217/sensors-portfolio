#!/bin/bash
set -euo pipefail
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
root="$(cd "$(dirname "$0")" && pwd)"
node_bin="$(command -v node || true)"
python_bin="${MOTION_POOL_PYTHON:-$root/game/.venv/bin/python}"
if [[ ! -x "$python_bin" ]]; then python_bin="$(command -v python3 || true)"; fi
url='http://127.0.0.1:8891/'
if curl --noproxy '*' -fsS --max-time 1 "${url}api/sticks3/usb" >/dev/null 2>&1; then
  open "$url"
  exit
fi
if lsof -nP -iTCP:8891 -sTCP:LISTEN -t | grep -q .; then
  echo 'Close the previous Motion Pool launcher using its window, then open this launcher again.' >&2
  read -r -p 'Press Return to close. ' || true
  exit 1
fi
if [[ ! -x "$node_bin" ]]; then
  echo 'Install Node.js 22 LTS, then open this launcher again.' >&2
  read -r -p 'Press Return to close. ' || true
  exit 1
fi
MOTION_POOL_PORT=8891 MOTION_POOL_PYTHON="${python_bin:-python3}" "$node_bin" "$root/game/server/serve.mjs" --open
