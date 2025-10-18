import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigatewayv2';
import * as apigatewayIntegrations from 'aws-cdk-lib/aws-apigatewayv2-integrations';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as logs from 'aws-cdk-lib/aws-logs';
import * as path from 'path';

interface InventoryApiStackProps extends cdk.StackProps {
  table: dynamodb.Table;
}

export class InventoryApiStack extends cdk.Stack {
  public readonly apiUrl: string;

  constructor(scope: Construct, id: string, props: InventoryApiStackProps) {
    super(scope, id, props);

    // Lambda Function for GraphQL API
    const graphqlLambda = new lambda.Function(this, 'GraphQLHandler', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'main.handler',
      code: lambda.Code.fromAsset(path.join(__dirname, '../../backend/dist')),
      memorySize: 512,
      timeout: cdk.Duration.seconds(30),
      environment: {
        DYNAMODB_TABLE_NAME: props.table.tableName,
        AWS_REGION: this.region,
        NODE_ENV: 'production',
      },
      logRetention: logs.RetentionDays.ONE_WEEK,
      description: 'GraphQL API handler for inventory management',
    });

    // Grant DynamoDB permissions to Lambda
    props.table.grantReadWriteData(graphqlLambda);

    // HTTP API Gateway
    const httpApi = new apigateway.HttpApi(this, 'InventoryHttpApi', {
      description: 'HTTP API for inventory management GraphQL endpoint',
      corsPreflight: {
        allowOrigins: ['*'], // Configure this based on your frontend URL in production
        allowMethods: [
          apigateway.CorsHttpMethod.GET,
          apigateway.CorsHttpMethod.POST,
          apigateway.CorsHttpMethod.OPTIONS,
        ],
        allowHeaders: ['Content-Type', 'Authorization'],
        maxAge: cdk.Duration.days(1),
      },
    });

    // Lambda Integration
    const lambdaIntegration = new apigatewayIntegrations.HttpLambdaIntegration(
      'GraphQLIntegration',
      graphqlLambda,
    );

    // Add route
    httpApi.addRoutes({
      path: '/graphql',
      methods: [apigateway.HttpMethod.GET, apigateway.HttpMethod.POST],
      integration: lambdaIntegration,
    });

    this.apiUrl = httpApi.url!;

    // CloudFormation Outputs
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: this.apiUrl,
      description: 'HTTP API Gateway URL',
      exportName: 'InventoryApiUrl',
    });

    new cdk.CfnOutput(this, 'GraphQLEndpoint', {
      value: `${this.apiUrl}graphql`,
      description: 'GraphQL endpoint URL',
      exportName: 'InventoryGraphQLEndpoint',
    });

    new cdk.CfnOutput(this, 'LambdaFunctionName', {
      value: graphqlLambda.functionName,
      description: 'Lambda function name',
      exportName: 'InventoryLambdaFunctionName',
    });
  }
}
