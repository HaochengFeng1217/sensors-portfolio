# Reproduce Motion Pool

## macOS quick start

1. Install Node.js 22 LTS and download or clone the full repository. Keep `game/` with `Open-Motion-Pool.command`.
2. For USB hardware input, use Python 3.10+ and install `pyserial` from `game/requirements.txt` in a Python environment, such as `game/.venv`. Manual play and Direct Wi-Fi do not require Python.
3. In Finder, double-click `Open-Motion-Pool.command`. Leave its window open and visit `http://127.0.0.1:8891/` in a WebGL 2 browser. Keyboard and mouse play works with the bundled build.
4. For USB, plug in the StickS3 with a data cable. Choose **StickS3 · USB → Connect USB**. Wait for valid frames, calibrate aim while holding still, and lock before shooting.
5. For Direct Wi-Fi, stop the USB bridge in its panel first. Join the StickS3 hotspot in the Mac Wi-Fi menu, then choose **StickS3 · Direct Wi-Fi → Connect Wi-Fi**. Wait for frames and repeat the still calibration. The hotspot can temporarily interrupt internet access. Disconnect from the game panel when done.

The launcher uses `MOTION_POOL_PYTHON` if set, then checks the project virtual environment and the default Python. Raw capture files are written to `Module08/measurements/` by default. Keep the same browser and local address for the personal stroke profile. Stop any previous controller bridge or serial monitor before connecting a new bridge.

See the [firmware guide](firmware/README.md) before preparing an unflashed device. The direct Wi-Fi firmware also supplies MP2 over USB. A reflash is unnecessary when compatible firmware is already running.

## Other systems and development

The game can also run from `game/start-motion-pool.cmd` on Windows or `bash start-motion-pool.sh` on macOS/Linux. Use the address printed by that launcher. Windows USB hardware connection relies on the separate `start-sticks3.cmd` and correct COM port. Native Windows acceptance of this revision has not been verified. Linux hardware acceptance is also pending.

From `Module08/game`, run `npm ci`, `npm test` and `npm run build` to rebuild from source. Use the production server (`npm start`) for the in-page bridge controls. See the [results and evidence](README.md#measured-results) for the corresponding measurements.
