@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js is required to run this local build. Install Node.js before starting.
  pause
  exit /b 1
)
node serve-r73.mjs
pause
