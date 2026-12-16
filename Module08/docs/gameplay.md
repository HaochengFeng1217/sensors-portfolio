# Motion Pool gameplay

[Back to Module 08](../README.md) · [Watch the Cyberpunk match](evidence/2026-12-16-cyberpunk-8ball.mp4)

## Video chapters

[Watch Motion Pool with English captions](evidence/motion-pool-walkthrough.mp4) (1:10, silent). The edit combines Safari screen capture with a separate player recording. Pauses and close-ups make the feedback easier to read. Use the [timing logs](live-validation-2026-12-16.md) for transport measurements.

| Start | What to watch |
| --- | --- |
| 0:00 | The control menu switches from keyboard and mouse to an existing USB stream at about 48 Hz. |
| 0:11 | Direct Wi-Fi waits while USB is active. The Wi-Fi button stays disabled. |
| 0:20 | In a new keyboard match, Player 1 breaks without pocketing a ball. Player 2 then misses every object ball at 5% power. Only the second shot triggers a foul notice. |
| 0:39 | In the separate player recording, the guide flags the 8-ball and accepts the 5-ball. The final ruling on shot 19 is wrong first contact. |

The screenshots below come from an earlier walkthrough. The players and shot numbers differ between sessions.

## What changes after a shot?

The match recording and the Safari session show three ways a turn can end. In each case the other player takes over. Only the two fouls trigger a notice over the table.

| Source | Outcome | Feedback |
| --- | --- | --- |
| Match video, about 0:18 | Player 2 makes wrong first contact | The notice gives the reason and names Player 1. |
| Safari, shot 1 | Player 1 pockets no ball and commits no foul | The scoreboard moves to turn 02 and highlights Player 2. |
| Safari, shot 3 | Player 1 misses every object ball | The notice explains the foul and gives Player 2 the next shot. |

### Match recording supplied by the player

Player 2 still has solids on the table. The two crops show how the first-contact prediction changes before the shot. Neither frame identifies the ball actually struck on shot 19.

| 0:06 · Wrong target | 0:08 · Legal target |
| --- | --- |
| ![The aim guide warns against hitting the 8-ball first](evidence/first-contact-wrong.jpg) | ![The aim guide accepts the solid 5-ball](evidence/first-contact-legal.jpg) |

[![Player 2 fouls and Player 1 takes the next shot](evidence/2026-12-16-cyberpunk-8ball.jpg)](evidence/2026-12-16-cyberpunk-8ball.mp4)

The clip documents game feedback. It does not establish which controller was used or how reliably it detected strokes. The [Direct Wi-Fi missed stroke](live-validation-2026-12-16.md) comes from a different recording.

## Safari walkthrough on 16 December 2026

These screenshots come from a separate session at `http://127.0.0.1:8891/` using the keyboard and mouse with the controller disconnected.

### Cyberpunk two-player match

**Before the break.** The Free camera shows the opening layout. Both players are still unassigned.

![Cyberpunk table before the break in Free view](evidence/safari-cyberpunk-break.jpg)

**After the break.** Player 1 has one shot and zero fouls. The scoreboard highlights Player 2. The expanded rules explain how the players earn their groups.

![Turn 02 with Player 2 at the table and local rules expanded](evidence/safari-ordinary-turn.jpg)

**After shot 3.** Player 1 plays a weak shot that misses every object ball. Once the balls stop, the notice explains why the turn passes. Player 1 now has one foul.

![No object ball contacted and Player 2 takes the next shot](evidence/safari-no-contact.jpg)

### Classic single-player practice

**Cue view.** The player lines up the break at 65% power.

![Classic practice from behind the cue](evidence/safari-classic-cue.jpg)

**Overhead view.** After one shot, the player can inspect the spread from above. The counter shows zero balls pocketed.

![Classic table after the break from above](evidence/safari-classic-overhead.jpg)

## Stroke Lab offline replay

The final screenshot shows the **Strong** USB sample recorded on 9 December 2026. With the personal profile active, the replay detects one stroke and displays 82% power. This value belongs to the replay shown here. It measures neither a new physical stroke nor the percentage of attempts detected.

![Stroke Lab shows the recorded signal, filtered trace and detected stroke](evidence/safari-stroke-lab.jpg)
