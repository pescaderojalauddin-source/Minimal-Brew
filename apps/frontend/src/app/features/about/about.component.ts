import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'mb-about',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="mx-auto max-w-2xl px-6 lg:px-12 py-20">
      <p class="font-mono text-xs uppercase tracking-[0.3em] text-text-secondary mb-4">
        About
      </p>
      <h1 class="font-display text-h1 leading-tight text-balance mb-10">
        Slow coffee, made with intention.
      </h1>

      <div class="space-y-6 text-body-lg leading-relaxed text-text-primary">
        <p>
          Minimal Brew started as a side project — a small space to share the
          coffees we love and the people who grow them. We believe the best cup
          is the one that respects the work behind every bean.
        </p>
        <p>
          We roast in small batches, in a quiet workshop, with the same care
          a good cook brings to bread. We taste daily. We adjust often. We
          publish our recipes.
        </p>
        <p>
          Thank you for being here.
        </p>
      </div>
    </article>
  `,
})
export class AboutComponent {}
