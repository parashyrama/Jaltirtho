@echo off
setlocal
cd /d "%~dp0" || exit /b 1
where node.exe >nul 2>&1
if errorlevel 1 (
    echo Node.js 20 or later is required to start JALATIRTHA.
    pause
    exit /b 1
)
node.exe server.cjs --open-browser
set "JALATIRTHA_EXIT_CODE=%errorlevel%"
if not "%JALATIRTHA_EXIT_CODE%"=="0" pause
exit /b %JALATIRTHA_EXIT_CODE%
