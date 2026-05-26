import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Animal } from './animal.model';

@Component({
  selector: 'mb-animal-card',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="group relative flex flex-col overflow-hidden rounded-2xl bg-surface border border-border transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-lift hover:border-accent/40"
    >
      <a
        [routerLink]="['/animals', animal.slug]"
        class="block focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary rounded-2xl"
      >
        <div class="relative aspect-[4/5] overflow-hidden bg-bg-secondary">
          <img
            [src]="animal.image"
            [alt]="'Фотография: ' + animal.name + ', ' + animal.species.toLowerCase()"
            loading="lazy"
            decoding="async"
            class="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
          />
          <!-- soft gradient at the bottom to make the species badge readable -->
          <div
            class="pointer-events-none absolute inset-x-0 bottom-0 h-32"
            [style.background]="'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.45) 100%)'"
            aria-hidden="true"
          ></div>
          <span
            class="absolute top-3 left-3 rounded-full bg-bg-primary/90 backdrop-blur px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-text-primary"
          >
            {{ animal.species }}
          </span>
        </div>

        <div class="flex flex-1 flex-col gap-3 p-5">
          <div class="flex items-baseline justify-between gap-3">
            <h3 class="font-display text-2xl leading-tight">
              {{ animal.name }}
            </h3>
            <span class="font-mono text-xs text-text-secondary whitespace-nowrap">
              {{ animal.age }}
            </span>
          </div>

          <p class="text-sm text-text-secondary leading-relaxed line-clamp-2">
            {{ animal.teaser }}
          </p>

          <ul class="mt-1 flex flex-wrap gap-1.5">
            @for (tag of animal.tags; track tag) {
              <li
                class="rounded-full bg-bg-secondary px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-text-secondary"
              >
                {{ tag }}
              </li>
            }
          </ul>

          <span
            class="mt-3 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent transition-transform duration-300 group-hover:translate-x-1"
          >
            Узнать историю
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </a>
    </article>
  `,
})
export class AnimalCardComponent {
  @Input({ required: true }) animal!: Animal;
}
