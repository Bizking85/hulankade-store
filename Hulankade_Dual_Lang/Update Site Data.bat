@echo off
echo Syncing Product Data from Excel...

:: Change directory to the folder where this script is located
cd /d "%~dp0"

:: Run the sync script
node scripts/sync-excel.cjs

echo.
echo ========================================================
echo   Sync Complete!
echo   If the server is running, the site will update automatically.
echo ========================================================
echo.
pause
