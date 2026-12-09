# Motion Pool — Phase 2, Task 1 bring-up record

**2026-12-09 · PASS for the user-confirmed direct USB/BMI270 scope.** ToF and wireless integration remain untested because only StickS3 is currently available/connected.

## Environment and safe transition

- Local portfolio clone and GitHub HEAD started at `b835d5f`; the original 18 tests passed. The teammate's Windows Sensor Lab/ESP-NOW firmware was not accessible, and the user chose an independent implementation instead.
- macOS enumerated the user's M5StickS3 at `/dev/cu.usbmodem101`. No MiniKit, ToF or external sensor was connected. USB serial modification was blocked in the agent environment, so physical backup and flashing were performed in the user's ordinary Terminal after explicit approval.
- ESP32-S3 native USB/JTAG flash read via esptool 5.3.1 initially stopped at 4096 bytes. Using esptool 4.12.0 successfully read the complete 8 MB (8,388,608 bytes) before any write. The saved image `StickS3-before-motion-pool-20261209-115827.bin` had a verified SHA-256 checksum and is kept outside the Git repository.
- The independent firmware compiled with the previously validated ESP32-S3 profile, was flashed after backup, and initially rebooted into download mode. A short physical power-button reset followed by restarting the PC bridge brought the firmware into normal operation. No original project files, Module01–07, Sensor Lab or prior measurement records were overwritten or deleted. No GitHub commit/push was made.

## Direct USB data path

M5StickS3 BMI270 → USB CDC MP1 frame (115200) → single pyserial reader → normalized `TelemetryForwarder` → `ws://127.0.0.1:8765/motion-pool?role=controller` → Motion Pool browser diagnostics.

The independent packet format is documented in [Firmware README](../../firmware/README.md). It is not a claimed copy of the teammate's program. The board uptime and PC receipt time are kept as independent timestamp domains. Receive frequency is computed from actual arrivals, and missing fields remain N/A. USB connectivity is never labeled ESP-NOW connectivity.

## Actual results

At the first inspection of the live trace (12:03:56 CET), **2,374 valid frames** spanned 48.732 s, host receive rate 48.695 Hz, median device interval 20 ms, median host interval 20 ms, measured maximum host interval 36 ms, and zero sequence gaps. The browser was separately verified in StickS3 Controller mode with continuously updating six-axis values, timestamps, approximately 48 Hz and Hardware connected. The motion/power fields, ToF and ESP-NOW were N/A before aiming was enabled. No shot was generated.

| Screen-up stationary test (user-directed) | Actual result |
|---|---:|
| Valid frames / duration | 480 / 9.980 s |
| Measured PC receive rate | 47.996 Hz |
| Sequence gaps | 0 |
| Host interval median / maximum | 20 / 31 ms |
| Mean acceleration magnitude | 1.00219 g |
| Mean gyro X / Y / Z bias | −0.18514 / +0.30847 / −0.36188 deg/s |
| Gyro standard deviation X / Y / Z | 0.31106 / 0.10070 / 0.07936 deg/s |

The subsequent instructed clockwise horizontal turn produced mainly negative GZ, and the first measured integrated Z rotation was approximately −96°. The user completed the physical rotation test. See the [measured CSV](measurements/task1_imu_trace.csv) and [actual sensor curve](measurements/task1_imu_trace.svg), 2,018 real frames, including the still and manual-rotation windows. These are real recorded measurements, not test fixtures.

The original NDJSON recording is preserved in the local workspace as `sticks3-usb-2026-12-09T11-03-07-221Z.ndjson`. The earlier download-mode log is also preserved separately. The single serial reader owns the port; the game opens no serial device.

## Remaining scope

- Attach and independently validate VL53L0X, including range direction, valid distance and mounting. No actual pullback distance has been measured.
- Restore/create and physically verify ESP-NOW transport to the MiniKit and HUB75 output when available. The present wired data rate does not prove 50 Hz wireless throughput.
- A software stale/reconnect test passed using isolated synthetic fixtures. Actual radio loss/reconnect and latency have not been measured. The user authorized proceeding to the relative-aim stage after the direct USB telemetry gate.
