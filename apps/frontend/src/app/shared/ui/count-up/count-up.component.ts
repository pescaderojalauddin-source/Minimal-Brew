import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  inject,
  signal,
} from '@angular/core';

/**
 * Animates a number from 0 to `to` when the element enters the viewport.
 * Uses requestAnimationFrame with easeOutExpo.
 */
@Component({
  selector: 'mb-count-up',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<span>{{ display() }}{{ suffix }}</span>`,
})
export class CountUpComponent implements OnInit, OnDestroy {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;
  private observer?: IntersectionObserver;
  private rafId?: number;

  @Input({ required: true }) to = 0;
  @Input() duration = 1400;
  @Input() suffix = '';

  protected readonly display = signal('0');

  ngOnInit(): void {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.display.set(String(this.to));
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.animate();
            this.observer?.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    this.observer.observe(this.host);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (this.rafId !== undefined) cancelAnimationFrame(this.rafId);
  }

  private animate(): void {
    const start = performance.now();
    const from = 0;
    const target = this.to;
    const dur = this.duration;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(from + (target - from) * eased);
      this.display.set(String(value));
      if (t < 1) this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  }
}
