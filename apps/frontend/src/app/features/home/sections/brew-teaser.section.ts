import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IntersectDirective } from '@shared/directives/intersect.directive';
import { ButtonComponent } from '@shared/ui/button/button.component';

@Component({
  selector: 'mb-brew-teaser',
  standalone: true,
  imports: [IntersectDirective, ButtonComponent, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      appIntersect
      (appIntersect)="visible.set($event)"
      [class.is-visible]="visible()"
      class="reveal mx-auto max-w-container px-6 lg:px-12 py-24"
    >
      <div
        class="relative overflow-hidden rounded-lg bg-bg-secondary p-10 md:p-20 grid md:grid-cols-2 gap-10 items-center"
      >
        <div>
          <p
            class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4"
          >
            Brew Guide
          </p>
          <h2 class="font-display text-h2 leading-tight text-balance">
            A slow pour. A perfect cup.
          </h2>
          <p class="mt-6 text-body-lg text-text-secondary max-w-md leading-relaxed">
            Step-by-step recipes for V60, Aeropress, French Press and Chemex —
            with built-in timers and ratio calculators.
          </p>
          <div class="mt-8">
            <a routerLink="/brew-guide">
              <ui-button size="md" variant="primary">Explore methods →</ui-button>
            </a>
          </div>
        </div>

        <div class="relative aspect-[4/5] rounded-lg overflow-hidden bg-surface">
          <img
            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=1200&q=80&auto=format&fit=crop"
            alt="Pour-over brewing"
            class="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  `,
})
export class BrewTeaserSection {
  protected readonly visible = signal(false);
}
