import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  ViewChild,
  effect,
  inject,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '@core/theme/theme.service';
import { AuthStore } from '@core/auth/auth.store';
import { FlyToCartService } from '@core/cart/fly-to-cart.service';
import { MagneticDirective } from '@shared/directives/magnetic.directive';

@Component({
  selector: 'mb-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo"
      [class.bg-bg-primary]="scrolled()"
      [class.shadow-soft]="scrolled()"
      [class.backdrop-blur-md]="scrolled()"
    >
      <div
        class="mx-auto flex max-w-container items-center justify-between px-6 lg:px-12 transition-[padding] duration-300"
        [class.py-3]="scrolled()"
        [class.py-6]="!scrolled()"
      >
        <a
          routerLink="/"
          class="font-display text-xl tracking-tight font-semibold"
          aria-label="На главную Minimal Brew"
        >
          Minimal&nbsp;Brew
        </a>

        <nav class="hidden md:flex items-center gap-8 text-sm">
          @for (link of navLinks; track link.path) {
            <a
              [routerLink]="link.path"
              routerLinkActive="is-active"
              [routerLinkActiveOptions]="{ exact: link.path === '/' }"
              class="nav-link relative py-1 transition-colors duration-200 hover:text-accent"
            >
              {{ link.label }}
            </a>
          }
        </nav>

        <div class="flex items-center gap-2">
          <button
            type="button"
            (click)="onThemeToggle($event)"
            class="rounded-full p-2 hover:bg-bg-secondary transition-colors"
            [attr.aria-label]="theme.theme() === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'"
          >
            @if (theme.theme() === 'dark') {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            } @else {
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            }
          </button>

          <a
            routerLink="/auth/login"
            class="hidden sm:inline-block rounded-full p-2 hover:bg-bg-secondary transition-colors"
            aria-label="Аккаунт"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </a>

          <a
            #cartLink
            mbMagnetic
            [magneticStrength]="0.25"
            routerLink="/cart"
            class="relative rounded-full p-2 hover:bg-bg-secondary transition-colors"
            aria-label="Корзина"
            data-cart-target
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              [class.cart-bump]="bumpedAt() > 0"
            >
              <circle cx="9" cy="21" r="1"/>
              <circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
          </a>
        </div>
      </div>
    </header>
  `,
  styles: [
    `
      :host ::ng-deep .nav-link {
        position: relative;
      }
      :host ::ng-deep .nav-link::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: -2px;
        height: 1px;
        width: 100%;
        background: currentColor;
        transform-origin: right center;
        transform: scaleX(0);
        transition: transform 360ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      :host ::ng-deep .nav-link:hover::after,
      :host ::ng-deep .nav-link.is-active::after {
        transform-origin: left center;
        transform: scaleX(1);
      }
      :host ::ng-deep .nav-link.is-active {
        color: rgb(var(--accent));
      }
      :host ::ng-deep .cart-bump {
        animation: cart-bump 600ms cubic-bezier(0.22, 1, 0.36, 1);
      }
      @keyframes cart-bump {
        0% {
          transform: scale(1);
        }
        35% {
          transform: scale(1.35) rotate(-6deg);
          color: rgb(var(--accent));
        }
        65% {
          transform: scale(0.92) rotate(2deg);
        }
        100% {
          transform: scale(1);
        }
      }
    `,
  ],
})
export class HeaderComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly auth = inject(AuthStore);
  private readonly fly = inject(FlyToCartService);
  protected readonly scrolled = signal(false);
  protected readonly bumpedAt = signal(0);

  @ViewChild('cartLink', { static: false }) cartLink?: ElementRef<HTMLElement>;

  protected readonly navLinks = [
    { path: '/menu', label: 'Меню' },
    { path: '/brew-guide', label: 'Гид' },
    { path: '/origins', label: 'Происхождение' },
    { path: '/about', label: 'О нас' },
  ];

  constructor() {
    effect(() => {
      const v = this.fly.bump();
      if (v > 0) {
        // re-trigger the keyframe by toggling the class
        this.bumpedAt.set(0);
        queueMicrotask(() => this.bumpedAt.set(v));
      }
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled.set(window.scrollY > 20);
  }

  protected onThemeToggle(event: MouseEvent): void {
    this.theme.toggle({ x: event.clientX, y: event.clientY });
  }
}
