# Motion Pool — USB relative aim characterization

16 December 2026 · HSBI Sensors & Actuators · Module 08

## Setup and method

We connected an M5StickS3 to a Mac over USB and used paper reference lines at nominal 0°, ±30° and ±60°. We started at the zero line, rotated left or right to the target line, and returned to zero after each attempt. We kept the same initial zero throughout the series. Left is negative and right is positive.

We selected 21 outward-and-return cycles from the real MP2 capture `sticks3-usb-2026-12-16T11-24-00-819Z.ndjson`. We replayed the recorded six-axis samples through the RelativeImuAim implementation at revision `057dcf4`, using a stationary initialization starting at frame 1500 and a zero-degree origin. These are replayed relative angles from live hardware samples. [Download the sample window used in this replay](evidence/2026-12-16-usb-aim-segment.csv.gz).

We manually selected 24 consecutive samples (about half a second) near each outward endpoint and each return. We averaged the signed relative angle in each window. A window is marked still when the raw gyro magnitude stays at or below 3°/s and the replayed angle spans at most 0.30°. Other windows are marked approximate, including short endpoints and reversals. Error equals the endpoint reading minus the nominal reference. Return values use the same initial zero.

## Group results

| Nominal reference | Cycles | Mean endpoint (°) | Mean signed error (°) | Sample SD (°) | Mean return (°) | Still endpoint windows |
|---|---:|---:|---:|---:|---:|---:|
| Left 30° | 6 | -29.83 | 0.17 | 4.57 | -3.28 | 3/6 |
| Right 30° | 5 | 26.77 | -3.23 | 2.13 | -0.04 | 1/5 |
| Left 60° | 5 | -62.59 | -2.59 | 4.43 | 1.88 | 0/5 |
| Right 60° | 5 | 59.12 | -0.88 | 1.74 | 3.09 | 3/5 |

The left 30° block contains six outward-and-return cycles in the trace. Five were reported during collection, and the extra cycle has no confirmed label. The table retains all six as observed cycles. These statistics describe the recorded run and include approximate windows.

## Individual cycles

| Group | Cycle | Endpoint frames | Endpoint (°) | Error (°) | Return frames | Return (°) | Endpoint / return |
|---|---:|---|---:|---:|---|---:|---|
| Left 30° | 1 | 2392–2415 | -30.78 | -0.78 | 2536–2559 | -0.56 | Still / Approx. |
| Left 30° | 2 | 2704–2727 | -22.30 | 7.70 | 2824–2847 | -3.29 | Still / Still |
| Left 30° | 3 | 2968–2991 | -27.37 | 2.63 | 3088–3111 | -3.07 | Approx. / Still |
| Left 30° | 4 | 3232–3255 | -31.32 | -1.32 | 3328–3351 | -4.03 | Approx. / Approx. |
| Left 30° | 5 | 3448–3471 | -31.39 | -1.39 | 3568–3591 | -3.63 | Still / Approx. |
| Left 30° | 6 | 3712–3735 | -35.83 | -5.83 | 3856–3879 | -5.12 | Approx. / Still |
| Right 30° | 1 | 7216–7239 | 26.16 | -3.84 | 7288–7311 | -1.69 | Approx. / Approx. |
| Right 30° | 2 | 7408–7431 | 28.85 | -1.15 | 7480–7503 | -0.70 | Approx. / Approx. |
| Right 30° | 3 | 7624–7647 | 29.19 | -0.81 | 7696–7719 | -0.64 | Approx. / Approx. |
| Right 30° | 4 | 7792–7815 | 25.04 | -4.96 | 7864–7887 | 0.04 | Approx. / Approx. |
| Right 30° | 5 | 7960–7983 | 24.63 | -5.37 | 8080–8103 | 2.79 | Still / Still |
| Left 60° | 1 | 10264–10287 | -66.57 | -6.57 | 10408–10431 | -1.95 | Approx. / Approx. |
| Left 60° | 2 | 10576–10599 | -66.01 | -6.01 | 10744–10767 | -0.08 | Approx. / Approx. |
| Left 60° | 3 | 10864–10887 | -57.17 | 2.83 | 10936–10959 | 4.20 | Approx. / Approx. |
| Left 60° | 4 | 11056–11079 | -58.46 | 1.54 | 11104–11127 | -1.74 | Approx. / Approx. |
| Left 60° | 5 | 11200–11223 | -64.74 | -4.74 | 11344–11367 | 8.99 | Approx. / Still |
| Right 60° | 1 | 13600–13623 | 59.82 | -0.18 | 13720–13743 | 0.99 | Still / Approx. |
| Right 60° | 2 | 13840–13863 | 56.62 | -3.38 | 13960–13983 | -1.02 | Still / Approx. |
| Right 60° | 3 | 14056–14079 | 58.23 | -1.77 | 14176–14199 | 2.52 | Approx. / Approx. |
| Right 60° | 4 | 14272–14295 | 61.15 | 1.15 | 14368–14391 | 2.11 | Still / Approx. |
| Right 60° | 5 | 14440–14463 | 59.80 | -0.20 | 14608–14631 | 10.85 | Approx. / Still |

## Resolution, uncertainty and interpretation

The game displays angles in steps of 0.01°. Effective angular resolution was not measured. The sample standard deviation describes the spread of the measured endpoints in each block. It includes the combined effects of positioning, the estimator and any drift during that block.

The paper reference construction and smallest scale division were not recorded. Hand alignment and control of the plane of rotation also contribute to uncertainty. A numerical reference uncertainty, a combined uncertainty and a calibrated accuracy specification require that information and longer stable endpoints. The signed errors are therefore relative to nominal paper angles.

We observed a return of about +10.85° after the final right turn. The capture cannot distinguish initial-zero drift, cross-axis motion and physical misalignment at the return. Report this value as a return-to-reference residual.
