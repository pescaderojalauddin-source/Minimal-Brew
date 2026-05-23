import { ChangeDetectionStrategy, Component } from '@angular/core';

const METHODS = [
  { name: 'V60', time: '3:30', ratio: '1:16', notes: 'Bright, layered' },
  { name: 'Aeropress', time: '2:00', ratio: '1:14', notes: 'Punchy, clean' },
  { name: 'French Press', time: '4:00', ratio: '1:15', notes: 'Rich, full body' },
  { name: 'Chemex', time: '4:30', ratio: '1:17', notes: 'Tea-like, gentle' },
  { name: 'Cold Brew', time: '12:00:00', ratio: '1:8', notes: 'Smooth, low-acid' },
];

@Component({
  selector: 'mb-brew-guide',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mx-auto max-w-container px-6 lg:px-12 py-16">
      <header class="mb-16 max-w-2xl">
        <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
          Brew Guide
        </p>
        <h1 class="font-display text-h1 leading-tight text-balance">
          Recipes for the methods we love.
        </h1>
      </header>

      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (m of methods; track m.name) {
          <article
            class="group rounded-lg border border-border bg-surface p-8 transition-all duration-500 ease-out-expo hover:border-accent hover:shadow-soft"
          >
            <h2 class="font-display text-h3 mb-4">{{ m.name }}</h2>
            <dl class="space-y-2 text-sm">
              <div class="flex justify-between">
                <dt class="text-text-secondary">Time</dt>
                <dd class="font-mono">{{ m.time }}</dd>
              </div>
              <div class="flex justify-between">
                <dt class="text-text-secondary">Ratio</dt>
                <dd class="font-mono">{{ m.ratio }}</dd>
              </div>
              <div class="flex justify-between">
                <dt class="text-text-secondary">Profile</dt>
                <dd>{{ m.notes }}</dd>
              </div>
            </dl>
            <p class="mt-6 text-sm text-text-secondary group-hover:text-accent transition-colors">
              Step-by-step recipe →
            </p>
          </article>
        }
      </div>
    </div>
  `,
})
export class BrewGuideComponent {
  protected readonly methods = METHODS;
}
