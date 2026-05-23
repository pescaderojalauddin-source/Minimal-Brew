import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IntersectDirective } from '@shared/directives/intersect.directive';
import { ProductType } from '@mb/shared';
import type { Product } from '@mb/shared';
import { ProductCardComponent } from '@shared/components/product-card/product-card.component';

const SAMPLE: Product[] = [
  {
    id: '1',
    name: 'Эфиопия «Конга»',
    slug: 'yirgacheffe-konga',
    description: 'Цветочный, цитрус, мёд',
    longDescription: null,
    type: ProductType.BEANS,
    basePrice: 18,
    images: [
      'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=900&q=80&auto=format&fit=crop',
    ],
    flavorNotes: ['Цветочный', 'Цитрус', 'Мёд'],
    origin: 'Эфиопия, Йиргачеффе',
    roastLevel: 'Светлая',
    process: 'Мытая',
    altitude: '1900–2200 м',
    brewMethods: ['V60', 'Aeropress'],
    nutrition: null,
    ingredients: [],
    isFeatured: true,
    isActive: true,
    category: { id: 'c1', name: 'Зёрна', slug: 'beans', parentId: null, image: null },
    options: [],
    variants: [],
  },
  {
    id: '2',
    name: 'Колумбия «Ла Эсперанса»',
    slug: 'colombia-la-esperanza',
    description: 'Шоколад, карамель, слива',
    longDescription: null,
    type: ProductType.BEANS,
    basePrice: 16,
    images: [
      'https://images.unsplash.com/photo-1559525839-d9acfd3fd02f?w=900&q=80&auto=format&fit=crop',
    ],
    flavorNotes: ['Шоколад', 'Карамель', 'Слива'],
    origin: 'Колумбия, Уила',
    roastLevel: 'Средняя',
    process: 'Мытая',
    altitude: '1700 м',
    brewMethods: ['Эспрессо', 'V60'],
    nutrition: null,
    ingredients: [],
    isFeatured: true,
    isActive: true,
    category: { id: 'c1', name: 'Зёрна', slug: 'beans', parentId: null, image: null },
    options: [],
    variants: [],
  },
  {
    id: '3',
    name: 'Кения Ньери AA',
    slug: 'kenya-nyeri-aa',
    description: 'Чёрная смородина, томат, тростниковый сахар',
    longDescription: null,
    type: ProductType.BEANS,
    basePrice: 20,
    images: [
      'https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=900&q=80&auto=format&fit=crop',
    ],
    flavorNotes: ['Смородина', 'Томат', 'Тростник'],
    origin: 'Кения, Ньери',
    roastLevel: 'Светлая',
    process: 'Мытая',
    altitude: '1800 м',
    brewMethods: ['V60', 'Chemex'],
    nutrition: null,
    ingredients: [],
    isFeatured: true,
    isActive: true,
    category: { id: 'c1', name: 'Зёрна', slug: 'beans', parentId: null, image: null },
    options: [],
    variants: [],
  },
  {
    id: '4',
    name: 'Пуровер V60',
    slug: 'v60-dripper',
    description: 'Керамика, медленно, красиво',
    longDescription: null,
    type: ProductType.EQUIPMENT,
    basePrice: 28,
    images: [
      'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=900&q=80&auto=format&fit=crop',
    ],
    flavorNotes: [],
    origin: null,
    roastLevel: null,
    process: null,
    altitude: null,
    brewMethods: [],
    nutrition: null,
    ingredients: [],
    isFeatured: true,
    isActive: true,
    category: { id: 'c2', name: 'Оборудование', slug: 'equipment', parentId: null, image: null },
    options: [],
    variants: [],
  },
];

@Component({
  selector: 'mb-featured-section',
  standalone: true,
  imports: [IntersectDirective, ProductCardComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      appIntersect
      (appIntersect)="visible.set($event)"
      [class.is-visible]="visible()"
      class="reveal mx-auto max-w-container px-6 lg:px-12 py-24"
    >
      <div class="flex items-end justify-between gap-6 mb-12">
        <div>
          <p
            class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4"
          >
Избранное
          </p>
<h2 class="font-display text-h2">На этой неделе любим</h2>
        </div>
        <a
          routerLink="/menu"
          class="hidden md:inline-block text-sm hover:text-accent transition-colors whitespace-nowrap"
        >
Смотреть всё →
        </a>
      </div>

      <div class="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        @for (product of products; track product.id) {
          <mb-product-card [product]="product" />
        }
      </div>
    </section>
  `,
})
export class FeaturedSection {
  protected readonly visible = signal(false);
  protected readonly products = SAMPLE;
}
