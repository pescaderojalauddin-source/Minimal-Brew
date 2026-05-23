export enum Role {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

export enum OrderStatus {
  PENDING = 'PENDING',
  PAID = 'PAID',
  PREPARING = 'PREPARING',
  READY = 'READY',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
}

export enum ProductType {
  DRINK = 'DRINK',
  BEANS = 'BEANS',
  EQUIPMENT = 'EQUIPMENT',
}

export enum LoyaltyTier {
  BEAN = 'BEAN',
  SPROUT = 'SPROUT',
  ROASTER = 'ROASTER',
  BARISTA = 'BARISTA',
  MASTER = 'MASTER',
}

export enum DeliveryMethod {
  PICKUP = 'pickup',
  COURIER = 'courier',
}
