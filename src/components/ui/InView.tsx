'use client';

import { HTMLAttributes, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

/**
 * A div that carries data-inview="false" until it is scrolled to, then "true".
 * globals.css uses it to draw ticks and light up steps. Without JavaScript, with
 * reduced motion, or when already on screen, the content simply shows as finished.
 */
export default function InView(props: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;

    el.dataset.inview = 'false';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.inview = 'true';
        observer.disconnect();
      },
      { rootMargin: '0px 0px -25% 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} {...props} />;
}
