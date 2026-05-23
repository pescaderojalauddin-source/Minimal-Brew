import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IntersectDirective } from '@shared/directives/intersect.directive';

interface MenuItem {
  name: string;
  price: number;
  volume: string;
  image: string;
}

interface MenuSection {
  id: string;
  title: string;
  items: MenuItem[];
}

const SECTIONS: MenuSection[] = [
  {
    id: 'signature',
    title: 'Авторский кофе',
    items: [
      {
        name: 'Вьетнамская классика',
        price: 240,
        volume: '180 мл',
        image: 'assets/menu/signature/vietnamskaya-klassika.jpg',
      },
      {
        name: 'Бичерин',
        price: 280,
        volume: '300 мл',
        image: 'assets/menu/signature/bicherin.jpg',
      },
      {
        name: 'Бон-бон',
        price: 280,
        volume: '300 мл',
        image: 'assets/menu/signature/bon-bon.jpg',
      },
      {
        name: 'Кофе по-генуэзски',
        price: 280,
        volume: '300 мл',
        image: 'assets/menu/signature/po-genueszki.jpg',
      },
      {
        name: 'Кофе по-ливийски с куркумой',
        price: 260,
        volume: '300 мл',
        image: 'assets/menu/signature/po-liviiski-s-kurkumoi.jpg',
      },
      {
        name: 'Кофе по-сингапурски',
        price: 280,
        volume: '300 мл',
        image: 'assets/menu/signature/po-singapurski.jpg',
      },
      {
        name: 'Мачу-Пикчу',
        price: 240,
        volume: '180 мл',
        image: 'assets/menu/signature/machu-picchu.jpg',
      },
    ],
  },
  {
    id: 'classic',
    title: 'Классический кофе',
    items: [
      {
        name: 'Американо',
        price: 200,
        volume: '200 мл',
        image: 'assets/menu/classic/americano.jpg',
      },
      {
        name: 'Капучино',
        price: 220,
        volume: '200 мл',
        image: 'assets/menu/classic/cappuccino.jpg',
      },
      {
        name: 'Латте',
        price: 260,
        volume: '300 мл',
        image: 'assets/menu/classic/latte.jpg',
      },
      {
        name: 'Раф',
        price: 300,
        volume: '300 мл',
        image: 'assets/menu/classic/raf.jpg',
      },
      {
        name: 'Флэт уайт',
        price: 180,
        volume: '200 мл',
        image: 'assets/menu/classic/flat-white.jpg',
      },
      {
        name: 'Эспрессо',
        price: 120,
        volume: '30 мл',
        image: 'assets/menu/classic/espresso.jpg',
      },
      {
        name: 'Эспрессо лунго',
        price: 170,
        volume: '180 мл',
        image: 'assets/menu/classic/espresso-lungo.jpg',
      },
      {
        name: 'Мокачино',
        price: 320,
        volume: '300 мл',
        image: 'assets/menu/classic/mochaccino.jpg',
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Десерты',
    items: [
      {
        name: 'Чизкейк «Сникерс»',
        price: 260,
        volume: '140 г',
        image: 'assets/menu/desserts/cheesecake-snickers.jpg',
      },
      {
        name: 'Пирожное «Москва»',
        price: 295,
        volume: '135 г',
        image: 'assets/menu/desserts/moskva.jpg',
      },
      {
        name: 'Пирожное «Эстерхази»',
        price: 280,
        volume: '130 г',
        image: 'assets/menu/desserts/esterhazi.jpg',
      },
      {
        name: 'Пирожное «Красный бархат»',
        price: 230,
        volume: '130 г',
        image: 'assets/menu/desserts/red-velvet.jpg',
      },
      {
        name: 'Пирог творожный маковый',
        price: 240,
        volume: '200 г',
        image: 'assets/menu/desserts/makoviy.jpg',
      },
      {
        name: 'Тарт творожный с брусникой',
        price: 200,
        volume: '125 г',
        image: 'assets/menu/desserts/tart-brusnika.jpg',
      },
      {
        name: 'Пирог с черносливом и курагой',
        price: 230,
        volume: '200 г',
        image: 'assets/menu/desserts/chernosliv-kuraga.jpg',
      },
      {
        name: 'Капкейк детский',
        price: 180,
        volume: '90 г',
        image: 'assets/menu/desserts/capcake-detsky.jpg',
      },
    ],
  },
];

@Component({
  selector: 'mb-catalog-page',
  standalone: true,
  imports: [IntersectDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <header class="mb-16 max-w-2xl">
        <p
          class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4"
        >
          Меню
        </p>
        <h1 class="font-display text-h1 leading-tight text-balance">
          Авторский кофе, классика и десерты.
        </h1>
        <p class="mt-6 text-body-lg text-text-secondary">
          Сварено и собрано вручную. Цены указаны в рублях.
        </p>
      </header>

      @for (section of sections; track section.id) {
        <section
          [id]="section.id"
          appIntersect
          class="reveal mb-20 last:mb-0"
          [class.is-visible]="true"
        >
          <header class="mb-8 flex items-end justify-between gap-6">
            <h2 class="font-display text-h2 leading-tight">
              {{ section.title }}
            </h2>
            <p
              class="font-mono text-xs uppercase tracking-wider text-text-secondary"
            >
              {{ section.items.length }} позиций
            </p>
          </header>

          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            @for (item of section.items; track item.name) {
              <article
                class="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface transition-all duration-500 ease-out-expo hover:border-accent hover:shadow-soft"
              >
                <div
                  class="relative aspect-square overflow-hidden bg-bg-secondary"
                >
                  <img
                    [src]="item.image"
                    [alt]="item.name"
                    loading="lazy"
                    class="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    (error)="onImageError($event)"
                  />
                  <div
                    class="placeholder pointer-events-none absolute inset-0 grid place-items-center text-5xl text-text-secondary/30 transition-opacity duration-300"
                  >
                    ☕
                  </div>
                </div>
                <div class="flex flex-1 flex-col gap-3 p-5">
                  <h3
                    class="font-mono text-xs uppercase tracking-wider text-text-primary line-clamp-2"
                  >
                    {{ item.name }}
                  </h3>
                  <div class="mt-auto flex items-baseline gap-2">
                    <span class="font-display text-h3 text-accent">
                      {{ item.price }} ₽
                    </span>
                    <span class="font-mono text-xs text-text-secondary">
                      / {{ item.volume }}
                    </span>
                  </div>
                </div>
              </article>
            }
          </div>
        </section>
      }
    </div>
  `,
  styles: [
    `
      :host ::ng-deep article img {
        background: var(--rgb-bg-secondary, transparent);
      }
      :host ::ng-deep article img[data-broken='true'] {
        opacity: 0;
      }
      :host ::ng-deep article img:not([data-broken='true']) + .placeholder {
        opacity: 0;
      }
    `,
  ],
})
export class CatalogPageComponent {
  protected readonly sections = SECTIONS;

  protected onImageError(event: Event): void {
    const img = event.target as HTMLImageElement | null;
    if (img) img.dataset['broken'] = 'true';
  }
}
