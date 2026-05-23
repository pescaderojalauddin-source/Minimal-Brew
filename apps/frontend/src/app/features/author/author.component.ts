import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MagneticDirective } from '@shared/directives/magnetic.directive';
import { ButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'mb-author',
  standalone: true,
  imports: [MagneticDirective, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="mx-auto max-w-3xl px-6 lg:px-12 py-24">
      <header class="text-center mb-16">
        <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
          Об авторе
        </p>
        <h1 class="font-display text-display leading-[1.05] tracking-tight text-balance">
          Сайт, собранный <em class="not-italic text-accent">руками</em>.
        </h1>
      </header>

      <div class="relative mx-auto mb-16 aspect-[4/3] max-w-2xl overflow-hidden rounded-lg bg-surface">
        <img
          src="https://images.unsplash.com/photo-1442550528053-c431ecb55509?w=1400&q=80&auto=format&fit=crop"
          alt="Тёплая чашка кофе на столе"
          loading="lazy"
          class="absolute inset-0 h-full w-full object-cover"
        />
      </div>

      <div class="space-y-7 text-body-lg leading-relaxed text-text-primary">
        <p class="text-balance">
          Привет. Меня зовут <strong class="font-medium">Андрей Муратов</strong> —
          и этот сайт мой пет-проект. Маленькая виртуальная кофейня,
          куда хочется заходить просто чтобы посмотреть, как разворачиваются
          секции, как карточка плавно «улетает» в корзину, как переключается
          тема — мягким кругом из точки клика.
        </p>

        <p class="text-balance">
          Я собрал его, чтобы попрактиковаться в
          <span class="font-mono text-base">Angular 17</span> с сигналами и
          standalone-компонентами,
          <span class="font-mono text-base">NestJS</span> с Prisma и Stripe,
          и в том, как делать интерфейсы спокойно и тепло: тёплая палитра,
          много воздуха, GSAP-микроанимации и внимание к мелочам.
        </p>

        <p class="text-balance">
          Каждая деталь здесь — от тёплых бежевых оттенков и шрифтов
          Fraunces / Inter до «полёта» товара в корзину и магнитных кнопок —
          продумана и собрана вручную. Это не финал, это начало:
          впереди реальный каталог, чекаут со Stripe, программа лояльности
          и подписка на кофе.
        </p>

        <p class="text-balance">
          Если хочется обсудить проект, дать обратную связь, предложить
          сотрудничество или просто поздороваться — буду искренне рад
          любому сообщению.
        </p>
      </div>

      <div class="mt-16 grid sm:grid-cols-2 gap-4">
        <a
          mbMagnetic
          [magneticStrength]="0.35"
          href="https://t.me/m203ac"
          target="_blank"
          rel="noopener noreferrer"
          class="block"
        >
          <ui-button variant="primary" size="lg" class="w-full block text-center">
            Telegram · &#64;m203ac
          </ui-button>
        </a>
        <a
          mbMagnetic
          [magneticStrength]="0.35"
          href="mailto:andrey@dev-coder.ru"
          class="block"
        >
          <ui-button variant="ghost" size="lg" class="w-full block text-center">
            andrey&#64;dev-coder.ru
          </ui-button>
        </a>
      </div>

      <div
        class="mt-20 border-t border-border pt-10 grid sm:grid-cols-3 gap-6 text-sm text-text-secondary"
      >
        <div>
          <p class="font-mono text-xs uppercase tracking-wider mb-2">Стек</p>
          <p>Angular 17 · NestJS · Prisma · Tailwind · GSAP</p>
        </div>
        <div>
          <p class="font-mono text-xs uppercase tracking-wider mb-2">Город</p>
          <p>Краснодар, Россия</p>
        </div>
        <div>
          <p class="font-mono text-xs uppercase tracking-wider mb-2">Год</p>
          <p>2025 — настоящее</p>
        </div>
      </div>
    </article>
  `,
})
export class AuthorComponent {}
