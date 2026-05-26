import { ChangeDetectionStrategy, Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@shared/ui/button/button.component';
import { MagneticDirective } from '@shared/directives/magnetic.directive';

@Component({
  selector: 'mb-hero',
  standalone: true,
  imports: [ButtonComponent, RouterLink, MagneticDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="relative flex min-h-[100svh] items-center justify-center overflow-hidden -mt-20 pt-24"
    >
      <!-- background photo: dog and human, soft overlay -->
      <div
        class="pointer-events-none absolute inset-0"
        [style.transform]="parallaxTransform()"
        aria-hidden="true"
      >
        <img
          src="https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=2000&q=80&auto=format&fit=crop"
          alt=""
          class="h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div
          class="absolute inset-0"
          [style.background]="'linear-gradient(180deg, rgba(var(--bg-primary) / 0.78) 0%, rgba(var(--bg-primary) / 0.55) 45%, rgba(var(--bg-primary) / 0.92) 100%)'"
        ></div>
      </div>

      <!-- soft warm accent glow -->
      <div
        class="pointer-events-none absolute -bottom-32 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full"
        [style.background]="'radial-gradient(circle, rgb(var(--accent) / 0.22) 0%, transparent 70%)'"
        aria-hidden="true"
      ></div>

      <div class="relative z-10 mx-auto max-w-container px-6 lg:px-12 text-center">
        <p
          class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-6 animate-[fade-up_700ms_var(--ease-out-expo)_both]"
        >
          Приют, Краснодар, с 2018
        </p>

        <h1
          class="font-display text-display text-balance leading-[1.05] tracking-tight animate-[fade-up_900ms_var(--ease-out-expo)_150ms_both]"
        >
          Любовь нельзя купить.
          <br />
          Но её можно <em class="not-italic text-accent">забрать домой</em>.
        </h1>

        <p
          class="mt-8 mx-auto max-w-xl text-body-lg text-text-secondary text-balance animate-[fade-up_900ms_var(--ease-out-expo)_300ms_both]"
        >
          Подарите шанс тем, кто верит в чудо. Наш приют ищет заботливые
          руки для сотен хвостиков.
        </p>

        <div
          class="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-[fade-up_900ms_var(--ease-out-expo)_450ms_both]"
        >
          <a routerLink="/animals" mbMagnetic [magneticStrength]="0.4" class="inline-block">
            <ui-button size="lg" variant="primary">Найти друга</ui-button>
          </a>
          <a routerLink="/help" mbMagnetic [magneticStrength]="0.3" class="inline-block">
            <ui-button size="lg" variant="ghost">Помочь приюту</ui-button>
          </a>
        </div>

        <!-- scroll indicator -->
        <div
          class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-secondary animate-[fade-in_1000ms_var(--ease-out-expo)_900ms_both]"
        >
          <span class="font-mono text-[10px] uppercase tracking-[0.3em]">Скролл</span>
          <div class="h-12 w-px bg-gradient-to-b from-text-secondary to-transparent"></div>
        </div>
      </div>
    </section>
  `,
})
export class HeroSection {
  protected readonly parallaxTransform = signal('translate3d(0, 0, 0) scale(1.05)');

  @HostListener('window:scroll')
  onScroll(): void {
    const y = window.scrollY * 0.2;
    this.parallaxTransform.set(`translate3d(0, ${y}px, 0) scale(1.05)`);
  }
}
