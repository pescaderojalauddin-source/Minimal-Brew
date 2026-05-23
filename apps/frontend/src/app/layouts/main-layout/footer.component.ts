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
              Specialty coffee, brewed slowly. Single-origin beans, sourced with care.
            </p>
          </div>

          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mb-4">Shop</p>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/menu" class="hover:text-accent">All</a></li>
              <li><a routerLink="/menu" class="hover:text-accent">Beans</a></li>
              <li><a routerLink="/menu" class="hover:text-accent">Drinks</a></li>
              <li><a routerLink="/menu" class="hover:text-accent">Equipment</a></li>
            </ul>
          </div>

          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mb-4">Learn</p>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/brew-guide" class="hover:text-accent">Brew Guide</a></li>
              <li><a routerLink="/origins" class="hover:text-accent">Origins</a></li>
              <li><a routerLink="/about" class="hover:text-accent">Our Story</a></li>
            </ul>
          </div>

          <div>
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary mb-4">Contact</p>
            <ul class="space-y-2 text-sm text-text-secondary">
              <li>hello&#64;minimal-brew.test</li>
              <li>Mon–Fri, 8–18</li>
            </ul>
          </div>
        </div>

        <div
          class="mt-12 flex flex-col-reverse md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-border text-xs text-text-secondary"
        >
          <p>© {{ year }} Minimal Brew. A pet project.</p>
          <p class="font-mono">Made with ☕ + Angular + NestJS</p>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  protected readonly year = new Date().getFullYear();
}
