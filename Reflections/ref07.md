# Reflection 7 — Motors, motion and connectivity

[Reflection index](README.md) · [Module evidence](../Module07/README.md) · [Portfolio](../README.md)

> **Lab session · Wednesday, 2 December 2026.** I carried out the motor bench and ultrasonic servo tests. I checked the relay with its load disconnected, then handed over the remaining work to Zhenning Yu. [Prompts](TEMPLATE.md) · [Group report][partner-report]

## Take-away

I could identify position-servo behavior by sending a constant pulse and watching the shaft move to a position and stop. For the stepper, the program counted coil-sequence steps and I checked the actual return using a mark. For the DC motor, reversing the output states changed the direction, and changing PWM changed the observed speed. Each motor required a different check to establish what the command had done.

Reading Zhenning's completed experiments after the lab also helped me understand binary actuation and connectivity. A solenoid lock has an energized and a de-energized state, and the control logic must limit how long the coil is powered. The wireless experiment extended the sensor chain from the ESP32 to a phone browser. It showed why the displayed value also needs an indication of its availability.

## What was good?

The stepper's full-step and half-step runs both visually returned to the mark. The half-step run looked smoother. The DC motor's 30% setting produced an audible hum and slow movement. At full duty, the meter showed 0.27 A during unloaded running and 1.01 A during stall. Those two values showed why the running current alone is insufficient for selecting a driver.

Zhenning reported clear latch movement with a separate 12 V supply and approximately 0.37 A displayed during activation. His firmware specified a 500 ms pulse followed by a 5 s cooldown and ignored additional presses while busy. I can see how a timer and a state machine make a simple on/off actuator easier to control and test. [Lock demonstration][lock-video] · [Current measurement][lock-current] · [Controller firmware][lock-code]

## What was difficult?

The stepper first stayed still even though the serial output showed that the program had run. Securing the loose connection restored motion. On the servo, the multimeter displayed 0.00 A while the unloaded servo was stationary at the centre command. The 10 A range limited what I could conclude from that display. The maximum display reading while sweeping was 0.07 A.

Zhenning's lock test also illustrates the value of observing the hardware. He corrected a misplaced button wire, and he reported a brief temperature-sensor disconnection message after a relay switching event. His Wi-Fi test on the original ESP32 repeatedly reported a brownout. Changing to an MH-ET LIVE ESP32 MiniKit allowed the web server to work. The underlying causes of the temperature-sensor interruption and the brownout were not isolated in his experiments. [Lock report][lock-report] · [Connectivity report][wifi-report]

## Exploration and show stoppers

My ultrasonic sensor produced timeouts and near-zero readings in the first test. Near 30 cm, subsequent readings crossed the threshold while the book was held in place. The two thresholds reduced switching, and the button gave me a way to override the active position while the object was still close. In the test with the book about 25 cm away, the arm returned to rest when I released the button.

Zhenning's separate VL53L0X ToF experiment used the same 30/35 cm hysteresis band with commanded servo positions of 60° and 120°. At around 31.7 cm, the previous state determined the commanded position. His button was a press-to-override interlock. I used a hold-to-enable button. The comparison helped me understand how the same thresholds can be combined with different interlock semantics. [ToF comparison][tof-comparison] · [Interlock test][tof-interlock]

The lock's housing temperatures in his one-pulse experiment were 29.31 °C before activation, then 29.12 °C, 29.00 °C and 28.81 °C at 30, 60 and 120 seconds. The calculated net change was −0.50 °C. The workbook asks for a heating curve during energization. His temperature trace covers the period following one short pulse, which leaves the allowable repeated or continuous duty cycle undetermined. I would need temperature data under defined operating conditions before drawing a thermal-limit conclusion. [Temperature trace][lock-thermal] · [Course task][course-lock]

For connectivity, his ESP32 hosted a local Wi-Fi access point and served JSON measurements to the phone through `/data`. The browser displayed 27.62 °C during normal operation. When the sensor was unavailable, the page reported that condition while remaining connected. After the phone lost Wi-Fi, it showed that there was no current reading. Reconnection restored the display, and the reported sample number advanced from 33 to 90. This distinction matters because a connected interface can still have missing sensor data, and a cached value can be mistaken for a live measurement. [Sensor unavailable][wifi-sensor] · [Connection lost][wifi-lost] · [Reconnected][wifi-restored]

## Interaction with peers and instructors

The instructor directed me to use an ESP32 for the stepper. I handed over the unfinished lock and connectivity work to Zhenning. His subsequent report and firmware cover the powered lock, temperature observation and wireless monitoring. From his documentation, I reviewed the separate ToF implementation and the tasks I handed over. [Zhenning's reflection][partner-reflection]

## How did you verify AI suggestions?

Codex helped prepare and upload the sketches and read the serial logs. I verified the motor directions, stepper travel, servo motion and interlock by watching the hardware. I used the multimeter for the current readings. The step counts and PWM percentages refer to settings in the sketches, and the physical results are described separately. For this follow-up reflection, Codex helped cross-check the programmed controller timings, interlock behavior and web-page error states against Zhenning's published code. His report and its linked evidence provide the current, temperature and recovery observations.

## Help and extra work

The motor bench used the instructor's assembled GIGA and Mega-F5 setup. The first relay test checked the control input with the 12 V lock disconnected. Zhenning subsequently documented the powered lock and wireless web-server tests. His recordings and code extend our group evidence. [Lock firmware][lock-code] · [Web-server firmware][wifi-code]

## Learning-goal self-assessment

I can explain how to command position, speed and steps, why stall current matters, and how a hysteresis band differs from a button interlock. By reviewing his work, I can also explain why a solenoid needs a bounded activation, why a single temperature trace cannot establish thermal limits, and how local Wi-Fi can carry a measured value to a phone without the campus network. For the final project, I would keep actuator limits in the controller, distinguish sensor failure from link loss, and record the delay from a sensor event to an observable response.

[partner-report]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/README.md
[partner-reflection]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Reflections/ref07.md
[tof-comparison]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/pictures/task2-threshold-comparison.png
[tof-interlock]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/pictures/task2-interlock.png
[lock-video]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/pictures/task3-lock-demo.mp4
[lock-current]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/pictures/task3-current-measurement.mp4
[lock-code]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/codes/Task3/src/main.cpp
[lock-report]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/README.md#task-3-solenoid-lock-and-temperature-measurement
[lock-thermal]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/README.md#temperature-measurement
[wifi-report]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/README.md#task-4-wireless-temperature-monitoring
[wifi-sensor]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/pictures/task4-sensor-unavailable.jpg
[wifi-lost]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/pictures/task4-wifi-disconnected.jpg
[wifi-restored]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/pictures/task4-wifi-reconnected.jpg
[wifi-code]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/61763bc5fb352154a276966c2bbf7793430fc9d9/Module07/codes/Task4/src/main.cpp
[course-lock]: https://github.com/iotempire/iotempire-teaching/blob/main/full-classes/hsbi-sensors-actuators-10d/modules/07-motors-and-motion-actuators.md
