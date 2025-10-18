# Local Development with DynamoDB Local

## Quick Setup for Local Development (No AWS Required!)

This guide shows you how to run the entire application locally without AWS credentials.

## Prerequisites

- Node.js 18+
- Java Runtime Environment (for DynamoDB Local)

## Setup Steps

### 1. Install Dependencies

```bash
# Run the setup script
./setup.sh

# Or manually:
cd backend && npm install
cd ../frontend && npm install
```

### 2. Install and Start DynamoDB Local

**Option A: Using Docker (Recommended)**

```bash
docker run -p 8000:8000 amazon/dynamodb-local
```

**Option B: Manual Installation**

```bash
# Download DynamoDB Local
mkdir -p ~/dynamodb-local
cd ~/dynamodb-local
curl -O https://s3.us-west-2.amazonaws.com/dynamodb-local/dynamodb_local_latest.tar.gz
tar -xvzf dynamodb_local_latest.tar.gz

# Start DynamoDB Local
java -Djava.library.path=./DynamoDBLocal_lib -jar DynamoDBLocal.jar -sharedDb -port 8000
```

Keep this terminal running!

### 3. Create Local DynamoDB Table

In a new terminal:

```bash
cd /Users/mihiran/MyFolder/MyProjects/inventory-system
npm run db:setup
```

This will create the products table locally.

### 4. Configure Backend for Local Development

The backend is already configured to use DynamoDB Local when the endpoint is set.

Edit `backend/.env`:
```env
NODE_ENV=development
PORT=3001
AWS_REGION=us-east-1
DYNAMODB_TABLE_NAME=inventory-products
DYNAMODB_ENDPOINT=http://localhost:8000
AWS_ACCESS_KEY_ID=fakeAccessKeyId
AWS_SECRET_ACCESS_KEY=fakeSecretAccessKey
```

### 5. Start Backend

```bash
cd backend
npm run start:dev
```

### 6. Start Frontend

```bash
cd frontend
npm run dev
```

### 7. Open Application

Visit: http://localhost:3000

## All-in-One Start Script

Use the provided script to start everything:

```bash
./start-local.sh
```

This will:
1. Check if DynamoDB Local is running
2. Create the table if needed
3. Start the backend
4. Start the frontend

## Verify It's Working

1. Visit http://localhost:3000
2. Click "Add New Product"
3. Fill in the form and submit
4. You should see the product in the list

## View Local Database

```bash
# List all items in the table
npm run db:list

# Scan the table
aws dynamodb scan \
  --table-name inventory-products \
  --endpoint-url http://localhost:8000
```

## Troubleshooting

### "Cannot connect to DynamoDB"
- Make sure DynamoDB Local is running on port 8000
- Check if another process is using port 8000: `lsof -i :8000`

### "Table does not exist"
- Run `npm run db:setup` to create the table

### "Port 3001 already in use"
- Kill the process: `lsof -ti:3001 | xargs kill -9`

## Switching to AWS Later

When ready to deploy:

1. Remove `DYNAMODB_ENDPOINT` from `backend/.env`
2. Configure AWS credentials: `aws configure`
3. Deploy with CDK: `cd infrastructure && cdk deploy --all`

That's it! You're now running completely locally without AWS credentials.
