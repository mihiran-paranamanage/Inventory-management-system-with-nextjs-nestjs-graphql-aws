# ✅ FIXED - No AWS Credentials Needed!

## What Changed?

The application now uses an **in-memory mock database** for local development. No AWS account, credentials, Docker, or Java needed!

## 🚀 Quick Start (2 Steps)

### Step 1: Start Backend (Terminal 1)

```bash
cd /Users/mihiran/MyFolder/MyProjects/inventory-system/backend
npm run start:dev
```

Wait for: `🚀 Application is running on: http://localhost:3001/graphql`

You should see these messages:
```
🚀 Using IN-MEMORY database (no AWS/DynamoDB needed)
💡 Perfect for local development!
```

### Step 2: Start Frontend (Terminal 2)

```bash
cd /Users/mihiran/MyFolder/MyProjects/inventory-system/frontend
npm run dev
```

Wait for: `✓ Ready on http://localhost:3000`

### ✅ Open Your Browser

Visit: **http://localhost:3000**

## 🎉 That's It!

- ✅ No AWS credentials needed
- ✅ No Docker needed
- ✅ No DynamoDB Local needed
- ✅ No Java needed
- ✅ Just Node.js!

## How It Works

The backend now has two database modes:

### 1. **Mock Database (Default)** - For Local Development
- In-memory storage
- No external dependencies
- Perfect for development and testing
- Data is reset when you restart the server

### 2. **Real DynamoDB** - For Production
- Set `USE_REAL_DYNAMODB=true` in `backend/.env`
- Requires AWS credentials or DynamoDB Local
- Persistent storage

## Configuration

Edit `backend/.env`:

```env
# Default - Mock Database (No AWS needed!)
USE_REAL_DYNAMODB=false

# To use real AWS DynamoDB:
# USE_REAL_DYNAMODB=true
# AWS_ACCESS_KEY_ID=your-key
# AWS_SECRET_ACCESS_KEY=your-secret

# To use DynamoDB Local:
# USE_REAL_DYNAMODB=true
# DYNAMODB_ENDPOINT=http://localhost:8000
# AWS_ACCESS_KEY_ID=fakeKey
# AWS_SECRET_ACCESS_KEY=fakeSecret
```

## Testing

1. Visit http://localhost:3000
2. Click "Add New Product"
3. Fill in the form:
   - Product Name: "Test Product"
   - Product Code: "TEST001"
   - Cost: 10
   - Selling Price: 20
   - Quantity: 100
4. Click "Add Product"
5. You should see your product in the list!

## Features Available

✅ Add products  
✅ Search products  
✅ Sell products (decrease quantity)  
✅ Add stock (increase quantity)  
✅ Real-time updates  
✅ Form validation  
✅ Error handling  

## Note About Data Persistence

**Important:** With the mock database:
- Data is stored in memory
- Data is lost when you stop the backend
- Perfect for development and testing

**For persistent storage:**
- Use real DynamoDB (requires AWS account)
- Or use DynamoDB Local (requires Docker/Java)

## Switching to Real DynamoDB Later

When you're ready to deploy:

1. Set up AWS credentials
2. Change `USE_REAL_DYNAMODB=true` in `backend/.env`
3. Deploy infrastructure: `cd infrastructure && cdk deploy`

## GraphQL Playground

Visit: **http://localhost:3001/graphql**

Try this mutation:
```graphql
mutation {
  addProduct(input: {
    productName: "Laptop"
    productCode: "LAP001"
    cost: 500.00
    sellingPrice: 800.00
    quantity: 10
  }) {
    productId
    productName
    quantity
  }
}
```

## Troubleshooting

### Port Already in Use

```bash
# Backend (port 3001)
lsof -ti:3001 | xargs kill -9

# Frontend (port 3000)
lsof -ti:3000 | xargs kill -9
```

### Module Not Found

```bash
cd backend  # or frontend
rm -rf node_modules package-lock.json
npm install
```

### Frontend Can't Connect to Backend

Check `frontend/.env.local`:
```env
NEXT_PUBLIC_GRAPHQL_URL=http://localhost:3001/graphql
```

Make sure the port matches where your backend is running.

---

**Enjoy developing without AWS complications!** 🎉
