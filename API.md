# API Documentation

## GraphQL Schema

The inventory system uses GraphQL for all API operations.

**Endpoint:** `/graphql`

## Types

### Product

```graphql
type Product {
  productId: ID!
  productName: String!
  productCode: String!
  cost: Float!
  sellingPrice: Float!
  quantity: Int!
  createdDate: String!
  updatedDate: String!
}
```

**Fields:**
- `productId`: Auto-generated UUID (used internally, not exposed to users)
- `productName`: Human-readable product name
- `productCode`: Unique business identifier (e.g., SKU)
- `cost`: Product cost price
- `sellingPrice`: Product selling price
- `quantity`: Available stock quantity
- `createdDate`: ISO 8601 timestamp
- `updatedDate`: ISO 8601 timestamp (updated on every change)

## Queries

### getAllProducts

Get all products with optional search filtering.

```graphql
getAllProducts(searchTerm: String): [Product!]!
```

**Parameters:**
- `searchTerm` (optional): Case-insensitive search term to filter by product name or code

**Returns:**
- Array of Product objects, sorted by creation date (newest first)

**Example:**
```graphql
query {
  getAllProducts {
    productId
    productName
    productCode
    cost
    sellingPrice
    quantity
    createdDate
    updatedDate
  }
}
```

**With search:**
```graphql
query {
  getAllProducts(searchTerm: "laptop") {
    productId
    productName
    quantity
  }
}
```

**HTTP Request:**
```bash
curl -X POST http://localhost:3001/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "{ getAllProducts { productId productName quantity } }"
  }'
```

### getProduct

Get a single product by ID.

```graphql
getProduct(productId: ID!): Product
```

**Parameters:**
- `productId`: The product ID

**Returns:**
- Product object or null if not found

**Example:**
```graphql
query {
  getProduct(productId: "123e4567-e89b-12d3-a456-426614174000") {
    productId
    productName
    productCode
    quantity
  }
}
```

**Error Cases:**
- Returns null if product doesn't exist

## Mutations

### addProduct

Create a new product.

```graphql
addProduct(input: AddProductInput!): Product!
```

**Input Type:**
```graphql
input AddProductInput {
  productName: String!
  productCode: String!
  cost: Float!
  sellingPrice: Float!
  quantity: Int!
}
```

**Validations:**
- `productName`: Required, non-empty string
- `productCode`: Required, must be unique across all products
- `cost`: Required, must be positive number
- `sellingPrice`: Required, must be positive number
- `quantity`: Required, must be non-negative integer

**Returns:**
- Newly created Product object

**Example:**
```graphql
mutation {
  addProduct(input: {
    productName: "MacBook Pro 16\""
    productCode: "MBP16-001"
    cost: 2000.00
    sellingPrice: 2499.00
    quantity: 50
  }) {
    productId
    productName
    productCode
    quantity
    createdDate
  }
}
```

**HTTP Request:**
```bash
curl -X POST http://localhost:3001/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { addProduct(input: { productName: \"Laptop\", productCode: \"LAP001\", cost: 500.0, sellingPrice: 800.0, quantity: 10 }) { productId productName } }"
  }'
```

**Error Cases:**
- **400 Bad Request**: Product code already exists
- **400 Bad Request**: Validation errors (negative prices, empty strings, etc.)

### sellProduct

Decrease product quantity by 1 (simulating a sale).

```graphql
sellProduct(productId: ID!): Product!
```

**Parameters:**
- `productId`: The product ID to sell

**Returns:**
- Updated Product object with decreased quantity

**Example:**
```graphql
mutation {
  sellProduct(productId: "123e4567-e89b-12d3-a456-426614174000") {
    productId
    productName
    quantity
    updatedDate
  }
}
```

**HTTP Request:**
```bash
curl -X POST http://localhost:3001/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { sellProduct(productId: \"123e4567-e89b-12d3-a456-426614174000\") { productId quantity } }"
  }'
```

