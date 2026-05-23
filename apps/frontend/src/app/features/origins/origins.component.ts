import { ChangeDetectionStrategy, Component } from '@angular/core';

const ORIGINS = [
  { country: 'Ethiopia', region: 'Yirgacheffe', notes: 'Floral · Citrus · Honey' },
  { country: 'Colombia', region: 'Huila', notes: 'Chocolate · Caramel · Plum' },
  { country: 'Kenya', region: 'Nyeri', notes: 'Blackcurrant · Tomato · Sugar' },
  { country: 'Guatemala', region: 'Huehuetenango', notes: 'Cocoa · Almond · Orange' },
  { country: 'Costa Rica', region: 'Tarrazú', notes: 'Honey · Apple · Walnut' },
  { country: 'Brazil', region: 'Cerrado', notes: 'Chocolate · Nuts · Caramel' },
];

@Component({
  selector: 'mb-origins',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <header class="mb-16 max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
          Origins
        </p>
        <h1 class="font-display text-h1 leading-tight text-balance">
          From farm to your cup.
        </h1>
        <p class="mt-6 text-body-lg text-text-secondary">
          We work with small producers across the coffee belt. Here are the regions
          we love.
        </p>
      </header>

      <div class="space-y-px rounded-lg overflow-hidden bg-border">
        @for (o of origins; track o.country) {
          <div
            class="group flex items-center justify-between bg-surface px-8 py-6 transition-colors hover:bg-bg-secondary"
          >
            <div>
              <p class="font-display text-h3 group-hover:text-accent transition-colors">
                {{ o.country }}
              </p>
              <p class="text-sm text-text-secondary mt-1">{{ o.region }}</p>
            </div>
            <p class="font-mono text-xs uppercase tracking-wider text-text-secondary hidden sm:block">
              {{ o.notes }}
            </p>
          </div>
        }
      </div>
    </div>
  `,
})
export class OriginsComponent {
  protected readonly origins = ORIGINS;
}
