import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

type Variant = 'primary' | 'ghost' | 'outline';
type Size = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      [type]="type"
      [disabled]="disabled"
      [attr.aria-label]="ariaLabel"
      [class]="classes"
    >
      <ng-content />
    </button>
  `,
  styles: [
    `
      :host {
        display: inline-block;
      }
      button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border-radius: 9999px;
        font-weight: 500;
        letter-spacing: 0.01em;
        transition:
          background-color var(--duration-fast) var(--ease-out-expo),
          color var(--duration-fast) var(--ease-out-expo),
          transform var(--duration-fast) var(--ease-out-expo),
          box-shadow var(--duration-fast) var(--ease-out-expo);
      }
      button:active:not(:disabled) {
        transform: scale(0.97);
      }
      button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `,
  ],
})
export class ButtonComponent {
  @Input() variant: Variant = 'primary';
  @Input() size: Size = 'md';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() ariaLabel?: string;

  get classes(): string {
    const sizeMap: Record<Size, string> = {
      sm: 'px-4 py-2 text-sm',
      md: 'px-6 py-3 text-base',
      lg: 'px-8 py-4 text-lg',
    };
    const variantMap: Record<Variant, string> = {
      primary:
        'bg-accent text-bg-primary hover:bg-accent-hover shadow-soft',
      ghost: 'bg-transparent text-text-primary hover:bg-bg-secondary',
      outline:
        'border border-border text-text-primary hover:border-accent hover:text-accent',
    };
    return `${sizeMap[this.size]} ${variantMap[this.variant]}`;
  }
}
