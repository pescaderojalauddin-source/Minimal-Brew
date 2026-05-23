import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'ui-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div class="skeleton" [style.width]="width" [style.height]="height"></div>`,
})
export class SkeletonComponent {
  @Input() width = '100%';
  @Input() height = '1rem';
}
