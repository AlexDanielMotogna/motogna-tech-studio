'use client';

import { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from '@/lib/locale-context';
import { localePath, stripLocale } from '@/lib/locale-path';
import { locales, type Locale } from '@/lib/i18n';
import { uiCopy } from '@/lib/ui-copy';

const subscribe = () => () => {};

function preferredLocale(): Locale | null {
  const wanted = localStorage.getItem('locale') ?? navigator.language.split('-')[0].toLowerCase();
  return locales.find((locale) => locale === wanted) ?? null;
}

// Offers the visitor's own language instead of switching the page for them
export default function LanguageHint() {
  const { locale } = useLocale();
  const page = stripLocale(usePathname());
  const preferred = useSyncExternalStore(subscribe, preferredLocale, () => null);
  const [closed, setClosed] = useState(false);

  if (closed || !preferred || preferred === locale) return null;

  const remember = (choice: Locale) => {
    localStorage.setItem('locale', choice);
    setClosed(true);
  };

  return (
    <div
      lang={preferred}
      className="fixed bottom-4 left-4 z-40 flex items-center gap-1 rounded-lg border border-neutral-200 bg-white py-1 pl-4 pr-1 text-sm shadow-lg"
    >
      <Link
        href={localePath(preferred, page)}
        hrefLang={preferred}
        onClick={() => remember(preferred)}
        className="py-2 font-medium text-accent hover:underline"
      >
        {uiCopy[preferred].viewInLanguage}
      </Link>
      <button
        type="button"
        onClick={() => remember(locale)}
        aria-label={uiCopy[preferred].close}
        className="p-2.5 text-neutral-500 hover:text-neutral-900"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}
