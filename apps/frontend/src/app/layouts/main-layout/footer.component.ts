import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ToastService } from '@core/services/toast.service';

@Component({
  selector: 'mb-footer',
  standalone: true,
  imports: [RouterLink, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-border bg-bg-secondary mt-24">
      <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          <!-- Brand & newsletter -->
          <div class="md:col-span-5">
            <p class="font-display text-2xl mb-3 flex items-center gap-2">
              <span aria-hidden="true">🐾</span>
              Тёплые лапы
            </p>
            <p class="text-sm text-text-secondary leading-relaxed max-w-sm">
              Приют для брошенных собак и кошек в Краснодаре. Лечим, согреваем
              и ищем заботливые семьи.
            </p>

            <form
              class="mt-6 flex flex-col sm:flex-row gap-3 max-w-sm"
              (ngSubmit)="submit()"
            >
              <label class="sr-only" for="footer-email">Электронная почта</label>
              <input
                id="footer-email"
                type="email"
                required
                name="email"
                placeholder="вы@example.com"
                [(ngModel)]="email"
                class="flex-1 bg-surface border border-border rounded-full px-4 py-2.5 text-sm placeholder:text-text-secondary/60 focus:outline-none focus:border-accent transition-colors"
              />
              <button
                type="submit"
                class="rounded-full bg-accent text-white px-5 py-2.5 text-sm font-medium hover:bg-accent-hover transition-colors"
              >
                Подписаться
              </button>
            </form>
            <p class="mt-3 text-xs text-text-secondary">
              Хочу получать счастливые истории из приюта.
            </p>
          </div>

          <!-- Nav columns -->
          <div class="md:col-span-2">
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mb-4">
              Приют
            </p>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/animals" class="hover:text-accent transition-colors">Подопечные</a></li>
              <li><a routerLink="/help" class="hover:text-accent transition-colors">Как помочь</a></li>
              <li><a routerLink="/stories" class="hover:text-accent transition-colors">Истории</a></li>
              <li><a routerLink="/about" class="hover:text-accent transition-colors">О нас</a></li>
            </ul>
          </div>

          <div class="md:col-span-2">
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mb-4">
              Помочь
            </p>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/donate" class="hover:text-accent transition-colors">Пожертвование</a></li>
              <li><a routerLink="/help" class="hover:text-accent transition-colors">Волонтёрство</a></li>
              <li><a routerLink="/animals" class="hover:text-accent transition-colors">Опека</a></li>
              <li><a routerLink="/author" class="hover:text-accent transition-colors">Об авторе</a></li>
            </ul>
          </div>

          <div class="md:col-span-3">
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mb-4">
              Контакты
            </p>
            <ul class="space-y-2 text-sm text-text-secondary">
              <li>г. Краснодар,<br />ул. Ставропольская, 100</li>
              <li>Ежедневно, 9:00 - 19:00</li>
              <li>
                <a href="tel:+78612000000" class="hover:text-accent transition-colors">
                  +7 (861) 200-00-00
                </a>
              </li>
              <li>
                <a href="mailto:hello&#64;teplye-lapy.test" class="hover:text-accent transition-colors">
                  hello&#64;teplye-lapy.test
                </a>
              </li>
            </ul>

            <ul class="mt-5 flex items-center gap-3">
              @for (link of social; track link.name) {
                <li>
                  <a
                    [href]="link.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    [attr.aria-label]="link.name"
                    class="grid h-9 w-9 place-items-center rounded-full bg-surface border border-border text-text-secondary hover:text-accent hover:border-accent transition-colors"
                  >
                    <span [innerHTML]="link.icon"></span>
                  </a>
                </li>
              }
            </ul>
          </div>
        </div>

        <div
          class="mt-12 flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-border text-xs text-text-secondary"
        >
          <p>© {{ year }} Тёплые лапы. Пет-проект.</p>
          <p class="font-mono">Сделано с 💛 на Angular и NestJS</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly year = new Date().getFullYear();
  protected email = '';
  private toast = inject(ToastService);
  private sanitizer = inject(DomSanitizer);

  /**
   * Static social icons as sanitized inline SVG. Each icon is hand-crafted
   * so we do not pull in an icon font.
   */
  protected readonly social: { name: string; url: string; icon: SafeHtml }[] = [
    {
      name: 'Telegram',
      url: 'https://t.me/teplye_lapy',
      icon: this.trust(
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.05 3.34 2.42 10.6c-1.27.51-1.26 1.24-.23 1.55l4.78 1.49 11.06-6.98c.52-.32.99-.15.6.2L9.66 14.95l-.35 5.2c.49 0 .71-.22.99-.49l2.37-2.31 4.93 3.64c.9.5 1.55.24 1.78-.83l3.22-15.18c.34-1.31-.49-1.9-1.55-1.64z"/></svg>`,
      ),
    },
    {
      name: 'ВКонтакте',
      url: 'https://vk.com/teplye_lapy',
      icon: this.trust(
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.16 17.4c-5.27 0-8.65-3.71-8.79-9.84h2.78c.09 4.5 2.13 6.4 3.71 6.79V7.56h2.65v3.93c1.51-.16 3.1-1.91 3.64-3.93h2.62a6.69 6.69 0 0 1-3.04 4.43c1.79.86 3.07 2.4 3.55 4.4h-2.88c-.4-1.55-1.4-2.74-3.89-2.96v2.96h-.35z"/></svg>`,
      ),
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/teplye_lapy',
      icon: this.trust(
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`,
      ),
    },
    {
      name: 'YouTube',
      url: 'https://youtube.com/@teplye_lapy',
      icon: this.trust(
        `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.4 2.4 0 0 0-1.7-1.7C18.4 5 12 5 12 5s-6.4 0-7.9.5A2.4 2.4 0 0 0 2.4 7.2C1.9 8.7 1.9 12 1.9 12s0 3.3.5 4.8c.3 1 .9 1.5 1.7 1.7 1.5.5 7.9.5 7.9.5s6.4 0 7.9-.5c.8-.2 1.4-.7 1.7-1.7.5-1.5.5-4.8.5-4.8s0-3.3-.5-4.8zM10 15V9l5 3-5 3z"/></svg>`,
      ),
    },
  ];

  private trust(html: string): SafeHtml {
    return this.sanitizer.bypassSecurityTrustHtml(html);
  }

  protected submit(): void {
    if (!this.email) return;
    this.toast.success(`Подписали ${this.email} на счастливые истории.`);
    this.email = '';
  }
}
