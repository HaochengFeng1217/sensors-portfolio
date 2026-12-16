# Motion Pool — Live validation, 16 December 2026

## System measurement

We analyzed one 60-second segment per transport on the Mac. The segments came from different runs. The comparison describes host receive timing in those windows, without controlling for motion, load or radio conditions. Host arrival gaps do not measure gesture-to-screen latency.

| Measure | USB, 11:16–11:17 CET | Direct Wi-Fi, 11:18–11:19 CET |
| --- | ---: | ---: |
| Valid MP2 frames | 2,880 | 3,000 |
| Receive rate | 48.00 Hz | 49.99 Hz |
| 95th percentile of host arrival gap | 30 ms | 35 ms |
| Maximum host arrival gap | 31 ms | 151 ms |
| Host gaps over 100 ms | 0 | 9 |
| Missing sequence numbers | 0 | 0 |

Source recordings: `sticks3-usb-2026-12-16T09-43-52-477Z.ndjson` and `sticks3-wifi-2026-12-16T10-17-39-277Z.ndjson`. The timestamp in each filename is UTC. [Download the two one-minute timing windows](evidence/2026-12-16-transport-timing.csv). The [angle characterization](aim-characterization.md) uses a separate USB recording.

## Observed failure

[Video: missed stroke over Direct Wi-Fi](evidence/2026-12-16-wifi-missed-stroke.mp4). The public excerpt is cropped and muted to focus on the game and controller. At 0.73 s the game displays **BACKSWING** while the shot counter reads **04**. By 1.57 s, the game has returned to **READY**, with the angle still locked and **04** shots. The video supports the observed failure after a recognized pullback. The rejection reason and corresponding sensor frames were not matched to the clip.

We used a **different earlier failed attempt** in the raw Wi-Fi stream for an offline comparison. On that replay, the old detector rejected the motion for excess lateral or rotational content, with an axial share of about 32%. The updated game accepted one event on that trace using the default replay profile, with 46% game power. This replay result does not establish a live wireless success rate.

## Improvement and current verification

We added a fast path after a recognized rear movement. It requires two closely spaced strong forward samples, checks lateral acceleration and shaft roll, and observes a short peak window before accepting. Small movements continue to use the standard detector. In the actual USB session, the game received roughly 48 frames per second. Direct Wi-Fi on the updated version still showed occasional missed strokes in live use. A controlled comparison of hit rate, false triggers and motion-to-screen delay remains pending.

Safari verification used a separate test rack for the two-player first-contact UI and foul handoff. The USB and Direct Wi-Fi pages were also checked separately. Selecting Direct Wi-Fi while a USB controller was active did not treat the USB data as wireless input.
