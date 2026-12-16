# Reflection 9 — When the shot counter stayed at 04

16 December 2026 · Haocheng Feng · [Motion Pool](../Module08/README.md) · [Reflection index](README.md) · [Day 8](ref08.md)

## Take-away

The most useful number on my screen was **04**. In the [Wi-Fi recording](../Module08/docs/evidence/2026-12-16-wifi-missed-stroke.mp4), the game recognized my backswing and returned to READY with the angle still locked. The shot count never changed. I had been watching the sensor rate to decide whether the controller worked. Felix would judge it by whether the ball moved when he took a shot.

## What was good?

I completed the personal power setup with three light, three medium and three strong strokes. I also played several shots over USB. Seeing the profile take effect was useful, but I had no count of all attempts. Next time I would start a trial sheet before the first shot.

The two-player game gave me another way to check the design. In [my match recording](../Module08/docs/gameplay.md), the guide warns Player 2 about the 8-ball and accepts the 5-ball as a first target. The game checks what actually happened after the shot. An ordinary miss changes the turn quietly. A foul needs an explanation because the next player has to know why the turn changed.

## What was difficult?

In [separate one-minute windows](../Module08/docs/live-validation-2026-12-16.md), the Mac received 48.00 Hz over USB and 49.99 Hz over Wi-Fi. Neither window had missing sequence numbers. Yet Wi-Fi had nine gaps over 100 ms, while USB had none. Frames can arrive in order and still arrive unevenly. I could not match the filmed miss to its raw samples, so I cannot blame any particular gap.

## Exploration and show stoppers

I also checked aim against paper reference lines. Five turns toward 30° right averaged 26.77° with a sample standard deviation of 2.13°. The average fell short by 3.23°. The spread tells me how much the readings varied, while the shortfall raises a separate question about alignment. I kept the extra, unconfirmed left turn in the [21-cycle analysis](../Module08/docs/aim-characterization.md). I would label each attempt as I record it next time.

## Interaction with peers and instructors

Two teammates’ versions seemed to register strokes more consistently. My version offered more ways to play, but a second camera angle is little comfort when a shot disappears. I would compare the versions with the same player and grip before drawing a conclusion about reliability. My direct Mac build uses the BMI270 and the virtual table. The MiniKit and physical display belong to a separate team setup.

## How did you verify AI suggestions?

I used Codex to help revise the detector. After a locked backswing, two strong forward samples close together can trigger a shot. A quick twist or a sampling gap clears that candidate. I checked the change by replaying **a different earlier stroke**. The old detector rejected it. The revised detector counted one shot at 46% power. I still experienced misses during live Wi-Fi play. [Replay comparison and limits](../Module08/docs/live-validation-2026-12-16.md#observed-failure)

## Help and extra work

I prepared the [opening story](../Module08/docs/MotionPool_HSBI_Module08.pptx) around Felix’s imagined match with Ronnie O’Sullivan. I supplied the match footage. Codex helped capture the separate Safari keyboard session, edit the [captioned walkthrough](../Module08/docs/evidence/motion-pool-walkthrough.mp4) and draft these reflections. The USB counter was live in the walkthrough. The Wi-Fi panel showed the waiting state because USB was still active.

## Learning-goal self-assessment

I can explain how to test the player’s requirement and where my evidence ends. My next run would use ten medium strokes and five ordinary handling movements over USB, then repeat the sequence over Wi-Fi with the same calibration and grip. I would log missed shots, duplicates, false triggers and any need to relock. I would also disconnect USB between shots and check the table state, shot count and first stroke after reconnection.
