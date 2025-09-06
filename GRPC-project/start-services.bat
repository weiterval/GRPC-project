@echo off
echo Starting GRPC Filtering Service Demo...
echo =======================================

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo Node.js is not installed. Please install Node.js >= 16.0.0
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo npm is not installed. Please install npm
    pause
    exit /b 1
)

REM Install dependencies if not already installed
if not exist "node_modules" (
    echo Installing dependencies...
    npm install
)

echo.
echo Starting services...
echo Producer service will run on port 5000
echo Consumer service will run on port 3000
echo.
echo Press Ctrl+C to stop both services
echo.

REM Start Producer service
echo Starting Producer service...
start "Producer Service" cmd /k "npm run start:producer"

REM Wait a bit for producer to start
timeout /t 3 /nobreak >nul

REM Start Consumer service
echo Starting Consumer service...
start "Consumer Service" cmd /k "npm run start:consumer"

echo.
echo Both services are starting in separate windows.
echo Check the console outputs for status.
echo.
echo To test the application:
echo 1. Visit http://localhost:3000/users in your browser
echo 2. Or run: curl http://localhost:3000/users
echo.
pause 