# Motion Pool: controller integration

## Status and responsibility boundary

The existing Module08 hardware and Sensor Lab were not accessible from the development Mac. Their true serial/ESP-NOW data formats have therefore **not** been inspected or modified. The approximately 50 Hz wireless telemetry and battery operation are team-reported hardware results, not measurements made by this game. The following specification is an independent game-level protocol, not a replacement firmware packet format.

Keep the existing serial bridge as the sole owner of the MiniKit COM port. Implement an adapter in that already-running bridge or subscribe to the data it already publishes. Do not start a second serial reader from Motion Pool. The browser communicates only using local WebSocket.

## Game control contract

Available at `window.motionPool` and implemented in `src/game/controller.js`.

| Method | Meaning |
| --- | --- |
| setAimAngle(angleDeg) | Set aim in degrees, normalized to [0, 360). |
| setShotPower(power) | Normalize gameplay power, 0–100. |
| setPullback(distanceMm) | Cue travel, 0–250 mm. Converted to metres for rendering. |
| lockAim() / unlockAim() | Lock/restore directional input. |
| strike(power) | Request manual strike through the common controller; WebSocket uses the same method with verified source/event ID. |
| resetGame() | Restore rack, counters and scratch state. |
| getGameState() | Return current state, angle, power, pullback, score, shots, remaining balls and connection flags. |
| setConnectionStatus(connected) | Set hardware status; software simulator is tracked separately by the protocol layer. |
| setControlMode(mode) | keyboard, sticks3 or simulation. |
| getDiagnostics() | Read rendering visibility, ball positions, camera and bridge status. |

0° points along the table's +X axis from the starting white ball toward the rack; clockwise in overhead view is positive (+Z). Physics uses metres and seconds. The API returns false for disallowed operations or invalid data. Hardware events must pass through the protocol to enforce deduplication and connectivity.

## Phase 3 state fields

Game-state responses additionally expose `game_type` (practice or eight-ball), `shot_uid` (accepted impulses, monotonically increasing during the page lifetime), and `match` (null in practice). The match snapshot includes zero-based `active`, `winner` and `shotPlayer` indices, a one-based turn number, player names, shots, fouls, groups, counts remaining, break status and the latest turn result. `shot_uid` is null on a new rack until the first impulse is accepted; the underlying counter continues across racks. Remote `shot_id` keeps its existing per-source semantics.

An MP2 telemetry frame can supply unsigned `button_presses`. The first observed counter synchronizes the input. A new single increment toggles the lock when calibrated and available. Counts received during a busy table or a calibration session are consumed. Disconnect or a source-clock interruption requires a fresh aim calibration and a button baseline.

## State machine

```mermaid
stateDiagram-v2
  [*] --> AIMING
  AIMING --> READY: lockAim
  READY --> BACKSWING: pullback or strike request
  BACKSWING --> STRIKING: animation advances
  STRIKING --> BALLS_MOVING: apply one impulse
  BALLS_MOVING --> AIMING: all balls at rest
  BALLS_MOVING --> FINISHED: all targets pocketed
  AIMING --> FAULT: remote disconnect
  READY --> FAULT: remote disconnect
  BACKSWING --> FAULT: remote disconnect
  STRIKING --> FAULT: disconnect before impulse
  BALLS_MOVING --> FAULT: at rest and controller offline
  FAULT --> AIMING: reconnect or switch to keyboard
  FINISHED --> AIMING: reset in manual/connected mode
```

A direct manual strike locks aim and starts backswing automatically. During the animation or ball movement, further strike requests are rejected. Disconnect before impulse cancels remote pending animation. Disconnect during motion lets the physics finish; keyboard mode can be selected to continue. Remote reset leaves the table in FAULT if the controller is still disconnected.

## Local WebSocket

Default endpoint: `ws://127.0.0.1:8765/motion-pool?role=controller` (use the printed port if changed). A controller must explicitly report connection state. Use `role=simulator` for software-only tests. Browser itself uses `role=game`. Run one active game tab per hardware session. The server stamps the origin based on its connection role; payloads cannot declare themselves as the game or the other controller role.

JSON examples (not the existing firmware protocol):

```json
{"type":"connection","connected":true}
{"type":"aim","angle_deg":35.2,"pullback_mm":80,"power":65}
{"type":"ready"}
{"type":"strike","shot_id":1,"angle_deg":35.2,"power":78}
{"type":"calibration"}
```

Aim and strike angles must be finite numbers in [-360, 360]; power must be finite and 0–100 (strike 1–100); pullback 0–250 mm. A strike must have a non-negative, safe integer shot_id, strictly increasing per source during the page session. Invalid messages, stale/duplicate IDs, inactive modes, disconnected controllers and invalid gameplay states are rejected. A valid event received while busy is consumed, not queued for future execution. When locked, the strike angle must be within 1° of that locked aim. `calibration` unlocks aim and resets angle/pullback if the table is ready.

Example return (additional fields are present):

```json
{"type":"game_state","ok":true,"reason":"strike_accepted","state":"BACKSWING","score":0,"remaining_balls":15,"shot_id":null}
```

The shot ID is committed when the impulse is applied, not on acceptance of the animation. During/after movement a state update may look like:

```json
{"type":"game_state","state":"BALLS_MOVING","score":3,"remaining_balls":12,"shot_id":1}
```

The state snapshot is sent when it changes (up to 10 updates per second); request responses also include acceptance/rejection reason. These are logical game outputs, not existing MiniKit commands.

Optional telemetry message: send only known values, using accelerometer g, gyro degrees/s, ToF mm, observed receive rate Hz, motion angle degrees, normalized power %, and boolean ESP-NOW connection flag. Missing fields remain N/A. Optional `sensor_timestamp_ms` preserves a verified source clock in milliseconds (not necessarily Unix time). Optional `received_at_ms` is the PC receipt timestamp in Unix epoch milliseconds, rendered in UTC. Do not fabricate source timestamps or confuse the two clocks. Example schema with only specified measured values:

