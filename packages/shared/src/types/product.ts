import { ProductType } from '../enums';

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  image: string | null;
}

export interface ProductOption {
  id: string;
  name: string;
  values: string[];
}

export interface ProductVariant {
  id: string;
  attributes: Record<string, string>;
  sku: string;
  price: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription: string | null;
  type: ProductType;
  basePrice: number;
  images: string[];
  flavorNotes: string[];
  origin: string | null;
  roastLevel: string | null;
  process: string | null;
  altitude: string | null;
  brewMethods: string[];
  nutrition: Record<string, number | string> | null;
  ingredients: string[];
  isFeatured: boolean;
  isActive: boolean;
  category: Category;
  options: ProductOption[];
  variants: ProductVariant[];
  averageRating?: number;
  reviewCount?: number;
}

export interface ProductListFilters {
  type?: ProductType;
  category?: string;
  flavor?: string[];
  brewMethod?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sort?: 'popular' | 'price-asc' | 'price-desc' | 'new';
  page?: number;
  limit?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}
