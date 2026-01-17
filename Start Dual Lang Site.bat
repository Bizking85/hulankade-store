@echo off
echo Starting Hulankade Dual Language Version...
cd "Hulankade_Dual_Lang"

echo Installing dependencies (this may take a minute)...
call npm install

echo Starting Server...
call npm run dev
pause
