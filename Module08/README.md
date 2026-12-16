# Motion Pool

**HSBI Sensors & Actuators**　 /　 Module 08　 /　 Winter semester 2026/27

## [📊 Final Project Slides (PPTX)](https://github.com/HaochengFeng1217/sensors-portfolio/raw/refs/heads/main/Module08/docs/MotionPool_HSBI_Module08.pptx)

**[Download the Motion Pool presentation](https://github.com/HaochengFeng1217/sensors-portfolio/raw/refs/heads/main/Module08/docs/MotionPool_HSBI_Module08.pptx)** · 5 slides with English speaker notes

[![Five slides covering Felix’s story, system architecture, aim measurements, a missed stroke and the revised detector](docs/evidence/slides-preview.jpg)](https://github.com/HaochengFeng1217/sensors-portfolio/raw/refs/heads/main/Module08/docs/MotionPool_HSBI_Module08.pptx)

Aim with an M5StickS3, lock the angle, then pull back and push forward to take a shot. Practice on your own or pass the controller to a friend for a local game of 8-ball.

[![Watch the full walkthrough. This preview shows a keyboard break in Safari with the Cyberpunk theme.](docs/evidence/break-preview.gif)](docs/evidence/motion-pool-walkthrough.mp4)

**[▶ Watch the walkthrough · 1:10](docs/evidence/motion-pool-walkthrough.mp4)**　 ·　 [Run locally](#quick-start)　 ·　 [Measurements](#measured-results)　 ·　 [Wi-Fi failure](#missed-stroke-over-wi-fi)

The preview shows a keyboard break in Safari. The [captioned video](docs/gameplay.md#video-chapters) also shows live USB input, the Wi-Fi waiting state and a separate player recording.

## One table, two ways to play

| Classic · Solo practice | Cyberpunk · Local 8-ball |
| --- | --- |
| [![Classic table viewed from behind the cue](docs/evidence/safari-classic-cue.jpg)](docs/gameplay.md#classic-single-player-practice) | [![Cyberpunk table and two-player scoreboard](docs/evidence/safari-cyberpunk-break.jpg)](docs/gameplay.md#cyberpunk-two-player-match) |
| Line up a shot in cue view, then switch to overhead to see where the balls stop. | Share one controller. The scoreboard tracks each player’s group, shots and fouls. |

Both themes work in either mode. [Browse the Safari gallery](docs/gameplay.md) · [Read the house rules](game/docs/PHASE3.md#house-rules)

### Which ball can Player 2 hit first?

In the [original 19-second recording](docs/evidence/2026-12-16-cyberpunk-8ball.mp4), Player 2 still has solids on the table. The aim guide updates its prediction as the player turns.

| 0:06 · Wrong target | 0:08 · Legal target |
| --- | --- |
| ![Red cross beside ball 8](docs/evidence/first-contact-wrong.jpg) | ![Check mark beside ball 5](docs/evidence/first-contact-legal.jpg) |
| The 8-ball must wait until all solids are gone. | The 5-ball belongs to Player 2’s group. |

After shot 19, the game reports **wrong first contact** and gives Player 1 the next shot. The earlier predictions alone cannot establish which ball was struck. [See the foul notice](docs/evidence/2026-12-16-cyberpunk-8ball.jpg) · [Compare three turn changes](docs/gameplay.md#what-changes-after-a-shot)

## Quick start

Install Node.js 22 LTS and download the repository. On macOS, double-click [Open-Motion-Pool.command](Open-Motion-Pool.command) to open the game at `http://127.0.0.1:8891/`. The prebuilt game requires WebGL 2. [Full setup guide](REPRODUCE.md)

| Control mode | How to play |
| --- | --- |
| **Keyboard & Mouse** | Drag or use **A/D** to aim, **W/S** to set power and **Space** to shoot. |
| **StickS3 · USB** | Plug in a USB data cable, choose USB and click **Connect USB**. Check that the frame count rises. |
| **StickS3 · Direct Wi-Fi** | Join **MotionPool-S3** on the Mac, choose Direct Wi-Fi and click **Connect Wi-Fi**. The game logs frames locally. |

Hold the StickS3 still to calibrate, then lock aim before shooting. Use the same browser and address to keep your personal power profile. To switch between USB and Wi-Fi, disconnect the active bridge from its own panel first.

## Measured results

### How regularly did frames arrive?

On 16 December, Direct Wi-Fi delivered slightly more frames per second, but its longest gap reached **151 ms**. USB stayed at or below **31 ms** in its sample.

| Mac receive timing | USB | Direct Wi-Fi |
| --- | ---: | ---: |
| Valid frames | 2,880 | 3,000 |
| Receive rate | 48.00 Hz | 49.99 Hz |
| 95th percentile gap | 30 ms | 35 ms |
| Longest gap | 31 ms | 151 ms |
| Gaps over 100 ms | 0 | 9 |
| Missing sequence numbers | 0 | 0 |

Each column covers one minute from a different session. The movements were uncontrolled. These gaps describe frame arrivals at the Mac. Gesture-to-screen latency remains unmeasured.

[Measurement conditions](docs/live-validation-2026-12-16.md#system-measurement) · [Timing CSV](docs/evidence/2026-12-16-transport-timing.csv) · [Earlier USB test · 2,374 frames at 48.70 Hz with no sequence gaps](game/docs/PHASE2_TASK1.md#actual-results)

### How repeatable was aiming?

We replayed **21 recorded USB movements** through the aiming algorithm. For a nominal 30° turn to the right, the mean reading was **26.77°** with a sample standard deviation of **2.13°** across five attempts. The final return to center read +10.85°. Manual alignment and tilt may have contributed.

The analysis retains one unconfirmed extra left turn and several approximate endpoints. Practical angular resolution and combined uncertainty remain open. [All four angles, raw samples and limitations](docs/aim-characterization.md)

## Missed stroke over Wi-Fi

[![Watch the missed stroke. The display reads BACKSWING and the shot count is 04.](docs/evidence/2026-12-16-wifi-missed-stroke.jpg)](docs/evidence/2026-12-16-wifi-missed-stroke.mp4)

**[▶ Watch the failure · 2.4 s](docs/evidence/2026-12-16-wifi-missed-stroke.mp4)**

At 0.73 s the game shows **BACKSWING**. By 1.57 s it returns to **READY** with the angle locked and the count still at **04**. We could not match this stroke to raw frames, so the cause remains unknown.

A **different recorded attempt** produced one shot at 46% power when replayed with the revised detector. Live Wi-Fi detection remains inconsistent. [Failure analysis and replay comparison](docs/live-validation-2026-12-16.md#observed-failure)

## System architecture

```mermaid
flowchart TD
    Stick["StickS3 · BMI270"] -->|USB serial| USB["USB bridge"]
    Stick -->|Direct Wi-Fi / TCP| WiFi["Wi-Fi bridge"]
    USB -->|Local WebSocket| Game["Browser · relative aim, stroke detection and physics"]
    WiFi -->|Local WebSocket| Game
    Manual["Keyboard and mouse"] --> Game
```

The device streams three acceleration axes, three angular-rate axes, a sensor timestamp, and a button counter. A stationary calibration estimates gyro bias. Gravity helps correct tilt, and the gyro tracks relative yaw. Heading can drift over time. Axial acceleration and its integral determine the game power. The reported pullback and power are virtual values. This implementation uses neither measured cue travel nor measured impact force.

The web page uses separate local controls for USB and Direct Wi-Fi. Only one bridge can own the controller connection at a time. When the input disappears, the game clears stale telemetry and unlocks aim. A shot already in motion continues under the local physics simulation. [Firmware and MP2 format](firmware/README.md) · [WebSocket contract](game/docs/INTEGRATION.md)

<details>
<summary><strong>Historical Stroke Lab replay and software tests</strong></summary>

Three USB samples from 9 December each produced one event at 17%, 54% and 85% game power respectively. These examples do not establish a detection rate. [Recorded CSV](game/docs/measurements/stroke_calibration_trace.csv) · [Waveform plot](game/docs/measurements/stroke_calibration_trace.svg)

The published build passed 52 automated tests and the production build succeeded. [Regression suite](game/tests/)

</details>

## Scope and contribution

I built the browser game, the USB and Direct Wi-Fi bridges, and the tools for analyzing aim and strokes. I also implemented two-player feedback and documented the measurements. The team’s MiniKit / ESP-NOW / HUB75 path is separate from this build. A second sensor and a physical actuator were not verified in the direct-Mac setup.

**Haocheng Feng** · Computer-side implementation, measurements and portfolio documentation, with AI assistance. [Back to portfolio](../README.md)
