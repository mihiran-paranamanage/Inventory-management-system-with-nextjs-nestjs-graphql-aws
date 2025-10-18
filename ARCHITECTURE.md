# Architecture Documentation

## System Overview

The Inventory Management System is a full-stack application built with modern cloud-native architecture principles.

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│                                                                  │
│  ┌────────────────────────────────────────────────────────┐    │
│  │            Next.js 14 Frontend (React)                  │    │
│  │  - App Router                                           │    │
│  │  - Tailwind CSS                                         │    │
│  │  - Apollo Client (GraphQL)                              │    │
│  │  - React Hook Form + Zod                                │    │
│  └────────────────────────────────────────────────────────┘    │
│                            │                                     │
└────────────────────────────┼─────────────────────────────────────┘
                             │ HTTPS
                             │
┌────────────────────────────┼─────────────────────────────────────┐
│                         API LAYER                                │
│                            │                                     │
│  ┌────────────────────────▼──────────────────────────────┐     │
│  │          AWS API Gateway (HTTP API)                    │     │
│  │  - CORS Configuration                                  │     │
│  │  - Request/Response Mapping                            │     │
│  │  - CloudWatch Logging                                  │     │
│  └────────────────────────┬──────────────────────────────┘     │
│                            │                                     │
└────────────────────────────┼─────────────────────────────────────┘
                             │ Lambda Invocation
                             │
┌────────────────────────────┼─────────────────────────────────────┐
│                      APPLICATION LAYER                           │
│                            │                                     │
│  ┌────────────────────────▼──────────────────────────────┐     │
│  │         AWS Lambda Function                            │     │
│  │                                                         │     │
│  │  ┌──────────────────────────────────────────────┐     │     │
│  │  │        NestJS Application                     │     │     │
│  │  │                                               │     │     │
│  │  │  ┌─────────────────────────────────────┐    │     │     │
│  │  │  │     GraphQL API (@nestjs/graphql)   │    │     │     │
│  │  │  │  - Code-first approach              │    │     │     │
│  │  │  │  - Schema auto-generation           │    │     │     │
│  │  │  └─────────────────────────────────────┘    │     │     │
│  │  │                    │                         │     │     │
│  │  │  ┌─────────────────▼───────────────────┐   │     │     │
│  │  │  │     Product Module                   │   │     │     │
│  │  │  │  - ProductResolver (GraphQL)         │   │     │     │
│  │  │  │  - ProductService (Business Logic)   │   │     │     │
│  │  │  │  - Product Entity (Schema)           │   │     │     │
│  │  │  └─────────────────┬───────────────────┘   │     │     │
│  │  │                    │                         │     │     │
│  │  │  ┌─────────────────▼───────────────────┐   │     │     │
│  │  │  │     Database Module                  │   │     │     │
│  │  │  │  - DynamoDBService                   │   │     │     │
│  │  │  │  - AWS SDK v3                        │   │     │     │
│  │  │  └─────────────────┬───────────────────┘   │     │     │
│  │  └────────────────────┼───────────────────────┘     │     │
│  └───────────────────────┼─────────────────────────────┘     │
│                          │ AWS SDK                             │
└──────────────────────────┼─────────────────────────────────────┘
                           │
┌──────────────────────────┼─────────────────────────────────────┐
│                     DATA LAYER                                  │
│                          │                                      │
│  ┌───────────────────────▼────────────────────────────┐        │
│  │              AWS DynamoDB                           │        │
│  │                                                     │        │
│  │  ┌──────────────────────────────────────────┐     │        │
│  │  │  Products Table                          │     │        │
│  │  │  - Partition Key: productId (UUID)       │     │        │
│  │  │  - Billing: Pay per Request              │     │        │
│  │  │  - Encryption: AWS Managed               │     │        │
│  │  │  - Point-in-time Recovery: Enabled       │     │        │
│  │  └──────────────────────────────────────────┘     │        │
│  │                                                     │        │
│  │  ┌──────────────────────────────────────────┐     │        │
│  │  │  Global Secondary Indexes                │     │        │
│  │  │  - ProductCodeIndex (productCode)        │     │        │
│  │  │  - ProductNameIndex (productName)        │     │        │
│  │  └──────────────────────────────────────────┘     │        │
│  └─────────────────────────────────────────────────┘        │
│                                                               │
└───────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────┐
│                   INFRASTRUCTURE LAYER                         │
│                                                                │
│  ┌──────────────────────────────────────────────────────┐    │
│  │         AWS CDK (Infrastructure as Code)             │    │
│  │  - TypeScript                                        │    │
│  │  - CloudFormation                                    │    │
│  │  - Automated Deployments                             │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                                │
└────────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────┐
│                   MONITORING & LOGGING                         │
│                                                                │
│  ┌──────────────────────────────────────────────────────┐    │
│  │         AWS CloudWatch                                │    │
│  │  - Lambda Logs                                       │    │
│  │  - API Gateway Metrics                               │    │
│  │  - DynamoDB Metrics                                  │    │
│  │  - Custom Application Logs                           │    │
│  └──────────────────────────────────────────────────────┘    │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## Component Details

### Frontend (Next.js 14)

