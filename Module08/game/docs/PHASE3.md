# Motion Pool Phase 3

Phase 3 builds on the published Module08 revision `f28165e`. It combines the local match and rendering improvements with Stroke Lab and the recorded-trace regression suite. The repository includes source, the prebuilt game, the two published measurement files and existing firmware source. The game launcher runs the desktop side only.

## Play a local match

1. Start the server with Node.js 22 LTS. In the game folder, run `bash start-motion-pool.sh` on macOS/Linux or open `start-motion-pool.cmd` on Windows. Keep the terminal open and use its printed address.
2. Select **Two players · 8-ball**, enter both names and take the opening break. Both players use the same keyboard, mouse or connected controller. The game displays the shooting player until the balls settle, then updates the groups, turn and result together.
3. Choose **Cyberpunk** to change the cloth, cabinet, illuminated rails, pockets, floor, cue, aim guide and dashboard. **High fidelity** controls render quality, shadows and short particle effects. The initial setting follows the browser's reduced-motion preference. Theme changes can be made during a shot. The other player can retain the same view or switch among the three cameras.
4. Changing game type starts a fresh rack while the table is idle. Reset starts the selected type again. Theme, sensitivity and an applied personal profile persist in the browser for the same local origin. Reload starts a new rack.

### House rules

| Situation | Outcome |
| --- | --- |
| Opening break | Groups stay open. Any scoring ball retains the turn on a legal break. An 8 pocketed on the break is spotted again. |
| Open table after the break | The first legally pocketed solid or stripe assigns groups. If both groups drop, pocket event order decides. |
| Assigned groups | Hit your own group first. Pocketing your own ball on a legal shot retains the turn. Other pocketed object balls stay down. |
| Scratch, wrong first contact or no object contact | Turn passes. A scratched cue ball is spotted safely in the head area. |
| Eight ball | Your group must already be cleared at the start of the shot. A legally pocketed 8 wins. An early 8, scratch with the 8 or wrong first contact with the 8 loses. |
| Simplifications | Free choice of pocket. The game does not enforce a rail count, called pockets or ball-in-hand. |

## Power and Stroke Lab

The game uses the existing calibrated cue axis (−X), gravity compensation and device timestamps. After locking, a stationary period estimates the local baseline. The detector requires a sustained forward acceleration, sufficient axial motion and signed braking on multiple samples. A second completion path requires rear evidence, a sustained axial forward pulse and a return to rest. Isolated acceleration spikes and rear movement alone are rejected. A higher axial-dominance threshold applies when the mean forward angular rate exceeds 180°/s. A valid gesture fires once per lock. Ball motion prevents rearming.

The power score weights the positive axial acceleration integral at 75% and a scaled forward peak at 25%. A piecewise curve maps three calibration anchors to 18%, 53% and 85%, leaving room above the strong reference. Low/normal/high sensitivity scales that score by 0.91/1/1.09 and scales detection thresholds by 1.18/1/0.82. The output controls game power. StickS3 alone supplies neither a measured pullback distance nor impact force.

**Recorded StickS3** replays the checked-in gravity-compensated forward and lateral channels with the original sensor timestamps. Each example starts with an independent, software-armed detector. The chart shows raw forward acceleration, the current filter and the recognition instant. It stops drawing the filter after firing. The three examples informed tuning and also serve as regression cases. They cannot establish accuracy across players.

| Recorded excerpt | Filtered peak (g) | Positive integral (g·s) | Axial share | Detected events | Default game power |
| --- | ---: | ---: | ---: | ---: | ---: |
| Light, 22.8–24.5 s | 0.344 | 0.0470 | 87.8% | 1 | 17% |
| Medium, 29.5–31.8 s | 1.764 | 0.1666 | 83.6% | 1 | 54% |
| Strong, 34.0–36.0 s | 3.562 | 0.2301 | 64.1% | 1 | 85% |

**Live StickS3** displays the latest calibrated signal. To create a personal profile, select StickS3 control, calibrate aim and keep aim unlocked. Start calibration and hold the cue still for the baseline. Use **Capture stroke** for each of three light, three medium and three strong short actions. Start each trial still, push forward along the cue axis and come to a controlled stop. Keep the USB cable slack. Retry a sample as needed, then apply the profile. The median for each tier reduces the effect of an outlier. Overlapping anchors require another attempt. Calibration diverts live samples from gameplay. A disconnect discards the unfinished session.

## Verification and next physical session

Run `npm ci`, `npm test` and `npm run build` from the game directory. The automated suite covers the original physics and protocol, match resolution, the saved strike examples and the earlier still/rotation trace. That trace produced zero accepted strokes in replay. Synthetic sequences exercise calibration, counter wrap, ignored presses and connection loss.

This build passed 42 Node tests and a Vite production build on macOS. Local browser checks exercised a two-player break, changing theme during a shot, keyboard trim, all three camera choices, recorded examples and sensitivity adjustment. No page errors were observed. Synthetic Node tests exercise MP2-style telemetry, lock/unlock, calibration and disconnect. Native Windows launch and live hardware acceptance remain pending.

With MP2 firmware, both user keys increment one shared counter. Under StickS3 control, inspect **Button presses**, **Blue button** feedback and the lock indicator together. One continuous press should increment once. The first telemetry counter establishes a baseline. A jump covering several missed presses re-synchronizes; it does not arm a shot. An interrupted sensor clock requires recalibration.

Live acceptance remains open. On the next physical session, compare the light, medium and strong powers over repeated short strokes, tally misses and unintended shots during handoffs, verify that pressing the blue key once toggles exactly once, and repeat after USB reconnect. Record fresh observations separately from the historical CSV replay. Keep the cable slack. No device, ToF distance channel or wireless receiver was used to validate this build.

[Recorded strokes](measurements/stroke_calibration_trace.csv) · [Earlier still/rotation trace](measurements/task1_imu_trace.csv)
