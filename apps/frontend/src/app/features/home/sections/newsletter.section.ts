import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IntersectDirective } from '@shared/directives/intersect.directive';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { ToastService } from '@core/services/toast.service';

@Component({
  selector: 'mb-newsletter-section',
  standalone: true,
  imports: [IntersectDirective, ButtonComponent, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      appIntersect
      (appIntersect)="visible.set($event)"
      [class.is-visible]="visible()"
      class="reveal mx-auto max-w-container px-6 lg:px-12 py-24 text-center"
    >
      <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
        Счастливые истории
      </p>
      <h2 class="font-display text-h2 leading-tight text-balance max-w-2xl mx-auto">
        Хочу получать счастливые истории из приюта.
      </h2>
      <p class="mt-4 text-text-secondary max-w-md mx-auto">
        Один раз в месяц: кто нашёл дом, кого вылечили, как прошла выставка.
        Без спама.
      </p>

      <form
        class="mt-10 mx-auto flex max-w-md gap-3 items-center"
        (ngSubmit)="submit()"
      >
        <input
          type="email"
          required
          name="email"
          placeholder="вы@example.com"
          [(ngModel)]="email"
          class="flex-1 bg-surface border border-border rounded-full px-5 py-3 text-base placeholder:text-text-secondary/60 focus:outline-none focus:border-accent transition-colors"
          aria-label="Адрес электронной почты"
        />
        <ui-button type="submit" variant="primary" size="md">Подписаться</ui-button>
      </form>
    </section>
  `,
})
export class NewsletterSection {
  protected readonly visible = signal(false);
  protected email = '';
  private toast = inject(ToastService);

  submit(): void {
    if (!this.email) return;
    this.toast.success(`Спасибо! Пришлём историю на ${this.email}.`);
    this.email = '';
  }
}