**Business Rules:**
- Decreases quantity by exactly 1
- Updates `updatedDate` timestamp
- Cannot sell if quantity is 0

**Error Cases:**
- **404 Not Found**: Product doesn't exist
- **400 Bad Request**: Cannot sell product with quantity 0

### addStock

Increase product quantity by 1 (simulating restocking).

```graphql
addStock(productId: ID!): Product!
```

**Parameters:**
- `productId`: The product ID to restock

**Returns:**
- Updated Product object with increased quantity

**Example:**
```graphql
mutation {
  addStock(productId: "123e4567-e89b-12d3-a456-426614174000") {
    productId
    productName
    quantity
    updatedDate
  }
}
```

**HTTP Request:**
```bash
curl -X POST http://localhost:3001/graphql \
  -H "Content-Type: application/json" \
  -d '{
    "query": "mutation { addStock(productId: \"123e4567-e89b-12d3-a456-426614174000\") { productId quantity } }"
  }'
```

**Business Rules:**
- Increases quantity by exactly 1
- Updates `updatedDate` timestamp

**Error Cases:**
- **404 Not Found**: Product doesn't exist

## Error Handling

All GraphQL errors follow this format:

```json
{
  "errors": [
    {
      "message": "Error description",
      "extensions": {
        "code": "ERROR_CODE",
        "statusCode": 400
      }
    }
  ],
  "data": null
}
```

**Common Error Codes:**
- `BAD_REQUEST`: Validation error or business rule violation (400)
- `NOT_FOUND`: Resource doesn't exist (404)
- `INTERNAL_SERVER_ERROR`: Unexpected server error (500)

## Rate Limiting

- No rate limiting in development
- Production deployments should implement rate limiting at API Gateway level
- Recommended: 100 requests per second per IP

## Best Practices

### Querying
- Only request fields you need
- Use search parameter for filtering instead of client-side filtering
- Cache results when appropriate

### Mutations
- Always handle errors gracefully
- Validate input on client-side before submission
- Refetch or update cache after mutations

### Performance
- Use GraphQL aliasing for multiple operations
- Batch requests when possible
- Implement pagination for large datasets (future enhancement)

## Example Integration

### JavaScript/TypeScript with Apollo Client

```typescript
import { ApolloClient, InMemoryCache, gql } from '@apollo/client';

const client = new ApolloClient({
  uri: 'http://localhost:3001/graphql',
  cache: new InMemoryCache(),
});

// Query products
const { data } = await client.query({
  query: gql`
    query GetProducts($searchTerm: String) {
      getAllProducts(searchTerm: $searchTerm) {
        productId
        productName
        quantity
      }
    }
  `,
  variables: { searchTerm: 'laptop' },
});

// Add product
const { data } = await client.mutate({
  mutation: gql`
    mutation AddProduct($input: AddProductInput!) {
      addProduct(input: $input) {
        productId
        productName
      }
    }
  `,
  variables: {
    input: {
      productName: 'New Product',
      productCode: 'NEW001',
      cost: 10.0,
      sellingPrice: 20.0,
      quantity: 100,
    },
  },
});
```

### Python with gql

```python
from gql import gql, Client
from gql.transport.requests import RequestsHTTPTransport

transport = RequestsHTTPTransport(url='http://localhost:3001/graphql')
client = Client(transport=transport, fetch_schema_from_transport=True)

# Query products
query = gql("""
    query {
        getAllProducts {
            productId
            productName
            quantity
        }
    }
""")

result = client.execute(query)
print(result)
```

### cURL Examples

See individual operations above for cURL examples.

## Changelog

### Version 1.0.0
- Initial API release
- Basic CRUD operations
- Search functionality
- Stock management (sell/add stock)

## Future Enhancements

Potential API improvements:
- Bulk operations (add/update multiple products)
- Pagination and cursor-based navigation
- Advanced filtering (by price range, quantity, etc.)
- Product categories and tags
- Transaction history tracking
- Batch sell/restock operations
- Product images and descriptions
