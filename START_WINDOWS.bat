@echo off
cd /d "%~dp0"
where py >nul 2>nul
if not errorlevel 1 (
  py -3 start.py
  if not errorlevel 1 exit /b 0
)
where python >nul 2>nul
if not errorlevel 1 (
  python start.py
  if not errorlevel 1 exit /b 0
)
echo Python 3 is required for this launcher.
echo Alternatively, open this folder in VS Code and use Live Server.
pause
