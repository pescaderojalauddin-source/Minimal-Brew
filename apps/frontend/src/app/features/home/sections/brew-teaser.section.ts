import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IntersectDirective } from '@shared/directives/intersect.directive';

interface HelpCard {
  icon: string;
  title: string;
  description: string;
  cta: string;
  link: string;
}

const CARDS: HelpCard[] = [
  {
    icon: '🤝',
    title: 'Стать волонтёром',
    description: 'Помощь руками и временем: выгулять, погладить, выйти на дежурство.',
    cta: 'Записаться',
    link: '/help',
  },
  {
    icon: '🏡',
    title: 'Взять опеку',
    description: 'Дистанционная забота о конкретном хвостике: корм, лечение, прогулки.',
    cta: 'Выбрать друга',
    link: '/animals',
  },
  {
    icon: '💛',
    title: 'Сделать пожертвование',
    description: 'Любая сумма спасает жизни: лекарства, корм, операции, тёплые будки.',
    cta: 'Помочь сейчас',
    link: '/donate',
  },
];

@Component({
  selector: 'mb-brew-teaser',
  standalone: true,
  imports: [IntersectDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="how-to-help"
      appIntersect
      (appIntersect)="visible.set($event)"
      [class.is-visible]="visible()"
      class="reveal mx-auto max-w-container px-6 lg:px-12 py-24"
    >
      <header class="mb-12 max-w-2xl">
        <p
          class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4"
        >
          Как помочь
        </p>
        <h2 class="font-display text-h2 leading-tight text-balance">
          Три способа изменить чью-то жизнь.
        </h2>
        <p class="mt-4 text-body-lg text-text-secondary leading-relaxed">
          Выберите формат, который вам ближе. Любое участие важно.
        </p>
      </header>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        @for (card of cards; track card.title) {
          <a
            [routerLink]="card.link"
            class="group flex flex-col gap-5 rounded-2xl border border-border bg-surface p-8 transition-all duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-lift hover:border-accent/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            <span class="text-4xl" aria-hidden="true">{{ card.icon }}</span>
            <h3 class="font-display text-h3 leading-tight">
              {{ card.title }}
            </h3>
            <p class="text-text-secondary leading-relaxed">
              {{ card.description }}
            </p>
            <span
              class="mt-auto inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-accent transition-transform duration-300 group-hover:translate-x-1"
            >
              {{ card.cta }}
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
          </a>
        }
      </div>
    </section>
  `,
})
export class BrewTeaserSection {
  protected readonly visible = signal(false);
  protected readonly cards = CARDS;
}
