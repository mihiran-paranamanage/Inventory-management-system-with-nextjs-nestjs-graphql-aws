# Inventory Management System

A full-stack inventory management system built with Next.js, NestJS GraphQL API, and AWS infrastructure.

## 🚀 Quick Start (No AWS Needed!)

Perfect for local development - uses an in-memory database.

**Step 1 - Backend (Terminal 1):**
```bash
cd backend
npm install
npm run start:dev
```

**Step 2 - Frontend (Terminal 2):**
```bash
cd frontend
npm install
npm run dev
```

**Step 3 - Open Browser:**
Visit: http://localhost:3000

**That's it!** No AWS credentials, Docker, or external dependencies needed.

📖 **See [NO_AWS_NEEDED.md](NO_AWS_NEEDED.md) for the complete guide**

## Project Structure

```
inventory-system/
├── frontend/          # Next.js 14+ frontend application
├── backend/           # NestJS GraphQL API
├── infrastructure/    # AWS CDK infrastructure code
└── README.md
```

## Tech Stack

### Frontend
- Next.js 14+ (App Router)
- TypeScript
- Apollo Client (GraphQL)
- Tailwind CSS
- React Hook Form
- Vitest + React Testing Library

### Backend
- NestJS
- GraphQL (Code-first approach)
- Mock Database (local dev) / DynamoDB (production)
- TypeScript
- Class-validator
- Vitest

### Infrastructure
- AWS CDK v2
- Lambda Functions
- DynamoDB
- API Gateway
- CloudWatch

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Quick Setup (Automated)
```bash
./setup.sh
```

### Local Development (No AWS)

See **[NO_AWS_NEEDED.md](NO_AWS_NEEDED.md)** - Simplest way to get started!

### Local Development with DynamoDB Local

See **[LOCAL_DEV.md](LOCAL_DEV.md)** - Uses DynamoDB Local for realistic testing

### AWS Deployment

See **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deploy to production

**Prerequisites for AWS:**
- AWS CLI configured
- AWS CDK CLI (`npm install -g aws-cdk`)

```bash
cd infrastructure
npm install
cdk bootstrap
cdk deploy --all
```

## Features

### Product Management
- Add new products with validation
- View all products in a searchable list
- Real-time search by product name or code
- Sell products (decrease quantity)
- Add stock (increase quantity)
- Auto-generated product IDs
- Unique product codes

### UI/UX
- Responsive design
- Loading states
- Error handling with toast notifications
- Modern, clean interface

## API Documentation

GraphQL endpoint: `/graphql`

### Queries
- `getAllProducts(searchTerm: String)`: Get all products with optional search
- `getProduct(productId: ID!)`: Get a single product by ID

### Mutations
- `addProduct(input: AddProductInput!)`: Create a new product
- `sellProduct(productId: ID!)`: Decrease product quantity by 1
- `addStock(productId: ID!)`: Increase product quantity by 1

## Deployment

### Deploy Backend and Infrastructure
```bash
cd infrastructure
cdk deploy --all
```

### Deploy Frontend
```bash
cd frontend
npm run build
# Deploy to S3/CloudFront or Vercel
```

## Testing

### Backend Tests
```bash
cd backend
npm run test
npm run test:e2e
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## Environment Variables

See `.env.example` files in each directory for required environment variables.

## License

MIT
