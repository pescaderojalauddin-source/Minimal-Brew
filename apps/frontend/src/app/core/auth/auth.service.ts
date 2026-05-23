import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { LoginPayload, RegisterPayload, User } from '@mb/shared';
import { environment } from '../../../environments/environment';
import { AuthStore } from './auth.store';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private store = inject(AuthStore);

  private readonly base = `${environment.apiUrl}/auth`;

  register(payload: RegisterPayload): Observable<User> {
    return this.http
      .post<User>(`${this.base}/register`, payload, { withCredentials: true })
      .pipe(tap((user) => this.store.setUser(user)));
  }

  login(payload: LoginPayload): Observable<User> {
    return this.http
      .post<User>(`${this.base}/login`, payload, { withCredentials: true })
      .pipe(tap((user) => this.store.setUser(user)));
  }

  logout(): Observable<void> {
    return this.http
      .post<void>(`${this.base}/logout`, {}, { withCredentials: true })
      .pipe(tap(() => this.store.clear()));
  }

  fetchMe(): Observable<User> {
    return this.http
      .get<User>(`${this.base}/me`, { withCredentials: true })
      .pipe(tap((user) => this.store.setUser(user)));
  }

  refresh(): Observable<void> {
    return this.http.post<void>(`${this.base}/refresh`, {}, { withCredentials: true });
  }
}