**Technology Stack:**
- Next.js 14 with App Router
- React 18
- TypeScript
- Apollo Client for GraphQL
- Tailwind CSS for styling
- React Hook Form + Zod for validation
- React Hot Toast for notifications
- Vitest for testing

**Key Features:**
- Server-side rendering (SSR) capable
- Client-side routing
- Real-time search with debouncing
- Optimistic UI updates
- Form validation
- Responsive design
- Error handling with user feedback

**File Structure:**
```
frontend/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with providers
│   │   ├── page.tsx             # Home page
│   │   └── globals.css          # Global styles
│   ├── components/
│   │   ├── ProductList.tsx      # Product listing with search
│   │   └── AddProductForm.tsx   # Product creation form
│   ├── graphql/
│   │   └── queries.ts           # GraphQL operations
│   ├── lib/
│   │   └── apollo-wrapper.tsx   # Apollo Client setup
│   ├── types/
│   │   └── product.ts           # TypeScript interfaces
│   └── test/
│       ├── setup.ts             # Test configuration
│       └── *.test.tsx           # Component tests
```

### Backend (NestJS)

**Technology Stack:**
- NestJS 10
- GraphQL with Apollo Server
- TypeScript
- AWS SDK v3
- Class Validator
- Vitest for testing
- Serverless Express for Lambda

**Key Features:**
- GraphQL API with code-first approach
- Auto-generated schema
- Input validation
- Error handling
- Logging
- DynamoDB integration
- Lambda-ready architecture

**File Structure:**
```
backend/
├── src/
│   ├── main.ts                      # Application entry point
│   ├── lambda.ts                    # Lambda handler
│   ├── app.module.ts                # Root module
│   ├── database/
│   │   ├── database.module.ts       # Database module
│   │   └── dynamodb.service.ts      # DynamoDB operations
│   └── product/
│       ├── product.module.ts        # Product module
│       ├── product.resolver.ts      # GraphQL resolver
│       ├── product.service.ts       # Business logic
│       ├── product.service.spec.ts  # Service tests
│       ├── entities/
│       │   └── product.entity.ts    # GraphQL type
│       └── dto/
│           └── add-product.input.ts # Input validation
```

### Infrastructure (AWS CDK)

**Technology Stack:**
- AWS CDK v2
- TypeScript
- CloudFormation
- AWS Lambda
- API Gateway v2 (HTTP API)
- DynamoDB

**Stacks:**

1. **Database Stack** (`InventoryDatabaseStack`)
   - DynamoDB table with GSIs
   - Encryption and backup configuration
   - CloudFormation outputs

2. **API Stack** (`InventoryApiStack`)
   - Lambda function with NestJS application
   - HTTP API Gateway with CORS
   - IAM roles and permissions
   - CloudWatch logging

**File Structure:**
```
infrastructure/
├── bin/
│   └── infrastructure.ts      # CDK app entry point
├── lib/
│   ├── database-stack.ts      # DynamoDB stack
│   └── api-stack.ts           # Lambda + API Gateway stack
├── cdk.json                   # CDK configuration
└── tsconfig.json              # TypeScript config
```

## Data Flow

### 1. Create Product Flow

```
User Input (Frontend)
    │
    ├─> Form Validation (Zod)
    │
    ├─> GraphQL Mutation (Apollo Client)
    │
    ├─> HTTP POST to API Gateway
    │
    ├─> Lambda Invocation
    │
    ├─> NestJS Application
    │   │
    │   ├─> ProductResolver receives mutation
    │   │
    │   ├─> ProductService validates business rules
    │   │   - Check productCode uniqueness
    │   │   - Validate input constraints
    │   │
    │   ├─> Generate UUID for productId
    │   │
    │   ├─> DynamoDBService.put()
    │   │
    │   └─> DynamoDB Table
    │       - Store product record
    │       - Update GSI indexes
    │
    ├─> Return Product object
    │
    ├─> API Gateway response
    │
    ├─> Apollo Client cache update
    │
    └─> UI Update with toast notification
```

### 2. Search Products Flow

```
User Types in Search (Frontend)
    │
    ├─> Debounced onChange event
    │
    ├─> GraphQL Query (Apollo Client)
    │
    ├─> HTTP POST to API Gateway
    │
    ├─> Lambda Invocation
    │
    ├─> NestJS Application
    │   │
    │   ├─> ProductResolver receives query
    │   │
    │   ├─> ProductService.getAllProducts(searchTerm)
    │   │
    │   ├─> DynamoDBService.scan()
    │   │
    │   ├─> DynamoDB Table
    │   │   - Scan all records
    │   │   - Filter in application layer
    │   │
    │   └─> Sort by createdDate
    │
    ├─> Return filtered Product array
    │
    ├─> API Gateway response
    │
    ├─> Apollo Client processes response
    │
    └─> ProductList re-renders with filtered results
```

### 3. Sell Product Flow

