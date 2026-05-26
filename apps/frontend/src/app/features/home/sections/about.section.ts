import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IntersectDirective } from '@shared/directives/intersect.directive';
import { CountUpComponent } from '@shared/ui/count-up/count-up.component';

@Component({
  selector: 'mb-about-section',
  standalone: true,
  imports: [IntersectDirective, CountUpComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      appIntersect
      (appIntersect)="visible.set($event)"
      [class.is-visible]="visible()"
      class="reveal mx-auto max-w-container px-6 lg:px-12 py-24 lg:py-40"
    >
      <div class="grid md:grid-cols-12 gap-12 items-end">
        <div class="md:col-span-7">
          <p
            class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-6"
          >
            О приюте
          </p>
          <h2 class="font-display text-h1 leading-tight text-balance">
            Мы не просто <em class="not-italic text-accent">приют</em>.
          </h2>
          <p class="mt-8 text-body-lg text-text-secondary max-w-xl leading-relaxed">
            Мы: временный дом, где лечат раны и возвращают веру в людей.
            Каждый день мы спасаем, лечим и находим семьи для брошенных
            животных.
          </p>
        </div>

        <div class="md:col-span-5 grid grid-cols-3 gap-6 text-center">
          @for (stat of stats; track stat.label) {
            <div>
              <p class="font-display text-h2 text-accent">
                <mb-count-up [to]="stat.value" [suffix]="stat.suffix ?? ''" />
              </p>
              <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mt-2">
                {{ stat.label }}
              </p>
            </div>
          }
        </div>
      </div>
    </section>
  `,
})
export class AboutSection {
  protected readonly visible = signal(false);
  protected readonly stats: { value: number; label: string; suffix?: string }[] = [
    { value: 1250, label: 'Спасённых жизней', suffix: '+' },
    { value: 980, label: 'Нашли дом', suffix: '+' },
    { value: 45, label: 'Волонтёров' },
  ];
}
