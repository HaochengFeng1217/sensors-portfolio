@echo off
setlocal
cd /d "%~dp0"
title Motion Pool - Local Game
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22 LTS is required. Install it from https://nodejs.org/ first.
  pause
  exit /b 1
)
if not exist "dist\index.html" (
  echo Prebuilt game files missing. Building from source...
  call npm ci
  if errorlevel 1 goto failed
  call npm run build
  if errorlevel 1 goto failed
)
node server\serve.mjs --open
if errorlevel 1 goto failed
exit /b 0
:failed
echo Motion Pool could not start. See the error above.
pause
exit /b 1
