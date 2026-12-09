$ErrorActionPreference = 'Stop'
$launcher = Join-Path $PSScriptRoot 'start-motion-pool.cmd'
if (!(Test-Path $launcher)) { throw 'Launcher missing.' }
$desktop = [Environment]::GetFolderPath('Desktop')
$shortcutPath = Join-Path $desktop 'Motion Pool.lnk'
if (Test-Path $shortcutPath) { Write-Host 'Motion Pool shortcut already exists. No change made.'; exit }
$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($shortcutPath)
$shortcut.TargetPath = $launcher
$shortcut.WorkingDirectory = $PSScriptRoot
$shortcut.Description = 'Launch Motion Pool local 3D game'
$shortcut.Save()
Write-Host "Created $shortcutPath"
