# Module 7 — Motors, Motion & Connectivity

[Portfolio](../README.md) · [Reflection 7](../Reflections/ref07.md) · [Course workbook][course]

**Lab session · Wednesday, 2 December 2026.** Haocheng Feng carried out the motor bench tests, built and tested the ultrasonic servo control, and checked the relay input before handing over the remaining work to Zhenning Yu.

## At a glance

| Task | Recorded work |
| --- | --- |
| 1 · Motor bench | SG90 position test and supply-current readings, 28BYJ-48 full-step and half-step comparison, DC motor direction, PWM and current. |
| 2 · Sensor in the loop | RCWL-1601 distance sensing, 30/35 cm hysteresis, SG90 response and a hold-to-enable button interlock. |
| 3 · Drawer lock | Unloaded relay control check. Lock actuation, current, temperature and cooldown testing handed over. |
| 4 · Connectivity | Handed over. No network test is included in this lab record. |

## Task 1 — Motor bench

### SG90 position servo

An Arduino GIGA R1 WiFi ran the test through the Mega-F5 shield's `SER.1` header. The signal used D2, and the servo shared the shield's 5 V and ground. The [test sketch](task1-motors/servo-test/servo-test.ino) generated pulses in software after the Servo library failed to compile under the selected Zephyr board package.

| Test | Result |
| --- | --- |
| Sweep (`s`) | The output shaft moved counterclockwise, clockwise, then counterclockwise. |
| Fixed pulses (`0`, `1`, `2`) | Under the 1000, 1500 and 2000 µs commands, the shaft moved to a position and stopped. This identified position-servo behavior. Shaft angles were not measured. |
| Unloaded sweep current | **0.07 A**, the highest value visible on the multimeter. |
| Unloaded, stationary at the centre command | The meter displayed **0.00 A**. The resolution of the 10 A range limits this reading. |

The meter was in series with the servo's 5 V lead on its 10 A DC range. A separate centre-command reading of 0.09 A could not be tied to the moving or settled part of the test. Servo stall current was not recorded.

### 28BYJ-48 stepper and ULN2003 driver

The 5 V stepper plugged into the ULN2003 driver. The [test sketch](task1-motors/stepper-test/stepper-test.ino) used ESP32 GPIO25, 26, 27 and 33 for IN1–IN4. The reported setup used the USB-powered ESP32's VIN pin for the driver's supply and a common ground. The loaded supply voltage was not measured.

The first short run produced no movement. After securing a loose connection, `j` sent 128 full-step commands and the output shaft moved smoothly through a short arc.

| Mode | Commanded steps | Shaft observation |
| --- | ---: | --- |
| Full step (`f`) | 2048 | Counterclockwise, visually returned to the starting mark. |
| Half step (`h`) | 4096 | Counterclockwise, visually returned to the starting mark, with smoother motion than full step. |

The step counts are nominal commands. The starting mark was a visual check, and there is no measured angular error or holding-temperature result.

### Brushed DC motor and Mega-F5 outputs

A two-wire motor with a worm shaft used the first motor output pair on the Mega-F5 shield. Its exact part number was not verified. Looking from the exposed worm-shaft end, the observed directions were:

| Serial command | D16 | D17 | Observed shaft direction |
| --- | --- | --- | --- |
| `a` | High | Low | Counterclockwise |
| `b` | Low | High | Clockwise |
| Idle after each pulse | Low | Low | No drive commanded |
| High/high combination | High | High | Not tested |

The [DC motor sketch](task1-motors/dc-motor-test/dc-motor-test.ino) also applied software PWM to D16 while D17 stayed low. At **30%** duty (`3`), the motor turned most slowly and made an audible hum. At **100%** (`9`), it turned fastest. The sketch includes a **60%** command (`6`), but there is no separate observation or measured RPM for that setting.

At 100% duty, the multimeter showed a stable **0.27 A** during unloaded running. The display showed **1.01 A** during the stall test. Dividing the two displayed values gives approximately **3.7×**. The short stall reading exceeds the Mega-F5's documented 0.60 A output rating and does not establish a safe operating limit. It was not repeated for this record. [Mega-F5 specifications][shield]

