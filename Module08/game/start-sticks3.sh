#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
command -v node >/dev/null || { echo 'Install Node.js 22 LTS first.'; exit 1; }
if [[ ! -x .venv/bin/python ]]; then python3 -m venv .venv; fi
.venv/bin/python -m pip install -r requirements.txt
.venv/bin/python -m serial.tools.list_ports
PORT="${1:-}"
if [[ -z "$PORT" ]]; then read -r -p 'StickS3 serial port: ' PORT; fi
[[ -n "$PORT" ]] || exit 1
exec node server/sticks3-usb.mjs --port "$PORT" --python "$PWD/.venv/bin/python" --ws "ws://127.0.0.1:${2:-8765}/motion-pool?role=controller"
