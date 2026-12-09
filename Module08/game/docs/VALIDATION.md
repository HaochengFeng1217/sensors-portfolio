# Validation report — 9 December 2026

Development target: Node.js v22.16.0 on macOS ARM64; actual Chrome browser with WebGL 2. Windows is the installation target but was not reachable during development. No physical StickS3, MiniKit, COM port, HUB75 or Sensor Lab was used in the following game tests.

## Keyboard fine-aim revision (9 December 2026)

The original continuous keyboard rotation rate was 68°/s. A/D now move exactly 0.25° per tap, with an initial 180 ms hold delay and then 8°/s continuous fine adjustment. The displayed angle has two decimal places. Mouse aim, on-screen coarse buttons, W/S power and remote input are unchanged.

Actual Chrome retest: after reset 0.00°, one 60 ms D press produced 0.25°; a further 1 s D hold produced 7.06°. Separate D/D/A taps showed +0.25°, +0.25°, and -0.25° changes. Reset restored 0.00°. No browser errors were captured. The expanded automated suite passed 18/18, including timing and tap parameters. The historical full-game screenshots and observations below precede this small input/UI revision.

## Original full-game automated tests

`npm test` — 17 passed, 0 failed.

- 16 distinct balls, 8 in the centre, non-overlapping rack; reset restores rack.
- Maximum-power shot transfers motion to multiple balls, stops, and never escapes the table in the test.
- Cushion reflects the cue ball velocity.
- Six individual pocket tests verify physical rail gaps and safe cue ball re-spotting.
- Aim prediction uses the combined ball radii and respects the side pocket opening.
- 360-degree aim, lock, pullback and single strike animation.
- Remote connection gating, input validation, duplicate/stale shot IDs and busy-state rejection.
- Connection failure cancels a pending remote strike, but does not interrupt an already moving ball set.
- Telemetry is source-labeled and cleared on disconnect; malformed messages rejected.
- Last object ball leads to FINISHED, and reset restarts.
- Real WebSocket routing from a synthetic controller through the actual protocol and back to a state response.

`npm run build` — succeeded. No external CDN dependencies.

## Actual browser interaction

The game was opened and tested in Chrome, first on the Vite server (8765) and again with the prebuilt production server from a temporary clean directory containing only dist, server and vendor (no node_modules). The production server automatically moved to 8766 because 8765 was occupied. This validated offline distribution and the same-origin game WebSocket relay, not a Windows execution.

| Check | Result |
| --- | --- |
| Green cloth, wooden rails and legs, six pockets, numbered balls, cue and aim line appear | Passed in Chrome |
| Overhead, cue and free view buttons | Passed; smooth animated camera changes observed |
| Keyboard D and W | Passed; D held 0.7 s changed angle to 47.6°, W increased power to 89% and 100% in separate tests |
| Mouse aim drag | Passed; observed aim changed from 0.0° to 41.5° |
| R reset and reset button | Passed; rack and counters restored |
| Space strike; hold Space during first shot | Passed; one shot counted |
| Max-power opening shot, multiball collision, rolling, cushions, potted balls and settling | Passed; two target balls (6 and 15) pocketed, 13 remain, one shot; AIMING restored |
| Cue and aiming guide disappear while balls move; manual strike/power controls disabled | Passed |
| Software-only WebSocket aim | Passed; 35.2°, 78%, 80 mm shown |
| Software-only strike and busy rejection | Passed; first shot counted, second request rejected while moving |
| Scratch and respot | Passed; simulated 35.2°/78% shot pocketed the cue ball; returned to AIMING with all 15 targets remaining |
| Simulator disconnect | Passed; CONTROLLER OFFLINE, diagnostic values N/A; manual mode can be selected |
| Browser console | No errors/warnings captured in the real Chrome checks |

These results are observations of simulated gameplay, not measurements of physical hardware. The same input may produce variations after changing physics constants.

Screenshots captured from the final prebuilt release:

- [01-overhead.jpg](screenshots/01-overhead.jpg)
- [02-cue-view.jpg](screenshots/02-cue-view.jpg)
- [03-free-view.jpg](screenshots/03-free-view.jpg)
- [04-after-break.jpg](screenshots/04-after-break.jpg)
- [05-break-in-motion.jpg](screenshots/05-break-in-motion.jpg) — captured at the transition from strike to motion.
- [06-simulation.jpg](screenshots/06-simulation.jpg)

## Remaining validation

- Target Windows Node version, installation path, batch launcher, PowerShell shortcut and browser performance on the ROG computer.
- Real Sensor Lab / serial bridge inspection and matching the actual packet format.
- StickS3 calibration, true motion recognition, measured throughput and latency, wireless loss recovery and HUB75 return messages.
- More exhaustive edge-of-pocket, unusual-angle and long-session physical stress testing; first version is deliberately planar and simplified.
- Full manual clear of all 15 balls, orbit/pan/zoom edge conditions and subjective sound quality on the target computer. Completion state works in the automated test; sound generation and controls are implemented but not acoustically verified.
- Competitive eight-ball and spin/jump mechanics are intentionally outside the first version.

No existing hardware, firmware, wiring, Sensor Lab files or GitHub repository were altered.
