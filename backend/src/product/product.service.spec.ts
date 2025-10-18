import { describe, it, expect, beforeEach, vi } from 'vitest';
import { ProductService } from './product.service';
import { DynamoDBService } from '../database/dynamodb.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';

describe('ProductService', () => {
  let service: ProductService;
  let dynamoDBService: DynamoDBService;

  beforeEach(() => {
    dynamoDBService = {
      scan: vi.fn(),
      get: vi.fn(),
      put: vi.fn(),
      update: vi.fn(),
    } as any;

    service = new ProductService(dynamoDBService);
  });

  describe('getAllProducts', () => {
    it('should return all products', async () => {
      const mockProducts = [
        {
          productId: '1',
          productName: 'Test Product',
          productCode: 'TEST001',
          cost: 10,
          sellingPrice: 20,
          quantity: 100,
          createdDate: '2024-01-01T00:00:00.000Z',
          updatedDate: '2024-01-01T00:00:00.000Z',
        },
      ];

      vi.mocked(dynamoDBService.scan).mockResolvedValue(mockProducts);

      const result = await service.getAllProducts();
      expect(result).toEqual(mockProducts);
      expect(dynamoDBService.scan).toHaveBeenCalled();
    });

    it('should filter products by search term', async () => {
      const mockProducts = [
        {
          productId: '1',
          productName: 'Apple iPhone',
          productCode: 'APL001',
          cost: 500,
          sellingPrice: 800,
          quantity: 50,
          createdDate: '2024-01-01T00:00:00.000Z',
          updatedDate: '2024-01-01T00:00:00.000Z',
        },
        {
          productId: '2',
          productName: 'Samsung Galaxy',
          productCode: 'SAM001',
          cost: 400,
          sellingPrice: 700,
          quantity: 30,
          createdDate: '2024-01-01T00:00:00.000Z',
          updatedDate: '2024-01-01T00:00:00.000Z',
        },
      ];

      vi.mocked(dynamoDBService.scan).mockResolvedValue(mockProducts);

      const result = await service.getAllProducts('apple');
      expect(result).toHaveLength(1);
      expect(result[0].productName).toBe('Apple iPhone');
    });
  });

  describe('addProduct', () => {
    it('should create a new product', async () => {
      const input = {
        productName: 'New Product',
        productCode: 'NEW001',
        cost: 15,
        sellingPrice: 25,
        quantity: 50,
      };

      vi.mocked(dynamoDBService.scan).mockResolvedValue([]);
      vi.mocked(dynamoDBService.put).mockResolvedValue(undefined);

      const result = await service.addProduct(input);

      expect(result).toMatchObject({
        productName: input.productName,
        productCode: input.productCode,
        cost: input.cost,
        sellingPrice: input.sellingPrice,
        quantity: input.quantity,
      });
      expect(result.productId).toBeDefined();
      expect(result.createdDate).toBeDefined();
      expect(result.updatedDate).toBeDefined();
    });

    it('should throw error if product code already exists', async () => {
      const input = {
        productName: 'New Product',
        productCode: 'EXISTING',
        cost: 15,
        sellingPrice: 25,
        quantity: 50,
      };

      const existingProduct = {
        productId: '1',
        productCode: 'EXISTING',
        productName: 'Existing Product',
        cost: 10,
        sellingPrice: 20,
        quantity: 100,
        createdDate: '2024-01-01T00:00:00.000Z',
        updatedDate: '2024-01-01T00:00:00.000Z',
      };

      vi.mocked(dynamoDBService.scan).mockResolvedValue([existingProduct]);

      await expect(service.addProduct(input)).rejects.toThrow(BadRequestException);
    });
  });

  describe('sellProduct', () => {
    it('should decrease product quantity', async () => {
      const mockProduct = {
        productId: '1',
        productName: 'Test Product',
        productCode: 'TEST001',
        cost: 10,
        sellingPrice: 20,
        quantity: 100,
        createdDate: '2024-01-01T00:00:00.000Z',
        updatedDate: '2024-01-01T00:00:00.000Z',
      };

      const updatedProduct = { ...mockProduct, quantity: 99 };

      vi.mocked(dynamoDBService.get).mockResolvedValue(mockProduct);
      vi.mocked(dynamoDBService.update).mockResolvedValue(updatedProduct);

      const result = await service.sellProduct('1');
      expect(result.quantity).toBe(99);
    });

    it('should throw error if product not found', async () => {
      vi.mocked(dynamoDBService.get).mockResolvedValue(undefined);

      await expect(service.sellProduct('nonexistent')).rejects.toThrow(NotFoundException);
    });

    it('should throw error if quantity is 0', async () => {
      const mockProduct = {
        productId: '1',
        productName: 'Test Product',
        productCode: 'TEST001',
        cost: 10,
        sellingPrice: 20,
        quantity: 0,
        createdDate: '2024-01-01T00:00:00.000Z',
        updatedDate: '2024-01-01T00:00:00.000Z',
      };

      vi.mocked(dynamoDBService.get).mockResolvedValue(mockProduct);

      await expect(service.sellProduct('1')).rejects.toThrow(BadRequestException);
    });
  });

  describe('addStock', () => {
    it('should increase product quantity', async () => {
      const mockProduct = {
        productId: '1',
        productName: 'Test Product',
        productCode: 'TEST001',
        cost: 10,
        sellingPrice: 20,
        quantity: 100,
        createdDate: '2024-01-01T00:00:00.000Z',
        updatedDate: '2024-01-01T00:00:00.000Z',
      };

      const updatedProduct = { ...mockProduct, quantity: 101 };

      vi.mocked(dynamoDBService.get).mockResolvedValue(mockProduct);
      vi.mocked(dynamoDBService.update).mockResolvedValue(updatedProduct);

      const result = await service.addStock('1');
      expect(result.quantity).toBe(101);
    });
  });
});