```json
{"type":"telemetry","hz":50,"esp_now_connected":true}
```

The 50 above is a format example, not injected telemetry.

## Phase 2: telemetry-only adapter boundary

`server/telemetry-forwarder.mjs` provides a Node.js `TelemetryForwarder` which can be called by the existing serial owner or a verified live-feed subscriber. It takes **normalized game-level samples**, not uninspected firmware or Sensor Lab packets. No COM port is opened. If the existing bridge is not Node.js, adapt its actual published feed or implement the same game WebSocket contract directly in its language after inspecting the source.

- Call `start()` once, then `accept(sample)` on arrival of a new validated sample. The six `ax`, `ay`, `az` (g) and `gx`, `gy`, `gz` (deg/s) fields must be finite numbers. Optional `tof_mm`, `sensor_timestamp_ms`, and `esp_now_connected` must reflect actual verified source values. Unknown or invalid optional values are omitted.
- This class asserts game-level connection only after a valid sample is received and sent to an open WebSocket. ESP-NOW status is only reported when explicitly known; an open WebSocket is not evidence of a wireless link.
- PC receipt timestamp and arrival rate are measured at the adapter boundary; the rate is not set to the team-reported 50 Hz. No sample is replayed after reconnect. The default 1 s stale timeout clears the connection and game telemetry, and explicit source/radio loss calls `sourceOffline()` immediately. Stop with `stop()`.
- The adapter sends only `connection` and `telemetry`; the browser interprets MP1 motion only after explicit calibration and aim lock. See [IMU-only stroke recognition](PHASE2_STROKE.md). The teammate-specific parser and unit mapping remain blocked pending inspection of its firmware and Sensor Lab. The independent USB-only MP1 firmware and parser are now available; see the [firmware README](../../firmware/README.md).
- The game diagnostics (`window.motionPool.getDiagnostics().telemetry`) keep hardware and simulation samples separate. Select **StickS3 Controller** to see the telemetry panel automatically. Do not enable motion input until the hardware data and axes have been validated.

See [Phase 2 bring-up record](PHASE2_TASK1.md) for measured USB telemetry and [relative aim validation](PHASE2_TASK2.md) for actual and replay-based orientation checks. ToF/ESP-NOW remain N/A in the independent USB-only build.

## Simulator and real hardware bring-up

- In the browser select **Simulation / Debug**, connect the simulator and fill angle + power. Send aim and then strike. No device is required. The CLI alternative is `npm run simulate` (see server/simulate.mjs for the port option).
- Before adapting real hardware, inspect the existing Windows serial bridge and Sensor Lab source. Identify COM ownership, frame type, timestamps, field names, sign and units, whether there is an existing WebSocket/event feed, and firmware event IDs. Preserve original messages.
- Subscribe from one adapter and use a bounded, timestamped sample buffer. Measure sample delay, rate, gaps and jitter with actual devices.
- Calibrate neutral aim, StickS3 axis/orientation and ToF distance in a repeatable cue setup. Define lock/unlock, pullback and forward-stroke recognition from measured IMU/ToF traces. Apply filtering/hysteresis and an event cooldown; use signed movement and a complete stroke sequence rather than a single acceleration peak.
- Map stroke features to normalized game power using slow/medium/strong practice trials; do not use raw acceleration as force. Assign increasing shot IDs only for accepted gesture events. Send connection false when telemetry becomes stale; reconnect and recalibrate before permitting hardware strikes.
- First send connection, then aim-only with no strike. Verify screen direction (0/90/180/270°), pullback units, and hardware-offline behavior. Then verify one strike per actual stroke, no new shot during motion, and no shot on idle or reconnect.
- Subscribe to game_state and translate only validated return states to the existing MiniKit/HUB75 display protocol after inspecting it. Start with score/remaining/status; keep rendering/collision authority in the computer game.
- Record actual end-to-end latency, dropped/duplicate events, false positives/negatives, and power repeatability. Retain original Sensor Lab data for comparison. Hardware firmware changes, if any, are a separate task.

## Physics assumptions and parameters

A 9 ft table (2.540 x 1.270 m playing rectangle), diameter 57.15 mm, mass 0.170 kg. The 6 pocket locations and rail geometry are shared with rendering and aim calculation. Each pocket has a nominal capture radius of 88 mm; the corner and side openings are 105 mm and 108 mm respectively. This is a simplified practice-friendly pocket model (no detailed jaw/liner collision).

| Parameter | Value |
| --- | --- |
| Fixed physics tick / max substeps | 1/360 s / 36 |
| Solver iterations | 30 |
| Ball / cushion restitution | 0.94 / 0.82 |
| Collision friction | 0 (separate planar rolling resistance) |
| Rolling deceleration | 0.32 m/s² |
| Additional speed-proportional drag | 0.055 s⁻¹ |
| Stop threshold / rest confirmation | 0.018 m/s / 0.20 s |
| Max cue speed | 4.7 m/s |
| Power-to-speed | 4.7 × (power / 100)^0.88 m/s |
| Cue maximum pullback | 250 mm |
| Shot animation | 0.27 s |

The collision model uses spheres and segmented static box rails in cannon-es, with planar motion enforced at ball radius. Ball rolling orientation is updated from displacement, not an independent spin/English model. A bounded-speed guard prevents off-table simulation failures; it is not a substitute for validated collision/pocket geometry. No jumps, masse, draw, sidespin, cushion spin transfer or competitive foul rules are modeled. The parameters are engineered game defaults, **not** hardware calibration measurements.
