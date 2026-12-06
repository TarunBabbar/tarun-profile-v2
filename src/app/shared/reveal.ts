import { Directive, ElementRef, OnDestroy, afterNextRender, inject, input } from '@angular/core';

@Directive({
  selector: '[appReveal]',
})
export class Reveal implements OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private observer?: IntersectionObserver;

  readonly delay = input(0);

  constructor() {
    afterNextRender(() => {
      const node = this.host.nativeElement;
      node.classList.add('reveal');
      node.style.transitionDelay = `${Number(this.delay()) || 0}ms`;

      const reduceMotion =
        typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduceMotion || !('IntersectionObserver' in window)) {
        node.classList.add('is-in');
        return;
      }

      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              node.classList.add('is-in');
              this.observer?.unobserve(node);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
      );
      this.observer.observe(node);
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
