import { ChangeDetectionStrategy, Component } from '@angular/core';

const METHODS = [
  {
    name: 'V60',
    time: '3:30',
    ratio: '1:16',
    notes: 'Ярко, многослойно',
    image:
      'assets/brew-guide/v60.jpg',
  },
  {
    name: 'Aeropress',
    time: '2:00',
    ratio: '1:14',
    notes: 'Сочно, чисто',
    image:
      'assets/brew-guide/aeropress.jpg',
  },
  {
    name: 'Френч-пресс',
    time: '4:00',
    ratio: '1:15',
    notes: 'Плотно, насыщенно',
    image:
      'assets/brew-guide/french-press.jpg',
  },
  {
    name: 'Chemex',
    time: '4:30',
    ratio: '1:17',
    notes: 'Чайно, мягко',
    image:
      'assets/brew-guide/chemex.jpg',
  },
  {
    name: 'Колд-брю',
    time: '12:00:00',
    ratio: '1:8',
    notes: 'Гладко, без кислоты',
    image:
      'assets/brew-guide/cold-brew.jpg',
  },
];

@Component({
  selector: 'mb-brew-guide',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <header class="mb-16 max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
          Гид по завариванию
        </p>
        <h1 class="font-display text-h1 leading-tight text-balance">
          Рецепты для методов, которые мы любим.
        </h1>
      </header>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (m of methods; track m.name) {
          <article
            class="group overflow-hidden rounded-lg border border-border bg-surface transition-all duration-500 ease-out-expo hover:border-accent hover:shadow-soft"
          >
            <div class="relative aspect-[4/3] overflow-hidden bg-bg-secondary">
              <img
                [src]="m.image"
                [alt]="m.name"
                loading="lazy"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div class="p-8">
              <h2 class="font-display text-h3 mb-4">{{ m.name }}</h2>
              <dl class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <dt class="text-text-secondary">Время</dt>
                  <dd class="font-mono">{{ m.time }}</dd>
                </div>
                <div class="flex justify-between">
                  <dt class="text-text-secondary">Пропорция</dt>
                  <dd class="font-mono">{{ m.ratio }}</dd>
                </div>
                <div class="flex justify-between">
                  <dt class="text-text-secondary">Профиль</dt>
                  <dd>{{ m.notes }}</dd>
                </div>
              </dl>
              <p
                class="mt-6 text-sm text-text-secondary group-hover:text-accent transition-colors"
              >
                Пошаговый рецепт →
              </p>
            </div>
          </article>
        }
      </div>
    </div>
  `,
})
export class BrewGuideComponent {
  protected readonly methods = METHODS;
}
