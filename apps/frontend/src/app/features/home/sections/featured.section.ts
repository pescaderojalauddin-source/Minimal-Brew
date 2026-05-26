import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IntersectDirective } from '@shared/directives/intersect.directive';
import { AnimalCardComponent } from '@features/animals/animal-card.component';
import { ANIMALS } from '@features/animals/animal.model';

@Component({
  selector: 'mb-featured-section',
  standalone: true,
  imports: [IntersectDirective, AnimalCardComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      appIntersect
      (appIntersect)="visible.set($event)"
      [class.is-visible]="visible()"
      class="reveal mx-auto max-w-container px-6 lg:px-12 py-24"
    >
      <div class="flex flex-wrap items-end justify-between gap-6 mb-12">
        <div>
          <p
            class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4"
          >
            Подопечные
          </p>
          <h2 class="font-display text-h2 text-balance">
            Наши подопечные ждут.
          </h2>
          <p class="mt-4 text-text-secondary max-w-md leading-relaxed">
            Каждый из них уже умеет любить. Осталось познакомиться.
          </p>
        </div>
        <a
          routerLink="/animals"
          class="inline-flex items-center gap-2 text-sm hover:text-accent transition-colors whitespace-nowrap"
        >
          Смотреть всех
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        @for (animal of animals; track animal.slug) {
          <mb-animal-card [animal]="animal" />
        }
      </div>
    </section>
  `,
})
export class FeaturedSection {
  protected readonly visible = signal(false);
  protected readonly animals = ANIMALS.slice(0, 4);
}