## Task 2 — Sensor in the loop

An ESP32 read the RCWL-1601 ultrasonic sensor at 3.3 V (Trig GPIO18, Echo GPIO19). The SG90 used GPIO21 and a separate 5 V supply with common ground. The active-low button connected GPIO23 to ground and used the internal pull-up.

The first ranging test intermittently printed echo timeouts and readings near zero. With a book held near 30 cm, 12 consecutive displayed estimates ranged from **29.4 to 32.3 cm**, crossing the 30 cm threshold. The [threshold comparison sketch](task2-distance-control/threshold-comparison/threshold-comparison.ino) applied both rules to the same samples. It activated at **≤30 cm**, reset at **≥35 cm**, and retained the previous state in between.

| Serial distance sample | Single 30 cm threshold | 30/35 cm hysteresis |
| --- | --- | --- |
| 29.94 cm | ON | ON |
| 34.90 cm | OFF | ON |
| 36.63 cm | OFF | OFF |

In the servo test, Haocheng observed the arm stay in its active position within the 31–34 cm band and return to rest after the book moved beyond 35 cm. In the separate interlock test, releasing the button returned the arm to rest with the book still at approximately 25 cm. [Interlock sketch](task2-distance-control/servo-interlock/servo-interlock.ino)

The serial labels indicate the commanded state. The motion and return to rest are direct observations. End-to-end response latency was not measured. The sketch commands rest on button release and after three consecutive invalid echoes while active. The invalid-echo behavior was implemented, with no isolated test of its physical response in the final run.

**Teammate evidence.** [Zhenning Yu's separate Module 7 experiment][partner] uses a VL53L0X ToF sensor and a press-to-override button. Its [threshold comparison][partner-threshold] and [interlock trace][partner-interlock] document that setup. Haocheng's ultrasonic setup instead uses the button as a hold-to-enable input.

## Task 3 — Drawer lock handover

Haocheng checked the marked 5 V relay control side with the lock and its 12 V adapter disconnected. The floating signal terminal measured **3.33 V** relative to the control-side ground. On the [relay-only sketch](task3-relay-check/relay-test/relay-test.ino), Haocheng reported the click for the HIGH command (`h`). No separate LOW-command result was recorded. The next work handed to Zhenning is the powered lock test, operation and holding current, temperature over time and the bounded pulse/cooldown check. This record includes no lock-motion or thermal results.

## Evidence and coverage

- Motor observations, current readings and position checks support learning goals 2–5. The ultrasonic hysteresis and push-button interlock support learning goal 6.
- **Task 1 — SG90 motor bench.** [Clip 1](task1-motors/sg90-bench-clip-1.mp4) and [Clip 2](task1-motors/sg90-bench-clip-2.mp4) show the SG90 and Mega-F5 setup used for the motion tests.
- **Task 2 — Distance-controlled servo.** [Ultrasonic servo demonstration](task2-distance-control/ultrasonic-servo-demonstration.mp4) shows the tabletop sensor and servo test.
- Codex assisted with firmware, serial-log checks and documentation. Observed shaft movement and meter readings came from the bench.

[Reflection 7](../Reflections/ref07.md)

[course]: https://github.com/iotempire/iotempire-teaching/blob/main/full-classes/hsbi-sensors-actuators-10d/modules/07-motors-and-motion-actuators.md
[shield]: https://apps.fischer.de/ecom/fischertechnik/ePaper/fischertechnik_Education_EN-2023/epaper/ausgabe.pdf#page=27
[partner]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/48695f05f5207673e02478e09bc8a6f75af3ced1/Module07/README.md
[partner-threshold]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/48695f05f5207673e02478e09bc8a6f75af3ced1/Module07/pictures/task2-threshold-comparison.png
[partner-interlock]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/48695f05f5207673e02478e09bc8a6f75af3ced1/Module07/pictures/task2-interlock.png
