# GRPC Filtering Service

A simple demonstration of GRPC communication between two NestJS microservices. The Producer service reads user data from a JSON file, filters users based on age criteria (age > 18), and sends the filtered list to the Consumer service via GRPC.

## 🚀 Quick Start

### Docker (Recommended)
```bash
# Clone and navigate to the project
git clone <repository-url>
cd GRPC-project

# Start with Docker (easiest way)
./docker-start.sh        # Unix/Linux/Mac
docker-start.bat         # Windows

# Or manually
docker-compose up --build
```

### Local Development
```bash
# Install dependencies
npm install

# Start Producer service (Terminal 1)
npm run start:producer

# Start Consumer service (Terminal 2)  
npm run start:consumer
```

### Test the Service
```bash
# Test the API
curl http://localhost:3000/users

# Or visit in browser
http://localhost:3000/users
```

## ✨ Features

- **🐳 Dockerized** - One-command deployment with Docker Compose
- **⚡ GRPC Communication** - Fast binary protocol between services
- **🔄 Hot Reloading** - Development mode with auto-restart
- **🏥 Health Checks** - Built-in service monitoring
- **📦 Single Package** - Unified dependency management
- **🌐 Network Isolation** - Secure container networking

## Project Structure

```
GRPC-project/
├── proto/
│   └── users.proto                 # GRPC service definition
├── src/
│   ├── shared/
│   │   └── interfaces/
│   │       └── user.interface.ts   # Shared type definitions
│   ├── producer/                   # Producer microservice
│   │   ├── data/
│   │   │   └── users.json         # User data file
│   │   ├── user/
│   │   │   ├── user.controller.ts  # GRPC controller
│   │   │   ├── user.service.ts     # Business logic
│   │   │   └── user.module.ts      # User module
│   │   ├── app.module.ts          # Producer app module
│   │   ├── main.ts                # Producer bootstrap
│   │   └── tsconfig.app.json      # Producer TypeScript config
│   └── consumer/                   # Consumer microservice
│       ├── client/
│       │   ├── client.service.ts   # GRPC client
│       │   └── client.module.ts    # Client module
│       ├── app.controller.ts       # HTTP controller
│       ├── app.service.ts          # App service
│       ├── app.module.ts           # Consumer app module
│       ├── demo.service.ts         # Demo service
│       ├── main.ts                 # Consumer bootstrap
│       └── tsconfig.app.json       # Consumer TypeScript config
├── package.json                    # Single package.json for everything
├── nest-cli.json                   # NestJS CLI configuration
└── tsconfig.json                   # Main TypeScript configuration
```

## Services Overview

### Producer Service (Port 5000)
- **Purpose**: Reads user data, filters users with age > 18, serves data via GRPC
- **Protocol**: GRPC
- **Functionality**:
  - Reads `users.json` file
  - Filters users where age > 18
  - Exposes `GetFilteredUsers` RPC method

### Consumer Service (Port 3000)
- **Purpose**: Consumes filtered user data from Producer service
- **Protocol**: HTTP (for external access) + GRPC (for internal communication)
- **Functionality**:
  - Connects to Producer service via GRPC
  - Exposes HTTP endpoint `/users`
  - Logs filtered users to console

## Prerequisites

### For Local Development:
- Node.js >= 16.0.0
- npm >= 7.0.0

### For Docker Deployment:
- Docker >= 20.10.0
- Docker Compose >= 2.0.0

## Installation and Setup

You can run this project in two ways: locally with Node.js or using Docker containers.

## 🐳 Option 1: Docker Deployment (Recommended)

This is the easiest way to run the services. Docker handles all dependencies and networking automatically.

### Quick Start with Docker

**For Unix/Linux/Mac:**
```bash
./docker-start.sh
```

**For Windows:**
```cmd
docker-start.bat
```

**Or manually:**
```bash
# Build and start all services
docker-compose up --build

# Run in detached mode (background)
docker-compose up --build -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f
```

### Docker Development Mode

For development with hot reloading:
```bash
# Start development containers with volume mounting
docker-compose -f docker-compose.dev.yml up --build

# Stop development containers
docker-compose -f docker-compose.dev.yml down
```

## 🛠️ Option 2: Local Development

### 1. Install Dependencies

From the root directory, install all dependencies with a single command:

```bash
npm install
```

That's it! The unified package.json contains all dependencies for both services.

### 2. Start the Services

You have multiple options to start both services:

#### Option A: Use the convenient startup scripts (Recommended)

**For Unix/Linux/Mac:**
```bash
./start-services.sh
```

**For Windows:**
```cmd
start-services.bat
```

#### Option B: Start services manually in separate terminals

**Terminal 1 - Start Producer Service:**
```bash
npm run start:producer
```

**Terminal 2 - Start Consumer Service:**
```bash
npm run start:consumer
```

#### Option C: Use development mode with auto-reload

**Terminal 1 - Producer Service (Development mode):**
```bash
npm run start:dev:producer
```

