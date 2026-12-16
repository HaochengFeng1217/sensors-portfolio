# Motion Pool independent StickS3 firmware

## Current phase: direct USB / BMI270 telemetry only

`sticks3_telemetry/sticks3_telemetry.ino` is an independent firmware, developed because the teammate's original Sensor Lab and ESP-NOW firmware are not currently available. It reads the internal IMU with M5Unified and writes IMU samples over USB CDC. No ToF sensor, ESP-NOW receiver or HUB75 is configured; no gesture is interpreted by the firmware. Target sample interval is 20 ms, not a measured receive frequency.

Build used ESP32 Arduino core 3.3.13 and M5Unified 0.2.12 (with its associated M5GFX). The verified previous StickS3 board profile is `esp32:esp32:esp32s3:CDCOnBoot=cdc,FlashSize=8M,PSRAM=opi,PartitionScheme=default_8MB`. Build succeeded with 475299 bytes program storage and 25832 bytes static RAM. The earlier MP1 firmware was physically flashed after a verified full backup and live USB telemetry was confirmed (see the game bring-up record).

## Independent MP2 protocol at 115200 baud

Each newline-terminated record contains ten comma-separated fields:

`MP2,sequence,uptime_ms,ax,ay,az,gx,gy,gz,button_presses`

MP1 (nine fields, without button counter) remains accepted. MP2 adds a monotonic press counter from BtnA/BtnB; the game consumes only a new single increment and ignores busy-state presses.

- Sequence and uptime are unsigned 32-bit values. Uptime is the device's millisecond clock, not computer time; boot or roll-over creates a new time segment.
- Acceleration uses g; angular velocity uses degrees per second, as returned by M5Unified. No orientation/axis mapping is asserted until measured with the hardware.
- Boot messages begin with `#` and are not samples. Missing or non-numeric fields are rejected. USB arrival rate is calculated from actual PC arrival times; it is not set to 50 Hz.
- ToF and ESP-NOW connection status are not supplied in MP1. The UI therefore displays N/A for them. A wired sample must never be interpreted as wireless-link evidence.

## PC bridge

Use Node.js 20.19+ and Python with `pyserial` installed. From `Module08/game`, run the built game (`node server/serve.mjs`), then start **one** USB reader in a separate terminal:

```sh
node server/sticks3-usb.mjs --port /dev/cu.usbmodem101 --python /path/to/python
```

On Windows replace the port with the enumerated COM port and select the installed Python executable. Close Arduino Serial Monitor and Sensor Lab before this direct USB bridge; they must not compete for the same port. The bridge sends only `connection` and `telemetry` messages to `ws://127.0.0.1:8765/motion-pool?role=controller` and writes timestamped NDJSON recordings. Ctrl+C closes the serial reader. It disconnects immediately on serial process exit and clears stale samples after one second. The browser controls aiming and stroke recognition locally.

## Flash safety

Before replacing the firmware, preserve a full 8 MB flash backup and verify its size and SHA-256; do not use a previous local build as if it were a verified device backup. If the port cannot be read, do not proceed with automated flashing. Use the local setup script where available, or an ordinary terminal with esptool and the verified board profile. The two existing prior build images were preserved locally as candidates, but they were not verified against the installed image.

## Arduino IDE build and upload

1. Add the ESP32 boards package from Espressif and select version 3.3.13. Install M5Unified 0.2.12 and its M5GFX dependency from Library Manager.
2. Open the sketch and choose **ESP32S3 Dev Module**; USB CDC On Boot enabled, USB Mode Hardware CDC and JTAG, Flash Size 8 MB, PSRAM OPI, Partition Scheme default 8 MB. The FQBN above is the exact compiled configuration.
3. Connect only the intended StickS3 and select its USB port. Back up its original firmware before upload; build first, and upload only after checking the backup. Close all serial readers.
4. If stuck in download mode after upload, short-press power to reset. The screen should show Motion Pool and an increasing sample counter.
5. Follow [the reproduction guide](../REPRODUCE.md). No board-specific port or local toolchain path is required.

The latest MP2 build compiles successfully; live button functionality must still be tested on the physical device.

## Direct Wi-Fi firmware

The separate `sticks3_wifi/sticks3_wifi.ino` sketch publishes MP2 over both USB and a direct StickS3 hotspot. The computer connects to the device at `192.168.4.1:4210`. The sample interval target is 20 ms. The [16 December evaluation](../docs/live-validation-2026-12-16.md) documents the measured host arrival intervals and the remaining reliability limit.

Before building this sketch, copy `sticks3_wifi/motion_pool_wifi_local.example.h` to `sticks3_wifi/motion_pool_wifi_local.h` and set your own hotspot passphrase. Keep the local header private. When the firmware is already installed on the intended controller, use its configured hotspot credentials and keep the existing firmware.
