#!/bin/bash

echo "Starting GRPC Filtering Service Demo..."
echo "======================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Node.js is not installed. Please install Node.js >= 16.0.0"
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "npm is not installed. Please install npm"
    exit 1
fi

# Install dependencies if not already installed
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi

echo ""
echo "Starting services..."
echo "Producer service will run on port 5000"
echo "Consumer service will run on port 3000"
echo ""
echo "Press Ctrl+C to stop both services"
echo ""

# Start Producer service in the background
npm run start:producer &
PRODUCER_PID=$!

# Wait a bit for producer to start
sleep 3

# Start Consumer service in the background
npm run start:consumer &
CONSUMER_PID=$!

# Function to cleanup processes
cleanup() {
    echo ""
    echo "Stopping services..."
    kill $PRODUCER_PID 2>/dev/null
    kill $CONSUMER_PID 2>/dev/null
    exit 0
}

# Set up trap to catch Ctrl+C
trap cleanup SIGINT

# Wait for both processes
wait $PRODUCER_PID $CONSUMER_PID 