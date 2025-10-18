import { InputType, Field, Float, Int } from '@nestjs/graphql';
import { IsString, IsNumber, IsPositive, Min, IsNotEmpty } from 'class-validator';

@InputType()
export class AddProductInput {
  @Field()
  @IsString()
  @IsNotEmpty()
  productName: string;

  @Field()
  @IsString()
  @IsNotEmpty()
  productCode: string;

  @Field(() => Float)
  @IsNumber()
  @IsPositive()
  cost: number;

  @Field(() => Float)
  @IsNumber()
  @IsPositive()
  sellingPrice: number;

  @Field(() => Int)
  @IsNumber()
  @Min(0)
  quantity: number;
}
