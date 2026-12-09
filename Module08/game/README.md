# Motion Pool

**Motion-Controlled 3D Billiards Game** — HSBI Sensors & Actuators, Module 08 Final Project.

A local 3D pool game for solo practice or a two-player 8-ball match. Play with keyboard and mouse or the wired StickS3 controller. The game works with keyboard and mouse without any connected hardware. It does not open a serial port, reflash devices, modify the existing Sensor Lab, or require an Internet connection once installed.

## Quick start (Windows)

1. Check that Node.js 22 LTS is installed (`node --version`).
2. Clone the repository or extract its ZIP to any writable location. If that directory already contains a game folder, back it up or rename it before extracting; do not merge blindly.
3. Double-click `start-motion-pool.cmd`. It serves the prebuilt game and opens the default browser. No npm installation is required for the prebuilt version.
4. Open the address printed in the window (normally http://127.0.0.1:8765/). If port 8765 is busy the server selects the next available port. Keep the server window open while playing. Use a current browser supporting WebGL 2.
5. Optional desktop shortcut: run `create-desktop-shortcut.ps1` with PowerShell if local policy permits. It will not overwrite an existing Motion Pool shortcut. No system settings need to change.

No fixed installation path is required. Development and browser validation were performed on macOS; Windows installation and hardware integration still require verification on the target machine.

## Development

From the game directory:

```sh
npm install
npm run dev
npm test
npm run build
npm start
```

Use `npm ci` for a reproducible dependency installation. Dependency versions: Three.js 0.180.0, cannon-es 0.20.0, ws 8.18.3, Vite 6.4.1. All renderer assets are produced locally from code; there are no CDN requests. The release includes the prebuilt bundle and the pure-JavaScript WebSocket runtime with its license. See `docs/licenses/` for library notices.

## Two-player game, appearance and Stroke Lab

Use the Game selector to start a local two-player rack. Edit the player names in the scoreboard. Appearance switches between Classic and Cyberpunk during play. Stroke Lab opens the offline light, medium and strong examples with a time plot and normalized power. The profile wizard becomes available after connecting and calibrating a StickS3.

[Rules, measured replay and hardware acceptance](docs/PHASE3.md)

## Controls

| Input | Action |
| --- | --- |
| A / D | Fine aim counterclockwise / clockwise: 0.25° per tap, 8°/s after a 180 ms hold |
| W / S | Increase / decrease normalized shot power |
| Space | Strike once (focus the table if using keyboard after editing fields) |
| C | Cycle overhead, cue and free observation cameras |
| R | Reset rack and counter |
| Left-click / drag on table | Point cue toward the desired direction (mouse aim enabled) |
| Free view drag / right drag / wheel | Orbit / pan / zoom |
| Wheel in overhead or cue view | Zoom |
| Power and pullback sliders | Set power and cue travel |
| Lock aim | Hold angle; unlock to change angle |
| Aim guide | Toggle predicted contact marker |
| Sound | Enable/mute synthesized game effects |

All 15 targets must be pocketed to complete a practice session. Pocketing the white ball is a scratch; it is automatically re-spotted safely when the table stops. The game is not a full competitive eight-ball rules implementation. The full rack is restored by Reset.

## Architecture

- `src/models/`: procedural table, 16 ball meshes and cue.
- `src/scene/`: Three.js scene, lighting, camera transitions and aim guide.
- `src/physics/`: cannon-es world, dimensions, rack, segmented cushions, pockets and first-hit prediction.
- `src/game/controller.js`: single state machine, scoring, strike animation, public control contract.
- `src/controls/`: keyboard and mouse inputs using the controller.
- `src/communication/`: WebSocket client, validation and event deduplication.
- `src/ui/`, `src/audio/`: English dashboard and synthesized sound.
- `server/`: same-origin WebSocket relay, local production server and software-only CLI simulator.
- `tests/`: repeatable physics, controller and bridge checks.
- `docs/`: integration specification, validation report, screenshots, third-party licenses.

## Motion control

The independent direct USB prototype is implemented: StickS3 BMI270 → MP1/MP2 serial → Python reader → Node WebSocket bridge → browser. Relative aiming and 0.25° trim were verified with live hardware. Revised IMU-only stroke detection and MP2 lock toggle are included. Wireless/ToF remain pending.

**[Complete reproduction guide for teammates](../REPRODUCE.md)** · [Firmware](../firmware/README.md) · [Protocol](docs/INTEGRATION.md) · [Stroke test evidence](docs/PHASE2_STROKE.md)
