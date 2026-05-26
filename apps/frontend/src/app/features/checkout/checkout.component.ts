import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ToastService } from '@core/services/toast.service';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { IntersectDirective } from '@shared/directives/intersect.directive';

@Component({
  selector: 'mb-checkout',
  standalone: true,
  imports: [ButtonComponent, FormsModule, IntersectDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      appIntersect
      (appIntersect)="visible.set($event)"
      [class.is-visible]="visible()"
      class="reveal mx-auto max-w-container px-6 lg:px-12 py-16 lg:py-24"
    >
      <header class="max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
          Помочь приюту
        </p>
        <h1 class="font-display text-h1 leading-tight text-balance">
          Сделать <em class="not-italic text-accent">пожертвование</em>.
        </h1>
        <p class="mt-6 text-body-lg text-text-secondary leading-relaxed">
          Любая сумма помогает: 100 ₽ это сухой корм на день, 500 ₽ это вакцина,
          2000 ₽ это операция для одной лапы.
        </p>
      </header>

      <div class="mt-12 grid lg:grid-cols-12 gap-10 lg:gap-12">
        <!-- Amount picker -->
        <div class="lg:col-span-7">
          <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mb-4">
            Выберите сумму
          </p>
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            @for (amount of presets; track amount) {
              <button
                type="button"
                (click)="selectAmount(amount)"
                class="amount-chip rounded-2xl border border-border bg-surface px-4 py-5 text-left transition-all duration-300"
                [class.is-active]="selected() === amount"
              >
                <span class="block font-display text-2xl">{{ amount }} ₽</span>
                <span class="block mt-1 font-mono text-[10px] uppercase tracking-wider text-text-secondary">
                  {{ hintFor(amount) }}
                </span>
              </button>
            }
            <label
              class="amount-chip flex flex-col items-start rounded-2xl border border-border bg-surface px-4 py-5 cursor-text transition-all duration-300"
              [class.is-active]="!presets.includes(selected())"
            >
              <span class="font-mono text-[10px] uppercase tracking-wider text-text-secondary mb-1">
                Своя сумма
              </span>
              <span class="flex items-baseline gap-1">
                <input
                  type="number"
                  inputmode="numeric"
                  min="50"
                  [ngModel]="customAmount()"
                  (ngModelChange)="onCustom($event)"
                  name="custom"
                  placeholder="500"
                  class="w-24 bg-transparent font-display text-2xl focus:outline-none"
                />
                <span class="font-display text-2xl">₽</span>
              </span>
            </label>
          </div>

          <!-- Recurring toggle -->
          <label class="mt-6 flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              [(ngModel)]="recurring"
              name="recurring"
              class="h-5 w-5 accent-accent"
            />
            <span class="text-sm">
              Подписаться: списывать ежемесячно. Можно отписаться в один клик.
            </span>
          </label>
        </div>

        <!-- Summary + form -->
        <form
          class="lg:col-span-5 rounded-2xl border border-border bg-surface p-6 lg:p-8 flex flex-col gap-5"
          (ngSubmit)="submit()"
        >
          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary">Итого</p>
            <p class="mt-1 font-display text-h2 text-accent">
              {{ selected() }} ₽
              @if (recurring) {
                <span class="font-mono text-sm text-text-secondary">/ месяц</span>
              }
            </p>
          </div>

          <label class="flex flex-col gap-1.5">
            <span class="font-mono text-xs uppercase tracking-wider text-text-secondary">Имя</span>
            <input
              type="text"
              required
              name="name"
              [(ngModel)]="name"
              placeholder="Как к вам обращаться"
              class="bg-bg-primary border border-border rounded-full px-4 py-2.5 focus:outline-none focus:border-accent transition-colors"
            />
          </label>

          <label class="flex flex-col gap-1.5">
            <span class="font-mono text-xs uppercase tracking-wider text-text-secondary">Email</span>
            <input
              type="email"
              required
              name="email"
              [(ngModel)]="email"
              placeholder="вы@example.com"
              class="bg-bg-primary border border-border rounded-full px-4 py-2.5 focus:outline-none focus:border-accent transition-colors"
            />
          </label>

          <ui-button type="submit" variant="primary" size="lg">
            Помочь {{ selected() }} ₽
          </ui-button>

          <p class="text-xs text-text-secondary leading-relaxed">
            Это макет: реальная оплата подключается через Stripe или ЮKassa.
            Никаких данных мы пока не сохраняем.
          </p>
        </form>
      </div>

      <p class="mt-10 text-sm text-text-secondary">
        Нет возможности помочь финансами? <a routerLink="/help" class="text-accent hover:underline">Станьте волонтёром</a>,
        мы будем рады.
      </p>
    </section>
  `,
  styles: [
    `
      :host ::ng-deep .amount-chip {
        outline: none;
      }
      :host ::ng-deep .amount-chip:hover {
        border-color: rgb(var(--accent) / 0.5);
        background: rgb(var(--bg-secondary));
      }
      :host ::ng-deep .amount-chip.is-active {
        border-color: rgb(var(--accent));
        background: rgb(var(--accent) / 0.08);
      }
    `,
  ],
})
export class CheckoutComponent {
  protected readonly visible = signal(false);
  protected readonly presets = [100, 500, 1000, 2000, 5000];
  protected readonly selected = signal<number>(500);
  protected readonly customAmount = signal<number | null>(null);
  protected recurring = false;
  protected name = '';
  protected email = '';

  private toast = inject(ToastService);

  protected selectAmount(amount: number): void {
    this.selected.set(amount);
    this.customAmount.set(null);
  }

  protected onCustom(value: number | null): void {
    this.customAmount.set(value);
    if (value && value > 0) {
      this.selected.set(value);
    }
  }

  protected hintFor(amount: number): string {
    if (amount <= 100) return 'Корм на день';
    if (amount <= 500) return 'Вакцина';
    if (amount <= 1000) return 'Будка и плед';
    if (amount <= 2000) return 'Операция';
    return 'Реабилитация';
  }

  protected submit(): void {
    if (!this.name || !this.email || !this.selected()) return;
    const word = this.recurring ? 'ежемесячно' : 'разово';
    this.toast.success(`Спасибо, ${this.name}! Помощь ${this.selected()} ₽ ${word}.`);
    this.name = '';
    this.email = '';
  }
}
