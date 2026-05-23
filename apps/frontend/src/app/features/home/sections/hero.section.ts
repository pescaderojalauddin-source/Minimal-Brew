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
      class="relative flex min-h-[100svh] items-center justify-center overflow-hidden -mt-20 pt-20"
    >
      <!-- background pattern -->
      <div
        class="pointer-events-none absolute inset-0 opacity-[0.07]"
        [style.transform]="parallaxTransform()"
        aria-hidden="true"
      >
        <svg viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg" class="h-full w-full">
          @for (i of dots; track i) {
            <circle
              [attr.cx]="(i * 53) % 800"
              [attr.cy]="(i * 79) % 800"
              [attr.r]="1 + (i % 3)"
              fill="currentColor"
            />
          }
        </svg>
      </div>

      <!-- subtle radial accent -->
      <div
        class="pointer-events-none absolute -bottom-32 left-1/2 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full"
        [style.background]="'radial-gradient(circle, rgb(var(--accent) / 0.18) 0%, transparent 70%)'"
        aria-hidden="true"
      ></div>

      <div class="relative z-10 mx-auto max-w-container px-6 lg:px-12 text-center">
        <p
          class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-6 animate-[fade-up_700ms_var(--ease-out-expo)_both]"
        >
          Specialty Coffee · Est. 2025
        </p>

        <h1
          class="font-display text-display text-balance leading-[1.05] tracking-tight animate-[fade-up_900ms_var(--ease-out-expo)_150ms_both]"
        >
          Coffee, <em class="not-italic text-accent">brewed</em> slowly.
        </h1>

        <p
          class="mt-8 mx-auto max-w-xl text-body-lg text-text-secondary text-balance animate-[fade-up_900ms_var(--ease-out-expo)_300ms_both]"
        >
          Single-origin beans, roasted in small batches. A quiet ritual for the people
          who love the craft.
        </p>

        <div
          class="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-[fade-up_900ms_var(--ease-out-expo)_450ms_both]"
        >
          <a routerLink="/menu" mbMagnetic [magneticStrength]="0.4" class="inline-block">
            <ui-button size="lg" variant="primary">Explore the menu →</ui-button>
          </a>
          <a routerLink="/brew-guide" mbMagnetic [magneticStrength]="0.3" class="inline-block">
            <ui-button size="lg" variant="ghost">Read brew guide</ui-button>
          </a>
        </div>

        <!-- scroll indicator -->
        <div
          class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-secondary animate-[fade-in_1000ms_var(--ease-out-expo)_900ms_both]"
        >
          <span class="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <div class="h-12 w-px bg-gradient-to-b from-text-secondary to-transparent"></div>
        </div>
      </div>
    </section>
  `,
})
export class HeroSection {
  protected readonly dots = Array.from({ length: 200 }, (_, i) => i);
  protected readonly parallaxTransform = signal('translate3d(0, 0, 0)');

  @HostListener('window:scroll')
  onScroll(): void {
    const y = window.scrollY * 0.3;
    this.parallaxTransform.set(`translate3d(0, ${y}px, 0)`);
  }
}
