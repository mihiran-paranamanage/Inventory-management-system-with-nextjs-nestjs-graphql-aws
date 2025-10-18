# Project Structure

Complete file tree of the Inventory Management System.

```
inventory-system/
│
├── 📄 README.md                          # Project overview
├── 📄 QUICKSTART.md                      # 5-minute setup guide
├── 📄 DEVELOPMENT.md                     # Local development guide
├── 📄 DEPLOYMENT.md                      # AWS deployment guide
├── 📄 API.md                             # Complete API documentation
├── 📄 ARCHITECTURE.md                    # System architecture details
├── 📄 PROJECT_SUMMARY.md                 # What was built
├── 📄 .gitignore                         # Git ignore rules
├── 🔧 setup.sh                           # Automated setup script
│
├── 📁 backend/                           # NestJS GraphQL API
│   ├── 📄 package.json                   # Dependencies & scripts
│   ├── 📄 tsconfig.json                  # TypeScript config
│   ├── 📄 tsconfig.build.json            # Build config
│   ├── 📄 nest-cli.json                  # NestJS CLI config
│   ├── 📄 vitest.config.ts               # Test config
│   ├── 📄 .env.example                   # Environment template
│   ├── 📄 lambda-handler.md              # Lambda documentation
│   │
│   └── 📁 src/                           # Source code
│       ├── 📄 main.ts                    # Application entry
│       ├── 📄 lambda.ts                  # Lambda handler
│       ├── 📄 app.module.ts              # Root module
│       │
│       ├── 📁 database/                  # Database layer
│       │   ├── 📄 database.module.ts     # Database module
│       │   └── 📄 dynamodb.service.ts    # DynamoDB operations
│       │
│       └── 📁 product/                   # Product feature
│           ├── 📄 product.module.ts      # Product module
│           ├── 📄 product.resolver.ts    # GraphQL resolver
│           ├── 📄 product.service.ts     # Business logic
│           ├── 📄 product.service.spec.ts # Unit tests
│           │
│           ├── 📁 entities/              # GraphQL types
│           │   └── 📄 product.entity.ts  # Product type
│           │
│           └── 📁 dto/                   # Data transfer objects
│               └── 📄 add-product.input.ts # Input validation
│
├── 📁 frontend/                          # Next.js React App
│   ├── 📄 package.json                   # Dependencies & scripts
│   ├── 📄 tsconfig.json                  # TypeScript config
│   ├── 📄 next.config.js                 # Next.js config
│   ├── 📄 tailwind.config.js             # Tailwind CSS config
│   ├── 📄 postcss.config.js              # PostCSS config
│   ├── 📄 vitest.config.ts               # Test config
│   ├── 📄 .env.example                   # Environment template
│   │
│   └── 📁 src/                           # Source code
│       ├── 📁 app/                       # Next.js App Router
│       │   ├── 📄 layout.tsx             # Root layout
│       │   ├── 📄 page.tsx               # Home page
│       │   └── 📄 globals.css            # Global styles
│       │
│       ├── 📁 components/                # React components
│       │   ├── 📄 ProductList.tsx        # Product listing
│       │   └── 📄 AddProductForm.tsx     # Product form
│       │
│       ├── 📁 graphql/                   # GraphQL operations
│       │   └── 📄 queries.ts             # Queries & mutations
│       │
│       ├── 📁 lib/                       # Utilities
│       │   └── 📄 apollo-wrapper.tsx     # Apollo Client setup
│       │
│       ├── 📁 types/                     # TypeScript types
│       │   └── 📄 product.ts             # Product interfaces
│       │
│       └── 📁 test/                      # Tests
│           ├── 📄 setup.ts               # Test configuration
│           └── 📄 ProductList.test.tsx   # Component tests
│
└── 📁 infrastructure/                    # AWS CDK Infrastructure
    ├── 📄 package.json                   # Dependencies & scripts
    ├── 📄 tsconfig.json                  # TypeScript config
    ├── 📄 cdk.json                       # CDK config
    │
    ├── 📁 bin/                           # CDK entry point
    │   └── 📄 infrastructure.ts          # CDK app
    │
    └── 📁 lib/                           # CDK stacks
        ├── 📄 database-stack.ts          # DynamoDB stack
        └── 📄 api-stack.ts               # Lambda + API Gateway
```

## File Count Summary

### Backend (NestJS)
- **Configuration Files**: 6
- **Source Files**: 10
- **Test Files**: 1
- **Total**: 17 files

### Frontend (Next.js)
- **Configuration Files**: 6
- **Source Files**: 10
- **Test Files**: 2
- **Total**: 18 files

### Infrastructure (AWS CDK)
- **Configuration Files**: 3
- **Source Files**: 3
- **Total**: 6 files

### Documentation
- **Documentation Files**: 7
- **Scripts**: 1
- **Config**: 1
- **Total**: 9 files

### Grand Total
**50 files** across the entire project

## Key Directories

