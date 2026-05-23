import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'mb-footer',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <footer class="border-t border-border bg-bg-secondary mt-24">
      <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div class="col-span-2 md:col-span-1">
            <p class="font-display text-2xl mb-3">Minimal Brew</p>
            <p class="text-sm text-text-secondary leading-relaxed max-w-xs">
              Спешелти-кофе, заваренный медленно. Моносортовые зёрна, отобранные с заботой.
            </p>
          </div>

          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mb-4">
              Магазин
            </p>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/menu" class="hover:text-accent">Всё</a></li>
              <li><a routerLink="/menu" class="hover:text-accent">Зёрна</a></li>
              <li><a routerLink="/menu" class="hover:text-accent">Напитки</a></li>
              <li><a routerLink="/menu" class="hover:text-accent">Оборудование</a></li>
            </ul>
          </div>

          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mb-4">
              Узнать
            </p>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/brew-guide" class="hover:text-accent">Гид по завариванию</a></li>
              <li><a routerLink="/origins" class="hover:text-accent">Происхождение</a></li>
              <li><a routerLink="/about" class="hover:text-accent">О нас</a></li>
              <li><a routerLink="/author" class="hover:text-accent">Об авторе</a></li>
            </ul>
          </div>

          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mb-4">
              Контакты
            </p>
            <ul class="space-y-2 text-sm text-text-secondary">
              <li>г. Краснодар,<br />ул. Ставропольская, 100</li>
              <li>Пн–Пт, 8:00–18:00</li>
              <li>hello&#64;minimal-brew.test</li>
            </ul>
          </div>
        </div>

        <div
          class="mt-12 flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-border text-xs text-text-secondary"
        >
          <p>© {{ year }} Minimal Brew. Пет-проект.</p>
          <p class="font-mono">Сделано с ☕ + Angular + NestJS</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly year = new Date().getFullYear();
}
