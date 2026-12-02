# Reflection 7 — Motors, motion and connectivity

[Reflection index](README.md) · [Module evidence](../Module07/README.md) · [Portfolio](../README.md)

> **Lab session · Wednesday, 2 December 2026.** I carried out the motor bench and ultrasonic servo tests. I checked the relay with its load disconnected, then handed over the remaining work to Zhenning Yu. [Prompts](TEMPLATE.md)

## Take-away

I could identify position-servo behavior by sending a constant pulse and watching the shaft move to a position and stop. For the stepper, the program counted coil-sequence steps and I checked the actual return using a mark. For the DC motor, reversing the output states changed the direction, and changing PWM changed the observed speed. Each motor required a different check to establish what the command had done.

## What was good?

The stepper's full-step and half-step runs both visually returned to the mark. The half-step run looked smoother. The DC motor's 30% setting produced an audible hum and slow movement. At full duty, the meter showed 0.27 A during unloaded running and 1.01 A during stall. Those two values showed why the running current alone is insufficient for selecting a driver.

## What was difficult?

The stepper first stayed still even though the serial output showed that the program had run. Securing the loose connection restored motion. On the servo, the multimeter displayed 0.00 A while the unloaded servo was stationary at the centre command. The 10 A range limited what I could conclude from that display. The maximum display reading while sweeping was 0.07 A.

## Exploration and show stoppers

My ultrasonic sensor produced timeouts and near-zero readings in the first test. Near 30 cm, subsequent readings crossed the threshold while the book was held in place. The two thresholds reduced switching, and the button gave me a way to override the active position while the object was still close. In the test with the book about 25 cm away, the arm returned to rest when I released the button.

## Interaction with peers and instructors

The instructor directed me to use an ESP32 for the stepper. I handed over the unfinished lock and connectivity work to Zhenning. His published ToF servo test is linked as separate group evidence in the module record.

## How did you verify AI suggestions?

Codex helped prepare and upload the sketches and read the serial logs. I verified the motor directions, stepper travel, servo motion and interlock by watching the hardware. I used the multimeter for the current readings. The step counts and PWM percentages refer to settings in the sketches, and the physical results are described separately.

## Help and extra work

The motor bench used the instructor's assembled GIGA and Mega-F5 setup. The first relay test checked the control input with the 12 V lock disconnected. The powered lock test and connectivity remained open at handover.

## Learning-goal self-assessment

I can explain how to command position, speed and steps, why stall current matters, and how a hysteresis band differs from a button interlock. A further test could measure the delay between releasing the button and seeing the arm return to rest.
