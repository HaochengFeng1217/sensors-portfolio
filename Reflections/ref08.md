# Reflection 8 — Teaching the cue which way to turn

9 December 2026 · Haocheng Feng · [Motion Pool](../Module08/README.md) · [Reflection index](README.md) · [Day 9](ref09.md)

## Take-away

When I turned the StickS3 clockwise, the gyroscope’s Z reading went negative. That was the most useful observation of the day. Before adjusting the sensitivity, I needed to check which way the virtual cue should move. My advice is to record one movement with a known direction before trying to play a whole game.

## What was good?

I already had a playable table with keyboard and mouse controls. That gave me a reference when I added motion input. I could check the cue direction without changing the ball physics. After calibration, I turned the controller and confirmed that the cue followed in the direction I expected. [Live aiming check](../Module08/game/docs/PHASE2_TASK2.md)

## What was difficult?

The first attempt to back up the controller stopped after 4,096 bytes. I stopped before flashing and switched to a version of esptool that could read all 8 MB. I checked the backup before proceeding. After flashing, the board stayed in download mode. A power-button reset and a restart of the Mac bridge brought the live readings back. [USB bring-up record](../Module08/game/docs/PHASE2_TASK1.md)

## Exploration and show stoppers

I tried three strokes of increasing intensity. The strongest one also had the most sideways and rotational movement relative to the stroke direction. That made me reconsider what “power” should mean. A large acceleration peak could come from a twist. I kept aim locking separate from stroke detection and used acceleration along the cue to estimate game power. I cannot infer impact force from the percentage on screen. [Recorded stroke traces](../Module08/game/docs/measurements/stroke_calibration_trace.svg)

## Interaction with peers and instructors

Our teammate Felix Gao plays pool seriously as an amateur. His dorm room gave me a useful design constraint. A laptop fits, but a pool table does not. I wanted him to be able to line up a shot and keep that line while drawing his hand back. That gave me a concrete test for the aim lock. The cue direction should stay fixed throughout the pullback.

## How did you verify AI suggestions?

I used Codex to help implement the USB bridge and relative aiming. I put the StickS3 face up and held it still. Across 480 samples, the mean acceleration magnitude was about 1.002 g. I then checked the sign of the [recorded turn](../Module08/game/docs/measurements/task1_imu_trace.csv) against my hand movement. The stationary check and the turn answered different questions. Neither established absolute angular accuracy.

## Help and extra work

I did not have my teammates’ Windows Sensor Lab firmware on the Mac. I built a direct USB path so I could keep testing the browser independently. I saved the raw samples so I could run a changed detector on exactly the same movement. That also meant I could compare versions without asking someone to reproduce a stroke by hand.

## Learning-goal self-assessment

I can turn a player’s request into a test and explain where each part runs. The StickS3 sends timestamped motion samples, the Mac bridge forwards them, and the browser interprets the gesture. My next acceptance test is simple. One deliberate stroke should produce one shot, and adjusting my grip should produce none.
