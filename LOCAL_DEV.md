# 🚀 LOCAL DEVELOPMENT - NO AWS NEEDED!

## Quick Start (3 Steps)

### Step 1: Start DynamoDB Local

**Using Docker (Easiest):**
```bash
docker run -p 8000:8000 amazon/dynamodb-local
```

**OR Download and Run Manually:**
```bash
# Download once
mkdir -p ~/dynamodb-local && cd ~/dynamodb-local
curl -O https://s3.us-west-2.amazonaws.com/dynamodb-local/dynamodb_local_latest.tar.gz
tar -xvzf dynamodb_local_latest.tar.gz

# Run (every time)
java -Djava.library.path=./DynamoDBLocal_lib -jar DynamoDBLocal.jar -sharedDb -port 8000
```

Keep this terminal running!

### Step 2: Create the Database Table

In a NEW terminal:
```bash
cd /Users/mihiran/MyFolder/MyProjects/inventory-system
./setup-db-local.sh
```

### Step 3: Start the Application

**Terminal 2 - Backend:**
```bash
cd backend
npm run start:dev
```

Wait for: `🚀 Application is running on: http://localhost:3001/graphql`

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
```

Wait for: `✓ Ready on http://localhost:3000`

### ✅ Done! Open Your Browser

Visit: **http://localhost:3000**

## Alternative: Use the All-in-One Script

If DynamoDB Local is already running:

```bash
./start-local.sh
```

This will check everything and start backend + frontend automatically.

## Verification

1. **DynamoDB Local**: http://localhost:8000 (should respond)
2. **Backend API**: http://localhost:3001/graphql (GraphQL Playground)
3. **Frontend**: http://localhost:3000 (Your app)

## Common Issues

### ❌ "Could not load credentials from any providers"

**Solution:** Make sure `backend/.env` has:
```env
DYNAMODB_ENDPOINT=http://localhost:8000
AWS_ACCESS_KEY_ID=fakeAccessKeyId
AWS_SECRET_ACCESS_KEY=fakeSecretAccessKey
```

### ❌ "Cannot connect to DynamoDB"

**Solution:** Start DynamoDB Local first (see Step 1)

### ❌ "Table does not exist"

**Solution:** Run `./setup-db-local.sh`

### ❌ Port already in use

```bash
# Kill process on port
lsof -ti:3000 | xargs kill -9  # Frontend
lsof -ti:3001 | xargs kill -9  # Backend
lsof -ti:8000 | xargs kill -9  # DynamoDB
```

## What Changed?

✅ No AWS credentials needed  
✅ Uses local DynamoDB (port 8000)  
✅ Fake AWS credentials in .env  
✅ Everything runs on your machine  
✅ No cloud costs  
✅ Perfect for development  

## View Your Data

```bash
# List all products
aws dynamodb scan \
  --table-name inventory-products \
  --endpoint-url http://localhost:8000

# Count items
aws dynamodb scan \
  --table-name inventory-products \
  --endpoint-url http://localhost:8000 \
  --select COUNT
```

## Deploy to AWS Later

When ready for production:

1. Remove `DYNAMODB_ENDPOINT` from `backend/.env`
2. Set real AWS credentials
3. Run: `cd infrastructure && cdk deploy --all`

---

**That's it! No AWS account needed for local development!** 🎉
