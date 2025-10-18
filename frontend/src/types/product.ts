export interface Product {
  productId: string;
  productName: string;
  productCode: string;
  cost: number;
  sellingPrice: number;
  quantity: number;
  createdDate: string;
  updatedDate: string;
}

export interface AddProductInput {
  productName: string;
  productCode: string;
  cost: number;
  sellingPrice: number;
  quantity: number;
}
