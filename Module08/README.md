# Module 08 — Final Project: Motion Pool

**Haocheng Feng · HSBI Sensors & Actuators · Work in progress**

Motion Pool is a standalone 3D single-player billiards practice game designed for a wireless motion-controlled cue. The computer-side game was developed with AI assistance and tested locally in Chrome before hardware integration.

![Motion Pool free observation view](game/docs/screenshots/03-free-view.jpg)

## Computer-side prototype

- A 9 ft pool table, sixteen numbered balls, six pockets, a 3D cue, three camera views and a shared planar physics engine.
- Keyboard and mouse play without hardware, plus a local WebSocket controller and a separately labeled software simulator.
- Keyboard fine aim: 0.25° per tap; 8°/s continuous after a 180 ms hold.
- 18 automated tests passed, including collision, pockets, reset, duplicate shot rejection and fine-aim timing. Actual Chrome tests include breaking, scoring, mouse and keyboard input, cue-ball re-spotting and software WebSocket control.

[Game source and launch instructions](game/README.md) · [Controller contract](game/docs/INTEGRATION.md) · [Validation report](game/docs/VALIDATION.md)

## Hardware integration status

The team reports an existing StickS3 BMI270 + VL53L0X / ESP-NOW / ESP32 MiniKit / Sensor Lab pipeline at approximately 50 Hz. This game update did not reproduce those physical measurements or inspect the Windows serial bridge. The real sensor-to-game adapter, calibration, HID/serial ownership and HUB75 state feedback remain to be verified. Existing firmware and lab records were not modified.

The screenshots and automated tests are software evidence; they are not confirmation of real motion-controller performance. Windows deployment is the next target-machine check.
