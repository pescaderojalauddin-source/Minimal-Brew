import { LoyaltyTier, Role } from '../enums';

export interface User {
  id: string;
  email: string;
  name: string | null;
  phone: string | null;
  role: Role;
  loyaltyTier: LoyaltyTier;
  points: number;
  createdAt: string;
}

export interface Address {
  id: string;
  street: string;
  city: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  password: string;
  name?: string;
}
