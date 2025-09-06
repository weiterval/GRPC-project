# Multi-stage Dockerfile for GRPC Filtering Services
# Build stage
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY tsconfig*.json ./
COPY nest-cli.json ./

# Install all dependencies (including dev dependencies for building)
RUN npm ci

# Copy source code and proto files
COPY src/ ./src/
COPY proto/ ./proto/

# Build both services
RUN npm run build

# Production stage for Producer service
FROM node:18-alpine AS producer

# Install netcat for healthcheck
RUN apk add --no-cache netcat-openbsd

WORKDIR /app

# Copy package files and install only production dependencies
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy built application and proto files
COPY --from=builder /app/dist/ ./dist/
COPY --from=builder /app/proto/ ./proto/
COPY --from=builder /app/src/producer/data/ ./src/producer/data/

# Expose GRPC port
EXPOSE 5000

# Set environment
ENV NODE_ENV=production

# Start producer service
CMD ["npm", "run", "start:prod:producer"]

# Production stage for Consumer service
FROM node:18-alpine AS consumer

# Install wget for healthcheck
RUN apk add --no-cache wget

WORKDIR /app

# Copy package files and install only production dependencies
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy built application and proto files
COPY --from=builder /app/dist/ ./dist/
COPY --from=builder /app/proto/ ./proto/

# Expose HTTP port
EXPOSE 3000

# Set environment
ENV NODE_ENV=production

# Start consumer service
CMD ["npm", "run", "start:prod:consumer"] 