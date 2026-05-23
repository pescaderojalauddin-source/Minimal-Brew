import {
  AfterViewInit,
  Directive,
  ElementRef,
  EventEmitter,
  inject,
  Input,
  OnDestroy,
  Output,
} from '@angular/core';

/**
 * Emits `(appIntersect)` once the host element scrolls into view.
 *
 * Usage:
 *   <section appIntersect (appIntersect)="visible = true"
 *            [class.is-visible]="visible" class="reveal">
 */
@Directive({
  selector: '[appIntersect]',
  standalone: true,
})
export class IntersectDirective implements AfterViewInit, OnDestroy {
  @Input() threshold = 0.2;
  @Input() once = true;
  @Output('appIntersect') intersect = new EventEmitter<boolean>();

  private el = inject(ElementRef<HTMLElement>);
  private observer: IntersectionObserver | null = null;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      this.intersect.emit(true);
      return;
    }
    this.observer = new IntersectionObserver(
      ([entry]) => {
        this.intersect.emit(entry.isIntersecting);
        if (entry.isIntersecting && this.once) {
          this.observer?.disconnect();
        }
      },
      { threshold: this.threshold },
    );
    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
