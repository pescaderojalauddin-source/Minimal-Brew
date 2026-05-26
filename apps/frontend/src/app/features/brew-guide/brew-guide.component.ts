import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { IntersectDirective } from '@shared/directives/intersect.directive';
import { MagneticDirective } from '@shared/directives/magnetic.directive';

interface HelpWay {
  name: string;
  lead: string;
  description: string;
  steps: string[];
  image: string;
  cta: { label: string; link: string };
}

const WAYS: HelpWay[] = [
  {
    name: 'Волонтёрство',
    lead: 'Если есть свободные руки и пара часов в неделю',
    description:
      'Помощь по приюту: выгулы, кормление, фотосессии для соцсетей,' +
      ' дежурства у ветеринара. Опыт не требуется, всему научим.',
    steps: [
      'Заполнить короткую анкету',
      'Прийти на знакомство в вольер',
      'Выбрать удобную смену',
      'Получить наставника на первый месяц',
    ],
    image:
      'https://images.unsplash.com/photo-1583511655802-41b04afdde36?w=1200&q=80&auto=format&fit=crop',
    cta: { label: 'Записаться волонтёром', link: '/donate' },
  },
  {
    name: 'Опека',
    lead: 'Дистанционная забота о конкретном животном',
    description:
      'Вы выбираете хвостика и берёте на себя расходы по нему: корм,' +
      ' лекарства, прививки. Получаете фото и видео каждую неделю.',
    steps: [
      'Выбрать животное в каталоге',
      'Согласовать сумму и формат',
      'Ежемесячный отчёт от приюта',
      'Возможность встретиться лично',
    ],
    image:
      'https://images.unsplash.com/photo-1444212477490-ca407925329e?w=1200&q=80&auto=format&fit=crop',
    cta: { label: 'Выбрать хвостика', link: '/animals' },
  },
  {
    name: 'Пожертвование',
    lead: 'Самый простой способ помочь сразу всем',
    description:
      'Деньги идут на корм, лекарства, операции, отопление и оплату вольеров.' +
      ' Раз в месяц мы публикуем подробный отчёт.',
    steps: [
      'Разовый перевод любой суммой',
      'Или подписка на ежемесячный платёж',
      'Прозрачный отчёт публично',
      'Документы для налогового вычета',
    ],
    image:
      'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=1200&q=80&auto=format&fit=crop',
    cta: { label: 'Помочь сейчас', link: '/donate' },
  },
  {
    name: 'Корм и вещи',
    lead: 'Если хотите помочь не деньгами, а руками',
    description:
      'Принимаем сухой и влажный корм, наполнители, пелёнки, лекарства из' +
      ' списка, старые одеяла. Можно привезти лично или заказать доставку.',
    steps: [
      'Посмотреть актуальный список нужд',
      'Выбрать удобный способ передачи',
      'Получить фото вашего вклада',
      'Стать постоянным помощником',
    ],
    image:
      'https://images.unsplash.com/photo-1583336663277-620dc1996580?w=1200&q=80&auto=format&fit=crop',
    cta: { label: 'Смотреть нужды', link: '/help' },
  },
  {
    name: 'Репост',
    lead: 'Самое недооценённое супероружие',
    description:
      'Один репост может привести в семью хвостика, который ждал годами.' +
      ' Подпишитесь и делитесь нашими постами с друзьями.',
    steps: [
      'Подписаться на соцсети приюта',
      'Делиться постами с пометкой',
      'Рассказывать друзьям и близким',
      'Привести знакомых на экскурсию',
    ],
    image:
      'https://images.unsplash.com/photo-1517331156700-3c241d2b4d83?w=1200&q=80&auto=format&fit=crop',
    cta: { label: 'Перейти в Telegram', link: '/help' },
  },
];

@Component({
  selector: 'mb-brew-guide',
  standalone: true,
  imports: [ButtonComponent, IntersectDirective, MagneticDirective, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="mx-auto max-w-container px-6 lg:px-12 py-16 lg:py-24">
      <header class="mb-16 max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
          Как помочь
        </p>
        <h1 class="font-display text-h1 leading-tight text-balance">
          Пять способов изменить чью-то жизнь.
        </h1>
        <p class="mt-6 text-body-lg text-text-secondary leading-relaxed">
          Любое участие важно. Выберите формат, который ближе вам сейчас:
          через месяц можно поменять.
        </p>
      </header>

      <div class="grid gap-8">
        @for (way of ways; track way.name; let i = $index) {
          <article
            appIntersect
            (appIntersect)="visibleAt(i, $event)"
            [class.is-visible]="isVisible(i)"
            class="reveal grid lg:grid-cols-12 gap-6 lg:gap-10 items-center rounded-2xl border border-border bg-surface p-6 lg:p-8 transition-shadow duration-500 hover:shadow-lift"
            [class.lg:flex-row-reverse]="i % 2 === 1"
          >
            <div
              class="relative lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-bg-secondary"
              [class.lg:order-2]="i % 2 === 1"
            >
              <img
                [src]="way.image"
                [alt]="way.name + ': иллюстрация'"
                class="absolute inset-0 h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div class="lg:col-span-7">
              <p class="font-mono text-xs uppercase tracking-wider text-text-secondary">
                Способ 0{{ i + 1 }}
              </p>
              <h2 class="mt-2 font-display text-h2 leading-tight">{{ way.name }}</h2>
              <p class="mt-2 text-text-secondary">{{ way.lead }}</p>
              <p class="mt-4 leading-relaxed">{{ way.description }}</p>

              <ol class="mt-6 grid sm:grid-cols-2 gap-2 text-sm">
                @for (step of way.steps; track step; let j = $index) {
                  <li class="flex items-start gap-3">
                    <span
                      class="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent font-mono text-xs"
                    >
                      {{ j + 1 }}
                    </span>
                    <span class="leading-snug">{{ step }}</span>
                  </li>
                }
              </ol>

              <div class="mt-7">
                <a
                  [routerLink]="way.cta.link"
                  mbMagnetic
                  [magneticStrength]="0.25"
                  class="inline-block"
                >
                  <ui-button variant="primary">{{ way.cta.label }}</ui-button>
                </a>
              </div>
            </div>
          </article>
        }
      </div>
    </section>
  `,
})
export class BrewGuideComponent {
  protected readonly ways = WAYS;
  private readonly visibility = signal<Record<number, boolean>>({});

  protected visibleAt(index: number, v: boolean): void {
    if (!v) return;
    this.visibility.update((prev) => ({ ...prev, [index]: true }));
  }

  protected isVisible(index: number): boolean {
    return this.visibility()[index] ?? false;
  }
}
