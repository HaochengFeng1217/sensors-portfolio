# Module 08 — Motion Pool

**Motion-controlled 3D billiards** · HSBI Sensors & Actuators · Final project · Winter semester 2026/27

Motion Pool maps movements of an M5StickS3 to on-screen aiming and stroke detection. Players can also use a keyboard and mouse for solo practice or local two-player 8-ball. The wired USB prototype has been tested with real sensor data. The project goal is to add wireless cue input and LED-matrix feedback.

[Start the game](#quick-start) · [See the measured results](#measured-results) · [Review project status](#project-status) · [Reproduce the setup](REPRODUCE.md)

[![Cyberpunk table in free view with the two-player scoreboard](game/docs/screenshots/07-cyberpunk-two-player.jpg)](game/docs/PHASE3.md)

*Phase 3 running locally in keyboard and mouse mode. [Classic table preview](game/docs/screenshots/03-free-view.jpg).*

| Software validation | USB telemetry | Recorded stroke replay |
| --- | --- | --- |
| **42/42** automated tests passed | **48.7 Hz** in a measured run with no sequence gaps | **3/3** recorded excerpts each produced one accepted shot event |

## Quick start

Install **Node.js 22 LTS**, download or clone the repository, and open `Module08/game`. The prebuilt game runs in a WebGL 2 browser.

| On Windows | On macOS or Linux |
| --- | --- |
| Double-click `start-motion-pool.cmd`. | Run `bash start-motion-pool.sh`. |

Open the local address printed in the terminal and leave the launcher running. Drag the mouse to aim or use **A/D** to adjust the angle by **0.25°** per tap. Use **W/S** to adjust power, **Space** to shoot, **C** to change camera, and **R** to reset.

Choose **Two players · 8-ball** for a shared-table match. Select **Cyberpunk** to change the theme, or open **Stroke Lab → Recorded StickS3** to inspect saved cue gestures without a device.

**With a StickS3**, connect it over USB and run the matching `start-sticks3` launcher in a second terminal. Select **StickS3 Controller**, hold the device still to calibrate, then aim and lock the direction. The complete setup includes Python, serial-port selection and firmware requirements. [Reproduction guide for Windows and macOS](REPRODUCE.md) · [StickS3 firmware](firmware/README.md)

## System architecture

```mermaid
flowchart TD
    IMU["StickS3 · BMI270"] -->|USB serial| Bridge["Python serial reader · Node.js bridge"]
    Bridge -->|WebSocket telemetry| Signal["Browser · relative aim and stroke detection"]
    Signal --> Game["3D physics, scoring and audio"]
    Manual["Keyboard and mouse"] --> Game
```

The firmware streams three acceleration axes and three gyroscope axes with device timestamps. MP2 adds a button-press counter. In the browser, a stationary calibration estimates gyro bias. Gravity helps correct tilt, and the gyro tracks relative yaw. The BMI270 has no magnetometer, so the heading can drift over time.

The detector uses filtered axial acceleration to estimate gameplay power. Virtual cue pullback and power are derived from motion features. Measuring physical displacement and impact force requires separate instrumentation. [Protocol and game states](game/docs/INTEGRATION.md) · [Aiming method](game/docs/PHASE2_TASK2.md) · [Stroke detector](game/docs/PHASE3.md#power-and-stroke-lab)

## Measured results

The StickS3 traces were collected on **9 December 2026**.

| Check | Result | Evidence |
| --- | --- | --- |
| Continuous USB stream | 2,374 valid frames over 48.732 s at 48.695 Hz, with zero sequence gaps in that window | [USB bring-up record](game/docs/PHASE2_TASK1.md#actual-results) |
| Stationary measurement | 480 valid frames over 9.980 s with a mean acceleration magnitude of 1.00219 g | [CSV](game/docs/measurements/task1_imu_trace.csv) · [Signal plot](game/docs/measurements/task1_imu_trace.svg) |
| Relative aim | Horizontal rotation followed the physical cue in a live check. A/D trim persisted across incoming samples. | [Live aim validation](game/docs/PHASE2_TASK2.md#live-browser-and-user-verification) |

### Stroke Lab replay

Each recorded gesture produced one accepted event with the default V3 profile. The earlier still and rotation trace produced zero accepted events during replay.

| Recorded gesture | Filtered peak (g) | Positive integral (g·s) | Game power |
| --- | ---: | ---: | ---: |
| Light | 0.344 | 0.0470 | **17%** |
| Medium | 1.764 | 0.1666 | **54%** |
| Strong | 3.562 | 0.2301 | **85%** |

![Stroke Lab showing the recorded strong gesture and its accepted event](game/docs/screenshots/08-stroke-lab-replay.jpg)

*Offline replay of the strong USB recording. The orange marker shows when the detector recognized the stroke. The three examples informed tuning. Repeated live trials are needed to measure reliability across players.* [Recorded CSV](game/docs/measurements/stroke_calibration_trace.csv) · [Measurement plot](game/docs/measurements/stroke_calibration_trace.svg) · [Phase 3 validation](game/docs/PHASE3.md)

## Project status

| Work | Status |
| --- | --- |
| 3D game, two-player rules, manual controls and themes | Browser-tested. Production build and 42 automated tests passed on macOS. |
| StickS3 USB telemetry and relative aiming | Verified with real hardware on macOS. |
| V3 stroke detection, personal calibration and MP2 aim lock | Recorded replay and software tests passed. Repeated live shots and physical blue-button behavior still need verification. |
| VL53L0X pullback measurement | Pending sensor mounting, reference calibration and validation. |
| ESP-NOW, MiniKit and HUB75 | Pending integration with Motion Pool and end-to-end testing. |
| Windows launch | Launcher included. Native Windows acceptance is pending. |

The team’s Sensor Lab and ESP-NOW firmware were unavailable during this integration, so the current game uses an independent direct-USB firmware and bridge. [USB bring-up and firmware backup record](game/docs/PHASE2_TASK1.md)

## Documentation

| If you want to… | Start here |
| --- | --- |
| Run a demo or reproduce the setup | [Reproduction guide](REPRODUCE.md) · [Game controls](game/README.md) |
| Review the experiments | [USB telemetry](game/docs/PHASE2_TASK1.md) · [Relative aim](game/docs/PHASE2_TASK2.md) · [Phase 3 results](game/docs/PHASE3.md) |
| Extend or test the project | [Firmware](firmware/README.md) · [WebSocket contract](game/docs/INTEGRATION.md) · [Tests](game/tests/) |

From `Module08/game`, run `npm ci`, `npm test` and `npm run build` to install dependencies, run the regression suite and rebuild the game.

[Back to portfolio](../README.md) · Computer-side implementation and portfolio by **Haocheng Feng**, with AI assistance.
