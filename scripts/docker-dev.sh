#!/bin/bash
# Docker Dev Script - Build and start all services in Docker
# Compatible with macOS, Linux, and Windows (Git Bash/WSL)

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR/.."

NO_BUILD=false
REBUILD=false

# Parse arguments
while [[ $# -gt 0 ]]; do
    case $1 in
        --no-build)
            NO_BUILD=true
            shift
            ;;
        --rebuild)
            REBUILD=true
            shift
            ;;
        *)
            echo "Unknown option: $1"
            echo "Usage: $0 [--no-build] [--rebuild]"
            exit 1
            ;;
    esac
done

echo "====================================="
echo "   Flowstarter Docker Dev"
echo "====================================="
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "ERROR: Docker is not running!"
    echo "Please start Docker Desktop and try again."
    exit 1
fi

if [ "$REBUILD" = true ]; then
    echo "[1/3] Stopping existing containers..."
    docker-compose down
    echo ""
fi

if [ "$NO_BUILD" = false ]; then
    echo "[2/3] Building Docker image..."
    echo "This may take a few minutes on first build..."
    echo ""
    
    docker-compose build
    
    echo ""
    echo "Build completed successfully!"
    echo ""
fi

echo "[3/3] Starting containers..."
docker-compose up -d

echo ""
echo "====================================="
echo "Services are running!"
echo "====================================="
echo ""
echo "MCP Server: http://localhost:3001"
echo "Showcase:   http://localhost:3001 (static)"
echo ""
echo "View logs:    docker-compose logs -f"
echo "Stop:         docker-compose down"
echo "Restart:      docker-compose restart"
echo ""
