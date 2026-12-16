# Module 08 — Motion Pool

**Motion-controlled 3D billiards** · HSBI Sensors & Actuators · Winter semester 2026/27

We built a 3D pool game that maps M5StickS3 movements to aiming and strokes. Players can use a keyboard and mouse for practice or share one controller in a local two-player 8-ball match. USB is the demonstrated desktop setup. Direct Wi-Fi is an alternative input path that still needs a controlled reliability test.

[Start the game](REPRODUCE.md) · [Watch two-player 8-ball](docs/evidence/2026-12-16-cyberpunk-8ball.mp4) · [Gameplay gallery](docs/gameplay.md) · [Measured results](#measured-results) · [Watch the Wi-Fi missed-stroke clip](docs/evidence/2026-12-16-wifi-missed-stroke.mp4) · [Read the evidence notes](docs/live-validation-2026-12-16.md)

**[Watch the 70-second walkthrough](docs/evidence/motion-pool-walkthrough.mp4)** · [Video chapters](docs/gameplay.md#video-chapters)

See the USB frame counter in Safari, why Direct Wi-Fi waits while USB is active, and how two different fouls change the turn.

## How does a player know which ball to hit?

[Watch the Cyberpunk match (19.2 s, silent MP4)](docs/evidence/2026-12-16-cyberpunk-8ball.mp4). Player 2 is on solids. As the aim moves, the game predicts which ball the cue ball will touch first.

| 0:06 · The 8-ball is off limits | 0:08 · The 5-ball is a legal target |
| --- | --- |
| ![Red cross and wrong first contact for ball 8](docs/evidence/first-contact-wrong.jpg) | ![Check mark and legal first contact for ball 5](docs/evidence/first-contact-legal.jpg) |

The prediction changes as the player aims. After shot 19, the game reports **wrong first contact** and gives Player 1 the next shot.

[![The foul notice names the reason and the next player. Open the match video.](docs/evidence/2026-12-16-cyberpunk-8ball.jpg)](docs/evidence/2026-12-16-cyberpunk-8ball.mp4)

[Compare an ordinary turn change with a foul in Safari](docs/gameplay.md). The gallery also shows Classic practice, three camera views and a separate Stroke Lab replay.

## Quick start

Install Node.js 22 LTS, clone or download this repository, then follow the [reproduction guide](REPRODUCE.md). The prebuilt game runs locally in a WebGL 2 browser. On macOS, the included `Open-Motion-Pool.command` opens the game at `http://127.0.0.1:8891/`.

| Control mode | How to use it |
| --- | --- |
| **Keyboard & Mouse** | Drag or use A/D to aim, W/S to set power, and Space to strike. |
| **StickS3 · USB** | Connect the powered StickS3 with a USB data cable, select this mode, and click **Connect USB**. The first valid frames confirm the connection. |
| **StickS3 · Direct Wi-Fi** | Join the StickS3 hotspot from the Mac, select this mode, and click **Connect Wi-Fi**. The page shows the receive count and records the raw frames locally. |

Calibrate aim while holding the StickS3 still. Lock aim before making a stroke. Disconnect the active bridge from its own panel before switching transports. The bridge can stop while the game stays open. Use the same browser and local address to retain a saved personal stroke profile.

In **Two players · 8-ball**, share the controller as turns change. After groups are assigned, the ball rack and aim guide mark which ball can be contacted first. Once your group is cleared, the 8-ball becomes the first-contact target. A foul that changes the active player shows the cause and the next player in a table notice once the balls settle. See the [local house rules](game/docs/PHASE3.md#house-rules).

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

## Measured results

| Check | Result | Evidence |
| --- | --- | --- |
| USB, initial bring-up | 2,374 valid frames at 48.70 Hz, with zero sequence gaps in the measured window | [9 Dec USB bring-up](game/docs/PHASE2_TASK1.md#actual-results) |
| USB compared with Direct Wi-Fi | In separate one-minute windows, 48.00 Hz over USB and 49.99 Hz over Wi-Fi. Maximum host arrival gaps were 31 ms and 151 ms respectively. | [16 Dec comparison and conditions](docs/live-validation-2026-12-16.md#system-measurement) |
| Relative aim | 21 outward-and-return cycles at nominal ±30° and ±60°. The final return residual was +10.85°. | [Angle characterization and uncertainty limits](docs/aim-characterization.md) |
| Historical Stroke Lab replay | Three previously recorded USB examples produced one event each, with 17%, 54% and 85% game power. | [Recorded CSV](game/docs/measurements/stroke_calibration_trace.csv) · [Waveform plot](game/docs/measurements/stroke_calibration_trace.svg) |
| Software verification | 52 automated tests passed and the production build succeeded. | [Regression suite](game/tests/) |

## Observed failure — missed stroke over Direct Wi-Fi

[![The game shows BACKSWING while the shot counter reads 04](docs/evidence/2026-12-16-wifi-missed-stroke.jpg)](docs/evidence/2026-12-16-wifi-missed-stroke.mp4)

[Watch the 2.4-second clip](docs/evidence/2026-12-16-wifi-missed-stroke.mp4). At about 0.73 s the interface shows **BACKSWING**. At about 1.57 s it has returned to **READY**, and the counter remains at **04**. This confirms a missed shot after the pullback was registered. The clip does not identify which detection gate rejected the movement or whether arrival jitter contributed. [Failure record and replay-based improvement](docs/live-validation-2026-12-16.md#observed-failure)

## Scope and contribution

This entry covers my computer-side Motion Pool implementation: the browser game, USB and direct Wi-Fi bridges, angle and stroke diagnostics, two-player feedback, and the evidence linked above. The team’s MiniKit / ESP-NOW / HUB75 path is separate from this build. A second sensor and a physical actuator were not verified in the direct-Mac setup.

**Haocheng Feng** · Computer-side implementation, measurements and portfolio documentation, with AI assistance. [Back to portfolio](../README.md)
