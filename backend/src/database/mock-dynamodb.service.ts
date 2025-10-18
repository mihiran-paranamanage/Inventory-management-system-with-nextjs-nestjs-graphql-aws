import { Injectable, Logger } from '@nestjs/common';

interface InMemoryStore {
  [tableName: string]: {
    [key: string]: Record<string, any>;
  };
}

@Injectable()
export class MockDynamoDBService {
  private readonly logger = new Logger('MockDynamoDBService');
  private store: InMemoryStore = {};
  private readonly tableName: string;

  constructor() {
    this.tableName = 'inventory-products';
    this.store[this.tableName] = {};
    this.logger.log('🚀 Using IN-MEMORY database (no AWS/DynamoDB needed)');
    this.logger.log('💡 Perfect for local development!');
  }

  async put(item: Record<string, any>): Promise<void> {
    const key = item.productId || item.id;
    this.store[this.tableName][key] = { ...item };
    this.logger.log(`Stored item with key: ${key}`);
  }

  async get(key: Record<string, any>): Promise<Record<string, any> | undefined> {
    const itemKey = key.productId || key.id;
    const item = this.store[this.tableName][itemKey];
    this.logger.log(`Retrieved item with key: ${itemKey}, found: ${!!item}`);
    return item ? { ...item } : undefined;
  }

  async scan(
    filterExpression?: string,
    expressionAttributeValues?: Record<string, any>,
  ): Promise<Record<string, any>[]> {
    const items = Object.values(this.store[this.tableName]);
    this.logger.log(`Scanned table, found ${items.length} items`);
    return items.map(item => ({ ...item }));
  }

  async query(
    indexName: string,
    keyConditionExpression: string,
    expressionAttributeValues: Record<string, any>,
  ): Promise<Record<string, any>[]> {
    // Simple implementation for queries
    const items = Object.values(this.store[this.tableName]);
    return items.map(item => ({ ...item }));
  }

  async update(
    key: Record<string, any>,
    updateExpression: string,
    expressionAttributeValues: Record<string, any>,
    expressionAttributeNames?: Record<string, string>,
  ): Promise<Record<string, any>> {
    const itemKey = key.productId || key.id;
    const item = this.store[this.tableName][itemKey];

    if (!item) {
      throw new Error(`Item with key ${itemKey} not found`);
    }

    // Parse update expression (simple version)
    if (updateExpression.includes('quantity = quantity - :dec')) {
      item.quantity = (item.quantity || 0) - (expressionAttributeValues[':dec'] || 1);
    } else if (updateExpression.includes('quantity = quantity + :inc')) {
      item.quantity = (item.quantity || 0) + (expressionAttributeValues[':inc'] || 1);
    }

    if (expressionAttributeValues[':updatedDate']) {
      item.updatedDate = expressionAttributeValues[':updatedDate'];
    }

    this.store[this.tableName][itemKey] = { ...item };
    this.logger.log(`Updated item with key: ${itemKey}`);
    
    return { ...item };
  }

  // Utility method to view all data (for debugging)
  async listAll(): Promise<Record<string, any>[]> {
    return Object.values(this.store[this.tableName]);
  }

  // Utility method to clear all data
  async clear(): Promise<void> {
    this.store[this.tableName] = {};
    this.logger.log('Cleared all data');
  }
}
