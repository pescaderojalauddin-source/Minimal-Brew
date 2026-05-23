import { IsEnum, IsOptional, IsString } from 'class-validator';

export enum DeliveryMethod {
  PICKUP = 'pickup',
  COURIER = 'courier',
}

export class CreateOrderDto {
  @IsEnum(DeliveryMethod)
  deliveryMethod!: DeliveryMethod;

  @IsOptional()
  @IsString()
  addressId?: string;

  @IsOptional()
  @IsString()
  pickupPointId?: string;

  @IsOptional()
  @IsString()
  promoCode?: string;
}
