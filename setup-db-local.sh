#!/bin/bash

# DynamoDB Local Table Setup Script

set -e

echo "🗄️  Setting up DynamoDB Local table..."
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m'

# Check if DynamoDB Local is running
if ! curl -s http://localhost:8000 > /dev/null 2>&1; then
    echo -e "${RED}❌ DynamoDB Local is not running on port 8000${NC}"
    echo ""
    echo "Please start DynamoDB Local first:"
    echo ""
    echo "Option 1 - Using Docker:"
    echo "  docker run -p 8000:8000 amazon/dynamodb-local"
    echo ""
    echo "Option 2 - Using JAR file:"
    echo "  java -Djava.library.path=./DynamoDBLocal_lib -jar DynamoDBLocal.jar -sharedDb -port 8000"
    echo ""
    exit 1
fi

echo -e "${GREEN}✓ DynamoDB Local is running${NC}"

# Check if table already exists
TABLE_EXISTS=$(aws dynamodb list-tables --endpoint-url http://localhost:8000 --output json 2>/dev/null | grep -c "inventory-products" || true)

if [ "$TABLE_EXISTS" -gt 0 ]; then
    echo -e "${YELLOW}⚠ Table 'inventory-products' already exists${NC}"
    read -p "Do you want to delete and recreate it? (y/N) " -n 1 -r
    echo
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        echo "Deleting existing table..."
        aws dynamodb delete-table \
            --table-name inventory-products \
            --endpoint-url http://localhost:8000 > /dev/null 2>&1
        echo "Waiting for table to be deleted..."
        sleep 2
    else
        echo -e "${GREEN}✓ Using existing table${NC}"
        exit 0
    fi
fi

echo "Creating table 'inventory-products'..."

# Create the table
aws dynamodb create-table \
    --table-name inventory-products \
    --attribute-definitions \
        AttributeName=productId,AttributeType=S \
        AttributeName=productCode,AttributeType=S \
        AttributeName=productName,AttributeType=S \
    --key-schema \
        AttributeName=productId,KeyType=HASH \
    --billing-mode PAY_PER_REQUEST \
    --global-secondary-indexes \
        "IndexName=ProductCodeIndex,KeySchema=[{AttributeName=productCode,KeyType=HASH}],Projection={ProjectionType=ALL}" \
        "IndexName=ProductNameIndex,KeySchema=[{AttributeName=productName,KeyType=HASH}],Projection={ProjectionType=ALL}" \
    --endpoint-url http://localhost:8000 > /dev/null 2>&1

echo -e "${GREEN}✓ Table created successfully!${NC}"
echo ""

# Verify table
echo "Verifying table..."
aws dynamodb describe-table \
    --table-name inventory-products \
    --endpoint-url http://localhost:8000 \
    --query "Table.{Name:TableName,Status:TableStatus,ItemCount:ItemCount}" \
    --output table

echo ""
echo -e "${GREEN}✅ DynamoDB Local setup complete!${NC}"
echo ""
echo "You can now start the backend:"
echo "  cd backend && npm run start:dev"