### `/backend/src/`
Contains all backend application code:
- **Entry points**: main.ts, lambda.ts
- **Modules**: app.module, database.module, product.module
- **Services**: DynamoDB operations, business logic
- **Resolvers**: GraphQL API endpoints
- **Entities**: Data models
- **DTOs**: Input validation

### `/frontend/src/`
Contains all frontend application code:
- **App**: Next.js pages and layouts
- **Components**: Reusable UI components
- **GraphQL**: API queries and mutations
- **Lib**: Utility functions and setup
- **Types**: TypeScript interfaces
- **Tests**: Component tests

### `/infrastructure/lib/`
Contains infrastructure as code:
- **Database Stack**: DynamoDB table, indexes, configuration
- **API Stack**: Lambda function, API Gateway, IAM roles

## Technology Layers

```
┌─────────────────────────────────────────┐
│         Frontend (Next.js)              │
│  Components → GraphQL → Apollo Client   │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│      API Gateway (AWS HTTP API)         │
│         CORS, Logging, Routing          │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│         Lambda (NestJS App)             │
│  Resolver → Service → DynamoDB Service  │
└─────────────────────────────────────────┘
                  ↓
┌─────────────────────────────────────────┐
│         DynamoDB (NoSQL)                │
│     Tables, Indexes, Encryption         │
└─────────────────────────────────────────┘
```

## Code Organization Principles

### Backend
- **Modular Structure**: Feature-based modules (Product, Database)
- **Separation of Concerns**: Resolvers, Services, Data Access
- **Dependency Injection**: NestJS IoC container
- **Type Safety**: TypeScript strict mode
- **Validation**: Class-validator decorators

### Frontend
- **Component-Based**: Reusable React components
- **State Management**: Apollo Client cache
- **Type Safety**: TypeScript interfaces
- **Validation**: Zod schemas with React Hook Form
- **Styling**: Utility-first with Tailwind CSS

### Infrastructure
- **Stack Separation**: Database, API, Frontend (future)
- **Reusable Constructs**: CDK L2/L3 constructs
- **Type Safety**: TypeScript CDK
- **Configuration**: Environment-based settings
- **Outputs**: Important values exported

## File Relationships

### GraphQL Flow
```
frontend/src/graphql/queries.ts
    ↓
backend/src/product/product.resolver.ts
    ↓
backend/src/product/product.service.ts
    ↓
backend/src/database/dynamodb.service.ts
```

### Type Flow
```
backend/src/product/entities/product.entity.ts (GraphQL Type)
    ↓
frontend/src/types/product.ts (TypeScript Interface)
    ↓
frontend/src/components/*.tsx (Component Props)
```

### Infrastructure Flow
```
infrastructure/bin/infrastructure.ts (App)
    ↓
infrastructure/lib/database-stack.ts (DynamoDB)
    ↓
infrastructure/lib/api-stack.ts (Lambda + API Gateway)
```

## Testing Structure

### Backend Tests
```
src/product/product.service.spec.ts
    → Tests ProductService methods
    → Mocks DynamoDBService
    → Unit tests with Vitest
```

### Frontend Tests
```
src/test/ProductList.test.tsx
    → Tests ProductList component
    → Mocks Apollo Client
    → Component tests with React Testing Library
```

## Environment Configuration

### Development
- `backend/.env` - Local backend config
- `frontend/.env.local` - Local frontend config

### Production
- Lambda environment variables (via CDK)
- CloudFormation parameters
- API Gateway stage variables

## Build Artifacts

### Backend Build
```
backend/dist/ (generated)
    → Compiled JavaScript
    → Source maps
    → Ready for Lambda deployment
```

### Frontend Build
```
frontend/.next/ (generated)
    → Optimized bundles
    → Static assets
    → Server components
```

### Infrastructure Synth
```
infrastructure/cdk.out/ (generated)
    → CloudFormation templates
    → Asset manifests
    → Stack definitions
```

## Documentation Coverage

Every aspect of the system is documented:
- ✅ **Getting Started**: README.md, QUICKSTART.md
- ✅ **Development**: DEVELOPMENT.md
- ✅ **Deployment**: DEPLOYMENT.md
- ✅ **API Reference**: API.md
- ✅ **Architecture**: ARCHITECTURE.md
- ✅ **Summary**: PROJECT_SUMMARY.md
- ✅ **Structure**: This file

## Maintenance & Updates

### Adding New Features
1. Backend: Add to `src/product/` or create new module
2. Frontend: Add to `src/components/` or create new page
3. Infrastructure: Update stacks in `lib/`
4. Tests: Add corresponding test files
5. Documentation: Update relevant .md files

### Upgrading Dependencies
```bash
# Check for updates
npm outdated

# Update safely
npm update

# Major version upgrades
npm install package@latest
```

### Code Quality
- TypeScript: Strict type checking
- ESLint: Code linting (backend)
- Prettier: Code formatting
- Tests: Comprehensive test coverage

---

This structure provides a solid foundation for:
- 🚀 Rapid development
- 🧪 Easy testing
- 📦 Clean deployment
- 📚 Clear documentation
- 🔧 Simple maintenance
