#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { InventoryDatabaseStack } from '../lib/database-stack';
import { InventoryApiStack } from '../lib/api-stack';

const app = new cdk.App();

const env = {
  account: process.env.CDK_DEFAULT_ACCOUNT,
  region: process.env.CDK_DEFAULT_REGION || 'us-east-1',
};

// Database Stack
const databaseStack = new InventoryDatabaseStack(app, 'InventoryDatabaseStack', {
  env,
  description: 'DynamoDB table for inventory management system',
});

// API Stack (Lambda + API Gateway)
const apiStack = new InventoryApiStack(app, 'InventoryApiStack', {
  env,
  description: 'Lambda and API Gateway for inventory management GraphQL API',
  table: databaseStack.table,
});

// Add dependencies
apiStack.addDependency(databaseStack);

// Tags
cdk.Tags.of(app).add('Project', 'InventoryManagementSystem');
cdk.Tags.of(app).add('Environment', process.env.ENVIRONMENT || 'dev');
