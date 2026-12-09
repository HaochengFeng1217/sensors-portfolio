# Motion Pool — Phase 2, Task 2 relative aim

**2026-12-09 · Live wired sensor aiming verified; user confirmed correct following direction.**

## Algorithm and design decisions

- Calibrate while still for 1.6 s; estimate three-axis gyroscope bias and gravity vector, reject motion or excessive variance. Neutral physical orientation maps to the current game aim. Recalibrate on demand or after a disconnect/device clock discontinuity.
- Integrate a normalized body-to-world quaternion with actual source timestamp differences. Correct pitch and roll through accelerometer gravity only during plausible gravity measurements. Project the configured cue-forward axis (−X) onto the horizontal plane; if near vertical, hold aim rather than interpret tilt as yaw. The measured clockwise turn gives negative GZ, so the game uses the opposite signed relative heading.
- Low-pass relative angle with 55 ms time constant and apply a 0.65 deg/s gyro dead zone after bias correction. These are initial engineering settings, not a guarantee of absolute heading accuracy. BMI270 has no magnetometer; long-term yaw drift remains possible.
- A/D uses the existing 0.25° tap / 8°/s hold after 180 ms. Hardware trim is accumulated independently of the raw IMU angle, so subsequent samples do not discard manual adjustments. Locking aim freezes the gameplay angle. The physical engine is unchanged.

## Measured trace replay (not a second physical experiment)

The Task 1 actual 10 s still window plus rotation trace was replayed through the aim estimator. It calibrated to gyro bias X −0.19093, Y +0.31690, Z −0.37012 deg/s. Over the 403 post-calibration samples within that still window the computed angle range was about 0.000012° (primarily a consequence of bias correction and dead zone; not sensor accuracy). First clockwise turn estimate 94.81°; at the end of the physical return sequence, estimated residual 0.34°. No reference turntable was used, so this is not a calibrated absolute accuracy test.

## Live browser and user verification

Real StickS3 USB data streamed into the game. The Calibrate aim button transitioned to Relative aim active, angle 0.00°. During physical action the game updated its angle; the user confirmed following was correct. Live keyboard test showed D set an independent trim to +0.25° and a later telemetry frame still showed that exact offset (game angle 1.15°, motion angle 0.90°). A reset the trim to 0.00° with no strike generated. A complex manual movement sequence was also observed, but without a calibrated angle reference its accumulated residual is not an accuracy measurement.

24 automated tests passed (including original physics/manual tests, synthetic relative yaw/tilt/trim/timing tests, and transport/parser tests); production build succeeded. The device's own USB firmware did not need to be reflashed for the aiming stage. The user requested proceeding to a StickS3-only stroke detector; this is an independent IMU gesture estimate, not ToF-measured distance or true force.
