import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyStateComponent } from '@shared/components/empty-state/empty-state.component';

@Component({
  selector: 'mb-admin',
  standalone: true,
  imports: [EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <h1 class="font-display text-h1 mb-12">Админка</h1>
      <mb-empty-state
        icon="📊"
        title="Админ-панель: заглушка"
        description="CRUD подопечных, отчёты по донатам, волонтёрами и историями: в следующих спринтах."
      />
    </div>
  `,
})
export class AdminComponent {}
