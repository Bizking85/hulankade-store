@echo off
echo Starting Hulankade Online Store...

:: Change directory to the folder where this script is located
cd /d "%~dp0"

:: Open a new command prompt window to run the development server
:: This keeps the server running in the background/separate window
start "Hulankade Server" cmd /k "npm run dev"

:: Browser will open automatically via Vite config
exit
