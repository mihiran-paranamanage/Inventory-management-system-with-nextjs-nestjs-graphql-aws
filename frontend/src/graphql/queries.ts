import { gql } from '@apollo/client';

export const GET_ALL_PRODUCTS = gql`
  query GetAllProducts($searchTerm: String) {
    getAllProducts(searchTerm: $searchTerm) {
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
`;

export const GET_PRODUCT = gql`
  query GetProduct($productId: ID!) {
    getProduct(productId: $productId) {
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
`;

export const ADD_PRODUCT = gql`
  mutation AddProduct($input: AddProductInput!) {
    addProduct(input: $input) {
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
`;

export const SELL_PRODUCT = gql`
  mutation SellProduct($productId: ID!) {
    sellProduct(productId: $productId) {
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
`;

export const ADD_STOCK = gql`
  mutation AddStock($productId: ID!) {
    addStock(productId: $productId) {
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
`;
