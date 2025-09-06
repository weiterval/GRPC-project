@echo off
echo 🐳 Starting GRPC Filtering Services with Docker...
echo =================================================

REM Check if Docker is running
docker info >nul 2>&1
if errorlevel 1 (
    echo ❌ Docker is not running. Please start Docker Desktop first.
    pause
    exit /b 1
)

REM Check if docker-compose is available
docker-compose --version >nul 2>&1
if errorlevel 1 (
    echo ❌ docker-compose is not available. Please install Docker Desktop.
    pause
    exit /b 1
)

echo 🔨 Building and starting services...
docker-compose up --build

echo.
echo 🎉 Services are running!
echo 📊 Producer service (GRPC): http://localhost:5000
echo 🌐 Consumer service (HTTP): http://localhost:3000
echo 🧪 Test the API: curl http://localhost:3000/users
echo.
echo To stop services: docker-compose down
pause 