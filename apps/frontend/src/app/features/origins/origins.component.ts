import { ChangeDetectionStrategy, Component } from '@angular/core';

const ORIGINS = [
  {
    country: 'Эфиопия',
    region: 'Йиргачеффе',
    notes: 'Цветы · Цитрус · Мёд',
    image:
      'https://images.unsplash.com/photo-1518057111178-44a106bad636?w=900&q=80&auto=format&fit=crop',
  },
  {
    country: 'Колумбия',
    region: 'Уила',
    notes: 'Шоколад · Карамель · Слива',
    image:
      'https://images.unsplash.com/photo-1442550528053-c431ecb55509?w=900&q=80&auto=format&fit=crop',
  },
  {
    country: 'Кения',
    region: 'Ньери',
    notes: 'Смородина · Томат · Сахар',
    image:
      'https://images.unsplash.com/photo-1611854779393-1b2da9d400fe?w=900&q=80&auto=format&fit=crop',
  },
  {
    country: 'Гватемала',
    region: 'Уэуэтенанго',
    notes: 'Какао · Миндаль · Апельсин',
    image:
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&q=80&auto=format&fit=crop',
  },
  {
    country: 'Коста-Рика',
    region: 'Таррасу',
    notes: 'Мёд · Яблоко · Грецкий орех',
    image:
      'https://images.unsplash.com/photo-1494314675425-9efbb83bdc7c?w=900&q=80&auto=format&fit=crop',
  },
  {
    country: 'Бразилия',
    region: 'Серрадо',
    notes: 'Шоколад · Орехи · Карамель',
    image:
      'https://images.unsplash.com/photo-1559525839-d9acfd3fd02f?w=900&q=80&auto=format&fit=crop',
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
