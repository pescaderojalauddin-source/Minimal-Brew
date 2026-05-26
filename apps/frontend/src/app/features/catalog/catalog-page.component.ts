import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { AnimalCardComponent } from '@features/animals/animal-card.component';
import { ANIMALS, type Animal } from '@features/animals/animal.model';

type SpeciesFilter = 'all' | 'Собака' | 'Кошка';

@Component({
  selector: 'mb-catalog-page',
  standalone: true,
  imports: [AnimalCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mx-auto max-w-container px-6 lg:px-12 py-20 lg:py-28">
      <header class="max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
          Подопечные
        </p>
        <h1 class="font-display text-h1 leading-tight text-balance">
          Наши хвостики ждут <em class="not-italic text-accent">своего человека</em>.
        </h1>
        <p class="mt-6 text-body-lg text-text-secondary leading-relaxed">
          Все животные привиты, обработаны от паразитов и осмотрены ветеринаром.
          Перед знакомством мы созваниваемся и спокойно обо всём говорим.
        </p>
      </header>

      <!-- Filter bar -->
      <div
        class="mt-12 flex flex-wrap items-center gap-2 border-b border-border pb-4"
        role="tablist"
        aria-label="Фильтр по виду"
      >
        @for (option of filterOptions; track option.value) {
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="filter() === option.value"
            (click)="filter.set(option.value)"
            class="filter-chip rounded-full px-4 py-2 text-sm transition-all duration-300"
            [class.is-active]="filter() === option.value"
          >
            {{ option.label }}
            <span class="font-mono text-xs text-text-secondary ml-1">
              {{ countFor(option.value) }}
            </span>
          </button>
        }
      </div>

      <!-- Grid -->
      @if (filteredAnimals().length > 0) {
        <div
          class="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
        >
          @for (animal of filteredAnimals(); track animal.slug; let i = $index) {
            <div
              class="reveal-card"
              [style.--i]="i"
            >
              <mb-animal-card [animal]="animal" />
            </div>
          }
        </div>
      } @else {
        <div class="mt-16 text-center text-text-secondary">
          <p class="font-display text-h3">Пока никого нет в этой категории.</p>
          <p class="mt-2 text-sm">Загляните чуть позже, или посмотрите все подопечные.</p>
        </div>
      }
    </section>
  `,
  styles: [
    `
      :host ::ng-deep .filter-chip {
        background: transparent;
        color: rgb(var(--text-secondary));
        border: 1px solid transparent;
      }
      :host ::ng-deep .filter-chip:hover {
        color: rgb(var(--text-primary));
        background: rgb(var(--bg-secondary));
      }
      :host ::ng-deep .filter-chip.is-active {
        background: rgb(var(--accent));
        color: white;
        border-color: rgb(var(--accent));
      }
      :host ::ng-deep .filter-chip.is-active .font-mono {
        color: rgba(255, 255, 255, 0.75);
      }
      :host ::ng-deep .reveal-card {
        opacity: 0;
        transform: translateY(16px);
        animation: card-fade 600ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
        animation-delay: calc(var(--i, 0) * 70ms);
      }
      @keyframes card-fade {
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,
  ],
})
export class CatalogPageComponent {
  protected readonly filter = signal<SpeciesFilter>('all');
  private readonly animals = ANIMALS;

  protected readonly filterOptions: { value: SpeciesFilter; label: string }[] = [
    { value: 'all', label: 'Все' },
    { value: 'Собака', label: 'Собаки' },
    { value: 'Кошка', label: 'Кошки' },
  ];

  protected readonly filteredAnimals = computed<Animal[]>(() => {
    const f = this.filter();
    if (f === 'all') return this.animals;
    return this.animals.filter((a) => a.species === f);
  });

  protected countFor(filter: SpeciesFilter): number {
    if (filter === 'all') return this.animals.length;
    return this.animals.filter((a) => a.species === filter).length;
  }
}
