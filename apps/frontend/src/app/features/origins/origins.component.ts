import { ChangeDetectionStrategy, Component } from '@angular/core';

const ORIGINS = [
  {
    country: 'Эфиопия',
    region: 'Йиргачеффе',
    notes: 'Цветы · Цитрус · Мёд',
    image:
      'assets/origins/ethiopia.jpg',
  },
  {
    country: 'Колумбия',
    region: 'Уила',
    notes: 'Шоколад · Карамель · Слива',
    image:
      'assets/origins/colombia.jpg',
  },
  {
    country: 'Кения',
    region: 'Ньери',
    notes: 'Смородина · Томат · Сахар',
    image:
      'assets/origins/kenya.jpg',
  },
  {
    country: 'Гватемала',
    region: 'Уэуэтенанго',
    notes: 'Какао · Миндаль · Апельсин',
    image:
      'assets/origins/guatemala.jpg',
  },
  {
    country: 'Коста-Рика',
    region: 'Таррасу',
    notes: 'Мёд · Яблоко · Грецкий орех',
    image:
      'assets/origins/costa-rica.jpg',
  },
  {
    country: 'Бразилия',
    region: 'Серрадо',
    notes: 'Шоколад · Орехи · Карамель',
    image:
      'assets/origins/brazil.jpg',
  },
];

@Component({
  selector: 'mb-origins',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <header class="mb-16 max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
          Происхождение
        </p>
        <h1 class="font-display text-h1 leading-tight text-balance">
          От фермы до вашей чашки.
        </h1>
        <p class="mt-6 text-body-lg text-text-secondary">
          Мы работаем с небольшими фермерами по всему кофейному поясу.
          Вот регионы, которые мы любим.
        </p>
      </header>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (o of origins; track o.country) {
          <article
            class="group overflow-hidden rounded-lg border border-border bg-surface transition-all duration-500 hover:border-accent hover:shadow-soft"
          >
            <div class="relative aspect-[4/3] overflow-hidden bg-bg-secondary">
              <img
                [src]="o.image"
                [alt]="o.country + ' · ' + o.region"
                loading="lazy"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div class="p-8">
              <p class="font-display text-h3 group-hover:text-accent transition-colors">
                {{ o.country }}
              </p>
              <p class="text-sm text-text-secondary mt-1">{{ o.region }}</p>
              <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mt-4">
                {{ o.notes }}
              </p>
            </div>
          </article>
        }
      </div>
    </div>
  `,
})
export class OriginsComponent {
  protected readonly origins = ORIGINS;
}
