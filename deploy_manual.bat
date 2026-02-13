
@echo off
echo ==========================================
echo Starting Manual Deployment
echo ==========================================

REM Ensure we are in the project root
if not exist ".next\standalone" (
    echo Error: .next\standalone folder not found. Please run 'npm run build' first.
    pause
    exit /b
)

echo.
echo 1. Copying Public files...
xcopy /E /I /Y "public" ".next\standalone\public"

echo.
echo 2. Copying Static assets (.next/static)...
mkdir ".next\standalone\.next\static"
xcopy /E /I /Y ".next\static" ".next\standalone\.next\static"

echo.
echo 3. Starting Production Server...
echo Access the application at http://localhost:3000
echo.

set PORT=3000
node .next\standalone\server.js

pause
