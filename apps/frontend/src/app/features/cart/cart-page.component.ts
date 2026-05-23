import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EmptyStateComponent } from '@shared/components/empty-state/empty-state.component';
import { ButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'mb-cart-page',
  standalone: true,
  imports: [EmptyStateComponent, ButtonComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <h1 class="font-display text-h1 mb-12">Your cart</h1>

      <mb-empty-state
        icon="🛒"
        title="Your cart is empty"
        description="When you add something, it'll appear here. The drawer and full cart page land in Sprint 3."
      >
        <a routerLink="/menu">
          <ui-button variant="primary">Browse the menu →</ui-button>
        </a>
      </mb-empty-state>
    </div>
  `,
})
export class CartPageComponent {}
