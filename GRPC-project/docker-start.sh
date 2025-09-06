#!/bin/bash

echo "🐳 Starting GRPC Filtering Services with Docker..."
echo "================================================="

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker first."
    exit 1
fi

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose is not installed. Please install docker-compose."
    exit 1
fi

echo "🔨 Building and starting services..."
docker-compose up --build

echo "🎉 Services are running!"
echo "📊 Producer service (GRPC): http://localhost:5000"
echo "🌐 Consumer service (HTTP): http://localhost:3000"
echo "🧪 Test the API: curl http://localhost:3000/users"
echo ""
echo "To stop services: docker-compose down" 