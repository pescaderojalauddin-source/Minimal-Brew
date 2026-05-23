import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'mb-register',
  standalone: true,
  imports: [FormsModule, ButtonComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-md px-6 py-20">
      <h1 class="font-display text-h2 mb-2 text-center">Create an account</h1>
      <p class="text-text-secondary text-center mb-12">
        Join Minimal Brew. It's free, of course.
      </p>

      <form class="space-y-5">
        <label class="block">
          <span class="font-mono text-xs uppercase tracking-wider text-text-secondary">Name</span>
          <input
            type="text"
            name="name"
            class="mt-2 w-full bg-surface border border-border rounded-md px-4 py-3 focus:outline-none focus:border-accent transition-colors"
          />
        </label>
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
          Create account
        </ui-button>
      </form>

      <p class="text-center mt-8 text-sm text-text-secondary">
        Already have one?
        <a routerLink="/auth/login" class="text-accent hover:underline">Log in</a>
      </p>
    </div>
  `,
})
export class RegisterComponent {}
