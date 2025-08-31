@echo off
chcp 65001 >nul
echo ========================================
echo        Auto Fix Application Launcher
echo ========================================
echo.

echo Checking if application is built...
cd /d "%~dp0dist-new\win-unpacked" 2>nul
if exist "Auto Fix.exe" (
    echo Found built application.
    echo.
    echo Starting Auto Fix application...
    start "" "Auto Fix.exe"
    echo Application started successfully!
    timeout /t 2 /nobreak >nul
) else (
    echo Error: Auto Fix.exe not found!
    echo.
    echo Please build the application first by running:
    echo npm run build:desktop
    echo.
    echo Or run the development version with:
    echo npm start
    echo.
    pause
)
