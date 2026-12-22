'use client';

import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

const DURATION = 1400;

/** Counts from 0 to the number in value ("25+", "100%") the first time it is scrolled to. */
export default function CountUp({ value }: { value: string }) {
  const target = parseInt(value, 10);
  const suffix = value.replace(/^\d+/, '');
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    let frame = 0;
    let waiting = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        waiting = true;
        setCount(0);
        return;
      }
      observer.disconnect();
      if (!waiting) return; // already on screen at load
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(Math.max((now - start) / DURATION, 0), 1);
        setCount(Math.round(target * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{count}{suffix}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
