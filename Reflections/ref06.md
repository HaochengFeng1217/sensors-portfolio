# Reflection 6 — LED animation, sound and interactive installations

[Reflection index](README.md) · [Module evidence](../Module06/README.md) · [Portfolio](../README.md)

> **Retrospective study draft** · Prepared on 1 December 2026 from Zhenning Yu's Module 6 record. The student confirmed that the group performed the experiment. This reflection discusses the shared results and does not claim that Haocheng wired, measured or demonstrated the setup. [Prompts](TEMPLATE.md) · [Source report][report]

## Take-away

My main takeaway from this module is that a HUB75 panel needs a different mental model from the addressable strip in Module 5. The panel controller continuously shifts colour data, selects row groups and controls when they emit light. I would check timing and pixel positions with a fixed pattern before adding animation, because an attractive moving image can hide a systematic wiring or timing error.

## What was good?

The group used a border, corner colours and a diagonal to make errors visible. When the border was displaced by one column, separate lines at x = 0 and x = 31 helped check the edges before the clock-phase change was accepted. This is a useful debugging pattern: choose an image whose expected result is unambiguous. [Test and correction][first-light]

The power readings also connect software brightness with an actual electrical load. The reported full-white current increased from 0.36 A at 64/255 to 1.25 A at 255/255. At the latter setting, 4.92 V × 1.25 A gives 6.15 W. These are the group's measurements of this setup, not measurements I took. [Power measurements][power]

## What was difficult?

A distorted image does not identify a unique fault. The report's individual signal-disconnection tests show that colour-data lines, row selection and timing signals produce different symptoms. I would use those results as diagnostic clues, rather than assume that every displaced border needs the same clock-phase setting. The observed 1.25 A leaves 2.75 A relative to a 4 A supply rating, but that arithmetic alone does not establish cable losses, transient demand, temperature or the total load of both controllers.

## Exploration and show stoppers

The two-controller arrangement separates microphone/IMU acquisition from panel refresh. The report describes a breathing animation timed with millis() and newline-terminated UART messages: L for relative sound level and H for hue. I would keep the animation running when sensor messages pause, and test a defined fallback when the sensor board disconnects.

The written report describes a brightness response to a table tap and changing H messages when the Stick was tilted; the referenced demonstration video was not available at the reviewed revision. These demonstrate the reported interaction and message change; they do not supply a calibrated sound-pressure level, measured end-to-end latency or a complete tilt-to-display validation. A story hook and Task 3 play artifact are not documented in the reviewed source. [Task 2 description][breathe]

## Interaction with peers and instructors

Zhenning Yu's report is the basis for this reflection. The experiment was handled by the group, as confirmed by Haocheng. No specific conversation, instructor feedback or personal practical role is documented here, so I would use the report to prepare follow-up questions about timing diagnosis, power margin and sensor-link failure behavior.

## How did you verify AI suggestions?

During this documentation review, Codex checked arithmetic against the source rather than treating a plausible explanation as a measured result. The rated-current margin is 4.00 − 1.25 = 2.75 A. At brightness 191/255, the reported increases above black are 0.45 A for red, 0.26 A for green and 0.15 A for blue; their sum, 0.86 A, matches 0.91 − 0.05 A for white minus black. Agreement at the reported precision is a consistency check, not an uncertainty budget or a new bench test.

These checks verify the calculations, not the original meter connection or readings. No record establishes which AI suggestions the group used during acquisition, and I do not claim independent personal hardware verification. [Source readings][power]

## Help and extra work

Zhenning's written report provided the study material. It links a project, photographs and a video, but those files were not present at the reviewed revision; the pictures directory contained only a README. Codex helped structure this English reflection and check the arithmetic. My contribution here is the documented study of the shared evidence; no practical repair, presentation or assistance during the experiment is claimed.

## Learning-goal self-assessment

The source supports a discussion of fixed-pattern verification, power budgeting, scanning, non-blocking animation and the UART architecture. It does not establish my own practical competency. Before reproducing the installation, I would verify the pin mapping and supply arrangement, then test sensor disconnection and record a small interactive use case with a clear story and failure behavior. [Module coverage and limits](../Module06/README.md#coverage-and-limits)

[report]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/6920376ad8b0c8bc604d2ab6ba8478dbc4dba13a/Module06/README.md
[first-light]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/6920376ad8b0c8bc604d2ab6ba8478dbc4dba13a/Module06/README.md#task-1-first-light-and-the-power-ceiling
[power]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/6920376ad8b0c8bc604d2ab6ba8478dbc4dba13a/Module06/README.md#power-measurements
[breathe]: https://github.com/LudwigMo/sensorik-aktorik-portfolio/blob/6920376ad8b0c8bc604d2ab6ba8478dbc4dba13a/Module06/README.md#task-2-breathe-and-listen
