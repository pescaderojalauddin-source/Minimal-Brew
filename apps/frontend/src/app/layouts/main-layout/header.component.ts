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
          class="font-display text-xl tracking-tight font-semibold flex items-center gap-2"
          aria-label="На главную: Тёплые лапы"
        >
          <span class="text-2xl" aria-hidden="true">🐾</span>
          Тёплые&nbsp;лапы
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
            #cartLink
            mbMagnetic
            [magneticStrength]="0.25"
            routerLink="/favorites"
            class="relative rounded-full p-2 hover:bg-bg-secondary transition-colors"
            aria-label="Избранное"
            data-cart-target
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
              [class.cart-bump]="bumpedAt() > 0"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </a>

          <a
            mbMagnetic
            [magneticStrength]="0.3"
            routerLink="/donate"
            class="hidden sm:inline-flex items-center gap-2 rounded-full bg-accent text-white px-5 py-2 text-sm font-medium hover:bg-accent-hover transition-colors donate-pulse"
            aria-label="Сделать пожертвование"
          >
            Помочь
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
      :host ::ng-deep .donate-pulse {
        position: relative;
        box-shadow: 0 0 0 0 rgba(var(--accent), 0.55);
        animation: donate-pulse 2.4s ease-in-out infinite;
      }
      :host ::ng-deep .donate-pulse:hover {
        animation: none;
        box-shadow: 0 14px 28px -10px rgba(var(--accent), 0.45);
      }
      @keyframes donate-pulse {
        0% {
          box-shadow: 0 0 0 0 rgba(var(--accent), 0.45);
        }
        70% {
          box-shadow: 0 0 0 12px rgba(var(--accent), 0);
        }
        100% {
          box-shadow: 0 0 0 0 rgba(var(--accent), 0);
        }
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
    { path: '/animals', label: 'Подопечные' },
    { path: '/help', label: 'Как помочь' },
    { path: '/stories', label: 'Истории' },
    { path: '/about', label: 'О приюте' },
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
