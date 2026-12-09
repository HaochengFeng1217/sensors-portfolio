"""Sole read-side USB serial owner for the independent Motion Pool firmware."""
import os
import sys
import serial

port = sys.argv[1]
# Do not intentionally assert the ESP32 bootloader/reset handshake lines.
reader = serial.Serial(port=None, baudrate=115200, timeout=0.2,
                       exclusive=True if os.name == "posix" else None)
reader.dtr = False
reader.rts = False
reader.port = port
try:
    reader.open()
    print(f"Serial open: {port} / 115200", file=sys.stderr, flush=True)
    pending = bytearray()
    while True:
        chunk = reader.readline(512)
        if not chunk:
            continue
        pending.extend(chunk)
        if len(pending) > 1024:
            pending.clear()
        elif pending.endswith(b"\n"):
            print(pending.decode("ascii", errors="replace").rstrip("\r\n"), flush=True)
            pending.clear()
except (OSError, serial.SerialException) as exc:
    print(f"Serial source stopped: {exc}", file=sys.stderr, flush=True)
    sys.exit(1)
except KeyboardInterrupt:
    pass
finally:
    if reader.is_open:
        reader.close()
