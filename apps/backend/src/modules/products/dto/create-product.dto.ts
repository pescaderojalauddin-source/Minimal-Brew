import { IsArray, IsBoolean, IsEnum, IsNumber, IsOptional, IsString } from 'class-validator';
import { ProductType } from '@prisma/client';

export class CreateProductDto {
  @IsString()
  name!: string;

  @IsString()
  slug!: string;

  @IsString()
  description!: string;

  @IsOptional()
  @IsString()
  longDescription?: string;

  @IsEnum(ProductType)
  type!: ProductType;

  @IsNumber()
  basePrice!: number;

  @IsString()
  categoryId!: string;

  @IsArray()
  @IsString({ each: true })
  images: string[] = [];

  @IsArray()
  @IsString({ each: true })
  flavorNotes: string[] = [];

  @IsOptional()
  @IsString()
  origin?: string;

  @IsOptional()
  @IsString()
  roastLevel?: string;

  @IsOptional()
  @IsString()
  process?: string;

  @IsOptional()
  @IsString()
  altitude?: string;

  @IsOptional()
  @IsBoolean()
  isFeatured?: boolean;
}
