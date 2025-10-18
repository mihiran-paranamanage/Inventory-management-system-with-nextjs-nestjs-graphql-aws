#!/bin/bash

# Inventory System Setup Script
# This script helps you set up the development environment

set -e

echo "🚀 Inventory Management System - Setup Script"
echo "=============================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install Node.js 18+ and try again.${NC}"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo -e "${RED}❌ Node.js version 18 or higher is required. Current version: $(node -v)${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Node.js $(node -v) detected${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed.${NC}"
    exit 1
fi

echo -e "${GREEN}✓ npm $(npm -v) detected${NC}"
echo ""

# Function to install dependencies
install_dependencies() {
    local dir=$1
    local name=$2
    
    echo "📦 Installing $name dependencies..."
    cd "$dir"
    
    if [ -f "package.json" ]; then
        npm install
        echo -e "${GREEN}✓ $name dependencies installed${NC}"
    else
        echo -e "${YELLOW}⚠ No package.json found in $dir${NC}"
    fi
    
    cd - > /dev/null
    echo ""
}

# Get the script directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Install backend dependencies
install_dependencies "$SCRIPT_DIR/backend" "Backend"

# Install frontend dependencies
install_dependencies "$SCRIPT_DIR/frontend" "Frontend"

# Install infrastructure dependencies
install_dependencies "$SCRIPT_DIR/infrastructure" "Infrastructure"

# Setup environment files
echo "⚙️  Setting up environment files..."

# Backend .env
if [ ! -f "$SCRIPT_DIR/backend/.env" ]; then
    cp "$SCRIPT_DIR/backend/.env.example" "$SCRIPT_DIR/backend/.env"
    echo -e "${GREEN}✓ Created backend/.env${NC}"
else
    echo -e "${YELLOW}⚠ backend/.env already exists${NC}"
fi

# Frontend .env.local
if [ ! -f "$SCRIPT_DIR/frontend/.env.local" ]; then
    cp "$SCRIPT_DIR/frontend/.env.example" "$SCRIPT_DIR/frontend/.env.local"
    echo -e "${GREEN}✓ Created frontend/.env.local${NC}"
else
    echo -e "${YELLOW}⚠ frontend/.env.local already exists${NC}"
fi

echo ""
echo "=============================================="
echo -e "${GREEN}✅ Setup completed successfully!${NC}"
echo "=============================================="
echo ""
echo "📖 Next Steps:"
echo ""
echo "1. Configure AWS credentials (if using AWS DynamoDB):"
echo "   aws configure"
echo ""
echo "2. Start the backend:"
echo "   cd backend"
echo "   npm run start:dev"
echo ""
echo "3. In a new terminal, start the frontend:"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "4. Open your browser:"
echo "   http://localhost:3000"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Project overview"
echo "   - DEVELOPMENT.md - Development guide"
echo "   - DEPLOYMENT.md - Deployment guide"
echo "   - API.md - API documentation"
echo "   - ARCHITECTURE.md - Architecture details"
echo ""
echo "Happy coding! 🎉"
