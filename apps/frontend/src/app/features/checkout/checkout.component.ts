import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyStateComponent } from '@shared/components/empty-state/empty-state.component';

@Component({
  selector: 'mb-checkout',
  standalone: true,
  imports: [EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <h1 class="font-display text-h1 mb-12">Checkout</h1>
      <mb-empty-state
        icon="💳"
        title="Checkout placeholder"
        description="Multi-step form (Info → Delivery → Payment) with Stripe will arrive in Sprint 4."
      />
    </div>
  `,
})
export class CheckoutComponent {}
