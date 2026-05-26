import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'mb-empty-state',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex flex-col items-center justify-center text-center py-16 px-6">
      <div class="text-5xl mb-4 opacity-50">{{ icon }}</div>
      <h3 class="font-display text-h3 mb-2">{{ title }}</h3>
      <p class="text-text-secondary max-w-md">{{ description }}</p>
      <div class="mt-6"><ng-content /></div>
    </div>
  `,
})
export class EmptyStateComponent {
  @Input() icon = '🐾';
  @Input() title = 'Nothing here yet';
  @Input() description = '';
}
