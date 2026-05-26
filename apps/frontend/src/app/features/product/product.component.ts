import { ChangeDetectionStrategy, Component, Input, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { MagneticDirective } from '@shared/directives/magnetic.directive';
import { ANIMALS, type Animal } from '@features/animals/animal.model';

@Component({
  selector: 'mb-product',
  standalone: true,
  imports: [ButtonComponent, MagneticDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (animal(); as a) {
      <article class="mx-auto max-w-container px-6 lg:px-12 py-16 lg:py-24">
        <nav class="text-xs text-text-secondary mb-8 font-mono uppercase tracking-wider">
          <a routerLink="/animals" class="hover:text-accent transition-colors">Подопечные</a>
          <span class="mx-2">/</span>
          <span>{{ a.name }}</span>
        </nav>

        <div class="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div class="relative overflow-hidden rounded-2xl aspect-[4/5] bg-bg-secondary">
            <img
              [src]="a.image"
              [alt]="'Фотография: ' + a.name"
              class="absolute inset-0 h-full w-full object-cover"
              loading="eager"
              decoding="async"
            />
          </div>

          <div>
            <span
              class="inline-block rounded-full bg-bg-secondary px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-text-secondary mb-4"
            >
              {{ a.species }} · {{ a.age }}
            </span>
            <h1 class="font-display text-h1 leading-tight">{{ a.name }}</h1>

            <ul class="mt-6 flex flex-wrap gap-2">
              @for (tag of a.tags; track tag) {
                <li
                  class="rounded-full bg-bg-secondary px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-text-secondary"
                >
                  {{ tag }}
                </li>
              }
            </ul>

            <p class="mt-8 text-body-lg text-text-secondary leading-relaxed">
              {{ a.story ?? a.teaser }}
            </p>

            <div class="mt-10 grid sm:grid-cols-3 gap-3 text-sm">
              <div class="rounded-xl border border-border bg-surface p-4">
                <p class="font-mono text-[10px] uppercase tracking-wider text-text-secondary">Здоровье</p>
                <p class="mt-1">Привит, обработан</p>
              </div>
              <div class="rounded-xl border border-border bg-surface p-4">
                <p class="font-mono text-[10px] uppercase tracking-wider text-text-secondary">Подходит</p>
                <p class="mt-1">В квартиру и в дом</p>
              </div>
              <div class="rounded-xl border border-border bg-surface p-4">
                <p class="font-mono text-[10px] uppercase tracking-wider text-text-secondary">Где</p>
                <p class="mt-1">Краснодар</p>
              </div>
            </div>

            <div class="mt-10 flex flex-col sm:flex-row gap-3">
              <a routerLink="/donate" mbMagnetic [magneticStrength]="0.3" class="inline-block">
                <ui-button size="lg" variant="primary">Хочу забрать {{ a.name }}</ui-button>
              </a>
              <a routerLink="/help" mbMagnetic [magneticStrength]="0.25" class="inline-block">
                <ui-button size="lg" variant="ghost">Взять опеку</ui-button>
              </a>
            </div>

            <p class="mt-6 text-xs text-text-secondary">
              После знакомства мы заполняем простую анкету и обсуждаем условия:
              это ради вашего и нашего спокойствия.
            </p>
          </div>
        </div>
      </article>
    } @else {
      <div class="mx-auto max-w-container px-6 lg:px-12 py-24 text-center">
        <p class="font-display text-h2">Этот хвостик уже нашёл дом.</p>
        <p class="mt-4 text-text-secondary">
          Посмотрите других подопечных, среди них точно есть ваш.
        </p>
        <a routerLink="/animals" class="mt-8 inline-block">
          <ui-button variant="primary">К подопечным</ui-button>
        </a>
      </div>
    }
  `,
})
export class ProductComponent {
  protected readonly slugSignal = signal<string | undefined>(undefined);

  @Input() set slug(value: string | undefined) {
    this.slugSignal.set(value);
  }

  protected readonly animal = computed<Animal | undefined>(() =>
    ANIMALS.find((a) => a.slug === this.slugSignal()),
  );
}
