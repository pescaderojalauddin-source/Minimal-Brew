import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'mb-marquee',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="marquee group relative w-full overflow-hidden border-y border-border bg-bg-secondary/40 py-4"
      [attr.aria-label]="ariaLabel"
    >
      <div class="marquee__track flex w-max whitespace-nowrap">
        @for (i of doubled; track $index) {
          <ul class="flex items-center" aria-hidden="true">
            @for (item of items; track item) {
              <li class="flex items-center gap-10 px-5 font-mono text-xs uppercase tracking-[0.3em] text-text-secondary">
                <span>{{ item }}</span>
                <span class="text-accent">●</span>
              </li>
            }
          </ul>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .marquee__track {
        animation: marquee-scroll 32s linear infinite;
        will-change: transform;
      }
      .marquee:hover .marquee__track {
        animation-play-state: paused;
      }
      @keyframes marquee-scroll {
        from {
          transform: translate3d(0, 0, 0);
        }
        to {
          transform: translate3d(-50%, 0, 0);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .marquee__track {
          animation: none;
        }
      }
    `,
  ],
})
export class MarqueeComponent {
  @Input({ required: true }) items: string[] = [];
  @Input() ariaLabel = 'Highlights';
  protected readonly doubled = [0, 1];
}
