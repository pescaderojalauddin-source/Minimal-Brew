import { DeliveryMethod, OrderStatus } from '../enums';
import { Address } from './user';
import { Product, ProductVariant } from './product';

export interface CartItem {
  id: string;
  variantId: string;
  variant: ProductVariant & { product: Pick<Product, 'id' | 'name' | 'slug' | 'images'> };
  quantity: number;
}

export interface Cart {
  id: string;
  items: CartItem[];
  subtotal: number;
}

export interface OrderItem {
  id: string;
  variantId: string;
  variant: ProductVariant & { product: Pick<Product, 'id' | 'name' | 'slug' | 'images'> };
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  number: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  total: number;
  promoCode: string | null;
  deliveryMethod: DeliveryMethod;
  address: Address | null;
  paidAt: string | null;
  createdAt: string;
}

export interface CreateOrderPayload {
  deliveryMethod: DeliveryMethod;
  addressId?: string;
  pickupPointId?: string;
  promoCode?: string;
}

export interface PaymentIntentResponse {
  clientSecret: string;
  paymentIntentId: string;
}
