import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '@core/services/toast.service';

@Component({
  selector: 'ui-toast-host',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      aria-live="polite"
      class="pointer-events-none fixed bottom-6 right-6 z-[1000] flex flex-col gap-3"
    >
      @for (toast of toasts.toasts(); track toast.id) {
        <div
          class="pointer-events-auto min-w-[260px] max-w-sm rounded-lg bg-surface text-text-primary
            shadow-soft-lg border border-border px-4 py-3 text-sm
            animate-[fade-up_400ms_var(--ease-out-expo)]"
          [class.border-success]="toast.kind === 'success'"
          [class.border-error]="toast.kind === 'error'"
        >
          {{ toast.message }}
        </div>
      }
    </div>
  `,
})
export class ToastHostComponent {
  protected readonly toasts = inject(ToastService);
}
