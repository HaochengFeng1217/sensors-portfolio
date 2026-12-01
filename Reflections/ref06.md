# Reflection 6 — LED animation, sound and interactive installations

[Reflection index](README.md) · [Module evidence](../Module06/README.md) · [Portfolio](../README.md)

> **Lab session · Wednesday, 25 November 2026.** My teammates took the lead in the lab. This reflection draws on our group’s results as documented by Zhenning Yu. [Prompts](TEMPLATE.md) · [Group report][report]

## Take-away

My main takeaway from this module is that a HUB75 panel needs a different mental model from the addressable strip in Module 5. The panel controller continuously shifts colour data, selects row groups and controls when they emit light. I would check timing and pixel positions with a fixed pattern before adding animation, because an attractive moving image can hide a systematic wiring or timing error.

## What was good?

The group used a border, corner colours and a diagonal to make errors visible. When the border was displaced by one column, separate lines at x = 0 and x = 31 helped check the edges before the clock-phase change was accepted. I would use the same fixed pattern to check pixel positions, colour and timing before adding animation. [Test and correction][first-light]

The group reported 4.97 V and 0.36 A at 64/255, or about 1.79 W. At 255/255, the current reached 1.25 A. At the latter setting, 4.92 V × 1.25 A gives 6.15 W of panel input power. [Power measurements][power]

## What was difficult?

A distorted image does not identify a unique fault. The report's individual signal-disconnection tests show that colour-data lines, row selection and timing signals produce different symptoms. I would use those patterns to narrow down which signal to check first. The observed 1.25 A leaves 2.75 A relative to a 4 A supply rating, but that arithmetic alone does not establish cable losses, transient demand, temperature or the total load of both controllers.

## Exploration and show stoppers

The two-controller arrangement separates microphone/IMU acquisition from panel refresh. The report describes a breathing animation timed with `millis()`. The sensor board sends relative sound level as `L` and hue as `H` over UART. I would keep the animation running when sensor messages pause, and test a defined fallback when the sensor board disconnects.

The group reported that tapping the table briefly raised the display brightness and that tilting the Stick changed its `H` messages. I would test the full tilt-to-display path and measure the delay between a sensor input and the visible response. [Task 2 description][breathe]

The tap toy turns the sound level into a discrete event. It changes colour at 70 and waits for the level to fall to 35 or below before accepting another tap. That separation reminds me of the hysteresis test in Module 3. The group also found that the panel could brighten without changing colour, and fixed it by redrawing when the selected colour changed. I would test the same thresholds in a noisier room and count unwanted colour changes. [Task 3 design note][tap-design] · [Demo video][tap-video]

## Interaction with peers and instructors

The group’s tests give me two questions to bring back to the team. Which fixed pattern best distinguishes a timing problem from a wiring problem? What should the display do if the sensor board stops sending data?

## How did you verify AI suggestions?

Codex checked the power calculations against the group’s report. The margin relative to the supply rating is 4.00 − 1.25 = 2.75 A. At brightness 191/255, the red, green and blue readings were 0.45 A, 0.26 A and 0.15 A above the black-screen reading. Their sum of 0.86 A matches the difference between white and black at the reported precision. The check uses the reported values and covers the arithmetic. [Source readings][power]

## Help and extra work

Zhenning Yu documented the group’s setup and results. I used the write-up to connect the panel tests to refresh timing and the UART design. Codex helped structure the reflection and check the arithmetic.

## Learning-goal self-assessment

I can explain why a fixed pattern helps diagnose refresh problems, how brightness affects the power budget and how the two boards divide the work. For a follow-up test, I would disconnect the sensor link during an animation and record how the display responds and recovers. [Module coverage and limits](../Module06/README.md#coverage-and-limits)

[report]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/README.md
[first-light]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/README.md#task-1-first-light-and-the-power-ceiling
[power]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/README.md#power-measurements
[breathe]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/README.md#task-2-breathe-and-listen
[tap-design]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/codes/Task3-play/README.md
[tap-video]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/pictures/task3-tap-to-change-colour.mp4
