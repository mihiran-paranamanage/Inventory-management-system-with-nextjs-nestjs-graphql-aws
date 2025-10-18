import { Module } from '@nestjs/common';
import { DynamoDBService } from './dynamodb.service';
import { MockDynamoDBService } from './mock-dynamodb.service';

// Use mock service for local development (no AWS needed)
// Switch to real DynamoDBService when you have AWS credentials
const useRealDynamoDB = process.env.USE_REAL_DYNAMODB === 'true';

@Module({
  providers: [
    {
      provide: DynamoDBService,
      useClass: useRealDynamoDB ? DynamoDBService : MockDynamoDBService,
    },
  ],
  exports: [DynamoDBService],
})
export class DatabaseModule {}