**Terminal 2 - Consumer Service (Development mode):**
```bash
npm run start:dev:consumer
```

### 3. Test the Application

Once both services are running (either with Docker or locally):

1. **Via HTTP Request:**
   ```bash
   curl http://localhost:3000/users
   ```

2. **Via Browser:**
   Open your browser and go to: `http://localhost:3000/users`

3. **Check Console Output:**
   The Consumer service console will display the filtered users.

4. **Docker Logs (if using Docker):**
   ```bash
   # View all logs
   docker-compose logs
   
   # Follow logs in real-time
   docker-compose logs -f
   
   # View specific service logs
   docker-compose logs consumer
   docker-compose logs producer
   ```

## Expected Output

When you access the `/users` endpoint, you should see the filtered users in the Consumer service console:

```
Filtered Users: [
  { "id": 1, "name": "Alice", "age": 25 },
  { "id": 3, "name": "Charlie", "age": 30 },
  { "id": 5, "name": "Eve", "age": 22 },
  { "id": 7, "name": "Grace", "age": 28 },
  { "id": 8, "name": "Henry", "age": 19 },
  { "id": 10, "name": "Jack", "age": 35 }
]
```

## User Data

The `src/producer/data/users.json` file contains:

```json
[
  { "id": 1, "name": "Alice", "age": 25 },
  { "id": 2, "name": "Bob", "age": 17 },
  { "id": 3, "name": "Charlie", "age": 30 },
  { "id": 4, "name": "Diana", "age": 16 },
  { "id": 5, "name": "Eve", "age": 22 },
  { "id": 6, "name": "Frank", "age": 15 },
  { "id": 7, "name": "Grace", "age": 28 },
  { "id": 8, "name": "Henry", "age": 19 },
  { "id": 9, "name": "Ivy", "age": 14 },
  { "id": 10, "name": "Jack", "age": 35 }
]
```

Only users with age > 18 will be returned by the Producer service.

## GRPC Service Definition

The `proto/users.proto` file defines the GRPC service:

```protobuf
syntax = "proto3";

package user;

service UserService {
  rpc GetFilteredUsers (FilterRequest) returns (FilterResponse);
}

message FilterRequest {
  int32 min_age = 1;
}

message FilterResponse {
  repeated User users = 1;
}

message User {
  int32 id = 1;
  string name = 2;
  int32 age = 3;
}
```

## Troubleshooting

### Common Issues:

1. **Port Already in Use:**
   - Make sure ports 3000 and 5000 are available
   - Kill any existing processes using these ports

2. **Producer Service Not Found:**
   - Ensure the Producer service is running before starting the Consumer
   - Check that the Producer is listening on port 5000

3. **Dependencies Issues:**
   - **Local:** Run `npm install` in the root directory, ensure Node.js >= 16
   - **Docker:** Rebuild containers with `docker-compose up --build`

4. **GRPC Connection Issues:**
   - **Local:** Verify both services are running, check firewall settings
   - **Docker:** Services communicate via internal network, check container logs
   - Ensure the proto file path is correct

5. **Docker Issues:**
   - Ensure Docker Desktop is running
   - Check available disk space and memory
   - Try: `docker-compose down && docker-compose up --build`
   - Clean rebuild: `docker system prune -a` (removes all unused images)

### Checking Service Status:

**Local Development:**
- **Producer Service:** Should show "Producer service is listening on port 5000"
- **Consumer Service:** Should show "Consumer service is running on http://localhost:3000"

**Docker Deployment:**
- Check container status: `docker-compose ps`
- Check service health: `docker-compose logs`
- Both services should show as "healthy" in Docker status

## Development

- **Producer Service:** Runs on port 5000 (GRPC)
- **Consumer Service:** Runs on port 3000 (HTTP + GRPC client)
- **Development Mode:** Use `npm run start:dev` for auto-reload during development
- **Build:** Use `npm run build` to compile TypeScript to JavaScript

## Architecture

### Local Development
```
Browser/Client
      ↓ HTTP
Consumer Service (Port 3000)
      ↓ GRPC
Producer Service (Port 5000)
      ↓ File System
users.json
```

### Docker Deployment
```
Browser/Client
      ↓ HTTP (localhost:3000)
┌─────────────────────────────────────┐
│           Docker Network            │
│  ┌─────────────┐  GRPC   ┌────────── │
│  │  Consumer   │ ──────► │ Producer  │
│  │ Container   │         │Container  │
│  │ (port 3000) │         │(port 5000)│
│  └─────────────┘         └───────────│
└─────────────────────────────────────┘
```

**Key Benefits of Docker Deployment:**
- **Isolated environments** - No dependency conflicts
- **Consistent deployment** - Same environment everywhere
- **Easy scaling** - Can run multiple instances
- **Network isolation** - Services communicate via internal network
- **Health monitoring** - Built-in health checks
- **One-command deployment** - `docker-compose up`

The Consumer service acts as a gateway, providing an HTTP interface while communicating with the Producer service via GRPC for data processing. 