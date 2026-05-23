import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { PaginatedResponse, Product, ProductListFilters } from '@mb/shared';
import { ApiClient, Params } from './api-client';

@Injectable({ providedIn: 'root' })
export class ProductsApi {
  private api = inject(ApiClient);

  list(filters: ProductListFilters = {}): Observable<PaginatedResponse<Product>> {
    return this.api.get<PaginatedResponse<Product>>('/products', { ...filters } as Params);
  }

  featured(): Observable<Product[]> {
    return this.api.get<Product[]>('/products/featured');
  }

  bySlug(slug: string): Observable<Product> {
    return this.api.get<Product>(`/products/${slug}`);
  }
}
