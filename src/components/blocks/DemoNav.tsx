'use client';

import { useState } from 'react';

export type NavLink = { label: string; href: string };

export default function DemoNav({
  brandName,
  links,
  ctaLabel,
  ctaHref = '#contact',
}: {
  brandName: string;
  links: NavLink[];
  ctaLabel: string;
  ctaHref?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-11 z-50 bg-[var(--bg)]">
      <nav className="mx-auto flex max-w-[var(--shell,80rem)] items-center justify-between px-5 py-3 sm:px-8">
        <a
          href="#top"
          className="text-xl text-[var(--ink)] [font-family:var(--font-display)] [font-weight:var(--brand-weight,400)]"
        >
          {brandName}
        </a>

        <div className="hidden items-center gap-5 md:flex lg:gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-medium text-[var(--ink)] underline-offset-8 decoration-2 hover:underline"
            >
              {l.label}
            </a>
          ))}
          <a
            href={ctaHref}
            className="rounded-[var(--radius)] bg-[var(--brand)] px-5 py-2.5 text-[15px] font-semibold text-[var(--brand-ink)] transition-transform active:scale-95"
          >
            {ctaLabel}
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="-mr-2 p-2 text-[var(--ink)] md:hidden"
          aria-label="Menü"
          aria-expanded={open}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="absolute inset-x-0 top-full bg-[var(--bg)] px-5 pb-6 pt-2 shadow-xl md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-xl font-medium text-[var(--ink)]"
              >
                {l.label}
              </a>
            ))}
            <a
              href={ctaHref}
              onClick={() => setOpen(false)}
              className="mt-3 rounded-[var(--radius)] bg-[var(--brand)] px-4 py-3 text-center font-semibold text-[var(--brand-ink)]"
            >
              {ctaLabel}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
