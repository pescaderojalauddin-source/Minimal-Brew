import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { EmptyStateComponent } from '@shared/components/empty-state/empty-state.component';

@Component({
  selector: 'mb-product',
  standalone: true,
  imports: [EmptyStateComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <mb-empty-state
        icon="🫘"
        title="Страница товара — заглушка"
        [description]="'Слаг: ' + (slug || 'неизвестно') + '. Галерея, опции и детали — в спринте 2.'"
      />
    </div>
  `,
})
export class ProductComponent {
  @Input() slug?: string;
}
