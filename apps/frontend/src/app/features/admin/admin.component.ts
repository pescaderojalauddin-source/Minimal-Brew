import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyStateComponent } from '@shared/components/empty-state/empty-state.component';

@Component({
  selector: 'mb-admin',
  standalone: true,
  imports: [EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <h1 class="font-display text-h1 mb-12">Admin</h1>
      <mb-empty-state
        icon="📊"
        title="Admin panel placeholder"
        description="Products CRUD, orders management, dashboard with charts — Sprint 7."
      />
    </div>
  `,
})
export class AdminComponent {}
