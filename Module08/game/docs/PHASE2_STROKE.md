# Motion Pool — independent IMU-only stroke recognition

**2026-12-09 · implemented in the wired StickS3 build; initial calibration replay passed.**

The user currently has only the StickS3 and a short USB cable. VL53L0X and ESP-NOW are not attached. This stage therefore detects a deliberate relative stroke gesture and estimates normalized gameplay power from IMU motion; it does not measure actual pullback distance, force, cue-ball speed or impact energy. The displayed cue pullback is explicitly virtual.

## Actual measured calibration trials

The user performed three short rear/forward actions of increasing intensity. The original NDJSON trace is preserved and the relevant 985-frame excerpt and processed signal are available as [CSV](measurements/stroke_calibration_trace.csv) and [SVG](measurements/stroke_calibration_trace.svg). Gravity-compensated forward direction is −X. Filtered with a 25 ms time constant. The recognition algorithm replayed each selected stroke window using the measured orientation and actual timestamps.

| Labeled calibration action | Filtered forward peak (g) | Positive integral (g·s) | Axial energy share | Replay power (%) |
|---|---:|---:|---:|---:|
| Light | 0.3514 | 0.04990 | 85.75% | 27 |
| Medium | 1.7407 | 0.16427 | 83.52% | 68 |
| Strong | 3.4942 | 0.22527 | 64.08% | 99 |

Exactly one event per selected recorded stroke was detected in the offline replay. The strong gesture also included substantial lateral and rotational motion; a small, controlled straight thrust is preferable, and power is capped at 100%. These are gesture features and a software replay, not force-calibrated hardware accuracy or proof of a live game strike.

## Recognition and safety gates

1. Calibrate actual aim and explicitly lock it. The detector waits for at least 0.20 s of relatively quiet movement before becoming READY. Unlocked motion does not produce shots.
2. Estimate linear acceleration by subtracting the quaternion-derived gravity vector. Observe rear motion when measurable; a very slow or very short backswing may not produce a distinct inertial signal. No displacement is integrated long-term.
3. Require at least two consecutive forward samples, minimum positive duration (55 ms), a filtered peak at least 0.16 g, a positive integral at least 0.018 g·s and a signed braking pulse (at least two samples, 35 ms, 0.004 g·s). Require minimum axial energy share 0.52 and complete the sequence within 0.75 s.
4. Estimate normalized power from weighted positive integral (65%) and filtered peak (35%), scaled to the measured calibration anchors and capped. The result is a game difficulty/strength control, not Newtons.
5. Send the event through the existing game protocol with an incrementing shot ID and the frozen locked aim. The detector enters FIRED and cannot generate another event until explicitly reset by a new lock. During strike animation and BALLS_MOVING, all additional gestures are rejected. After the balls stop, normal aiming resumes and the next stroke must be locked again.

## Verification

26 automated tests passed and the production build succeeded. Synthetic tests cover signed forward/braking recognition, rejection of rear-only, isolated peak, lateral and no-braking actions, one event per lock, and blocking during ball movement. The actual recorded calibration trials were independently replayed (table above). The game was also loaded with the live StickS3, recalibrated, and visibly locked in READY. An actual end-to-end physical shot is pending the user's next physical action at the time of this record.

## Short-travel sensitivity revision (12:33 CET)

Raised responsiveness for short USB-tethered strokes: peak threshold 0.12 g, positive integral 0.012 g·s, minimum positive duration 45 ms; still requires two raw forward samples, axial dominance and two braking samples. Power now uses a gently progressive curve with 8% minimum. Offline replay of the same measured calibration traces gives 19%, 62%, 99% (one event each). This is not a new physical test.
MP2 adds a monotonic button counter from either onboard non-power user button. The PC accepts MP1 for backward compatibility; MP2 first frame establishes a baseline and only a single new count toggles lock in calibrated, available hardware mode. Busy or duplicate button events cannot arm a shot. Physical button mapping and revised stroke behavior require live verification.
