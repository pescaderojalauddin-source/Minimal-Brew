import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '@mb/shared';
import { PricePipe } from '@shared/pipes/price.pipe';

@Component({
  selector: 'mb-product-card',
  standalone: true,
  imports: [RouterLink, PricePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      [routerLink]="['/product', product.slug]"
      class="group block focus:outline-none"
    >
      <div
        class="relative aspect-square overflow-hidden rounded-lg bg-bg-secondary"
      >
        @if (product.images[0]; as src) {
          <img
            [src]="src"
            [alt]="product.name"
            loading="lazy"
            class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        } @else {
          <div class="flex h-full items-center justify-center text-4xl opacity-30">☕</div>
        }
      </div>

      <div class="mt-4 flex items-start justify-between gap-3">
        <div class="min-w-0">
          @if (product.flavorNotes.length) {
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary truncate">
              {{ product.flavorNotes.join(' · ') }}
            </p>
          }
          <h3 class="font-display text-lg font-medium mt-1 truncate">
            {{ product.name }}
          </h3>
        </div>
        <p class="font-mono whitespace-nowrap">
          {{ product.basePrice | price }}
        </p>
      </div>
    </a>
  `,
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
}
