import { Injectable, Logger } from '@nestjs/common';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import {
  DynamoDBDocumentClient,
  PutCommand,
  GetCommand,
  ScanCommand,
  UpdateCommand,
  QueryCommand,
} from '@aws-sdk/lib-dynamodb';

@Injectable()
export class DynamoDBService {
  private readonly logger = new Logger(DynamoDBService.name);
  private readonly docClient: DynamoDBDocumentClient;
  private readonly tableName: string;

  constructor() {
    const isLocal = !!process.env.DYNAMODB_ENDPOINT;
    
    const clientConfig: any = {
      region: process.env.AWS_REGION || 'us-east-1',
    };

    // For local development with DynamoDB Local
    if (isLocal) {
      clientConfig.endpoint = process.env.DYNAMODB_ENDPOINT;
      clientConfig.credentials = {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || 'fakeAccessKeyId',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || 'fakeSecretAccessKey',
      };
      this.logger.log('Using DynamoDB Local at ' + process.env.DYNAMODB_ENDPOINT);
    } else {
      this.logger.log('Using AWS DynamoDB');
    }

    const client = new DynamoDBClient(clientConfig);
    this.docClient = DynamoDBDocumentClient.from(client);
    this.tableName = process.env.DYNAMODB_TABLE_NAME || 'inventory-products';
    
    this.logger.log(`DynamoDB table name: ${this.tableName}`);
  }

  async put(item: Record<string, any>): Promise<void> {
    try {
      await this.docClient.send(
        new PutCommand({
          TableName: this.tableName,
          Item: item,
        }),
      );
    } catch (error) {
      this.logger.error('Error putting item to DynamoDB', error);
      throw error;
    }
  }

  async get(key: Record<string, any>): Promise<Record<string, any> | undefined> {
    try {
      const result = await this.docClient.send(
        new GetCommand({
          TableName: this.tableName,
          Key: key,
        }),
      );
      return result.Item;
    } catch (error) {
      this.logger.error('Error getting item from DynamoDB', error);
      throw error;
    }
  }

  async scan(filterExpression?: string, expressionAttributeValues?: Record<string, any>): Promise<Record<string, any>[]> {
    try {
      const result = await this.docClient.send(
        new ScanCommand({
          TableName: this.tableName,
          ...(filterExpression && { FilterExpression: filterExpression }),
          ...(expressionAttributeValues && { ExpressionAttributeValues: expressionAttributeValues }),
        }),
      );
      return result.Items || [];
    } catch (error) {
      this.logger.error('Error scanning DynamoDB', error);
      throw error;
    }
  }

  async query(
    indexName: string,
    keyConditionExpression: string,
    expressionAttributeValues: Record<string, any>,
  ): Promise<Record<string, any>[]> {
    try {
      const result = await this.docClient.send(
        new QueryCommand({
          TableName: this.tableName,
          IndexName: indexName,
          KeyConditionExpression: keyConditionExpression,
          ExpressionAttributeValues: expressionAttributeValues,
        }),
      );
      return result.Items || [];
    } catch (error) {
      this.logger.error('Error querying DynamoDB', error);
      throw error;
    }
  }

  async update(
    key: Record<string, any>,
    updateExpression: string,
    expressionAttributeValues: Record<string, any>,
    expressionAttributeNames?: Record<string, string>,
  ): Promise<Record<string, any>> {
    try {
      const result = await this.docClient.send(
        new UpdateCommand({
          TableName: this.tableName,
          Key: key,
          UpdateExpression: updateExpression,
          ExpressionAttributeValues: expressionAttributeValues,
          ...(expressionAttributeNames && { ExpressionAttributeNames: expressionAttributeNames }),
          ReturnValues: 'ALL_NEW',
        }),
      );
      return result.Attributes || {};
    } catch (error) {
      this.logger.error('Error updating item in DynamoDB', error);
      throw error;
    }
  }
}
