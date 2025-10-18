# Lambda Handler for NestJS

This directory should contain the Lambda handler that wraps the NestJS application.

## Building for Lambda

The backend needs to be built and bundled before deploying to Lambda. 

### Option 1: Simple Handler (Recommended for getting started)

Create a Lambda handler that bootstraps the NestJS application.

### Option 2: Use a bundler like esbuild or webpack

For production, you should bundle your NestJS application into a single file or minimal set of files for Lambda deployment.

## Deployment Steps

1. Build the backend: `cd backend && npm run build`
2. The CDK will package the `dist` folder for Lambda deployment
3. Deploy with CDK: `cd infrastructure && cdk deploy`

## Environment Variables

The Lambda function will have access to:
- `DYNAMODB_TABLE_NAME`: The name of the DynamoDB table
- `AWS_REGION`: The AWS region
- `NODE_ENV`: Set to 'production'
