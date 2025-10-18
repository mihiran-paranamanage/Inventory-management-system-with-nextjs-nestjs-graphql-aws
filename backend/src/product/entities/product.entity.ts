import { ObjectType, Field, ID, Float, Int } from '@nestjs/graphql';

@ObjectType()
export class Product {
  @Field(() => ID)
  productId: string;

  @Field()
  productName: string;

  @Field()
  productCode: string;

  @Field(() => Float)
  cost: number;

  @Field(() => Float)
  sellingPrice: number;

  @Field(() => Int)
  quantity: number;

  @Field()
  createdDate: string;

  @Field()
  updatedDate: string;
}
