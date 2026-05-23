import { Directive, ElementRef, HostListener, Input, inject } from '@angular/core';
import { gsap } from 'gsap';

/**
 * Magnetic hover effect: element gently follows the cursor when hovered.
 * Usage: `<button mbMagnetic [magneticStrength]="0.4"> … </button>`
 */
@Directive({
  selector: '[mbMagnetic]',
  standalone: true,
})
export class MagneticDirective {
  private readonly host = inject(ElementRef<HTMLElement>).nativeElement;

  /** Multiplier for how far the element travels (0–1). */
  @Input() magneticStrength = 0.35;

  @HostListener('pointermove', ['$event'])
  onMove(event: PointerEvent): void {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = this.host.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    gsap.to(this.host, {
      x: x * this.magneticStrength,
      y: y * this.magneticStrength,
      duration: 0.5,
      ease: 'power3.out',
    });
  }

  @HostListener('pointerleave')
  onLeave(): void {
    gsap.to(this.host, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    });
  }
}
