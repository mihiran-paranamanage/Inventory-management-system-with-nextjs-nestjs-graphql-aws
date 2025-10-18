# Deployment Guide

Complete guide to deploy the Inventory Management System to AWS.

## Prerequisites

- Node.js 18+ installed
- AWS CLI configured with credentials
- AWS CDK CLI installed: `npm install -g aws-cdk`
- An AWS account with appropriate permissions

## Step-by-Step Deployment

### 1. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install

# Infrastructure
cd ../infrastructure
npm install
```

### 2. Configure Environment Variables

**Backend:**
```bash
cd backend
cp .env.example .env
# Edit .env if needed for local development
```

**Frontend:**
```bash
cd frontend
cp .env.example .env.local
# The GraphQL URL will be updated after infrastructure deployment
```

### 3. Build the Backend

```bash
cd backend
npm run build
```

This creates the `dist` folder that will be deployed to Lambda.

### 4. Bootstrap AWS CDK (First Time Only)

```bash
cd infrastructure
cdk bootstrap
```

This sets up the necessary AWS resources for CDK deployments in your account.

### 5. Review Infrastructure Changes

```bash
cd infrastructure
npm run synth
```

This generates the CloudFormation templates. Review them to see what will be created.

### 6. Deploy Infrastructure

```bash
cd infrastructure
npm run deploy
```

This will:
1. Create a DynamoDB table for products
2. Deploy a Lambda function with your NestJS backend
3. Create an HTTP API Gateway
4. Set up all necessary IAM roles and permissions

**Important:** Note the outputs, especially:
- `InventoryGraphQLEndpoint`: Your GraphQL API endpoint
- `InventoryApiUrl`: Your API Gateway URL

### 7. Update Frontend Environment Variables

Update `frontend/.env.local` with the GraphQL endpoint from the CDK outputs:

```bash
NEXT_PUBLIC_GRAPHQL_URL=https://your-api-id.execute-api.us-east-1.amazonaws.com/graphql
```

### 8. Test the Backend

```bash
curl -X POST https://your-api-endpoint/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "{ getAllProducts { productId productName } }"}'
```

### 9. Run Frontend Locally

```bash
cd frontend
npm run dev
```

Open http://localhost:3000 to see your application.

### 10. Deploy Frontend (Optional)

You can deploy the frontend to:

**Option A: Vercel (Recommended)**
```bash
cd frontend
npm install -g vercel
vercel
```

**Option B: AWS S3 + CloudFront**
```bash
cd frontend
npm run build
# Upload the 'out' folder to S3 and configure CloudFront
```

**Option C: AWS Amplify**
- Connect your repository to AWS Amplify
- Configure build settings to use the frontend directory

## Testing the Deployment

### 1. Test Adding a Product

```bash
curl -X POST https://your-api-endpoint/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { addProduct(input: { productName: \"Test Product\", productCode: \"TEST001\", cost: 10.0, sellingPrice: 20.0, quantity: 100 }) { productId productName } }"
  }'
```

### 2. Test Querying Products

```bash
curl -X POST https://your-api-endpoint/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ getAllProducts { productId productName productCode quantity } }"
  }'
```

### 3. Test Search

```bash
curl -X POST https://your-api-endpoint/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ getAllProducts(searchTerm: \"Test\") { productId productName } }"
  }'
```

## Monitoring

### CloudWatch Logs

View Lambda function logs:
```bash
aws logs tail /aws/lambda/InventoryApiStack-GraphQLHandler --follow
```

### DynamoDB Console

Monitor table metrics and data in the AWS Console:
- Go to DynamoDB > Tables > inventory-products
- Check Items, Metrics, and Monitoring tabs

### API Gateway Metrics

- Go to API Gateway > Your API > Monitoring
- View request counts, latency, and errors

## Updating the Application

### Update Backend Code

```bash
cd backend
# Make your changes
npm run build
cd ../infrastructure
cdk deploy InventoryApiStack
```

### Update Frontend Code

```bash
cd frontend
# Make your changes
npm run build
# Deploy to your hosting platform
```

### Update Infrastructure

```bash
cd infrastructure
# Make changes to lib/*.ts files
cdk diff  # Review changes
cdk deploy --all
```

## Cleanup

To remove all AWS resources:

```bash
cd infrastructure
npm run destroy
```

**Warning:** This will delete the DynamoDB table and all data. Make sure to backup any important data first.

## Cost Estimation

With AWS Free Tier:
- **DynamoDB**: 25 GB storage, 25 WCU, 25 RCU free
- **Lambda**: 1M free requests/month, 400,000 GB-seconds compute
- **API Gateway**: 1M API calls free for 12 months
- **CloudWatch Logs**: 5 GB ingestion, 5 GB archive free

Estimated cost after free tier (low traffic):
- ~$5-10/month for typical development usage
- Production costs vary based on traffic

## Troubleshooting

### Lambda Function Timeout
- Increase timeout in `infrastructure/lib/api-stack.ts`
- Current default: 30 seconds

### CORS Errors
- Check API Gateway CORS configuration
- Verify frontend URL in CORS allow list

### DynamoDB Throttling
- Switch to on-demand billing mode (already configured)
- Or increase provisioned capacity

### Lambda Cold Starts
- Consider provisioned concurrency for production
- Optimize Lambda package size

## Security Recommendations

For production:

1. **API Gateway:**
   - Add authentication (Cognito, API Keys)
   - Enable AWS WAF
   - Use custom domain with SSL

2. **DynamoDB:**
   - Enable point-in-time recovery (already enabled)
   - Set up backups
   - Use encryption at rest (already enabled)

3. **Lambda:**
   - Use environment-specific IAM roles
   - Enable X-Ray tracing
   - Implement secrets management

4. **Frontend:**
   - Implement user authentication
   - Use environment-specific API endpoints
   - Enable rate limiting

## Support

For issues or questions:
- Check CloudWatch logs for errors
- Review CDK outputs for endpoint URLs
- Verify environment variables are set correctly
