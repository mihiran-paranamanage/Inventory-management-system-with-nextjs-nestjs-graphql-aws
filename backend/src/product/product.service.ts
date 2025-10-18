import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { DynamoDBService } from '../database/dynamodb.service';
import { Product } from './entities/product.entity';
import { AddProductInput } from './dto/add-product.input';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class ProductService {
  private readonly logger = new Logger(ProductService.name);

  constructor(private readonly dynamoDBService: DynamoDBService) {}

  async getAllProducts(searchTerm?: string): Promise<Product[]> {
    this.logger.log(`Getting all products with search term: ${searchTerm}`);
    
    const items = await this.dynamoDBService.scan();
    let products = items as Product[];

    // Filter by search term if provided
    if (searchTerm) {
      const lowerSearchTerm = searchTerm.toLowerCase();
      products = products.filter(
        (product) =>
          product.productName.toLowerCase().includes(lowerSearchTerm) ||
          product.productCode.toLowerCase().includes(lowerSearchTerm),
      );
    }

    // Sort by created date (newest first)
    products.sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime());

    return products;
  }

  async getProduct(productId: string): Promise<Product> {
    this.logger.log(`Getting product with ID: ${productId}`);
    
    const item = await this.dynamoDBService.get({ productId });
    
    if (!item) {
      throw new NotFoundException(`Product with ID ${productId} not found`);
    }

    return item as Product;
  }

  async addProduct(input: AddProductInput): Promise<Product> {
    this.logger.log(`Adding new product with code: ${input.productCode}`);
    
    // Check if product code already exists
    const existingProducts = await this.dynamoDBService.scan();
    const productExists = existingProducts.some(
      (product) => product.productCode === input.productCode,
    );

    if (productExists) {
      throw new BadRequestException(`Product with code ${input.productCode} already exists`);
    }

    // Generate unique product ID
    const productId = uuidv4();
    const now = new Date().toISOString();

    const newProduct: Product = {
      productId,
      productName: input.productName,
      productCode: input.productCode,
      cost: input.cost,
      sellingPrice: input.sellingPrice,
      quantity: input.quantity,
      createdDate: now,
      updatedDate: now,
    };

    await this.dynamoDBService.put(newProduct);

    this.logger.log(`Product created successfully with ID: ${productId}`);
    return newProduct;
  }

  async sellProduct(productId: string): Promise<Product> {
    this.logger.log(`Selling product with ID: ${productId}`);
    
    const product = await this.getProduct(productId);

    if (product.quantity <= 0) {
      throw new BadRequestException('Cannot sell product with quantity 0');
    }

    const updatedDate = new Date().toISOString();
    const updatedItem = await this.dynamoDBService.update(
      { productId },
      'SET quantity = quantity - :dec, updatedDate = :updatedDate',
      {
        ':dec': 1,
        ':updatedDate': updatedDate,
      },
    );

    this.logger.log(`Product sold successfully. New quantity: ${updatedItem.quantity}`);
    return updatedItem as Product;
  }

  async addStock(productId: string): Promise<Product> {
    this.logger.log(`Adding stock to product with ID: ${productId}`);
    
    // Verify product exists
    await this.getProduct(productId);

    const updatedDate = new Date().toISOString();
    const updatedItem = await this.dynamoDBService.update(
      { productId },
      'SET quantity = quantity + :inc, updatedDate = :updatedDate',
      {
        ':inc': 1,
        ':updatedDate': updatedDate,
      },
    );

    this.logger.log(`Stock added successfully. New quantity: ${updatedItem.quantity}`);
    return updatedItem as Product;
  }
}
