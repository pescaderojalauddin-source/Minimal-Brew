import { Injectable, signal } from '@angular/core';

type Theme = 'light' | 'dark';
const STORAGE_KEY = 'mb-theme';

interface ToggleOptions {
  /** Click coordinates in viewport pixels - used as origin for the circular reveal. */
  x: number;
  y: number;
}

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>('light');

  initFromStorage(): void {
    if (typeof window === 'undefined') return;
    const stored = localStorage.getItem(STORAGE_KEY) as Theme | null;
    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored ?? (prefersDark ? 'dark' : 'light');
    this.apply(theme);
  }

  toggle(opts?: ToggleOptions): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.transition(() => this.apply(next), opts);
  }

  private apply(theme: Theme): void {
    this.theme.set(theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      /* ignore quota / privacy mode */
    }
  }

  /**
   * Use the View Transitions API where available to animate the theme swap as
   * a circular clip-path expanding from the click point. Falls back to plain
   * swap otherwise (also when reduced-motion is requested).
   */
  private transition(cb: () => void, opts?: ToggleOptions): void {
    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const docAny = document as unknown as {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> } | undefined;
    };

    if (reducedMotion || typeof docAny.startViewTransition !== 'function') {
      cb();
      return;
    }

    const transition = docAny.startViewTransition(cb);
    if (!transition || !opts) return;

    const x = opts.x;
    const y = opts.y;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
        },
        {
          duration: 600,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    });
  }
}
