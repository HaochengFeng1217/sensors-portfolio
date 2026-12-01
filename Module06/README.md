# Module 6: LED Animation, Sound and Interactive Installations

[Portfolio](../README.md) · [Evidence](#experiment-records) · [Reflection 6](../Reflections/ref06.md) · [Review](../PORTFOLIO-REVIEW.md)

**Lab session · Wednesday, 25 November 2026.** The group carried out the experiments, with Haocheng’s teammates taking the lead. **Zhenning Yu** documented the setup and results. Haocheng’s reflection draws on the group’s findings. [Group report][source]

## At a glance

| Item | Recorded scope |
| --- | --- |
| Hardware | 32 × 32 HUB75 panel, ESP32 MiniKit, M5Stick-S3 and a separate 5 V / 4 A panel supply. |
| Panel test | Corner colours, border and diagonal; edge-column check after a clock-phase adjustment. |
| Full-white load | Reported panel-only readings of 4.92 V and 1.25 A at 255/255; calculated power 6.15 W. |
| Interaction | Breathing animation, microphone response over UART and a tap-to-change-colour demo. |

## Experiment records

| Work documented by Zhenning | Evidence |
| --- | --- |
| Task 1: fixed pattern, brightness/current measurements and individual signal-disconnection tests | [Report][task1] · [Firmware][task1-code] · [Wiring photo][wiring] · [Test pattern][pattern] · [Voltage photo][voltage] |
| Task 2: two-controller breathing/sound setup and UART protocol | [Report][task2] · [Firmware and setup][task2-code] · [Demo video][task2-video] |
| Task 3: tap to cycle through blue, red and green while the panel continues breathing | [Report][task3] · [Design note and firmware][task3-code] · [Demo video][task3-video] |

## Coverage and limits

The source covers fixed-pattern control, measured brightness/load points and the panel's scanning signals. Task 2 describes sound acquisition, an animation timed with `millis()` and a UART sensor link. Task 3 adds a visitor-facing light toy and documents how redrawing the panel resolved an issue where a tap changed brightness alone. The three tasks provide evidence for learning goals 1–6.

- The reported load measurements refer to the panel, not the total system. Supply-rating margin is not a measured transient or thermal margin.
- Microphone RMS mapping supplies a relative level, not calibrated dB SPL. Changing H serial messages does not independently establish a complete tilt-to-display response.
- End-to-end timing and communication-loss behavior were not measured in the reviewed record.
- The group proposed testing whether background noise triggers unwanted colour changes. The tap demo was reported under the lab conditions.

## Study log

The main lesson is to verify the display with a controlled static pattern, establish a measured power envelope and only then add interaction. The UART link separates sensor acquisition from panel refresh. The tap demo uses distinct trigger and rearm levels to turn a sound envelope into one colour change per qualifying tap. [Reflection 6](../Reflections/ref06.md) expands on these points and the limits of the evidence.

The source was reviewed at revision 91b632cd992a44e96ade2e2095242d75d3c808ec. The [course module](https://github.com/iotempire/iotempire-teaching/blob/main/full-classes/hsbi-sensors-actuators-10d/modules/06-led-animation-sound-and-installations.md) supplies the six learning goals; it is a task description, not experimental evidence.

[source]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/README.md
[task1]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/README.md#task-1-first-light-and-the-power-ceiling
[task2]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/README.md#task-2-breathe-and-listen
[task3]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/README.md#task-3-tap-to-change-colour
[task1-code]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/tree/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/codes/Task1
[wiring]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/pictures/task1-wiring.jpg
[pattern]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/pictures/task1-test-pattern.jpg
[voltage]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/pictures/task1-voltage-25.jpg
[task2-code]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/tree/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/codes/task2-breathe
[task2-video]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/pictures/task2-breathe-and-listen.mp4
[task3-code]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/tree/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/codes/Task3-play
[task3-video]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/91b632cd992a44e96ade2e2095242d75d3c808ec/Module06/pictures/task3-tap-to-change-colour.mp4
