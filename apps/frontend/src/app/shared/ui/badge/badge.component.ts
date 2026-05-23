import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

type Variant = 'default' | 'accent' | 'success' | 'error';

@Component({
  selector: 'ui-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span [class]="classes"><ng-content /></span>`,
})
export class BadgeComponent {
  @Input() variant: Variant = 'default';

  get classes(): string {
    const base = 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono uppercase tracking-wider';
    const variantMap: Record<Variant, string> = {
      default: `${base} bg-bg-secondary text-text-secondary`,
      accent: `${base} bg-accent/15 text-accent`,
      success: `${base} bg-success/15 text-success`,
      error: `${base} bg-error/15 text-error`,
    };
    return variantMap[this.variant];
  }
}
