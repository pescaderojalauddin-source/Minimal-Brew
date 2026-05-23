import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'mb-login',
  standalone: true,
  imports: [FormsModule, ButtonComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-md px-6 py-20">
      <h1 class="font-display text-h2 mb-2 text-center">Welcome back</h1>
      <p class="text-text-secondary text-center mb-12">
        Log in to access your orders and favorites.
      </p>

      <form class="space-y-5">
        <label class="block">
          <span class="font-mono text-xs uppercase tracking-wider text-text-secondary">Email</span>
          <input
            type="email"
            name="email"
            class="mt-2 w-full bg-surface border border-border rounded-md px-4 py-3 focus:outline-none focus:border-accent transition-colors"
          />
        </label>
        <label class="block">
          <span class="font-mono text-xs uppercase tracking-wider text-text-secondary">Password</span>
          <input
            type="password"
            name="password"
            class="mt-2 w-full bg-surface border border-border rounded-md px-4 py-3 focus:outline-none focus:border-accent transition-colors"
          />
        </label>

        <ui-button type="submit" variant="primary" size="md" class="w-full block">
          Log in
        </ui-button>
      </form>

      <p class="text-center mt-8 text-sm text-text-secondary">
        No account yet?
        <a routerLink="/auth/register" class="text-accent hover:underline">Sign up</a>
      </p>
    </div>
  `,
})
export class LoginComponent {}
