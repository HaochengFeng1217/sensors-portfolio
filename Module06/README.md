# Module 6: LED Animation, Sound and Interactive Installations

[Portfolio](../README.md) · [Evidence](#experiment-records) · [Reflection 6](../Reflections/ref06.md) · [Review](../PORTFOLIO-REVIEW.md)

Reviewed: 1 December 2026. The student confirmed that the group performed this module. The experimental record is maintained by **Zhenning Yu**; Haocheng's entry is a retrospective study of that evidence. It does not claim personal wiring, acquisition or a demonstration. [Source report][source]

## At a glance

| Item | Recorded scope |
| --- | --- |
| Hardware | 32 × 32 HUB75 panel, ESP32 MiniKit, M5Stick-S3 and a separate 5 V / 4 A panel supply. |
| Panel test | Corner colours, border and diagonal; edge-column check after a clock-phase adjustment. |
| Full-white load | Reported panel-only readings of 4.92 V and 1.25 A at 255/255; calculated power 6.15 W. |
| Interaction | Breathing animation and microphone response over UART; changing H messages reported during tilt. |

## Experiment records

| Work documented by Zhenning | Evidence |
| --- | --- |
| Task 1: fixed pattern, brightness/current measurements and individual signal-disconnection tests | [Written report][task1]; referenced project and photographs not available at the reviewed revision. |
| Task 2: two-controller breathing/sound setup and UART protocol | [Written report][task2]; referenced video not available at the reviewed revision. |

## Coverage and limits

The source covers fixed-pattern control, measured brightness/load points and the panel's scanning signals. Its Task 2 describes sound acquisition, a millis()-timed animation and a UART sensor link. These support discussion of course learning goals 1–5, with the qualifications below; no complete assessment of practical competency is claimed.

- The reported load measurements refer to the panel, not the total system. Supply-rating margin is not a measured transient or thermal margin.
- Microphone RMS mapping supplies a relative level, not calibrated dB SPL. Changing H serial messages does not independently establish a complete tilt-to-display response.
- End-to-end timing and communication-loss behavior were not measured in the reviewed record.
- Task 3's story hook and interactive play artifact are not documented in the reviewed source; learning goal 6 remains unverified.
- The source links task1-panel and several pictures/video files, but task1-panel was absent and pictures contained only README.md at the reviewed revision. Code, imagery, video and raw instrument output were therefore not independently checked.
- Group authorship is retained. The source's use of “we” is not transferred into a claim that Haocheng performed the experiment.

## Study log

The main lesson is to verify the display with a controlled static pattern, establish a measured power envelope and only then add interaction. The UART link separates the sensor board's work from the panel controller's refresh duties. [Reflection 6](../Reflections/ref06.md) expands on these points and the limits of the evidence.

The source was reviewed at revision 6920376ad8b0c8bc604d2ab6ba8478dbc4dba13a. The [course module](https://github.com/iotempire/iotempire-teaching/blob/main/full-classes/hsbi-sensors-actuators-10d/modules/06-led-animation-sound-and-installations.md) supplies the six learning goals; it is a task description, not experimental evidence.

[source]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/6920376ad8b0c8bc604d2ab6ba8478dbc4dba13a/Module06/README.md
[task1]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/6920376ad8b0c8bc604d2ab6ba8478dbc4dba13a/Module06/README.md#task-1-first-light-and-the-power-ceiling
[task2]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/6920376ad8b0c8bc604d2ab6ba8478dbc4dba13a/Module06/README.md#task-2-breathe-and-listen
