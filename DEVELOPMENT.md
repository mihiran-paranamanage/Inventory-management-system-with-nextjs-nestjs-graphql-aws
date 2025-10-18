# Local Development Guide

Guide for running the Inventory Management System locally.

## Prerequisites

- Node.js 18+ and npm
- Git

## Initial Setup

### 1. Clone and Install

```bash
# Navigate to project root
cd /Users/mihiran/MyFolder/MyProjects/inventory-system

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Install infrastructure dependencies (for deployment)
cd ../infrastructure
npm install
```

### 2. Set Up Environment Variables

**Backend (.env):**
```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```env
NODE_ENV=development
PORT=3001
AWS_REGION=us-east-1
DYNAMODB_TABLE_NAME=inventory-products
# Leave DYNAMODB_ENDPOINT commented out to use real AWS DynamoDB
# Or use DynamoDB Local (see below)
```

**Frontend (.env.local):**
```bash
cd frontend
cp .env.example .env.local
```

Edit `frontend/.env.local`:
```env
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:3001/graphql
```

## Running the Application

### Option 1: Using AWS DynamoDB (Recommended for Testing)

You need AWS credentials configured:

```bash
# Configure AWS CLI
aws configure
```

**Start Backend:**
```bash
cd backend
npm run start:dev
```

The GraphQL playground will be available at: http://localhost:3001/graphql

**Start Frontend:**
```bash
cd frontend
npm run dev
```

The application will be available at: http://localhost:3000

### Option 2: Using DynamoDB Local

**Install and Start DynamoDB Local:**

```bash
# Download DynamoDB Local
mkdir -p ~/dynamodb-local
cd ~/dynamodb-local
curl -O https://s3.us-west-2.amazonaws.com/dynamodb-local/dynamodb_local_latest.tar.gz
tar -xvzf dynamodb_local_latest.tar.gz

# Start DynamoDB Local
java -Djava.library.path=./DynamoDBLocal_lib -jar DynamoDBLocal.jar -sharedDb
```

**Create Local Table:**

```bash
aws dynamodb create-table \
  --table-name inventory-products \
  --attribute-definitions \
    AttributeName=productId,AttributeType=S \
    AttributeName=productCode,AttributeType=S \
    AttributeName=productName,AttributeType=S \
  --key-schema AttributeName=productId,KeyType=HASH \
  --billing-mode PAY_PER_REQUEST \
  --global-secondary-indexes \
    "[{\"IndexName\":\"ProductCodeIndex\",\"KeySchema\":[{\"AttributeName\":\"productCode\",\"KeyType\":\"HASH\"}],\"Projection\":{\"ProjectionType\":\"ALL\"}},{\"IndexName\":\"ProductNameIndex\",\"KeySchema\":[{\"AttributeName\":\"productName\",\"KeyType\":\"HASH\"}],\"Projection\":{\"ProjectionType\":\"ALL\"}}]" \
  --endpoint-url http://localhost:8000
```

**Update Backend .env:**
```env
DYNAMODB_ENDPOINT=http://localhost:8000
```

Then start backend and frontend as above.

## Development Workflow

### Backend Development

The backend uses NestJS with hot-reload:

```bash
cd backend
npm run start:dev
```

- GraphQL Playground: http://localhost:3001/graphql
- API logs will appear in the terminal
- File changes will automatically reload the server

### Frontend Development

The frontend uses Next.js with Fast Refresh:

```bash
cd frontend
npm run dev
```

- App: http://localhost:3000
- Changes to React components will hot-reload automatically
- Changes to GraphQL queries require a page refresh

### Making Changes

**Adding a new GraphQL field:**

1. Update `backend/src/product/entities/product.entity.ts`
2. Update resolver if needed in `backend/src/product/product.resolver.ts`
3. Update service logic in `backend/src/product/product.service.ts`
4. Update frontend GraphQL queries in `frontend/src/graphql/queries.ts`
5. Update TypeScript types in `frontend/src/types/product.ts`
6. Update UI components as needed

**Adding a new component:**

1. Create component in `frontend/src/components/`
2. Import and use in pages or other components
3. Add tests in `frontend/src/test/`

## Testing

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm run test:cov
```

