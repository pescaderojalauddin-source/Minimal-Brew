import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '@mb/shared';
import { ApiClient } from './api-client';

@Injectable({ providedIn: 'root' })
export class CategoriesApi {
  private api = inject(ApiClient);

  list(): Observable<Category[]> {
    return this.api.get<Category[]>('/categories');
  }
}
