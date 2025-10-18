#!/bin/bash

# Start the Inventory System Locally
# This script starts DynamoDB Local, Backend, and Frontend

set -e

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}"
echo "═══════════════════════════════════════════"
echo "  Inventory System - Local Development"
echo "═══════════════════════════════════════════"
echo -e "${NC}"

# Get script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Function to check if a command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Function to check if port is in use
port_in_use() {
    lsof -i :"$1" >/dev/null 2>&1
}

# Check prerequisites
echo "Checking prerequisites..."

if ! command_exists node; then
    echo -e "${RED}❌ Node.js is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Node.js $(node -v)${NC}"

if ! command_exists npm; then
    echo -e "${RED}❌ npm is not installed${NC}"
    exit 1
fi
echo -e "${GREEN}✓ npm $(npm -v)${NC}"

if ! command_exists aws; then
    echo -e "${RED}❌ AWS CLI is not installed${NC}"
    echo "  Install it for DynamoDB Local table creation"
    echo "  brew install awscli  # on macOS"
    exit 1
fi
echo -e "${GREEN}✓ AWS CLI${NC}"

echo ""

# Check if dependencies are installed
echo "Checking dependencies..."

if [ ! -d "$SCRIPT_DIR/backend/node_modules" ]; then
    echo -e "${YELLOW}⚠ Backend dependencies not installed${NC}"
    echo "  Installing backend dependencies..."
    cd "$SCRIPT_DIR/backend"
    npm install
fi

if [ ! -d "$SCRIPT_DIR/frontend/node_modules" ]; then
    echo -e "${YELLOW}⚠ Frontend dependencies not installed${NC}"
    echo "  Installing frontend dependencies..."
    cd "$SCRIPT_DIR/frontend"
    npm install
fi

cd "$SCRIPT_DIR"

echo -e "${GREEN}✓ Dependencies installed${NC}"
echo ""

# Check environment files
echo "Checking environment files..."

if [ ! -f "$SCRIPT_DIR/backend/.env" ]; then
    echo -e "${YELLOW}⚠ Creating backend/.env from template${NC}"
    cp "$SCRIPT_DIR/backend/.env.example" "$SCRIPT_DIR/backend/.env"
fi

if [ ! -f "$SCRIPT_DIR/frontend/.env.local" ]; then
    echo -e "${YELLOW}⚠ Creating frontend/.env.local from template${NC}"
    cp "$SCRIPT_DIR/frontend/.env.example" "$SCRIPT_DIR/frontend/.env.local"
fi

echo -e "${GREEN}✓ Environment files ready${NC}"
echo ""

# Check DynamoDB Local
echo "Checking DynamoDB Local..."

if ! curl -s http://localhost:8000 > /dev/null 2>&1; then
    echo -e "${YELLOW}⚠ DynamoDB Local is not running${NC}"
    echo ""
    echo "Please start DynamoDB Local in a separate terminal:"
    echo ""
    echo -e "${BLUE}Option 1 - Using Docker (Recommended):${NC}"
    echo "  docker run -p 8000:8000 amazon/dynamodb-local"
    echo ""
    echo -e "${BLUE}Option 2 - Using JAR file:${NC}"
    echo "  java -Djava.library.path=./DynamoDBLocal_lib -jar DynamoDBLocal.jar -sharedDb -port 8000"
    echo ""
    echo -e "${YELLOW}After starting DynamoDB Local, run this script again.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ DynamoDB Local is running on port 8000${NC}"

# Check if table exists
TABLE_EXISTS=$(aws dynamodb list-tables --endpoint-url http://localhost:8000 --output json 2>/dev/null | grep -c "inventory-products" || true)

if [ "$TABLE_EXISTS" -eq 0 ]; then
    echo -e "${YELLOW}⚠ Table 'inventory-products' does not exist${NC}"
    echo "  Creating table..."
    ./setup-db-local.sh
else
    echo -e "${GREEN}✓ Table 'inventory-products' exists${NC}"
fi

echo ""

# Start backend
echo -e "${BLUE}Starting Backend...${NC}"
cd "$SCRIPT_DIR/backend"

if port_in_use 3001; then
    echo -e "${YELLOW}⚠ Port 3001 is already in use${NC}"
    echo "  Backend might already be running, or another process is using the port"
else
    echo "  Backend will start on http://localhost:3001"
    echo "  GraphQL Playground: http://localhost:3001/graphql"
    npm run start:dev &
    BACKEND_PID=$!
    echo -e "${GREEN}✓ Backend starting (PID: $BACKEND_PID)${NC}"
fi

# Wait a bit for backend to start
sleep 3

echo ""

# Start frontend
echo -e "${BLUE}Starting Frontend...${NC}"
cd "$SCRIPT_DIR/frontend"

if port_in_use 3000; then
    echo -e "${YELLOW}⚠ Port 3000 is already in use${NC}"
    echo "  Frontend might already be running, or another process is using the port"
else
    echo "  Frontend will start on http://localhost:3000"
    npm run dev &
    FRONTEND_PID=$!
    echo -e "${GREEN}✓ Frontend starting (PID: $FRONTEND_PID)${NC}"
fi

echo ""
echo -e "${GREEN}"
echo "═══════════════════════════════════════════"
echo "  ✅ Inventory System is Starting!"
echo "═══════════════════════════════════════════"
echo -e "${NC}"
echo ""
echo "📍 Application URLs:"
echo "   Frontend:    http://localhost:3000"
echo "   Backend API: http://localhost:3001/graphql"
echo "   DynamoDB:    http://localhost:8000"
echo ""
echo "📝 Tips:"
echo "   - Check terminal output for any errors"
echo "   - Backend logs will show GraphQL operations"
echo "   - Frontend will auto-reload on file changes"
echo "   - Use Ctrl+C to stop (in respective terminals)"
echo ""
echo "🔍 Troubleshooting:"
echo "   - Backend not starting? Check backend/.env"
echo "   - Frontend errors? Check frontend/.env.local"
echo "   - Connection errors? Ensure DynamoDB Local is running"
echo ""
echo -e "${GREEN}Happy Coding! 🚀${NC}"

# Keep script running
wait