### Frontend Tests

```bash
cd frontend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm run test:coverage
```

## GraphQL Playground Examples

Once the backend is running, visit http://localhost:3001/graphql

### Query all products

```graphql
query {
  getAllProducts {
    productId
    productName
    productCode
    cost
    sellingPrice
    quantity
    createdDate
    updatedDate
  }
}
```

### Search products

```graphql
query {
  getAllProducts(searchTerm: "test") {
    productId
    productName
    productCode
    quantity
  }
}
```

### Add a product

```graphql
mutation {
  addProduct(input: {
    productName: "MacBook Pro"
    productCode: "MBP001"
    cost: 1500.00
    sellingPrice: 2000.00
    quantity: 10
  }) {
    productId
    productName
    productCode
    quantity
    createdDate
  }
}
```

### Sell a product

```graphql
mutation {
  sellProduct(productId: "your-product-id-here") {
    productId
    productName
    quantity
    updatedDate
  }
}
```

### Add stock

```graphql
mutation {
  addStock(productId: "your-product-id-here") {
    productId
    productName
    quantity
    updatedDate
  }
}
```

## Debugging

### Backend Debugging

**VSCode Launch Configuration:**

Create `.vscode/launch.json`:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug NestJS",
      "runtimeExecutable": "npm",
      "runtimeArgs": ["run", "start:debug"],
      "cwd": "${workspaceFolder}/backend",
      "console": "integratedTerminal",
      "restart": true,
      "protocol": "inspector"
    }
  ]
}
```

Then run with F5 or Debug menu.

### Frontend Debugging

**Chrome DevTools:**
- Open http://localhost:3000
- Open Chrome DevTools (F12)
- Use React Developer Tools extension
- Set breakpoints in Sources tab

**VSCode Debugging:**
- Install "Debugger for Chrome" extension
- Set breakpoints in your .tsx files
- Start debugging with F5

### Common Issues

**Port already in use:**
```bash
# Kill process on port 3001 (backend)
lsof -ti:3001 | xargs kill -9

# Kill process on port 3000 (frontend)
lsof -ti:3000 | xargs kill -9
```

**DynamoDB connection issues:**
- Verify AWS credentials: `aws sts get-caller-identity`
- Check region matches in .env
- For DynamoDB Local, ensure it's running on port 8000

**Module not found errors:**
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install
```

**GraphQL schema errors:**
- Restart backend server
- Clear browser cache
- Check for syntax errors in .graphql or entity files

## Code Quality

### Linting

```bash
# Backend
cd backend
npm run lint

# Frontend
cd frontend
npm run lint
```

### Formatting

```bash
# Backend
cd backend
npm run format

# Frontend (with Prettier)
cd frontend
npx prettier --write "src/**/*.{ts,tsx}"
```

## Database Management

### View DynamoDB Data (AWS)

```bash
# Scan table
aws dynamodb scan --table-name inventory-products

# Get item
aws dynamodb get-item \
  --table-name inventory-products \
  --key '{"productId": {"S": "your-id"}}'

# Delete item
aws dynamodb delete-item \
  --table-name inventory-products \
  --key '{"productId": {"S": "your-id"}}'
```

### View DynamoDB Local Data

```bash
# Scan local table
aws dynamodb scan \
  --table-name inventory-products \
  --endpoint-url http://localhost:8000
```

## Performance Tips

### Backend
- Use DynamoDB batch operations for multiple items
- Implement caching with Redis (optional enhancement)
- Enable CloudWatch metrics in production

### Frontend
- Use React.memo for expensive components
- Implement pagination for large product lists
- Use Apollo Client caching effectively

## Next Steps

After getting the application running:

1. Try adding sample products through the UI
2. Test the search functionality
3. Explore the GraphQL playground
4. Run the test suites
5. Make a small change and see hot-reload in action
6. Review the code structure and architecture

## Getting Help

- Check the main README.md for project overview
- See DEPLOYMENT.md for production deployment
- Review error logs in the terminal
- Check CloudWatch Logs (if using AWS DynamoDB)
