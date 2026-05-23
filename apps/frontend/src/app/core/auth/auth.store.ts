import { Injectable, computed, signal } from '@angular/core';
import { Role, User } from '@mb/shared';

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private readonly _user = signal<User | null>(null);

  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);
  readonly isAdmin = computed(() => this._user()?.role === Role.ADMIN);

  setUser(user: User | null): void {
    this._user.set(user);
  }

  clear(): void {
    this._user.set(null);
  }
}
