import { Directive, ElementRef, HostListener, Input, inject } from '@angular/core';

/**
 * Subtle parallax effect tied to scroll position.
 * `speed` is a multiplier, 0.2 means the element moves 20% of scroll distance.
 */
@Directive({
  selector: '[appParallax]',
  standalone: true,
})
export class ParallaxDirective {
  @Input('appParallax') speed = 0.2;
  private el = inject(ElementRef<HTMLElement>);

  @HostListener('window:scroll')
  onScroll(): void {
    const offset = window.scrollY * this.speed;
    this.el.nativeElement.style.transform = `translate3d(0, ${offset}px, 0)`;
  }
}
