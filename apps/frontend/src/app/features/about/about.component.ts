import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IntersectDirective } from '@shared/directives/intersect.directive';

@Component({
  selector: 'mb-about',
  standalone: true,
  imports: [IntersectDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      appIntersect
      (appIntersect)="visible.set($event)"
      [class.is-visible]="visible()"
      class="reveal mx-auto max-w-3xl px-6 lg:px-12 py-20"
    >
      <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
        О приюте
      </p>
      <h1 class="font-display text-h1 leading-tight text-balance mb-10">
        Мы не просто приют. Мы временный дом.
      </h1>

      <div class="relative aspect-[16/9] rounded-2xl overflow-hidden bg-surface mb-12">
        <img
          src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=1600&q=80&auto=format&fit=crop"
          alt="Волонтёр обнимает собаку в приюте"
          class="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <div class="space-y-6 text-body-lg leading-relaxed">
        <p>
          Тёплые лапы это маленький приют в Краснодаре, который вырос из
          уличного волонтёрства. Сначала мы кормили нескольких собак во дворе,
          потом сняли вольер, потом ещё один. Сегодня под нашей опекой больше
          сотни животных.
        </p>
        <p>
          Мы лечим, кормим, стерилизуем, делаем прививки и аккуратно знакомим
          с потенциальными хозяевами. Перед каждым переездом домой мы говорим
          о привычках и характере, чтобы расставание с приютом стало началом
          хорошей истории.
        </p>
        <p>
          У нас нет крупных спонсоров. Всё держится на людях: волонтёрах,
          опекунах и тех, кто переводит даже маленькие суммы. Спасибо, что вы
          здесь.
        </p>
      </div>

      <div class="mt-14 grid sm:grid-cols-3 gap-6">
        <div class="rounded-2xl border border-border bg-surface p-6">
          <p class="font-display text-2xl text-accent">2018</p>
          <p class="mt-1 text-sm text-text-secondary">Год основания</p>
        </div>
        <div class="rounded-2xl border border-border bg-surface p-6">
          <p class="font-display text-2xl text-accent">120+</p>
          <p class="mt-1 text-sm text-text-secondary">Сейчас под опекой</p>
        </div>
        <div class="rounded-2xl border border-border bg-surface p-6">
          <p class="font-display text-2xl text-accent">24/7</p>
          <p class="mt-1 text-sm text-text-secondary">Помощь и сопровождение</p>
        </div>
      </div>
    </article>
  `,
})
export class AboutComponent {
  protected readonly visible = signal(false);
}
