# Quick Start Guide

Get up and running in 5 minutes!

## Prerequisites
- Node.js 18+ installed
- AWS CLI configured (optional, for deployment)

## 🚀 Quick Setup

### 1. Automated Setup (Recommended)

```bash
cd /Users/mihiran/MyFolder/MyProjects/inventory-system
./setup.sh
```

This will:
- ✅ Install all dependencies
- ✅ Create environment files
- ✅ Verify your setup

### 2. Manual Setup (Alternative)

```bash
# Backend
cd backend
npm install
cp .env.example .env

# Frontend
cd ../frontend
npm install
cp .env.example .env.local

# Infrastructure
cd ../infrastructure
npm install
```

## 🎮 Running the Application

### Terminal 1 - Backend
```bash
cd backend
npm run start:dev
```

Wait for: `🚀 Application is running on: http://localhost:3001/graphql`

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

Wait for: `✓ Ready on http://localhost:3000`

### 🌐 Open Your Browser
Go to: **http://localhost:3000**

## ✨ Try It Out

1. **Add a Product**
   - Click "Add New Product" button
   - Fill in the form:
     - Product Name: "MacBook Pro"
     - Product Code: "MBP001"
     - Cost: 1500
     - Selling Price: 2000
     - Quantity: 10
   - Click "Add Product"

2. **Search Products**
   - Type in the search bar
   - See real-time filtering

3. **Sell a Product**
   - Click the red "Sell" button
   - Watch quantity decrease

4. **Add Stock**
   - Click the green "Add Stock" button
   - Watch quantity increase

## 🔍 Explore the API

Visit: **http://localhost:3001/graphql**

Try this query:
```graphql
query {
  getAllProducts {
    productId
    productName
    productCode
    quantity
  }
}
```

## 📱 Test on Mobile

1. Get your local IP: `ipconfig getifaddr en0` (macOS) or `hostname -I` (Linux)
2. Update frontend/.env.local: `NEXT_PUBLIC_GRAPHQL_URL=http://YOUR_IP:3001/graphql`
3. Restart frontend
4. Open `http://YOUR_IP:3000` on your phone

## 🧪 Run Tests

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 🚢 Deploy to AWS

```bash
# 1. Build backend
cd backend
npm run build

# 2. Configure AWS
aws configure

# 3. Bootstrap CDK (first time only)
cd ../infrastructure
cdk bootstrap

# 4. Deploy
cdk deploy --all
```

Note the GraphQL endpoint URL from the output, then update `frontend/.env.local`

## 🛠️ Troubleshooting

### Port Already in Use
```bash
# Kill backend (port 3001)
lsof -ti:3001 | xargs kill -9

# Kill frontend (port 3000)
lsof -ti:3000 | xargs kill -9
```

### Module Not Found
```bash
# Clean install
cd backend  # or frontend
rm -rf node_modules package-lock.json
npm install
```

### AWS Credentials Error
```bash
# Configure AWS CLI
aws configure

# Verify
aws sts get-caller-identity
```

## 📚 Learn More

- **README.md** - Project overview
- **DEVELOPMENT.md** - Detailed development guide
- **DEPLOYMENT.md** - Complete deployment guide
- **API.md** - API documentation
- **ARCHITECTURE.md** - System architecture
- **PROJECT_SUMMARY.md** - What was built

## 🎯 What's Next?

1. ✅ Application is running locally
2. ✅ Add some products
3. ✅ Explore the GraphQL API
4. 📖 Read the documentation
5. 🚀 Deploy to AWS (optional)
6. 🔧 Customize to your needs

## 💡 Tips

- **Hot Reload**: Both frontend and backend auto-reload on file changes
- **GraphQL Playground**: Great for testing queries before adding to frontend
- **TypeScript**: Auto-completion works in VS Code
- **Tests**: Run in watch mode during development
- **Logs**: Check terminal output for errors

## 🎉 You're All Set!

The inventory management system is now running. Start managing your inventory! 

**Need help?** Check the documentation files listed above.

**Found a bug?** Check the terminal logs for error messages.

**Want to add features?** See DEVELOPMENT.md for the project structure.

---

**Happy Coding!** 🚀
