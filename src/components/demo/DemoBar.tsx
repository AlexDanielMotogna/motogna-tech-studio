'use client';

import Link from 'next/link';
import { useLocale } from '@/lib/locale-context';

/**
 * Persistent bar pinned to the top of every demo so a demo is never
 * mistaken for a real client site. Uses the MOTOGNA brand colors
 * (independent of the demo theme).
 */
export default function DemoBar() {
  const { ui, path } = useLocale();

  return (
    <div className="sticky top-0 z-[100] flex h-11 items-center justify-between gap-4 bg-[#101532] px-4 text-[13px] text-[#cfd5ef] sm:px-6 [font-family:var(--demo-figtree)]">
      <Link href={path('/demos')} className="flex shrink-0 items-center gap-1.5 font-medium text-white hover:underline underline-offset-4">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        {ui.allDemos}
      </Link>
      <span className="hidden truncate md:block">{ui.demoNote}</span>
      <Link href={path('/#contact')} className="btn-brand shrink-0 rounded-full px-3.5 py-1 font-semibold text-white">
        {ui.hireUs}
      </Link>
    </div>
  );
}
