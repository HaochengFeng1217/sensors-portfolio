# Module 08 — Final Project: Motion Pool

**Haocheng Feng · HSBI Sensors & Actuators · Work in progress**

Motion Pool is a 3D billiards game with solo practice and local two-player 8-ball designed for a wireless motion-controlled cue. The computer-side game was developed with AI assistance and tested locally in Chrome before hardware integration.

![Motion Pool free observation view](game/docs/screenshots/03-free-view.jpg)

## Reproduce on your computer

**[Step-by-step installation and hardware guide (Windows/macOS)](REPRODUCE.md)**

## Local two-player and Stroke Lab

Start the prebuilt game, choose **Two players · 8-ball**, then choose **Cyberpunk** under Visual theme. Both players share the controls. Open **Stroke Lab** to replay the three recorded USB strokes or configure a personal profile when a StickS3 is available.

[Phase 3 rules, power calibration and validation](game/docs/PHASE3.md)

## Computer-side prototype

- A 9 ft pool table, sixteen numbered balls, six pockets, a 3D cue, three camera views and a shared planar physics engine.
- Keyboard and mouse play without hardware, plus a local WebSocket controller and a separately labeled software simulator.
- Keyboard fine aim: 0.25° per tap; 8°/s continuous after a 180 ms hold.
- The Phase 2 baseline passed 28 automated tests, including collision, pockets, reset, duplicate shot rejection and fine-aim timing. Actual Chrome tests include breaking, scoring, mouse and keyboard input, cue-ball re-spotting and software WebSocket control.

[Game source and launch instructions](game/README.md) · [Controller contract](game/docs/INTEGRATION.md) · [Validation report](game/docs/VALIDATION.md)

## Hardware integration status — independent Stage 2

The teammate's original Windows Sensor Lab/ESP-NOW program was unavailable; an independent StickS3 USB telemetry firmware and PC bridge were developed. Real six-axis BMI270 samples and timestamps reached the game at approximately 48 Hz, with zero sequence gaps in the documented initial measured window. The original device was backed up before flashing. Relative aiming and persistent 0.25° A/D correction were verified live. An IMU-only short-stroke detector was calibrated with three recorded motions and is being validated in the running game. VL53L0X and wireless/HUB75 integration are still pending; no claim is made about actual distance, force, ESP-NOW frequency or physical radio performance.

[Independent firmware and MP1/MP2 protocol](firmware/README.md) · [Task 1 measured USB bring-up](game/docs/PHASE2_TASK1.md) · [Task 2 aim](game/docs/PHASE2_TASK2.md) · [IMU stroke calibration](game/docs/PHASE2_STROKE.md)
