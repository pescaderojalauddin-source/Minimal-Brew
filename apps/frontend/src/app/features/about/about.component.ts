import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'mb-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="mx-auto max-w-3xl px-6 lg:px-12 py-20">
      <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
        О нас
      </p>
      <h1 class="font-display text-h1 leading-tight text-balance mb-10">
        Медленный кофе, сделанный с намерением.
      </h1>

      <div class="relative aspect-[16/9] rounded-lg overflow-hidden bg-surface mb-12">
        <img
          src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?w=1400&q=80&auto=format&fit=crop"
          alt="Бариста заваривает кофе"
          class="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <div class="space-y-6 text-body-lg leading-relaxed text-text-primary">
        <p>
          Minimal Brew начался как маленький проект — место, чтобы делиться кофе,
          который мы любим, и фермерами, которые его выращивают. Мы верим,
          что лучшая чашка — та, что уважает труд за каждым зерном.
        </p>
        <p>
          Мы обжариваем малыми партиями в тихой мастерской — с той же заботой,
          с какой хороший повар печёт хлеб. Дегустируем каждый день.
          Подстраиваем профиль. Делимся рецептами.
        </p>
        <p>Спасибо, что вы здесь.</p>
      </div>
    </article>
  `,
})
export class AboutComponent {}