```
User Clicks "Sell" Button (Frontend)
    │
    ├─> GraphQL Mutation (Apollo Client)
    │
    ├─> HTTP POST to API Gateway
    │
    ├─> Lambda Invocation
    │
    ├─> NestJS Application
    │   │
    │   ├─> ProductResolver receives mutation
    │   │
    │   ├─> ProductService.sellProduct(productId)
    │   │
    │   ├─> Verify product exists
    │   │
    │   ├─> Check quantity > 0
    │   │
    │   ├─> DynamoDBService.update()
    │   │   - SET quantity = quantity - 1
    │   │   - SET updatedDate = now()
    │   │
    │   └─> DynamoDB Table
    │       - Atomic update operation
    │       - Return updated record
    │
    ├─> Return updated Product object
    │
    ├─> API Gateway response
    │
    ├─> Apollo Client refetch or cache update
    │
    └─> UI Update
        - Show success toast
        - Update quantity display
        - Update button state
```

## Database Schema

### Products Table

**Primary Key:**
- `productId` (String, HASH) - UUID v4

**Attributes:**
- `productName` (String) - Product display name
- `productCode` (String) - Unique business identifier
- `cost` (Number) - Product cost price
- `sellingPrice` (Number) - Product selling price
- `quantity` (Number) - Available stock
- `createdDate` (String) - ISO 8601 timestamp
- `updatedDate` (String) - ISO 8601 timestamp

**Global Secondary Indexes:**

1. **ProductCodeIndex**
   - Partition Key: `productCode`
   - Purpose: Uniqueness checks, lookup by code

2. **ProductNameIndex**
   - Partition Key: `productName`
   - Purpose: Future optimization for name-based searches

**Access Patterns:**
1. Get product by ID: GetItem on productId
2. List all products: Scan table
3. Search products: Scan with filter
4. Check code uniqueness: Scan (optimizable with GSI query)
5. Update quantity: UpdateItem on productId

## Security

### Authentication & Authorization
- Currently: None (development phase)
- Production: Add AWS Cognito or custom auth
- API Gateway: Add authorizers

### Data Protection
- DynamoDB: AWS-managed encryption at rest
- API Gateway: HTTPS/TLS in transit
- IAM: Least privilege principle for Lambda

### Input Validation
- Frontend: Zod schema validation
- Backend: Class-validator decorators
- GraphQL: Type-safe inputs

## Scalability

### Current Limits
- Lambda: 1000 concurrent executions (default)
- DynamoDB: Unlimited with on-demand billing
- API Gateway: 10,000 RPS (default)

### Scaling Strategy
1. **Horizontal Scaling:**
   - Lambda auto-scales automatically
   - DynamoDB auto-scales with on-demand mode

2. **Optimization Opportunities:**
   - Implement pagination for large datasets
   - Add caching layer (ElastiCache/CloudFront)
   - Use DynamoDB GSI for optimized queries
   - Batch operations for bulk updates

3. **Performance Monitoring:**
   - CloudWatch metrics
   - X-Ray tracing (optional)
   - Custom application metrics

## Cost Optimization

### Current Configuration
- DynamoDB: On-demand billing (pay per request)
- Lambda: Pay per invocation and compute time
- API Gateway: Pay per API call

### Optimization Tips
1. Use DynamoDB provisioned capacity for predictable load
2. Implement Lambda provisioned concurrency for low latency
3. Use CloudFront CDN for static assets
4. Enable API Gateway caching
5. Optimize Lambda memory allocation based on profiling

## Deployment Strategy

### Development
- Local development with AWS credentials
- Manual deployments via CDK

### Staging/Production
- CI/CD pipeline (GitHub Actions, AWS CodePipeline)
- Automated testing before deployment
- Blue/green or canary deployments
- Rollback capability

### Infrastructure as Code
- All resources defined in CDK
- Version controlled
- Reproducible across environments
- Environment-specific configurations

## Monitoring & Observability

### Metrics
- Lambda: Invocations, duration, errors, throttles
- API Gateway: Request count, latency, 4xx/5xx errors
- DynamoDB: Read/write capacity, throttles, latency

### Logging
- Lambda: CloudWatch Logs with structured logging
- API Gateway: Access logs and execution logs
- Application: NestJS logger with context

### Alerting (Production)
- High error rates
- Increased latency
- DynamoDB throttling
- Lambda cold start frequency

## Future Enhancements

### Short-term
1. Add authentication and authorization
2. Implement pagination
3. Add product categories
4. Transaction history
5. Bulk operations

### Medium-term
1. Real-time updates with WebSockets
2. Advanced analytics dashboard
3. Multi-tenant support
4. Product images (S3 integration)
5. Export/import functionality

### Long-term
1. Mobile application
2. Barcode scanning
3. Inventory forecasting with ML
4. Integration with e-commerce platforms
5. Multi-warehouse support

## Testing Strategy

### Unit Tests
- Backend services and resolvers
- Frontend components and hooks
- Utility functions

### Integration Tests
- GraphQL API endpoints
- DynamoDB operations
- Frontend-backend integration

### E2E Tests (Future)
- Complete user workflows
- Cross-browser testing
- Performance testing

## Conclusion

This architecture provides a solid foundation for a scalable, maintainable inventory management system. The use of modern technologies, cloud-native services, and infrastructure as code ensures the application can grow with business needs while maintaining high availability and performance.
