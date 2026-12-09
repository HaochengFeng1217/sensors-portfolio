# Reproduce Motion Pool on another computer

## 1. Download

Clone the repository or download its ZIP, and open `Module08`. Keep the whole `game` and `firmware` directories together. No reference to the author's home directory is necessary.

## 2. Requirements

- Windows 10/11 or macOS (Linux should work with an appropriate serial permission; not physically tested).
- Node.js 22 LTS, Python 3.10+ with pip, and a WebGL 2 browser.
- For motion input: M5StickS3 and a USB data cable. No external components needed for the independent wired prototype.
- Arduino IDE/CLI, Arduino-ESP32 core 3.3.13, M5Unified 0.2.12 and M5GFX dependency. See [firmware instructions](firmware/README.md).

Keyboard/mouse play requires only Node and the browser. The prebuilt game and vendored WebSocket runtime are included; network access is needed only to install missing dependencies or build from source.

## 3. Start the game

Windows: double-click `game/start-motion-pool.cmd`.
macOS/Linux: from the game directory, run `bash start-motion-pool.sh`.

Open the printed loopback address (usually http://127.0.0.1:8765/). Keep this terminal open.

### Try Phase 3 without hardware

Extract the Phase 3 package into a new directory. Its prebuilt files and local WebSocket runtime are included. Keep the game server running. Select **Two players · 8-ball**, enter both names and use the same keyboard. Select **Cyberpunk** under Visual theme. **Stroke Lab → Recorded StickS3** shows the three saved waveform excerpts immediately. Switch examples or sensitivity and check the displayed gameplay power. The hardware bridge is only needed for a physical controller.

See [Phase 3 validation and house rules](game/docs/PHASE3.md).

## 4. Prepare the hardware

The current firmware is independent MP2, compatible with the PC bridge in this checkout. A previously flashed MP1 device still supports motion but not button events. If the device has another team's firmware, first back up its existing flash; do not overwrite it without permission. Compile and upload the sketch using the board settings in the firmware README. The ESP32-S3 may remain in download mode after upload; short-press power to reset normally if necessary.

Use the USB data cable directly from StickS3 to PC. Close Arduino Serial Monitor and any other serial reader.

## 5. Start USB bridge

Windows: open `game/start-sticks3.cmd` in a second window. Choose the displayed COM port and enter the game server port (default 8765).
macOS/Linux: run `bash start-sticks3.sh` in a second terminal, choose the listed device; or pass port and server port as arguments.

The launcher creates a local Python virtual environment and installs pinned pyserial. Do not share or commit the virtual environment or full raw logs. Only one process must own the device. Keep both terminals open.

## 6. Play

1. Select **StickS3 Controller** and confirm live six-axis values in diagnostics.
2. Hold the device still and click **Calibrate aim**. Screen-up horizontal rotations then control the relative aim.
3. A/D provides 0.25-degree trim. Use **Lock aim** or press a non-power user button once (MP2); press again to unlock.
4. When READY, perform a short, straight rear pull/forward thrust and braking movement without straining the USB cable. Wait for all balls to stop before locking again.
5. If a page is refreshed, select the controller mode and recalibrate. If the terminals are closed, restart both.

The MP2 button mapping and revised stroke sensitivity have software and recorded-trace validation, not yet an independent physical test on teammates' computers. ToF and ESP-NOW are not implemented in this independent build; no measured physical force or displacement is claimed.

## 7. Validate / develop

From `game`:

```sh
npm ci
npm test
npm run build
```

See [USB measurements](game/docs/PHASE2_TASK1.md), [aim validation](game/docs/PHASE2_TASK2.md), [stroke calibration](game/docs/PHASE2_STROKE.md) and the actual CSV/SVG traces in `game/docs/measurements/`.
