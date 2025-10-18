import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
import { ProductService } from './product.service';
import { Product } from './entities/product.entity';
import { AddProductInput } from './dto/add-product.input';

@Resolver(() => Product)
export class ProductResolver {
  constructor(private readonly productService: ProductService) {}

  @Query(() => [Product], { name: 'getAllProducts' })
  async getAllProducts(
    @Args('searchTerm', { type: () => String, nullable: true }) searchTerm?: string,
  ): Promise<Product[]> {
    return this.productService.getAllProducts(searchTerm);
  }

  @Query(() => Product, { name: 'getProduct', nullable: true })
  async getProduct(
    @Args('productId', { type: () => ID }) productId: string,
  ): Promise<Product> {
    return this.productService.getProduct(productId);
  }

  @Mutation(() => Product)
  async addProduct(
    @Args('input') input: AddProductInput,
  ): Promise<Product> {
    return this.productService.addProduct(input);
  }

  @Mutation(() => Product)
  async sellProduct(
    @Args('productId', { type: () => ID }) productId: string,
  ): Promise<Product> {
    return this.productService.sellProduct(productId);
  }

  @Mutation(() => Product)
  async addStock(
    @Args('productId', { type: () => ID }) productId: string,
  ): Promise<Product> {
    return this.productService.addStock(productId);
  }
}
