import { Injectable, signal } from '@angular/core';
import { gsap } from 'gsap';

/**
 * GSAP FLIP "fly to cart" animation.
 *
 * Usage:
 *   1. Add `data-cart-target` to the cart icon in the header.
 *   2. Pass the source <img> (or any HTMLElement) to `fly(source)` when the
 *      user clicks "Add to cart".
 *
 * The service clones the source, animates it from its current position to the
 * cart icon with a slight arc + scale-down, then briefly bumps the cart icon.
 * It also exposes a `bump()` signal so subscribers can react to the impact.
 */
@Injectable({ providedIn: 'root' })
export class FlyToCartService {
  /** Increments each time the cart icon should pulse. */
  readonly bump = signal(0);

  fly(source: HTMLElement): void {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.bump.update((n) => n + 1);
      return;
    }

    const target = document.querySelector<HTMLElement>('[data-cart-target]');
    if (!target) return;

    const from = source.getBoundingClientRect();
    const to = target.getBoundingClientRect();

    const clone = source.cloneNode(true) as HTMLElement;
    clone.style.position = 'fixed';
    clone.style.left = `${from.left}px`;
    clone.style.top = `${from.top}px`;
    clone.style.width = `${from.width}px`;
    clone.style.height = `${from.height}px`;
    clone.style.margin = '0';
    clone.style.zIndex = '9999';
    clone.style.pointerEvents = 'none';
    clone.style.borderRadius = '50%';
    clone.style.overflow = 'hidden';
    clone.style.boxShadow = '0 12px 40px rgba(26, 20, 16, 0.25)';
    document.body.appendChild(clone);

    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);

    const tl = gsap.timeline({
      onComplete: () => {
        clone.remove();
        this.bump.update((n) => n + 1);
      },
    });

    tl.to(clone, {
      duration: 0.85,
      x: dx,
      y: dy,
      scale: 0.15,
      opacity: 0.85,
      ease: 'power2.in',
      motionPath: undefined,
    })
      .to(
        clone,
        {
          duration: 0.2,
          opacity: 0,
          ease: 'power1.out',
        },
        '-=0.15',
      );
  }
}
