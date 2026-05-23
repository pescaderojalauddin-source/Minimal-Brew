import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  ViewChild,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { Product } from '@mb/shared';
import { PricePipe } from '@shared/pipes/price.pipe';
import { FlyToCartService } from '@core/cart/fly-to-cart.service';

@Component({
  selector: 'mb-product-card',
  standalone: true,
  imports: [RouterLink, PricePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="group relative">
      <a
        [routerLink]="['/product', product.slug]"
        class="block focus:outline-none"
      >
        <div
          class="relative aspect-square overflow-hidden rounded-lg bg-bg-secondary"
        >
          @if (product.images[0]; as src) {
            <img
              #image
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

      <button
        type="button"
        (click)="addToCart()"
        class="add-btn absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-text-primary text-bg-primary opacity-0 transition-all duration-300 group-hover:opacity-100 hover:bg-accent"
        aria-label="Add to cart"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    </article>
  `,
  styles: [
    `
      :host ::ng-deep .add-btn {
        transform: translateY(8px);
      }
      :host ::ng-deep article:hover .add-btn,
      :host ::ng-deep article:focus-within .add-btn {
        transform: translateY(0);
      }
    `,
  ],
})
export class ProductCardComponent {
  private readonly fly = inject(FlyToCartService);

  @Input({ required: true }) product!: Product;
  @ViewChild('image') imageRef?: ElementRef<HTMLImageElement>;

  protected addToCart(): void {
    const src = this.imageRef?.nativeElement;
    if (src) this.fly.fly(src);
  }
}
