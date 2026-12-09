@echo off
setlocal
cd /d "%~dp0"
title Motion Pool - StickS3 USB Bridge
where node >nul 2>nul || (echo Install Node.js 22 LTS first. & pause & exit /b 1)
where python >nul 2>nul || (echo Install Python 3.10+ and add it to PATH. & pause & exit /b 1)
if not exist ".venv\Scripts\python.exe" (
  python -m venv .venv || goto failed
)
".venv\Scripts\python.exe" -m pip install -r requirements.txt || goto failed
".venv\Scripts\python.exe" -m serial.tools.list_ports
set /p "PORT=Enter StickS3 port, e.g. COM5: "
if not defined PORT goto failed
set /p "WS_PORT=Game server port [8765]: "
if not defined WS_PORT set "WS_PORT=8765"
node server\sticks3-usb.mjs --port "%PORT%" --python "%CD%\.venv\Scripts\python.exe" --ws "ws://127.0.0.1:%WS_PORT%/motion-pool?role=controller"
if errorlevel 1 goto failed
exit /b 0
:failed
echo Bridge stopped. Check device, dependencies and serial ownership.
pause
exit /b 1
