import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EmptyStateComponent } from '@shared/components/empty-state/empty-state.component';

@Component({
  selector: 'mb-catalog-page',
  standalone: true,
  imports: [EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <header class="mb-12">
        <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
          Menu
        </p>
        <h1 class="font-display text-h1">All products</h1>
      </header>

      <mb-empty-state
        icon="☕"
        title="Catalog coming soon"
        description="The product grid, filters and sorting will live here. Sprint 2 of the roadmap."
      />
    </div>
  `,
})
export class CatalogPageComponent {}
